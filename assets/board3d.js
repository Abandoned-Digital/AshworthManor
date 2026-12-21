"use strict";(()=>{var Zt={thefolly:"assets/rooms/thefolly.webp?f3b58b01",hedgemaze:"assets/rooms/hedgemaze.webp?41173a3d",stairs:"assets/rooms/stairs.webp?ec7523ef",deadend:"assets/rooms/deadend.webp?847460e0",collapsedhall:"assets/rooms/collapsedhall.webp?c23e9dc3",hallway:"assets/rooms/hallway.webp?1aeb1495",dogleg:"assets/rooms/dogleg.webp?caa61a11",longgallery:"assets/rooms/longgallery.webp?f6138d2f",secretpassage:"assets/rooms/secretpassage.webp?89699008",servantsstairs:"assets/rooms/servantsstairs.webp?2f413fac",junction:"assets/rooms/junction.webp?4c7fd650",revolvingdoor:"assets/rooms/revolvingdoor.webp?e10c9f77",paternoster:"assets/rooms/paternoster.webp?1445024a",thearmory:"assets/rooms/thearmory.webp?251676a9",closet:"assets/rooms/closet.webp?a5646cec",thedeadfall:"assets/rooms/thedeadfall.webp?ad48063d",attic:"assets/rooms/attic.webp?2a390127",dumbwaiter:"assets/rooms/dumbwaiter.webp?2076417f",keybench:"assets/rooms/keybench.webp?90ca3b6e",recordsroom:"assets/rooms/recordsroom.webp?ba17c160",reliquary:"assets/rooms/reliquary.webp?2aa79ec4",thestoreroom:"assets/rooms/thestoreroom.webp?bd9a181c",winecellar:"assets/rooms/winecellar.webp?5ab4db1b",pottingshed:"assets/rooms/pottingshed.webp?744447b4",wishingwell:"assets/rooms/wishingwell.webp?735ea6b7",fountain:"assets/rooms/fountain.webp?f4f3f57c",bathroom:"assets/rooms/bathroom.webp?90c4dc98",hydrauliclift:"assets/rooms/hydrauliclift.webp?82a58cd5",dininghall:"assets/rooms/dininghall.webp?a4ccf01a",floodedcellar:"assets/rooms/floodedcellar.webp?b81083a3",furnaceroom:"assets/rooms/furnaceroom.webp?25d429a8",kitchen:"assets/rooms/kitchen.webp?46009b79",laundryroom:"assets/rooms/laundryroom.webp?01698c32",switchroom:"assets/rooms/switchroom.webp?7df52f65",pumproom:"assets/rooms/pumproom.webp?da6bf94f",laboratory:"assets/rooms/laboratory.webp?b5f04ff1",theworkshop:"assets/rooms/theworkshop.webp?4ff438b1",thedovecote:"assets/rooms/thedovecote.webp?85439f01",gazebo:"assets/rooms/gazebo.webp?fdfdff55",stables:"assets/rooms/stables.webp?67b86213",belltower:"assets/rooms/belltower.webp?e4c15f34",chapelruins:"assets/rooms/chapelruins.webp?a3edc23b",theballroom:"assets/rooms/theballroom.webp?10e6537f",billiardroom:"assets/rooms/billiardroom.webp?fd3c09c2",morningroom:"assets/rooms/morningroom.webp?4974a2cb",swimmingpool:"assets/rooms/swimmingpool.webp?8055d629",guestbedroom:"assets/rooms/guestbedroom.webp?b71b28c1",mastersuite:"assets/rooms/mastersuite.webp?103c5bb2",musicroom:"assets/rooms/musicroom.webp?03153307",thenursery:"assets/rooms/thenursery.webp?ebddb776",parlor:"assets/rooms/parlor.webp?f7daa90a",studynook:"assets/rooms/studynook.webp?8e686415",thegraveyard:"assets/rooms/thegraveyard.webp?e03b7b6a",mausoleum:"assets/rooms/mausoleum.webp?09ce3ebe",thealtar:"assets/rooms/thealtar.webp?1566520f",bloodaltar:"assets/rooms/bloodaltar.webp?6ce7d3e9",thechapel:"assets/rooms/thechapel.webp?c719228a",confessional:"assets/rooms/confessional.webp?fe809663",theossuary:"assets/rooms/theossuary.webp?c244412e",baptistry:"assets/rooms/baptistry.webp?c410823e",organloft:"assets/rooms/organloft.webp?9ef1d826",seanceroom:"assets/rooms/seanceroom.webp?a6228726",penitentscell:"assets/rooms/penitentscell.webp?c5a9ae0e",leftvigil:"assets/rooms/leftvigil.webp?d0330820",thelastvigil:"assets/rooms/thelastvigil.webp?b282813d",rightvigil:"assets/rooms/rightvigil.webp?7a4e9d9c",turninghall:"assets/rooms/turninghall.webp?39bee975",thewill:"assets/rooms/thewill.webp?daecfbb5",thecrypt:"assets/rooms/thecrypt.webp?1698827c",boiler:"assets/rooms/boiler.webp?d60aa472",cloakroom:"assets/rooms/cloakroom.webp?6af324a5",foyer:"assets/rooms/foyer.webp?219dfd9d",peddlersstall:"assets/rooms/peddlersstall.webp?587fbac2",generator:"assets/rooms/generator.webp?70e7da2b","leftvigil-lit":"assets/rooms/leftvigil-lit.webp?58f0acee","rightvigil-lit":"assets/rooms/rightvigil-lit.webp?4dec8835","thelastvigil-lit":"assets/rooms/thelastvigil-lit.webp?bc4049b0","thelastvigil-left":"assets/rooms/thelastvigil-left.webp?9704d797","thelastvigil-right":"assets/rooms/thelastvigil-right.webp?8a749fe0","generator-on":"assets/rooms/generator-on.webp?e833bf59","boiler-on":"assets/rooms/boiler-on.webp?3f93df7c"};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xa="187";var qh=0,oc=1,Yh=2;var $i=1,Zh=2,ks=3,Li=0,cn=1,Sn=2,Xi=0,zs=1,Jn=2,ac=3,lc=4,Jh=5;var qi=100,Kh=101,jh=102,Qh=103,eu=104,tu=200,nu=201,iu=202,su=203,cc=204,hc=205,ru=206,ou=207,au=208,lu=209,cu=210,hu=211,uu=212,du=213,fu=214,Bo=0,ko=1,zo=2,bs=3,Go=4,Vo=5,Ho=6,Wo=7,uc=0,pu=1,mu=2,Kn=0,dc=1,fc=2,pc=3,mc=4,gc=5,xc=6,Wr=7;var yc=300,Yi=301,Gs=302,ya=303,_a=304,Vi=1e3,Gn=1001,ws=1002,Xt=1003,gu=1004;var $r=1005;var ln=1006,va=1007;var gi=1008;var dn=1009,_c=1010,vc=1011,Vs=1012,Sa=1013,Un=1014,En=1015,On=1016,Ma=1017,ba=1018,Zi=1020,Sc=35902,Mc=35899,bc=1021,wc=1022,Fn=1023,hi=1026,xi=1027,wa=1028,Ta=1029,Di=1030,Ea=1031;var Aa=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Ra=35840,Ca=35841,Ia=35842,Pa=35843,La=36196,Da=37492,Na=37496,Ua=37488,Oa=37489,Jr=37490,Fa=37491,Ba=37808,ka=37809,za=37810,Ga=37811,Va=37812,Ha=37813,Wa=37814,$a=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,Ja=37820,Ka=37821,ja=36492,Qa=36494,el=36495,tl=36283,nl=36284,Kr=36285,il=36286;var hr=2300,$o=2301,Uo=2302,ql=2303,Yl=2400,Zl=2401,Jl=2402;var xu=3200;var sl=0,yu=1,Bn="",Jt="srgb",ur="srgb-linear",dr="linear",St="srgb";var Oo=7680;var _u=519,vu=512,Su=513,Mu=514,Tc=515,bu=516,wu=517,Ec=518,Ac=519,Rc=35044;var Cc="300 es",bn=2e3,Ts=2001;function Dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=Es("canvas");return i.style.display="block",i}var ch={},As=null;function fr(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function Eu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Eu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Eu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function rr(...i){let e=i.join(" ");e in ch||(ch[e]=!0,qe(...i))}function Au(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru={[Bo]:Bo,[zo]:Ho,[Go]:Go,[bs]:Vo,[ko]:ko,[Ho]:zo,[Wo]:Wo,[Vo]:bs},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=1234567,or=Math.PI/180,Rs=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ic(i,e){return(i%e+e)%e}function Ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Od(i,e,t){return i!==e?(t-i)/(e-i):0}function ar(i,e,t){return(1-t)*i+t*e}function Fd(i,e,t,n){return ar(i,e,1-Math.exp(-t*n))}function Bd(i,e=1){return e-Math.abs(Ic(i,e*2)-e)}function kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vd(i,e){return i+Math.random()*(e-i)}function Hd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(hh=i);let e=hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $d(i){return i*or}function Xd(i){return i*Rs}function qd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lc(i,e){if(e.constructor===Float32Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dc(i,e){if(e.constructor===Float32Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jr={DEG2RAD:or,RAD2DEG:Rs,generateUUID:yi,clamp:ct,euclideanModulo:Ic,mapLinear:Ud,inverseLerp:Od,lerp:ar,damp:Fd,pingpong:Bd,smoothstep:kd,smootherstep:zd,randInt:Gd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:$d,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Pc,setQuaternionFromProperEuler:Zd,normalize:Dc,denormalize:Lc},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*v;p<0&&(d=-d,u=-u,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),E=Math.sin(S);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E,l=l*m+d*a,c=c*m+u*a,h=h*m+g*a,f=f*m+v*a}else{l=l*m+d*a,c=c*m+u*a,h=h*m+g*a,f=f*m+v*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-a*u,e[t+2]=c*g+h*u+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new H,uh=new Wn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],p=s[3],m=s[6],S=s[1],E=s[4],M=s[7],R=s[2],I=s[5],x=s[8];return r[0]=o*v+a*S+l*R,r[3]=o*p+a*E+l*I,r[6]=o*m+a*M+l*x,r[1]=c*v+h*S+f*R,r[4]=c*p+h*E+f*I,r[7]=c*m+h*M+f*x,r[2]=d*v+u*S+g*R,r[5]=d*p+u*E+g*I,r[8]=d*m+u*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(e,t)),this}rotate(e){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new je,dh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var dt=Jd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=Es("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tl(s[o].image)):r.push(Tl(s[o]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var jd=0,El=new H,nn=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=ln,o=gi,a=Fn,l=dn,c=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=yi(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=yc;nn.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(u+1)/2,R=(m+1)/2,I=(h+d)/4,x=(f+v)/4,b=(g+p)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=I/n,r=x/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=I/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(f-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,d,u,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,u,g,v,p)}set(e,t,n,s,r,o,a,l,c,h,f,d,u,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,v=c*f;t[0]=d+v*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,v=c*f;t[0]=d-v*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+v,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,ef)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Si.crossVectors(n,mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Si.crossVectors(n,mn)),Si.normalize(),oo.crossVectors(mn,Si),s[0]=Si.x,s[4]=oo.x,s[8]=mn.x,s[1]=Si.y,s[5]=oo.y,s[9]=mn.y,s[2]=Si.z,s[6]=oo.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],p=n[10],m=n[14],S=n[3],E=n[7],M=n[11],R=n[15],I=s[0],x=s[4],b=s[8],k=s[12],N=s[1],z=s[5],q=s[9],Q=s[13],O=s[2],W=s[6],re=s[10],$=s[14],pe=s[3],ee=s[7],ae=s[11],he=s[15];return r[0]=o*I+a*N+l*O+c*pe,r[4]=o*x+a*z+l*W+c*ee,r[8]=o*b+a*q+l*re+c*ae,r[12]=o*k+a*Q+l*$+c*he,r[1]=h*I+f*N+d*O+u*pe,r[5]=h*x+f*z+d*W+u*ee,r[9]=h*b+f*q+d*re+u*ae,r[13]=h*k+f*Q+d*$+u*he,r[2]=g*I+v*N+p*O+m*pe,r[6]=g*x+v*z+p*W+m*ee,r[10]=g*b+v*q+p*re+m*ae,r[14]=g*k+v*Q+p*$+m*he,r[3]=S*I+E*N+M*O+R*pe,r[7]=S*x+E*z+M*W+R*ee,r[11]=S*b+E*q+M*re+R*ae,r[15]=S*k+E*Q+M*$+R*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],v=e[7],p=e[11],m=e[15],S=l*u-c*d,E=a*u-c*f,M=a*d-l*f,R=o*u-c*h,I=o*d-l*h,x=o*f-a*h;return t*(v*S-p*E+m*M)-n*(g*S-p*R+m*I)+s*(g*E-v*R+m*x)-r*(g*M-v*I+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],v=e[13],p=e[14],m=e[15],S=t*a-n*o,E=t*l-s*o,M=t*c-r*o,R=n*l-s*a,I=n*c-r*a,x=s*c-r*l,b=h*v-f*g,k=h*p-d*g,N=h*m-u*g,z=f*p-d*v,q=f*m-u*v,Q=d*m-u*p,O=S*Q-E*q+M*z+R*N-I*k+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return e[0]=(a*Q-l*q+c*z)*W,e[1]=(s*q-n*Q-r*z)*W,e[2]=(v*x-p*I+m*R)*W,e[3]=(d*I-f*x-u*R)*W,e[4]=(l*N-o*Q-c*k)*W,e[5]=(t*Q-s*N+r*k)*W,e[6]=(p*M-g*x-m*E)*W,e[7]=(h*x-d*M+u*E)*W,e[8]=(o*q-a*N+c*b)*W,e[9]=(n*N-t*q-r*b)*W,e[10]=(g*I-v*M+m*S)*W,e[11]=(f*M-h*I-u*S)*W,e[12]=(a*k-o*z-l*b)*W,e[13]=(t*z-n*k+s*b)*W,e[14]=(v*E-g*R-p*S)*W,e[15]=(h*R-f*E+d*S)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,v=o*h,p=o*f,m=a*f,S=l*c,E=l*h,M=l*f,R=n.x,I=n.y,x=n.z;return s[0]=(1-(v+m))*R,s[1]=(u+M)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(u-M)*I,s[5]=(1-(d+m))*I,s[6]=(p+S)*I,s[7]=0,s[8]=(g+E)*x,s[9]=(p-S)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);let c=1/o,h=1/a,f=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=bn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===bn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ts)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===bn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ts)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new H,Cn=new _t,Qd=new H(0,0,0),ef=new H(1,1,1),Si=new H,oo=new H,mn=new H,ph=new _t,mh=new Wn,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tf=0,gh=new H,rs=new Wn,ii=new _t,ao=new H,Zs=new H,nf=new H,sf=new Wn,xh=new H(1,0,0),yh=new H(0,1,0),_h=new H(0,0,1),vh={type:"added"},rf={type:"removed"},os={type:"childadded",child:null},Al={type:"childremoved",child:null},kt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ui,n=new Wn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Zs,ao,this.up):ii.lookAt(ao,Zs,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ii),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),os.child=e,this.dispatchEvent(os),os.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new H(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(of)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Ic(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return dt.workingToColorSpace(en.copy(this),e),Math.round(ct(en.r*255,0,255))*65536+Math.round(ct(en.g*255,0,255))*256+Math.round(ct(en.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Jt){dt.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(lo);let n=ar(Mi.h,lo.h,t),s=ar(Mi.s,lo.s,t),r=ar(Mi.l,lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ke;Ke.NAMES=Cu;var Ps=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new H,si=new H,Cl=new H,ri=new H,as=new H,ls=new H,Sh=new H,Il=new H,Pl=new H,Ll=new H,Dl=new It,Nl=new It,Ul=new It,li=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),si.subVectors(n,t),Cl.subVectors(e,t);let o=In.dot(In),a=In.dot(si),l=In.dot(Cl),c=si.dot(si),h=si.dot(Cl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),si.subVectors(e,t),In.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),ls.subVectors(r,n),Il.subVectors(e,n);let l=as.dot(Il),c=ls.dot(Il);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,s);let h=as.dot(Pl),f=ls.dot(Pl);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(as,o);Ll.subVectors(e,r);let u=as.dot(Ll),g=ls.dot(Ll);if(g>=0&&u<=g)return t.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ls,a);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return Sh.subVectors(r,s),a=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Sh,a);let m=1/(p+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),ho.subVectors(this.max,Js),cs.subVectors(e.a,Js),hs.subVectors(e.b,Js),us.subVectors(e.c,Js),bi.subVectors(hs,cs),wi.subVectors(us,hs),Bi.subVectors(cs,us);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Bi.z,Bi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Bi.z,0,-Bi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Bi.y,Bi.x,0];return!Ol(t,cs,hs,us,ho)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,cs,hs,us,ho))?!1:(uo.crossVectors(bi,wi),t=[uo.x,uo.y,uo.z],Ol(t,cs,hs,us,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new H,new H,new H,new H,new H,new H,new H,new H],Pn=new H,co=new $n,cs=new H,hs=new H,us=new H,bi=new H,wi=new H,Bi=new H,Js=new H,ho=new H,uo=new H,ki=new H;function Ol(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bt=new H,fo=new ge,af=0,un=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dc(e,this.array)}};var gr=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},lf=new $n,Ks=new H,Fl=new H,di=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Fl)),this.expandByPoint(Ks.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cf=0,Mn=new _t,Bl=new kt,ds=new H,gn=new $n,js=new $n,$t=new H,Ot=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?xr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(gn.min,js.min),gn.expandByPoint($t),$t.addVectors(gn.max,js.max),gn.expandByPoint($t)):(gn.expandByPoint(js.min),gn.expandByPoint(js.max))}gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(e,c),$t.add(ds)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new H,l[k]=new H;let h=new H,f=new H,d=new H,u=new ge,g=new ge,v=new ge,p=new H,m=new H;function S(k,N,z){c[k]=c[N]=c[z]=1,h.fromBufferAttribute(n,k),f.fromBufferAttribute(n,N),d.fromBufferAttribute(n,z),u.fromBufferAttribute(r,k),g.fromBufferAttribute(r,N),v.fromBufferAttribute(r,z),f.sub(h),d.sub(h),g.sub(u),v.sub(u);let q=1/(g.x*v.y-v.x*g.y);isFinite(q)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(q),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(q),a[k].add(p),a[N].add(p),a[z].add(p),l[k].add(m),l[N].add(m),l[z].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let k=0,N=E.length;k<N;++k){let z=E[k],q=z.start,Q=z.count;for(let O=q,W=q+Q;O<W;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new H,R=new H,I=new H,x=new H;function b(k){I.fromBufferAttribute(s,k),x.copy(I);let N=a[k];M.copy(N),M.sub(I.multiplyScalar(I.dot(N))).normalize(),R.crossVectors(x,N);let q=R.dot(l[k])<0?-1:1;o.setXYZW(k,M.x,M.y,M.z,q)}for(let k=0,N=n.count;k<N;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new un(d,h,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new H,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dc(e,this.data.array)}},kl=new H,hf=new H,uf=new je,Ln=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kl.subVectors(n,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uf.getNormalMatrix(e),s=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},df=0,Xn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=zs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,Qs=new H,ps=new H,ms=new H,gs=new ge,er=new ge,Iu=new _t,po=new H,tr=new H,mo=new H,bh=new ge,zl=new ge,wh=new ge,qn=class extends kt{constructor(e=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zo(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new yr(n,3,0,!1)),fs.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=fs,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;go(po.set(-.5,-.5,0),ms,o,ps,s,r),go(tr.set(.5,-.5,0),ms,o,ps,s,r),go(mo.set(.5,.5,0),ms,o,ps,s,r),bh.set(0,0),zl.set(1,0),wh.set(1,1);let a=e.ray.intersectTriangle(po,tr,mo,!1,Qs);if(a===null&&(go(tr.set(-.5,.5,0),ms,o,ps,s,r),zl.set(0,1),a=e.ray.intersectTriangle(po,mo,tr,!1,Qs),a===null))return;let l=e.ray.origin.distanceTo(Qs);l<e.near||l>e.far||t.push({distance:l,point:Qs.clone(),uv:li.getInterpolation(Qs,po,tr,mo,bh,zl,wh,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function go(i,e,t,n,s,r){gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(er.x=r*gs.x-s*gs.y,er.y=s*gs.x+r*gs.y):er.copy(gs),i.copy(e),i.x+=er.x,i.y+=er.y,i.applyMatrix4(Iu)}var ai=new H,Gl=new H,xo=new H,yo=new H,_r=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=yo.dot(this.direction),l=-yo.dot(xo),c=yo.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gl).addScaledVector(xo,d),u}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,d=e.y-o.y,u=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,S=n.y-o.y,E=n.z-o.z,M=Math.abs(l),R=Math.abs(c),I=Math.abs(h),x,b,k,N,z,q,Q,O,W,re,$,pe;if(M>=R&&M>=I?(k=l,q=f,W=g,pe=m,l>=0?(x=c,b=h,N=d,z=u,Q=v,O=p,re=S,$=E):(x=h,b=c,N=u,z=d,Q=p,O=v,re=E,$=S)):R>=I?(k=c,q=d,W=v,pe=S,c>=0?(x=h,b=l,N=u,z=f,Q=p,O=g,re=E,$=m):(x=l,b=h,N=f,z=u,Q=g,O=p,re=m,$=E)):(k=h,q=u,W=p,pe=E,h>=0?(x=l,b=c,N=f,z=d,Q=g,O=v,re=m,$=S):(x=c,b=l,N=d,z=f,Q=v,O=g,re=S,$=m)),k===0)return null;let ee=x/k,ae=b/k,he=1/k,Ie=N-ee*q,Ge=z-ae*q,ie=Q-ee*W,xe=O-ae*W,Le=re-ee*pe,Ve=$-ae*pe,Te=Le*xe-Ve*ie,We=Ie*Ve-Ge*Le,gt=ie*Ge-xe*Ie;if(s){if(Te<0||We<0||gt<0)return null}else if((Te<0||We<0||gt<0)&&(Te>0||We>0||gt>0))return null;let $e=Te+We+gt;if($e===0)return null;let Je=he*(Te*q+We*W+gt*pe);return($e>0?Je<0:Je>0)?null:this.at(Je/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Th=new _t,zi=new _r,_o=new di,Eh=new H,vo=new H,So=new H,Mo=new H,Vl=new H,bo=new H,Ah=new H,wo=new H,pt=class extends kt{constructor(e=new Ot,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Vl.fromBufferAttribute(f,e),o?bo.addScaledVector(Vl,h):bo.addScaledVector(Vl.sub(t),h))}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(_o.containsPoint(zi.origin)===!1&&(zi.intersectSphere(_o,Eh)===null||zi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],S=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let M=S,R=E;M<R;M+=3){let I=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);s=To(this,m,e,n,c,h,f,I,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let S=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);s=To(this,o,e,n,c,h,f,S,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],S=Math.max(p.start,u.start),E=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=S,R=E;M<R;M+=3){let I=M,x=M+1,b=M+2;s=To(this,m,e,n,c,h,f,I,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let S=p,E=p+1,M=p+2;s=To(this,o,e,n,c,h,f,S,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ff(i,e,t,n,s,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;wo.copy(a),wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:i}}function To(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,vo),i.getVertexPosition(l,So),i.getVertexPosition(c,Mo);let h=ff(i,e,t,n,vo,So,Mo,Ah);if(h){let f=new H;li.getBarycoord(Ah,vo,So,Mo,f),s&&(h.uv=li.getInterpolatedAttribute(s,a,l,c,f,new ge)),r&&(h.uv1=li.getInterpolatedAttribute(r,a,l,c,f,new ge)),o&&(h.normal=li.getInterpolatedAttribute(o,a,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};li.getNormal(vo,So,Mo,d.normal),h.face=d,h.barycoord=f}return h}var vr=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Xt,h=Xt,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new _t,Rh=new _t,Eo=[],Ch=new $n,pf=new _t,nr=new pt,ir=new di,Mr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Ch.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ir.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Rh.multiplyMatrices(n,xs),nr.matrixWorld=Rh,nr.raycast(e,Eo);for(let o=0,a=Eo.length;o<a;o++){let l=Eo[o];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,wa,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new di,mf=new ge(.5,.5),Ao=new H,Ei=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],v=r[9],p=r[10],m=r[11],S=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,u-h,m-g,R-S).normalize(),s[1].setComponents(c+o,u+h,m+g,R+S).normalize(),s[2].setComponents(c+a,u+f,m+v,R+E).normalize(),s[3].setComponents(c-a,u-f,m-v,R-E).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,u-d,m-p,R-M).normalize();else if(s[4].setComponents(c-l,u-d,m-p,R-M).normalize(),t===bn)s[5].setComponents(c+l,u+d,m+p,R+M).normalize();else if(t===Ts)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=mf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new _t,Jo=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ls=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ph=new _t,Kl=new _r,Ro=new di,Co=new H,br=class extends kt{constructor(e=new Ot,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;Ph.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(Ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=d,v=u;g<v;g++){let p=c.getX(g);Co.fromBufferAttribute(f,p),Lh(Co,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,v=u;g<v;g++)Co.fromBufferAttribute(f,g),Lh(Co,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lh(i,e,t,n,s,r,o){let a=Kl.distanceSqToPoint(i);if(a<t){let l=new H;Kl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends nn{constructor(e=[],t=Yi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends nn{constructor(e,t,n=Un,s,r,o,a=Xt,l=Xt,c,h=hi,f=1){if(h!==hi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Er=class extends fi{constructor(e,t=Un,n=Yi,s,r,o=Xt,a=Xt,l,c=hi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function g(v,p,m,S,E,M,R,I,x,b,k){let N=M/x,z=R/b,q=M/2,Q=R/2,O=I/2,W=x+1,re=b+1,$=0,pe=0,ee=new H;for(let ae=0;ae<re;ae++){let he=ae*z-Q;for(let Ie=0;Ie<W;Ie++){let Ge=Ie*N-q;ee[v]=Ge*S,ee[p]=he*E,ee[m]=O,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[p]=0,ee[m]=I>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(Ie/x),f.push(1-ae/b),$+=1}}for(let ae=0;ae<b;ae++)for(let he=0;he<x;he++){let Ie=d+he+W*ae,Ge=d+he+W*(ae+1),ie=d+(he+1)+W*(ae+1),xe=d+(he+1)+W*ae;l.push(Ie,Ge,xe),l.push(Ge,ie,xe),pe+=6}a.addGroup(u,pe,k),u+=pe,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hi=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pi=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,v=[],p=n/2,m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(u,2));function S(){let M=new H,R=new H,I=0,x=(t-e)/n;for(let b=0;b<=r;b++){let k=[],N=b/r,z=N*(t-e)+e;for(let q=0;q<=s;q++){let Q=q/s,O=Q*l+a,W=Math.sin(O),re=Math.cos(O);R.x=z*W,R.y=-N*n+p,R.z=z*re,f.push(R.x,R.y,R.z),M.set(W,x,re).normalize(),d.push(M.x,M.y,M.z),u.push(Q,1-N),k.push(g++)}v.push(k)}for(let b=0;b<s;b++)for(let k=0;k<r;k++){let N=v[k][b],z=v[k+1][b],q=v[k+1][b+1],Q=v[k][b+1];(e>0||k!==0)&&(h.push(N,z,Q),I+=3),(t>0||k!==r-1)&&(h.push(z,q,Q),I+=3)}c.addGroup(m,I,0),m+=I}function E(M){let R=g,I=new ge,x=new H,b=0,k=M===!0?e:t,N=M===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,p*N,0),d.push(0,N,0),u.push(.5,.5),g++;let z=g;for(let q=0;q<=s;q++){let O=q/s*l+a,W=Math.cos(O),re=Math.sin(O);x.x=k*re,x.y=p*N,x.z=k*W,f.push(x.x,x.y,x.z),d.push(0,N,0),I.x=W*.5+.5,I.y=re*.5*N+.5,u.push(I.x,I.y),g++}for(let q=0;q<s;q++){let Q=R+q,O=z+q;M===!0?h.push(O,O+1,Q):h.push(O+1,O,Q),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rr=class i extends pi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new _t;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ct(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ko=class extends Ds{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Dh=new H,Nh=new H,Hl=new Nc,Wl=new Nc,$l=new Nc,jo=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nh.subVectors(s[0],s[1]).add(s[0]),c=Nh);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Hl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,v,p),Wl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,v,p),$l.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Wl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),$l.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Hl.calc(l),Wl.calc(l),$l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function gf(i,e){let t=1-i;return t*t*e}function xf(i,e){return 2*(1-i)*i*e}function yf(i,e){return i*i*e}function lr(i,e,t,n){return gf(i,e)+xf(i,t)+yf(i,n)}function _f(i,e){let t=1-i;return t*t*t*e}function vf(i,e){let t=1-i;return 3*t*t*i*e}function Sf(i,e){return 3*(1-i)*i*i*e}function Mf(i,e){return i*i*i*e}function cr(i,e,t,n,s){return _f(i,e)+vf(i,t)+Sf(i,n)+Mf(i,s)}var Cr=class extends yn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends yn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class extends yn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends yn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends yn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends yn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y),lr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Uh(a,l.x,c.x,h.x,f.x),Uh(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:jo,CubicBezierCurve:Cr,CubicBezierCurve3:Qo,EllipseCurve:Ds,LineCurve:Ir,LineCurve3:ea,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:ta,SplineCurve:Lr}),na=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends na{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ir(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pr(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Cr(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ds(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nn=class extends Ai{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ai().fromJSON(s))}return this}};function bf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rf(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Dr(r,o,t,a,l,c,0),o}function Pu(i,e,t,n,s){let r;if(s===kf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Oh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Oh(o/n|0,i[o],i[o+1],r);return r&&Ns(r,r.next)&&(Ur(r),r=r.next),r}function Wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ns(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Df(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Tf(i,n,s,r):wf(i)){e.push(l.i,i.i,c.i),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ef(Wi(i),e),Dr(i,e,t,n,s,r,2)):o===2&&Af(i,e,t,n,s,r):Dr(Wi(i),e,t,n,s,r,1);break}}}function wf(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&sr(s,a,r,l,o,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),g=Math.min(h,f,d),v=Math.max(a,l,c),p=Math.max(h,f,d),m=Ql(u,g,e,t,n),S=Ql(v,p,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=S;){if(E.x>=u&&E.x<=v&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&sr(a,h,l,f,c,d,E.x,E.y)&&Dt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=u&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&sr(a,h,l,f,c,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=u&&E.x<=v&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&sr(a,h,l,f,c,d,E.x,E.y)&&Dt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=S;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&sr(a,h,l,f,c,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ef(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ns(n,s)&&Du(n,t,t.next,s)&&Nr(n,s)&&Nr(s,n)&&(e.push(n.i,t.i,s.i),Ur(t),Ur(t.next),t=i=s),t=t.next}while(t!==i);return Wi(t)}function Af(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Of(o,a)){let l=Nu(o,a);o=Wi(o,o.next),l=Wi(l,l.next),Dr(o,e,t,n,s,r,0),Dr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Pu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Uf(c))}s.sort(Cf);for(let r=0;r<s.length;r++)t=If(s[r],t);return t}function Cf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function If(i,e){let t=Pf(i,e);if(!t)return e;let n=Nu(t,i);return Wi(n,n.next),Wi(t,t.next)}function Pf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ns(i,t))return t;do{if(Ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Nr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Lf(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Lf(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Df(i,e,t,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nf(s)}function Nf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ql(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Uf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Lu(i,e,t,n,s,r,o,a)}function Of(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ff(i,e)&&(Nr(i,e)&&Nr(e,i)&&Bf(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Ns(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function Du(i,e,t,n){let s=Po(Dt(i,e,t)),r=Po(Dt(i,e,n)),o=Po(Dt(t,n,i)),a=Po(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Io(i,t,e)||r===0&&Io(i,n,e)||o===0&&Io(t,i,n)||a===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Po(i){return i>0?1:i<0?-1:0}function Ff(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Nr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Bf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nu(i,e){let t=ec(i.i,i.x,i.y),n=ec(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Oh(i,e,t,n){let s=ec(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tc=class{static triangulate(e,t,n=2){return bf(e,t,n)}},Vn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fh(e),Bh(n,e);let o=e.length;t.forEach(Fh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Bh(n,t[l]);let a=tc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yn=class i extends Ot{constructor(e=new Nn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:zf,E,M=!1,R,I,x,b;if(m){E=m.getSpacedPoints(h),M=!0,d=!1;let ce=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,ce),I=new H,x=new H,b=new H}d||(p=0,u=0,g=0,v=0);let k=a.extractPoints(c),N=k.shape,z=k.holes;if(!Vn.isClockWise(N)){N=N.reverse();for(let ce=0,_e=z.length;ce<_e;ce++){let ve=z[ce];Vn.isClockWise(ve)&&(z[ce]=ve.reverse())}}function Q(ce){let ve=10000000000000001e-36,Ee=ce[0];for(let Se=1;Se<=ce.length;Se++){let Ze=Se%ce.length,Ue=ce[Ze],st=Ue.x-Ee.x,nt=Ue.y-Ee.y,rt=st*st+nt*nt,F=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ee.x),Math.abs(Ee.y)),Tt=ve*F*F;if(rt<=Tt){ce.splice(Ze,1),Se--;continue}Ee=Ue}}Q(N),z.forEach(Q);let O=z.length,W=N;for(let ce=0;ce<O;ce++){let _e=z[ce];N=N.concat(_e)}function re(ce,_e,ve){return _e||Ye("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(_e,ve)}let $=N.length;function pe(ce,_e,ve){let Ee,Se,Ze,Ue=ce.x-_e.x,st=ce.y-_e.y,nt=ve.x-ce.x,rt=ve.y-ce.y,F=Ue*Ue+st*st,Tt=Ue*rt-st*nt;if(Math.abs(Tt)>Number.EPSILON){let et=Math.sqrt(F),yt=Math.sqrt(nt*nt+rt*rt),ye=_e.x-st/et,ot=_e.y+Ue/et,Ne=ve.x-rt/yt,Xe=ve.y+nt/yt,T=((Ne-ye)*rt-(Xe-ot)*nt)/(Ue*rt-st*nt);Ee=ye+Ue*T-ce.x,Se=ot+st*T-ce.y;let y=Ee*Ee+Se*Se;if(y<=2)return new ge(Ee,Se);Ze=Math.sqrt(y/2)}else{let et=!1;Ue>Number.EPSILON?nt>Number.EPSILON&&(et=!0):Ue<-Number.EPSILON?nt<-Number.EPSILON&&(et=!0):Math.sign(st)===Math.sign(rt)&&(et=!0),et?(Ee=-st,Se=Ue,Ze=Math.sqrt(F)):(Ee=Ue,Se=st,Ze=Math.sqrt(F/2))}return new ge(Ee/Ze,Se/Ze)}let ee=[];for(let ce=0,_e=W.length,ve=_e-1,Ee=ce+1;ce<_e;ce++,ve++,Ee++)ve===_e&&(ve=0),Ee===_e&&(Ee=0),ee[ce]=pe(W[ce],W[ve],W[Ee]);let ae=[],he,Ie=ee.concat();for(let ce=0,_e=O;ce<_e;ce++){let ve=z[ce];he=[];for(let Ee=0,Se=ve.length,Ze=Se-1,Ue=Ee+1;Ee<Se;Ee++,Ze++,Ue++)Ze===Se&&(Ze=0),Ue===Se&&(Ue=0),he[Ee]=pe(ve[Ee],ve[Ze],ve[Ue]);ae.push(he),Ie=Ie.concat(he)}let Ge;if(p===0)Ge=Vn.triangulateShape(W,z);else{let ce=[],_e=[];for(let ve=0;ve<p;ve++){let Ee=ve/p,Se=u*Math.cos(Ee*Math.PI/2),Ze=g*Math.sin(Ee*Math.PI/2)+v;for(let Ue=0,st=W.length;Ue<st;Ue++){let nt=re(W[Ue],ee[Ue],Ze);We(nt.x,nt.y,-Se),Ee===0&&ce.push(nt)}for(let Ue=0,st=O;Ue<st;Ue++){let nt=z[Ue];he=ae[Ue];let rt=[];for(let F=0,Tt=nt.length;F<Tt;F++){let et=re(nt[F],he[F],Ze);We(et.x,et.y,-Se),Ee===0&&rt.push(et)}Ee===0&&_e.push(rt)}}Ge=Vn.triangulateShape(ce,_e)}let ie=Ge.length,xe=g+v;for(let ce=0;ce<$;ce++){let _e=d?re(N[ce],Ie[ce],xe):N[ce];M?(x.copy(R.normals[0]).multiplyScalar(_e.x),I.copy(R.binormals[0]).multiplyScalar(_e.y),b.copy(E[0]).add(x).add(I),We(b.x,b.y,b.z)):We(_e.x,_e.y,0)}for(let ce=1;ce<=h;ce++)for(let _e=0;_e<$;_e++){let ve=d?re(N[_e],Ie[_e],xe):N[_e];M?(x.copy(R.normals[ce]).multiplyScalar(ve.x),I.copy(R.binormals[ce]).multiplyScalar(ve.y),b.copy(E[ce]).add(x).add(I),We(b.x,b.y,b.z)):We(ve.x,ve.y,f/h*ce)}for(let ce=p-1;ce>=0;ce--){let _e=ce/p,ve=u*Math.cos(_e*Math.PI/2),Ee=g*Math.sin(_e*Math.PI/2)+v;for(let Se=0,Ze=W.length;Se<Ze;Se++){let Ue=re(W[Se],ee[Se],Ee);We(Ue.x,Ue.y,f+ve)}for(let Se=0,Ze=z.length;Se<Ze;Se++){let Ue=z[Se];he=ae[Se];for(let st=0,nt=Ue.length;st<nt;st++){let rt=re(Ue[st],he[st],Ee);M?We(rt.x,rt.y+E[h-1].y,E[h-1].x+ve):We(rt.x,rt.y,f+ve)}}}Le(),Ve();function Le(){let ce=s.length/3;if(d){let _e=0,ve=$*_e;for(let Ee=0;Ee<ie;Ee++){let Se=Ge[Ee];gt(Se[2]+ve,Se[1]+ve,Se[0]+ve)}_e=h+p*2,ve=$*_e;for(let Ee=0;Ee<ie;Ee++){let Se=Ge[Ee];gt(Se[0]+ve,Se[1]+ve,Se[2]+ve)}}else{for(let _e=0;_e<ie;_e++){let ve=Ge[_e];gt(ve[2],ve[1],ve[0])}for(let _e=0;_e<ie;_e++){let ve=Ge[_e];gt(ve[0]+$*h,ve[1]+$*h,ve[2]+$*h)}}n.addGroup(ce,s.length/3-ce,0)}function Ve(){let ce=s.length/3,_e=0;Te(W,_e),_e+=W.length;for(let ve=0,Ee=z.length;ve<Ee;ve++){let Se=z[ve];Te(Se,_e),_e+=Se.length}n.addGroup(ce,s.length/3-ce,1)}function Te(ce,_e){let ve=ce.length;for(;--ve>=0;){let Ee=ve,Se=ve-1;Se<0&&(Se=ce.length-1);for(let Ze=0,Ue=h+p*2;Ze<Ue;Ze++){let st=$*Ze,nt=$*(Ze+1),rt=_e+Ee+st,F=_e+Se+st,Tt=_e+Se+nt,et=_e+Ee+nt;$e(rt,F,Tt,et)}}}function We(ce,_e,ve){l.push(ce),l.push(_e),l.push(ve)}function gt(ce,_e,ve){Je(ce),Je(_e),Je(ve);let Ee=s.length/3,Se=S.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);it(Se[0]),it(Se[1]),it(Se[2])}function $e(ce,_e,ve,Ee){Je(ce),Je(_e),Je(Ee),Je(_e),Je(ve),Je(Ee);let Se=s.length/3,Ze=S.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);it(Ze[0]),it(Ze[1]),it(Ze[3]),it(Ze[1]),it(Ze[2]),it(Ze[3])}function Je(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function it(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,e.options)}},zf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-f),new ge(d,1-g),new ge(v,1-m)]:[new ge(a,1-l),new ge(h,1-f),new ge(u,1-g),new ge(p,1-m)]}};function Gf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Us=class i extends Ot{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new H,d=new ge,u=new H,g=new H,v=new H,p=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,u.x=m*1,u.y=-p,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let S=0;S<=t;S++){let E=n+S*h*s,M=Math.sin(E),R=Math.cos(E);for(let I=0;I<=e.length-1;I++){f.x=e[I].x*M,f.y=e[I].y,f.z=e[I].x*R,o.push(f.x,f.y,f.z),d.x=S/t,d.y=I/(e.length-1),a.push(d.x,d.y);let x=l[3*I+0]*M,b=l[3*I+1],k=l[3*I+0]*R;c.push(x,b,k)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let M=E+S*e.length,R=M,I=M+e.length,x=M+e.length+1,b=M+1;r.push(R,I,b),r.push(x,b,I)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,u=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let S=m*d-o;for(let E=0;E<c;E++){let M=E*f-r;g.push(M,-S,0),v.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let E=S+c*m,M=S+c*(m+1),R=S+1+c*(m+1),I=S+1+c*m;u.push(E,M,I),u.push(M,R,I)}this.setIndex(u),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ri=class i extends Ot{constructor(e=new Nn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;Vn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let S=g[p];Vn.isClockWise(S)===!0&&(g[p]=S.reverse())}let v=Vn.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let S=g[p];u=u.concat(S)}for(let p=0,m=u.length;p<m;p++){let S=u[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=v.length;p<m;p++){let S=v[p],E=S[0]+f,M=S[1]+f,R=S[2]+f;n.push(E,M,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Vf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var mi=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,d=new H,u=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let S=[],E=m/n,M=o+E*a,R=e*Math.cos(M),I=Math.sqrt(e*e-R*R),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let k=b/t,N=s+k*r;f.x=-I*Math.cos(N),f.y=R,f.z=I*Math.sin(N),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(k+x,1-E),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let E=h[m][S+1],M=h[m][S],R=h[m+1][S],I=h[m+1][S+1];(m!==0||o>0)&&u.push(E,M,I),(m!==n-1||l<Math.PI)&&u.push(M,R,I)}this.setIndex(u),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new H,u=new H,g=new H;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let S=m/s*r;u.x=(e+t*Math.cos(p))*Math.cos(S),u.y=(e+t*Math.cos(p))*Math.sin(S),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,S=(s+1)*(v-1)+p-1,E=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,S,M),l.push(S,E,M)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kh(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Uu={clone:Ji,merge:sn},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sa=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,a=2*t-n;break;case Jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*n-t;break;case Jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,S=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-u)*p+(1.5+u)*v+.5*g,M=u*p-u*v;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+S*o[c+R]+E*o[l+R]+M*o[f+R];return r}},aa=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},la=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let d=a*2,u=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=u*d+g*2,S=f[m],E=f[m+1],M=e*d+g*2,R=h[M],I=h[M+1],x=qf(n,t,S,R,s);r[g]=Ou(x,v,E,I,p)}return r}};function Ou(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ou(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Xf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lo(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case $o:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lo(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lo(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Nd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=$o;var Ii=class extends vn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=hr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends vn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=hr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="vector";var Fo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new pa,Os=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=new WeakMap,ma=class extends Os{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=_s.get(o);f===void 0&&(f=[],_s.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Es("img");function l(){h(),t&&t(this);let f=_s.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}_s.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Fo.remove(`image:${e}`);let d=_s.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}_s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fo.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Br=class extends Os{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new ma(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fs=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kr=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xl=new _t,Hh=new H,Wh=new H,zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new H,No=new Wn,zn=new H,Gr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,No,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Do,No,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new H,$h=new ge,Xh=new ge,tn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Xh),t.subVectors(Xh,$h)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nc=class extends zr{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ic=class extends zr{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=-90,Ss=1,Bs=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(vs,Ss,e,t);s.layers=this.layers,this.add(s);let r=new tn(vs,Ss,e,t);r.layers=this.layers,this.add(r);let o=new tn(vs,Ss,e,t);o.layers=this.layers,this.add(o);let a=new tn(vs,Ss,e,t);a.layers=this.layers,this.add(a);let l=new tn(vs,Ss,e,t);l.layers=this.layers,this.add(l);let c=new tn(vs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",Yf=new RegExp("["+Oc+"]","g"),Fc="[^"+Oc+"]",Zf="[^"+Oc.replace("\\.","")+"]",Jf=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Kf=/(WCOD+)?/.source.replace("WCOD",Zf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),ep=new RegExp("^"+Jf+Kf+jf+Qf+"$"),tp=["material","materials","bones","map"],sc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=sc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var rc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bc(i,e,t,n){let s=np(n);switch(t){case bc:return i*e;case wa:return i*e/s.components*s.byteLength;case Ta:return i*e/s.components*s.byteLength;case Di:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case wc:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case La:case Da:case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Jr:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ja:case Qa:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case dn:case _c:return{byteLength:1,components:1};case Vs:case vc:case On:return{byteLength:2,components:1};case Ma:case ba:return{byteLength:2,components:4};case Un:case Sa:case En:return{byteLength:4,components:1};case Sc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ip(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Zp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:dp,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:yp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:Mp,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:Ep,common:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Ip,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Np,envmap_fragment:Up,envmap_common_pars_fragment:Op,envmap_pars_fragment:Fp,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Zp,envmap_vertex:kp,fog_vertex:zp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:$p,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:em,lights_physical_pars_fragment:tm,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,lightprobes_pars_fragment:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:ym,morphtarget_pars_vertex:_m,morphtarget_vertex:vm,normal_fragment_begin:Sm,normal_fragment_maps:Mm,normal_pars_fragment:bm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Im,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Um,dithering_pars_fragment:Om,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:zm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Wm,skinning_vertex:$m,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:og,cube_vert:ag,cube_frag:lg,depth_vert:cg,depth_frag:hg,distance_vert:ug,distance_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:yg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:Sg,meshmatcap_frag:Mg,meshnormal_vert:bg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Eg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Ig,points_vert:Pg,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Ug,sprite_frag:Og},Re={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Qn={basic:{uniforms:sn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:sn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:sn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:sn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:sn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:sn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:sn([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:sn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:sn([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:sn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:sn([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:sn([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:sn([Re.lights,Re.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Qn.physical={uniforms:sn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ol={r:0,b:0,g:0},Fg=new _t,od=new je;od.set(-1,0,0,0,1,0,0,0,1);function Bg(i,e,t,n,s,r){let o=new Ke(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let M=S.backgroundBlurriness>0;E=e.get(E,M)}return E}function g(S){let E=!1,M=u(S);M===null?p(o,a):M&&M.isColor&&(p(M,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,E){let M=u(E);M&&M.isCubeTexture?(c===void 0&&(c=new pt(new zt(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ji(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,I,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=dt.getTransfer(M.colorSpace)!==St,(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new wn(2,2),new _n({name:"BackgroundMaterial",uniforms:Ji(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=dt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,E){S.getRGB(ol,Uc(i)),t.buffers.color.setClear(ol.r,ol.g,ol.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:g,addToRenderList:v,dispose:m}}function kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(z,q,Q,O,W){let re=!1,$=f(z,O,Q,q);r!==$&&(r=$,c(r.object)),re=u(z,O,Q,W),re&&g(z,O,Q,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,M(z,q,Q,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function f(z,q,Q,O){let W=O.wireframe===!0,re=n[q.id];re===void 0&&(re={},n[q.id]=re);let $=z.isInstancedMesh===!0?z.id:0,pe=re[$];pe===void 0&&(pe={},re[$]=pe);let ee=pe[Q.id];ee===void 0&&(ee={},pe[Q.id]=ee);let ae=ee[W];return ae===void 0&&(ae=d(l()),ee[W]=ae),ae}function d(z){let q=[],Q=[],O=[];for(let W=0;W<t;W++)q[W]=0,Q[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:Q,attributeDivisors:O,object:z,attributes:{},index:null}}function u(z,q,Q,O){let W=r.attributes,re=q.attributes,$=0,pe=Q.getAttributes();for(let ee in pe)if(pe[ee].location>=0){let he=W[ee],Ie=re[ee];if(Ie===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(Ie=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(Ie=z.instanceColor)),he===void 0||he.attribute!==Ie||Ie&&he.data!==Ie.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(z,q,Q,O){let W={},re=q.attributes,$=0,pe=Q.getAttributes();for(let ee in pe)if(pe[ee].location>=0){let he=re[ee];he===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(he=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(he=z.instanceColor));let Ie={};Ie.attribute=he,he&&he.data&&(Ie.data=he.data),W[ee]=Ie,$++}r.attributes=W,r.attributesNum=$,r.index=O}function v(){let z=r.newAttributes;for(let q=0,Q=z.length;q<Q;q++)z[q]=0}function p(z){m(z,0)}function m(z,q){let Q=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;Q[z]=1,O[z]===0&&(i.enableVertexAttribArray(z),O[z]=1),W[z]!==q&&(i.vertexAttribDivisor(z,q),W[z]=q)}function S(){let z=r.newAttributes,q=r.enabledAttributes;for(let Q=0,O=q.length;Q<O;Q++)q[Q]!==z[Q]&&(i.disableVertexAttribArray(Q),q[Q]=0)}function E(z,q,Q,O,W,re,$){$===!0?i.vertexAttribIPointer(z,q,Q,W,re):i.vertexAttribPointer(z,q,Q,O,W,re)}function M(z,q,Q,O){v();let W=O.attributes,re=Q.getAttributes(),$=q.defaultAttributeValues;for(let pe in re){let ee=re[pe];if(ee.location>=0){let ae=W[pe];if(ae===void 0&&(pe==="instanceMatrix"&&z.instanceMatrix&&(ae=z.instanceMatrix),pe==="instanceColor"&&z.instanceColor&&(ae=z.instanceColor)),ae!==void 0){let he=ae.normalized,Ie=ae.itemSize,Ge=e.get(ae);if(Ge===void 0)continue;let ie=Ge.buffer,xe=Ge.type,Le=Ge.bytesPerElement,Ve=xe===i.INT||xe===i.UNSIGNED_INT||ae.gpuType===Sa;if(ae.isInterleavedBufferAttribute){let Te=ae.data,We=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,gt=ae.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<ee.locationSize;$e++)m(ee.location+$e,Te.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<ee.locationSize;$e++)p(ee.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let $e=0;$e<ee.locationSize;$e++)E(ee.location+$e,Ie/ee.locationSize,xe,he,We*Le,(gt+Ie/ee.locationSize*$e)*Le,Ve)}else{if(ae.isInstancedBufferAttribute){for(let Te=0;Te<ee.locationSize;Te++)m(ee.location+Te,ae.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Te=0;Te<ee.locationSize;Te++)p(ee.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Te=0;Te<ee.locationSize;Te++)E(ee.location+Te,Ie/ee.locationSize,xe,he,Ie*Le,Ie/ee.locationSize*Te*Le,Ve)}}else if($!==void 0){let he=$[pe];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(ee.location,he);break;case 3:i.vertexAttrib3fv(ee.location,he);break;case 4:i.vertexAttrib4fv(ee.location,he);break;default:i.vertexAttrib1fv(ee.location,he)}}}}S()}function R(){k();for(let z in n){let q=n[z];for(let Q in q){let O=q[Q];for(let W in O){let re=O[W];for(let $ in re)h(re[$].object),delete re[$];delete O[W]}}delete n[z]}}function I(z){if(n[z.id]===void 0)return;let q=n[z.id];for(let Q in q){let O=q[Q];for(let W in O){let re=O[W];for(let $ in re)h(re[$].object),delete re[$];delete O[W]}}delete n[z.id]}function x(z){for(let q in n){let Q=n[q];for(let O in Q){let W=Q[O];if(W[z.id]===void 0)continue;let re=W[z.id];for(let $ in re)h(re[$].object),delete re[$];delete W[z.id]}}}function b(z){for(let q in n){let Q=n[q],O=z.isInstancedMesh===!0?z.id:0,W=Q[O];if(W!==void 0){for(let re in W){let $=W[re];for(let pe in $)h($[pe].object),delete $[pe];delete W[re]}delete Q[O],Object.keys(Q).length===0&&delete n[q]}}}function k(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function zg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==dn&&x!==En&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:I}}function Vg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ln,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,E=S*4,M=m.clippingState||null;l.value=M,M=h(g,d,E,u);for(let R=0;R!==E;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=u+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,M=u;E!==v;++E,M+=4)o.copy(f[E]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var to=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=ln),new Bs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Bu=256,Hg=3,Wg=20,ad=256,ld=16,$g=3,Xg=new H,qg=new Ke,Ws=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new pt(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(qg));let p=new Bs(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bu,Pc(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===Gs?this._setSize(e.image.length===0?Bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-Hg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yi||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ld);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$g)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ku(i,e,t){return new to(i,{minFilter:gi,generateMipmaps:e,type:On,colorSpace:ur,depthBuffer:t})}function no(i,e,t){return new _n({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:cn,blending:Xi,depthTest:!1,depthWrite:!1})}function Yg(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function Zg(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function Jg(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wg}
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
	`)}function zu(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ya||u===_a)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new to(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===ya||u===_a,v=u===Yi||u===Gs;if(g||v){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ws(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return g&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Ws(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===ya?d.mapping=Yi:u===_a&&(d.mapping=Gs),d}function l(d){let u=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rr("WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function f(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let S=v!==null?v.array.length:p.array.length/3-1,E=p.count>=65535?xr:gr,M=new E(Math.ceil(S/3)*6,1),R=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,k=0;b<S;b+=3){let N=x[b+0],z=x[b+1],q=x[b+2];R[k++]=N,R[k++]=z,R[k++]=z,R[k++]=q,R[k++]=q,R[k++]=N}}else{m=p.version;for(let x=0,b=0;x<S;x+=3){let k=x+0,N=x+1,z=x+2;R[b++]=k,R[b++]=N,R[b++]=N,R[b++]=z,R[b++]=z,R[b++]=k}}M.version=m;let I=r.get(g);I&&e.remove(I),r.set(g,M)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function e0(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let v=0;for(let p=0;p<u;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n0(i,e,t){let n=new WeakMap,s=new It;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let N=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",N)};var u=N;d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;g===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let R=a.attributes.position.count*M,I=1;R>e.maxTextureSize&&(I=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let x=new Float32Array(R*I*4*f),b=new pr(x,R,I,f);b.type=En,b.needsUpdate=!0;let k=M*4;for(let z=0;z<f;z++){let q=m[z],Q=S[z],O=E[z],W=R*I*4*z;for(let re=0;re<q.count;re++){let $=re*k;g===!0&&(s.fromBufferAttribute(q,re),x[W+$+0]=s.x,x[W+$+1]=s.y,x[W+$+2]=s.z,x[W+$+3]=0),v===!0&&(s.fromBufferAttribute(Q,re),x[W+$+4]=s.x,x[W+$+5]=s.y,x[W+$+6]=s.z,x[W+$+7]=0),p===!0&&(s.fromBufferAttribute(O,re),x[W+$+8]=s.x,x[W+$+9]=s.y,x[W+$+10]=s.z,x[W+$+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new ge(R,I)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];let v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function i0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var s0={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[Wr]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function r0(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ot;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let f=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pt(h,f),u=new Vr(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,S=null,E=[],M=!1;this.setSize=function(R,I){o.setSize(R,I),a!==null&&a.setSize(R,I),l!==null&&l.setSize(R,I);for(let x=0;x<E.length;x++){let b=E[x];b.setSize&&b.setSize(R,I)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;let I=o.width,x=o.height;E.length>0&&a===null&&(a=new xn(I,x,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new xn(I,x,{type:On,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(k=>k.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new fi(I,x),r===!0&&(c.format=xi,c.type=Zi)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let k=0;k<E.length;k++){let N=E[k];N.setSize&&N.setSize(I,x),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(R,I){if(p||R.toneMapping===Kn&&E.length===0)return!1;if(S=I,I!==null){let x=I.width,b=I.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=Kn,!0},this.hasRenderPass=function(){return M},this.end=function(R,I){R.toneMapping=m,p=!0;let x=o,b=a;for(let k=0;k<E.length;k++){let N=E[k];N.enabled!==!1&&(N.render(R,b,x,I),N.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,f.defines={},dt.getTransfer(g)===St&&(f.defines.SRGB_TRANSFER="");let k=s0[v];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(S),R.render(d,u),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var cd=new nn,hd=new fi(1,1),ud=new Er(1),dd=new pr,fd=new Yo,pd=new wr,Vu=[],Hu=[],Wu=new Float32Array(16),$u=new Float32Array(9),Xu=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function h0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),Vt(t,n)}}function u0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Vt(t,n)}}function d0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Vt(t,n)}}function f0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function hl(i){return i.version===0&&(i.compareFunction=Ac,i.needsUpdate=!0),i}function S0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hl(hd):r=cd,t.setTexture2D(e||r,s)}function M0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function b0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hl(ud):r=pd,t.setTextureCube(e||r,s)}function w0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function T0(i){switch(i){case 5126:return o0;case 35664:return a0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return y0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return w0}}function E0(i,e){i.uniform1fv(this.addr,e)}function A0(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function R0(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function C0(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function I0(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function P0(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L0(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D0(i,e){i.uniform1iv(this.addr,e)}function N0(i,e){i.uniform2iv(this.addr,e)}function U0(i,e){i.uniform3iv(this.addr,e)}function O0(i,e){i.uniform4iv(this.addr,e)}function F0(i,e){i.uniform1uiv(this.addr,e)}function B0(i,e){i.uniform2uiv(this.addr,e)}function k0(i,e){i.uniform3uiv(this.addr,e)}function z0(i,e){i.uniform4uiv(this.addr,e)}function G0(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hl(hd):o=cd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function V0(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fd,r[o])}function H0(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hl(ud):o=pd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function W0(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dd,r[o])}function $0(i){switch(i){case 5126:return E0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return I0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return O0;case 5125:return F0;case 36294:return B0;case 36295:return k0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return W0}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T0(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$0(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function X0(i,e,t){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qu(t,c===void 0?new Gc(a,i,e):new Vc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Hc(a),qu(t,f)),t=f}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);X0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q0=37297,Y0=0;function Z0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zu=new je;function J0(i){dt._getMatrix(Zu,dt.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case dr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Z0(i.getShaderSource(e),a)}else return r}function K0(i,e){let t=J0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j0={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[xc]:"AgX",[Wr]:"Neutral",[gc]:"Custom"};function Q0(i,e){let t=j0[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new H;function ex(){dt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ix(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function eo(i){return i!==""}function Ku(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(sx,rx)}function rx(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wc(t)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(ox,ax)}function ax(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lx={[$i]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function cx(i){return lx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hx={[Gs]:"ENVMAP_MODE_REFRACTION"};function ux(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dx={[uc]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function fx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dx[i.combine]||"ENVMAP_BLENDING_NONE"}function px(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ux(t),f=fx(t),d=tx(t),u=nx(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(eo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(v=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Kn?Q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),o=Wc(o),o=Ku(o,t),o=ju(o,t),a=Wc(a),a=Ku(a,t),a=ju(a,t),o=Qu(o),a=Qu(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+v+o,E=m+p+a,M=Yu(s,s.VERTEX_SHADER,S),R=Yu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(N){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",q=s.getShaderInfoLog(M)||"",Q=s.getShaderInfoLog(R)||"",O=z.trim(),W=q.trim(),re=Q.trim(),$=!0,pe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,R);else{let ee=Ju(s,M,"vertex"),ae=Ju(s,R,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+ee+`
`+ae)}else O!==""?qe("WebGLProgram: Program Info Log:",O):(W===""||re==="")&&(pe=!1);pe&&(N.diagnostics={runnable:$,programLog:O,vertexShader:{log:W,prefix:v},fragmentShader:{log:re,prefix:p}})}s.deleteShader(M),s.deleteShader(R),x=new Hs(s,g),b=ix(s,g)}let x;this.getUniforms=function(){return x===void 0&&I(this),x};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,q0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var mx=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}};function gx(i){return i===Di||i===Jr||i===Kr}function xx(i,e,t,n,s,r){let o=new mr,a=new $c,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,k,N,z,q){let Q=N.fog,O=z.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,re=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||W,re),pe=d[x.type],ee=n.precision;x.precision!==null&&(ee=n.getMaxPrecision(x.precision),ee!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",ee,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=ae!==void 0?ae.length:0,Ie=0;O.morphAttributes.position!==void 0&&(Ie=1),O.morphAttributes.normal!==void 0&&(Ie=2),O.morphAttributes.color!==void 0&&(Ie=3);let Ge,ie,xe,Le;if(pe){let ne=Qn[pe];Ge=ne.vertexShader,ie=ne.fragmentShader}else{Ge=x.vertexShader,ie=x.fragmentShader;let ne=a.getVertexShaderStage(x),Ae=a.getFragmentShaderStage(x);a.update(x,ne,Ae),xe=ne.id,Le=Ae.id}let Ve=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),We=z.isInstancedMesh===!0,gt=z.isBatchedMesh===!0,$e=!!x.map,Je=!!x.matcap,it=!!$,ce=it&&$.isPMREMTexture===!0,_e=!!x.aoMap,ve=!!x.lightMap,Ee=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,Ze=!!x.displacementMap,Ue=!!x.emissiveMap,st=!!x.metalnessMap,nt=!!x.roughnessMap,rt=x.anisotropy>0,F=x.clearcoat>0,Tt=x.diffuseRoughness>0,et=x.dispersion>0,yt=x.retroreflectivity>0,ye=x.iridescence>0,ot=x.sheen>0,Ne=x.transmission>0,Xe=rt&&!!x.anisotropyMap,T=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,X=F&&!!x.clearcoatRoughnessMap,fe=Tt&&!!x.diffuseRoughnessMap,le=ye&&!!x.iridescenceMap,C=ye&&!!x.iridescenceThicknessMap,D=ot&&!!x.sheenColorMap,P=ot&&!!x.sheenRoughnessMap,L=!!x.specularMap,Z=!!x.specularColorMap,A=!!x.specularIntensityMap,Y=Ne&&!!x.transmissionMap,V=Ne&&!!x.thicknessMap,de=!!x.gradientMap,ue=!!x.alphaMap,w=x.alphaTest>0,U=!!x.alphaHash,se=!!x.extensions,G=Kn;x.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(G=i.toneMapping);let oe=ce?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,K={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:ie,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ee,batching:gt,batchingColor:gt&&z._colorsTexture!==null,instancing:We,instancingColor:We&&z.instanceColor!==null,instancingMorph:We&&z.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:Je,envMap:it,envMapMode:it&&$.mapping,envMapPMREM:ce,envMapMaxLod:ce?oe.length-1:null,envMapSize:ce?oe[0].width:null,aoMap:_e,lightMap:ve,bumpMap:Ee,normalMap:Se,displacementMap:Ze,emissiveMap:Ue,normalMapObjectSpace:Se&&x.normalMapType===yu,normalMapTangentSpace:Se&&x.normalMapType===sl,packedNormalMap:Se&&x.normalMapType===sl&&gx(x.normalMap.format),metalnessMap:st,roughnessMap:nt,anisotropy:rt,anisotropyMap:Xe,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:Tt,diffuseRoughnessMap:fe,dispersion:et,retroreflection:yt,iridescence:ye,iridescenceMap:le,iridescenceThicknessMap:C,sheen:ot,sheenColorMap:D,sheenRoughnessMap:P,specularMap:L,specularColorMap:Z,specularIntensityMap:A,transmission:Ne,transmissionMap:Y,thicknessMap:V,gradientMap:de,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:w,alphaHash:U,combine:x.combine,mapUv:$e&&u(x.map.channel),aoMapUv:_e&&u(x.aoMap.channel),lightMapUv:ve&&u(x.lightMap.channel),bumpMapUv:Ee&&u(x.bumpMap.channel),normalMapUv:Se&&u(x.normalMap.channel),displacementMapUv:Ze&&u(x.displacementMap.channel),emissiveMapUv:Ue&&u(x.emissiveMap.channel),metalnessMapUv:st&&u(x.metalnessMap.channel),roughnessMapUv:nt&&u(x.roughnessMap.channel),anisotropyMapUv:Xe&&u(x.anisotropyMap.channel),clearcoatMapUv:T&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:C&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:D&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:P&&u(x.sheenRoughnessMap.channel),specularMapUv:L&&u(x.specularMap.channel),specularColorMapUv:Z&&u(x.specularColorMap.channel),specularIntensityMapUv:A&&u(x.specularIntensityMap.channel),transmissionMapUv:Y&&u(x.transmissionMap.channel),thicknessMapUv:V&&u(x.thicknessMap.channel),alphaMapUv:ue&&u(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||rt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&($e||ue),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:q.filter(ne=>ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)b.push(k),b.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let b=d[x.type],k;if(b){let N=Qn[b];k=Uu.clone(N.uniforms)}else k=x.uniforms;return k}function E(x,b){let k=h.get(b);return k!==void 0?++k.usedTimes:(k=new px(i,b,x,s),c.push(k),h.set(b,k)),k}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function I(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:I}}function yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _x(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,g,v,p,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:u,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=u,S.material=g,S.materialVariant=o(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=p,S.group=m),e++,S}function l(d,u,g,v,p,m,S){S.reversedDepth===!0&&(p=-p);let E=a(d,u,g,v,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,u,g,v,p,m){let S=a(d,u,g,v,p,m);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,u){t.length>1&&t.sort(d||_x),n.length>1&&n.sort(u||td),s.length>1&&s.sort(u||td)}function f(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new nd,i.set(n,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ke};break;case"SpotLight":t={position:new H,direction:new H,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bx=0;function wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tx(i){let e=new Sx,t=Mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new _t,o=new _t;function a(c){let h=0,f=0,d=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let u=0,g=0,v=0,p=0,m=0,S=0,E=0,M=0,R=0,I=0,x=0,b=0,k=0,N=0;c.sort(wx);for(let q=0,Q=c.length;q<Q;q++){let O=c[q],W=O.color,re=O.intensity,$=O.distance,pe=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Di?pe=O.shadow.map.texture:pe=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=W.r*re,f+=W.g*re,d+=W.b*re;else if(O.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(O.sh.coefficients[ee],re);N++}else if(O.isSunLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ae=O.shadow,he=t.get(O);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[g]=he,n.sunShadowMap[g]=pe;let Ie=ae.getViewportCount();for(let Ge=0;Ge<Ie;Ge++)n.sunShadowMatrix[v+Ge]=ae.getMatrix(Ge),n.sunShadowCascade[v+Ge]=ae._cascadeData[Ge];v+=Ie,g++}n.sun[u]=ee,u++}else if(O.isDirectionalLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ae=O.shadow,he=t.get(O);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize=ae.mapSize,n.directionalShadow[p]=he,n.directionalShadowMap[p]=pe,n.directionalShadowMatrix[p]=O.shadow.matrix,R++}n.directional[p]=ee,p++}else if(O.isSpotLight){let ee=e.get(O);ee.position.setFromMatrixPosition(O.matrixWorld),ee.color.copy(W).multiplyScalar(re),ee.distance=$,ee.coneCos=Math.cos(O.angle),ee.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ee.decay=O.decay,n.spot[S]=ee;let ae=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,ae.updateMatrices(O),O.castShadow&&k++),n.spotLightMatrix[S]=ae.matrix,O.castShadow){let he=t.get(O);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize=ae.mapSize,n.spotShadow[S]=he,n.spotShadowMap[S]=pe,x++}S++}else if(O.isRectAreaLight){let ee=e.get(O);ee.color.copy(W).multiplyScalar(re),ee.halfWidth.set(O.width*.5,0,0),ee.halfHeight.set(0,O.height*.5,0),n.rectArea[E]=ee,E++}else if(O.isPointLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),ee.distance=O.distance,ee.decay=O.decay,O.castShadow){let ae=O.shadow,he=t.get(O);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize=ae.mapSize,he.shadowCameraNear=ae.camera.near,he.shadowCameraFar=ae.camera.far,n.pointShadow[m]=he,n.pointShadowMap[m]=pe,n.pointShadowMatrix[m]=O.shadow.matrix,I++}n.point[m]=ee,m++}else if(O.isHemisphereLight){let ee=e.get(O);ee.skyColor.copy(O.color).multiplyScalar(re),ee.groundColor.copy(O.groundColor).multiplyScalar(re),n.hemi[M]=ee,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let z=n.hash;(z.sunLength!==u||z.directionalLength!==p||z.pointLength!==m||z.spotLength!==S||z.rectAreaLength!==E||z.hemiLength!==M||z.numSunShadows!==g||z.numDirectionalShadows!==R||z.numPointShadows!==I||z.numSpotShadows!==x||z.numSpotMaps!==b||z.numLightProbes!==N)&&(n.sun.length=u,n.directional.length=p,n.spot.length=S,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-k,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=N,z.sunLength=u,z.directionalLength=p,z.pointLength=m,z.spotLength=S,z.rectAreaLength=E,z.hemiLength=M,z.numSunShadows=g,z.numDirectionalShadows=R,z.numPointShadows=I,z.numSpotShadows=x,z.numSpotMaps=b,z.numLightProbes=N,n.version=bx++)}function l(c,h){let f=0,d=0,u=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let M=c[S];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function id(i){let e=new Tx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ex(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new id(i),e.set(s,[a])):r>=o.length?(a=new id(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ix=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],sd=new _t,Qr=new H,zc=new H;function Px(i,e,t){let n=new Ei,s=new ge,r=new ge,o=new It,a=new sa,l=new ra,c={},h=t.maxTextureSize,f={[Li]:cn,[cn]:Li,[Sn]:Sn},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Ax,fragmentShader:Rx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let m=this.type;this.render=function(I,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;this.type===Zh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let k=i.getRenderTarget(),N=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Xi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Q=m!==this.type;Q&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=I.length;O<W;O++){let re=I[O],$=re.shadow;if($===void 0){qe("WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pe=$.getFrameExtents();s.multiply(pe),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,$.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ee,$.map===null||Q===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ks){if(re.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new xn(s.x,s.y,{format:Di,type:On,minFilter:ln,magFilter:ln,generateMipmaps:!1}),$.map.texture.name=re.name+".shadowMap",$.map.depthTexture=new fi(s.x,s.y,En),$.map.depthTexture.name=re.name+".shadowMapDepth",$.map.depthTexture.format=hi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xt,$.map.depthTexture.magFilter=Xt}else re.isPointLight?($.map=new to(s.x),$.map.depthTexture=new Er(s.x,Un)):($.map=new xn(s.x,s.y),$.map.depthTexture=new fi(s.x,s.y,Un)),$.map.depthTexture.name=re.name+".shadowMap",$.map.depthTexture.format=hi,this.type===$i?($.map.depthTexture.compareFunction=ee?Ec:Tc,$.map.depthTexture.minFilter=ln,$.map.depthTexture.magFilter=ln):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xt,$.map.depthTexture.magFilter=Xt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ae=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();re.isPointLight!==!0&&$.updateMatrices(re,b);let he=$.camera.layers.mask&4294967294?$.camera.layers:b.layers;for(let Ie=0;Ie<ae;Ie++){let Ge=$.getCamera(Ie);if(re.isPointLight){let ie=$.camera,xe=$.matrix,Le=re.distance||ie.far;Le!==ie.far&&(ie.far=Le,ie.updateProjectionMatrix()),Qr.setFromMatrixPosition(re.matrixWorld),ie.position.copy(Qr),zc.copy(ie.position),zc.add(Cx[Ie]),ie.up.copy(Ix[Ie]),ie.lookAt(zc),ie.updateMatrixWorld(),xe.makeTranslation(-Qr.x,-Qr.y,-Qr.z),sd.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),$._frustum.setFromProjectionMatrix(sd,ie.coordinateSystem,ie.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget($.map),i.clear());let ie=$.getViewport(Ie);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),q.viewport(o)}n=$.getFrustum(Ie),M(x,b,Ge,re,he,this.type)}$.isPointLightShadow!==!0&&this.type===ks&&S($,b),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,N,z)};function S(I,x){let b=e.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null?I.mapPass=new xn(s.x,s.y,{format:Di,type:On}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(x,null,b,u,v,null)}function E(I,x,b,k){let N=null,z=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)N=z;else if(N=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=N.uuid,Q=x.uuid,O=c[q];O===void 0&&(O={},c[q]=O);let W=O[Q];W===void 0&&(W=N.clone(),O[Q]=W,x.addEventListener("dispose",R)),N=W}if(N.visible=x.visible,N.wireframe=x.wireframe,k===ks?N.side=x.shadowSide!==null?x.shadowSide:x.side:N.side=x.shadowSide!==null?x.shadowSide:f[x.side],N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let q=i.properties.get(N);q.light=b}return N}function M(I,x,b,k,N,z){if(I.visible===!1)return;if(I.layers.test(N)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&z===ks)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);let O=e.update(I),W=I.material;if(Array.isArray(W)){let re=O.groups;for(let $=0,pe=re.length;$<pe;$++){let ee=re[$],ae=W[ee.materialIndex];if(ae&&ae.visible){let he=E(I,ae,k,z);I.onBeforeShadow(i,I,x,b,O,he,ee),i.renderBufferDirect(b,null,O,he,I,ee),I.onAfterShadow(i,I,x,b,O,he,ee)}}}else if(W.visible){let re=E(I,W,k,z);I.onBeforeShadow(i,I,x,b,O,re,null),i.renderBufferDirect(b,null,O,re,I,null),I.onAfterShadow(i,I,x,b,O,re,null)}}let Q=I.children;for(let O=0,W=Q.length;O<W;O++)M(Q[O],x,b,k,N,z)}function R(I){I.target.removeEventListener("dispose",R);for(let b in c){let k=c[b],N=I.target.uuid;N in k&&(k[N].dispose(),delete k[N])}}}function Lx(i,e){function t(){let A=!1,Y=new It,V=null,de=new It(0,0,0,0);return{setMask:function(ue){V!==ue&&!A&&(i.colorMask(ue,ue,ue,ue),V=ue)},setLocked:function(ue){A=ue},setClear:function(ue,w,U,se,G){G===!0&&(ue*=se,w*=se,U*=se),Y.set(ue,w,U,se),de.equals(Y)===!1&&(i.clearColor(ue,w,U,se),de.copy(Y))},reset:function(){A=!1,V=null,de.set(-1,0,0,0)}}}function n(){let A=!1,Y=!1,V=null,de=null,ue=null;return{setReversed:function(w){if(Y!==w){let U=e.get("EXT_clip_control");w?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),Y=w;let se=ue;ue=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(w){w?Te(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(w){V!==w&&!A&&(i.depthMask(w),V=w)},setFunc:function(w){if(Y&&(w=Ru[w]),de!==w){switch(w){case Bo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=w}},setLocked:function(w){A=w},setClear:function(w){ue!==w&&(ue=w,Y&&(w=1-w),i.clearDepth(w))},reset:function(){A=!1,V=null,de=null,ue=null,Y=!1}}}function s(){let A=!1,Y=null,V=null,de=null,ue=null,w=null,U=null,se=null,G=null;return{setTest:function(oe){A||(oe?Te(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(oe){Y!==oe&&!A&&(i.stencilMask(oe),Y=oe)},setFunc:function(oe,K,ne){(V!==oe||de!==K||ue!==ne)&&(i.stencilFunc(oe,K,ne),V=oe,de=K,ue=ne)},setOp:function(oe,K,ne){(w!==oe||U!==K||se!==ne)&&(i.stencilOp(oe,K,ne),w=oe,U=K,se=ne)},setLocked:function(oe){A=oe},setClear:function(oe){G!==oe&&(i.clearStencil(oe),G=oe)},reset:function(){A=!1,Y=null,V=null,de=null,ue=null,w=null,U=null,se=null,G=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],v=null,p=!1,m=null,S=null,E=null,M=null,R=null,I=null,x=null,b=new Ke(0,0,0),k=0,N=!1,z=null,q=null,Q=null,O=null,W=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,pe=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(ee)[1]),$=pe>=1):ee.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),$=pe>=2);let ae=null,he={},Ie=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),ie=new It().fromArray(Ie),xe=new It().fromArray(Ge);function Le(A,Y,V,de){let ue=new Uint8Array(4),w=i.createTexture();i.bindTexture(A,w),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let U=0;U<V;U++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(Y+U,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return w}let Ve={};Ve[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(i.DEPTH_TEST),o.setFunc(bs),Ee(!1),Se(oc),Te(i.CULL_FACE),_e(Xi);function Te(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function We(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function gt(A,Y){return d[A]!==Y?(i.bindFramebuffer(A,Y),d[A]=Y,A===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Y),A===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Y),!0):!1}function $e(A,Y){let V=g,de=!1;if(A){V=u.get(Y),V===void 0&&(V=[],u.set(Y,V));let ue=A.textures;if(V.length!==ue.length||V[0]!==i.COLOR_ATTACHMENT0){for(let w=0,U=ue.length;w<U;w++)V[w]=i.COLOR_ATTACHMENT0+w;V.length=ue.length,de=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,de=!0);de&&i.drawBuffers(V)}function Je(A){return v!==A?(i.useProgram(A),v=A,!0):!1}let it={[qi]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[jh]:i.FUNC_REVERSE_SUBTRACT};it[Qh]=i.MIN,it[eu]=i.MAX;let ce={[tu]:i.ZERO,[nu]:i.ONE,[iu]:i.SRC_COLOR,[cc]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(A,Y,V,de,ue,w,U,se,G,oe){if(A===Xi){p===!0&&(We(i.BLEND),p=!1);return}if(p===!1&&(Te(i.BLEND),p=!0),A!==Jh){if(A!==m||oe!==N){if((S!==qi||R!==qi)&&(i.blendEquation(i.FUNC_ADD),S=qi,R=qi),oe)switch(A){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",A);break}else switch(A){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",A);break}E=null,M=null,I=null,x=null,b.set(0,0,0),k=0,m=A,N=oe}return}ue=ue||Y,w=w||V,U=U||de,(Y!==S||ue!==R)&&(i.blendEquationSeparate(it[Y],it[ue]),S=Y,R=ue),(V!==E||de!==M||w!==I||U!==x)&&(i.blendFuncSeparate(ce[V],ce[de],ce[w],ce[U]),E=V,M=de,I=w,x=U),(se.equals(b)===!1||G!==k)&&(i.blendColor(se.r,se.g,se.b,G),b.copy(se),k=G),m=A,N=!1}function ve(A,Y){A.side===Sn?We(i.CULL_FACE):Te(i.CULL_FACE);let V=A.side===cn;Y&&(V=!V),Ee(V),A.blending===zs&&A.transparent===!1?_e(Xi):_e(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);let de=A.stencilWrite;a.setTest(de),de&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ue(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(A){z!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),z=A)}function Se(A){A!==qh?(Te(i.CULL_FACE),A!==q&&(A===oc?i.cullFace(i.BACK):A===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),q=A}function Ze(A){A!==Q&&($&&i.lineWidth(A),Q=A)}function Ue(A,Y,V){A?(Te(i.POLYGON_OFFSET_FILL),(O!==Y||W!==V)&&(O=Y,W=V,o.getReversed()&&(Y=-Y,V=-V),i.polygonOffset(Y,V))):We(i.POLYGON_OFFSET_FILL)}function st(A){A?Te(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function nt(A){A===void 0&&(A=i.TEXTURE0+re-1),ae!==A&&(i.activeTexture(A),ae=A)}function rt(A,Y,V){V===void 0&&(ae===null?V=i.TEXTURE0+re-1:V=ae);let de=he[V];de===void 0&&(de={type:void 0,texture:void 0},he[V]=de),(de.type!==A||de.texture!==Y)&&(ae!==V&&(i.activeTexture(V),ae=V),i.bindTexture(A,Y||Ve[A]),de.type=A,de.texture=Y)}function F(){let A=he[ae];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(A){Ye("WebGLState:",A)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(A){Ye("WebGLState:",A)}}function yt(){try{i.texSubImage2D(...arguments)}catch(A){Ye("WebGLState:",A)}}function ye(){try{i.texSubImage3D(...arguments)}catch(A){Ye("WebGLState:",A)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Ye("WebGLState:",A)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Ye("WebGLState:",A)}}function Xe(){try{i.texStorage2D(...arguments)}catch(A){Ye("WebGLState:",A)}}function T(){try{i.texStorage3D(...arguments)}catch(A){Ye("WebGLState:",A)}}function y(){try{i.texImage2D(...arguments)}catch(A){Ye("WebGLState:",A)}}function X(){try{i.texImage3D(...arguments)}catch(A){Ye("WebGLState:",A)}}function fe(A){return f[A]!==void 0?f[A]:i.getParameter(A)}function le(A,Y){f[A]!==Y&&(i.pixelStorei(A,Y),f[A]=Y)}function C(A){ie.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),ie.copy(A))}function D(A){xe.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),xe.copy(A))}function P(A,Y){let V=c.get(Y);V===void 0&&(V=new WeakMap,c.set(Y,V));let de=V.get(A);de===void 0&&(de=i.getUniformBlockIndex(Y,A.name),i.uniformBlockBinding(Y,de,de),V.set(A,de))}function L(A,Y,V){let ue=c.get(Y).get(A);l[ue]!==V&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,V),l[ue]=V)}function Z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ae=null,he={},d={},l={},u=new WeakMap,g=[],v=null,p=!1,m=null,S=null,E=null,M=null,R=null,I=null,x=null,b=new Ke(0,0,0),k=0,N=!1,z=null,q=null,Q=null,O=null,W=null,ie.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:We,bindFramebuffer:gt,drawBuffers:$e,useProgram:Je,setBlending:_e,setMaterial:ve,setFlipSided:Ee,setCullFace:Se,setLineWidth:Ze,setPolygonOffset:Ue,setScissorTest:st,activeTexture:nt,bindTexture:rt,unbindTexture:F,compressedTexImage2D:Tt,compressedTexImage3D:et,texImage2D:y,texImage3D:X,pixelStorei:le,getParameter:fe,updateUBOMapping:P,uniformBlockBinding:L,texStorage2D:Xe,texStorage3D:T,texSubImage2D:yt,texSubImage3D:ye,compressedTexSubImage2D:ot,compressedTexSubImage3D:Ne,scissor:C,viewport:D,reset:Z}}function Dx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return p?new OffscreenCanvas(T,y):Es("canvas")}function S(T,y,X){let fe=1,le=Xe(T);if((le.width>X||le.height>X)&&(fe=X/Math.max(le.width,le.height)),fe<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let C=Math.floor(fe*le.width),D=Math.floor(fe*le.height);d===void 0&&(d=m(C,D));let P=y?m(C,D):d;return P.width=C,P.height=D,P.getContext("2d").drawImage(T,0,0,C,D),qe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+C+"x"+D+")."),P}else return"data"in T&&qe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),T;return T}function E(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(T,y,X,fe,le,C=!1){if(T!==null){if(i[T]!==void 0)return i[T];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let D;fe&&(D=e.get("EXT_texture_norm16"),D||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=y;if(y===i.RED&&(X===i.FLOAT&&(P=i.R32F),X===i.HALF_FLOAT&&(P=i.R16F),X===i.UNSIGNED_BYTE&&(P=i.R8),X===i.UNSIGNED_SHORT&&D&&(P=D.R16_EXT),X===i.SHORT&&D&&(P=D.R16_SNORM_EXT)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(P=i.R8UI),X===i.UNSIGNED_SHORT&&(P=i.R16UI),X===i.UNSIGNED_INT&&(P=i.R32UI),X===i.BYTE&&(P=i.R8I),X===i.SHORT&&(P=i.R16I),X===i.INT&&(P=i.R32I)),y===i.RG&&(X===i.FLOAT&&(P=i.RG32F),X===i.HALF_FLOAT&&(P=i.RG16F),X===i.UNSIGNED_BYTE&&(P=i.RG8),X===i.UNSIGNED_SHORT&&D&&(P=D.RG16_EXT),X===i.SHORT&&D&&(P=D.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(P=i.RG8UI),X===i.UNSIGNED_SHORT&&(P=i.RG16UI),X===i.UNSIGNED_INT&&(P=i.RG32UI),X===i.BYTE&&(P=i.RG8I),X===i.SHORT&&(P=i.RG16I),X===i.INT&&(P=i.RG32I)),y===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(P=i.RGB8UI),X===i.UNSIGNED_SHORT&&(P=i.RGB16UI),X===i.UNSIGNED_INT&&(P=i.RGB32UI),X===i.BYTE&&(P=i.RGB8I),X===i.SHORT&&(P=i.RGB16I),X===i.INT&&(P=i.RGB32I)),y===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),X===i.UNSIGNED_INT&&(P=i.RGBA32UI),X===i.BYTE&&(P=i.RGBA8I),X===i.SHORT&&(P=i.RGBA16I),X===i.INT&&(P=i.RGBA32I)),y===i.RGB&&(X===i.UNSIGNED_SHORT&&D&&(P=D.RGB16_EXT),X===i.SHORT&&D&&(P=D.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),y===i.RGBA){let L=C?dr:dt.getTransfer(le);X===i.FLOAT&&(P=i.RGBA32F),X===i.HALF_FLOAT&&(P=i.RGBA16F),X===i.UNSIGNED_BYTE&&(P=L===St?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&D&&(P=D.RGBA16_EXT),X===i.SHORT&&D&&(P=D.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return(P===i.R16F||P===i.R32F||P===i.RG16F||P===i.RG32F||P===i.RGBA16F||P===i.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function x(T,y){let X;return T?y===null||y===Un||y===Zi?X=i.DEPTH24_STENCIL8:y===En?X=i.DEPTH32F_STENCIL8:y===Vs&&(X=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Un||y===Zi?X=i.DEPTH_COMPONENT24:y===En?X=i.DEPTH_COMPONENT32F:y===Vs&&(X=i.DEPTH_COMPONENT16),X}function b(T,y){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function k(T){let y=new WeakRef(T);n.get(T).__ref=y,g.add(y),v.register(T,y,y)}function N(T){let y=n.get(T).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function z(T){Q(T.target)}function q(T){O(T.target)}function Q(T){T.removeEventListener("dispose",z),N(T),re(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function O(T){T.removeEventListener("dispose",q),N(T),pe(T)}function W(){for(let T of g){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):Q(y))}g.clear(),f.clear()}function re(T){let y=n.get(T);if(y.__webglInit===void 0)return;let X=T.source,fe=u.get(X);if(fe){let le=fe[y.__cacheKey];le.usedTimes--,le.usedTimes===0&&$(T),Object.keys(fe).length===0&&u.delete(X)}n.remove(T)}function $(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let X=T.source,fe=u.get(X);delete fe[y.__cacheKey],o.memory.textures--}function pe(T){let y=n.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let X=T.depthTexture;if(X&&X.renderTarget===T&&Q(X),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let C=0;C<y.__webglFramebuffer[le].length;C++)i.deleteFramebuffer(y.__webglFramebuffer[le][C]);else i.deleteFramebuffer(y.__webglFramebuffer[le]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)i.deleteFramebuffer(y.__webglFramebuffer[le]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let le=0;le<y.__webglColorRenderbuffer.length;le++)y.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[le]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let fe=T.textures;for(let le=0,C=fe.length;le<C;le++){let D=n.get(fe[le]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(fe[le])}n.remove(T)}let ee=0;function ae(){ee=0}function he(){return ee}function Ie(T){ee=T}function Ge(){let T=ee;return T>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,T}function ie(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function xe(T,y){let X=n.get(T);if(T.isVideoTexture&&ot(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&X.__version!==T.version){let fe=T.image;if(fe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(X,T,y);return}}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function Le(T,y){let X=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){ve(X,T,y);return}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function Ve(T,y){let X=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){ve(X,T,y);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function Te(T,y){let X=n.get(T);if(T.version>0&&X.__version!==T.version){Ee(X,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}let We={[Vi]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[ws]:i.MIRRORED_REPEAT},gt={[Xt]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},$e={[vu]:i.NEVER,[Ac]:i.ALWAYS,[Su]:i.LESS,[Tc]:i.LEQUAL,[Mu]:i.EQUAL,[Ec]:i.GEQUAL,[bu]:i.GREATER,[wu]:i.NOTEQUAL};function Je(T,y){if(y.type===En&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ln||y.magFilter===va||y.magFilter===$r||y.magFilter===gi||y.minFilter===ln||y.minFilter===va||y.minFilter===$r||y.minFilter===gi)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,We[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,We[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,We[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,gt[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,gt[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,$e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xt||y.minFilter!==$r&&y.minFilter!==gi||y.type===En&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function it(T,y){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",z),k(y));let fe=y.source,le=u.get(fe);le===void 0&&(le={},u.set(fe,le));let C=ie(y);if(C!==T.__cacheKey){le[C]===void 0&&(le[C]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),le[C].usedTimes++;let D=le[T.__cacheKey];D!==void 0&&(le[T.__cacheKey].usedTimes--,D.usedTimes===0&&$(y)),T.__cacheKey=C,T.__webglTexture=le[C].texture}return X}function ce(T,y,X){return Math.floor(Math.floor(T/X)/y)}function _e(T,y,X,fe){let C=T.updateRanges;if(C.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,X,fe,y.data);else{C.sort((A,Y)=>A.start-Y.start);let D=0;for(let A=1;A<C.length;A++){let Y=C[D],V=C[A],de=Y.start+Y.count,ue=ce(V.start,y.width,4),w=ce(Y.start,y.width,4);V.start<=de+1&&ue===w&&ce(V.start+V.count-1,y.width,4)===ue?Y.count=Math.max(Y.count,V.start+V.count-Y.start):(++D,C[D]=V)}C.length=D+1;let P=t.getParameter(i.UNPACK_ROW_LENGTH),L=t.getParameter(i.UNPACK_SKIP_PIXELS),Z=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let A=0,Y=C.length;A<Y;A++){let V=C[A],de=Math.floor(V.start/4),ue=Math.ceil(V.count/4),w=de%y.width,U=Math.floor(de/y.width),se=ue,G=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,w),t.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,w,U,se,G,X,fe,y.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,P),t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function ve(T,y,X){let fe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(fe=i.TEXTURE_3D);let le=it(T,y),C=y.source;t.bindTexture(fe,T.__webglTexture,i.TEXTURE0+X);let D=n.get(C);if(C.version!==D.__version||le===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let G=dt.getPrimaries(dt.workingColorSpace),oe=y.colorSpace===Bn?null:dt.getPrimaries(y.colorSpace),K=y.colorSpace===Bn||G===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let L=S(y.image,!1,s.maxTextureSize);L=Ne(y,L);let Z=r.convert(y.format,y.colorSpace),A=r.convert(y.type),Y=I(y.internalFormat,Z,A,y.normalized,y.colorSpace,y.isVideoTexture);Je(fe,y);let V,de=y.mipmaps,ue=y.isVideoTexture!==!0,w=D.__version===void 0||le===!0,U=C.dataReady,se=b(y,L);if(y.isDepthTexture)Y=x(y.format===xi,y.type),w&&(ue?t.texStorage2D(i.TEXTURE_2D,1,Y,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,Y,L.width,L.height,0,Z,A,null));else if(y.isDataTexture)if(de.length>0){ue&&w&&t.texStorage2D(i.TEXTURE_2D,se,Y,de[0].width,de[0].height);for(let G=0,oe=de.length;G<oe;G++)V=de[G],ue?U&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,V.width,V.height,Z,A,V.data):t.texImage2D(i.TEXTURE_2D,G,Y,V.width,V.height,0,Z,A,V.data);y.generateMipmaps=!1}else ue?(w&&t.texStorage2D(i.TEXTURE_2D,se,Y,L.width,L.height),U&&_e(y,L,Z,A)):t.texImage2D(i.TEXTURE_2D,0,Y,L.width,L.height,0,Z,A,L.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ue&&w&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Y,de[0].width,de[0].height,L.depth);for(let G=0,oe=de.length;G<oe;G++)if(V=de[G],y.format!==Fn)if(Z!==null)if(ue){if(U)if(y.layerUpdates.size>0){let K=Bc(V.width,V.height,y.format,y.type);for(let ne of y.layerUpdates){let Ae=V.data.subarray(ne*K/V.data.BYTES_PER_ELEMENT,(ne+1)*K/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ne,V.width,V.height,1,Z,Ae)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,V.width,V.height,L.depth,Z,V.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Y,V.width,V.height,L.depth,0,V.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,V.width,V.height,L.depth,Z,A,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Y,V.width,V.height,L.depth,0,Z,A,V.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ue&&w&&t.texStorage2D(i.TEXTURE_2D,se,Y,de[0].width,de[0].height);for(let G=0,oe=de.length;G<oe;G++)V=de[G],y.format!==Fn?Z!==null?ue?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,V.width,V.height,Z,V.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Y,V.width,V.height,0,V.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?U&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,V.width,V.height,Z,A,V.data):t.texImage2D(i.TEXTURE_2D,G,Y,V.width,V.height,0,Z,A,V.data)}else if(y.isDataArrayTexture)if(ue){if(w&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Y,L.width,L.height,L.depth),U)if(y.layerUpdates.size>0){let G=Bc(L.width,L.height,y.format,y.type);for(let oe of y.layerUpdates){let K=L.data.subarray(oe*G/L.data.BYTES_PER_ELEMENT,(oe+1)*G/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,L.width,L.height,1,Z,A,K)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,Z,A,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,L.width,L.height,L.depth,0,Z,A,L.data);else if(y.isData3DTexture)ue?(w&&t.texStorage3D(i.TEXTURE_3D,se,Y,L.width,L.height,L.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,Z,A,L.data)):t.texImage3D(i.TEXTURE_3D,0,Y,L.width,L.height,L.depth,0,Z,A,L.data);else if(y.isFramebufferTexture){if(w)if(ue)t.texStorage2D(i.TEXTURE_2D,se,Y,L.width,L.height);else{let G=L.width,oe=L.height;for(let K=0;K<se;K++)t.texImage2D(i.TEXTURE_2D,K,Y,G,oe,0,Z,A,null),G>>=1,oe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let G=i.canvas;if(G.hasAttribute("layoutsubtree")||G.setAttribute("layoutsubtree","true"),L.parentNode!==G){G.appendChild(L),f.add(y),G.onpaint=oe=>{let K=oe.changedElements;for(let ne of f)K.includes(ne.image)&&(ne.needsUpdate=!0)},G.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,L);else{let K=i.RGBA,ne=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,K,ne,Ae,L)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ue&&w){let G=Xe(de[0]);t.texStorage2D(i.TEXTURE_2D,se,Y,G.width,G.height)}for(let G=0,oe=de.length;G<oe;G++)V=de[G],ue?U&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,Z,A,V):t.texImage2D(i.TEXTURE_2D,G,Y,Z,A,V);y.generateMipmaps=!1}else if(ue){if(w){let G=Xe(L);t.texStorage2D(i.TEXTURE_2D,se,Y,G.width,G.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Z,A,L)}else t.texImage2D(i.TEXTURE_2D,0,Y,Z,A,L);E(y)&&y.mipmapsAutoUpdate===!0&&M(fe),D.__version=C.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ee(T,y,X){if(y.image.length!==6)return;let fe=it(T,y),le=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let C=n.get(le);if(le.version!==C.__version||fe===!0){t.activeTexture(i.TEXTURE0+X);let D=dt.getPrimaries(dt.workingColorSpace),P=y.colorSpace===Bn?null:dt.getPrimaries(y.colorSpace),L=y.colorSpace===Bn||D===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let Z=y.isCompressedTexture||y.image[0].isCompressedTexture,A=y.image[0]&&y.image[0].isDataTexture,Y=[];for(let ne=0;ne<6;ne++)!Z&&!A?Y[ne]=S(y.image[ne],!0,s.maxCubemapSize):Y[ne]=A?y.image[ne].image:y.image[ne],Y[ne]=Ne(y,Y[ne]);let V=Y[0],de=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),w=I(y.internalFormat,de,ue,y.normalized,y.colorSpace),U=y.isVideoTexture!==!0,se=C.__version===void 0||fe===!0,G=le.dataReady,oe=b(y,V);Je(i.TEXTURE_CUBE_MAP,y);let K;if(y.isDepthTexture){if(w=x(y.format===xi,y.type),se)if(U)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,w,V.width,V.height);else for(let ne=0;ne<6;ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,w,V.width,V.height,0,de,ue,null)}else if(Z){U&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,w,V.width,V.height);for(let ne=0;ne<6;ne++){K=Y[ne].mipmaps;for(let Ae=0;Ae<K.length;Ae++){let Me=K[Ae];y.format!==Fn?de!==null?U?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,de,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,w,Me.width,Me.height,0,Me.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,de,ue,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,w,Me.width,Me.height,0,de,ue,Me.data)}}}else{if(K=y.mipmaps,U&&se){K.length>0&&oe++;let ne=Xe(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,w,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(A){U?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Y[ne].width,Y[ne].height,de,ue,Y[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,w,Y[ne].width,Y[ne].height,0,de,ue,Y[ne].data);for(let Ae=0;Ae<K.length;Ae++){let Oe=K[Ae].image[ne].image;U?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,Oe.width,Oe.height,de,ue,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,w,Oe.width,Oe.height,0,de,ue,Oe.data)}}else{U?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,de,ue,Y[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,w,de,ue,Y[ne]);for(let Ae=0;Ae<K.length;Ae++){let Me=K[Ae];U?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,de,ue,Me.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,w,de,ue,Me.image[ne])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),C.__version=le.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Se(T,y,X,fe,le,C){let D=r.convert(X.format,X.colorSpace),P=r.convert(X.type),L=I(X.internalFormat,D,P,X.normalized,X.colorSpace),Z=n.get(y),A=n.get(X);if(A.__renderTarget=y,!Z.__hasExternalTextures){let Y=Math.max(1,y.width>>C),V=Math.max(1,y.height>>C);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,C,L,Y,V,y.depth,0,D,P,null):t.texImage2D(le,C,L,Y,V,0,D,P,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ye(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,le,A.__webglTexture,0,yt(y)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,le,A.__webglTexture,C),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(T,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let fe=y.depthTexture,le=fe&&fe.isDepthTexture?fe.type:null,C=x(y.stencilBuffer,le),D=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(y),C,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(y),C,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,C,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,T)}else{let fe=y.textures;for(let le=0;le<fe.length;le++){let C=fe[le],D=r.convert(C.format,C.colorSpace),P=r.convert(C.type),L=I(C.internalFormat,D,P,C.normalized,C.colorSpace);ye(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(y),L,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(y),L,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,L,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(T,y,X){let fe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(y.depthTexture);le.__renderTarget=y;let C=fe?y.depthTexture.image[0]:y.depthTexture.image;(!le.__webglTexture||C.width!==y.width||C.height!==y.height)&&(C.width=y.width,C.height=y.height,y.depthTexture.needsUpdate=!0),fe?Te(y.depthTexture,0):xe(y.depthTexture,0);let D=le.__webglTexture,P=yt(y),L=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Z=y.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===hi)ye(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,L,D,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,Z,L,D,0);else if(y.depthTexture.format===xi)ye(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,L,D,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,Z,L,D,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(T){let y=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let fe=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),fe){let le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,fe.removeEventListener("dispose",le)};fe.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=fe}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let fe=0;fe<6;fe++)Ue(y.__webglFramebuffer[fe],T,fe);else T.texture.mipmaps.length>0?Ue(y.__webglFramebuffer[0],T,0):Ue(y.__webglFramebuffer,T,0);else if(X){y.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[fe]),y.__webglDepthbuffer[fe]===void 0)y.__webglDepthbuffer[fe]=i.createRenderbuffer(),Ze(y.__webglDepthbuffer[fe],T,!1);else{let le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=y.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,C)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ze(y.__webglDepthbuffer,T,!1);else{let le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,C)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(T,y,X){let fe=n.get(T);y!==void 0&&Se(fe.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&st(T)}function rt(T){let y=T.texture,X=n.get(T),fe=n.get(y);T.addEventListener("dispose",q),k(T);let le=T.textures,C=T.isWebGLCubeRenderTarget===!0,D=le.length>1;if(D||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=y.version,o.memory.textures++),C){X.__webglFramebuffer=[];for(let P=0;P<6;P++)if(y.mipmaps.length>0){X.__webglFramebuffer[P]=[];for(let L=0;L<y.mipmaps.length;L++)X.__webglFramebuffer[P][L]=i.createFramebuffer()}else X.__webglFramebuffer[P]=i.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let P=0;P<y.mipmaps.length;P++)X.__webglFramebuffer[P]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(D)for(let P=0,L=le.length;P<L;P++){let Z=n.get(le[P]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ye(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let P=0;P<le.length;P++){let L=le[P];X.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[P]);let Z=r.convert(L.format,L.colorSpace),A=r.convert(L.type),Y=I(L.internalFormat,Z,A,L.normalized,L.colorSpace,T.isXRRenderTarget===!0),V=yt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,X.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(C){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Je(i.TEXTURE_CUBE_MAP,y);for(let P=0;P<6;P++)if(y.mipmaps.length>0)for(let L=0;L<y.mipmaps.length;L++)Se(X.__webglFramebuffer[P][L],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,L);else Se(X.__webglFramebuffer[P],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(D){for(let P=0,L=le.length;P<L;P++){let Z=le[P],A=n.get(Z),Y=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,A.__webglTexture),Je(Y,Z),Se(X.__webglFramebuffer,T,Z,i.COLOR_ATTACHMENT0+P,Y,0),E(Z)&&M(Y)}t.unbindTexture()}else{let P=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,fe.__webglTexture),Je(P,y),y.mipmaps.length>0)for(let L=0;L<y.mipmaps.length;L++)Se(X.__webglFramebuffer[L],T,y,i.COLOR_ATTACHMENT0,P,L);else Se(X.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,P,0);E(y)?M(P):y.mipmaps.length>0&&i.texParameteri(P,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&st(T)}function F(T){let y=T.textures;for(let X=0,fe=y.length;X<fe;X++){let le=y[X];if(E(le)&&le.mipmapsAutoUpdate===!0){let C=R(T),D=n.get(le).__webglTexture;t.bindTexture(C,D),M(C),t.unbindTexture()}}}let Tt=[];function et(T){if(T.samples>0){if(ye(T)===!1){let y=T.textures,X=T.width,fe=T.height,le=i.COLOR_BUFFER_BIT,C=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(T),P=y.length>1;if(P)for(let Z=0;Z<y.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let Z=0;Z<y.length;Z++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[Z]);let A=n.get(y[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,A,0)}i.blitFramebuffer(0,0,X,fe,0,0,X,fe,le,i.NEAREST),l===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+Z),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Tt.push(C),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let Z=0;Z<y.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,D.__webglColorRenderbuffer[Z]);let A=n.get(y[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,A,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function yt(T){return Math.min(s.maxSamples,T.samples)}function ye(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ot(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ne(T,y){let X=T.colorSpace,fe=T.format,le=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==ur&&X!==Bn&&(dt.getTransfer(X)===St?(fe!==Fn||le!==dn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",X)),y}function Xe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=ae,this.getTextureUnits=he,this.setTextureUnits=Ie,this.setTexture2D=xe,this.setTexture2DArray=Le,this.setTexture3D=Ve,this.setTextureCube=Te,this.rebindTextures=nt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ye,this.dispose=W}function Nx(i,e){function t(n,s=Bn){let r,o=dt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return i.BYTE;if(n===vc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===wc)return i.RGB;if(n===Fn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Da||n===Na||n===Ua||n===Oa||n===Jr||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Da)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ua)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===ka||n===za||n===Ga||n===Va||n===Ha||n===Wa||n===$a||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===Kr||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:Ux,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",p=new qc,m={},S=t.getContextAttributes(),E=null,M=null,R=[],I=[],x=new ge,b=null,k=null,N=new tn;N.viewport=new It;let z=new tn;z.viewport=new It;let q=[N,z],Q=new ga,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let xe=R[ie];return xe===void 0&&(xe=new Is,R[ie]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ie){let xe=R[ie];return xe===void 0&&(xe=new Is,R[ie]=xe),xe.getGripSpace()},this.getHand=function(ie){let xe=R[ie];return xe===void 0&&(xe=new Is,R[ie]=xe),xe.getHandSpace()};function re(ie){let xe=I.indexOf(ie.inputSource);if(xe===-1)return;let Le=R[xe];Le!==void 0&&(Le.update(ie.inputSource,ie.frame,c||o),Le.dispatchEvent({type:ie.type,data:ie.inputSource}))}function $(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",pe);for(let ie=0;ie<R.length;ie++){let xe=I[ie];xe!==null&&(I[ie]=null,R[ie].disconnect(xe))}O=null,W=null,p.reset();for(let ie in m)delete m[ie];if(e.setRenderTarget(E),u=null,d=null,f=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),k!==null){let ie=k.camera;ie.fov=k.fov,ie.zoom=k.zoom,ie.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",$),s.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ve=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?xi:hi,Ve=S.stencil?Zi:Un);let We={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:Fn,type:dn,depthTexture:new fi(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new xn(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pe(ie){for(let xe=0;xe<ie.removed.length;xe++){let Le=ie.removed[xe],Ve=I.indexOf(Le);Ve>=0&&(I[Ve]=null,R[Ve].disconnect(Le))}for(let xe=0;xe<ie.added.length;xe++){let Le=ie.added[xe],Ve=I.indexOf(Le);if(Ve===-1){for(let We=0;We<R.length;We++)if(We>=I.length){I.push(Le),Ve=We;break}else if(I[We]===null){I[We]=Le,Ve=We;break}if(Ve===-1)break}let Te=R[Ve];Te&&Te.connect(Le)}}function ee(ie,xe){xe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(xe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let xe=ie.near,Le=ie.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(Le=p.depthFar)),Q.near=z.near=N.near=xe,Q.far=z.far=N.far=Le,(O!==Q.near||W!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),O=Q.near,W=Q.far),Q.layers.mask=ie.layers.mask|6,N.layers.mask=Q.layers.mask&-5,z.layers.mask=Q.layers.mask&-3;let Ve=ie.parent,Te=Q.cameras;ee(Q,Ve);for(let We=0;We<Te.length;We++)ee(Te[We],Ve);Q.projectionMatrix.copy(N.projectionMatrix),Q.projectionMatrixInverse.copy(N.projectionMatrixInverse),k===null&&ie.isPerspectiveCamera&&(k={camera:ie,fov:ie.fov,zoom:ie.zoom}),ae(ie,Q,Ve)};function ae(ie,xe,Le){Le===null?ie.matrix.copy(xe.matrixWorld):(ie.matrix.copy(Le.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(xe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(xe.projectionMatrix),ie.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Rs*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Q)},this.getCameraTexture=function(ie){return m[ie]};let he=null;function Ie(ie,xe){if(h=xe.getViewerPose(c||o),g=xe,h!==null){let Le=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Ve=!1;Le.length!==Q.cameras.length&&(Q.cameras.length=0,Ve=!0);for(let $e=0;$e<Le.length;$e++){let Je=Le[$e],it=null;if(u!==null)it=u.getViewport(Je);else{let _e=f.getViewSubImage(d,Je);it=_e.viewport,$e===0&&(e.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(M))}let ce=q[$e];ce===void 0&&(ce=new tn,ce.layers.enable($e),ce.viewport=new It,q[$e]=ce),ce.matrix.fromArray(Je.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Je.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(it.x,it.y,it.width,it.height),$e===0&&(Q.matrix.copy(ce.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ve===!0&&Q.cameras.push(ce)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let $e=f.getDepthInformation(Le[0]);$e&&$e.isValid&&$e.texture&&p.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let $e=0;$e<Le.length;$e++){let Je=Le[$e].camera;if(Je){let it=m[Je];it||(it=new Ar,m[Je]=it);let ce=f.getCameraImage(Je);it.sourceTexture=ce}}}}for(let Le=0;Le<R.length;Le++){let Ve=I[Le],Te=R[Le];Ve!==null&&Te!==void 0&&Te.update(Ve,xe,c||o)}he&&he(ie,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),g=null}let Ge=new rd;Ge.setAnimationLoop(Ie),this.setAnimationLoop=function(ie){he=ie},this.dispose=function(){}}},Fx=new _t,md=new je;md.set(-1,0,0,0,1,0,0,0,1);function Bx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Uc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),E=S.envMap,M=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(md),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,e,t,n){let s={},r={};function o(S,E){let M=E.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,E){let M=s[S.id];M===void 0&&(g(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(S,R);let I=e.render.frame;r[S.id]!==I&&(c(S),r[S.id]=I)}function l(S){let E=i.createBuffer(),M=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let I=0,x=M.length;I<x;I++){let b=M[I];if(Array.isArray(b))for(let k=0,N=b.length;k<N;k++)h(b[k],I,k,R);else h(b,I,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,M,R){if(d(S,E,M,R)===!0){let I=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let k=0;k<x.length;k++){let N=x[k],z=v(N,!0);f(N,S.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,S.__data)}}function f(S,E,M){typeof S=="number"||typeof S=="boolean"?E[M]=S:S.isMatrix3?(E[M]=S.elements[0],E[M+1]=S.elements[1],E[M+2]=S.elements[2],E[M+3]=0,E[M+4]=S.elements[3],E[M+5]=S.elements[4],E[M+6]=S.elements[5],E[M+7]=0,E[M+8]=S.elements[6],E[M+9]=S.elements[7],E[M+10]=S.elements[8],E[M+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-M),M):S.toArray(E,M)}function d(S,E,M,R){let I=S.value,x=E+"_"+M;if(Array.isArray(I)){R[x]===void 0&&(R[x]=[]);let b=R[x],k=!1;for(let N=0;N<I.length;N++)u(I[N],b,N)===!0&&(k=!0);return k}return u(I,R,x)}function u(S,E,M){if(E[M]===void 0)return typeof S=="number"||typeof S=="boolean"?E[M]=S:ArrayBuffer.isView(S)?E[M]=S.slice():E[M]=S.clone(),!0;{let R=E[M];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function g(S){let E=S.uniforms,M=0,R=16;for(let x=0,b=E.length;x<b;x++){let k=Array.isArray(E[x])?E[x]:[E[x]];for(let N=0,z=k.length;N<z;N++){let q=k[N],Q=Array.isArray(q.value)?q.value:[q.value],O=Array.isArray(E[x])||Array.isArray(q.value),W=M;for(let $=0,pe=Q.length;$<pe;$++){let ee=Q[$],ae=v(ee,O),he=M%R,Ie=he%ae.boundary,Ge=he+Ie;M+=Ie,Ge!==0&&R-Ge<ae.storage&&(M+=R-Ge),$===0&&(W=M),M+=ae.storage}let re=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new re((M-W)/Float32Array.BYTES_PER_ELEMENT),q.__offset=W}}let I=M%R;return I>0&&(M+=R-I),S.__size=M,S.__cache={},this}function v(S,E){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let E=S.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Gx(){return jn===null&&(jn=new vr(zx,16,16,Di,On),jn.name="DFG_LUT",jn.minFilter=ln,jn.magFilter=ln,jn.wrapS=Gn,jn.wrapT=Gn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ll=class{constructor(e={}){let{canvas:t=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=dn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=u,p=new Set([Aa,Ea,Ta]),m=new Set([dn,Un,Vs,Zi,Ma,ba]),S=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,I=null,x=[],b=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,z=!1,q=null,Q=null,O=null,W=null;this._outputColorSpace=Jt;let re=0,$=0,pe=null,ee=-1,ae=null,he=new It,Ie=new It,Ge=null,ie=new Ke(0),xe=0,Le=t.width,Ve=t.height,Te=1,We=null,gt=null,$e=new It(0,0,Le,Ve),Je=new It(0,0,Le,Ve),it=!1,ce=new Ei,_e=new Jo,ve=!1,Ee=!1,Se=new _t,Ze=new H,Ue=new It,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return pe===null?Te:1}let F=n;function Tt(_,B){return t.getContext(_,B)}let et,yt,ye,ot,Ne,Xe,T,y,X,fe,le,C,D,P,L,Z,A,Y,V,de,ue,w,U;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",ne,!1),F===null){let B="webgl2";if(F=Tt(B,_),F===null)throw Tt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(_){throw t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ye("WebGLRenderer: "+_.message),_}function se(){et=new jg(F),et.init(),ue=new Nx(F,et),yt=new Gg(F,et,e,ue),ye=new Lx(F,et),yt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Q=F.createFramebuffer(),O=F.createFramebuffer(),W=F.createFramebuffer(),ot=new t0(F),Ne=new yx,Xe=new Dx(F,et,ye,Ne,yt,ue,ot),T=new Kg(N),y=new ip(F),w=new kg(F,y),X=new Qg(F,y,ot,w),fe=new i0(F,X,y,w,ot),Y=new n0(F,yt,Xe),L=new Vg(Ne),le=new xx(N,T,et,yt,w,L),C=new Bx(N,Ne),D=new vx,P=new Ex(et),A=new Bg(N,T,ye,fe,g,l),Z=new Px(N,fe,yt),U=new kx(F,ot,yt,ye),V=new zg(F,et,ot),de=new e0(F,et,ot),ot.programs=le.programs,N.capabilities=yt,N.extensions=et,N.properties=Ne,N.renderLists=D,N.shadowMap=Z,N.state=ye,N.info=ot}v!==dn&&(k=new r0(v,t.width,t.height,a,s,r));let G=new Yc(N,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=et.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=et.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(_){_!==void 0&&(Te=_,this.setSize(Le,Ve,!1))},this.getSize=function(_){return _.set(Le,Ve)},this.setSize=function(_,B,te=!0){if(G.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=_,Ve=B,t.width=Math.floor(_*Te),t.height=Math.floor(B*Te),te===!0&&(t.style.width=_+"px",t.style.height=B+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _.set(Le*Te,Ve*Te).floor()},this.setDrawingBufferSize=function(_,B,te){Le=_,Ve=B,Te=te,t.width=Math.floor(_*te),t.height=Math.floor(B*te),this.setViewport(0,0,_,B)},this.setEffects=function(_){if(v===dn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let B=0;B<_.length;B++)if(_[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(he)},this.getViewport=function(_){return _.copy($e)},this.setViewport=function(_,B,te,J){_.isVector4?$e.set(_.x,_.y,_.z,_.w):$e.set(_,B,te,J),ye.viewport(he.copy($e).multiplyScalar(rt()).round())},this.getScissor=function(_){return _.copy(Je)},this.setScissor=function(_,B,te,J){_.isVector4?Je.set(_.x,_.y,_.z,_.w):Je.set(_,B,te,J),ye.scissor(Ie.copy(Je).multiplyScalar(rt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(_){ye.setScissorTest(it=_)},this.setOpaqueSort=function(_){We=_},this.setTransparentSort=function(_){gt=_},this.getClearColor=function(_){return _.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(_=!0,B=!0,te=!0){let J=0;if(_){let j=!1;if(pe!==null){let we=pe.texture.format;j=p.has(we)}if(j){let we=pe.texture.type,Fe=m.has(we),be=A.getClearColor(),Ce=A.getClearAlpha(),ze=be.r,tt=be.g,ht=be.b;Fe?(S[0]=ze,S[1]=tt,S[2]=ht,S[3]=Ce,F.clearBufferuiv(F.COLOR,0,S)):(E[0]=ze,E[1]=tt,E[2]=ht,E[3]=Ce,F.clearBufferiv(F.COLOR,0,E))}else J|=F.COLOR_BUFFER_BIT}B&&(J|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),q=_},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),A.dispose(),D.dispose(),P.dispose(),Xe.dispose(),Ne.dispose(),T.dispose(),fe.dispose(),X.dispose(),w.dispose(),U.dispose(),le.dispose(),G.dispose(),G.removeEventListener("sessionstart",at),G.removeEventListener("sessionend",Qe),wt.stop()};function oe(_){_.preventDefault(),fr("WebGLRenderer: Context Lost."),z=!0}function K(){fr("WebGLRenderer: Context Restored."),z=!1;let _=ot.autoReset,B=Z.enabled,te=Z.autoUpdate,J=Z.needsUpdate,j=Z.type;se(),ot.autoReset=_,Z.enabled=B,Z.autoUpdate=te,Z.needsUpdate=J,Z.type=j}function ne(_){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ae(_){let B=_.target;B.removeEventListener("dispose",Ae),Me(B)}function Me(_){Oe(_),Ne.remove(_)}function Oe(_){let B=Ne.get(_).programs;B!==void 0&&(B.forEach(function(te){le.releaseProgram(te)}),_.isShaderMaterial&&le.releaseShaderCache(_))}this.renderBufferDirect=function(_,B,te,J,j,we){B===null&&(B=st);let Fe=j.isMesh&&j.matrixWorld.determinantAffine()<0,be=Cd(_,B,te,J,j);ye.setMaterial(J,Fe);let Ce=te.index,ze=1;if(J.wireframe===!0){if(Ce=X.getWireframeAttribute(te),Ce===void 0)return;ze=2}let tt=te.drawRange,ht=te.attributes.position,Be=tt.start*ze,ut=(tt.start+tt.count)*ze;we!==null&&(Be=Math.max(Be,we.start*ze),ut=Math.min(ut,(we.start+we.count)*ze)),Ce!==null?(Be=Math.max(Be,0),ut=Math.min(ut,Ce.count)):ht!=null&&(Be=Math.max(Be,0),ut=Math.min(ut,ht.count));let Ft=ut-Be;if(Ft<0||Ft===1/0)return;w.setup(j,J,be,te,Ce);let At,Et=V;if(Ce!==null&&(At=y.get(Ce),Et=de,Et.setIndex(At)),j.isMesh)J.wireframe===!0?(ye.setLineWidth(J.wireframeLinewidth*rt()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(j.isLine){let Kt=J.linewidth;Kt===void 0&&(Kt=1),ye.setLineWidth(Kt*rt()),j.isLineSegments?Et.setMode(F.LINES):j.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else j.isPoints?Et.setMode(F.POINTS):j.isSprite&&Et.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Et.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Kt=j._multiDrawStarts,ke=j._multiDrawCounts,on=j._multiDrawCount,vt=Ce?y.get(Ce).bytesPerElement:1,Oi=Ne.get(J).currentProgram.getUniforms();for(let jt=0;jt<on;jt++)Oi.setValue(F,"_gl_DrawID",jt),Et.render(Kt[jt]/vt,ke[jt])}else if(j.isInstancedMesh)Et.renderInstances(Be,Ft,j.count);else if(te.isInstancedBufferGeometry){let Kt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ke=Math.min(te.instanceCount,Kt);Et.renderInstances(Be,Ft,ke)}else Et.render(Be,Ft)};function me(_,B,te,J){q!==null&&_.isNodeMaterial&&q.setObject(J,_),ve===!0&&L.setState(_,te,!1),_.transparent===!0&&_.side===Sn&&_.forceSinglePass===!1?(_.side=cn,_.needsUpdate=!0,_i(_,B,J),_.side=Li,_.needsUpdate=!0,_i(_,B,J),_.side=Sn):_i(_,B,J)}this.compile=function(_,B,te=null){te===null&&(te=_),q!==null&&q.renderStart(_,B,te),I=P.get(te),I.init(B),b.push(I),te.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(I.pushLight(j),j.castShadow&&I.pushShadow(j))}),_!==te&&_.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(I.pushLight(j),j.castShadow&&I.pushShadow(j))}),I.setupLights(),q!==null&&q.updateLights(I.state.lightsArray),Ee=this.localClippingEnabled,ve=L.init(this.clippingPlanes,Ee),ve===!0&&L.setGlobalState(this.clippingPlanes,B),q!==null&&Z.render(I.state.shadowsArray,te,B);let J=new Set;return _.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let be=we[Fe];me(be,te,B,j),J.add(be)}else me(we,te,B,j),J.add(we)}),I=b.pop(),q!==null&&q.renderEnd(),J},this.compileAsync=function(_,B,te=null){let J=this.compile(_,B,te);return new Promise(j=>{function we(){if(J.forEach(function(Fe){let Ce=Ne.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&J.delete(Fe)}),J.size===0){j(_);return}setTimeout(we,10)}et.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let He=null;function De(_){He&&He(_)}function at(){wt.stop()}function Qe(){wt.start()}let wt=new rd;wt.setAnimationLoop(De),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(_){He=_,G.setAnimationLoop(_),_===null?wt.stop():wt.start()},G.addEventListener("sessionstart",at),G.addEventListener("sessionend",Qe),this.render=function(_,B){if(B!==void 0&&B.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;q!==null&&q.renderStart(_,B);let te=G.enabled===!0&&G.isPresenting===!0,J=k!==null&&(pe===null||te)&&k.begin(N,pe);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(B),B=G.getCamera()),_.isScene===!0&&_.onBeforeRender(N,_,B,pe),I=P.get(_,b.length),I.init(B),I.state.textureUnits=Xe.getTextureUnits(),b.push(I),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?_e.setFromArrayCamera(B):ce.setFromProjectionMatrix(Se,bn,B.reversedDepth),Ee=this.localClippingEnabled,ve=L.init(this.clippingPlanes,Ee),R=D.get(_,x.length),R.init(),x.push(R),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let Fe=N.xr.getDepthSensingMesh();Fe!==null&&Ht(Fe,B,-1/0,N.sortObjects)}Ht(_,B,0,N.sortObjects),R.finish(),q!==null&&q.updateLights(I.state.lightsArray),N.sortObjects===!0&&R.sort(We,gt),nt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,nt&&A.addToRenderList(R,_),this.info.autoReset===!0&&this.info.reset(),ve===!0&&L.beginShadows();let j=I.state.shadowsArray;if(Z.render(j,_,B),ve===!0&&L.endShadows(),(J&&k.hasRenderPass())===!1){let Fe=R.opaque,be=R.transmissive;if(I.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(be.length>0)for(let ze=0,tt=Ce.length;ze<tt;ze++){let ht=Ce[ze];An(Fe,be,_,ht)}nt&&A.render(_);for(let ze=0,tt=Ce.length;ze<tt;ze++){let ht=Ce[ze];Nt(R,_,ht,ht.viewport)}}else be.length>0&&An(Fe,be,_,B),nt&&A.render(_),Nt(R,_,B)}pe!==null&&$===0&&(Xe.updateMultisampleRenderTarget(pe),Xe.updateRenderTargetMipmap(pe)),J&&k.end(N),_.isScene===!0&&_.onAfterRender(N,_,B),w.resetDefaultState(),ee=-1,ae=null,b.pop(),b.length>0?(I=b[b.length-1],Xe.setTextureUnits(I.state.textureUnits),ve===!0&&L.setGlobalState(N.clippingPlanes,I.state.camera)):I=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,q!==null&&q.renderEnd()};function Ht(_,B,te,J){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)te=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)I.pushLight(_),_.castShadow&&I.pushShadow(_);else if(_.isSprite){let Fe=B.isArrayCamera?_e:ce;if(!_.frustumCulled||_.intersectsFrustum(Fe)){J&&Ue.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Se);let be=fe.update(_),Ce=_.material;Ce.visible&&R.push(_,be,Ce,te,Ue.z,null,B)}}else if(_.isMesh||_.isLine||_.isPoints){let Fe=B.isArrayCamera?_e:ce;if(!_.frustumCulled||_.intersectsFrustum(Fe)){let be=fe.update(_),Ce=_.material;if(J&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ue.copy(_.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ue.copy(be.boundingSphere.center)),Ue.applyMatrix4(_.matrixWorld).applyMatrix4(Se)),Array.isArray(Ce)){let ze=be.groups;for(let tt=0,ht=ze.length;tt<ht;tt++){let Be=ze[tt],ut=Ce[Be.materialIndex];ut&&ut.visible&&R.push(_,be,ut,te,Ue.z,Be,B)}}else Ce.visible&&R.push(_,be,Ce,te,Ue.z,null,B)}}}let we=_.children;for(let Fe=0,be=we.length;Fe<be;Fe++)Ht(we[Fe],B,te,J)}function Nt(_,B,te,J){let{opaque:j,transmissive:we,transparent:Fe}=_;I.setupLightsView(te),ve===!0&&L.setGlobalState(N.clippingPlanes,te),J&&ye.viewport(he.copy(J)),j.length>0&&hn(j,B,te),we.length>0&&hn(we,B,te),Fe.length>0&&hn(Fe,B,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function An(_,B,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[J.id]===void 0){let Be=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:Be?On:dn,minFilter:gi,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let we=I.state.transmissionRenderTarget[J.id],Fe=J.viewport||he;we.setSize(Fe.z*N.transmissionResolutionScale,Fe.w*N.transmissionResolutionScale);let be=N.getRenderTarget(),Ce=N.getActiveCubeFace(),ze=N.getActiveMipmapLevel();N.setRenderTarget(we),N.getClearColor(ie),xe=N.getClearAlpha(),xe<1&&N.setClearColor(16777215,.5),N.clear(),nt&&A.render(te);let tt=N.toneMapping;N.toneMapping=Kn;let ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),I.setupLightsView(J),ve===!0&&L.setGlobalState(N.clippingPlanes,J),hn(_,te,J),Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we),et.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ut=0,Ft=B.length;ut<Ft;ut++){let At=B[ut],{object:Et,geometry:Kt,material:ke,group:on}=At;if(ke.side===Sn&&Et.layers.test(J.layers)){let vt=ke.side;ke.side=cn,ke.needsUpdate=!0,ts(Et,te,J,Kt,ke,on),ke.side=vt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we))}N.setRenderTarget(be,Ce,ze),N.setClearColor(ie,xe),ht!==void 0&&(J.viewport=ht),N.toneMapping=tt}function hn(_,B,te){let J=B.isScene===!0?B.overrideMaterial:null;for(let j=0,we=_.length;j<we;j++){let Fe=_[j],{object:be,geometry:Ce,group:ze}=Fe,tt=Fe.material;tt.allowOverride===!0&&J!==null&&(tt=J),be.layers.test(te.layers)&&ts(be,B,te,Ce,tt,ze)}}function ts(_,B,te,J,j,we){q!==null&&j.isNodeMaterial&&q.setObject(_,j),_.onBeforeRender(N,B,te,J,j,we),_.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),j.onBeforeRender(N,B,te,J,_,we),j.transparent===!0&&j.side===Sn&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,N.renderBufferDirect(te,B,J,j,_,we),j.side=Li,j.needsUpdate=!0,N.renderBufferDirect(te,B,J,j,_,we),j.side=Sn):N.renderBufferDirect(te,B,J,j,_,we),_.onAfterRender(N,B,te,J,j,we)}function ns(_){let B=0;for(let te of _)te.texture!==null&&B++;return B}function _i(_,B,te){B.isScene!==!0&&(B=st);let J=Ne.get(_),j=I.state.lights,we=I.state.shadowsArray,Fe=j.state.version,be=le.getParameters(_,j.state,we,B,te,I.state.lightProbeGridArray),Ce=le.getProgramCacheKey(be),ze=J.programs;J.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;J.envMap=T.get(_.envMap||J.environment,tt),J.envMapRotation=J.environment!==null&&_.envMap===null?B.environmentRotation:_.envMapRotation,ze===void 0&&(_.addEventListener("dispose",Ae),ze=new Map,J.programs=ze,J.programVariants=new Map);let ht=ze.get(Ce);if(ht!==void 0){if(J.currentProgram===ht&&J.lightsStateVersion===Fe)return kn(_,be),ht}else be.uniforms=le.getUniforms(_),q!==null&&_.isNodeMaterial&&q.build(_,te,be),_.onBeforeCompile(be,N),ht=le.acquireProgram(be,Ce),ze.set(Ce,ht),J.uniforms=be.uniforms;let Be=J.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Be.clippingPlanes=L.uniform),kn(_,be),J.needsLights=Pd(_),J.lightsStateVersion=Fe,J.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.sunLights.value=j.state.sun,Be.sunLightShadows.value=j.state.sunShadow,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.sunShadowMatrix.value=j.state.sunShadowMatrix,Be.sunShadowCascade.value=j.state.sunShadowCascade,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=ns(I.state.lightProbeGridArray),J.currentProgram=ht,J.uniformsList=null,ht}function Ys(_,B,te,J,j){let we=Ne.get(_),Fe=we.currentProgram.id+","+J+","+j,be=we.programVariants.get(Fe);return be===void 0?(be=_i(_,B,te),we.programVariants.set(Fe,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=J,we.toneMapping=j),be}function Rt(_){if(_.uniformsList===null){let B=_.currentProgram.getUniforms();_.uniformsList=Hs.seqWithValue(B.seq,_.uniforms)}return _.uniformsList}function kn(_,B){let te=Ne.get(_);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function Cd(_,B,te,J,j){B.isScene!==!0&&(B=st),Xe.resetTextureUnits();let we=B.fog,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,be=pe===null?N.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:dt.workingColorSpace,Ce=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ze=T.get(J.envMap||Fe,Ce),tt=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ht=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Ft=!!te.morphAttributes.color,At=Kn;J.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(At=N.toneMapping);let Et=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Kt=Et!==void 0?Et.length:0,ke=Ne.get(J),on=I.state.lights;if(ve===!0&&(Ee===!0||_!==ae)){let Lt=_===ae&&J.id===ee;L.setState(J,_,Lt)}let vt=!1,Oi=!1;J.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==on.state.version||j.isBatchedMesh&&ke.batching===!1||!j.isBatchedMesh&&ke.batching===!0||j.isBatchedMesh&&ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ke.instancing===!1||!j.isInstancedMesh&&ke.instancing===!0||j.isSkinnedMesh&&ke.skinning===!1||!j.isSkinnedMesh&&ke.skinning===!0||j.isInstancedMesh&&ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ke.instancingMorph===!1&&j.morphTexture!==null||ke.envMap!==ze||J.fog===!0&&ke.fog!==we||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==L.numPlanes||ke.numIntersection!==L.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==ht||ke.morphTargets!==Be||ke.morphNormals!==ut||ke.morphColors!==Ft||ke.morphTargetsCount!==Kt||ke.numLightProbeGrids!==ns(I.state.lightProbeGridArray)?vt=!0:(ke.outputColorSpace!==be||ke.toneMapping!==At)&&(Oi=!0):(vt=!0,ke.__version=J.version);let jt=ke.currentProgram;(vt===!0||Oi===!0)&&(jt=Oi===!0?Ys(J,B,j,be,At):_i(J,B,j),q&&J.isNodeMaterial&&q.onUpdateProgram(J,jt,ke));let ro=!1,vi=!1,Fi=!1,xt=jt.getUniforms(),Yt=ke.uniforms;if(ye.useProgram(jt.program)&&(ro=!0,vi=!0,Fi=!0),J.id!==ee&&(ee=J.id,vi=!0),ro||ae!==_){ye.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",_.projectionMatrix),xt.setValue(F,"viewMatrix",_.matrixWorldInverse);let Wt=xt.map.cameraPosition;Wt!==void 0&&Wt.setValue(F,Ze.setFromMatrixPosition(_.matrixWorld)),yt.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xt.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),ae!==_&&(ae=_,vi=!0,Fi=!0)}if(ke.needsLights&&(on.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",on.state.sunShadowMap,Xe),on.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",on.state.directionalShadowMap,Xe),on.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",on.state.spotShadowMap,Xe),on.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",on.state.pointShadowMap,Xe)),j.isSkinnedMesh){xt.setOptional(F,j,"bindMatrix"),xt.setOptional(F,j,"bindMatrixInverse");let Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),xt.setValue(F,"boneTexture",Lt.boneTexture,Xe))}j.isBatchedMesh&&(xt.setOptional(F,j,"batchingTexture"),xt.setValue(F,"batchingTexture",j._matricesTexture,Xe),xt.setOptional(F,j,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",j._indirectTexture,Xe),xt.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",j._colorsTexture,Xe));let Rn=te.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Y.update(j,te,jt),(vi||ke.receiveShadow!==j.receiveShadow)&&(ke.receiveShadow=j.receiveShadow,xt.setValue(F,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(Yt.envMapIntensity.value=B.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Gx()),vi){if(xt.setValue(F,"toneMappingExposure",N.toneMappingExposure),ke.needsLights&&Id(Yt,Fi),we&&J.fog===!0&&C.refreshFogUniforms(Yt,we),C.refreshMaterialUniforms(Yt,J,Te,Ve,I.state.transmissionRenderTarget[_.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Lt=M,Wt=0;for(let ni of I.state.lightProbeGridArray)ni.texture!==null&&(Lt.textures[Wt]=ni.texture,Lt.min[Wt]=ni.boundingBox.min,Lt.max[Wt]=ni.boundingBox.max,Lt.resolution[Wt]=ni.resolution,Wt++);for(let ni in Lt)Lt[ni].length=Wt;Yt.probesSH.value=Lt.textures,Yt.probesMin.value=Lt.min,Yt.probesMax.value=Lt.max,Yt.probesResolution.value=Lt.resolution}Hs.upload(F,Rt(ke),Yt,Xe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Hs.upload(F,Rt(ke),Yt,Xe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xt.setValue(F,"center",j.center),xt.setValue(F,"modelViewMatrix",j.modelViewMatrix),xt.setValue(F,"normalMatrix",j.normalMatrix),xt.setValue(F,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Lt=J.uniformsGroups;for(let Wt=0,ni=Lt.length;Wt<ni;Wt++){let lh=Lt[Wt];U.update(lh,jt),U.bind(lh,jt)}}return jt}function Id(_,B){_.ambientLightColor.needsUpdate=B,_.lightProbe.needsUpdate=B,_.sunLights.needsUpdate=B,_.sunLightShadows.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function Pd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(_,B,te){let J=Ne.get(_);J.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ne.get(_.texture).__webglTexture=B,Ne.get(_.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,B){let te=Ne.get(_);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(_,B=0,te=0){pe=_,re=B,$=te;let J=null,j=!1,we=!1;if(_){let be=Ne.get(_);if(be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),he.copy(_.viewport),Ie.copy(_.scissor),Ge=_.scissorTest,ye.viewport(he),ye.scissor(Ie),ye.setScissorTest(Ge),ee=-1;return}else if(be.__webglFramebuffer===void 0)Xe.setupRenderTarget(_);else if(be.__hasExternalTextures)Xe.rebindTextures(_,Ne.get(_.texture).__webglTexture,Ne.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let tt=_.depthTexture;if(be.__boundDepthTexture!==tt){if(tt!==null&&Ne.has(tt)&&(_.width!==tt.image.width||_.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(_)}}let Ce=_.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(we=!0);let ze=Ne.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?J=ze[B][te]:J=ze[B],j=!0):_.samples>0&&Xe.useMultisampledRTT(_)===!1?J=Ne.get(_).__webglMultisampledFramebuffer:Array.isArray(ze)?J=ze[te]:J=ze,he.copy(_.viewport),Ie.copy(_.scissor),Ge=_.scissorTest}else he.copy($e).multiplyScalar(Te).floor(),Ie.copy(Je).multiplyScalar(Te).floor(),Ge=it;if(te!==0&&(J=Q),ye.bindFramebuffer(F.FRAMEBUFFER,J)&&ye.drawBuffers(_,J),ye.viewport(he),ye.scissor(Ie),ye.setScissorTest(Ge),j){let be=Ne.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,te)}else if(we){let be=B;for(let Ce=0;Ce<_.textures.length;Ce++){let ze=Ne.get(_.textures[Ce]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ce,ze.__webglTexture,te,be)}}else if(_!==null&&te!==0){let be=Ne.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,te)}ee=-1};function ah(_){let B=Ne.get(_);return(B.__readFormat!==_.format||B.__readType!==_.type)&&(B.__readFormat=_.format,B.__readType=_.type,B.__formatReadable=yt.textureFormatReadable(_.format),B.__typeReadable=yt.textureTypeReadable(_.type)),B}this.readRenderTargetPixels=function(_,B,te,J,j,we,Fe,be=0){if(!(_&&_.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ye.bindFramebuffer(F.FRAMEBUFFER,Ce);try{let ze=_.textures[be],tt=ze.format,ht=ze.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let Be=ah(ze);if(Be.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=_.width-J&&te>=0&&te<=_.height-j&&F.readPixels(B,te,J,j,ue.convert(tt),ue.convert(ht),we)}finally{let ze=pe!==null?Ne.get(pe).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(_,B,te,J,j,we,Fe,be=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(B>=0&&B<=_.width-J&&te>=0&&te<=_.height-j){ye.bindFramebuffer(F.FRAMEBUFFER,Ce);let ze=_.textures[be],tt=ze.format,ht=ze.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let Be=ah(ze);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),F.readPixels(B,te,J,j,ue.convert(tt),ue.convert(ht),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ft=pe!==null?Ne.get(pe).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,Ft);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Au(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ut),F.deleteSync(At),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,B=null,te=0){let J=Math.pow(2,-te),j=Math.floor(_.image.width*J),we=Math.floor(_.image.height*J),Fe=B!==null?B.x:0,be=B!==null?B.y:0;Xe.setTexture2D(_,0),F.copyTexSubImage2D(F.TEXTURE_2D,te,0,0,Fe,be,j,we),ye.unbindTexture()},this.copyTextureToTexture=function(_,B,te=null,J=null,j=0,we=0){let Fe,be,Ce,ze,tt,ht,Be,ut,Ft,At=_.isCompressedTexture?_.mipmaps[we]:_.image;if(te!==null)Fe=te.max.x-te.min.x,be=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,ze=te.min.x,tt=te.min.y,ht=te.isBox3?te.min.z:0;else{let xt=Math.pow(2,-j);Fe=Math.floor(At.width*xt),be=Math.floor(At.height*xt),_.isDataArrayTexture?Ce=At.depth:_.isData3DTexture?Ce=Math.floor(At.depth*xt):Ce=1,ze=0,tt=0,ht=0}J!==null?(Be=J.x,ut=J.y,Ft=J.z):(Be=0,ut=0,Ft=0);let Et=ue.convert(B.format),Kt=ue.convert(B.type),ke;B.isData3DTexture?(Xe.setTexture3D(B,0),ke=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xe.setTexture2DArray(B,0),ke=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(B,0),ke=F.TEXTURE_2D),ye.activeTexture(F.TEXTURE0),ye.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let on=ye.getParameter(F.UNPACK_ROW_LENGTH),vt=ye.getParameter(F.UNPACK_IMAGE_HEIGHT),Oi=ye.getParameter(F.UNPACK_SKIP_PIXELS),jt=ye.getParameter(F.UNPACK_SKIP_ROWS),ro=ye.getParameter(F.UNPACK_SKIP_IMAGES);ye.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),ye.pixelStorei(F.UNPACK_SKIP_ROWS,tt),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,ht);let vi=_.isDataArrayTexture||_.isData3DTexture,Fi=B.isDataArrayTexture||B.isData3DTexture;if(_.isDepthTexture){let xt=Ne.get(_),Yt=Ne.get(B),Rn=Ne.get(xt.__renderTarget),Lt=Ne.get(Yt.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Wt=0;Wt<Ce;Wt++)vi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(_).__webglTexture,j,ht+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(B).__webglTexture,we,Ft+Wt)),F.blitFramebuffer(ze,tt,ze+Fe,tt+be,Be,ut,Be+Fe,ut+be,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||_.isRenderTargetTexture||Ne.has(_)){let xt=Ne.get(_),Yt=Ne.get(B);ye.bindFramebuffer(F.READ_FRAMEBUFFER,O),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Rn=0;Rn<Ce;Rn++)vi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,j,ht+Rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,j),Fi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,we,Ft+Rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,we),j!==0?F.blitFramebuffer(ze,tt,ze+Fe,tt+be,Be,ut,Be+Fe,ut+be,F.COLOR_BUFFER_BIT,F.NEAREST):Fi?F.copyTexSubImage3D(ke,we,Be,ut,Ft+Rn,ze,tt,Fe,be):F.copyTexSubImage2D(ke,we,Be,ut,ze,tt,Fe,be);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Fi?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(ke,we,Be,ut,Ft,Fe,be,Ce,Et,Kt,At.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,we,Be,ut,Ft,Fe,be,Ce,Et,At.data):F.texSubImage3D(ke,we,Be,ut,Ft,Fe,be,Ce,Et,Kt,At):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,we,Be,ut,Fe,be,Et,Kt,At.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,we,Be,ut,At.width,At.height,Et,At.data):F.texSubImage2D(F.TEXTURE_2D,we,Be,ut,Fe,be,Et,Kt,At);ye.pixelStorei(F.UNPACK_ROW_LENGTH,on),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,Oi),ye.pixelStorei(F.UNPACK_SKIP_ROWS,jt),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,ro),we===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(ke),ye.unbindTexture()},this.initRenderTarget=function(_){Ne.get(_).__webglFramebuffer===void 0&&Xe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Xe.setTextureCube(_,0):_.isData3DTexture?Xe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Xe.setTexture2DArray(_,0):Xe.setTexture2D(_,0),ye.unbindTexture()},this.resetState=function(){re=0,$=0,pe=null,ye.reset(),w.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Ki=i=>i*100+(i>=2?20:0);var Jc=[{id:"wait",name:"Wait"},{id:"pass",name:"Pass"},{id:"cancel",name:"Cancel"}].map((i,e)=>({...i,x:-13.5,y:472.5+e*46,w:84,h:40}));var Kc={x:829.5,y:564.5,w:84,h:40},ul={x:836.5,y:474,w:70,h:130.5},Vx={x:836.5+35-37.25,y:476.5,scale:.745};var Hx=17;var GS=900+Hx;var io=1897,bt=()=>{io=io+1831565813|0;let i=Math.imul(io^io>>>15,1|io);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},Pe=(i,e)=>i+bt()*(e-i),Mt=i=>(i-450)/100,Pt=i=>(i-310)/100;function fn(i,e,t,{srgb:n=!0,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new Tr(r);return n&&(o.colorSpace=Jt),o.anisotropy=s,o}function ji(i,e,t=Nn){let n=i/2,s=new t;return s.moveTo(-n+e,-n),s.lineTo(n-e,-n),s.quadraticCurveTo(n,-n,n,-n+e),s.lineTo(n,n-e),s.quadraticCurveTo(n,n,n-e,n),s.lineTo(-n+e,n),s.quadraticCurveTo(-n,n,-n,n-e),s.lineTo(-n,-n+e),s.quadraticCurveTo(-n,-n,-n+e,-n),s}function Xs(i=.06){let e=new Nn,t=.5-i;e.moveTo(-t,-t),e.lineTo(t,-t),e.lineTo(t,t),e.lineTo(-t,t),e.closePath();let n=new Yn(e,{depth:1-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2});return n.translate(0,0,i),n.rotateX(-Math.PI/2),n}function pn(i,e,t,{cast:n=!0,receive:s=!0}={}){let r=new Mr(i,e,t.length),o=new kt,a=new Ke;return t.forEach((l,c)=>{o.position.set(...l.p),o.rotation.set(...l.r??[0,0,0]),o.scale.set(...l.s??[1,1,1]),o.updateMatrix(),r.setMatrixAt(c,o.matrix),l.c!=null&&r.setColorAt(c,a.set(l.c))}),r.castShadow=n,r.receiveShadow=s,r.frustumCulled=!1,r}var so=(i,e,t)=>new Ke().setHSL(i,e,t),dl=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ei=i=>1-Math.pow(1-i,3);var Wx=[[],[],[0,2,3,5,6,8],[0,1,2,3,4,5,6,7,8],[1,2,3,4,5,6,7],[2,6]],$x=[[0,0],[1,0],[2,0],[6,0],[7,0],[8,0],[0,1],[1,1],[2,1],[3,1],[5,1],[6,1],[7,1],[8,1]],Xx=[[0,4],[0,5],[8,4],[8,5]];function fl(i,e){return i<0||e<0||i>=9||e>=6||Xx.some(([t,n])=>t===i&&n===e)?"gap":Wx[e].includes(i)?"interior":$x.some(([t,n])=>t===i&&n===e)?"grounds":"printed"}var rn=(i,e=1,t=[])=>Array.from({length:e},()=>({kind:i,need:t})),pl=[{name:"Left Vigil",cells:[[3,0]],doors:[{cell:[3,0],side:"l"},{cell:[3,0],side:"b"}],lock:"gold",type:"sacred",icons:rn("act"),exterior:!0,text:"Turn the Left Vigil on"},{name:"The Last Vigil",cells:[[4,1]],doors:[{cell:[4,1],side:"t"},{cell:[4,1],side:"b"}],lock:"gold",type:"sacred",icons:rn("act"),exterior:!0,text:"The game ends at once if both the Left and Right Vigil are on"},{name:"Right Vigil",cells:[[5,0]],doors:[{cell:[5,0],side:"r"},{cell:[5,0],side:"b"}],lock:"gold",type:"sacred",icons:rn("act"),exterior:!0,text:"Turn the Right Vigil on"},{name:"Turning Hall",cells:[[1,2]],doors:[{cell:[1,2],side:"t"},{cell:[1,2],side:"r"},{cell:[1,2],side:"b"}],lock:null,type:"passage",icons:rn("boon"),tile:!0,text:"At noon and at night, turn this clockwise"},{name:"Turning Hall",cells:[[7,2]],doors:[{cell:[7,2],side:"t"},{cell:[7,2],side:"l"},{cell:[7,2],side:"b"}],lock:null,type:"passage",icons:rn("boon"),tile:!0,text:"At noon and at night, turn this clockwise"},{name:"The Will",cells:[[4,0]],doors:[{cell:[4,0],side:"b"}],lock:null,type:"sacred",icons:[...rn("rest"),...rn("pray"),...rn("act")],text:"Look at 3 Objective cards, you may swap one of the party's for one of them"},{name:"The Crypt",cells:[[4,2]],doors:["t","r","b","l"].map(i=>({cell:[4,2],side:i})),lock:null,type:"sacred",icons:[...rn("rest",2),...rn("boon")],text:"Ghosts (re)deploy here. Resting here: lose 2 Sanity"},{name:"Boiler",cells:[[1,5]],doors:[{cell:[1,5],side:"t"},{cell:[1,5],side:"r"}],lock:null,type:"utility",icons:rn("act"),text:"Turn the Water on. While on, no one who Rests loses Sanity at dawn"},{name:"Cloakroom",cells:[[3,5]],doors:[{cell:[3,5],side:"t"},{cell:[3,5],side:"l"},{cell:[3,5],side:"r"}],lock:null,type:"storage",icons:rn("act"),text:"Draw 1 Objective card, then you may discard 1 other"},{name:"Foyer",cells:[[4,5]],doors:[{cell:[4,5],side:"t"},{cell:[4,5],side:"l"},{cell:[4,5],side:"r"}],lock:null,type:"passage",icons:[...rn("stash"),...rn("act")],text:"Lose 1 Sanity: move or turn 1 Interior room. Not a Passage, nor a room with a player or ghost inside"},{name:"Peddler's Stall",cells:[[5,5]],doors:[{cell:[5,5],side:"t"},{cell:[5,5],side:"l"},{cell:[5,5],side:"r"}],lock:null,type:"storage",icons:rn("act",3),text:"Draw 2 Common and 1 Rare Item card. Buy any of them, discard the rest. Iron Key costs 2 Sovereigns, Golden 5"},{name:"Generator",cells:[[7,5]],doors:[{cell:[7,5],side:"t"},{cell:[7,5],side:"l"}],lock:null,type:"utility",icons:rn("act"),text:"Turn the Power on. While on, all investigators gain 1 Action each half"}];function jc(i){let e=i.order||["inv","rest","pray","stash","act","boon"],t=[],n=!!i.sp;for(let s of e)for(let r=0;r<(i[s]||0);r++)t.push({kind:s,need:[]});if(i.g){let s=[].concat(i.g.need);for(let r of e)for(let o=0;o<(i.g[r]||0);o++)t.push({kind:r,need:s})}return n&&!t.some(s=>s.kind==="act"||s.kind==="boon")&&!i.on&&t.push({kind:"boon",need:[]}),t}var qx=(i,e,t,n)=>fn(i,i,s=>{s.fillStyle="#808080",s.fillRect(0,0,i,i);for(let r=0;r<i*i/e;r++){let o=Pe(t,n)|0;s.fillStyle=`rgba(${o},${o},${o},.35)`;let a=Pe(.6,3.4);s.beginPath(),s.arc(bt()*i,bt()*i,a,0,7),s.fill()}},{srgb:!1}),ml=[150,450,750],Qc=25,eh=i=>[[-i,220-i],[900+i,220-i],[900+i,420+i],[800+i,420+i],[800+i,620+i],[100-i,620+i],[100-i,420+i],[-i,420+i]];function gd(i,e){let t=[];e.wrapS=e.wrapT=ws,e.repeat.set(3,3);let n=new pt(new wn(76.8,43.2),new mt({map:e,bumpMap:e,bumpScale:2.2,roughness:1,color:11847860}));n.rotation.x=-Math.PI/2,n.position.y=-.1,n.receiveShadow=!0,i.add(n);let s=2700,r=1260,o=3,a=(C,D)=>{C.fillStyle=D?"#777":"#1a100a",C.fillRect(0,0,s,r);for(let P=0;P<420;P+=14)for(let L=-Pe(0,110);L<900;){let Z=Pe(80,190),A=Pe(-9,9);C.fillStyle=D?`rgb(${150+A*3},${150+A*3},${150+A*3})`:`rgb(${74+A},${49+A*.8},${31+A*.6})`,C.fillRect(L*o+1.5,P*o+1.5,Z*o-3,14*o-3);for(let Y=0;Y<9;Y++){let V=(P+Pe(1,13))*o;C.strokeStyle=D?`rgba(60,60,60,${Pe(.1,.5)})`:`rgba(${bt()<.3?"190,130,80":"18,9,4"},${Pe(.05,.28)})`,C.lineWidth=Pe(.6,2),C.beginPath(),C.moveTo(L*o+3,V),C.bezierCurveTo((L+Z*.3)*o,V+Pe(-5,5),(L+Z*.7)*o,V+Pe(-5,5),(L+Z)*o-3,V),C.stroke()}C.fillStyle=D?"#333":"#080402";for(let Y of[4,10])C.beginPath(),C.arc((L+3)*o,(P+Y)*o,1.8,0,7),C.fill();L+=Z}},l=C=>fn(s,r,D=>{if(a(D,C),!C){D.setLineDash([17,13]),D.lineWidth=3,D.strokeStyle="rgba(226,186,120,.5)";for(let P=2;P<6;P++)for(let L=0;L<9;L++)fl(L,P)==="interior"&&(D.beginPath(),D.roundRect((L*100+6)*o,(Ki(P)-220+14+6)*o,88*o,88*o,20),D.stroke())}}),c=l(!1),h=l(!0);h.colorSpace=Bn;let f=new Nn;eh(8).forEach(([C,D],P)=>f[P?"lineTo":"moveTo"](Mt(C),-Pt(D))),f.closePath();let d=new Ri(f),u=d.attributes.uv,g=d.attributes.position;for(let C=0;C<u.count;C++)u.setXY(C,(g.getX(C)+4.5)/9,1-(-g.getY(C)-Pt(206))/4.2);let v=new pt(d,new mt({map:c,bumpMap:h,bumpScale:3,roughness:.62,metalness:.02}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,i.add(v);let p=new pt(new wn(9,2),new qt({transparent:!0,depthWrite:!1,map:fn(1800,400,C=>{C.setLineDash([12,9]),C.lineWidth=2,C.strokeStyle="rgba(205,226,190,.42)";for(let D=0;D<2;D++)for(let P=0;P<9;P++)fl(P,D)==="grounds"&&(C.beginPath(),C.roundRect(P*200+12,D*200+12,176,176,14),C.stroke())})}));p.rotation.x=-Math.PI/2,p.position.set(0,-.085,Pt(100)),i.add(p);let m=qx(256,26,20,235);m.wrapS=m.wrapT=Vi;let S=C=>fn(1024,1024,(D,P)=>{D.fillStyle=C?"#8a8a8a":"#b9bab8",D.fillRect(0,0,P,P);for(let L=0;L<900;L++){let Z=bt()*P,A=bt()*P,Y=Pe(8,60),V=bt()<.5?40:235,de=D.createRadialGradient(Z,A,0,Z,A,Y);de.addColorStop(0,`rgba(${V},${V},${V},.16)`),de.addColorStop(1,`rgba(${V},${V},${V},0)`),D.fillStyle=de,D.fillRect(Z-Y,A-Y,2*Y,2*Y)}for(let L=0;L<16e3;L++){let Z=bt()<.6?25:240;D.fillStyle=`rgba(${Z},${Z},${Z},${Pe(.08,.4)})`,D.beginPath(),D.arc(bt()*P,bt()*P,Pe(.6,3.2),0,7),D.fill()}for(let L=0;L<150;L++){let Z=bt()*P,A=bt()*P;D.strokeStyle="rgba(15,15,18,.5)",D.lineWidth=Pe(.8,2.4),D.beginPath(),D.moveTo(Z,A);for(let Y=0;Y<5;Y++)D.lineTo(Z+=Pe(-22,22),A+=Pe(-22,22));D.stroke()}if(!C)for(let L=0;L<130;L++){let Z=bt()*P,A=bt()*P,Y=Pe(12,55),V=D.createRadialGradient(Z,A,0,Z,A,Y);V.addColorStop(0,"rgba(66,96,52,.42)"),V.addColorStop(1,"rgba(66,96,52,0)"),D.fillStyle=V,D.fillRect(Z-Y,A-Y,2*Y,2*Y)}},{srgb:!C}),E=S(!1),M=S(!0);for(let C of[E,M])C.wrapS=C.wrapT=Vi;let R=new mt({map:E,roughness:.95,bumpMap:M,bumpScale:3.5});R.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    vec4 wp = vec4(position, 1.); vec3 wn = normal;
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp;
    #endif
    wp = modelMatrix * wp; vMapUv = vBumpMapUv = (abs(wn.y) > .5 ? wp.xz : vec2(wp.x + wp.z, wp.y)) * .62;`)};let I=[],x=[],b=[],k=new mt({color:1381914,roughness:1});eh(7).forEach(([C,D],P,L)=>{let[Z,A]=L[(P+1)%L.length];if(P===0){let Y=C;for(let V of ml)b.push([Y,D,V-Qc-7,D]),Y=V+Qc+7;b.push([Y,D,Z,A])}else b.push([C,D,Z,A])});let N=()=>so(Pe(.08,.6),Pe(.01,.05),Pe(.24,.5)),z=(C,D,P,L,Z,A,Y,V,de,ue,w=0)=>{let U=Math.abs(P-C)>Math.abs(L-D),se=Math.sign(U?P-C:L-D),G=Math.abs(U?P-C:L-D)+2*w,oe=-w;for(;oe<G-w-.1;){let K=Pe(V,de);G-w-oe-K<V&&(K=G-w-oe);let ne=oe+K/2,Ae=U?C+se*ne:C,Me=U?D:D+se*ne,Oe=(K-1.7)/100,me=Y*Pe(.94,1.06);ue.push({p:[Mt(Ae)+Pe(-.004,.004),Z,Pt(Me)+Pe(-.004,.004)],r:[0,Pe(-.012,.012),0],s:U?[Oe,A*.97,me]:[me,A*.97,Oe],c:N()}),oe+=K}};for(let C of b){for(let A=0;A<3;A++)z(...C,-.1+A*.145,.145,.15,15,34,I,A%2?0:7);let D=C[1]===C[3],P=(A,Y)=>D?[C[0],C[1]+A,C[2],C[3]+A]:[C[0]+A,C[1],C[2]+A,C[3]];z(...P(-5.3,0),.335,.06,.1,14,34,x,9),z(...P(5.3,1),.335,.06,.1,14,34,x,9);let L=new pt(new zt(1,1,1),k),Z=Math.abs(C[2]-C[0])+Math.abs(C[3]-C[1]);L.scale.set(D?Z/100:.185,.47,D?.185:Z/100),L.position.set(Mt((C[0]+C[2])/2),.135,Pt((C[1]+C[3])/2)),L.castShadow=L.receiveShadow=!0,i.add(L)}i.add(pn(Xs(.07),R,I),pn(Xs(.09),R,x));let q=[],Q=[],O=[];eh(7).forEach(([C,D],P)=>{let L=P===3||P===6,Z=L?.18:.25,A=L?.5:.6;q.push({p:[Mt(C),-.1,Pt(D)],s:[Z,A,Z],c:N()}),Q.push({p:[Mt(C),A-.1,Pt(D)],s:[Z+(L?.02:.06),.06,Z+(L?.02:.06)],c:N()})});for(let C of ml)for(let D of[-1,1]){let P=C+D*(Qc+5);q.push({p:[Mt(P),-.1,Pt(213)],s:[.16,.56,.24],c:N()}),Q.push({p:[Mt(P),.46,Pt(213)],s:[.21,.05,.29],c:N()}),O.push([Mt(P),.51,Pt(213)])}i.add(pn(Xs(.05),R,q),pn(Xs(.12),R,Q));let W=new mt({color:2764856,roughness:.45,metalness:.75}),re=new qt({color:16761962,toneMapped:!1});i.add(pn(new zt(.06,.085,.06),re,O.map(C=>({p:[C[0],C[1]+.05,C[2]]})),{cast:!1,receive:!1})),i.add(pn(new zt(1,1,1),W,O.flatMap(([C,D,P])=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([L,Z])=>({p:[C+L*.034,D+.05,P+Z*.034],s:[.012,.1,.012]})).concat([0,1].map(L=>({p:[C,D+.1,P],s:L?[.08,.01,.01]:[.01,.01,.08]})))),{receive:!1}));let $=fn(128,128,C=>{let D=C.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"rgba(255,214,140,.95)"),D.addColorStop(.25,"rgba(255,160,64,.36)"),D.addColorStop(1,"rgba(255,130,40,0)"),C.fillStyle=D,C.fillRect(0,0,128,128)});for(let[C,D,P]of O){let L=new qn(new Dn({map:$,blending:Jn,depthWrite:!1}));L.position.set(C,D+.14,P),L.scale.setScalar(.5),L.renderOrder=6,i.add(L);let Z=bt()*9;t.push(A=>L.scale.setScalar(.5+.03*Math.sin(A*8+Z)+.02*Math.sin(A*21+Z)))}let pe=ml.map((C,D)=>{let P=new Zn(16754253,1.7,2.6,1.7);return P.position.set(Mt(C),.75,Pt(213)),i.add(P),t.push(L=>{P.intensity=1.7*(.9+.07*Math.sin(L*9+D*2)+.06*Math.sin(L*23.7+D*5))}),P}),ee=C=>{let D=R.clone();return D.onBeforeCompile=R.onBeforeCompile,D.color.set(C),D},ae=new Zn(16754253,1.5,2,1.6);ae.position.set(Mt(450),.8,Pt(662)),i.add(ae);let he=new mt({color:5913122,roughness:.75,bumpMap:m,bumpScale:1}),Ie=[];for(let C of ml)for(let D=0;D<5;D++)Ie.push({p:[Mt(C-20+D*10),-.09,Pt(211)],s:[.094,.085,.3],c:so(.07,.4,Pe(.5,.75))});i.add(pn(Xs(.04),he,Ie));let Ge=fn(512,256,C=>{C.fillStyle="#4e301a",C.fillRect(0,0,512,256);for(let D=0;D<512;D+=37){let P=Pe(-12,12);C.fillStyle=`rgb(${88+P},${56+P*.7},${32+P*.5})`,C.fillRect(D+2,0,33,256);for(let L=0;L<14;L++){C.strokeStyle=`rgba(${bt()<.3?"200,140,90":"25,12,5"},${Pe(.1,.35)})`,C.lineWidth=Pe(.6,2);let Z=D+Pe(4,33);C.beginPath(),C.moveTo(Z,0),C.bezierCurveTo(Z+Pe(-4,4),90,Z+Pe(-4,4),170,Z+Pe(-3,3),256),C.stroke()}}}),ie=(C,D,P,L,Z,A,Y)=>{let V=new pt(new zt(L,Z,A),Y);return V.position.set(C,D,P),V.castShadow=V.receiveShadow=!0,i.add(V),V},xe=Pt(626),Le=ee(10134187),Ve=new mt({color:1182470,roughness:1});ie(Mt(450),.35,xe,.84,.12,.27,Le),ie(Mt(450),.37,xe-.008,.68,.12,.185,Ve);let Te=new mt({map:Ge,roughness:.7,bumpMap:Ge,bumpScale:1.5});for(let C of[-1,1]){ie(Mt(450)+C*.163,.43,xe-.008,.31,.02,.165,Te);for(let Z of[-.045,.045])ie(Mt(450)+C*.163,.443,xe-.008+Z,.3,.008,.022,W);let D=new pt(new Or(.024,.006,8,24),new mt({color:14725722,metalness:.9,roughness:.25,emissive:6963728,emissiveIntensity:.4}));D.rotation.x=Math.PI/2,D.position.set(Mt(450)+C*.04,.45,xe-.004),i.add(D),ie(Mt(450)+C*.44,.44,xe,.08,.05,.08,W),ie(Mt(450)+C*.44,.49,xe,.05,.05,.05,re);let P=new qn(new Dn({map:$,blending:Jn,depthWrite:!1}));P.position.set(Mt(450)+C*.44,.6,xe),P.scale.setScalar(.42),P.renderOrder=6,i.add(P);let L=bt()*9;t.push(Z=>P.scale.setScalar(.42+.03*Math.sin(Z*8+L)+.02*Math.sin(Z*21+L)))}ie(Mt(450),.441,xe-.008,.012,.01,.17,Ve);let We=ie(Mt(450),.02,Pt(645),.74,.12,.13,ee(9147292));We.castShadow=!1;let gt=new Ot;gt.setAttribute("position",new ft([0,0,0,.5,.12,.45,0,.04,1.1,-.5,.12,.45],3)),gt.setIndex([0,1,2,0,2,3]),gt.computeVertexNormals();let $e=new mt({color:14209704,roughness:.9,side:Sn}),Je=[],it=(C,D,P,L)=>Je.push({p:[C,D,P],r:[Pe(-.7,.7),Pe(0,6.28),Pe(-.7,.7)],s:[L,L,L],c:so(Pe(.27,.36),Pe(.28,.46),Pe(.11,.25))});for(let[C,D,P,L]of b){let Z=Math.hypot(P-C,L-D),A=(L-D)/Z,Y=-(P-C)/Z;for(let V=Pe(4,20);V<Z;){let de=Pe(16,75)|0,ue=Pe(7,24),w=bt()<.8?1:.2;for(let U=0;U<de;U++){let se=V+(bt()+bt()-1)*ue,G=bt(),oe=G<.5?Pe(-.08,.4):Pe(.38,.44),K=G<.5?Pe(8,13)*w:Pe(-8,11)*w;se<0||se>Z||Math.abs(C+(P-C)*se/Z-450)<58&&D+(L-D)*se/Z>600||it(Mt(C+(P-C)*se/Z+A*K),oe,Pt(D+(L-D)*se/Z+Y*K),Pe(.05,.088))}V+=Pe(16,52)}}let ce=(C,D,P,L)=>{let Z=L*2.2;for(let Y=0;Y<Z;Y++){let V=Pe(0,6.28),de=Math.acos(Pe(0,1)),ue=P*Pe(.8,1.05);it(Mt(C)+ue*Math.sin(de)*Math.cos(V),-.1+ue*Math.cos(de)*.95,Pt(D)+ue*Math.sin(de)*Math.sin(V),Pe(.05,.085))}let A=new pt(new mi(P*.86,14,10),new mt({color:726028,roughness:1}));A.position.set(Mt(C),-.1,Pt(D)),A.castShadow=!0,i.add(A)};for(let C of[[-32,452,.24,420],[-14,446,.17,240],[931,450,.25,430],[78,648,.2,330],[58,634,.14,190],[828,646,.22,360],[-48,232,.2,300],[950,238,.2,300],[-40,660,.34,700],[-70,632,.25,400],[950,662,.33,700],[372,654,.13,180],[530,654,.13,180]])ce(...C);i.add(pn(gt,$e,Je));let _e=new Ot;_e.setAttribute("position",new ft([-.09,0,0,.09,0,0,.1,1,.35],3)),_e.setAttribute("normal",new ft([0,1,0,0,1,0,0,1,0],3)),_e.setIndex([0,1,2]);let ve=[],Ee=(C,D)=>D>204&&D<436&&C>-16&&C<916||D>420&&D<636&&C>84&&C<816;for(;ve.length<15e3;){let C=Pe(-190,1090),D=Pe(-70,690);if(Ee(C,D)||D<200&&C>0&&C<900&&bt()<.6)continue;let P=Pe(.05,.12);ve.push({p:[Mt(C),-.1,Pt(D)],r:[0,Pe(0,6.28),0],s:[P,P,P],c:so(Pe(.28,.38),Pe(.22,.4),Pe(.1,.22))})}i.add(pn(_e,$e,ve,{cast:!1}));let Se=[],Ze=[],Ue=[],st=[],nt=(C,D,P,L)=>{let Z=Math.hypot(P-C,L-D),A=V=>[Mt(C+(P-C)*V/Z),Pt(D+(L-D)*V/Z)],Y=D===L;for(let V=3;V<Z;V+=8){let[de,ue]=A(V);Se.push({p:[de,.13,ue]}),Ze.push({p:[de,.39,ue]})}for(let V of[.02,.28]){let[de,ue]=A(Z/2);Ue.push({p:[de,V,ue],s:Y?[Z/100,.026,.026]:[.026,.026,Z/100]})}for(let V=0;V<=Z+.1;V+=Z/Math.round(Z/100)){let[de,ue]=A(V);Ue.push({p:[de,.16,ue],s:[.065,.54,.065]}),st.push({p:[de,.46,ue]})}};nt(-12,-12,912,-12),nt(-12,-12,-12,203),nt(912,-12,912,203),i.add(pn(new pi(.011,.011,.46,6),W,Se),pn(new Rr(.024,.075,4),W,Ze),pn(new zt(1,1,1),W,Ue),pn(new mi(.047,12,8),W,st));let rt=(C,D,P,L=new Nn)=>(L.moveTo(-C/2+P,-D/2),L.lineTo(C/2-P,-D/2),L.quadraticCurveTo(C/2,-D/2,C/2,-D/2+P),L.lineTo(C/2,D/2-P),L.quadraticCurveTo(C/2,D/2,C/2-P,D/2),L.lineTo(-C/2+P,D/2),L.quadraticCurveTo(-C/2,D/2,-C/2,D/2-P),L.lineTo(-C/2,-D/2+P),L.quadraticCurveTo(-C/2,-D/2,-C/2+P,-D/2),L),F=(C,D,P)=>{let L=new Yn(C,{depth:D,bevelEnabled:P>0,bevelThickness:P,bevelSize:P,bevelSegments:3,curveSegments:6});return L.rotateX(-Math.PI/2),L},Tt=()=>{let C=new Ut,D=.7,P=.4,L=new pt(F(rt(D-.05,P-.05,.05),.135,.025),ee(9409176));return L.position.y=-.16,L.castShadow=L.receiveShadow=!0,C.add(L),i.add(C),C},et=[Tt(),Tt(),Tt()],yt=Tt(),ye=new Ut,ot=new mt({color:10510639,roughness:.6,map:fn(256,256,C=>{C.fillStyle="#b9a089",C.fillRect(0,0,256,256);for(let D=0;D<260;D++){let P=bt()*256;C.strokeStyle=`rgba(40,18,6,${Pe(.06,.3)})`,C.lineWidth=Pe(.6,2.2),C.beginPath(),C.moveTo(0,P),C.bezierCurveTo(80,P+Pe(-6,6),170,P+Pe(-6,6),256,P),C.stroke()}C.fillStyle="rgba(15,6,2,.85)";for(let D of[0,64,128,192])C.fillRect(0,D,256,4)})}),Ne=new mt({color:14724434,roughness:.3,metalness:.8}),Xe=new mt({color:5857903,roughness:.42,metalness:.7}),T=(C,D,P,L,Z,A,Y,V=ye)=>{let de=new pt(new zt(C,D,P),Y);return de.position.set(L,Z,A),V.add(de),de};T(.66,.3,.03,0,.15,.195,ot),T(.66,.3,.03,0,.15,-.195,ot),T(.03,.3,.42,-.315,.15,0,ot),T(.03,.3,.42,.315,.15,0,ot),T(.62,.02,.38,0,.16,0,new qt({color:5911824}));for(let C of[-.2,.2])T(.07,.31,.45,C,.15,0,Xe).scale.y=.98;for(let C of[-.31,.31])T(.06,.09,.435,C,.045,0,Ne);T(.68,.03,.035,0,.29,.2,Ne);let y=new Ut,X=(C,D,P,L=0)=>{let Z=new pt(new pi(C,C,D,30,1,!1,0,Math.PI),P);Z.rotation.z=Math.PI/2,Z.scale.x=.62,Z.position.set(L,0,.21),y.add(Z)};ot.side=Sn,X(.212,.66,ot),X(.224,.07,Xe,-.2),X(.224,.07,Xe,.2),X(.22,.03,Ne,-.32),X(.22,.03,Ne,.32),T(.68,.03,.035,0,.01,.42,Ne,y),T(.12,.13,.03,0,-.03,.44,Ne,y),T(.025,.05,.01,0,-.04,.457,new qt({color:1182212}),y),y.position.set(0,.31,-.21),ye.add(y);let fe=new Ut;ye.add(fe),ye.traverse(C=>{C.isMesh&&(C.castShadow=C.receiveShadow=!0)}),i.add(ye);let le=new Zn(16758886,.9,1.7,1.5);return i.add(le),{anims:t,slabs:et,chestStone:yt,chest:ye,lid:y,cards:fe,oak:ot,brass:Ne,chestLight:le}}var Qi={rooms:[{n:"The Folly",c:1,d:"tlrb",act:1,sp:"Draw 3 Investigation cards: resolve 1, discard the other 2",out:1,type:"passage",lines:["Draw 3 Investigation","cards: resolve 1,","discard the other 2"]},{n:"Hedge Maze",c:1,d:"tlrb",inv:3,on:"inv",sp:"Investigating here costs 2 Actions instead of 1",out:1,type:"passage",lines:["Investigating here","costs 2 Actions","instead of 1"]},{n:"Stairs",c:2,d:"lrb",inv:2,type:"passage",lines:null},{n:"Dark Stairs",c:1,d:"lrb",inv:2,type:"passage",lines:null,off:1},{n:"Dead End",c:1,d:"b",inv:1,type:"passage",lines:null},{n:"Collapsed Hall",c:1,d:"b",inv:1,type:"passage",lines:null},{n:"Hallway",c:2,d:"tb",inv:1,type:"passage",lines:null},{n:"Dark Hallway",c:1,d:"tb",inv:1,type:"passage",lines:null,off:1},{n:"Dogleg",c:2,d:"lb",inv:1,type:"passage",lines:null},{n:"Long Gallery",c:1,d:"lr",inv:2,sp:"Entering here: lose 1 Sanity",type:"passage",lines:["Entering here:","lose 1 Sanity"]},{n:"Secret Passage",c:1,d:"b",act:3,req:"key",sp:"Move to any revealed Passage room other than the Turning Halls",type:"passage",lines:["Move to any revealed","Passage room other than","the Turning Halls"]},{n:"Servants' Stairs",c:1,d:"tlrb",inv:1,type:"passage",lines:null},{n:"Junction",c:2,d:"lrb",inv:1,type:"passage",lines:null},{n:"Dark Dogleg",c:1,d:"lb",inv:1,type:"passage",lines:null,off:1},{n:"Dark Junction",c:1,d:"lrb",inv:1,type:"passage",lines:null,off:1},{n:"Revolving Door",c:1,d:"tb",inv:1,act:1,sp:"Swap places with any other player in a Passage room",type:"passage",lines:["Swap places with any","other player in a","Passage room"]},{n:"Electrolier Hall",c:1,d:"tb",inv:1,g:{need:"power",boon:1},sp:"Entering here costs no Action",type:"passage",lines:["Entering here costs","no Action"],off:1},{n:"Paternoster",c:1,d:"b",g:{need:"power",act:2},sp:"Move to any revealed room in the same row that is not locked",type:"passage",lines:["Move to any revealed","room in the same row","that is not locked"]},{n:"The Armory",c:1,d:"tb",inv:3,req:"gold",on:"inv",sp:"These Investigations are not used up: use each once a day",type:"storage",lines:["These Investigations are","not used up: use each","once a day"]},{n:"Closet",c:1,d:"b",inv:2,stash:1,type:"storage",lines:null},{n:"The Deadfall",c:1,d:"tlb",inv:1,sp:"Entering here: draw 5 Investigation cards, and resolve the harmful ones",type:"storage",lines:["Entering here: draw 5","Investigation cards, and","resolve the harmful ones"]},{n:"Attic",c:1,d:"b",inv:2,on:"inv",sp:"Draw 1 Rare Item card instead of an Investigation card",type:"storage",lines:["Draw 1 Rare Item","card instead of an","Investigation card"],onSkip:1},{n:"Dumbwaiter",c:1,d:"b",inv:1,stash:1,act:1,sp:"Move to any other revealed Interior Storage room",type:"storage",lines:["Move to any other","revealed Interior","Storage room"]},{n:"Key Bench",c:1,d:"tb",inv:1,act:1,stash:1,sp:"Discard 2 Item cards from the Stash: gain 1 Iron Key, or discard 5 for 1 Golden Key",type:"storage",lines:["Discard 2 Item cards from the","Stash: gain 1 Iron Key, or","discard 5 for 1 Golden Key"]},{n:"Records Room",c:1,d:"tb",inv:1,act:1,sp:"Draw 3 Interior rooms: put 1 back on top, discard the other 2",type:"storage",lines:["Draw 3 Interior rooms: put 1","back on top, discard the other 2"],stash:1},{n:"Reliquary",c:1,d:"tb",inv:1,act:1,req:"gold",sp:"Draw 3 Rare Item cards: keep 1, discard the other 2",type:"storage",lines:["Draw 3 Rare Item","cards: keep 1, discard","the other 2"],stash:1},{n:"The Storeroom",c:1,d:"lrb",inv:2,on:"inv",sp:"Draw 2 Common Item cards instead of an Investigation card",type:"storage",lines:["Draw 2 Common Item","cards instead of an","Investigation card"],stash:1},{n:"Wine Cellar",c:1,d:"tb",inv:2,type:"storage",lines:null},{n:"Potting Shed",c:1,d:"tlrb",inv:2,act:1,sp:"Draw 2 Common Item cards: keep 1, give 1 to another player",out:1,type:"storage",lines:["Draw 2 Common Item","cards: keep 1, give","1 to another player"]},{n:"Wishing Well",c:1,d:"tlrb",g:{need:"water",act:2},sp:"Lose 3 Sovereigns: draw 2 Common or 1 Rare Item card",out:1,type:"utility",lines:["Lose 3 Sovereigns:","draw 2 Common or","1 Rare Item card"]},{n:"Fountain",c:1,d:"tlrb",g:{need:"water",act:1},sp:"Gain 2 Sovereigns",out:1,type:"utility",lines:["Gain 2 Sovereigns"]},{n:"Bathroom",c:1,d:"b",inv:1,g:{need:"water",rest:1},type:"utility",lines:null},{n:"Hydraulic Lift",c:1,d:"b",req:"key",g:{need:["power","water"],act:1},sp:"Move to any other revealed Interior room",type:"utility",lines:["Move to any other","revealed Interior room"]},{n:"Clock Room",c:1,d:"tb",inv:1,act:1,sp:"Give any number of your Actions to another player",type:"utility",lines:["Give any number of","your Actions to","another player"],off:1},{n:"Dining Hall",c:1,d:"lrb",act:1,req:"key",sp:"Every player here gains 3 Actions",type:"utility",lines:["Every player here","gains 3 Actions"],inv:1},{n:"Flooded Cellar",c:1,d:"tlrb",inv:2,sp:"Entering here costs 2 extra Actions",type:"utility",lines:["Entering here costs","2 extra Actions"]},{n:"Furnace Room",c:1,d:"tb",act:1,sp:"Lose 1 Action per player: no Sanity is lost at dawn. The Haunting card still applies",type:"utility",lines:["Lose 1 Action per player: no","Sanity is lost at dawn. The","Haunting card still applies"]},{n:"Kitchen",c:1,d:"tb",inv:1,g:{need:"water",boon:1},sp:"Once a day, entering here: gain 2 Actions",type:"utility",lines:["Once a day, entering","here: gain 2 Actions"]},{n:"Laundry Room",c:1,d:"b",g:{need:"water",inv:2},type:"utility",lines:null},{n:"Switch Room",c:1,d:"tb",inv:1,act:1,sp:"Turn the Power on. While on, all investigators gain 1 Action each half",type:"utility",lines:["Turn the Power on.","While on, all","investigators gain","1 Action each half"]},{n:"Pump Room",c:1,d:"tb",inv:1,act:1,sp:"Turn the Water on. While on, no one who Rests loses Sanity at dawn",type:"utility",lines:["Turn the Water on.","While on, no one","who Rests loses","Sanity at dawn"]},{n:"Laboratory",c:1,d:"lb",inv:1,g:{need:"power",act:1},sp:"Lose 1 Sanity: discard your investigator. Draw 2 investigators, keep 1",type:"utility",lines:["Lose 1 Sanity: discard","your investigator. Draw","2 investigators, keep 1"],req:"key"},{n:"The Workshop",c:1,d:"tb",inv:1,g:{need:"power",act:1},sp:"Discard 2 Common or Uncommon Items: draw 1 from the Rare Item deck",type:"utility",lines:["Discard 2 Common or","Uncommon Items: draw 1","from the Rare Item deck"]},{n:"The Dovecote",c:1,d:"tlrb",inv:1,act:2,sp:"Send any Item cards, keys or Sovereigns to another player",out:1,type:"chamber",lines:["Send any Item cards,","keys or Sovereigns","to another player"]},{n:"Gazebo",c:1,d:"tlrb",act:1,sp:"Reveal 1 Exterior room in any empty slot on the grounds",out:1,type:"chamber",lines:["Reveal 1 Exterior room","in any empty slot","on the grounds"]},{n:"Stables",c:1,d:"tlrb",inv:1,act:1,sp:"Move to the Foyer or to any revealed Exterior room",out:1,type:"utility",lines:["Move to the Foyer","or to any revealed","Exterior room"]},{n:"Bell Tower",c:1,d:"tlrb",inv:1,act:1,sp:"The ghosts do not move at the next Haunting card",out:1,type:"chamber",lines:["The ghosts do not","move at the next","Haunting card"]},{n:"Chapel Ruins",c:1,d:"tlrb",inv:1,pray:1,out:1,type:"sacred",lines:null},{n:"The Ballroom",c:1,d:"tlrb",g:{need:"power",act:1},req:"key",sp:"Name another player: they move here",type:"chamber",lines:["Name another player:","they move here"]},{n:"Billiard Room",c:1,d:"tb",inv:1,rest:2,on:"rest",sp:"Resting here: start tomorrow morning with 2 fewer Actions",type:"chamber",lines:["Resting here: start","tomorrow morning with","2 fewer Actions"]},{n:"Morning Room",c:1,d:"tb",inv:1,rest:2,req:"key",on:"rest",sp:"Resting here: start tomorrow morning with 2 extra Actions",type:"chamber",lines:["Resting here: start","tomorrow morning with","2 extra Actions"]},{n:"Swimming Pool",c:1,d:"tb",inv:1,req:"key",g:{need:"water",act:1},sp:"Gain 1 Sanity and 2 Actions",type:"chamber",lines:["Gain 1 Sanity","and 2 Actions"]},{n:"Guest Bedroom",c:1,d:"lb",rest:2,type:"chamber",lines:null},{n:"Master Suite",c:1,d:"b",rest:1,req:"gold",on:"rest",sp:"Resting here: gain 1 Sanity",type:"chamber",lines:["Resting here: gain","1 Sanity"]},{n:"Music Room",c:1,d:"tb",inv:2,act:1,sp:"Every other player here gains 2 Actions",type:"chamber",lines:["Every other player","here gains 2 Actions"]},{n:"The Nursery",c:1,d:"tb",rest:2,on:"rest",sp:"Lose 1 Sanity",type:"chamber",lines:["Lose 1 Sanity"]},{n:"Parlor",c:1,d:"tb",inv:2,act:1,sp:"If 2 or more players are here: every player here gains 1 Sanity",type:"chamber",lines:["If 2 or more players","are here: every player","here gains 1 Sanity"]},{n:"Study Nook",c:1,d:"b",inv:1,act:1,req:"key",sp:"Draw 1 Objective card: you may swap it for 1 of the party's",type:"chamber",lines:["Draw 1 Objective card:","you may swap it for","1 of the party's"]},{n:"The Graveyard",c:1,d:"tlrb",inv:1,pray:1,act:1,sp:"Lose 3 Sanity: gain a Golden Key",out:1,type:"sacred",lines:["Lose 3 Sanity:","gain a Golden Key"]},{n:"Mausoleum",c:1,d:"tlrb",inv:2,act:1,req:"key",sp:"Draw 3 Haunting cards: 1 replaces the active Haunting. Discard the rest",out:1,type:"sacred",lines:["Draw 3 Haunting cards:","1 replaces the active","Haunting. Discard the rest"]},{n:"The Altar",c:1,d:"tlrb",act:1,req:"key",sp:"Swap either way: 2 Sovereigns for 1 Sanity",out:1,type:"sacred",lines:["Swap either way:","2 Sovereigns for","1 Sanity"]},{n:"Blood Altar",c:1,d:"tlrb",act:1,req:"key",sp:"Swap any number of Actions for Sovereigns, one to one",out:1,type:"sacred",lines:["Swap any number of","Actions for Sovereigns,","one to one"]},{n:"The Chapel",c:1,d:"lrb",pray:3,req:"gold",on:"pray",sp:"Gain 1 extra Sanity",type:"sacred",lines:["Gain 1 extra Sanity"]},{n:"Confessional",c:1,d:"b",inv:1,pray:1,type:"sacred",lines:null},{n:"The Ossuary",c:1,d:"b",pray:3,on:"pray",sp:"Praying here costs 2 Sovereigns and gives 2 Sanity instead of 1",type:"sacred",lines:["Praying here costs","2 Sovereigns and gives","2 Sanity instead of 1"],req:"key"},{n:"Baptistry",c:1,d:"b",inv:1,g:{need:"water",pray:1},on:"pray",sp:"This Prayer is not used up: pray here once a day",type:"sacred",lines:["This Prayer is not used","up: pray here once a day"]},{n:"Organ Loft",c:1,d:"tb",inv:1,g:{need:"power",act:1},sp:"Every player in a Sacred room gains 1 Sanity",type:"sacred",lines:["Every player in a","Sacred room gains","1 Sanity"]},{n:"S\xE9ance Room",c:1,d:"tb",pray:1,act:1,req:"key",sp:"Move any one ghost up to 3 spaces",type:"sacred",lines:["Move any one ghost up to","3 spaces"]},{n:"Penitent\u2019s Cell",c:1,d:"tb",pray:1,act:1,req:"gold",sp:"Lose 1 Sanity: discard 1 Objective card",type:"sacred",lines:["Lose 1 Sanity: discard","1 Objective card"]}],items:[{n:"Cold Supper",tier:"common",copies:2,harm:!1,gear:!1,text:"Gain 2 Actions"},{n:"Salt Line",tier:"common",copies:2,harm:!1,gear:!1,text:"Until the next Haunting card, the Active Haunting has no effect on you",off:1},{n:"Stimulant",tier:"common",copies:1,harm:!1,gear:!1,text:"Lose 1 Sanity and gain 3 Actions"},{n:"Smelling Salts",tier:"common",copies:2,harm:!1,gear:!1,text:"Gain 1 Sanity, or 2 in a Chamber room",off:1},{n:"Sprig of Yew",tier:"common",copies:2,harm:!1,gear:!1,text:"When a Haunting card is revealed: you lose no Sanity to it",off:1},{n:"Candle",tier:"common",copies:2,harm:!1,gear:!1,text:"Rooms that need Light are lit for you. Discard this card at Dawn",off:1},{n:"Coal",tier:"common",copies:2,harm:!1,gear:!1,text:"Use it while you are in the Boiler or the Furnace Room: at the next Dawn, no player loses Sanity"},{n:"Crowbar",tier:"common",copies:2,harm:!1,gear:!0,text:"Once a day, spend 2 Actions instead of a key to open a room that asks for an Iron Key",off:1},{n:"Oil Can",tier:"common",copies:2,harm:!1,gear:!0,text:"Once a day, spend 1 Action: turn the Turning Hall you are in to any position"},{n:"Shovel",tier:"common",copies:2,harm:!1,gear:!0,text:"Once a day, in an Exterior room, spend 2 Actions: gain 3 Sovereigns"},{n:"Lucky Charm",tier:"common",copies:2,harm:!1,gear:!1,text:"When a harmful Investigation card would affect you: it has no effect on you",off:1},{n:"Mourning Veil",tier:"common",copies:2,harm:!1,gear:!1,text:"When a ghost would make you lose Sanity: you lose none",off:1},{n:"Rowan Twig",tier:"common",copies:2,harm:!1,gear:!1,text:"When a ghost enters your room: it cannot target anyone there",off:1},{n:"Trade Card",tier:"common",copies:1,harm:!1,gear:!1,text:"At the Peddler's Stall: reveal 1 Rare Item card. You may buy it for 1 Sovereign less"},{n:"Bedroll",tier:"uncommon",copies:1,harm:!1,gear:!0,text:"Once a day, spend 2 Actions: you wake where you are at Dawn, not in the Foyer"},{n:"Coin Purse",tier:"uncommon",copies:1,harm:!1,gear:!1,text:"At the Peddler's Stall: reveal 3 Common Item cards, take 1 for free and discard the others"},{n:"Porter's Sack",tier:"uncommon",copies:1,harm:!1,gear:!0,text:"You may hold 1 more Item card",off:1},{n:"Prayer Book",tier:"uncommon",copies:1,harm:!1,gear:!1,text:"Gain 1 Sanity, or 2 in a Sacred room"},{n:"Felt Slippers",tier:"uncommon",copies:1,harm:!1,gear:!0,text:"Moving into a Passage room costs no Action"},{n:"Holy Water",tier:"rare",copies:1,harm:!1,gear:!1,text:"Remove 1 ghost from the house"},{n:"Fuse",tier:"uncommon",copies:1,harm:!1,gear:!1,text:"Use it while you are in the Generator or the Switch Room: every player gains 1 Action"},{n:"Treasure Map",tier:"rare",copies:1,harm:!1,gear:!1,text:"In an Exterior room: draw 1 Rare Item card"},{n:"Lantern",tier:"uncommon",copies:1,harm:!1,gear:!0,text:"Enter any room that needs Light without losing Sanity while the Power is off",off:1},{n:"Laudanum",tier:"uncommon",copies:1,harm:!1,gear:!1,text:"Gain 2 Sanity, or in a Chamber room every player there gains 1",off:1},{n:"Appraiser Loupe",tier:"vrare",copies:1,harm:!1,gear:!0,text:"When Investigation cards give you Sovereigns, you gain 1 more"},{n:"Bezoar",tier:"vrare",copies:1,harm:!1,gear:!0,text:"Whenever you would lose 2 or more Sanity, lose 1 less",off:1},{n:"Coffin Nail",tier:"rare",copies:1,harm:!1,gear:!1,text:"The ghosts do not move at the next Haunting card"},{n:"Floor Plan",tier:"rare",copies:2,harm:!1,gear:!1,text:"Move to any revealed Passage room in the mansion"},{n:"Metal Detector",tier:"vrare",copies:1,harm:!1,gear:!0,text:"When you Investigate, also draw 1 Common Item card",off:1},{n:"Picnic Hamper",tier:"rare",copies:2,harm:!1,gear:!1,text:"Gain 4 Actions"},{n:"Pot of Broth",tier:"rare",copies:2,harm:!1,gear:!1,text:"Every player in this room gains 1 Sanity"},{n:"Bell Rope",tier:"rare",copies:2,harm:!1,gear:!1,text:"Gain 2 Sanity, or in a Sacred room, every player gains 2",off:1},{n:"Ledger",tier:"rare",copies:2,harm:!1,gear:!1,text:"At the Peddler's Stall: reveal 3 cards from the Rare Item deck and keep 1"},{n:"Hourglass",tier:"rare",copies:1,harm:!1,gear:!1,text:"In any Vigil: turn the Calendar one day back"},{n:"Lockpick",tier:"rare",copies:2,harm:!1,gear:!0,text:"Spend 3 Actions instead of a key to open a room that asks for an Iron Key",off:1},{n:"Pocket Watch",tier:"vrare",copies:1,harm:!1,gear:!0,text:"You have 2 extra Actions in the morning and 2 in the afternoon"},{n:"Planchette",off:!0,tier:"vrare",copies:1,harm:!1,gear:!0,text:"Once a day, look at the top card of the Haunting deck, then put it back on top or discard it"},{n:"Hagstone",tier:"vrare",copies:1,harm:!1,gear:!0,text:"When you draw a harmful Investigation card, discard it and draw a new one"},{n:"Lazarus Bell",tier:"vrare",copies:1,harm:!1,gear:!1,text:"While your Sanity is below 5: set it to 5"},{n:"Spirit Bell",tier:"vrare",copies:1,harm:!1,gear:!0,text:"While you hold this, ghosts that enter your room do nothing",off:1},{n:"Master Key",tier:"vrare",copies:1,harm:!1,gear:!0,text:"Opens any room that asks for an Iron Key"}],searches:[{n:"Key on a Nail",kind:"find",copies:3,text:"Gain 1 Iron Key",harm:!1},{n:"Hidden Drawer",kind:"find",copies:3,text:"Draw 1 Common Item card. Gain 2 Sovereigns",harm:!1},{n:"Loose Panel",kind:"find",copies:2,text:"Draw 2 Common Item cards. Keep 1 and discard the other. Gain 2 Sovereigns",harm:!1},{n:"Velvet Case",kind:"find",copies:1,text:"Draw 1 Rare Item card",harm:!1},{n:"Pawn Ticket",kind:"find",copies:1,text:"Discard 1 Item card: draw 1 Rare Item card. Gain 2 Sovereigns",harm:!1},{n:"Hand-Me-Down",kind:"find",copies:1,text:"Draw 2 Common Item cards. Keep 1 and put the other in the Stash",harm:!1},{n:"Cold Pie",kind:"find",copies:2,text:"Gain 2 Actions",harm:!1},{n:"Family Portrait",kind:"find",copies:1,text:"Gain 1 Sanity and 3 Sovereigns",harm:!1},{n:"Ornate Chest",kind:"find",copies:1,text:"Draw 2 Rare Item cards. Keep 1 and put the other in the Stash. Gain 4 Sovereigns",harm:!1},{n:"Golden Key",kind:"find",copies:1,text:"Gain 1 Golden Key",harm:!1},{n:"Locked Cabinet",kind:"find",copies:1,text:"Spend 1 Iron Key: draw 1 Rare Item card",harm:!1},{n:"Fresh Air",kind:"find",copies:1,text:"Gain 1 Sanity, or 2 if you are in an Exterior room. Gain 2 Sovereigns",harm:!1},{n:"Consecration",kind:"find",copies:1,text:"Gain 1 Sanity, or 2 if you are in a Sacred room. Gain 2 Sovereigns",harm:!1},{n:"Fuse Box",kind:"find",copies:1,text:"If the Power is off, turn it on. Gain 2 Sovereigns",harm:!1},{n:"Water Valve",kind:"find",copies:1,text:"If the Water is off, turn it on. Gain 2 Sovereigns",harm:!1},{n:"Misfiled",kind:"find",copies:1,text:"Draw 1 Common Item card, or 2 if you are in a Storage room. Gain 2 Sovereigns",harm:!1},{n:"Old Map",off:!0,kind:"find",copies:1,text:"Look at the top 3 rooms of either deck and put them back in any order. Gain 3 Sovereigns",harm:!1},{n:"A Way Through",kind:"find",copies:1,text:"You may draft 1 room into any empty slot in the mansion where it is valid. Gain 3 Sovereigns",harm:!1},{n:"Servant's Trail",kind:"find",copies:1,text:"You may move to any other revealed room of the same type as this one that is not locked. Gain 3 Sovereigns",harm:!1},{n:"Servant's Notes",off:!0,kind:"find",copies:1,text:"Look at the top card of the Haunting deck, then put it back. Gain 3 Sovereigns",harm:!1},{n:"The Plans",kind:"find",copies:1,text:"You may draft up to 3 rooms into any empty slots in the mansion where they are valid. Gain 4 Sovereigns",harm:!1},{n:"A Codicil",kind:"find",copies:1,text:"Draw 1 Objective card. Keep it or discard it. Gain 3 Sovereigns",harm:!1},{n:"Shared Out",kind:"find",copies:1,text:"Every player draws 1 Common Item card",harm:!1},{n:"Watched",kind:"harm",copies:1,text:"Lose 1 Sanity, or 2 if no other player is in this room",harm:!0},{n:"Light Fingers",kind:"harm",copies:1,text:"If you hold an Item card, discard 1. Otherwise lose 1 Sanity",harm:!0},{n:"Sprung Trap",kind:"harm",copies:1,text:"Turn this room a quarter turn clockwise, unless it is an Exterior room",harm:!0},{n:"The Heir's Price",kind:"harm",copies:1,text:"Lose 2 Sanity",harm:!0},{n:"Lights Out",kind:"harm",copies:1,text:"If the Power is on, turn it off. Otherwise lose 1 Sanity",harm:!0},{n:"Burst Pipe",kind:"harm",copies:1,text:"If the Water is on, turn it off. Otherwise lose 1 Action",harm:!0},{n:"Lost Hours",kind:"harm",copies:1,text:"Lose 3 Actions",harm:!0},{n:"Restless Dead",off:!0,kind:"harm",copies:1,text:"Every ghost in the mansion moves to this room",harm:!0},{n:"Cold Draught",kind:"harm",copies:1,text:"Lose 2 Actions",harm:!0},{n:"Cave-In",kind:"harm",copies:1,text:"Lose 1 Sanity and 2 Actions",harm:!0}],hauntings:[{n:"Cold Spot",cat:"Sanity",scope:"Global",target:"All players",text:"Every player loses 1 Sanity, or has 2 Actions fewer until the next Haunting card is drawn, as they choose",copies:1,arrows:["N","S","SW","E","SE","NW","NE"],off:!0},{n:"The Dead Stir",cat:"Environmental",scope:"Global",target:"The ghosts",text:"Every ghost makes this card's move a second time",copies:1,arrows:["NE","SE","E","W","N","S","NW"],off:!0},{n:"Whispers",cat:"Sanity",scope:"Targeted",target:"Lowest Sanity player",text:"The player with the lowest Sanity loses 2 Sanity",copies:1,arrows:["W","E","S","SW","NE","NW","SE"],fail:"power",off:!0},{n:"Restless",cat:"Sanity",scope:"Targeted",target:"Highest Sanity player",text:"The player with the highest Sanity loses 2 Sanity",copies:1,arrows:["N","W","NW","SW","NE","E","S"],fail:"water",off:!0},{n:"Endless Halls",cat:"Sanity",scope:"Targeted",target:"Players in a Passage room",text:"Every player in a Passage room loses 1 Sanity",copies:1,arrows:["NE","NW","SW","N","S","SE","W"],fail:"power",off:!0},{n:"Bad Dreams",cat:"Sanity",scope:"Targeted",target:"Players in a Chamber room",text:"Every player in a Chamber room loses 2 Sanity",copies:1,arrows:["W","SE","S","NW","SW","N","NE"],fail:"water",off:!0},{n:"Rats",cat:"Resource",scope:"Targeted",target:"Players in a Storage room",text:"Every player in a Storage room discards 1 Item card from their hand or player board, or loses 1 Sanity if they hold none",copies:1,arrows:["SW","NW","W","SE","E","S","N"],off:!0},{n:"Bad Weather",cat:"Tempo",scope:"Targeted",target:"Players in an Exterior room",text:"Every player in an Exterior room has 3 Actions fewer until the next Haunting card is drawn",copies:1,arrows:["S","W","NW","NE","N","SE","E"],off:!0},{n:"Strange Noises",cat:"Sanity",scope:"Targeted",target:"Players in a Utility room",text:"Every player in a Utility room loses 1 Sanity",copies:1,arrows:["SW","N","NE","E","W","SE","NW"],fail:"power",off:!0},{n:"Spilled Coin",cat:"Resource",scope:"Global",target:"All players",text:"Every player loses 1 Sovereign, or 1 Sanity if they hold none",copies:1,arrows:["NW","S","W","N","SE","NE","E"],off:!0},{n:"Picked Clean",cat:"Environmental",scope:"Global",target:"Rooms with players in them",text:"Every player puts a spent token on each unused Investigate icon in the room they are in",copies:1,arrows:["NE","SW","E","N","W","SE","S"],off:!0},{n:"Borrowed",cat:"Resource",scope:"Targeted",target:"Most Item cards in hand",text:"The player holding the most Item cards discards 1 Item card of their choice, or loses 1 Sanity if they hold none",copies:1,arrows:["E","S","NE","SE","W","NW","N"],off:!0},{n:"Finders Keepers",cat:"Mixed Reward",scope:"Targeted",target:"Starting player",text:"The starting player takes 1 Item card from the Stash and loses 1 Sanity, or loses 2 Sanity if the Stash is empty",copies:1,arrows:["SE","W","NW","S","N","NE","SW"],off:!0},{n:"Heavy Air",cat:"Tempo",scope:"Global",target:"All players",text:"Every player has 2 Actions fewer until the next Haunting card is drawn",copies:1,arrows:["E","SW","N","S","NW","NE","SE"],fail:"power",off:!0},{n:"Insomnia",cat:"Tempo",scope:"Global",target:"All players",text:"Rest icons cannot be used before the next night falls",copies:1,arrows:["NE","SE","S","NW","SW","W","N"],fail:"water",off:!0},{n:"Shuttered",cat:"Tempo",scope:"Global",target:"All players",text:"Nobody can shop at the Peddler's Stall until the next Haunting card is drawn",copies:1,arrows:["N","E","NE","S","NW","SW","W"],off:!0},{n:"A Gift?",cat:"Environmental",scope:"Global",target:"The board",text:"The starting player takes the locked token off one room that asks for an Iron Key. If no room has one, every player loses 1 Sanity",copies:1,arrows:["SW","NW","N","S","W","SE","NE"],off:!0},{n:"Mind Drain",cat:"Choice",scope:"Targeted",target:"Starting player",text:"The starting player loses 2 Sanity",copies:1,arrows:["S","W","SW","E","SE","NW","N"],fail:"water",off:!0},{n:"An Offering",cat:"Choice",scope:"Targeted",target:"Starting player",text:"The starting player discards 1 Item card from their hand or player board, or loses 1 Sanity if they hold none",copies:1,arrows:["S","N","NW","W","NE","SW","SE"],off:!0},{n:"The Chosen",cat:"Choice",scope:"Targeted",target:"Starting player",text:"The starting player starts the next half with 10 Actions. Every other player has 2 Actions fewer",copies:1,arrows:["NW","S","SW","E","N","W","NE"],off:!0},{n:"Confession",cat:"Resource",scope:"Global",target:"All players",text:"Every player shows one of their Objectives to the player on their left",copies:1,arrows:["NE","SE","W","S","NW","E","N"],off:!0},{n:"A Warm Room",cat:"Mixed Reward",scope:"Targeted",target:"Starting player",text:"The starting player loses no Sanity at dawn. Every other player loses 1 Sanity",copies:1,arrows:["NW","SW","N","NE","SE","S","E"],off:!0},{n:"Endless Halls",rule:"halls",cat:"Movement",scope:"Lasting",target:"Every player",text:"Moving into a Passage room costs 1 more Action",copies:1,arrows:["NE","NW","SW","SE","N","E","W"]},{n:"Bad Weather",rule:"storm",cat:"Movement",scope:"Lasting",target:"Every player",text:"Moving into an Exterior room costs 1 Sanity",copies:1,arrows:["S","W","NW","SW","E","NE","N"]},{n:"Blackout",rule:"dark",cat:"Switches",scope:"Lasting",target:"Every player",text:"The Power and the Water go off and cannot be turned on",copies:1,arrows:["NE","SE","E","N","S","W","NW"]},{n:"Walls Close In",rule:"walls",cat:"Movement",scope:"Lasting",target:"Every player",text:"Revealing an Interior room costs 1 Action",copies:1,arrows:["N","S","NW","SW","W","E","SE"]},{n:"Picked Clean",rule:"picked",cat:"Icons",scope:"Lasting",target:"Every player",text:"Investigating costs 2 Actions",copies:1,arrows:["NE","SW","E","W","N","S","NW"]},{n:"Strange Noises",rule:"noises",cat:"Icons",scope:"Lasting",target:"Every player",text:"Nobody can use an Activate icon in an Interior room",copies:1,arrows:["SW","N","NE","SE","W","E","NW"]},{n:"Insomnia",rule:"insomnia",cat:"Icons",scope:"Lasting",target:"Every player",text:"Nobody can Rest",copies:1,arrows:["NE","SE","S","NW","E","N","W"]},{n:"Shuttered",rule:"shut",cat:"Icons",scope:"Lasting",target:"Every player",text:"The Peddler's Stall is closed",copies:1,arrows:["N","E","NE","SE","S","W","SW"]},{n:"Rats",rule:"rats",off:!0,cat:"Icons",scope:"Lasting",target:"Every player",text:"Nobody can use a Stash",copies:1,arrows:["SW","NW","W","S","NE","N","SE"]},{n:"Spilled Coin",rule:"coin",cat:"Resource",scope:"Lasting",target:"Every player",text:"Investigation cards give no Sovereigns",copies:1,arrows:["NW","S","W","SW","N","E","NE"]},{n:"Mistrust",rule:"mistrust",off:!0,cat:"Resource",scope:"Lasting",target:"Every player",text:"Nobody can use a Stash or give anything to another player",copies:1,arrows:["W","E","NW","N","SW","NE","SE"]},{n:"Heavy Air",rule:"heavy",cat:"Tempo",scope:"Lasting",target:"Every player",text:"Every player has 2 Actions fewer this half",copies:1,arrows:["E","SW","N","S","NE","NW","W"]},{n:"Cold Spot",rule:"cold",cat:"Sanity",scope:"Lasting",target:"Every player",text:"When this half ends, every player alone in a room loses 2 Sanity",copies:1,arrows:["N","S","SW","SE","W","E","NE"]},{n:"Whispers",rule:"whispers",cat:"Sanity",scope:"Lasting",target:"Every player",text:"Nobody can gain Sanity",copies:1,arrows:["W","E","S","SE","N","SW","NW"]},{n:"The Dead Stir",rule:"stir",cat:"Ghosts",scope:"Lasting",target:"Every player",text:"Every ghost moves 2 spaces instead of 1",copies:1,arrows:["NE","SE","E","SW","W","S","NW"]},{n:"Restless",rule:"restless",off:!0,cat:"Ghosts",scope:"Lasting",target:"Every player",text:"Ghosts act in Sacred rooms too",copies:1,arrows:["N","W","NW","S","NE","E","SW"]},{n:"A Warm Room",rule:"warm",cat:"Good",scope:"Lasting",target:"Every player",text:"Every Prayer gives 1 more Sanity",copies:1,arrows:["NW","SW","N","W","S","E","NE"]},{n:"Second Wind",rule:"wind",cat:"Good",scope:"Lasting",target:"Every player",text:"Every player has 1 more Action this half",copies:1,arrows:["SW","NE","S","NW","W","SE","E"]},{n:"A Gift?",rule:"gift",cat:"Mixed",scope:"Lasting",target:"Every player",text:"Item cards at the Peddler's Stall cost 2 Sovereigns less (at least 1), but buying one costs 1 Sanity",copies:1,arrows:["SW","NW","N","S","NE","SE","W"]},{n:"Finders Keepers",rule:"finders",cat:"Good",scope:"Lasting",target:"Every player",text:"Whoever Investigates draws 2 Investigation cards, resolves 1 and discards the other",copies:1,arrows:["SE","W","NW","E","SW","NE","N"]},{n:"Rusted Locks",rule:"locks",cat:"Movement",scope:"Lasting",target:"Every player",text:"Iron Keys cannot open locked rooms",copies:1,arrows:["S","NW","SW","E","W","N","SE"]}],objectives:[{n:"The Inheritance",score:4,tag:"ending",text:"Every player is in the Last Vigil"},{n:"Ransacked",score:4,tag:"house",text:"Every Investigate icon in the revealed rooms is spent"},{n:"Cartographer",score:5,tag:"house",text:"Every Interior slot has been revealed"},{n:"The Richest of Us",score:4,tag:"coin",text:"A player holds 10 or more Sovereigns"},{n:"Clear-Headed",score:5,tag:"nerve",text:"A player has 10 Sanity"},{n:"Small Economies",score:3,tag:"coin",text:"Every player holds 2 or more Sovereigns"},{n:"Well Provisioned",score:3,tag:"nerve",text:"A player holds 4 Ability cards"},{n:"Groundskeeper",score:2,tag:"house",text:"A player is in an Exterior room other than the Last Vigil"},{n:"Collector",score:5,tag:"coin",text:"A player holds 3 Very Rare Item cards"},{n:"Turnkey",score:4,tag:"coin",text:"A player holds 3 or more keys"},{n:"Corridors",score:4,tag:"house",text:"10 or more Passage rooms have been revealed"},{n:"Made the Beds",score:4,tag:"house",text:"6 or more Chamber rooms have been revealed"},{n:"Garden Party",score:3,tag:"house",text:"Every Exterior slot has been revealed"},{n:"The Whole Set",off:!0,score:4,tag:"coin",text:"You hold 3 tools"},{n:"Below Stairs",score:2,tag:"house",text:"A player is in a Utility or Storage room"},{n:"Quartermaster",off:!0,score:3,tag:"coin",text:"The Stash holds 5 cards when the game ends"},{n:"By a Thread",score:3,tag:"nerve",text:"A player has exactly 1 Sanity"},{n:"Unshaken",score:5,tag:"nerve",text:"Every player has 5 or more Sanity"},{n:"Make Haste",score:4,tag:"house",text:"The Last Vigil is activated before Saturday"},{n:"Walked Away",score:3,tag:"nerve",text:"A player is in the Foyer and holds no Item cards, keys or Sovereigns"}],cast:[{n:"Silas Crane",coin:1,occ:"Locksmith",start:"1 Iron Key",ability:"Spend 2 Actions: turn 3 Iron Keys into 1 Golden Key, or 1 Golden Key into 3 Iron Keys",bio:"Installed most of the locks in this house, and never got a full accounting of how many there really were."},{n:"Imogen Vane",coin:1,occ:"Architect",start:"Felt Slippers",ability:"When you Reveal, draw 2 rooms from that deck. Place 1 and put the other back on top",bio:"Drafted his additions for over a decade and was never once shown a finished plan. Every commission was \u201Cjust one more room.\u201D"},{n:"Dr. Eleanor Voss",coin:2,occ:"Physician",start:"Smelling Salts",ability:"When you Rest, gain 1 Sanity. Every other player who Rests in your room also gains 1 Sanity",bio:"His physician, with quiet doubts of her own about what actually killed him.",off:!0},{n:"Bruce Ashworth",coin:3,occ:"The Heir",start:"Coin Purse",ability:"Item cards you buy at the Peddler's Stall cost 1 Sovereign less (at least 1), after any other discount",bio:"The only living relative willing to go inside and claim what's his. Here for the inheritance, not the ghosts."},{n:"Nancy Pike",coin:1,occ:"Scullery Maid",start:"Cold Supper",ability:"Harmful Investigation cards cannot affect you",bio:"Worked the back stairs for nine years and never once met him. She heard him, though, moving walls in the dark."},{n:"Mr. Quill",coin:3,occ:"Undertaker",start:"Mourning Veil",ability:"When a Haunting card targets a single player, you may take its effect in their place. Decide after the card is read",bio:"He laid Cornelius out, and says the body was lighter than a man that size has any right to be.",off:1},{n:"Jory Nash",coin:2,occ:"Coachman",start:"Stimulant",ability:"Once a day, spend 2 Actions: move up to 3 rooms. Doors and locks apply as normal",bio:"Drove him for twenty years and was never once told where they were going until they arrived."},{n:"Mr. Bramwell",coin:2,occ:"Butler",start:"Pot of Broth",ability:"You may use the Stash from any room in the mansion",bio:"Kept the keys to rooms he was never permitted to enter, and dusted the doors of them twice a week."},{n:"Mr. Aldous Pryce",coin:0,occ:"Executor",start:"Ledger",ability:"You may enter the Left and Right Vigils without spending a Golden Key. Their locked tokens stay",bio:"Drew up the will himself, at three in the morning, with Cornelius dictating every clause twice. Never needed a key."},{n:"Tobias Hobb",coin:2,occ:"Carpenter",start:"Oil Can",ability:"Moving or turning a room at the Foyer costs you no Sanity",bio:"Built half the walls Cornelius moved, and never once asked why they had to be hung on hinges."},{n:"Father Ambrose",coin:1,occ:"Curate",start:"Prayer Book",ability:"When you Rest, gain 1 Sanity. Every other player who Rests in your room also gains 1 Sanity",bio:"Heard Cornelius's confession for thirty years, and has told no one what the last one was."},{n:"Ada Thorne",coin:1,occ:"Gardener",start:"Shovel",ability:"Once a day, spend 1 Action: move between any two revealed Exterior rooms. If your day ends in an Exterior room, you lose no Sanity at dawn",bio:"Kept the roses for Cornelius, and never asked what fed them."},{n:"Madame Sorrel",coin:3,occ:"Medium",start:"Coffin Nail",ability:"Ghosts cannot make you lose Sanity or Actions",bio:"Held a s\xE9ance for him every winter. Since the funeral, he has started answering."},{n:"Mr. Cobb",coin:2,occ:"Engineer",start:"Fuse",ability:"Once a day, in a Utility room, spend 1 Action: turn the Water or the Power on if it is off",bio:"Kept the boilers and the wiring running for him, and never found where half the pipes went."},{n:"Miss Hartley",coin:2,occ:"Clockmaker",start:"Cold Supper",ability:"Every morning, you have 2 more Actions",bio:"Wound every clock in the house each Sunday. Since he died, they have all run slow."},{n:"Mrs. Penhallow",coin:2,occ:"Housekeeper",start:"Coal",ability:"Once a day, take the spent token off an Activate, Investigate or Prayer icon in your room",bio:"Ran the house for thirty years, and still knows every corridor, however many times he moved them."},{n:"Mr. Wren",coin:2,occ:"Notary's Clerk",start:"Bedroll",ability:"At setup, draw 4 Objective cards instead of 2, and add 1 or 2 of them to the party's pile",bio:"Copied out the will in a fair hand, and noticed that one page had been rewritten three times."},{n:"Lettice Dray",coin:1,occ:"Lamplighter",start:"Oil Can",ability:"Rooms that require Light work for you and every player in your room while the Power is off",bio:"Lit every lamp in the house at dusk for eleven years, and knows which rooms were never meant to be dark.",off:1},{n:"Edmund Hale",coin:2,occ:"Bell-ringer",start:"Holy Water",ability:"Once a day, spend 1 Action: move any one ghost 1 space",bio:"Rang the passing bell for Cornelius, and swears the bell rang back."},{n:"Thaddeus Crow",coin:2,occ:"Librarian",start:"Trade Card",ability:"When you Investigate, draw 2 Investigation cards. If neither is harmful, discard 1. Resolve what is left",bio:"Catalogued the library twice, and both times found more shelves than the house has walls."},{n:"Mrs. Dorcas Fenn",coin:4,occ:"Market Trader",start:"None",ability:"When you open a stall, reveal 1 more Common or Rare Item card",bio:"Sold to the house from her cart for thirty years, and was paid in coins nobody else would take."},{n:"Amos Tull",coin:1,occ:"Porter",start:"Porter's Sack",ability:"You may hold 5 Item cards instead of 3",bio:"Carried every trunk and crate up the back stairs, and was never told what was inside the heavy ones.",off:1}]};var xd=Qi.rooms.filter(i=>!i.off),Zx=Qi.items.filter(i=>!i.off),Jx=Qi.searches.filter(i=>!i.off),Kx=Qi.hauntings.filter(i=>!i.off),jx=Qi.objectives.filter(i=>!i.off),lM=Qi.cast.filter(i=>!i.off),es=i=>xd.find(e=>e.n===i);var ty=!!globalThis.process?.env?.ASH_KEYS2;var yd=100;var ry=19,oy=5,ay=89,ly=ay;function ih(i){let e=ry,t=oy,n=7,s=i.cells.map(g=>g[0]),r=Math.min(...s)*yd,o=(Math.max(...s)-Math.min(...s)+1)*yd,a=[],l=[],c=[];i.icons.forEach((g,v)=>{let p=c[c.length-1];p&&p.need.join()===g.need.join()?p.ks.push(v):c.push({need:g.need,ks:[v]})});let h=g=>g*(e+t)-t,f=Ki(i.cells[0][1])+ly-e,d=g=>(g.need.length?h(g.need.length)+t+n+t:0)+h(g.ks.length),u=r+(o-c.reduce((g,v)=>g+d(v)+t,-t))/2;for(let{need:g,ks:v}of c){for(let p of g)a.push({x:u,y:f,id:p}),u+=e+t;g.length&&(l.push({x:u,y:f+e/2}),u+=n+t),v.forEach((p,m)=>a.push({x:u+m*(e+t),y:f,id:i.icons[p].kind,k:p})),u+=h(v.length)+t}return{spots:a,arrows:l}}var cy=(i,e)=>i.printed||i.name==="Turning Hall"?uy(i.name):es(i.name).sp||"";function _d(i){let e=i.icons.map((s,r)=>({kind:s.kind,k:r})),t=s=>e.filter(r=>r.kind===s).map(r=>r.k);if(!cy(i))return new Set;let n=i.printed||i.name==="Turning Hall"?null:es(i.name);return n?.on?new Set(t(n.on).slice(n.onSkip??0)):i.name==="The Crypt"?new Set([...t("boon"),...t("rest")]):new Set(t("act").length?t("act"):t("boon"))}var gl={x:44.43,y:40.56,rx:28.13,ry:29.18,scale:1.05};function vd(i){let e=es(i),t=jc(e);return{id:-1,name:i,printed:!1,type:e.type,exterior:!!e.out,cells:[[0,0]],doorsBase:e.d,rot:0,lock:e.req||null,locked:!!e.req,icons:t,spent:t.map(()=>!1),claim:t.map(()=>null),rattle:t.map(()=>!1)}}var hy={"Left Vigil":"Turn the Left Vigil on","Right Vigil":"Turn the Right Vigil on","The Last Vigil":"The game ends immediately if both the Left and Right Vigil are on. The will is read.","Turning Hall":"At noon and at night, turn this clockwise","The Crypt":"Ghosts (re)deploy here. Resting here: lose 2 Sanity",Boiler:"Turn the Water on. While on, no one who Rests loses Sanity at dawn",Generator:"Turn the Power on. While on, all investigators gain 1 Action each half","The Will":"Look at 3 Objective cards, you may swap one of the party's for one of them",Cloakroom:"Draw 1 Objective card, then you may discard 1 other",Foyer:"Lose 1 Sanity: move or turn 1 Interior room. Not a Passage, nor a room with a player or ghost inside","Peddler's Stall":"Draw 2 Common and 1 Rare Item card. Buy any. Iron Key 2, Golden 5"},uy=i=>hy[i]||"";var dy=["rotate","relocate-to","oilcan"];function th(i,e,t){let[n]=t.id.split(":"),s=r=>({cls:r,cells:i.rooms[t.room].cells,room:t.room});return e.kind==="turn"?t.group==="move"?s("go"):n==="reveal"?{cls:"reveal",cells:[t.cell]}:null:e.kind==="rotate"?null:e.kind==="oilcan"||["moveto","jory","relocate","silas","gift","fuse","cobb"].includes(e.kind)?t.room!=null?s("go"):null:["relocate-to","draft","seance-to"].includes(e.kind)&&t.cell?{cls:"reveal",cells:[t.cell]}:null}var nh=i=>i.map(e=>e.join(",")).join("|");function fy(i,e,t){let n=th(i,e,t);return n?e.options.filter((s,r)=>{let o=th(i,e,s);return o&&nh(o.cells)===nh(n.cells)&&e.options.findIndex(a=>a.id===s.id)===r}):[t]}function Sd(i,e){let t=new Map;for(let n of e?.kind==="turn"?e.options.filter(s=>s.group==="unlock"):[])t.set(n.room,[...t.get(n.room)??[],n]);return t}function Md(i,e){if(!e)return[];let t=[],n=new Set;for(let s of e.options){let r=th(i,e,s);if(!r)continue;let o=nh(r.cells);if(n.has(o))continue;n.add(o);let a=fy(i,e,s);t.push({...r,id:s.id,title:dy.includes(e.kind)?"Click to turn the room":a.map(l=>l.label.replace(/^(Move to [^(]+) \(/,`$1
(`)).join(`
`)})}return t}var eb=`
  <filter id="tshadow" x="-10%" y="-10%" width="125%" height="130%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.2" flood-color="#000" flood-opacity=".65"/></filter>
  <filter id="glow-pale" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#d8ecff" flood-opacity=".95"/></filter>
  <filter id="glow-wisp" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="#3dff9a" flood-opacity=".95"/></filter>
  <filter id="glow-black" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="#9a5cff" flood-opacity="1"/></filter>
  <linearGradient id="tshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07080e" stop-opacity="0.6"/><stop offset=".18" stop-color="#07080e" stop-opacity="0.32"/><stop offset=".32" stop-color="#07080e" stop-opacity="0"/><stop offset=".68" stop-color="#07080e" stop-opacity="0"/><stop offset=".84" stop-color="#07080e" stop-opacity="0.3"/><stop offset="1" stop-color="#07080e" stop-opacity="0.5"/></linearGradient>
  <linearGradient id="pband" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07080e" stop-opacity="0"/><stop offset=".28" stop-color="#07080e" stop-opacity=".72"/><stop offset="1" stop-color="#07080e" stop-opacity=".86"/></linearGradient>
  <clipPath id="hall"><ellipse cx="${gl.x}" cy="${gl.y}" rx="${gl.rx}" ry="${gl.ry}"/></clipPath>
  <radialGradient id="tlight" cx=".5" cy=".48" r=".7"><stop offset="0" stop-color="#ffc878" stop-opacity=".26"/><stop offset=".55" stop-color="#ffc878" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
  <pattern id="floor-passage" width="22.5" height="22.5" x="5" y="5" patternUnits="userSpaceOnUse"><rect width="22.5" height="22.5" fill="#6c7580"/><path d="M0 0H11.25V22.5H22.5V11.25H0Z" fill="#3d444e"/><path d="M0 0H22.5M0 11.25H22.5M0 0V22.5M11.25 0V22.5" stroke="#23272e" stroke-width=".7"/></pattern>
  <pattern id="floor-storage" width="45" height="20" y="5" patternUnits="userSpaceOnUse"><rect width="45" height="20" fill="#6f4727"/><path d="M0 10H45V20H0Z" fill="#64401f"/><path d="M0 0H45M0 10H45M15 0V10M36 10V20" stroke="#2f1b0c" stroke-width=".9"/><path d="M2 4H12M19 6.5H40M3 14H30M6 17H22" stroke="#85572f" stroke-width=".6"/></pattern>
  <pattern id="floor-utility" width="22.5" height="22.5" x="5" y="5" patternUnits="userSpaceOnUse"><rect width="22.5" height="22.5" fill="#1f2b3d"/><rect x=".6" y=".6" width="21.3" height="21.3" rx="1" fill="#33445f"/><path d="M1 1.2H21.5" stroke="#5d7496" stroke-width=".6"/><g fill="#7f95b3"><circle cx="3.4" cy="3.6" r="1"/><circle cx="19.1" cy="3.6" r="1"/><circle cx="3.4" cy="19.1" r="1"/><circle cx="19.1" cy="19.1" r="1"/></g></pattern>
  <pattern id="floor-chamber" width="18" height="18" x="5" y="5" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#5d2350"/><path d="M9 1.5L12.5 9L9 16.5L5.5 9Z" fill="none" stroke="#b3688f" stroke-width=".8"/><circle cx="9" cy="9" r="1.2" fill="#d493ae"/><path d="M0 -2.5L2 0L0 2.5L-2 0ZM18 -2.5L20 0L18 2.5L16 0ZM0 15.5L2 18L0 20.5L-2 18ZM18 15.5L20 18L18 20.5L16 18Z" fill="#8f4573"/></pattern>
  <pattern id="floor-sacred" width="30" height="30" x="5" y="5" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#73674f"/><path d="M15 0L30 15L15 30L0 15Z" fill="#564b37"/><path d="M15 0L30 15L15 30L0 15Z" fill="none" stroke="#2f281b" stroke-width=".8"/><path d="M15 10.5L16.2 13.8L19.5 15L16.2 16.2L15 19.5L13.8 16.2L10.5 15L13.8 13.8Z" fill="#d2a94a"/></pattern>
  <pattern id="floor-grounds" width="30" height="30" x="5" y="5" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#2c4a2b"/><g fill="#465446" stroke="#1c2f1e" stroke-width=".7"><path d="M1.5 2L12 1L13.5 9L3 11Z"/><path d="M16 1.5L28 2.5L27.5 13L17 11Z"/><path d="M2 14L14.5 12L15.5 24L4 27.5Z"/><path d="M18 14.5L28.5 16L27 28L18.5 27Z"/></g><path d="M8 29l1 -2l1 2M14 3l.8 -2l1 2" stroke="#6f9a58" stroke-width=".7" fill="none"/></pattern>
  <radialGradient id="gglow"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".25" stop-color="#bfe6ff" stop-opacity=".8"/><stop offset=".6" stop-color="#3f8cff" stop-opacity=".3"/><stop offset="1" stop-color="#1d4fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="bglow"><stop offset="0" stop-color="#fff1b8" stop-opacity=".9"/><stop offset=".35" stop-color="#ffb347" stop-opacity=".55"/><stop offset=".75" stop-color="#ff5a14" stop-opacity=".2"/><stop offset="1" stop-color="#ff3a00" stop-opacity="0"/></radialGradient>
  <filter id="bsteamblur" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="1.1"/></filter>
  <radialGradient id="mglow"><stop offset="0" stop-color="#e8ffff" stop-opacity=".85"/><stop offset=".35" stop-color="#5fe6e6" stop-opacity=".45"/><stop offset="1" stop-color="#1a8a9a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sglow"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".3" stop-color="#b8d4ff" stop-opacity=".75"/><stop offset="1" stop-color="#3f6dff" stop-opacity="0"/></radialGradient>
  <radialGradient id="vglow"><stop offset="0" stop-color="#fff6d2" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc94f" stop-opacity=".55"/><stop offset=".7" stop-color="#ff6a1f" stop-opacity=".18"/><stop offset="1" stop-color="#ff3a10" stop-opacity="0"/></radialGradient>
  ${Object.entries(Zt).map(([i,e])=>`<image id="ra-${i}" href="${e}" width="90" height="90" preserveAspectRatio="xMidYMid slice" decoding="sync"/>`).join("")}`;var py={passage:10792373,storage:11036730,utility:4028632,chamber:12735900,sacred:12619564},bd=i=>i.normalize("NFD").toLowerCase().replace(/[^a-z]/g,""),my={t:[0,-1],r:[1,0],b:[0,1],l:[-1,0]},Ui=.83,Ni=.1,Sl=.175,qs=.19,xl=.1,yl=900,wd=jr.lerp,_l=jr.degToRad,gy=(i,e)=>window.ASHWORTH_ART?.[i]??e,xy=new Br,Td={};function sh(i){return Td[i]??=xy.loadAsync(gy(i,i==="background"?"assets/background.webp?ca6baf40":Zt[i])).then(e=>(e.colorSpace=Jt,e.anisotropy=16,e))}var Ml={};async function yy(){await Promise.all(["b-inv","b-rest","b-pray","b-stash","b-act","b-boon","b-power","b-water","star","c-key","c-gold"].map(async i=>{let e=`<!-- the badges on the rooms: notched and brass for what a player can use, round and steel for requirements, square and grey for Passive -->
<linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#9c6b1e"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d2da"/><stop offset="1" stop-color="#5d676f"/></linearGradient>
<linearGradient id="en-boon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3dfd6"/><stop offset="1" stop-color="#b9b3a7"/></linearGradient>
<linearGradient id="en-dial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39424d"/><stop offset="1" stop-color="#14181e"/></linearGradient>
<linearGradient id="en-inv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c56a2c"/><stop offset="1" stop-color="#7a3410"/></linearGradient>
<linearGradient id="en-rest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f67ad"/><stop offset="1" stop-color="#1a3063"/></linearGradient>
<linearGradient id="en-pray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e57b5"/><stop offset="1" stop-color="#47206a"/></linearGradient>
<linearGradient id="en-stash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8a5b"/><stop offset="1" stop-color="#174a2c"/></linearGradient>
<linearGradient id="en-act" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c04f"/><stop offset="1" stop-color="#b87414"/></linearGradient>
<symbol id="b-inv" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-inv)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><circle cx="10.5" cy="10.5" r="4.7" fill="#ffffff" fill-opacity=".22" stroke="#fff4d9" stroke-width="2.1"/><path d="M14.3 14.3L18.6 18.6" stroke="#fff4d9" stroke-width="3.2" stroke-linecap="round"/><path d="M8.2 10.3A2.4 2.4 0 0 1 10.3 8.2" fill="none" stroke="#fff4d9" stroke-width="1.1" stroke-linecap="round"/></symbol>
<symbol id="b-rest" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-rest)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><path d="M11.45 4.80A7.6 7.6 0 1 0 18.94 14.38A6.08 6.08 0 1 1 11.45 4.80Z" fill="#fff4d9"/></symbol>
<symbol id="b-pray" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-pray)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><path d="M12 4C14.2 6.4 14.4 7.6 13.9 8.6A2.1 2.1 0 0 1 10.1 8.6C9.6 7.6 9.9 6.4 12 4Z" fill="#ffcf5a"/><path d="M9.9 11.2H14.1V17H9.9Z" fill="#fff4d9"/><path d="M6.2 17H17.8A5.4 2.9 0 0 1 14.6 19.4H9.4A5.4 2.9 0 0 1 6.2 17Z" fill="#fff4d9"/><path d="M12 9.6V11.2" stroke="#fff4d9" stroke-width="1"/></symbol>
<symbol id="b-stash" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-stash)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><g fill="#fff4d9"><path d="M4.6 10.4V9.6A4 4 0 0 1 8.6 5.8H15.4A4 4 0 0 1 19.4 9.6V10.4Z"/><path d="M4.6 11.7H19.4V18.2H4.6Z"/></g><path d="M10.1 9.6H13.9V14.6H10.1Z" fill="#ffcf5a" stroke="#174a2c" stroke-width="1"/><path d="M12 11.4V12.9" stroke="#174a2c" stroke-width="1.2" stroke-linecap="round"/></symbol>
<symbol id="b-act" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-act)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><path d="M10.26 6.36L10.49 4.14L13.51 4.14L13.74 6.36L14.75 6.78L16.49 5.38L18.62 7.51L17.22 9.25L17.64 10.26L19.86 10.49L19.86 13.51L17.64 13.74L17.22 14.75L18.62 16.49L16.49 18.62L14.75 17.22L13.74 17.64L13.51 19.86L10.49 19.86L10.26 17.64L9.25 17.22L7.51 18.62L5.38 16.49L6.78 14.75L6.36 13.74L4.14 13.51L4.14 10.49L6.36 10.26L6.78 9.25L5.38 7.51L7.51 5.38L9.25 6.78ZM12 9.4A2.6 2.6 0 1 0 12 14.6A2.6 2.6 0 1 0 12 9.4Z" fill="#1a0f06" fill-rule="evenodd" stroke="#1a0f06" stroke-width=".7" stroke-linejoin="round"/></symbol>
<symbol id="b-boon" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2.2" fill="url(#en-boon)" stroke="#3a352e" stroke-width="1"/><g fill="none" stroke="#2c2721" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 13.2A6 6 0 1 0 7.6 8"/><path d="M6 5.6V9H9.4"/><path d="M12 9V12.2L14.2 13.5"/></g></symbol>
<symbol id="b-light" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M12 5A4.5 4.5 0 0 1 14.7 13.1C14.2 13.5 14 14 14 14.6H10C10 14 9.8 13.5 9.3 13.1A4.5 4.5 0 0 1 12 5Z" fill="#ffe7a6"/><path d="M10 16.4H14M10.9 18.5H13.1" stroke="#ffe7a6" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="b-power" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M13.9 4.6L7.4 13H11.2L9.9 19.4L16.6 10.6H12.6Z" fill="#ffdb4d" stroke="#ffdb4d" stroke-width=".6" stroke-linejoin="round"/></symbol>
<symbol id="b-water" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M12 4.6C14.6 8.2 16.7 10.6 16.7 13.6A4.7 4.7 0 0 1 7.3 13.6C7.3 10.6 9.4 8.2 12 4.6Z" fill="#7fd0ff"/><path d="M9.6 13.9A2.5 2.5 0 0 0 11.7 16.2" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></symbol>
<!-- on the corner of an Investigate, Rest or Prayer that the rule text changes -->
<symbol id="star" viewBox="-1 0 26 25"><path d="M12.00 1.60L14.76 8.80L22.46 9.20L16.47 14.05L18.47 21.50L12.00 17.30L5.53 21.50L7.53 14.05L1.54 9.20L9.24 8.80Z" fill="#ffdf4f" stroke="#1a0f06" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/></symbol>
<!-- cut into the stones in the grass -->
<linearGradient id="en-go" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46b061"/><stop offset="1" stop-color="#17602f"/></linearGradient>
<linearGradient id="en-no" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dc4a3c"/><stop offset="1" stop-color="#861a17"/></linearGradient>
<linearGradient id="key-iron" gradientUnits="userSpaceOnUse" x1="0" y1="13" x2="0" y2="27"><stop offset="0" stop-color="#f6faff"/><stop offset="1" stop-color="#9aabbd"/></linearGradient>
<linearGradient id="key-gold" gradientUnits="userSpaceOnUse" x1="0" y1="13" x2="0" y2="27"><stop offset="0" stop-color="#fff2b4"/><stop offset="1" stop-color="#e0a02c"/></linearGradient>
<symbol id="c-go" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-go)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g fill="#fff6dc"><g transform="rotate(-7 15 23)"><ellipse cx="15" cy="20.2" rx="3.5" ry="5.7"/><ellipse cx="15.3" cy="29.3" rx="2.6" ry="2.5"/></g><g transform="rotate(7 25 17)"><ellipse cx="25" cy="13.7" rx="3.5" ry="5.7"/><ellipse cx="24.7" cy="22.8" rx="2.6" ry="2.5"/></g></g></symbol>
<symbol id="c-stay" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-no)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g fill="#fff6dc"><g transform="rotate(-7 15 23)"><ellipse cx="15" cy="20.2" rx="3.5" ry="5.7"/><ellipse cx="15.3" cy="29.3" rx="2.6" ry="2.5"/></g><g transform="rotate(7 25 17)"><ellipse cx="25" cy="13.7" rx="3.5" ry="5.7"/><ellipse cx="24.7" cy="22.8" rx="2.6" ry="2.5"/></g></g><path d="M9.5 30.5L30.5 9.5" stroke="#5d0f0d" stroke-width="6.5"/><path d="M9.5 30.5L30.5 9.5" stroke="#ffe3d6" stroke-width="3.2"/></symbol>
<symbol id="c-place" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-go)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><path d="M12 20.8L17.6 26.4L28.4 14.6" fill="none" stroke="#fff6dc" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="c-no" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-no)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><path d="M13.5 13.5L26.5 26.5M26.5 13.5L13.5 26.5" fill="none" stroke="#fff6dc" stroke-width="4.6" stroke-linecap="round"/></symbol>
<symbol id="c-key" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#steel)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-dial)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g transform="rotate(-38 20 20)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#05070a" stroke-opacity=".75" stroke-width="5.4"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g><g stroke="url(#key-iron)" stroke-width="3.1"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g></g></symbol>
<symbol id="c-turn" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#steel)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-dial)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><path d="M23.08 11.54A9 9 0 1 1 16.92 11.54" fill="none" stroke="#fff6dc" stroke-width="3.2" stroke-linecap="round"/><path d="M19.55 10.58L17 14.7L14.95 9.06Z" fill="#fff6dc" stroke="#fff6dc" stroke-width="1.2" stroke-linejoin="round"/></symbol>
<symbol id="c-gold" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-dial)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g transform="rotate(-38 20 20)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#05070a" stroke-opacity=".75" stroke-width="5.4"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g><g stroke="url(#key-gold)" stroke-width="3.1"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g></g></symbol>
<symbol id="b-moon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M14.6 5.6A6.9 6.9 0 1 0 18.6 14.2A5.7 5.7 0 1 1 14.6 5.6Z" fill="#8ff0e6"/></symbol>
<symbol id="b-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><g fill="#ffb02e"><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(0 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(45 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(90 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(135 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(180 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(225 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(270 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(315 12 12)"/><circle cx="12" cy="12" r="3.5"/></g></symbol>
<symbol id="s-give" viewBox="0 0 24 24"><path d="M4 8.5H18M14 4.5L18.5 8.5L14 12.5M20 16H6M10 12.5L5.5 16L10 20"/></symbol>
<symbol id="s-wait" viewBox="0 0 24 24"><path d="M6 3.5H18M6 20.5H18M8 3.5C8 9 16 15 16 20.5M16 3.5C16 9 8 15 8 20.5"/></symbol>
<symbol id="s-cancel" viewBox="0 0 24 24"><path d="M9.5 6.5L4.5 11.5L9.5 16.5M4.5 11.5H14.5A5 5 0 0 1 14.5 21.5H11"/></symbol>
<symbol id="s-pass" viewBox="0 0 24 24"><path d="M4.5 5.5L11 12L4.5 18.5M11.5 5.5L18 12L11.5 18.5M20.5 5V19"/></symbol>
<!-- line icons, in the colour of their text -->
<symbol id="i-card" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8H15M9 12H15"/></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><path d="M3 10C3 8.9 3.9 8 5 8H19C20.1 8 21 8.9 21 10V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19Z"/><path d="M8.5 8V5.5C8.5 2.8 15.5 2.8 15.5 5.5V8"/><path d="M3 13H10M14 13H21"/><path d="M10 11H14V15.5H10Z"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7" cy="12" r="3.5"/><path d="M10.5 12H21M17.5 12v3M20.5 12v2"/></symbol>
<symbol id="i-water" viewBox="0 0 24 24"><path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z"/></symbol>
<symbol id="i-power" viewBox="0 0 24 24"><path d="M14 3L7 13.5h4.5L10 21l7-10.5h-4.5L14 3z"/></symbol>
<symbol id="i-sov" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.3C14.3 8.1 13.3 7.5 12 7.5c-1.7 0-2.8.9-2.8 2.2 0 1.3 1.1 1.8 2.8 2.3 1.7.5 2.8 1 2.8 2.3 0 1.3-1.1 2.2-2.8 2.2-1.4 0-2.4-.6-2.9-1.8"/></symbol>
<symbol id="i-ghost" viewBox="0 0 24 24"><path class="gshape" d="M5 21V10a7 7 0 0 1 14 0v11l-2.33-2-2.34 2-2.33-2-2.33 2-2.34-2z"/><circle class="geye" cx="9.5" cy="10.5" r="1.7"/><circle class="geye" cx="14.5" cy="10.5" r="1.7"/></symbol>
<symbol id="i-wisp" viewBox="0 0 24 24"><path class="gshape" d="M7 22.5V8.5a5 6.5 0 0 1 10 0v14l-2.5-2.4-2.5 2.4-2.5-2.4z"/><circle class="geye" cx="10" cy="9.2" r="1.4"/><circle class="geye" cx="14" cy="9.2" r="1.4"/></symbol>
<symbol id="i-poltergeist" viewBox="0 0 24 24"><path class="gshape" d="M1.8 21v-7.5a10.2 8.2 0 0 1 20.4 0V21l-2.55-2-2.55 2-2.55-2-2.55 2-2.55-2-2.55 2-2.55-2z"/><circle class="geye" cx="8.3" cy="13" r="1.9"/><circle class="geye" cx="15.7" cy="13" r="1.9"/></symbol>
<symbol id="i-brain" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="11" stroke-width="1.5"/><path d="M12 6.9Q12.6 6.2 13.4 6.5Q14.2 6.6 14.8 7.2Q16.2 7.2 16.9 8.5Q18.5 9.5 18.2 11Q18.3 12 17.9 12.4Q18.5 13.4 17.5 14.6Q17.2 15.5 16.5 15.9Q16.2 16.9 14.8 17Q13.9 17.9 12.9 17.5L12 17.2L11.1 17.5Q10.1 17.9 9.2 17Q7.8 16.9 7.5 15.9Q6.8 15.5 6.5 14.6Q5.5 13.4 6.1 12.4Q5.7 12 5.8 11Q5.5 9.5 7.1 8.5Q7.8 7.2 9.2 7.2Q9.8 6.6 10.6 6.5Q11.4 6.2 12 6.9Z"/><path d="M12 6.9V17.2M15 8.4Q12 11.6 9 8.4M15.4 12Q12 15.2 8.6 12M15.3 10.5Q15.8 12 17.9 12.3M8.7 10.5Q8.2 12 6.1 12.3M14.7 13.9Q15.3 15.2 16.6 15.1M9.3 13.9Q8.7 15.2 7.4 15.1"/></symbol>
<symbol id="i-hourglass" viewBox="0 0 24 24"><path d="M6 3h12v2l-5 7 5 7v2H6v-2l5-7-5-7z" fill="var(--ground)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 19h7L12 15.5z" fill="currentColor"/></symbol>
<symbol id="i-seal" viewBox="0 0 24 24"><path d="M12 2.3L13.53 3.8L15.6 3.26L16.17 5.33L18.24 5.9L17.7 7.97L19.2 9.5L17.7 11.03L18.24 13.1L16.17 13.67L15.6 15.74L13.53 15.2L12 16.7L10.47 15.2L8.4 15.74L7.83 13.67L5.76 13.1L6.3 11.03L4.8 9.5L6.3 7.97L5.76 5.9L7.83 5.33L8.4 3.26L10.47 3.8z"/><circle cx="12" cy="9.5" r="3.4"/><path d="M8.9 15.4L7.3 21.6l2.6-1.2 1.4 2.3.7-5.6"/><path d="M15.1 15.4l1.6 6.2-2.6-1.2-1.4 2.3-.7-5.6"/></symbol>
<symbol id="i-door" viewBox="0 0 24 24"><path d="M6 21V4h12v17"/><path d="M3 21h18"/><circle cx="14.5" cy="13" r=".8"/></symbol>
`.match(new RegExp(`<symbol id="${i}" viewBox="([^"]*)"`))[1],t=new Image;t.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256" height="256" viewBox="${e}"><defs><!-- the badges on the rooms: notched and brass for what a player can use, round and steel for requirements, square and grey for Passive -->
<linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#9c6b1e"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d2da"/><stop offset="1" stop-color="#5d676f"/></linearGradient>
<linearGradient id="en-boon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3dfd6"/><stop offset="1" stop-color="#b9b3a7"/></linearGradient>
<linearGradient id="en-dial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39424d"/><stop offset="1" stop-color="#14181e"/></linearGradient>
<linearGradient id="en-inv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c56a2c"/><stop offset="1" stop-color="#7a3410"/></linearGradient>
<linearGradient id="en-rest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f67ad"/><stop offset="1" stop-color="#1a3063"/></linearGradient>
<linearGradient id="en-pray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e57b5"/><stop offset="1" stop-color="#47206a"/></linearGradient>
<linearGradient id="en-stash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8a5b"/><stop offset="1" stop-color="#174a2c"/></linearGradient>
<linearGradient id="en-act" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c04f"/><stop offset="1" stop-color="#b87414"/></linearGradient>
<symbol id="b-inv" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-inv)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><circle cx="10.5" cy="10.5" r="4.7" fill="#ffffff" fill-opacity=".22" stroke="#fff4d9" stroke-width="2.1"/><path d="M14.3 14.3L18.6 18.6" stroke="#fff4d9" stroke-width="3.2" stroke-linecap="round"/><path d="M8.2 10.3A2.4 2.4 0 0 1 10.3 8.2" fill="none" stroke="#fff4d9" stroke-width="1.1" stroke-linecap="round"/></symbol>
<symbol id="b-rest" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-rest)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><path d="M11.45 4.80A7.6 7.6 0 1 0 18.94 14.38A6.08 6.08 0 1 1 11.45 4.80Z" fill="#fff4d9"/></symbol>
<symbol id="b-pray" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-pray)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><path d="M12 4C14.2 6.4 14.4 7.6 13.9 8.6A2.1 2.1 0 0 1 10.1 8.6C9.6 7.6 9.9 6.4 12 4Z" fill="#ffcf5a"/><path d="M9.9 11.2H14.1V17H9.9Z" fill="#fff4d9"/><path d="M6.2 17H17.8A5.4 2.9 0 0 1 14.6 19.4H9.4A5.4 2.9 0 0 1 6.2 17Z" fill="#fff4d9"/><path d="M12 9.6V11.2" stroke="#fff4d9" stroke-width="1"/></symbol>
<symbol id="b-stash" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-stash)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><g fill="#fff4d9"><path d="M4.6 10.4V9.6A4 4 0 0 1 8.6 5.8H15.4A4 4 0 0 1 19.4 9.6V10.4Z"/><path d="M4.6 11.7H19.4V18.2H4.6Z"/></g><path d="M10.1 9.6H13.9V14.6H10.1Z" fill="#ffcf5a" stroke="#174a2c" stroke-width="1"/><path d="M12 11.4V12.9" stroke="#174a2c" stroke-width="1.2" stroke-linecap="round"/></symbol>
<symbol id="b-act" viewBox="0 0 24 24"><path d="M5 1H19A4 4 0 0 0 23 5V19A4 4 0 0 0 19 23H5A4 4 0 0 0 1 19V5A4 4 0 0 0 5 1Z" fill="url(#brass)" stroke="#2a1a08" stroke-width="1"/><path d="M6.1 3H17.9A5.4 5.4 0 0 0 21 6.1V17.9A5.4 5.4 0 0 0 17.9 21H6.1A5.4 5.4 0 0 0 3 17.9V6.1A5.4 5.4 0 0 0 6.1 3Z" fill="url(#en-act)" stroke="#2a1a08" stroke-opacity=".55" stroke-width=".6"/><path d="M6.4 4.1H17.6" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/><path d="M10.26 6.36L10.49 4.14L13.51 4.14L13.74 6.36L14.75 6.78L16.49 5.38L18.62 7.51L17.22 9.25L17.64 10.26L19.86 10.49L19.86 13.51L17.64 13.74L17.22 14.75L18.62 16.49L16.49 18.62L14.75 17.22L13.74 17.64L13.51 19.86L10.49 19.86L10.26 17.64L9.25 17.22L7.51 18.62L5.38 16.49L6.78 14.75L6.36 13.74L4.14 13.51L4.14 10.49L6.36 10.26L6.78 9.25L5.38 7.51L7.51 5.38L9.25 6.78ZM12 9.4A2.6 2.6 0 1 0 12 14.6A2.6 2.6 0 1 0 12 9.4Z" fill="#1a0f06" fill-rule="evenodd" stroke="#1a0f06" stroke-width=".7" stroke-linejoin="round"/></symbol>
<symbol id="b-boon" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2.2" fill="url(#en-boon)" stroke="#3a352e" stroke-width="1"/><g fill="none" stroke="#2c2721" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 13.2A6 6 0 1 0 7.6 8"/><path d="M6 5.6V9H9.4"/><path d="M12 9V12.2L14.2 13.5"/></g></symbol>
<symbol id="b-light" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M12 5A4.5 4.5 0 0 1 14.7 13.1C14.2 13.5 14 14 14 14.6H10C10 14 9.8 13.5 9.3 13.1A4.5 4.5 0 0 1 12 5Z" fill="#ffe7a6"/><path d="M10 16.4H14M10.9 18.5H13.1" stroke="#ffe7a6" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="b-power" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M13.9 4.6L7.4 13H11.2L9.9 19.4L16.6 10.6H12.6Z" fill="#ffdb4d" stroke="#ffdb4d" stroke-width=".6" stroke-linejoin="round"/></symbol>
<symbol id="b-water" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M12 4.6C14.6 8.2 16.7 10.6 16.7 13.6A4.7 4.7 0 0 1 7.3 13.6C7.3 10.6 9.4 8.2 12 4.6Z" fill="#7fd0ff"/><path d="M9.6 13.9A2.5 2.5 0 0 0 11.7 16.2" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></symbol>
<!-- on the corner of an Investigate, Rest or Prayer that the rule text changes -->
<symbol id="star" viewBox="-1 0 26 25"><path d="M12.00 1.60L14.76 8.80L22.46 9.20L16.47 14.05L18.47 21.50L12.00 17.30L5.53 21.50L7.53 14.05L1.54 9.20L9.24 8.80Z" fill="#ffdf4f" stroke="#1a0f06" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/></symbol>
<!-- cut into the stones in the grass -->
<linearGradient id="en-go" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46b061"/><stop offset="1" stop-color="#17602f"/></linearGradient>
<linearGradient id="en-no" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dc4a3c"/><stop offset="1" stop-color="#861a17"/></linearGradient>
<linearGradient id="key-iron" gradientUnits="userSpaceOnUse" x1="0" y1="13" x2="0" y2="27"><stop offset="0" stop-color="#f6faff"/><stop offset="1" stop-color="#9aabbd"/></linearGradient>
<linearGradient id="key-gold" gradientUnits="userSpaceOnUse" x1="0" y1="13" x2="0" y2="27"><stop offset="0" stop-color="#fff2b4"/><stop offset="1" stop-color="#e0a02c"/></linearGradient>
<symbol id="c-go" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-go)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g fill="#fff6dc"><g transform="rotate(-7 15 23)"><ellipse cx="15" cy="20.2" rx="3.5" ry="5.7"/><ellipse cx="15.3" cy="29.3" rx="2.6" ry="2.5"/></g><g transform="rotate(7 25 17)"><ellipse cx="25" cy="13.7" rx="3.5" ry="5.7"/><ellipse cx="24.7" cy="22.8" rx="2.6" ry="2.5"/></g></g></symbol>
<symbol id="c-stay" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-no)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g fill="#fff6dc"><g transform="rotate(-7 15 23)"><ellipse cx="15" cy="20.2" rx="3.5" ry="5.7"/><ellipse cx="15.3" cy="29.3" rx="2.6" ry="2.5"/></g><g transform="rotate(7 25 17)"><ellipse cx="25" cy="13.7" rx="3.5" ry="5.7"/><ellipse cx="24.7" cy="22.8" rx="2.6" ry="2.5"/></g></g><path d="M9.5 30.5L30.5 9.5" stroke="#5d0f0d" stroke-width="6.5"/><path d="M9.5 30.5L30.5 9.5" stroke="#ffe3d6" stroke-width="3.2"/></symbol>
<symbol id="c-place" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-go)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><path d="M12 20.8L17.6 26.4L28.4 14.6" fill="none" stroke="#fff6dc" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="c-no" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-no)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><path d="M13.5 13.5L26.5 26.5M26.5 13.5L13.5 26.5" fill="none" stroke="#fff6dc" stroke-width="4.6" stroke-linecap="round"/></symbol>
<symbol id="c-key" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#steel)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-dial)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g transform="rotate(-38 20 20)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#05070a" stroke-opacity=".75" stroke-width="5.4"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g><g stroke="url(#key-iron)" stroke-width="3.1"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g></g></symbol>
<symbol id="c-turn" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#steel)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-dial)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><path d="M23.08 11.54A9 9 0 1 1 16.92 11.54" fill="none" stroke="#fff6dc" stroke-width="3.2" stroke-linecap="round"/><path d="M19.55 10.58L17 14.7L14.95 9.06Z" fill="#fff6dc" stroke="#fff6dc" stroke-width="1.2" stroke-linejoin="round"/></symbol>
<symbol id="c-gold" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="url(#brass)" stroke="#1c1206" stroke-width="1.2"/><circle cx="20" cy="20" r="16.4" fill="url(#en-dial)" stroke="#1c1206" stroke-opacity=".6" stroke-width=".8"/><path d="M8.6 13.4A13.2 13.2 0 0 1 31.4 13.4" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/><g transform="rotate(-38 20 20)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#05070a" stroke-opacity=".75" stroke-width="5.4"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g><g stroke="url(#key-gold)" stroke-width="3.1"><circle cx="11.8" cy="20" r="4.7"/><path d="M16.8 20H32.5M27.2 21V25.4M31.6 21V26.6"/></g></g></symbol>
<symbol id="b-moon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><path d="M14.6 5.6A6.9 6.9 0 1 0 18.6 14.2A5.7 5.7 0 1 1 14.6 5.6Z" fill="#8ff0e6"/></symbol>
<symbol id="b-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#steel)" stroke="#15171b" stroke-width="1"/><circle cx="12" cy="12" r="8.9" fill="url(#en-dial)" stroke="#15171b" stroke-opacity=".7" stroke-width=".6"/><g fill="#ffb02e"><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(0 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(45 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(90 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(135 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(180 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(225 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(270 12 12)"/><path d="M10.9 8.1L12 4.2L13.1 8.1Z" transform="rotate(315 12 12)"/><circle cx="12" cy="12" r="3.5"/></g></symbol>
<symbol id="s-give" viewBox="0 0 24 24"><path d="M4 8.5H18M14 4.5L18.5 8.5L14 12.5M20 16H6M10 12.5L5.5 16L10 20"/></symbol>
<symbol id="s-wait" viewBox="0 0 24 24"><path d="M6 3.5H18M6 20.5H18M8 3.5C8 9 16 15 16 20.5M16 3.5C16 9 8 15 8 20.5"/></symbol>
<symbol id="s-cancel" viewBox="0 0 24 24"><path d="M9.5 6.5L4.5 11.5L9.5 16.5M4.5 11.5H14.5A5 5 0 0 1 14.5 21.5H11"/></symbol>
<symbol id="s-pass" viewBox="0 0 24 24"><path d="M4.5 5.5L11 12L4.5 18.5M11.5 5.5L18 12L11.5 18.5M20.5 5V19"/></symbol>
<!-- line icons, in the colour of their text -->
<symbol id="i-card" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8H15M9 12H15"/></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><path d="M3 10C3 8.9 3.9 8 5 8H19C20.1 8 21 8.9 21 10V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19Z"/><path d="M8.5 8V5.5C8.5 2.8 15.5 2.8 15.5 5.5V8"/><path d="M3 13H10M14 13H21"/><path d="M10 11H14V15.5H10Z"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7" cy="12" r="3.5"/><path d="M10.5 12H21M17.5 12v3M20.5 12v2"/></symbol>
<symbol id="i-water" viewBox="0 0 24 24"><path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z"/></symbol>
<symbol id="i-power" viewBox="0 0 24 24"><path d="M14 3L7 13.5h4.5L10 21l7-10.5h-4.5L14 3z"/></symbol>
<symbol id="i-sov" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.3C14.3 8.1 13.3 7.5 12 7.5c-1.7 0-2.8.9-2.8 2.2 0 1.3 1.1 1.8 2.8 2.3 1.7.5 2.8 1 2.8 2.3 0 1.3-1.1 2.2-2.8 2.2-1.4 0-2.4-.6-2.9-1.8"/></symbol>
<symbol id="i-ghost" viewBox="0 0 24 24"><path class="gshape" d="M5 21V10a7 7 0 0 1 14 0v11l-2.33-2-2.34 2-2.33-2-2.33 2-2.34-2z"/><circle class="geye" cx="9.5" cy="10.5" r="1.7"/><circle class="geye" cx="14.5" cy="10.5" r="1.7"/></symbol>
<symbol id="i-wisp" viewBox="0 0 24 24"><path class="gshape" d="M7 22.5V8.5a5 6.5 0 0 1 10 0v14l-2.5-2.4-2.5 2.4-2.5-2.4z"/><circle class="geye" cx="10" cy="9.2" r="1.4"/><circle class="geye" cx="14" cy="9.2" r="1.4"/></symbol>
<symbol id="i-poltergeist" viewBox="0 0 24 24"><path class="gshape" d="M1.8 21v-7.5a10.2 8.2 0 0 1 20.4 0V21l-2.55-2-2.55 2-2.55-2-2.55 2-2.55-2-2.55 2-2.55-2z"/><circle class="geye" cx="8.3" cy="13" r="1.9"/><circle class="geye" cx="15.7" cy="13" r="1.9"/></symbol>
<symbol id="i-brain" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="11" stroke-width="1.5"/><path d="M12 6.9Q12.6 6.2 13.4 6.5Q14.2 6.6 14.8 7.2Q16.2 7.2 16.9 8.5Q18.5 9.5 18.2 11Q18.3 12 17.9 12.4Q18.5 13.4 17.5 14.6Q17.2 15.5 16.5 15.9Q16.2 16.9 14.8 17Q13.9 17.9 12.9 17.5L12 17.2L11.1 17.5Q10.1 17.9 9.2 17Q7.8 16.9 7.5 15.9Q6.8 15.5 6.5 14.6Q5.5 13.4 6.1 12.4Q5.7 12 5.8 11Q5.5 9.5 7.1 8.5Q7.8 7.2 9.2 7.2Q9.8 6.6 10.6 6.5Q11.4 6.2 12 6.9Z"/><path d="M12 6.9V17.2M15 8.4Q12 11.6 9 8.4M15.4 12Q12 15.2 8.6 12M15.3 10.5Q15.8 12 17.9 12.3M8.7 10.5Q8.2 12 6.1 12.3M14.7 13.9Q15.3 15.2 16.6 15.1M9.3 13.9Q8.7 15.2 7.4 15.1"/></symbol>
<symbol id="i-hourglass" viewBox="0 0 24 24"><path d="M6 3h12v2l-5 7 5 7v2H6v-2l5-7-5-7z" fill="var(--ground)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 19h7L12 15.5z" fill="currentColor"/></symbol>
<symbol id="i-seal" viewBox="0 0 24 24"><path d="M12 2.3L13.53 3.8L15.6 3.26L16.17 5.33L18.24 5.9L17.7 7.97L19.2 9.5L17.7 11.03L18.24 13.1L16.17 13.67L15.6 15.74L13.53 15.2L12 16.7L10.47 15.2L8.4 15.74L7.83 13.67L5.76 13.1L6.3 11.03L4.8 9.5L6.3 7.97L5.76 5.9L7.83 5.33L8.4 3.26L10.47 3.8z"/><circle cx="12" cy="9.5" r="3.4"/><path d="M8.9 15.4L7.3 21.6l2.6-1.2 1.4 2.3.7-5.6"/><path d="M15.1 15.4l1.6 6.2-2.6-1.2-1.4 2.3-.7-5.6"/></symbol>
<symbol id="i-door" viewBox="0 0 24 24"><path d="M6 21V4h12v17"/><path d="M3 21h18"/><circle cx="14.5" cy="13" r=".8"/></symbol>
</defs><use href="#${i}"/></svg>`),await t.decode(),Ml[i]=t}))}var rh=new Map;function _y(i){if(rh.has(i.name))return rh.get(i.name);let e={...i,cells:[[0,0]]},{spots:t,arrows:n}=ih(e),s=_d(e),r=6.4,o=19,a=9.5,l=fn(640,640,h=>{h.scale(r,r),h.textAlign="center",h.lineJoin=h.lineCap="round",h.font='700 10.5px "Libre Caslon Text", serif',h.lineWidth=2.6,h.strokeStyle="rgba(11,12,19,.75)",h.strokeText(i.name,50,20.5),h.fillStyle="#ffe9b0",h.fillText(i.name,50,20.5);for(let[f,d]of[[4.2,"rgba(11,12,19,.85)"],[1.8,"#ffe9b0"]])for(let u of n)h.lineWidth=f,h.strokeStyle=d,h.stroke(new Path2D(`M${u.x+.5} ${u.y}h6m-2.8 -2.8l2.8 2.8l-2.8 2.8`));for(let{x:f,y:d,id:u,k:g}of t)h.drawImage(Ml["b-"+u],f,d,o,o),g!=null&&s.has(g)&&u!=="act"&&u!=="boon"&&h.drawImage(Ml.star,f+o-a*.7,d-a*.3,a,a)},{aniso:16});l.premultiplyAlpha=!0;let c=new qt({map:l,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,toneMapped:!1});return rh.set(i.name,c),c}var ti=i=>(i.rotateX(-Math.PI/2),i),Ed=ti(new Yn(ji(.93,.07),{depth:Ni-.02,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:2,curveSegments:6}));Ed.translate(0,.01,0);var Ad=ji(.93,.07);Ad.holes.push(ji(Ui-.005,.045,Ai));var Rd=ti(new Yn(Ad,{depth:Sl-Ni-.028,bevelEnabled:!0,bevelThickness:.014,bevelSize:.011,bevelSegments:3,curveSegments:6}));Rd.translate(0,Ni+.012,0);var oh=ti(new wn(Ui,Ui)),vy=ti(new wn(1,1)),Sy=new zt(.95,.1,.95),My=new zt(.44,.045,.052),by=new zt(.475,.035,.082),wy=new zt(.115,.075,.115),Ty=new pi(.15,.165,.05,40),Ey=ti(new Hi(.133,40)),Ay={"":new mt({color:15327436,emissive:16771520,emissiveIntensity:.28,roughness:.5}),key:new mt({color:9278883,emissive:9278883,emissiveIntensity:.2,metalness:.5,roughness:.4}),gold:new mt({color:16762940,emissive:16757790,emissiveIntensity:.45,metalness:.4,roughness:.35})},Ry={red:new mt({color:13904418,emissive:13904418,emissiveIntensity:.3,roughness:.4}),green:new mt({color:3123279,emissive:3123279,emissiveIntensity:.3,roughness:.4})},Cy=new mt({color:789778,roughness:.8}),Iy=new mt({color:2830132,roughness:1}),Py={key:new mt({color:9344933,metalness:.85,roughness:.3}),gold:new mt({color:14264398,metalness:.85,roughness:.3})},Ly=(()=>{let e=new Hi(28.4*Ui/90,48),t=e.attributes.uv;for(let n=0;n<t.count;n++)t.setXY(n,(44.43+(t.getX(n)-.5)*2*28.4/1.05)/90,1-(40.56-(t.getY(n)-.5)*2*28.4/1.05)/90);return ti(e)})(),vl=fn(256,256,i=>{let e=i.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,255,255,.85)"),e.addColorStop(.35,"rgba(255,255,255,.28)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,256,256)});async function Dy(){await document.fonts.load('700 40px "Libre Caslon Text"');let[i]=await Promise.all([sh("background"),yy()]),e=new ll({antialias:!0,powerPreference:"high-performance"}),t=e.domElement;t.id="board3d",e.shadowMap.enabled=!0,e.shadowMap.type=$i,e.shadowMap.autoUpdate=!1,e.toneMapping=Wr,e.toneMappingExposure=1.12;let n=Object.fromEntries(["key","gold"].map(w=>[w,new qt({toneMapped:!1,map:fn(256,256,U=>U.drawImage(Ml["c-"+w],0,0,256,256)),transparent:!0})])),s=new mt({roughness:.8,map:fn(256,256,w=>{w.fillStyle="#1b2230",w.fillRect(0,0,256,256),w.strokeStyle="#b8924a",w.lineWidth=5,w.strokeRect(18,18,220,220),w.fillStyle="#d9b469",w.font='700 150px "Libre Caslon Text", serif',w.textAlign="center",w.textBaseline="middle",w.fillText("A",128,138)})}),r=new Ps;r.background=new Ke(396041);let o=new tn(24,1,1,60),a=new Ps;for(let[w,U,se]of[[[-4,5,-3],10467583,3],[[4,4,3],16763018,2.4],[[0,6,0],4477030,5]]){let G=new pt(new mi(se/2,12,8),new qt({color:U}));G.position.set(...w),a.add(G)}r.environment=new Ws(e).fromScene(a,.04).texture,r.environmentIntensity=.34,r.add(new kr(11121868,2760728,.8));let l=new Hr(13819126,2);l.position.set(-4.6,7,-4.4),l.castShadow=!0,l.shadow.mapSize.set(4096,4096),Object.assign(l.shadow.camera,{left:-7.5,right:7.5,top:6,bottom:-6,near:1,far:20}),l.shadow.bias=-4e-4,l.shadow.normalBias=.012,l.shadow.radius=3,r.add(l);let c=gd(r,i),h=new _n({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 p; void main(){ vec4 w = modelMatrix*vec4(position,1.); p = w.xz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float t; varying vec2 p;
      float h(vec2 i){ return fract(sin(dot(i, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 x){ vec2 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 x){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(x); x=x*2.03+vec2(1.7,9.2); a*=.5; } return s; }
      float box(vec2 q, vec2 c, vec2 b){ vec2 d=abs(q-c)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }
      void main(){ float house=min(box(p,vec2(0.,.1),vec2(4.55,1.05)),box(p,vec2(0.,2.1),vec2(3.55,1.05))); vec2 q=p*.75+vec2(t*.05,t*.012);
        float m=fbm(q+fbm(q*1.3-t*.03)*1.2); m=smoothstep(.42,.95,m); gl_FragColor=vec4(vec3(.62,.72,.78), m*smoothstep(-.02,.55,house)*.42); }`}),f=new pt(ti(new wn(60,34)),h);f.position.y=.5,f.renderOrder=5,r.add(f);let d=170,u=new Float32Array(d*3);for(let w=0;w<d;w++)u.set([Pe(-4.4,4.4),Pe(.2,1.2),Pe(-.8,3)],w*3);let g=new br(new Ot().setAttribute("position",new un(u,3)),new Ls({map:vl,color:16767392,size:.035,transparent:!0,opacity:.35,depthWrite:!1,blending:Jn}));g.renderOrder=24,r.add(g);let v=new Set,p=3,m=0,S=1,E=null,M=null,R=(w,U,se,G,oe=dl,K)=>{w.tw??={},G>0?w.tw[U]={from:w[U],to:se,ms:G,how:oe,then:K,at:performance.now()}:(w[U]=se,delete w.tw[U],K?.()),v.add(w)};function I(w){for(let U of v){for(let[se,G]of Object.entries(U.tw??{})){let oe=Math.min(1,Math.max(0,(w-G.at)/G.ms));U[se]=G.from+(G.to-G.from)*G.how(oe),oe>=1&&(delete U.tw[se],G.then?.())}U.pose?.(),Object.keys(U.tw??{}).length||v.delete(U),p=3}}function x(w,U,se,G,oe){for(let K=0;K<G;K++){let ne=new qn(new Dn({map:vl,color:13350548,transparent:!0,opacity:0,depthWrite:!1})),Ae=K/G*6.28+bt(),Me=oe*Pe(.7,1.3),Oe={k:0};ne.position.set(w,U,se),ne.renderOrder=8,r.add(ne),Oe.pose=()=>{ne.position.set(w+Math.cos(Ae)*Me*Oe.k,U+.06*Oe.k,se+Math.sin(Ae)*Me*Oe.k),ne.scale.setScalar(.06+oe*.5*Oe.k),ne.material.opacity=.3*(1-Oe.k)**1.5},R(Oe,"k",1,Pe(450,800),ei,()=>{r.remove(ne),ne.material.dispose()})}}let b=new Map,k=null,N=!0,z=w=>(pl.find(U=>U.name===w.name)?.lock??(w.printed||w.name==="Turning Hall"?null:es(w.name).req))||"";function q(w,U){let se=bd(w.name),G={leftvigil:U.leftVigil&&"leftvigil-lit",rightvigil:U.rightVigil&&"rightvigil-lit",thelastvigil:U.leftVigil&&U.rightVigil?"thelastvigil-lit":U.leftVigil?"thelastvigil-left":U.rightVigil&&"thelastvigil-right",generator:U.power&&"generator-on",boiler:U.water&&"boiler-on"}[se];return G&&Zt[G]?G:se}let Q=(w,U,se,G,oe)=>{let K=new pt(U,se);return K.position.y=G,oe&&(K.castShadow=K.receiveShadow=!0),w.add(K),K};function O(w){let U=new Ut,se=new Ut,G=new Ke(py[w.type]),oe=z(w);U.add(se);let K={name:w.name,g:U,solid:se,x:0,z:0,y:0,deg:0,flip:0,lean:0,rot:0,cell:"",lit:0,seed:bt()*9,art:"",can:!1,hot:0,marks:"",exterior:w.exterior},ne=Q(se,Ed,new mt({color:G.clone().multiplyScalar(.35),roughness:.7}),0,!0);K.rim=Q(se,Rd,new mt({color:G,emissive:16762911,emissiveIntensity:0,roughness:.38,metalness:.5}),0,!0),K.face=Q(se,oh,new mt({color:1449258,emissive:16777215,emissiveIntensity:0,bumpScale:1.6,roughness:.72}),Ni+.003),K.face.receiveShadow=!0;let Ae=Q(U,oh,s,-.002);Ae.rotation.x=Math.PI,(w.exterior||w.cells[0][1]<2)&&(K.foot=Q(U,Sy,Iy,-.052,!0)),K.label=Q(U,vy,_y(w),qs-.002),K.label.renderOrder=10;let Me=w.exterior&&!w.fixedDoors?["t","r","b","l"]:w.fixedDoors?w.fixedDoors.map(Oe=>Oe.side):[...w.doorsBase];for(let Oe of Me){let[me,He]=my[Oe];for(let[De,at,Qe]of[[by,Cy,Sl-.008],[My,Ay[oe],Sl+.004]]){let wt=Q(se,De,at,Qe);wt.position.x=me*.447,wt.position.z=He*.447,wt.rotation.y=me?Math.PI/2:0}}if(w.name==="Turning Hall"&&(K.hall=Q(U,Ly,new mt({color:1449258,emissive:16777215,emissiveIntensity:0,roughness:.72}),Ni+.008),K.hall.position.x=(44.43-45)*Ui/90,K.hall.position.z=(40.56-45)*Ui/90),K.blocks=new Ut,U.add(K.blocks),K.glows=new Ut,U.add(K.glows),K.sign=new Ut,w.lock){Q(K.sign,Ty,Py[w.lock],0,!0);let Oe=Q(K.sign,Ey,n[w.lock],.027);Oe.renderOrder=11}return K.sign.position.set(0,Sl+.02,-.061),K.sign.visible=!1,U.add(K.sign),K.body=ne,K.pose=()=>{U.position.set(K.x,K.y+.06*K.hot,K.z),U.rotation.set(K.flip,0,K.lean),se.rotation.y=-_l(K.deg),K.hall&&(K.hall.rotation.y=-_l(K.deg)),K.foot&&(K.foot.visible=Math.abs(K.flip)<.01&&K.y<.2),K.map&&(K.map.rotation=_l(K.deg))},r.add(U),K}function W(w){r.remove(w.g),v.delete(w);for(let U of[w.body,w.rim,w.face,w.hall])U?.material.dispose();w.map?.dispose(),w.gone=!0}async function re(w,U){if(w.art===U)return;let se=w.art;if(w.art=U,!Zt[U])return;let G=(await sh(U)).clone();if(!(w.gone||w.art!==U)){if(G.center.set(.5,.5),G.rotation=_l(w.deg),G.needsUpdate=!0,se&&w.map){let oe=new pt(oh,new qt({map:w.map,transparent:!0,depthWrite:!1})),K={k:1};oe.position.y=Ni+.005,w.g.add(oe),w.map.rotation=0,K.pose=()=>{oe.material.opacity=K.k},R(K,"k",0,1600,dl,()=>{w.g.remove(oe),oe.material.dispose()})}w.map=G;for(let oe of[w.face,w.hall])if(oe){let K=oe===w.hall?Td[U]&&await sh(U):G;Object.assign(oe.material,{map:K,emissiveMap:K,bumpMap:oe===w.face?K:null}),oe.material.color.set(16777215),oe.material.needsUpdate=!0}w.glows.clear();for(let[oe,K,ne,Ae,Me]of{"thelastvigil-left":[[30,38.9,.5,7334120,0]],"thelastvigil-right":[[60,38.9,.5,16752704,0]],"thelastvigil-lit":[[45,38.9,.75,16756800,0],[30,38.9,.45,7334120,0],[45,38.9,.22,13623551,3]],"generator-on":[[45,23,.55,9423103,1]],"boiler-on":[[45,56,.5,16747050,2]]}[U]??[]){let Oe=new qn(new Dn({map:vl,color:Ae,blending:Jn,depthWrite:!1,opacity:.6}));Oe.scale.setScalar(ne),Oe.position.set((oe-45)*Ui/90,.2,(K-45)*Ui/90),Oe.renderOrder=9,Oe.userData.kind=Me,w.glows.add(Oe)}}}let $=([w,U])=>[Mt(w*100+50),Pt(Ki(U)+50)],pe=0,ee=0,ae=w=>{pe=Math.max(pe,performance.now()+w)};function he(w,U,se,G,oe){let K=U.join(),[ne,Ae]=$(U),Me=(se-w.rot+4)%4,Oe=620*Math.max(.4,S);if(w.rot=se,oe){Object.assign(w,{x:ne,z:Ae,y:G?xl:0,deg:se*90,cell:K,up:G}),w.pose(),p=3;return}Me&&(ae(yl+60),R(w,"deg",Math.round((w.tw?.deg?.to??w.deg)/90)*90+Me*90,yl),G&&!w.tw?.x&&R(w,"y",.42,240,ei,()=>setTimeout(()=>{w.up&&R(w,"y",xl,260,dl)},yl-560)),!G&&!w.tw?.y&&R(w,"y",.42,220,ei,()=>setTimeout(()=>R(w,"y",0,240,me=>me*me,()=>{x(w.x,.05,w.z,12,.6),m=.5}),yl-460))),K!==w.cell&&(ae(Oe+240),w.cell=K,R(w,"x",ne,Oe),R(w,"z",Ae,Oe),G||R(w,"y",.5,Oe*.5,ei,()=>R(w,"y",0,Oe*.5,me=>me*me,()=>xe(w)))),G!==w.up&&(ae(430),w.up=G,G?R(w,"y",xl,260,ei):w.tw?.x||R(w,"y",0,190,me=>me*me,()=>xe(w)))}let Ie=null,Ge=0,ie=0;function xe(w,U=1){w.y=0,x(w.x,.05,w.z,Math.round(16*U),.7*U),m=Math.max(m,.8*U*S),Ie&&performance.now()-Ge>90&&(Ge=performance.now(),Ie(U)),R(w,"y",.03,110,ei,()=>R(w,"y",0,110,se=>se*se))}function Le(w,U,se,G){let[oe,K]=$(U),ne=700*Math.max(.35,S);ae(G?ne:ne+300),ie=Math.max(ie,performance.now()+ne),G&&(ee=performance.now()+ne),Object.assign(w,{rot:se,deg:se*90,cell:U.join(),up:G,x:oe+.5,z:K+.8,y:4.5,flip:0,lean:0}),w.pose(),R(w,"x",oe,ne,ei),R(w,"z",K,ne,ei),G?R(w,"y",xl,ne,ei):R(w,"y",0,ne,Ae=>Ae**3,()=>xe(w,1.6))}function Ve(w,U){let se=U.icons.map((oe,K)=>U.spent[K]?"r":U.claim[K]!=null||U.rattle[K]?"g":"-").join("");if(se===w.marks)return;let G=w.marks;w.marks=se,w.blocks.clear();for(let{x:oe,y:K,k:ne}of ih({...U,cells:[[0,0]]}).spots)if(ne!=null&&se[ne]!=="-"){let Ae=Q(w.blocks,wy,Ry[se[ne]==="r"?"red":"green"],0,!0);if(Ae.position.set((oe+9.5-50)/100,qs+.038,(K+9.5-50)/100),Ae.rotation.y=Pe(-.12,.12),!N&&G&&G[ne]==="-"){let Me={k:1},Oe=Ae.position.y;Me.pose=()=>{Ae.position.y=Oe+.45*Me.k},R(Me,"k",0,260,me=>me*me)}}p=3}let Te=ji(.9,.07),We=ti(new Ri(Te)),gt=ji(.9,.07);gt.holes.push(ji(.85,.05,Ai));let $e=ti(new Ri(gt)),Je=[];function it(w){for(;Je.length<w.length;){let U=new Ut,se=new pt(We,new qt({color:7913060,transparent:!0,depthWrite:!1})),G=new pt($e,new qt({color:11989134,transparent:!0,depthWrite:!1,toneMapped:!1}));U.add(se,G),r.add(U),Je.push({g:U,f:se,q:G})}Je.forEach((U,se)=>{if(U.g.visible=!!w[se],w[se]){let[G,oe]=$(w[se].cell);U.g.position.set(G,w[se].cell[1]<2?-.07:.016,oe),U.id=w[se].id}})}let ce=[[0,0],[.084,0],[.09,.006],[.09,.05],[.087,.058],[.08,.062],[0,.062]].map(w=>new ge(...w)),_e=new Us(ce,64),ve=ti(new Hi(.085,64)),Ee=new Map,Se=new Zn(16758886,0,1.6,1.6);r.add(Se);function Ze(w){let U=new Ut,se=new pt(_e,new mt({color:new Ke(w.color).multiplyScalar(.3),roughness:.5}));se.castShadow=!0;let G=new Ke(w.color).getHSL({}).l,oe=w.color.toLowerCase()==="#e0b020"||G>.6?"#2a2018":"#fff",K=new pt(ve,new qt({toneMapped:!1,transparent:!0,map:fn(256,256,ne=>{let Ae=(Me,Oe)=>{ne.fillStyle=Oe,ne.beginPath(),ne.arc(128,128,Me,0,7),ne.fill()};Ae(126,"#fff6dc"),Ae(106,w.color),ne.fillStyle=oe,ne.font='700 138px "Libre Caslon Text", serif',ne.textAlign="center",ne.textBaseline="middle",ne.fillText(w.id+1,128,136)},{aniso:16})}));return K.position.y=.0635,K.renderOrder=12,U.add(se,K),U.scale.setScalar(.94),r.add(U),{g:U,to:"",from:null}}let Ue=[];for(let w=0;w<=14;w++){let U=w/14*Math.PI/2;Ue.push(new ge(.1*Math.sin(U),.15+.1*Math.cos(U)))}for(let w=1;w<=12;w++)Ue.push(new ge(.1+.035*Math.pow(w/12,1.6),.15-.21*w/12));Ue.reverse();let st=new Us(Ue,48),nt={value:0},rt=new Map,F=Array.from({length:4},()=>{let w=new Zn(9425151,0,2.6,1.3);return r.add(w),w});function Tt(){let w=new Ut,U=new Ut,se={value:1},G=new qt({color:1318188,transparent:!0,depthWrite:!1}),oe=new pt(st,new _n({transparent:!0,depthWrite:!1,uniforms:{t:nt,fade:se,k:{value:bt()*9}},vertexShader:`uniform float t, k; varying vec3 n; varying vec3 v; varying float h;
        void main(){ vec3 p = position; float q = t + k, hem = smoothstep(.12, -.06, p.y), a = atan(p.z, p.x), w = sin(a*6. + q*2.2)*.5 + sin(a*3. - q*1.7)*.5;
          p.xz *= 1. + w*.16*hem; p.y += sin(a*6.+1.)*.022*hem; p.x += sin(q*1.9 + p.y*9.)*.014*hem; h = position.y; vec4 m = modelViewMatrix*vec4(p,1.); v = -m.xyz; n = normalMatrix*normal; gl_Position = projectionMatrix*m; }`,fragmentShader:`uniform float fade; varying vec3 n; varying vec3 v; varying float h;
        void main(){ float f = abs(dot(normalize(n), normalize(v))); gl_FragColor = vec4(mix(vec3(.45,.72,1.), vec3(.97,1.,1.), smoothstep(.1,.75,f)), mix(.97,.93,f)*mix(.62,1.,smoothstep(-.06,-.01,h))*fade); }`}));oe.renderOrder=22,U.add(oe);for(let[ne,Ae,Me,Oe]of[[-.038,.17,.098,.0185],[.038,.17,.098,.0185],[0,.122,.104,.014]]){let me=new pt(new mi(Oe,12,10),G);me.scale.set(1,1.35,.6),me.position.set(ne,Ae,Me),me.renderOrder=23,U.add(me)}U.rotation.x=-.95,U.position.set(0,-.05,.08),w.add(U);let K=new qn(new Dn({map:vl,color:8373503,blending:Jn,depthWrite:!1}));return K.renderOrder=21,w.add(K),r.add(w),{g:w,b:U,halo:K,fade:se,dark:G,seed:bt()*9,px:null}}let et=w=>{r.remove(w.g),w.halo?.material.dispose(),w.dark?.dispose()},yt=new _t,ye=12,ot=null,Ne=null;function Xe(w,U,se,G){let oe=t.parentElement.getBoundingClientRect(),K=oe.width,ne=oe.height;if(!(K>0&&ne>0))return;ot={left:w.left-oe.left,top:w.top-oe.top,scale:w.scale,w:K,h:ne,svgX:U.x-oe.left,svgY:U.y-oe.top,boxX:oe.left,boxY:oe.top},e.setPixelRatio(Math.min(2,devicePixelRatio)),e.setSize(K,ne),o.fov=2*Math.atan(ne/2/(ye*w.scale*100))*180/Math.PI,o.aspect=K/ne,o.setViewOffset(K,ne,K/2-(ot.left+450*w.scale),ne/2-(ot.top+310*w.scale),K,ne),T();let Ae=(Oe,me,He,De,at)=>{let Qe=fe(me.x+me.w/2+He,me.y+me.h/2,at);Oe.scale.set(me.w/70,1,me.h/40),Oe.position.set(Qe.x,at,Qe.z)};Jc.forEach((Oe,me)=>Ae(c.slabs[me],Oe,se,.16,.06)),Ae(c.chestStone,Kc,G,.16,.06);let Me=fe(ul.x+ul.w/2+G,522,.42);c.chest.position.set(Me.x,.1,Me.z),c.chestLight.position.set(Me.x,1,Me.z+.3),p=3}function T(){o.position.set(0,qs+ye,0),o.up.set(0,0,-1),o.lookAt(0,qs,0),o.updateMatrixWorld(),o.updateProjectionMatrix(),yt.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)}function y(){if(!ot||!E)return;let w=yt.elements,{w:U,h:se,left:G,top:oe,scale:K,svgX:ne,svgY:Ae}=ot,Me=Rt=>[w[Rt]/100,w[8+Rt]/100,-4.5*w[Rt]+qs*w[4+Rt]-3.1*w[8+Rt]+w[12+Rt]],Oe=Me(0),me=Me(1),He=Me(3),De=Oe.map((Rt,kn)=>(Rt+He[kn])/2*U),at=me.map((Rt,kn)=>(He[kn]-Rt)/2*se);Ne=[De,at,He];let Qe=G-ne,wt=oe-Ae,Ht=Rt=>[Rt[0]/K,Rt[1]/K,Rt[2]-(Rt[0]*Qe+Rt[1]*wt)/K],Nt=Ht(De),An=Ht(at),hn=Ht(He),ts=Nt.map((Rt,kn)=>Rt-ne*hn[kn]),ns=An.map((Rt,kn)=>Rt-Ae*hn[kn]),_i=1/hn[2],Ys=`matrix3d(${[ts[0],ns[0],0,hn[0],ts[1],ns[1],0,hn[1],0,0,1/_i,0,ts[2],ns[2],0,hn[2]].map(Rt=>(Rt*_i).toFixed(8)).join()})`;E.dataset.m!==Ys&&(E.dataset.m=Ys,E.style.transformOrigin="0 0",E.style.transform=Ys)}function X(w,U){if(!Ne)return null;let se=oe=>oe[0]*w+oe[1]*U+oe[2],G=se(Ne[2]);return{x:ot.boxX+se(Ne[0])/G,y:ot.boxY+se(Ne[1])/G}}function fe(w,U,se){let G=Mt(w),oe=Pt(U),K=o.position,ne=(se-K.y)/(qs-K.y);return{x:K.x+(G-K.x)*ne,z:K.z+(oe-K.z)*ne}}function le(w){let{s:U,d:se,placing:G}=w;S=w.pace,M=U;let oe=Md(U,se),K=Sd(U,se),ne=new Set(oe.filter(me=>me.room!=null).map(me=>me.room)),Ae=new Set;for(let me of U.rooms){if(!me.cells.length)continue;Ae.add(me.id);let He=G?.room===me.id,De=He?G.cell:me.cells[0],at=He?G.rot:me.rot,Qe=b.get(me.id);Qe&&Qe.name!==me.name&&(W(Qe),b.delete(me.id),Qe=null),Qe||(k&&k.name===me.name&&!G?.tile?(Qe=k,k=null):(Qe=O(me),N||w.jump?he(Qe,De,at,He,!0):Le(Qe,De,at,He)),b.set(me.id,Qe),Qe.lit=U.power||!N&&U.power?1:0),he(Qe,De,at,He,N||w.jump),Qe.can=He||ne.has(me.id),re(Qe,q(me,U)),Ve(Qe,me);let wt=me.locked&&!!me.lock;Qe.locked&&!wt&&!N&&x(Qe.x,.22,Qe.z-.06,10,.3),Qe.locked=wt,Qe.sign.visible=wt&&!K.has(me.id)&&!He,Qe.dim=He?.55:wt?.72:1}for(let[me,He]of b)Ae.has(me)||(W(He),b.delete(me));if(G?.tile?(k&&k.name!==G.tile&&(W(k),k=null),k?he(k,G.cell,G.rot,!0):(k=O({...vd(G.tile),cells:[G.cell]}),Le(k,G.cell,G.rot,!0),k.lit=U.power?1:0,re(k,bd(G.tile))),k.can=!0,k.dim=.62):k&&(W(k),k=null),it(oe.filter(me=>me.room==null&&!(G&&G.cell.join()===me.cells[0].join())).map(me=>({id:me.id,cell:me.cells[0]}))),C!==U.power){let[me,He]=$([7,5]);for(let De of b.values())if(!De.exterior){let at=Math.hypot(De.x-me,De.z-He);N||w.jump?De.lit=U.power?1:0:setTimeout(()=>{C===U.power&&!De.gone&&(De.flick=U.power?performance.now():0,R(De,"lit",U.power?1:0,U.power?650:350))},at*(U.power?170:40))}C=U.power}let Me=[],Oe=Me.join();if(Oe!==D){D=Oe,c.cards.clear();let me={common:9413560,uncommon:5025642,rare:5082080,vrare:14723388};Me.forEach((He,De)=>{let at=De-(Me.length-1)/2,Qe=new pt(new zt(.15,.23,.012),new mt({color:me[He]??me.common,emissive:me[He]??me.common,emissiveIntensity:.25,roughness:.5}));Qe.position.set(at*.105,.27,.02+De%2*.03),Qe.rotation.z=-at*.09,c.cards.add(Qe)})}for(let me of U.players)Ee.has(me.id)||Ee.set(me.id,Ze(me));for(let[me,He]of Ee)U.players.some(De=>De.id===me)||(et(He),Ee.delete(me));E.classList.toggle("arriving",performance.now()<ee),P=se?.kind==="turn"?se.player:U.turnOf,N=!1,p=3}let C=null,D=null,P=0,L=w=>{let U=w?.match(/translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/);return U?[+U[1],+U[2]]:null};function Z(w,U){let se=document.body.classList.contains("lifted"),G=0;for(let[Ae,Me]of Ee){let Oe=E.querySelector(`#L-pawns [data-p="${Ae}"]`),me=Oe&&L(Oe.style.transform);if(Me.g.visible=!!me&&!se,!me)continue;let He=getComputedStyle(Oe),De=new DOMMatrixReadOnly(He.transform),at=parseFloat(He.translate)||0,Qe=me.join();Qe!==Me.to&&(Me.from=Me.to?[De.e,De.f]:me,Me.to=Qe);let wt=Math.hypot(me[0]-Me.from[0],me[1]-Me.from[1]),Ht=wt<1?1:Math.min(1,Math.hypot(De.e-Me.from[0],De.f-Me.from[1])/wt),Nt=Math.sin(Math.PI*Ht),An=fe(De.e+at,De.f,Ni+.07),hn=Ni+.005+Nt*Math.min(.32,wt/260);Math.abs(An.x-Me.g.position.x)+Math.abs(An.z-Me.g.position.z)+Math.abs(hn-Me.g.position.y)>.002&&(p=Math.max(p,1)),Me.g.position.set(An.x,hn,An.z),Me.g.rotation.set((me[1]-Me.from[1])/100*.22*Nt,0,-(me[0]-Me.from[0])/100*.22*Nt),Ae===P&&(Se.position.set(An.x,.45,An.z),Se.intensity=se?0:.75*(.93+.07*Math.sin(w*11)))}let oe=new Set,K=(Ae,Me,Oe,me,He,De)=>{let at=rt.get(Me);at||rt.set(Me,at=Tt()),oe.add(Me);let Qe=Math.sin(w*1.5+at.seed),wt=.42+.03*Qe,Ht=fe(Oe,me,wt),Nt=at.px==null||!U?0:(Ht.x-at.px)/U;at.px=Ht.x,at.g.visible=!se&&De>.01,at.g.position.set(Ht.x,wt,Ht.z),at.b.scale.setScalar(He),at.b.rotation.z+=(jr.clamp(-Nt*.35,-.5,.5)-at.b.rotation.z)*Math.min(1,U*6),at.fade.value=at.dark.opacity=De,at.halo.material.opacity=(.4+.08*Qe)*De,at.halo.scale.setScalar(1.05*He),at.g.visible&&G<F.length&&(F[G].position.set(Ht.x,.8,Ht.z),F[G++].intensity=(1.4+.25*Qe)*De*He)};for(let Ae of E.querySelectorAll("#L-ghosts [data-g]")){let Me=L(Ae.style.transform);Me&&K(Ae,"g"+Ae.dataset.g,Me[0]+12,Me[1]+12,1,+getComputedStyle(Ae).opacity)}let ne=0;for(let Ae of E.querySelectorAll("#L-fx > .ghost")){let Me=getComputedStyle(Ae);if(Me.transform==="none")continue;let Oe=new DOMMatrixReadOnly(Me.transform);K(Ae,"hit"+ne++,Oe.e,Oe.f,Oe.a,+Me.opacity)}for(;G<F.length;G++)F[G].intensity=0;for(let[Ae,Me]of rt)oe.has(Ae)||(et(Me),rt.delete(Ae))}let A=0,Y=0,V={frames:0,since:0,fps:0};function de(w){if(!t.isConnected||!E?.isConnected){Y=0;return}if(Y=requestAnimationFrame(de),!ot||!M)return;let U=w/1e3,se=Math.min(.05,(w-A)/1e3);A=w,V.frames++,w-V.since>1e3&&(V.fps=Math.round(V.frames*1e3/(w-V.since)),V.frames=0,V.since=w),E.classList.toggle("arriving",performance.now()<ee),E.classList.toggle("flying",performance.now()<ie),I(performance.now()),T(se),y(),Z(U,se);for(let He of c.anims)He(U);nt.value=h.uniforms.t.value=U;let G=.5-.5*Math.cos(U/1.3*Math.PI*2),oe=new Set([...E.querySelectorAll("#L-tiles .tile.hot")].map(He=>He.dataset.room)),K=document.body.classList.contains("lifted"),ne=[...b].map(([He,De])=>[String(He),De]);k&&ne.push(["-1",k]);for(let[He,De]of ne){let at=.92+.05*Math.sin(U*5+De.seed*3)+.03*Math.sin(U*13.3+De.seed),Qe=oe.has(He)&&!De.up?1:0,wt=De.lit;De.flick&&De.tw?.lit&&Math.sin(U*40+De.seed)<-.2&&(wt*=.2);let Ht=(/lit$|-on$/.test(De.art)?.85:De.exterior?.5:wd(.42*at,.8,wt))*(De.dim??1);if(De.map)for(let Nt of[De.face,De.hall])Nt&&(Nt.material.emissiveIntensity=Ht,Nt.material.color.setScalar(De.up?.6:De.locked?.7:1));Math.abs(Qe-De.hot)>.003&&(De.hot+=(Qe-De.hot)*Math.min(1,se*14),De.pose(),p=Math.max(p,1)),De.rim.material.emissiveIntensity=De.can?wd(.12,.85,G)+.5*De.hot:0,De.blocks.visible=!K,De.locked&&De.sign.scale.setScalar(K?.001:1);for(let Nt of De.glows.children)Nt.material.opacity=Nt.userData.kind===1?.45+.35*Math.abs(Math.sin(U*17)*Math.sin(U*7.3))+(Math.sin(U*1.9)>.985?.6:0):Nt.userData.kind===2?.5+.15*Math.sin(U*8)+.1*Math.sin(U*19):Nt.userData.kind===3?.55+.45*Math.max(0,Math.sin(U*2.7))**2:.2+.45*G;for(let Nt of De.glows.children)Nt.userData.kind===3&&Nt.scale.setScalar(.18+.1*Math.max(0,Math.sin(U*2.7))**2)}let Ae=E.querySelector("#L-hl .hl:not([data-to]):hover")?.dataset.opt;for(let He of Je)if(He.g.visible){let De=He.id===Ae;He.f.material.opacity=De?.5:.16+.2*G,He.q.material.opacity=De?1:.35+.55*G}let Me=E.querySelector("#chest .chest"),Oe=Me?.matches(".open, .full:hover, .lit:hover")?1:0,me=Me?.classList.contains("lit");Math.abs(Oe-ue)>.002&&(ue+=(Oe-ue)*Math.min(1,se*9),c.lid.rotation.x=-1.75*ue,p=Math.max(p,1)),c.oak.emissive.set(16752688),c.oak.emissiveIntensity=me?.03+.07*G:0,c.brass.emissive.set(16752688),c.brass.emissiveIntensity=me?.04+.1*G:0,c.chestLight.intensity=.9+(me?.3*G:0)+ue;for(let He=0;He<d;He++)u[He*3]+=Math.sin(U*.4+He)*6e-4,u[He*3+1]+=7e-4,u[He*3+1]>1.3&&(u[He*3+1]=.2);g.geometry.attributes.position.needsUpdate=!0,m>.01&&(m*=Math.exp(-se*9),o.position.x+=Math.sin(w*.09)*.016*m,o.position.z+=Math.cos(w*.11)*.016*m,o.updateMatrixWorld()),p>0&&(e.shadowMap.needsUpdate=!0,p--),e.render(r,o)}let ue=0;return{attach(w,U){E=U,w.appendChild(t);for(let se of b.values())W(se);b.clear(),k&&(W(k),k=null);for(let se of[...Ee.values(),...rt.values()])et(se);Ee.clear(),rt.clear(),v.clear(),pe=ee=0,N=!0,C=null,D=null,M=null,ue=0,c.lid.rotation.x=0,A=performance.now(),Y||(Y=requestAnimationFrame(de))},detach(){E&&(E.classList.remove("arriving"),E.style.transform="",delete E.dataset.m),E=null,ot=Ne=null,t.remove()},put:Xe,sync:le,point:X,landed(w){Ie=w},busy(){let w=pe-performance.now();return w>0?w:w>-2500&&[...b.values()].some(U=>!U.up&&(U.tw?.x||U.tw?.y||U.tw?.flip||U.tw?.deg))?60:0},debug:{renderer:e,scene:r,camera:o,rooms:b,stats:V,pawns:Ee,ghosts:rt,get hand(){return k}}}}window.Ashworth3D={create:async()=>window.Ashworth3D.now=await Dy()};})();
