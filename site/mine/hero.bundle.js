(()=>{var $c=0,fl=1,Jc=2;var cr=1,Kc=2,ys=3,vi=0,Xe=1,an=2,Fi=0,Ms=1,yi=2,pl=3,ml=4,Qc=5;var Oi=100,jc=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,ah=203,gl=204,_l=205,oh=206,lh=207,ch=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,sa=0,ra=1,aa=2,hs=3,oa=4,la=5,ca=6,ha=7,xl=0,gh=1,_h=2,kn=0,vl=1,yl=2,Ml=3,Sl=4,bl=5,El=6,Al=7;var Tl=300,Bi=301,Ss=302,Oa=303,Ba=304,us=1e3,Un=1001,ua=1002,De=1003,xh=1004;var zi=1005;var Ve=1006,za=1007;var ei=1008;var pn=1009,wl=1010,Rl=1011,bs=1012,ka=1013,Rn=1014,Cn=1015,In=1016,Ga=1017,Ha=1018,ki=1020,Cl=35902,Il=35899,Pl=1021,Ll=1022,Pn=1023,Qn=1026,ni=1027,Dl=1028,Va=1029,Mi=1030,Wa=1031;var Xa=1033,hr=33776,ur=33777,dr=33778,fr=33779,qa=35840,Ya=35841,Za=35842,$a=35843,Ja=36196,Ka=37492,Qa=37496,ja=37488,to=37489,pr=37490,eo=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,xo=36494,vo=36495,yo=36283,Mo=36284,mr=36285,So=36286;var Xs=2300,da=2301,na=2302,rl=2303,al=2400,ol=2401,ll=2402;var vh=3200;var Nl=0,yh=1,ii="",hn="srgb",Pi="srgb-linear",qs="linear",pe="srgb";var ia=7680;var Mh=519,Sh=512,bh=513,Eh=514,Ul=515,Ah=516,Th=517,Fl=518,Ol=519,Bl=35044;var zl="300 es",_n=2e3,Ys=2001;function Ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){let i=Zs("canvas");return i.style.display="block",i}var gc={},ds=null;function $s(...i){let t="THREE."+i.shift();ds?ds("log",t,...i):console.log(t,...i)}function Rh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Rh(i);let t="THREE."+i.shift();if(ds)ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=Rh(i);let t="THREE."+i.shift();if(ds)ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vs(...i){let t=i.join(" ");t in gc||(gc[t]=!0,Ht(...i))}function Ch(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ih={[sa]:sa,[aa]:ca,[oa]:oa,[hs]:la,[ra]:ra,[ca]:aa,[ha]:ha,[la]:hs},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=1234567,ls=Math.PI/180,fs=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function kl(i,t){return(i%t+t)%t}function ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function td(i,t,e){return i!==t?(e-i)/(t-i):0}function Ws(i,t,e){return(1-e)*i+e*t}function ed(i,t,e,n){return Ws(i,t,1-Math.exp(-e*n))}function nd(i,t=1){return t-Math.abs(kl(i,t*2)-t)}function id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ad(i,t){return i+Math.random()*(t-i)}function od(i){return i*(.5-Math.random())}function ld(i){i!==void 0&&(_c=i);let t=_c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cd(i){return i*ls}function hd(i){return i*fs}function ud(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*u,o*l);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hl(i,t){if(t.constructor===Float32Array)return i;let e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vl(i,t){if(t.constructor===Float32Array)return i;let e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wl={DEG2RAD:ls,RAD2DEG:fs,generateUUID:Si,clamp:ae,euclideanModulo:kl,mapLinear:ju,inverseLerp:td,lerp:Ws,damp:ed,pingpong:nd,smoothstep:id,smootherstep:sd,randInt:rd,randFloat:ad,randFloatSpread:od,seededRandom:ld,degToRad:cd,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:dd,floorPowerOfTwo:Gl,setQuaternionFromProperEuler:fd,normalize:Vl,denormalize:Hl},jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(h!==y||c!==d||l!==m||u!==g){let f=c*d+l*m+u*g+h*y;f<0&&(d=-d,m=-m,g=-g,y=-y,f=-f);let p=1-o;if(f<.9995){let M=Math.acos(f),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,c=c*p+d*o,l=l*p+m*o,u=u*p+g*o,h=h*p+y*o}else{c=c*p+d*o,l=l*p+m*o,u=u*p+g*o,h=h*p+y*o;let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+u*h+c*m-l*d,t[e+1]=c*g+u*d+l*h-o*m,t[e+2]=l*g+u*m+o*d-c*h,t[e+3]=u*g-o*h-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new B,xc=new On,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],y=s[0],f=s[3],p=s[6],M=s[1],w=s[4],E=s[7],T=s[2],A=s[5],_=s[8];return r[0]=a*y+o*M+c*T,r[3]=a*f+o*w+c*A,r[6]=a*p+o*E+c*_,r[1]=l*y+u*M+h*T,r[4]=l*f+u*w+h*A,r[7]=l*p+u*E+h*_,r[2]=d*y+m*M+g*T,r[5]=d*f+m*w+g*A,r[8]=d*p+m*E+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,d=o*c-u*r,m=l*r-a*c,g=e*h+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new Zt,vc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ne=pd();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=Zs("canvas")),Xi.width=t.width,Xi.height=t.height;let s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var gd=0,ko=new B,Ge=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=Ve,a=ei,o=Pn,c=pn,l=i.DEFAULT_ANISOTROPY,u=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Si(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Tl;Ge.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],y=c[2],f=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,E=(m+1)/2,T=(p+1)/2,A=(u+d)/4,_=(h+y)/4,b=(g+f)/4;return w>E&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=_/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-g)*(f-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(h-y)/M,this.z=(d-u)/M,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Js=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,u,h,d,m,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,h,d,m,g,y,f)}set(t,e,n,s,r,a,o,c,l,u,h,d,m,g,y,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=g,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*h,g=o*u,y=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+g*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,m=c*h,g=l*u,y=l*h;e[0]=d+y*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,m=c*h,g=l*u,y=l*h;e[0]=d-y*o,e[4]=-a*h,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,m=a*h,g=o*u,y=o*h;e[0]=c*u,e[4]=g*l-m,e[8]=d*l+y,e[1]=c*h,e[5]=y*l+d,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=y-d*h,e[8]=g*h+m,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*h+g,e[10]=d-y*h}else if(t.order==="XZY"){let d=a*c,m=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+y,e[5]=a*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=o*u,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,xd)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),oi.crossVectors(n,ln),oi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),oi.crossVectors(n,ln)),oi.normalize(),Tr.crossVectors(ln,oi),s[0]=oi.x,s[4]=Tr.x,s[8]=ln.x,s[1]=oi.y,s[5]=Tr.y,s[9]=ln.y,s[2]=oi.z,s[6]=Tr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],y=n[6],f=n[10],p=n[14],M=n[3],w=n[7],E=n[11],T=n[15],A=s[0],_=s[4],b=s[8],F=s[12],P=s[1],L=s[5],W=s[9],U=s[13],I=s[2],q=s[6],O=s[10],D=s[14],K=s[3],z=s[7],Z=s[11],it=s[15];return r[0]=a*A+o*P+c*I+l*K,r[4]=a*_+o*L+c*q+l*z,r[8]=a*b+o*W+c*O+l*Z,r[12]=a*F+o*U+c*D+l*it,r[1]=u*A+h*P+d*I+m*K,r[5]=u*_+h*L+d*q+m*z,r[9]=u*b+h*W+d*O+m*Z,r[13]=u*F+h*U+d*D+m*it,r[2]=g*A+y*P+f*I+p*K,r[6]=g*_+y*L+f*q+p*z,r[10]=g*b+y*W+f*O+p*Z,r[14]=g*F+y*U+f*D+p*it,r[3]=M*A+w*P+E*I+T*K,r[7]=M*_+w*L+E*q+T*z,r[11]=M*b+w*W+E*O+T*Z,r[15]=M*F+w*U+E*D+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],m=t[14],g=t[3],y=t[7],f=t[11],p=t[15],M=c*m-l*d,w=o*m-l*h,E=o*d-c*h,T=a*m-l*u,A=a*d-c*u,_=a*h-o*u;return e*(y*M-f*w+p*E)-n*(g*M-f*T+p*A)+s*(g*w-y*T+p*_)-r*(g*E-y*A+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],m=t[11],g=t[12],y=t[13],f=t[14],p=t[15],M=e*o-n*a,w=e*c-s*a,E=e*l-r*a,T=n*c-s*o,A=n*l-r*o,_=s*l-r*c,b=u*y-h*g,F=u*f-d*g,P=u*p-m*g,L=h*f-d*y,W=h*p-m*y,U=d*p-m*f,I=M*U-w*W+E*L+T*P-A*F+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return t[0]=(o*U-c*W+l*L)*q,t[1]=(s*W-n*U-r*L)*q,t[2]=(y*_-f*A+p*T)*q,t[3]=(d*A-h*_-m*T)*q,t[4]=(c*P-a*U-l*F)*q,t[5]=(e*U-s*P+r*F)*q,t[6]=(f*E-g*_-p*w)*q,t[7]=(u*_-d*E+m*w)*q,t[8]=(a*W-o*P+l*b)*q,t[9]=(n*P-e*W-r*b)*q,t[10]=(g*A-y*E+p*M)*q,t[11]=(h*E-u*A-m*M)*q,t[12]=(o*F-a*L-c*b)*q,t[13]=(e*L-n*F+s*b)*q,t[14]=(y*w-g*T-f*M)*q,t[15]=(u*T-h*w+d*M)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,d=r*l,m=r*u,g=r*h,y=a*u,f=a*h,p=o*h,M=c*l,w=c*u,E=c*h,T=n.x,A=n.y,_=n.z;return s[0]=(1-(y+p))*T,s[1]=(m+E)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(m-E)*A,s[5]=(1-(d+p))*A,s[6]=(f+M)*A,s[7]=0,s[8]=(g+w)*_,s[9]=(f-M)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),c=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let l=1/a,u=1/o,h=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=_n,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===_n)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ys)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===_n)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ys)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new B,bn=new Se,_d=new B(0,0,0),xd=new B(1,1,1),oi=new B,Tr=new B,ln=new B,Mc=new Se,Sc=new On,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,bc=new B,Yi=new On,qn=new Se,wr=new B,Us=new B,yd=new B,Md=new On,Ec=new B(1,0,0),Ac=new B(0,1,0),Tc=new B(0,0,1),wc={type:"added"},Sd={type:"removed"},Zi={type:"childadded",child:null},Go={type:"childremoved",child:null},rn=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new di,n=new On,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Zt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Ac,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Ac,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Us,wr,this.up):qn.lookAt(wr,Us,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(qn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new B(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),p=this._getHandJoint(l,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=kl(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ho(a,r,t+1/3),this.g=Ho(a,r,t),this.b=Ho(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ne.workingToColorSpace(Ke.copy(this),t),Math.round(ae(Ke.r*255,0,255))*65536+Math.round(ae(Ke.g*255,0,255))*256+Math.round(ae(Ke.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=hn){ne.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Rr);let n=Ws(li.h,Rr.h,e),s=Ws(li.s,Rr.s,e),r=Ws(li.l,Rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new ie;ie.NAMES=Ph;var Ks=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new B,Yn=new B,Vo=new B,Zn=new B,$i=new B,Ji=new B,Rc=new B,Wo=new B,Xo=new B,qo=new B,Yo=new Ce,Zo=new Ce,$o=new Ce,Nn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Yn.subVectors(n,e),Vo.subVectors(t,e);let a=En.dot(En),o=En.dot(Yn),c=En.dot(Vo),l=Yn.dot(Yn),u=Yn.dot(Vo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yo.setScalar(0),Zo.setScalar(0),$o.setScalar(0),Yo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Yn.subVectors(t,e),En.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$i.subVectors(s,n),Ji.subVectors(r,n),Wo.subVectors(t,n);let c=$i.dot(Wo),l=Ji.dot(Wo);if(c<=0&&l<=0)return e.copy(n);Xo.subVectors(t,s);let u=$i.dot(Xo),h=Ji.dot(Xo);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector($i,a);qo.subVectors(t,r);let m=$i.dot(qo),g=Ji.dot(qo);if(g>=0&&m<=g)return e.copy(r);let y=m*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ji,o);let f=u*g-m*h;if(f<=0&&h-u>=0&&m-g>=0)return Rc.subVectors(r,s),o=(h-u)/(h-u+(m-g)),e.copy(s).addScaledVector(Rc,o);let p=1/(f+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector($i,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Ir.subVectors(this.max,Fs),Ki.subVectors(t.a,Fs),Qi.subVectors(t.b,Fs),ji.subVectors(t.c,Fs),ci.subVectors(Qi,Ki),hi.subVectors(ji,Qi),wi.subVectors(Ki,ji);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-wi.z,wi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return!Jo(e,Ki,Qi,ji,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,Ki,Qi,ji,Ir))?!1:(Pr.crossVectors(ci,hi),e=[Pr.x,Pr.y,Pr.z],Jo(e,Ki,Qi,ji,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,Cr=new Bn,Ki=new B,Qi=new B,ji=new B,ci=new B,hi=new B,wi=new B,Fs=new B,Ir=new B,Pr=new B,Ri=new B;function Jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ne=new B,Lr=new jt,Ed=0,sn=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?bo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vl(t,this.array)}};var Qs=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ad=new Bn,Os=new B,Ko=new B,fi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ad.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Ko)),this.expandByPoint(Os.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,gn=new Se,Qo=new rn,ts=new B,cn=new Bn,Bs=new Bn,ke=new B,Fe=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?js:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(cn.min,Bs.min),cn.expandByPoint(ke),ke.addVectors(cn.max,Bs.max),cn.expandByPoint(ke)):(cn.expandByPoint(Bs.min),cn.expandByPoint(Bs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ke.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(t,l),ke.add(ts)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new B,c[F]=new B;let u=new B,h=new B,d=new B,m=new jt,g=new jt,y=new jt,f=new B,p=new B;function M(F,P,L){l[F]=l[P]=l[L]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,L),m.fromBufferAttribute(r,F),g.fromBufferAttribute(r,P),y.fromBufferAttribute(r,L),h.sub(u),d.sub(u),g.sub(m),y.sub(m);let W=1/(g.x*y.y-y.x*g.y);isFinite(W)&&(f.copy(h).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(W),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(W),o[F].add(f),o[P].add(f),o[L].add(f),c[F].add(p),c[P].add(p),c[L].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,P=w.length;F<P;++F){let L=w[F],W=L.start,U=L.count;for(let I=W,q=W+U;I<q;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let E=new B,T=new B,A=new B,_=new B;function b(F){A.fromBufferAttribute(s,F),_.copy(A);let P=o[F];E.copy(P),E.sub(A.multiplyScalar(A.dot(P))).normalize(),T.crossVectors(_,P);let W=T.dot(c[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,W)}for(let F=0,P=n.count;F<P;++F)l[F]&&b(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),y=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let y=0,f=c.length;y<f;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*u;for(let p=0;p<u;p++)d[g++]=l[m++]}return new sn(d,u,h)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var en=new B,tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$s("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$s("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hl(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vl(t,this.data.array)}},jo=new B,wd=new B,Rd=new Zt,Tn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jo.subVectors(n,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cd=0,zn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Ms,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jn=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},es,zs=new B,ns=new B,is=new B,ss=new jt,ks=new jt,Lh=new Se,Dr=new B,Gs=new B,Nr=new B,Ic=new jt,tl=new jt,Pc=new jt,pi=class extends rn{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ga(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new tr(n,3,0,!1)),es.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ur(Dr.set(-.5,-.5,0),is,a,ns,s,r),Ur(Gs.set(.5,-.5,0),is,a,ns,s,r),Ur(Nr.set(.5,.5,0),is,a,ns,s,r),Ic.set(0,0),tl.set(1,0),Pc.set(1,1);let o=t.ray.intersectTriangle(Dr,Gs,Nr,!1,zs);if(o===null&&(Ur(Gs.set(-.5,.5,0),is,a,ns,s,r),tl.set(0,1),o=t.ray.intersectTriangle(Dr,Nr,Gs,!1,zs),o===null))return;let c=t.ray.origin.distanceTo(zs);c<t.near||c>t.far||e.push({distance:c,point:zs.clone(),uv:Nn.getInterpolation(zs,Dr,Gs,Nr,Ic,tl,Pc,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ur(i,t,e,n,s,r){ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ks.x=r*ss.x-s*ss.y,ks.y=s*ss.x+r*ss.y):ks.copy(ss),i.copy(t),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(Lh)}var Jn=new B,el=new B,Fr=new B,Or=new B,Li=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){el.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Or.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fr),o=Or.dot(this.direction),c=-Or.dot(Fr),l=Or.lengthSq(),u=Math.abs(1-a*a),h,d,m,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,m=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(el).addScaledVector(Fr,d),m}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,m=t.z-a.z,g=e.x-a.x,y=e.y-a.y,f=e.z-a.z,p=n.x-a.x,M=n.y-a.y,w=n.z-a.z,E=Math.abs(c),T=Math.abs(l),A=Math.abs(u),_,b,F,P,L,W,U,I,q,O,D,K;if(E>=T&&E>=A?(F=c,W=h,q=g,K=p,c>=0?(_=l,b=u,P=d,L=m,U=y,I=f,O=M,D=w):(_=u,b=l,P=m,L=d,U=f,I=y,O=w,D=M)):T>=A?(F=l,W=d,q=y,K=M,l>=0?(_=u,b=c,P=m,L=h,U=f,I=g,O=w,D=p):(_=c,b=u,P=h,L=m,U=g,I=f,O=p,D=w)):(F=u,W=m,q=f,K=w,u>=0?(_=c,b=l,P=h,L=d,U=g,I=y,O=p,D=M):(_=l,b=c,P=d,L=h,U=y,I=g,O=M,D=p)),F===0)return null;let z=_/F,Z=b/F,it=1/F,bt=P-z*W,zt=L-Z*W,$=U-z*q,_t=I-Z*q,Tt=O-z*K,k=D-Z*K,at=Tt*_t-k*$,Ut=bt*k-zt*Tt,Xt=$*zt-_t*bt;if(s){if(at<0||Ut<0||Xt<0)return null}else if((at<0||Ut<0||Xt<0)&&(at>0||Ut>0||Xt>0))return null;let wt=at+Ut+Xt;if(wt===0)return null;let qt=it*(at*W+Ut*q+Xt*K);return(wt>0?qt<0:qt>0)?null:this.at(qt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new Se,Ci=new Li,Br=new fi,Dc=new B,zr=new B,kr=new B,Gr=new B,nl=new B,Hr=new B,Nc=new B,Vr=new B,Te=class extends rn{constructor(t=new Fe,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(nl.fromBufferAttribute(h,t),a?Hr.addScaledVector(nl,u):Hr.addScaledVector(nl.sub(e),u))}e.add(Hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Br.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Br,Dc)===null||Ci.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],p=a[f.materialIndex],M=Math.max(f.start,m.start),w=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let E=M,T=w;E<T;E+=3){let A=o.getX(E),_=o.getX(E+1),b=o.getX(E+2);s=Wr(this,p,t,n,l,u,h,A,_,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let f=g,p=y;f<p;f+=3){let M=o.getX(f),w=o.getX(f+1),E=o.getX(f+2);s=Wr(this,a,t,n,l,u,h,M,w,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],p=a[f.materialIndex],M=Math.max(f.start,m.start),w=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let E=M,T=w;E<T;E+=3){let A=E,_=E+1,b=E+2;s=Wr(this,p,t,n,l,u,h,A,_,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let f=g,p=y;f<p;f+=3){let M=f,w=f+1,E=f+2;s=Wr(this,a,t,n,l,u,h,M,w,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Id(i,t,e,n,s,r,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===vi,o),c===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vr);return l<e.near||l>e.far?null:{distance:l,point:Vr.clone(),object:i}}function Wr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,zr),i.getVertexPosition(c,kr),i.getVertexPosition(l,Gr);let u=Id(i,t,e,n,zr,kr,Gr,Nc);if(u){let h=new B;Nn.getBarycoord(Nc,zr,kr,Gr,h),s&&(u.uv=Nn.getInterpolatedAttribute(s,o,c,l,h,new jt)),r&&(u.uv1=Nn.getInterpolatedAttribute(r,o,c,l,h,new jt)),a&&(u.normal=Nn.getInterpolatedAttribute(a,o,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};Nn.getNormal(zr,kr,Gr,d.normal),u.face=d,u.barycoord=h}return u}var _a=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,c,l=De,u=De,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=new fi,Pd=new jt(.5,.5),Xr=new B,Di=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],m=r[7],g=r[8],y=r[9],f=r[10],p=r[11],M=r[12],w=r[13],E=r[14],T=r[15];if(s[0].setComponents(l-a,m-u,p-g,T-M).normalize(),s[1].setComponents(l+a,m+u,p+g,T+M).normalize(),s[2].setComponents(l+o,m+h,p+y,T+w).normalize(),s[3].setComponents(l-o,m-h,p-y,T-w).normalize(),n)s[4].setComponents(c,d,f,E).normalize(),s[5].setComponents(l-c,m-d,p-f,T-E).normalize();else if(s[4].setComponents(l-c,m-d,p-f,T-E).normalize(),e===_n)s[5].setComponents(l+c,m+d,p+f,T+E).normalize();else if(e===Ys)s[5].setComponents(c,d,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=Pd.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uc=new Se,xa=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _s=class extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new B,ya=new B,Fc=new Se,Hs=new Li,qr=new fi,il=new B,Oc=new B,Ma=class extends rn{constructor(t=new Fe,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=va.distanceTo(ya);t.setAttribute("lineDistance",new Ae(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Fc.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(Fc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=m,f=g-1;y<f;y+=l){let p=u.getX(y),M=u.getX(y+1),w=Yr(this,t,Hs,c,p,M,y);w&&e.push(w)}if(this.isLineLoop){let y=u.getX(g-1),f=u.getX(m),p=Yr(this,t,Hs,c,y,f,g-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=m,f=g-1;y<f;y+=l){let p=Yr(this,t,Hs,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Yr(this,t,Hs,c,g-1,m,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(va.fromBufferAttribute(o,s),ya.fromBufferAttribute(o,r),e.distanceSqToSegment(va,ya,il,Oc)>n)return;il.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(il);if(!(l<t.near||l>t.far))return{distance:l,point:Oc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bc=new B,zc=new B,er=class extends Ma{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bc.fromBufferAttribute(e,s),zc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bc.distanceTo(zc);t.setAttribute("lineDistance",new Ae(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ni=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kc=new Se,cl=new Li,Zr=new fi,$r=new B,mi=class extends rn{constructor(t=new Fe,e=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;kc.copy(s).invert(),cl.copy(t.ray).applyMatrix4(kc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,y=m;g<y;g++){let f=l.getX(g);$r.fromBufferAttribute(h,f),Gc($r,f,c,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,y=m;g<y;g++)$r.fromBufferAttribute(h,g),Gc($r,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gc(i,t,e,n,s,r,a){let o=cl.distanceSqToPoint(i);if(o<e){let c=new B;cl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var nr=class extends Ge{constructor(t=[],e=Bi,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends Ge{constructor(t,e,n=Rn,s,r,a,o=De,c=De,l,u=Qn,h=1){if(u!==Qn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ir=class extends ti{constructor(t,e=Rn,n=Bi,s,r,a=De,o=De,c,l=Qn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(h,2));function g(y,f,p,M,w,E,T,A,_,b,F){let P=E/_,L=T/b,W=E/2,U=T/2,I=A/2,q=_+1,O=b+1,D=0,K=0,z=new B;for(let Z=0;Z<O;Z++){let it=Z*L-U;for(let bt=0;bt<q;bt++){let zt=bt*P-W;z[y]=zt*M,z[f]=it*w,z[p]=I,l.push(z.x,z.y,z.z),z[y]=0,z[f]=0,z[p]=A>0?1:-1,u.push(z.x,z.y,z.z),h.push(bt/_),h.push(1-Z/b),D+=1}}for(let Z=0;Z<b;Z++)for(let it=0;it<_;it++){let bt=d+it+q*Z,zt=d+it+q*(Z+1),$=d+(it+1)+q*(Z+1),_t=d+(it+1)+q*Z;c.push(bt,zt,_t),c.push(zt,$,_t),K+=6}o.addGroup(m,K,F),m+=K,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Jr=new B,Kr=new B,sl=new B,Qr=new Nn,rr=class extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ls*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,m=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:f,c:p}=Qr;if(y.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Qr.getNormal(sl),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let w=(M+1)%3,E=h[M],T=h[w],A=Qr[u[M]],_=Qr[u[w]],b=`${E}_${T}`,F=`${T}_${E}`,P=d.get(F);P?(sl.dot(P.normal)<=r&&(m.push(A.x,A.y,A.z),m.push(_.x,_.y,_.z)),d.set(F,null)):d.has(b)||d.set(b,{index0:l[M],index1:l[w],normal:sl.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:f}=g;Jr.fromBufferAttribute(o,y),Kr.fromBufferAttribute(o,f),m.push(Jr.x,Jr.y,Jr.z),m.push(Kr.x,Kr.y,Kr.z)}this.setAttribute("position",new Ae(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var wn=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=t/o,d=e/c,m=[],g=[],y=[],f=[];for(let p=0;p<u;p++){let M=p*d-a;for(let w=0;w<l;w++){let E=w*h-r;g.push(E,-M,0),y.push(0,0,1),f.push(w/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let w=M+l*p,E=M+l*(p+1),T=M+1+l*(p+1),A=M+1+l*p;m.push(w,E,A),m.push(E,T,A)}this.setIndex(m),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xs=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new B,d=new B,m=[],g=[],y=[],f=[];for(let p=0;p<=n;p++){let M=[],w=p/n,E=a+w*o,T=t*Math.cos(E),A=Math.sqrt(t*t-T*T),_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let F=b/e,P=s+F*r;h.x=-A*Math.cos(P),h.y=T,h.z=A*Math.sin(P),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),f.push(F+_,1-w),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let w=u[p][M+1],E=u[p][M],T=u[p+1][M],A=u[p+1][M+1];(p!==0||a>0)&&m.push(w,E,A),(p!==n-1||c<Math.PI)&&m.push(E,T,A)}this.setIndex(m),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hc(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function Hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ld(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Dh={clone:Gi,merge:Qe},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sa=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ba=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=t,o=2*e-n;break;case ll:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ol:a=t,c=2*n-e;break;case ll:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,f=y*g,p=-d*f+2*d*y-d*g,M=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-m)*f+(1.5+m)*y+.5*g,E=m*f-m*y;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+M*a[l+T]+w*a[c+T]+E*a[h+T];return r}},Ta=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},wa=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ra=class extends gi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-e)/(s-e),y=1-g;for(let f=0;f!==o;++f)r[f]=a[l+f]*y+a[c+f]*g;return r}let d=o*2,m=t-1;for(let g=0;g!==o;++g){let y=a[l+g],f=a[c+g],p=m*d+g*2,M=h[p],w=h[p+1],E=t*d+g*2,T=u[E],A=u[E+1],_=Fd(n,e,M,T,s);r[g]=Nh(_,y,w,A,f)}return r}};function Nh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ud(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Nh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ud(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(e,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jr(t.settings)&&(n.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break;case rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;jr(this.settings)&&(Vc(this.settings.inTangents,t),Vc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jr(this.settings)&&(Wc(this.settings.inTangents,t),Wc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Vt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Qu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*n,d=h-n,m=h+n;for(let g=0;g!==n;++g){let y=e[h+g];if(y!==e[d+g]||y!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[h+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=da;var _i=class extends fn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Xs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="color";var Ia=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},ar=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends fn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Xs;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new Da,Na=class{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=new B,ea=new On,Dn=new B,or=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ta,ea,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ta,ea,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ui=new B,Xc=new jt,qc=new jt,nn=class extends or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Xc,qc),e.subVectors(qc,Xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ua=class extends or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var as=-90,os=1,vs=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(as,os,t,e);s.layers=this.layers,this.add(s);let r=new nn(as,os,t,e);r.layers=this.layers,this.add(r);let a=new nn(as,os,t,e);a.layers=this.layers,this.add(a);let o=new nn(as,os,t,e);o.layers=this.layers,this.add(o);let c=new nn(as,os,t,e);c.layers=this.layers,this.add(c);let l=new nn(as,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fa=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ql="\\[\\]\\.:\\/",Od=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",Bd="[^"+ql.replace("\\.","")+"]",zd=/((?:WC+[\/:])*)/.source.replace("WC",Yl),kd=/(WCOD+)?/.source.replace("WCOD",Bd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),Vd=new RegExp("^"+zd+kd+Gd+Hd+"$"),Wd=["material","materials","bones","map"],hl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(t){let e=Vd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=hl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var Yc=new Se,lr=class{constructor(t,e,n=0,s=1/0){this.ray=new Li(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,n=[]){return ul(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ul(t[s],this,n,e);return n.sort(Zc),n}};function Zc(i,t){return i.distance-t.distance}function ul(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ul(r[a],t,e,!0)}}var dl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Zl(i,t,e,n){let s=Xd(n);switch(e){case Pl:return i*t;case Dl:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Mi:return i*t*2/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Ll:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Xa:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case $a:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Ka:case ja:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case pr:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _o:case xo:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yo:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(i){switch(i){case pn:case wl:return{byteLength:1,components:1};case bs:case Rl:case In:return{byteLength:2,components:1};case Ga:case Ha:return{byteLength:2,components:4};case Rn:case ka:case Cn:return{byteLength:4,components:1};case Cl:case Il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function iu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],y=h[m];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let y=h[m];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform float backgroundBlurriness;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Zd,alphahash_pars_fragment:$d,alphamap_fragment:Jd,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:xf,defaultnormal_vertex:vf,displacementmap_pars_vertex:yf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:bf,colorspace_fragment:Ef,colorspace_pars_fragment:Af,envmap_fragment:Tf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:kf,envmap_vertex:If,fog_vertex:Pf,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:$f,lightprobes_pars_fragment:Jf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:tp,map_fragment:ep,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:bp,premultiplied_alpha_fragment:Ep,project_vertex:Ap,dithering_fragment:Tp,dithering_pars_fragment:wp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Gp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Zp,background_frag:$p,backgroundCube_vert:Jp,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:jp,depth_vert:tm,depth_frag:em,distance_vert:nm,distance_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:_m,meshphysical_vert:xm,meshphysical_frag:vm,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:Sm,points_frag:bm,shadow_vert:Em,shadow_frag:Am,sprite_vert:Tm,sprite_frag:wm},Mt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Hn={basic:{uniforms:Qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Qe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Qe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Qe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Qe([Mt.points,Mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Qe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Qe([Mt.common,Mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Qe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Qe([Mt.sprite,Mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Qe([Mt.common,Mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Qe([Mt.lights,Mt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Hn.physical={uniforms:Qe([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Eo={r:0,b:0,g:0},Rm=new Se,su=new Zt;su.set(-1,0,0,0,1,0,0,0,1);function Cm(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function m(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let E=M.backgroundBlurriness>0;w=t.get(w,E)}return w}function g(M){let w=!1,E=m(M);E===null?f(a,o):E&&E.isColor&&(f(E,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,w){let E=m(w);E&&E.isCubeTexture?(l===void 0&&(l=new Te(new vn(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Gi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(su),l.material.toneMapped=ne.getTransfer(E.colorSpace)!==pe,(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Te(new wn(2,2),new We({name:"BackgroundMaterial",uniforms:Gi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ne.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,w){M.getRGB(Eo,Xl(i)),e.buffers.color.setClear(Eo.r,Eo.g,Eo.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:g,addToRenderList:y,dispose:p}}function Im(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,W,U,I,q){let O=!1,D=h(L,I,U,W);r!==D&&(r=D,l(r.object)),O=m(L,I,U,q),O&&g(L,I,U,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,E(L,W,U,I),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,W,U,I){let q=I.wireframe===!0,O=n[W.id];O===void 0&&(O={},n[W.id]=O);let D=L.isInstancedMesh===!0?L.id:0,K=O[D];K===void 0&&(K={},O[D]=K);let z=K[U.id];z===void 0&&(z={},K[U.id]=z);let Z=z[q];return Z===void 0&&(Z=d(c()),z[q]=Z),Z}function d(L){let W=[],U=[],I=[];for(let q=0;q<e;q++)W[q]=0,U[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:U,attributeDivisors:I,object:L,attributes:{},index:null}}function m(L,W,U,I){let q=r.attributes,O=W.attributes,D=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let it=q[z],bt=O[z];if(bt===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),it===void 0||it.attribute!==bt||bt&&it.data!==bt.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function g(L,W,U,I){let q={},O=W.attributes,D=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let it=O[z];it===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let bt={};bt.attribute=it,it&&it.data&&(bt.data=it.data),q[z]=bt,D++}r.attributes=q,r.attributesNum=D,r.index=I}function y(){let L=r.newAttributes;for(let W=0,U=L.length;W<U;W++)L[W]=0}function f(L){p(L,0)}function p(L,W){let U=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;U[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),q[L]!==W&&(i.vertexAttribDivisor(L,W),q[L]=W)}function M(){let L=r.newAttributes,W=r.enabledAttributes;for(let U=0,I=W.length;U<I;U++)W[U]!==L[U]&&(i.disableVertexAttribArray(U),W[U]=0)}function w(L,W,U,I,q,O,D){D===!0?i.vertexAttribIPointer(L,W,U,q,O):i.vertexAttribPointer(L,W,U,I,q,O)}function E(L,W,U,I){y();let q=I.attributes,O=U.getAttributes(),D=W.defaultAttributeValues;for(let K in O){let z=O[K];if(z.location>=0){let Z=q[K];if(Z===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let it=Z.normalized,bt=Z.itemSize,zt=t.get(Z);if(zt===void 0)continue;let $=zt.buffer,_t=zt.type,Tt=zt.bytesPerElement,k=_t===i.INT||_t===i.UNSIGNED_INT||Z.gpuType===ka;if(Z.isInterleavedBufferAttribute){let at=Z.data,Ut=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Xt=Z.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let wt=0;wt<z.locationSize;wt++)p(z.location+wt,at.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<z.locationSize;wt++)f(z.location+wt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let wt=0;wt<z.locationSize;wt++)w(z.location+wt,bt/z.locationSize,_t,it,Ut*Tt,(Xt+bt/z.locationSize*wt)*Tt,k)}else{if(Z.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)p(z.location+at,Z.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<z.locationSize;at++)f(z.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<z.locationSize;at++)w(z.location+at,bt/z.locationSize,_t,it,bt*Tt,bt/z.locationSize*at*Tt,k)}}else if(D!==void 0){let it=D[K];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(z.location,it);break;case 3:i.vertexAttrib3fv(z.location,it);break;case 4:i.vertexAttrib4fv(z.location,it);break;default:i.vertexAttrib1fv(z.location,it)}}}}M()}function T(){F();for(let L in n){let W=n[L];for(let U in W){let I=W[U];for(let q in I){let O=I[q];for(let D in O)u(O[D].object),delete O[D];delete I[q]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let W=n[L.id];for(let U in W){let I=W[U];for(let q in I){let O=I[q];for(let D in O)u(O[D].object),delete O[D];delete I[q]}}delete n[L.id]}function _(L){for(let W in n){let U=n[W];for(let I in U){let q=U[I];if(q[L.id]===void 0)continue;let O=q[L.id];for(let D in O)u(O[D].object),delete O[D];delete q[L.id]}}}function b(L){for(let W in n){let U=n[W],I=L.isInstancedMesh===!0?L.id:0,q=U[I];if(q!==void 0){for(let O in q){let D=q[O];for(let K in D)u(D[K].object),delete D[K];delete q[O]}delete U[I],Object.keys(U).length===0&&delete n[W]}}}function F(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function Pm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pn&&_!==Cn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Ht("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:E,maxSamples:T,samples:A}}function Dm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,y=h.clipIntersection,f=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):l();else{let M=r?0:n,w=M*4,E=p.clippingState||null;c.value=E,E=u(g,d,w,m);for(let T=0;T!==w;++T)E[T]=e[T];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,g){let y=h!==null?h.length:0,f=null;if(y!==0){if(f=c.value,g!==!0||f===null){let p=m+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let w=0,E=m;w!==y;++w,E+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(f,E),f[E+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var xr=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=Ve),new vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fh=256,Nm=3,Um=20,ru=256,au=16,Fm=3,Om=new B,Bm=new ie,To=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Te(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Om}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Bm));let f=new vs(n,s,u);return f.position.copy(o),f.update(c,t),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=g,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fh,Gl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===Ss?this._setSize(t.image.length===0?Fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oh(t,!1,!1),n=Math.log2(t)-Nm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bi||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zm(),this._integrationMaterial=km());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/au);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Oh(i,t,e){return new xr(i,{minFilter:ei,generateMipmaps:t,type:In,colorSpace:Pi,depthBuffer:e})}function vr(i,t,e){return new We({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Xe,blending:Fi,depthTest:!1,depthWrite:!1})}function zm(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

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
	`)}function km(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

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
	`)}function Gm(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Um}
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
	`)}function Bh(){return vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zh(){return vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Oa||m===Ba)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new xr(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===Oa||m===Ba,y=m===Bi||m===Ss;if(g||y){let f=e.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new To(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return g&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new To(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,m){return m===Oa?d.mapping=Bi:m===Ba&&(d.mapping=Ss),d}function c(d){let m=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&m++;return m===g}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Vm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(g){let y=g.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function h(g){let y=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let M=y!==null?y.array.length:f.array.length/3-1,w=f.count>=65535?js:Qs,E=new w(Math.ceil(M/3)*6,1),T=E.array;if(y!==null){let _=y.array;p=y.version;for(let b=0,F=0;b<M;b+=3){let P=_[b+0],L=_[b+1],W=_[b+2];T[F++]=P,T[F++]=L,T[F++]=L,T[F++]=W,T[F++]=W,T[F++]=P}}else{p=f.version;for(let _=0,b=0;_<M;_+=3){let F=_+0,P=_+1,L=_+2;T[b++]=F,T[b++]=P,T[b++]=P,T[b++]=L,T[b++]=L,T[b++]=F}}E.version=p;let A=r.get(g);A&&t.remove(A),r.set(g,E)}function d(g){let y=r.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&h(g)}else h(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:d,dispose:m}}function Xm(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),e.update(d,n,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let y=0;for(let f=0;f<m;f++)y+=d[f];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let E=o.attributes.position.count*w,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let A=new Float32Array(E*T*4*h),_=new Js(A,E,T,h);_.type=Cn,_.needsUpdate=!0;let b=w*4;for(let P=0;P<h;P++){let L=f[P],W=p[P],U=M[P],I=E*T*4*P;for(let q=0;q<L.count;q++){let O=q*b;m===!0&&(s.fromBufferAttribute(L,q),A[I+O+0]=s.x,A[I+O+1]=s.y,A[I+O+2]=s.z,A[I+O+3]=0),g===!0&&(s.fromBufferAttribute(W,q),A[I+O+4]=s.x,A[I+O+5]=s.y,A[I+O+6]=s.z,A[I+O+7]=0),y===!0&&(s.fromBufferAttribute(U,q),A[I+O+8]=s.x,A[I+O+9]=s.y,A[I+O+10]=s.z,A[I+O+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new jt(E,T)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zm(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var $m={[vl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[bl]:"CUSTOM_TONE_MAPPING"};function Jm(i,t,e,n,s,r){let a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Fe;u.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let h=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Te(u,h),m=new Ua(-1,1,1,-1,0,1),g=null,y=null,f=!1,p,M=null,w=[],E=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),c!==null&&c.setSize(T,A);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(T,A)}},this.setEffects=function(T){w=T,E=w.length>0&&w[0].isRenderPass===!0;let A=a.width,_=a.height;w.length>0&&o===null&&(o=new dn(A,_,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new dn(A,_,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(F=>F.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ti(A,_),r===!0&&(l.format=ni,l.type=ki)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let F=0;F<w.length;F++){let P=w[F];P.setSize&&P.setSize(A,_),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(T,A){if(f||T.toneMapping===kn&&w.length===0)return!1;if(M=A,A!==null){let _=A.width,b=A.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return E===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=kn,!0},this.hasRenderPass=function(){return E},this.end=function(T,A){T.toneMapping=p,f=!0;let _=a,b=o;for(let F=0;F<w.length;F++){let P=w[F];P.enabled!==!1&&(P.render(T,b,_,A),P.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,h.defines={},ne.getTransfer(g)===pe&&(h.defines.SRGB_TRANSFER="");let F=$m[y];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(M),T.render(d,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ou=new Ge,lu=new ti(1,1),cu=new ir(1),hu=new Js,uu=new ma,du=new nr,kh=[],Gh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Be(e,n)}}function ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Be(e,n)}}function ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Be(e,n)}}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Co(i){return i.version===0&&(i.compareFunction=Ol,i.needsUpdate=!0),i}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Co(lu):r=ou,e.setTexture2D(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Co(cu):r=du,e.setTextureCube(t||r,s)}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function gg(i){switch(i){case 5126:return Km;case 35664:return Qm;case 35665:return jm;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function _g(i,t){i.uniform1fv(this.addr,t)}function xg(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function vg(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function yg(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function Mg(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sg(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eg(i,t){i.uniform1iv(this.addr,t)}function Ag(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function wg(i,t){i.uniform4iv(this.addr,t)}function Rg(i,t){i.uniform1uiv(this.addr,t)}function Cg(i,t){i.uniform2uiv(this.addr,t)}function Ig(i,t){i.uniform3uiv(this.addr,t)}function Pg(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Co(lu):a=ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dg(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uu,r[a])}function Ng(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Co(cu):a=du;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ug(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hu,r[a])}function Fg(i){switch(i){case 5126:return _g;case 35664:return xg;case 35665:return vg;case 35666:return yg;case 35674:return Mg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Tg;case 35669:case 35673:return wg;case 5125:return Rg;case 36294:return Cg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}var Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}},Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function Og(i,t,e){let n=i.name,s=n.length;for($l.lastIndex=0;;){let r=$l.exec(n),a=$l.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xh(e,l===void 0?new Kl(o,i,t):new Ql(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new jl(o),Xh(e,h)),e=h}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Og(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bg=37297,zg=0;function kg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yh=new Zt;function Gg(i){ne._getMatrix(Yh,ne.workingColorSpace,i);let t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case qs:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+kg(i.getShaderSource(t),o)}else return r}function Hg(i,t){let e=Gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vg={[vl]:"Linear",[yl]:"Reinhard",[Ml]:"Cineon",[Sl]:"ACESFilmic",[El]:"AgX",[Al]:"Neutral",[bl]:"Custom"};function Wg(i,t){let e=Vg[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new B;function Xg(){ne.getLuminanceCoefficients(Ao);let i=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function $h(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace($g,Jg)}function Jg(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tc(e)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(Kg,Qg)}function Qg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jg={[cr]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function t0(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e0={[Ss]:"ENVMAP_MODE_REFRACTION"};function n0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i0={[xl]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function s0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i0[i.combine]||"ENVMAP_BLENDING_NONE"}function r0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=t0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n0(e),h=s0(e),d=qg(e),m=Yg(r),g=s.createProgram(),y,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),f.length>0&&(f+=`
`)):(y=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),f=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?ee.tonemapping_pars_fragment:"",e.toneMapping!==kn?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=tc(a),a=$h(a,e),a=Jh(a,e),o=tc(o),o=$h(o,e),o=Jh(o,e),a=Kh(a),o=Kh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=p+y+a,w=p+f+o,E=qh(s,s.VERTEX_SHADER,M),T=qh(s,s.FRAGMENT_SHADER,w);s.attachShader(g,E),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",W=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(T)||"",I=L.trim(),q=W.trim(),O=U.trim(),D=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,T);else{let z=Zh(s,E,"vertex"),Z=Zh(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+z+`
`+Z)}else I!==""?Ht("WebGLProgram: Program Info Log:",I):(q===""||O==="")&&(K=!1);K&&(P.diagnostics={runnable:D,programLog:I,vertexShader:{log:q,prefix:y},fragmentShader:{log:O,prefix:f}})}s.deleteShader(E),s.deleteShader(T),_=new Es(s,g),b=Zg(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Bg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=T,this}var a0=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nc(t),e.set(t,n)),n}},nc=class{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}};function o0(i){return i===Mi||i===pr||i===mr}function l0(i,t,e,n,s,r){let a=new ms,o=new ec,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,F,P,L,W){let U=P.fog,I=L.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||q,O),K=d[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=Z!==void 0?Z.length:0,bt=0;I.morphAttributes.position!==void 0&&(bt=1),I.morphAttributes.normal!==void 0&&(bt=2),I.morphAttributes.color!==void 0&&(bt=3);let zt,$,_t,Tt;if(K){let vt=Hn[K];zt=vt.vertexShader,$=vt.fragmentShader}else{zt=_.vertexShader,$=_.fragmentShader;let vt=o.getVertexShaderStage(_),ue=o.getFragmentShaderStage(_);o.update(_,vt,ue),_t=vt.id,Tt=ue.id}let k=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,Xt=L.isBatchedMesh===!0,wt=!!_.map,qt=!!_.matcap,oe=!!D,St=oe&&D.isPMREMTexture===!0,fe=!!_.aoMap,ye=!!_.lightMap,Le=!!_.bumpMap&&_.wireframe===!1,Gt=!!_.normalMap,ge=!!_.displacementMap,Me=!!_.emissiveMap,me=!!_.metalnessMap,Ie=!!_.roughnessMap,Ue=_.anisotropy>0,N=_.clearcoat>0,qe=_.diffuseRoughness>0,le=_.dispersion>0,se=_.retroreflectivity>0,ft=_.iridescence>0,_e=_.sheen>0,Ft=_.transmission>0,kt=Ue&&!!_.anisotropyMap,S=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,G=N&&!!_.clearcoatRoughnessMap,st=qe&&!!_.diffuseRoughnessMap,nt=ft&&!!_.iridescenceMap,ht=ft&&!!_.iridescenceThicknessMap,ct=_e&&!!_.sheenColorMap,Q=_e&&!!_.sheenRoughnessMap,et=!!_.specularMap,ut=!!_.specularColorMap,R=!!_.specularIntensityMap,tt=Ft&&!!_.transmissionMap,Y=Ft&&!!_.thicknessMap,pt=!!_.gradientMap,ot=!!_.alphaMap,dt=_.alphaTest>0,Ct=!!_.alphaHash,Jt=!!_.extensions,rt=kn;_.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ot=St?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Kt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:zt,fragmentShader:$,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Xt,batchingColor:Xt&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:wt,matcap:qt,envMap:oe,envMapMode:oe&&D.mapping,envMapPMREM:St,envMapMaxLod:St?Ot.length-1:null,envMapSize:St?Ot[0].width:null,aoMap:fe,lightMap:ye,bumpMap:Le,normalMap:Gt,displacementMap:ge,emissiveMap:Me,normalMapObjectSpace:Gt&&_.normalMapType===yh,normalMapTangentSpace:Gt&&_.normalMapType===Nl,packedNormalMap:Gt&&_.normalMapType===Nl&&o0(_.normalMap.format),metalnessMap:me,roughnessMap:Ie,anisotropy:Ue,anisotropyMap:kt,clearcoat:N,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:qe,diffuseRoughnessMap:st,dispersion:le,retroreflection:se,iridescence:ft,iridescenceMap:nt,iridescenceThicknessMap:ht,sheen:_e,sheenColorMap:ct,sheenRoughnessMap:Q,specularMap:et,specularColorMap:ut,specularIntensityMap:R,transmission:Ft,transmissionMap:tt,thicknessMap:Y,gradientMap:pt,opaque:_.transparent===!1&&_.blending===Ms&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:dt,alphaHash:Ct,combine:_.combine,mapUv:wt&&m(_.map.channel),aoMapUv:fe&&m(_.aoMap.channel),lightMapUv:ye&&m(_.lightMap.channel),bumpMapUv:Le&&m(_.bumpMap.channel),normalMapUv:Gt&&m(_.normalMap.channel),displacementMapUv:ge&&m(_.displacementMap.channel),emissiveMapUv:Me&&m(_.emissiveMap.channel),metalnessMapUv:me&&m(_.metalnessMap.channel),roughnessMapUv:Ie&&m(_.roughnessMap.channel),anisotropyMapUv:kt&&m(_.anisotropyMap.channel),clearcoatMapUv:S&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(_.sheenRoughnessMap.channel),specularMapUv:et&&m(_.specularMap.channel),specularColorMapUv:ut&&m(_.specularColorMap.channel),specularIntensityMapUv:R&&m(_.specularIntensityMap.channel),transmissionMapUv:tt&&m(_.transmissionMap.channel),thicknessMapUv:Y&&m(_.thicknessMap.channel),alphaMapUv:ot&&m(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Gt||Ue),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(wt||ot),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:W.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:wt&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:Me&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)b.push(F),b.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(f(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=d[_.type],F;if(b){let P=Hn[b];F=Dh.clone(P.uniforms)}else F=_.uniforms;return F}function w(_,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new r0(i,b,_,s),l.push(F),u.set(b,F)),F}function E(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:l,dispose:A}}function c0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,g,y,f,p){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:p},i[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=g,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=f,M.group=p),t++,M}function c(d,m,g,y,f,p,M){M.reversedDepth===!0&&(f=-f);let w=o(d,m,g,y,f,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(d,m,g,y,f,p){let M=o(d,m,g,y,f,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function u(d,m){e.length>1&&e.sort(d||h0),n.length>1&&n.sort(m||jh),s.length>1&&s.sort(m||jh)}function h(){for(let d=t,m=i.length;d<m;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function u0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tu,i.set(n,[a])):s>=r.length?(a=new tu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function d0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function f0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p0=0;function m0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g0(i){let t=new d0,e=f0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new Se,a=new Se;function o(l){let u=0,h=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let m=0,g=0,y=0,f=0,p=0,M=0,w=0,E=0,T=0,A=0,_=0,b=0,F=0,P=0;l.sort(m0);for(let W=0,U=l.length;W<U;W++){let I=l[W],q=I.color,O=I.intensity,D=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Mi?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=q.r*O,h+=q.g*O,d+=q.b*O;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],O);P++}else if(I.isSunLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,it=e.get(I);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=it,n.sunShadowMap[g]=K;let bt=Z.getViewportCount();for(let zt=0;zt<bt;zt++)n.sunShadowMatrix[y+zt]=Z.getMatrix(zt),n.sunShadowCascade[y+zt]=Z._cascadeData[zt];y+=bt,g++}n.sun[m]=z,m++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,it=e.get(I);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=z,f++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(q).multiplyScalar(O),z.distance=D,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[M]=z;let Z=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[M]=Z.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,n.spotShadow[M]=it,n.spotShadowMap[M]=K,_++}M++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(q).multiplyScalar(O),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=z,w++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,it=e.get(I);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,it.shadowCameraNear=Z.camera.near,it.shadowCameraFar=Z.camera.far,n.pointShadow[p]=it,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=I.shadow.matrix,A++}n.point[p]=z,p++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(O),z.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[E]=z,E++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.sunLength!==m||L.directionalLength!==f||L.pointLength!==p||L.spotLength!==M||L.rectAreaLength!==w||L.hemiLength!==E||L.numSunShadows!==g||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=f,n.spot.length=M,n.rectArea.length=w,n.point.length=p,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,L.sunLength=m,L.directionalLength=f,L.pointLength=p,L.spotLength=M,L.rectAreaLength=w,L.hemiLength=E,L.numSunShadows=g,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=P,n.version=p0++)}function c(l,u){let h=0,d=0,m=0,g=0,y=0,f=0,p=u.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let E=l[M];if(E.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),h++}else if(E.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(E.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),m++}else if(E.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:o,setupView:c,state:n}}function eu(i){let t=new g0(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function c(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function _0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new eu(i),t.set(s,[o])):r>=a.length?(o=new eu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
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
}`,y0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],M0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],nu=new Se,gr=new B,Jl=new B;function S0(i,t,e){let n=new Di,s=new jt,r=new jt,a=new Ce,o=new ba,c=new Ea,l={},u=e.maxTextureSize,h={[vi]:Xe,[Xe]:vi,[an]:an},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:x0,fragmentShader:v0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Te(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let p=this.type;this.render=function(A,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Kc&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Fi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let U=p!==this.type;U&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=A.length;I<q;I++){let O=A[I],D=O.shadow;if(D===void 0){Ht("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let K=D.getFrameExtents();s.multiply(K),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,D.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||U===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ys){if(O.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new dn(s.x,s.y,{format:Mi,type:In,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new ti(s.x,s.y,Cn),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=Qn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=De,D.map.depthTexture.magFilter=De}else O.isPointLight?(D.map=new xr(s.x),D.map.depthTexture=new ir(s.x,Rn)):(D.map=new dn(s.x,s.y),D.map.depthTexture=new ti(s.x,s.y,Rn)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=Qn,this.type===cr?(D.map.depthTexture.compareFunction=z?Fl:Ul,D.map.depthTexture.minFilter=Ve,D.map.depthTexture.magFilter=Ve):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=De,D.map.depthTexture.magFilter=De);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,b);let it=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let bt=0;bt<Z;bt++){let zt=D.getCamera(bt);if(O.isPointLight){let $=D.camera,_t=D.matrix,Tt=O.distance||$.far;Tt!==$.far&&($.far=Tt,$.updateProjectionMatrix()),gr.setFromMatrixPosition(O.matrixWorld),$.position.copy(gr),Jl.copy($.position),Jl.add(y0[bt]),$.up.copy(M0[bt]),$.lookAt(Jl),$.updateMatrixWorld(),_t.makeTranslation(-gr.x,-gr.y,-gr.z),nu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D._frustum.setFromProjectionMatrix(nu,$.coordinateSystem,$.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(D.map),i.clear());let $=D.getViewport(bt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),W.viewport(a)}n=D.getFrustum(bt),E(_,b,zt,O,it,this.type)}D.isPointLightShadow!==!0&&this.type===ys&&M(D,b),D.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(F,P,L)};function M(A,_){let b=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new dn(s.x,s.y,{format:Mi,type:In}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,b,m,y,null)}function w(A,_,b,F){let P=null,L=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)P=L;else if(P=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let W=P.uuid,U=_.uuid,I=l[W];I===void 0&&(I={},l[W]=I);let q=I[U];q===void 0&&(q=P.clone(),I[U]=q,_.addEventListener("dispose",T)),P=q}if(P.visible=_.visible,P.wireframe=_.wireframe,F===ys?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:h[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let W=i.properties.get(P);W.light=b}return P}function E(A,_,b,F,P,L){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===ys)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=t.update(A),q=A.material;if(Array.isArray(q)){let O=I.groups;for(let D=0,K=O.length;D<K;D++){let z=O[D],Z=q[z.materialIndex];if(Z&&Z.visible){let it=w(A,Z,F,L);A.onBeforeShadow(i,A,_,b,I,it,z),i.renderBufferDirect(b,null,I,it,A,z),A.onAfterShadow(i,A,_,b,I,it,z)}}}else if(q.visible){let O=w(A,q,F,L);A.onBeforeShadow(i,A,_,b,I,O,null),i.renderBufferDirect(b,null,I,O,A,null),A.onAfterShadow(i,A,_,b,I,O,null)}}let U=A.children;for(let I=0,q=U.length;I<q;I++)E(U[I],_,b,F,P,L)}function T(A){A.target.removeEventListener("dispose",T);for(let b in l){let F=l[b],P=A.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function b0(i,t){function e(){let R=!1,tt=new Ce,Y=null,pt=new Ce(0,0,0,0);return{setMask:function(ot){Y!==ot&&!R&&(i.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){R=ot},setClear:function(ot,dt,Ct,Jt,rt){rt===!0&&(ot*=Jt,dt*=Jt,Ct*=Jt),tt.set(ot,dt,Ct,Jt),pt.equals(tt)===!1&&(i.clearColor(ot,dt,Ct,Jt),pt.copy(tt))},reset:function(){R=!1,Y=null,pt.set(-1,0,0,0)}}}function n(){let R=!1,tt=!1,Y=null,pt=null,ot=null;return{setReversed:function(dt){if(tt!==dt){let Ct=t.get("EXT_clip_control");dt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),tt=dt;let Jt=ot;ot=null,this.setClear(Jt)}},getReversed:function(){return tt},setTest:function(dt){dt?at(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!R&&(i.depthMask(dt),Y=dt)},setFunc:function(dt){if(tt&&(dt=Ih[dt]),pt!==dt){switch(dt){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=dt}},setLocked:function(dt){R=dt},setClear:function(dt){ot!==dt&&(ot=dt,tt&&(dt=1-dt),i.clearDepth(dt))},reset:function(){R=!1,Y=null,pt=null,ot=null,tt=!1}}}function s(){let R=!1,tt=null,Y=null,pt=null,ot=null,dt=null,Ct=null,Jt=null,rt=null;return{setTest:function(Ot){R||(Ot?at(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Ot){tt!==Ot&&!R&&(i.stencilMask(Ot),tt=Ot)},setFunc:function(Ot,Kt,vt){(Y!==Ot||pt!==Kt||ot!==vt)&&(i.stencilFunc(Ot,Kt,vt),Y=Ot,pt=Kt,ot=vt)},setOp:function(Ot,Kt,vt){(dt!==Ot||Ct!==Kt||Jt!==vt)&&(i.stencilOp(Ot,Kt,vt),dt=Ot,Ct=Kt,Jt=vt)},setLocked:function(Ot){R=Ot},setClear:function(Ot){rt!==Ot&&(i.clearStencil(Ot),rt=Ot)},reset:function(){R=!1,tt=null,Y=null,pt=null,ot=null,dt=null,Ct=null,Jt=null,rt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},m=new WeakMap,g=[],y=null,f=!1,p=null,M=null,w=null,E=null,T=null,A=null,_=null,b=new ie(0,0,0),F=0,P=!1,L=null,W=null,U=null,I=null,q=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=K>=2);let Z=null,it={},bt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),$=new Ce().fromArray(bt),_t=new Ce().fromArray(zt);function Tt(R,tt,Y,pt){let ot=new Uint8Array(4),dt=i.createTexture();i.bindTexture(R,dt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<Y;Ct++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(tt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return dt}let k={};k[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(hs),Le(!1),Gt(fl),at(i.CULL_FACE),fe(Fi);function at(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Ut(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Xt(R,tt){return d[R]!==tt?(i.bindFramebuffer(R,tt),d[R]=tt,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function wt(R,tt){let Y=g,pt=!1;if(R){Y=m.get(tt),Y===void 0&&(Y=[],m.set(tt,Y));let ot=R.textures;if(Y.length!==ot.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ct=ot.length;dt<Ct;dt++)Y[dt]=i.COLOR_ATTACHMENT0+dt;Y.length=ot.length,pt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,pt=!0);pt&&i.drawBuffers(Y)}function qt(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let oe={[Oi]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};oe[eh]=i.MIN,oe[nh]=i.MAX;let St={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(R,tt,Y,pt,ot,dt,Ct,Jt,rt,Ot){if(R===Fi){f===!0&&(Ut(i.BLEND),f=!1);return}if(f===!1&&(at(i.BLEND),f=!0),R!==Qc){if(R!==p||Ot!==P){if((M!==Oi||T!==Oi)&&(i.blendEquation(i.FUNC_ADD),M=Oi,T=Oi),Ot)switch(R){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",R);break}else switch(R){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",R);break}w=null,E=null,A=null,_=null,b.set(0,0,0),F=0,p=R,P=Ot}return}ot=ot||tt,dt=dt||Y,Ct=Ct||pt,(tt!==M||ot!==T)&&(i.blendEquationSeparate(oe[tt],oe[ot]),M=tt,T=ot),(Y!==w||pt!==E||dt!==A||Ct!==_)&&(i.blendFuncSeparate(St[Y],St[pt],St[dt],St[Ct]),w=Y,E=pt,A=dt,_=Ct),(Jt.equals(b)===!1||rt!==F)&&(i.blendColor(Jt.r,Jt.g,Jt.b,rt),b.copy(Jt),F=rt),p=R,P=!1}function ye(R,tt){R.side===an?Ut(i.CULL_FACE):at(i.CULL_FACE);let Y=R.side===Xe;tt&&(Y=!Y),Le(Y),R.blending===Ms&&R.transparent===!1?fe(Fi):fe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let pt=R.stencilWrite;o.setTest(pt),pt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Me(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(R){L!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),L=R)}function Gt(R){R!==$c?(at(i.CULL_FACE),R!==W&&(R===fl?i.cullFace(i.BACK):R===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),W=R}function ge(R){R!==U&&(D&&i.lineWidth(R),U=R)}function Me(R,tt,Y){R?(at(i.POLYGON_OFFSET_FILL),(I!==tt||q!==Y)&&(I=tt,q=Y,a.getReversed()&&(tt=-tt,Y=-Y),i.polygonOffset(tt,Y))):Ut(i.POLYGON_OFFSET_FILL)}function me(R){R?at(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Ie(R){R===void 0&&(R=i.TEXTURE0+O-1),Z!==R&&(i.activeTexture(R),Z=R)}function Ue(R,tt,Y){Y===void 0&&(Z===null?Y=i.TEXTURE0+O-1:Y=Z);let pt=it[Y];pt===void 0&&(pt={type:void 0,texture:void 0},it[Y]=pt),(pt.type!==R||pt.texture!==tt)&&(Z!==Y&&(i.activeTexture(Y),Z=Y),i.bindTexture(R,tt||k[R]),pt.type=R,pt.texture=tt)}function N(){let R=it[Z];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(R){Vt("WebGLState:",R)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(R){Vt("WebGLState:",R)}}function se(){try{i.texSubImage2D(...arguments)}catch(R){Vt("WebGLState:",R)}}function ft(){try{i.texSubImage3D(...arguments)}catch(R){Vt("WebGLState:",R)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Vt("WebGLState:",R)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Vt("WebGLState:",R)}}function kt(){try{i.texStorage2D(...arguments)}catch(R){Vt("WebGLState:",R)}}function S(){try{i.texStorage3D(...arguments)}catch(R){Vt("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){Vt("WebGLState:",R)}}function G(){try{i.texImage3D(...arguments)}catch(R){Vt("WebGLState:",R)}}function st(R){return h[R]!==void 0?h[R]:i.getParameter(R)}function nt(R,tt){h[R]!==tt&&(i.pixelStorei(R,tt),h[R]=tt)}function ht(R){$.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function ct(R){_t.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),_t.copy(R))}function Q(R,tt){let Y=l.get(tt);Y===void 0&&(Y=new WeakMap,l.set(tt,Y));let pt=Y.get(R);pt===void 0&&(pt=i.getUniformBlockIndex(tt,R.name),i.uniformBlockBinding(tt,pt,pt),Y.set(R,pt))}function et(R,tt,Y){let ot=l.get(tt).get(R);c[ot]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,Y),c[ot]=Y)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,it={},d={},c={},m=new WeakMap,g=[],y=null,f=!1,p=null,M=null,w=null,E=null,T=null,A=null,_=null,b=new ie(0,0,0),F=0,P=!1,L=null,W=null,U=null,I=null,q=null,$.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ut,bindFramebuffer:Xt,drawBuffers:wt,useProgram:qt,setBlending:fe,setMaterial:ye,setFlipSided:Le,setCullFace:Gt,setLineWidth:ge,setPolygonOffset:Me,setScissorTest:me,activeTexture:Ie,bindTexture:Ue,unbindTexture:N,compressedTexImage2D:qe,compressedTexImage3D:le,texImage2D:x,texImage3D:G,pixelStorei:nt,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:et,texStorage2D:kt,texStorage3D:S,texSubImage2D:se,texSubImage3D:ft,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ft,scissor:ht,viewport:ct,reset:ut}}function E0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,u=new WeakMap,h=new Set,d,m=new WeakMap,g=new Set,y=new FinalizationRegistry(S=>g.delete(S)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,x){return f?new OffscreenCanvas(S,x):Zs("canvas")}function M(S,x,G){let st=1,nt=kt(S);if((nt.width>G||nt.height>G)&&(st=G/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ht=Math.floor(st*nt.width),ct=Math.floor(st*nt.height);d===void 0&&(d=p(ht,ct));let Q=x?p(ht,ct):d;return Q.width=ht,Q.height=ct,Q.getContext("2d").drawImage(S,0,0,ht,ct),Ht("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ht+"x"+ct+")."),Q}else return"data"in S&&Ht("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),S;return S}function w(S){return S.generateMipmaps}function E(S){i.generateMipmap(S)}function T(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(S,x,G,st,nt,ht=!1){if(S!==null){if(i[S]!==void 0)return i[S];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ct;st&&(ct=t.get("EXT_texture_norm16"),ct||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&ct&&(Q=ct.R16_EXT),G===i.SHORT&&ct&&(Q=ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),x===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&ct&&(Q=ct.RG16_EXT),G===i.SHORT&&ct&&(Q=ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&ct&&(Q=ct.RGB16_EXT),G===i.SHORT&&ct&&(Q=ct.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let et=ht?qs:ne.getTransfer(nt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=et===pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ct&&(Q=ct.RGBA16_EXT),G===i.SHORT&&ct&&(Q=ct.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(S,x){let G;return S?x===null||x===Rn||x===ki?G=i.DEPTH24_STENCIL8:x===Cn?G=i.DEPTH32F_STENCIL8:x===bs&&(G=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Rn||x===ki?G=i.DEPTH_COMPONENT24:x===Cn?G=i.DEPTH_COMPONENT32F:x===bs&&(G=i.DEPTH_COMPONENT16),G}function b(S,x){return w(S)===!0||S.isFramebufferTexture&&S.minFilter!==De&&S.minFilter!==Ve?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function F(S){let x=new WeakRef(S);n.get(S).__ref=x,g.add(x),y.register(S,x,x)}function P(S){let x=n.get(S).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function L(S){U(S.target)}function W(S){I(S.target)}function U(S){S.removeEventListener("dispose",L),P(S),O(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&h.delete(S)}function I(S){S.removeEventListener("dispose",W),P(S),K(S)}function q(){for(let S of g){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):U(x))}g.clear(),h.clear()}function O(S){let x=n.get(S);if(x.__webglInit===void 0)return;let G=S.source,st=m.get(G);if(st){let nt=st[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&D(S),Object.keys(st).length===0&&m.delete(G)}n.remove(S)}function D(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let G=S.source,st=m.get(G);delete st[x.__cacheKey],a.memory.textures--}function K(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=S.depthTexture;if(G&&G.renderTarget===S&&U(G),S.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(x.__webglFramebuffer[nt]))for(let ht=0;ht<x.__webglFramebuffer[nt].length;ht++)i.deleteFramebuffer(x.__webglFramebuffer[nt][ht]);else i.deleteFramebuffer(x.__webglFramebuffer[nt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[nt])}else{if(Array.isArray(x.__webglFramebuffer))for(let nt=0;nt<x.__webglFramebuffer.length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[nt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let nt=0;nt<x.__webglColorRenderbuffer.length;nt++)x.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[nt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=S.textures;for(let nt=0,ht=st.length;nt<ht;nt++){let ct=n.get(st[nt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(st[nt])}n.remove(S)}let z=0;function Z(){z=0}function it(){return z}function bt(S){z=S}function zt(){let S=z;return S>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,S}function $(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function _t(S,x){let G=n.get(S);if(S.isVideoTexture&&_e(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&G.__version!==S.version){let st=S.image;if(st===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(G,S,x);return}}else S.isExternalTexture&&(G.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function Tt(S,x){let G=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){ye(G,S,x);return}else S.isExternalTexture&&(G.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function k(S,x){let G=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){ye(G,S,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function at(S,x){let G=n.get(S);if(S.version>0&&G.__version!==S.version){Le(G,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let Ut={[us]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},Xt={[De]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[zi]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},wt={[Sh]:i.NEVER,[Ol]:i.ALWAYS,[bh]:i.LESS,[Ul]:i.LEQUAL,[Eh]:i.EQUAL,[Fl]:i.GEQUAL,[Ah]:i.GREATER,[Th]:i.NOTEQUAL};function qt(S,x){if(x.type===Cn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ve||x.magFilter===za||x.magFilter===zi||x.magFilter===ei||x.minFilter===Ve||x.minFilter===za||x.minFilter===zi||x.minFilter===ei)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Ut[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ut[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ut[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Xt[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Xt[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===De||x.minFilter!==zi&&x.minFilter!==ei||x.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(S,x){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",L),F(x));let st=x.source,nt=m.get(st);nt===void 0&&(nt={},m.set(st,nt));let ht=$(x);if(ht!==S.__cacheKey){nt[ht]===void 0&&(nt[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[ht].usedTimes++;let ct=nt[S.__cacheKey];ct!==void 0&&(nt[S.__cacheKey].usedTimes--,ct.usedTimes===0&&D(x)),S.__cacheKey=ht,S.__webglTexture=nt[ht].texture}return G}function St(S,x,G){return Math.floor(Math.floor(S/G)/x)}function fe(S,x,G,st){let ht=S.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,st,x.data);else{ht.sort((R,tt)=>R.start-tt.start);let ct=0;for(let R=1;R<ht.length;R++){let tt=ht[ct],Y=ht[R],pt=tt.start+tt.count,ot=St(Y.start,x.width,4),dt=St(tt.start,x.width,4);Y.start<=pt+1&&ot===dt&&St(Y.start+Y.count-1,x.width,4)===ot?tt.count=Math.max(tt.count,Y.start+Y.count-tt.start):(++ct,ht[ct]=Y)}ht.length=ct+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,tt=ht.length;R<tt;R++){let Y=ht[R],pt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),dt=pt%x.width,Ct=Math.floor(pt/x.width),Jt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,dt,Ct,Jt,rt,G,st,x.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ye(S,x,G){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let nt=oe(S,x),ht=x.source;e.bindTexture(st,S.__webglTexture,i.TEXTURE0+G);let ct=n.get(ht);if(ht.version!==ct.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let rt=ne.getPrimaries(ne.workingColorSpace),Ot=x.colorSpace===ii?null:ne.getPrimaries(x.colorSpace),Kt=x.colorSpace===ii||rt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let et=M(x.image,!1,s.maxTextureSize);et=Ft(x,et);let ut=r.convert(x.format,x.colorSpace),R=r.convert(x.type),tt=A(x.internalFormat,ut,R,x.normalized,x.colorSpace,x.isVideoTexture);qt(st,x);let Y,pt=x.mipmaps,ot=x.isVideoTexture!==!0,dt=ct.__version===void 0||nt===!0,Ct=ht.dataReady,Jt=b(x,et);if(x.isDepthTexture)tt=_(x.format===ni,x.type),dt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,tt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,tt,et.width,et.height,0,ut,R,null));else if(x.isDataTexture)if(pt.length>0){ot&&dt&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,pt[0].width,pt[0].height);for(let rt=0,Ot=pt.length;rt<Ot;rt++)Y=pt[rt],ot?Ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,ut,R,Y.data):e.texImage2D(i.TEXTURE_2D,rt,tt,Y.width,Y.height,0,ut,R,Y.data);x.generateMipmaps=!1}else ot?(dt&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,et.width,et.height),Ct&&fe(x,et,ut,R)):e.texImage2D(i.TEXTURE_2D,0,tt,et.width,et.height,0,ut,R,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ot&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,tt,pt[0].width,pt[0].height,et.depth);for(let rt=0,Ot=pt.length;rt<Ot;rt++)if(Y=pt[rt],x.format!==Pn)if(ut!==null)if(ot){if(Ct)if(x.layerUpdates.size>0){let Kt=Zl(Y.width,Y.height,x.format,x.type);for(let vt of x.layerUpdates){let ue=Y.data.subarray(vt*Kt/Y.data.BYTES_PER_ELEMENT,(vt+1)*Kt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,vt,Y.width,Y.height,1,ut,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,et.depth,ut,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,tt,Y.width,Y.height,et.depth,0,Y.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,et.depth,ut,R,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,tt,Y.width,Y.height,et.depth,0,ut,R,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ot&&dt&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,pt[0].width,pt[0].height);for(let rt=0,Ot=pt.length;rt<Ot;rt++)Y=pt[rt],x.format!==Pn?ut!==null?ot?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,ut,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,tt,Y.width,Y.height,0,Y.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,ut,R,Y.data):e.texImage2D(i.TEXTURE_2D,rt,tt,Y.width,Y.height,0,ut,R,Y.data)}else if(x.isDataArrayTexture)if(ot){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,tt,et.width,et.height,et.depth),Ct)if(x.layerUpdates.size>0){let rt=Zl(et.width,et.height,x.format,x.type);for(let Ot of x.layerUpdates){let Kt=et.data.subarray(Ot*rt/et.data.BYTES_PER_ELEMENT,(Ot+1)*rt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,et.width,et.height,1,ut,R,Kt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ut,R,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,et.width,et.height,et.depth,0,ut,R,et.data);else if(x.isData3DTexture)ot?(dt&&e.texStorage3D(i.TEXTURE_3D,Jt,tt,et.width,et.height,et.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ut,R,et.data)):e.texImage3D(i.TEXTURE_3D,0,tt,et.width,et.height,et.depth,0,ut,R,et.data);else if(x.isFramebufferTexture){if(dt)if(ot)e.texStorage2D(i.TEXTURE_2D,Jt,tt,et.width,et.height);else{let rt=et.width,Ot=et.height;for(let Kt=0;Kt<Jt;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,tt,rt,Ot,0,ut,R,null),rt>>=1,Ot>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),et.parentNode!==rt){rt.appendChild(et),h.add(x),rt.onpaint=Ot=>{let Kt=Ot.changedElements;for(let vt of h)Kt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let Kt=i.RGBA,vt=i.RGBA,ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Kt,vt,ue,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ot&&dt){let rt=kt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,tt,rt.width,rt.height)}for(let rt=0,Ot=pt.length;rt<Ot;rt++)Y=pt[rt],ot?Ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ut,R,Y):e.texImage2D(i.TEXTURE_2D,rt,tt,ut,R,Y);x.generateMipmaps=!1}else if(ot){if(dt){let rt=kt(et);e.texStorage2D(i.TEXTURE_2D,Jt,tt,rt.width,rt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,R,et)}else e.texImage2D(i.TEXTURE_2D,0,tt,ut,R,et);w(x)&&x.mipmapsAutoUpdate===!0&&E(st),ct.__version=ht.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Le(S,x,G){if(x.image.length!==6)return;let st=oe(S,x),nt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+G);let ht=n.get(nt);if(nt.version!==ht.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let ct=ne.getPrimaries(ne.workingColorSpace),Q=x.colorSpace===ii?null:ne.getPrimaries(x.colorSpace),et=x.colorSpace===ii||ct===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ut=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!ut&&!R?tt[vt]=M(x.image[vt],!0,s.maxCubemapSize):tt[vt]=R?x.image[vt].image:x.image[vt],tt[vt]=Ft(x,tt[vt]);let Y=tt[0],pt=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),dt=A(x.internalFormat,pt,ot,x.normalized,x.colorSpace),Ct=x.isVideoTexture!==!0,Jt=ht.__version===void 0||st===!0,rt=nt.dataReady,Ot=b(x,Y);qt(i.TEXTURE_CUBE_MAP,x);let Kt;if(x.isDepthTexture){if(dt=_(x.format===ni,x.type),Jt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,Y.width,Y.height,0,pt,ot,null)}else if(ut){Ct&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,dt,Y.width,Y.height);for(let vt=0;vt<6;vt++){Kt=tt[vt].mipmaps;for(let ue=0;ue<Kt.length;ue++){let we=Kt[ue];x.format!==Pn?pt!==null?Ct?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,0,0,we.width,we.height,pt,we.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,dt,we.width,we.height,0,we.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,0,0,we.width,we.height,pt,ot,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,dt,we.width,we.height,0,pt,ot,we.data)}}}else{if(Kt=x.mipmaps,Ct&&Jt){Kt.length>0&&Ot++;let vt=kt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,dt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(R){Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,pt,ot,tt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,tt[vt].width,tt[vt].height,0,pt,ot,tt[vt].data);for(let ue=0;ue<Kt.length;ue++){let je=Kt[ue].image[vt].image;Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,0,0,je.width,je.height,pt,ot,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,dt,je.width,je.height,0,pt,ot,je.data)}}else{Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,ot,tt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,pt,ot,tt[vt]);for(let ue=0;ue<Kt.length;ue++){let we=Kt[ue];Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,0,0,pt,ot,we.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,dt,pt,ot,we.image[vt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ht.__version=nt.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Gt(S,x,G,st,nt,ht){let ct=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),et=A(G.internalFormat,ct,Q,G.normalized,G.colorSpace),ut=n.get(x),R=n.get(G);if(R.__renderTarget=x,!ut.__hasExternalTextures){let tt=Math.max(1,x.width>>ht),Y=Math.max(1,x.height>>ht);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ht,et,tt,Y,x.depth,0,ct,Q,null):e.texImage2D(nt,ht,et,tt,Y,0,ct,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,R.__webglTexture,0,se(x)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,R.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(S,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let st=x.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ht=_(x.stencilBuffer,nt),ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),ht,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,S)}else{let st=x.textures;for(let nt=0;nt<st.length;nt++){let ht=st[nt],ct=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),et=A(ht.internalFormat,ct,Q,ht.normalized,ht.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),et,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(S,x,G){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(x.depthTexture);nt.__renderTarget=x;let ht=st?x.depthTexture.image[0]:x.depthTexture.image;(!nt.__webglTexture||ht.width!==x.width||ht.height!==x.height)&&(ht.width=x.width,ht.height=x.height,x.depthTexture.needsUpdate=!0),st?at(x.depthTexture,0):_t(x.depthTexture,0);let ct=nt.__webglTexture,Q=se(x),et=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ut=x.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Qn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,et,ct,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ut,et,ct,0);else if(x.depthTexture.format===ni)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,et,ct,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ut,et,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(S){let x=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let st=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=st}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Me(x.__webglFramebuffer[st],S,st);else S.texture.mipmaps.length>0?Me(x.__webglFramebuffer[0],S,0):Me(x.__webglFramebuffer,S,0);else if(G){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),ge(x.__webglDepthbuffer[st],S,!1);else{let nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ht)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ge(x.__webglDepthbuffer,S,!1);else{let nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(S,x,G){let st=n.get(S);x!==void 0&&Gt(st.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&me(S)}function Ue(S){let x=S.texture,G=n.get(S),st=n.get(x);S.addEventListener("dispose",W),F(S);let nt=S.textures,ht=S.isWebGLCubeRenderTarget===!0,ct=nt.length>1;if(ct||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let et=0;et<x.mipmaps.length;et++)G.__webglFramebuffer[Q][et]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Q=0,et=nt.length;Q<et;Q++){let ut=n.get(nt[Q]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ft(S)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let et=nt[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ut=r.convert(et.format,et.colorSpace),R=r.convert(et.type),tt=A(et.internalFormat,ut,R,et.normalized,et.colorSpace,S.isXRRenderTarget===!0),Y=se(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,tt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(G.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),qt(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let et=0;et<x.mipmaps.length;et++)Gt(G.__webglFramebuffer[Q][et],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,et);else Gt(G.__webglFramebuffer[Q],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Q=0,et=nt.length;Q<et;Q++){let ut=nt[Q],R=n.get(ut),tt=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(tt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,R.__webglTexture),qt(tt,ut),Gt(G.__webglFramebuffer,S,ut,i.COLOR_ATTACHMENT0+Q,tt,0),w(ut)&&E(tt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Q=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),qt(Q,x),x.mipmaps.length>0)for(let et=0;et<x.mipmaps.length;et++)Gt(G.__webglFramebuffer[et],S,x,i.COLOR_ATTACHMENT0,Q,et);else Gt(G.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,Q,0);w(x)?E(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&me(S)}function N(S){let x=S.textures;for(let G=0,st=x.length;G<st;G++){let nt=x[G];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let ht=T(S),ct=n.get(nt).__webglTexture;e.bindTexture(ht,ct),E(ht),e.unbindTexture()}}}let qe=[];function le(S){if(S.samples>0){if(ft(S)===!1){let x=S.textures,G=S.width,st=S.height,nt=i.COLOR_BUFFER_BIT,ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(S),Q=x.length>1;if(Q)for(let ut=0;ut<x.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ut=0;ut<x.length;ut++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let R=n.get(x[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,nt,i.NEAREST),c===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+ut),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&qe.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ut=0;ut<x.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let R=n.get(x[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&c){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function se(S){return Math.min(s.maxSamples,S.samples)}function ft(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _e(S){let x=a.render.frame;u.get(S)!==x&&(u.set(S,x),S.update())}function Ft(S,x){let G=S.colorSpace,st=S.format,nt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||G!==Pi&&G!==ii&&(ne.getTransfer(G)===pe?(st!==Pn||nt!==pn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),x}function kt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=zt,this.resetTextureUnits=Z,this.getTextureUnits=it,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=Tt,this.setTexture3D=k,this.setTextureCube=at,this.rebindTextures=Ie,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=ft,this.dispose=q}function A0(i,t){function e(n,s=ii){let r,a=ne.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Ll)return i.RGB;if(n===Pn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===Qa||n===ja||n===to||n===pr||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Ka)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===to)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return r.COMPRESSED_RG11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===xo||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===Mo||n===mr||n===So)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:T0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,y=typeof XRWebGLBinding<"u",f=new ic,p={},M=e.getContextAttributes(),w=null,E=null,T=[],A=[],_=new jt,b=null,F=null,P=new nn;P.viewport=new Ce;let L=new nn;L.viewport=new Ce;let W=[P,L],U=new Fa,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _t=T[$];return _t===void 0&&(_t=new gs,T[$]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function($){let _t=T[$];return _t===void 0&&(_t=new gs,T[$]=_t),_t.getGripSpace()},this.getHand=function($){let _t=T[$];return _t===void 0&&(_t=new gs,T[$]=_t),_t.getHandSpace()};function O($){let _t=A.indexOf($.inputSource);if(_t===-1)return;let Tt=T[_t];Tt!==void 0&&(Tt.update($.inputSource,$.frame,l||a),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",K);for(let $=0;$<T.length;$++){let _t=A[$];_t!==null&&(A[$]=null,T[$].disconnect(_t))}I=null,q=null,f.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(w),m=null,d=null,h=null,s=null,E=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,k=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=M.stencil?ni:Qn,k=M.stencil?ki:Rn);let Ut={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new dn(d.textureWidth,d.textureHeight,{format:Pn,type:pn,depthTexture:new ti(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new dn(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K($){for(let _t=0;_t<$.removed.length;_t++){let Tt=$.removed[_t],k=A.indexOf(Tt);k>=0&&(A[k]=null,T[k].disconnect(Tt))}for(let _t=0;_t<$.added.length;_t++){let Tt=$.added[_t],k=A.indexOf(Tt);if(k===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=A.length){A.push(Tt),k=Ut;break}else if(A[Ut]===null){A[Ut]=Tt,k=Ut;break}if(k===-1)break}let at=T[k];at&&at.connect(Tt)}}function z($,_t){_t===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_t.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let _t=$.near,Tt=$.far;f.texture!==null&&(f.depthNear>0&&(_t=f.depthNear),f.depthFar>0&&(Tt=f.depthFar)),U.near=L.near=P.near=_t,U.far=L.far=P.far=Tt,(I!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,q=U.far),U.layers.mask=$.layers.mask|6,P.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let k=$.parent,at=U.cameras;z(U,k);for(let Ut=0;Ut<at.length;Ut++)z(at[Ut],k);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),Z($,U,k)};function Z($,_t,Tt){Tt===null?$.matrix.copy(_t.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(_t.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function($){return p[$]};let it=null;function bt($,_t){if(u=_t.getViewerPose(l||a),g=_t,u!==null){let Tt=u.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let k=!1;Tt.length!==U.cameras.length&&(U.cameras.length=0,k=!0);for(let wt=0;wt<Tt.length;wt++){let qt=Tt[wt],oe=null;if(m!==null)oe=m.getViewport(qt);else{let fe=h.getViewSubImage(d,qt);oe=fe.viewport,wt===0&&(t.setRenderTargetTextures(E,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(E))}let St=W[wt];St===void 0&&(St=new nn,St.layers.enable(wt),St.viewport=new Ce,W[wt]=St),St.matrix.fromArray(qt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(qt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(oe.x,oe.y,oe.width,oe.height),wt===0&&(U.matrix.copy(St.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),k===!0&&U.cameras.push(St)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let wt=h.getDepthInformation(Tt[0]);wt&&wt.isValid&&wt.texture&&f.init(wt,s.renderState)}if(at&&at.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let wt=0;wt<Tt.length;wt++){let qt=Tt[wt].camera;if(qt){let oe=p[qt];oe||(oe=new sr,p[qt]=oe);let St=h.getCameraImage(qt);oe.sourceTexture=St}}}}for(let Tt=0;Tt<T.length;Tt++){let k=A[Tt],at=T[Tt];k!==null&&at!==void 0&&at.update(k,_t,l||a)}it&&it($,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}let zt=new iu;zt.setAnimationLoop(bt),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},R0=new Se,fu=new Zt;fu.set(-1,0,0,0,1,0,0,0,1);function C0(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Xl(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,M,w,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,E)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,M,w):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Xe&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Xe&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,E=M.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(fu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,M,w){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=w*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,M){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let M=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I0(i,t,e,n){let s={},r={};function a(M,w){let E=w.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,w){let E=s[M.id];E===void 0&&(g(M),E=c(M),s[M.id]=E,M.addEventListener("dispose",f));let T=w.program;n.updateUBOMapping(M,T);let A=t.render.frame;r[M.id]!==A&&(l(M),r[M.id]=A)}function c(M){let w=i.createBuffer(),E=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],E=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,_=E.length;A<_;A++){let b=E[A];if(Array.isArray(b))for(let F=0,P=b.length;F<P;F++)u(b[F],A,F,T);else u(b,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,w,E,T){if(d(M,w,E,T)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let F=0;F<_.length;F++){let P=_[F],L=y(P,!0);h(P,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function h(M,w,E){typeof M=="number"||typeof M=="boolean"?w[E]=M:M.isMatrix3?(w[E]=M.elements[0],w[E+1]=M.elements[1],w[E+2]=M.elements[2],w[E+3]=0,w[E+4]=M.elements[3],w[E+5]=M.elements[4],w[E+6]=M.elements[5],w[E+7]=0,w[E+8]=M.elements[6],w[E+9]=M.elements[7],w[E+10]=M.elements[8],w[E+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-E),E):M.toArray(w,E)}function d(M,w,E,T){let A=M.value,_=w+"_"+E;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let b=T[_],F=!1;for(let P=0;P<A.length;P++)m(A[P],b,P)===!0&&(F=!0);return F}return m(A,T,_)}function m(M,w,E){if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:ArrayBuffer.isView(M)?w[E]=M.slice():w[E]=M.clone(),!0;{let T=w[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let w=M.uniforms,E=0,T=16;for(let _=0,b=w.length;_<b;_++){let F=Array.isArray(w[_])?w[_]:[w[_]];for(let P=0,L=F.length;P<L;P++){let W=F[P],U=Array.isArray(W.value)?W.value:[W.value],I=Array.isArray(w[_])||Array.isArray(W.value),q=E;for(let D=0,K=U.length;D<K;D++){let z=U[D],Z=y(z,I),it=E%T,bt=it%Z.boundary,zt=it+bt;E+=bt,zt!==0&&T-zt<Z.storage&&(E+=T-zt),D===0&&(q=E),E+=Z.storage}let O=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new O((E-q)/Float32Array.BYTES_PER_ELEMENT),W.__offset=q}}let A=E%T;return A>0&&(E+=T-A),M.__size=E,M.__cache={},this}function y(M,w){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(M){let w=M.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var P0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function L0(){return Gn===null&&(Gn=new _a(P0,16,16,Mi,In),Gn.name="DFG_LUT",Gn.minFilter=Ve,Gn.magFilter=Ve,Gn.wrapS=Un,Gn.wrapT=Un,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var wo=class{constructor(t={}){let{canvas:e=wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,f=new Set([Xa,Wa,Va]),p=new Set([pn,Rn,bs,ki,Ga,Ha]),M=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],b=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,W=null,U=null,I=null,q=null;this._outputColorSpace=hn;let O=0,D=0,K=null,z=-1,Z=null,it=new Ce,bt=new Ce,zt=null,$=new ie(0),_t=0,Tt=e.width,k=e.height,at=1,Ut=null,Xt=null,wt=new Ce(0,0,Tt,k),qt=new Ce(0,0,Tt,k),oe=!1,St=new Di,fe=new xa,ye=!1,Le=!1,Gt=new Se,ge=new B,Me=new Ce,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ue(){return K===null?at:1}let N=n;function qe(v,C){return e.getContext(v,C)}let le,se,ft,_e,Ft,kt,S,x,G,st,nt,ht,ct,Q,et,ut,R,tt,Y,pt,ot,dt,Ct;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){let C="webgl2";if(N=qe(C,v),N===null)throw qe(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(v){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+v.message),v}function Jt(){le=new Vm(N),le.init(),ot=new A0(N,le),se=new Lm(N,le,t,ot),ft=new b0(N,le),se.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),U=N.createFramebuffer(),I=N.createFramebuffer(),q=N.createFramebuffer(),_e=new qm(N),Ft=new c0,kt=new E0(N,le,ft,Ft,se,ot,_e),S=new Hm(P),x=new Yd(N),dt=new Im(N,x),G=new Wm(N,x,_e,dt),st=new Zm(N,G,x,dt,_e),tt=new Ym(N,se,kt),et=new Dm(Ft),nt=new l0(P,S,le,se,dt,et),ht=new C0(P,Ft),ct=new u0,Q=new _0(le),R=new Cm(P,S,ft,st,g,c),ut=new S0(P,st,se),Ct=new I0(N,_e,se,ft),Y=new Pm(N,le,_e),pt=new Xm(N,le,_e),_e.programs=nt.programs,P.capabilities=se,P.extensions=le,P.properties=Ft,P.renderLists=ct,P.shadowMap=ut,P.state=ft,P.info=_e}y!==pn&&(F=new Jm(y,e.width,e.height,o,s,r));let rt=new sc(P,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=le.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=le.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(v){v!==void 0&&(at=v,this.setSize(Tt,k,!1))},this.getSize=function(v){return v.set(Tt,k)},this.setSize=function(v,C,X=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=v,k=C,e.width=Math.floor(v*at),e.height=Math.floor(C*at),X===!0&&(e.style.width=v+"px",e.style.height=C+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(Tt*at,k*at).floor()},this.setDrawingBufferSize=function(v,C,X){Tt=v,k=C,at=X,e.width=Math.floor(v*X),e.height=Math.floor(C*X),this.setViewport(0,0,v,C)},this.setEffects=function(v){if(y===pn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let C=0;C<v.length;C++)if(v[C].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(it)},this.getViewport=function(v){return v.copy(wt)},this.setViewport=function(v,C,X,H){v.isVector4?wt.set(v.x,v.y,v.z,v.w):wt.set(v,C,X,H),ft.viewport(it.copy(wt).multiplyScalar(Ue()).round())},this.getScissor=function(v){return v.copy(qt)},this.setScissor=function(v,C,X,H){v.isVector4?qt.set(v.x,v.y,v.z,v.w):qt.set(v,C,X,H),ft.scissor(bt.copy(qt).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(v){ft.setScissorTest(oe=v)},this.setOpaqueSort=function(v){Ut=v},this.setTransparentSort=function(v){Xt=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,X=!0){let H=0;if(v){let V=!1;if(K!==null){let lt=K.texture.format;V=f.has(lt)}if(V){let lt=K.texture.type,Et=p.has(lt),mt=R.getClearColor(),yt=R.getClearAlpha(),Lt=mt.r,Wt=mt.g,Qt=mt.b;Et?(M[0]=Lt,M[1]=Wt,M[2]=Qt,M[3]=yt,N.clearBufferuiv(N.COLOR,0,M)):(w[0]=Lt,w[1]=Wt,w[2]=Qt,w[3]=yt,N.clearBufferiv(N.COLOR,0,w))}else H|=N.COLOR_BUFFER_BIT}C&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R.dispose(),ct.dispose(),Q.dispose(),kt.dispose(),Ft.dispose(),S.dispose(),st.dispose(),G.dispose(),dt.dispose(),Ct.dispose(),nt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ls),rt.removeEventListener("sessionend",Ds),Wn.stop()};function Ot(v){v.preventDefault(),$s("WebGLRenderer: Context Lost."),L=!0}function Kt(){$s("WebGLRenderer: Context Restored."),L=!1;let v=_e.autoReset,C=ut.enabled,X=ut.autoUpdate,H=ut.needsUpdate,V=ut.type;Jt(),_e.autoReset=v,ut.enabled=C,ut.autoUpdate=X,ut.needsUpdate=H,ut.type=V}function vt(v){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ue(v){let C=v.target;C.removeEventListener("dispose",ue),we(C)}function we(v){je(v),Ft.remove(v)}function je(v){let C=Ft.get(v).programs;C!==void 0&&(C.forEach(function(X){nt.releaseProgram(X)}),v.isShaderMaterial&&nt.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,X,H,V,lt){C===null&&(C=me);let Et=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=Dt(v,C,X,H,V);ft.setMaterial(H,Et);let yt=X.index,Lt=1;if(H.wireframe===!0){if(yt=G.getWireframeAttribute(X),yt===void 0)return;Lt=2}let Wt=X.drawRange,Qt=X.attributes.position,At=Wt.start*Lt,te=(Wt.start+Wt.count)*Lt;lt!==null&&(At=Math.max(At,lt.start*Lt),te=Math.min(te,(lt.start+lt.count)*Lt)),yt!==null?(At=Math.max(At,0),te=Math.min(te,yt.count)):Qt!=null&&(At=Math.max(At,0),te=Math.min(te,Qt.count));let Pe=te-At;if(Pe<0||Pe===1/0)return;dt.setup(V,H,mt,X,yt);let xe,ve=Y;if(yt!==null&&(xe=x.get(yt),ve=pt,ve.setIndex(xe)),V.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*Ue()),ve.setMode(N.LINES)):ve.setMode(N.TRIANGLES);else if(V.isLine){let Ze=H.linewidth;Ze===void 0&&(Ze=1),ft.setLineWidth(Ze*Ue()),V.isLineSegments?ve.setMode(N.LINES):V.isLineLoop?ve.setMode(N.LINE_LOOP):ve.setMode(N.LINE_STRIP)}else V.isPoints?ve.setMode(N.POINTS):V.isSprite&&ve.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ze=V._multiDrawStarts,Pt=V._multiDrawCounts,tn=V._multiDrawCount,de=yt?x.get(yt).bytesPerElement:1,Ai=Ft.get(H).currentProgram.getUniforms();for(let $e=0;$e<tn;$e++)Ai.setValue(N,"_gl_DrawID",$e),ve.render(Ze[$e]/de,Pt[$e])}else if(V.isInstancedMesh)ve.renderInstances(At,Pe,V.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pt=Math.min(X.instanceCount,Ze);ve.renderInstances(At,Pe,Pt)}else ve.render(At,Pe)};function Wi(v,C,X,H){W!==null&&v.isNodeMaterial&&W.setObject(H,v),ye===!0&&et.setState(v,X,!1),v.transparent===!0&&v.side===an&&v.forceSinglePass===!1?(v.side=Xe,v.needsUpdate=!0,Nt(v,C,H),v.side=vi,v.needsUpdate=!0,Nt(v,C,H),v.side=an):Nt(v,C,H)}this.compile=function(v,C,X=null){X===null&&(X=v),W!==null&&W.renderStart(v,C,X),A=Q.get(X),A.init(C),b.push(A),X.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),v!==X&&v.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),W!==null&&W.updateLights(A.state.lightsArray),Le=this.localClippingEnabled,ye=et.init(this.clippingPlanes,Le),ye===!0&&et.setGlobalState(this.clippingPlanes,C),W!==null&&ut.render(A.state.shadowsArray,X,C);let H=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let lt=V.material;if(lt)if(Array.isArray(lt))for(let Et=0;Et<lt.length;Et++){let mt=lt[Et];Wi(mt,X,C,V),H.add(mt)}else Wi(lt,X,C,V),H.add(lt)}),A=b.pop(),W!==null&&W.renderEnd(),H},this.compileAsync=function(v,C,X=null){let H=this.compile(v,C,X);return new Promise(V=>{function lt(){if(H.forEach(function(Et){let yt=Ft.get(Et).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Et)}),H.size===0){V(v);return}setTimeout(lt,10)}le.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Ei=null;function Ye(v){Ei&&Ei(v)}function Ls(){Wn.stop()}function Ds(){Wn.start()}let Wn=new iu;Wn.setAnimationLoop(Ye),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(v){Ei=v,rt.setAnimationLoop(v),v===null?Wn.stop():Wn.start()},rt.addEventListener("sessionstart",Ls),rt.addEventListener("sessionend",Ds),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;W!==null&&W.renderStart(v,C);let X=rt.enabled===!0&&rt.isPresenting===!0,H=F!==null&&(K===null||X)&&F.begin(P,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(C),C=rt.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,C,K),A=Q.get(v,b.length),A.init(C),A.state.textureUnits=kt.getTextureUnits(),b.push(A),Gt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?fe.setFromArrayCamera(C):St.setFromProjectionMatrix(Gt,_n,C.reversedDepth),Le=this.localClippingEnabled,ye=et.init(this.clippingPlanes,Le),T=ct.get(v,_.length),T.init(),_.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Et=P.xr.getDepthSensingMesh();Et!==null&&Ns(Et,C,-1/0,P.sortObjects)}Ns(v,C,0,P.sortObjects),T.finish(),W!==null&&W.updateLights(A.state.lightsArray),P.sortObjects===!0&&T.sort(Ut,Xt),Ie=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ie&&R.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),ye===!0&&et.beginShadows();let V=A.state.shadowsArray;if(ut.render(V,v,C),ye===!0&&et.endShadows(),(H&&F.hasRenderPass())===!1){let Et=T.opaque,mt=T.transmissive;if(A.setupLights(),C.isArrayCamera){let yt=C.cameras;if(mt.length>0)for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++){let Qt=yt[Lt];j(Et,mt,v,Qt)}Ie&&R.render(v);for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++){let Qt=yt[Lt];J(T,v,Qt,Qt.viewport)}}else mt.length>0&&j(Et,mt,v,C),Ie&&R.render(v),J(T,v,C)}K!==null&&D===0&&(kt.updateMultisampleRenderTarget(K),kt.updateRenderTargetMipmap(K)),H&&F.end(P),v.isScene===!0&&v.onAfterRender(P,v,C),dt.resetDefaultState(),z=-1,Z=null,b.pop(),b.length>0?(A=b[b.length-1],kt.setTextureUnits(A.state.textureUnits),ye===!0&&et.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,W!==null&&W.renderEnd()};function Ns(v,C,X,H){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let Et=C.isArrayCamera?fe:St;if(!v.frustumCulled||v.intersectsFrustum(Et)){H&&Me.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Gt);let mt=st.update(v),yt=v.material;yt.visible&&T.push(v,mt,yt,X,Me.z,null,C)}}else if(v.isMesh||v.isLine||v.isPoints){let Et=C.isArrayCamera?fe:St;if(!v.frustumCulled||v.intersectsFrustum(Et)){let mt=st.update(v),yt=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Me.copy(v.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Me.copy(mt.boundingSphere.center)),Me.applyMatrix4(v.matrixWorld).applyMatrix4(Gt)),Array.isArray(yt)){let Lt=mt.groups;for(let Wt=0,Qt=Lt.length;Wt<Qt;Wt++){let At=Lt[Wt],te=yt[At.materialIndex];te&&te.visible&&T.push(v,mt,te,X,Me.z,At,C)}}else yt.visible&&T.push(v,mt,yt,X,Me.z,null,C)}}}let lt=v.children;for(let Et=0,mt=lt.length;Et<mt;Et++)Ns(lt[Et],C,X,H)}function J(v,C,X,H){let{opaque:V,transmissive:lt,transparent:Et}=v;A.setupLightsView(X),ye===!0&&et.setGlobalState(P.clippingPlanes,X),H&&ft.viewport(it.copy(H)),V.length>0&&xt(V,C,X),lt.length>0&&xt(lt,C,X),Et.length>0&&xt(Et,C,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function j(v,C,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let At=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new dn(1,1,{generateMipmaps:!0,type:At?In:pn,minFilter:ei,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let lt=A.state.transmissionRenderTarget[H.id],Et=H.viewport||it;lt.setSize(Et.z*P.transmissionResolutionScale,Et.w*P.transmissionResolutionScale);let mt=P.getRenderTarget(),yt=P.getActiveCubeFace(),Lt=P.getActiveMipmapLevel();P.setRenderTarget(lt),P.getClearColor($),_t=P.getClearAlpha(),_t<1&&P.setClearColor(16777215,.5),P.clear(),Ie&&R.render(X);let Wt=P.toneMapping;P.toneMapping=kn;let Qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),ye===!0&&et.setGlobalState(P.clippingPlanes,H),xt(v,X,H),kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt),le.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let te=0,Pe=C.length;te<Pe;te++){let xe=C[te],{object:ve,geometry:Ze,material:Pt,group:tn}=xe;if(Pt.side===an&&ve.layers.test(H.layers)){let de=Pt.side;Pt.side=Xe,Pt.needsUpdate=!0,Bt(ve,X,H,Ze,Pt,tn),Pt.side=de,Pt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt))}P.setRenderTarget(mt,yt,Lt),P.setClearColor($,_t),Qt!==void 0&&(H.viewport=Qt),P.toneMapping=Wt}function xt(v,C,X){let H=C.isScene===!0?C.overrideMaterial:null;for(let V=0,lt=v.length;V<lt;V++){let Et=v[V],{object:mt,geometry:yt,group:Lt}=Et,Wt=Et.material;Wt.allowOverride===!0&&H!==null&&(Wt=H),mt.layers.test(X.layers)&&Bt(mt,C,X,yt,Wt,Lt)}}function Bt(v,C,X,H,V,lt){W!==null&&V.isNodeMaterial&&W.setObject(v,V),v.onBeforeRender(P,C,X,H,V,lt),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(P,C,X,H,v,lt),V.transparent===!0&&V.side===an&&V.forceSinglePass===!1?(V.side=Xe,V.needsUpdate=!0,P.renderBufferDirect(X,C,H,V,v,lt),V.side=vi,V.needsUpdate=!0,P.renderBufferDirect(X,C,H,V,v,lt),V.side=an):P.renderBufferDirect(X,C,H,V,v,lt),v.onAfterRender(P,C,X,H,V,lt)}function Rt(v){let C=0;for(let X of v)X.texture!==null&&C++;return C}function Nt(v,C,X){C.isScene!==!0&&(C=me);let H=Ft.get(v),V=A.state.lights,lt=A.state.shadowsArray,Et=V.state.version,mt=nt.getParameters(v,V.state,lt,C,X,A.state.lightProbeGridArray),yt=nt.getProgramCacheKey(mt),Lt=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H.fog=C.fog;let Wt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=S.get(v.envMap||H.environment,Wt),H.envMapRotation=H.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,Lt===void 0&&(v.addEventListener("dispose",ue),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let Qt=Lt.get(yt);if(Qt!==void 0){if(H.currentProgram===Qt&&H.lightsStateVersion===Et)return ce(v,mt),Qt}else mt.uniforms=nt.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,X,mt),v.onBeforeCompile(mt,P),Qt=nt.acquireProgram(mt,yt),Lt.set(yt,Qt),H.uniforms=mt.uniforms;let At=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=et.uniform),ce(v,mt),H.needsLights=re(v),H.lightsStateVersion=Et,H.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Rt(A.state.lightProbeGridArray),H.currentProgram=Qt,H.uniformsList=null,Qt}function It(v,C,X,H,V){let lt=Ft.get(v),Et=lt.currentProgram.id+","+H+","+V,mt=lt.programVariants.get(Et);return mt===void 0?(mt=Nt(v,C,X),lt.programVariants.set(Et,mt)):(lt.currentProgram=mt,lt.uniformsList=null,lt.outputColorSpace=H,lt.toneMapping=V),mt}function Yt(v){if(v.uniformsList===null){let C=v.currentProgram.getUniforms();v.uniformsList=Es.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function ce(v,C){let X=Ft.get(v);X.outputColorSpace=C.outputColorSpace,X.batching=C.batching,X.batchingColor=C.batchingColor,X.instancing=C.instancing,X.instancingColor=C.instancingColor,X.instancingMorph=C.instancingMorph,X.skinning=C.skinning,X.morphTargets=C.morphTargets,X.morphNormals=C.morphNormals,X.morphColors=C.morphColors,X.morphTargetsCount=C.morphTargetsCount,X.numClippingPlanes=C.numClippingPlanes,X.numIntersection=C.numClipIntersection,X.vertexAlphas=C.vertexAlphas,X.vertexTangents=C.vertexTangents,X.toneMapping=C.toneMapping}function Dt(v,C,X,H,V){C.isScene!==!0&&(C=me),kt.resetTextureUnits();let lt=C.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?C.environment:null,mt=K===null?P.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ne.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=S.get(H.envMap||Et,yt),Wt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,xe=kn;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=P.toneMapping);let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ze=ve!==void 0?ve.length:0,Pt=Ft.get(H),tn=A.state.lights;if(ye===!0&&(Le===!0||v!==Z)){let Re=v===Z&&H.id===z;et.setState(H,v,Re)}let de=!1,Ai=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==tn.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Lt||H.fog===!0&&Pt.fog!==lt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==et.numPlanes||Pt.numIntersection!==et.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==Qt||Pt.morphTargets!==At||Pt.morphNormals!==te||Pt.morphColors!==Pe||Pt.morphTargetsCount!==Ze||Pt.numLightProbeGrids!==Rt(A.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==mt||Pt.toneMapping!==xe)&&(Ai=!0):(de=!0,Pt.__version=H.version);let $e=Pt.currentProgram;(de===!0||Ai===!0)&&($e=Ai===!0?It(H,C,V,mt,xe):Nt(H,C,V),W&&H.isNodeMaterial&&W.onUpdateProgram(H,$e,Pt));let Ar=!1,ai=!1,Ti=!1,he=$e.getUniforms(),He=Pt.uniforms;if(ft.useProgram($e.program)&&(Ar=!0,ai=!0,Ti=!0),H.id!==z&&(z=H.id,ai=!0),Ar||Z!==v){ft.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),he.setValue(N,"projectionMatrix",v.projectionMatrix),he.setValue(N,"viewMatrix",v.matrixWorldInverse);let ze=he.map.cameraPosition;ze!==void 0&&ze.setValue(N,ge.setFromMatrixPosition(v.matrixWorld)),se.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),Z!==v&&(Z=v,ai=!0,Ti=!0)}if(Pt.needsLights&&(tn.state.sunShadowMap.length>0&&he.setValue(N,"sunShadowMap",tn.state.sunShadowMap,kt),tn.state.directionalShadowMap.length>0&&he.setValue(N,"directionalShadowMap",tn.state.directionalShadowMap,kt),tn.state.spotShadowMap.length>0&&he.setValue(N,"spotShadowMap",tn.state.spotShadowMap,kt),tn.state.pointShadowMap.length>0&&he.setValue(N,"pointShadowMap",tn.state.pointShadowMap,kt)),V.isSkinnedMesh){he.setOptional(N,V,"bindMatrix"),he.setOptional(N,V,"bindMatrixInverse");let Re=V.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(N,"boneTexture",Re.boneTexture,kt))}V.isBatchedMesh&&(he.setOptional(N,V,"batchingTexture"),he.setValue(N,"batchingTexture",V._matricesTexture,kt),he.setOptional(N,V,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",V._indirectTexture,kt),he.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",V._colorsTexture,kt));let Sn=X.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&tt.update(V,X,$e),(ai||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,he.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&C.environment!==null&&(He.envMapIntensity.value=C.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=L0()),ai){if(he.setValue(N,"toneMappingExposure",P.toneMappingExposure),Pt.needsLights&&gt(He,Ti),lt&&H.fog===!0&&ht.refreshFogUniforms(He,lt),ht.refreshMaterialUniforms(He,H,at,k,A.state.transmissionRenderTarget[v.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Re=E,ze=0;for(let Xn of A.state.lightProbeGridArray)Xn.texture!==null&&(Re.textures[ze]=Xn.texture,Re.min[ze]=Xn.boundingBox.min,Re.max[ze]=Xn.boundingBox.max,Re.resolution[ze]=Xn.resolution,ze++);for(let Xn in Re)Re[Xn].length=ze;He.probesSH.value=Re.textures,He.probesMin.value=Re.min,He.probesMax.value=Re.max,He.probesResolution.value=Re.resolution}Es.upload(N,Yt(Pt),He,kt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Es.upload(N,Yt(Pt),He,kt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(N,"center",V.center),he.setValue(N,"modelViewMatrix",V.modelViewMatrix),he.setValue(N,"normalMatrix",V.normalMatrix),he.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Re=H.uniformsGroups;for(let ze=0,Xn=Re.length;ze<Xn;ze++){let mc=Re[ze];Ct.update(mc,$e),Ct.bind(mc,$e)}}return $e}function gt(v,C){v.ambientLightColor.needsUpdate=C,v.lightProbe.needsUpdate=C,v.sunLights.needsUpdate=C,v.sunLightShadows.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function re(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,C,X){let H=Ft.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(v.texture).__webglTexture=C,Ft.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){let X=Ft.get(v);X.__webglFramebuffer=C,X.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(v,C=0,X=0){K=v,O=C,D=X;let H=null,V=!1,lt=!1;if(v){let mt=Ft.get(v);if(mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,mt.__webglFramebuffer),it.copy(v.viewport),bt.copy(v.scissor),zt=v.scissorTest,ft.viewport(it),ft.scissor(bt),ft.setScissorTest(zt),z=-1;return}else if(mt.__webglFramebuffer===void 0)kt.setupRenderTarget(v);else if(mt.__hasExternalTextures)kt.rebindTextures(v,Ft.get(v.texture).__webglTexture,Ft.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Wt=v.depthTexture;if(mt.__boundDepthTexture!==Wt){if(Wt!==null&&Ft.has(Wt)&&(v.width!==Wt.image.width||v.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(v)}}let yt=v.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(lt=!0);let Lt=Ft.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Lt[C])?H=Lt[C][X]:H=Lt[C],V=!0):v.samples>0&&kt.useMultisampledRTT(v)===!1?H=Ft.get(v).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[X]:H=Lt,it.copy(v.viewport),bt.copy(v.scissor),zt=v.scissorTest}else it.copy(wt).multiplyScalar(at).floor(),bt.copy(qt).multiplyScalar(at).floor(),zt=oe;if(X!==0&&(H=U),ft.bindFramebuffer(N.FRAMEBUFFER,H)&&ft.drawBuffers(v,H),ft.viewport(it),ft.scissor(bt),ft.setScissorTest(zt),V){let mt=Ft.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+C,mt.__webglTexture,X)}else if(lt){let mt=C;for(let yt=0;yt<v.textures.length;yt++){let Lt=Ft.get(v.textures[yt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+yt,Lt.__webglTexture,X,mt)}}else if(v!==null&&X!==0){let mt=Ft.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,X)}z=-1};function Ee(v){let C=Ft.get(v);return(C.__readFormat!==v.format||C.__readType!==v.type)&&(C.__readFormat=v.format,C.__readType=v.type,C.__formatReadable=se.textureFormatReadable(v.format),C.__typeReadable=se.textureTypeReadable(v.type)),C}this.readRenderTargetPixels=function(v,C,X,H,V,lt,Et,mt=0){if(!(v&&v.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt){ft.bindFramebuffer(N.FRAMEBUFFER,yt);try{let Lt=v.textures[mt],Wt=Lt.format,Qt=Lt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let At=Ee(Lt);if(At.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-H&&X>=0&&X<=v.height-V&&N.readPixels(C,X,H,V,ot.convert(Wt),ot.convert(Qt),lt)}finally{let Lt=K!==null?Ft.get(K).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(v,C,X,H,V,lt,Et,mt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt)if(C>=0&&C<=v.width-H&&X>=0&&X<=v.height-V){ft.bindFramebuffer(N.FRAMEBUFFER,yt);let Lt=v.textures[mt],Wt=Lt.format,Qt=Lt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let At=Ee(Lt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,te),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),N.readPixels(C,X,H,V,ot.convert(Wt),ot.convert(Qt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Pe=K!==null?Ft.get(K).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Pe);let xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ch(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(te),N.deleteSync(xe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,X=0){let H=Math.pow(2,-X),V=Math.floor(v.image.width*H),lt=Math.floor(v.image.height*H),Et=C!==null?C.x:0,mt=C!==null?C.y:0;kt.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Et,mt,V,lt),ft.unbindTexture()},this.copyTextureToTexture=function(v,C,X=null,H=null,V=0,lt=0){let Et,mt,yt,Lt,Wt,Qt,At,te,Pe,xe=v.isCompressedTexture?v.mipmaps[lt]:v.image;if(X!==null)Et=X.max.x-X.min.x,mt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Lt=X.min.x,Wt=X.min.y,Qt=X.isBox3?X.min.z:0;else{let he=Math.pow(2,-V);Et=Math.floor(xe.width*he),mt=Math.floor(xe.height*he),v.isDataArrayTexture?yt=xe.depth:v.isData3DTexture?yt=Math.floor(xe.depth*he):yt=1,Lt=0,Wt=0,Qt=0}H!==null?(At=H.x,te=H.y,Pe=H.z):(At=0,te=0,Pe=0);let ve=ot.convert(C.format),Ze=ot.convert(C.type),Pt;C.isData3DTexture?(kt.setTexture3D(C,0),Pt=N.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(kt.setTexture2DArray(C,0),Pt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(C,0),Pt=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,C.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,C.unpackAlignment);let tn=ft.getParameter(N.UNPACK_ROW_LENGTH),de=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),Ai=ft.getParameter(N.UNPACK_SKIP_PIXELS),$e=ft.getParameter(N.UNPACK_SKIP_ROWS),Ar=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,xe.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Lt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,Qt);let ai=v.isDataArrayTexture||v.isData3DTexture,Ti=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){let he=Ft.get(v),He=Ft.get(C),Sn=Ft.get(he.__renderTarget),Re=Ft.get(He.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ze=0;ze<yt;ze++)ai&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(v).__webglTexture,V,Qt+ze),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,lt,Pe+ze)),N.blitFramebuffer(Lt,Wt,Lt+Et,Wt+mt,At,te,At+Et,te+mt,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Ft.has(v)){let he=Ft.get(v),He=Ft.get(C);ft.bindFramebuffer(N.READ_FRAMEBUFFER,I),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let Sn=0;Sn<yt;Sn++)ai?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.__webglTexture,V,Qt+Sn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,V),Ti?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.__webglTexture,lt,Pe+Sn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,lt),V!==0?N.blitFramebuffer(Lt,Wt,Lt+Et,Wt+mt,At,te,At+Et,te+mt,N.COLOR_BUFFER_BIT,N.NEAREST):Ti?N.copyTexSubImage3D(Pt,lt,At,te,Pe+Sn,Lt,Wt,Et,mt):N.copyTexSubImage2D(Pt,lt,At,te,Lt,Wt,Et,mt);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ti?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Pt,lt,At,te,Pe,Et,mt,yt,ve,Ze,xe.data):C.isCompressedArrayTexture?N.compressedTexSubImage3D(Pt,lt,At,te,Pe,Et,mt,yt,ve,xe.data):N.texSubImage3D(Pt,lt,At,te,Pe,Et,mt,yt,ve,Ze,xe):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,lt,At,te,Et,mt,ve,Ze,xe.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,lt,At,te,xe.width,xe.height,ve,xe.data):N.texSubImage2D(N.TEXTURE_2D,lt,At,te,Et,mt,ve,Ze,xe);ft.pixelStorei(N.UNPACK_ROW_LENGTH,tn),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Ai),ft.pixelStorei(N.UNPACK_SKIP_ROWS,$e),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,Ar),lt===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&N.generateMipmap(Pt),ft.unbindTexture()},this.initRenderTarget=function(v){Ft.get(v).__webglFramebuffer===void 0&&kt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?kt.setTextureCube(v,0):v.isData3DTexture?kt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?kt.setTexture2DArray(v,0):kt.setTexture2D(v,0),ft.unbindTexture()},this.resetState=function(){O=0,D=0,K=null,ft.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var yn={x:88,z:38,tall:27},ac=i=>i<3||i>yn.tall?0:(yn.tall-i)*.46+(yn.tall-i)%5*.45+1,on=[null,["snow",0,0,0,0,"snow"],["snowgrass",1,0,2,0,"snowgrass"],["dirt",2,2,2,0,"dirt"],["stone",3,3,3,0,"stone"],["deepslate",4,4,4,0,"deepslate"],["bedrock",5,5,5,0,"bedrock"],["coal",6,6,6,0,"coal"],["iron",7,7,7,0,"iron"],["gold",8,8,8,0,"gold"],["redstone",9,9,9,3,"redstone"],["lapis",10,10,10,0,"lapis"],["emerald",11,11,11,0,"emerald"],["diamond",12,12,12,0,"diamond"],["deep_diamond",13,13,13,0,"deep_diamond"],["deep_redstone",14,14,14,3,"deep_redstone"],["deep_gold",15,15,15,0,"deep_gold"],["log",16,17,17,0,"wood"],["planks",18,18,18,0,"wood"],["leaves",19,19,19,0,"leaves"],["bulb_red",20,20,20,9,"lights"],["bulb_gold",21,21,21,10,"lights"],["bulb_blue",22,22,22,8,"lights"],["ice",23,23,23,0,"ice"],["cobble",24,24,24,0,"stone"],["bricks",25,25,25,0,"stone"],["window",26,18,18,13,"wood"],["present",27,27,27,0,"present"],["glowstone",28,28,28,15,"lights"],["lantern",29,29,29,14,"lights",[5,0,5,11,9,11]],["gold_block",30,30,30,12,"gold"],["red",31,31,31,0,"snow"],["white",32,32,32,0,"snow"],["deep_lapis",34,34,34,0,"deep_lapis"],["amethyst",35,35,35,5,"stone"],["post",16,16,16,0,"wood",[6,0,6,10,16,10]],["layer",0,0,0,0,"snow",[0,0,0,16,2,16]],["path",36,36,36,0,"stone"]],mu=Object.fromEntries(on.map((i,t)=>[i?i[0]:"air",t])),Hi=on.map(i=>!!i&&!i[6]&&!/leaves|bulb/.test(i[0])),gu=on.map(i=>!!i&&!i[6]),mn=(i,t,e=0)=>{let n=91733^Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483629);return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>16,2246822519),((n^n>>>15)>>>0)/4294967296},rc=i=>i*i*(3-2*i),Io=(i,t,e)=>i+(t-i)*e;function yr(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=rc(i-n),a=rc(t-s);return Io(Io(mn(n,s,e),mn(n+1,s,e),r),Io(mn(n,s+1,e),mn(n+1,s+1,e),r),a)}function _u(i,t,e,n){let s=Math.floor(e),r=rc(e-s);return Io(yr(i,t,n+s*17),yr(i,t,n+(s+1)*17),r)}var Po=class{constructor(){this.blocks=new Uint8Array(11880*60),this.sky=new Uint8Array(11880*60),this.glow=new Uint8Array(11880*60),this.generate(),this.light()}i(t,e,n){return t+132*(n+60*e)}inside(t,e,n){return t>=0&&e>=0&&n>=0&&t<132&&e<90&&n<60}get(t,e,n){return this.inside(t,e,n)?this.blocks[this.i(t,e,n)]:0}set(t,e,n,s){this.inside(t,e,n)&&(this.blocks[this.i(t,e,n)]=mu[s])}ground(t,e){for(let n=89;n>=0;n-=1)if(/snow$|snowgrass|dirt|stone|path|ice/.test(on[this.get(t,n,e)]?.[0]||""))return n;return 0}top(t,e){for(let n=89;n>=0;n-=1)if(gu[this.get(t,n,e)])return n;return 0}generate(){let t=[];for(let e=0;e<60;e+=1)for(let n=0;n<132;n+=1){let s=Math.max(0,(30-e)/30),r=Math.abs(n-132/2)/(132/2),a=46+yr(n/13,e/13,1)*2.2-.8;a+=s**1.4*(9+yr(n/10,e/10,2)*15),a+=Math.max(0,r-.5)**1.3*(10+yr(n/8,e/8,3)*12)*Math.min(1,(68-e)/26),t[n+e*132]=Math.round(a)}for(let e=0;e<60;e+=1)for(let n=0;n<132;n+=1){let s=t[n+e*132];for(let r=0;r<=s;r+=1){let a="stone",o=s-r;if(r===0)a="bedrock";else if(o===0)a=s>59?"snow":"snowgrass";else if(o<=2+mn(n,e,4)*2)a="dirt";else{a="stone";let l=mn(n>>1,r>>1,(e>>1)+500);mn(n,r,e+900)<.62&&(l<.028?a="coal":l<.055?a="iron":l<.066?a="lapis":l<.071?a="emerald":l<.08&&r<24&&(a="diamond"));let h=_u(n/11,r/6.5,e/10,40);o>5&&r>3&&h>.655&&(a="air")}this.set(n,r,e,a)}}this.cave(90,30,57,11,5,13),this.cave(66,17,57,13,6,15);for(let[e,n,s]of[[84,26,55],[95,26,52],[89,26,48],[59,12,55],[72,12,54],[66,12,47],[64,12,57]]){let r=n+4;for(;r>1&&!gu[this.get(e,r,s)];)r-=1;this.set(e,r+1,s,"lantern")}for(let e=0;e<90;e+=1){let n=52+Math.floor(mn(e,1)*28),s=9+Math.floor(mn(e,2)*16),r=38+Math.floor(mn(e,3)*20);/stone|deepslate/.test(on[this.get(n,s,r)]?.[0]||"")&&this.set(n,s,r,e%4?e%3?"amethyst":"diamond":"redstone")}this.house(36,35,11,8),this.house(57,23,9,8),this.house(110,24,10,8),this.bigTree(yn.x,yn.z);for(let[e,n]of[[10,44],[16,30],[5,33],[20,20],[34,14],[52,11],[72,15],[82,12],[121,44],[66,20],[126,28],[24,40],[104,30],[113,50],[108,44],[12,52],[3,50],[92,14],[60,6],[44,8],[27,9],[14,12],[108,18],[31,47],[116,10],[104,8]])this.tree(e,n);for(let e=30;e<77;e+=1){let n=Math.round(46-Math.sin((e-30)/10)*2-Math.max(0,e-46)*.45);for(let s=0;s<2;s+=1)this.set(e,this.ground(e,n+s),n+s,"path");e%8===1&&this.lamp(e,n-2)}for(let[e,n]of[[8,48],[74,55],[106,53]])this.lamp(e,n);for(let[e,n]of[[75,53],[76,54],[78,52],[81,55],[85,54],[86,55],[91,54],[94,55],[95,53],[99,52]])this.set(e,this.ground(e,n)+1,n,"present");for(let e=0;e<60;e+=1)for(let n=0;n<132;n+=1){let s=this.top(n,e),r=on[this.get(n,s,e)]?.[0];(/^(planks|log|cobble|bricks)$/.test(r)||/leaves|bulb/.test(r)&&mn(n,e,77)<.72)&&this.set(n,s+1,e,"layer")}}cave(t,e,n,s,r,a){for(let o=e-r;o<=e+r;o+=1)for(let c=n-a;c<60;c+=1)for(let l=t-s;l<=t+s;l+=1)((l-t)/s)**2+((o-e)/r)**2+((c-n)/a)**2+_u(l/4,o/4,c/4,60)*.55<1.05&&o>e-r+1&&this.set(l,o,c,"air")}tree(t,e){let n=this.top(t,e),s=7+Math.floor(mn(t,e,8)*5);if(/snow/.test(on[this.get(t,n,e)]?.[0])){for(let r=1;r<s;r+=1)this.set(t,n+r,e,"log");for(let r=2;r<=s+1;r+=1){let a=s+1-r,o=a===0?0:Math.min(3,(a%2?1:2)+(a>5?1:0));for(let c=-o;c<=o;c+=1)for(let l=-o;l<=o;l+=1)o&&Math.abs(l)===o&&Math.abs(c)===o||this.get(t+l,n+r,e+c)||this.set(t+l,n+r,e+c,"leaves")}}}bigTree(t,e){let n=this.ground(t,e),s=yn.tall;this.treeBase=n;for(let a=1;a<s;a+=1)for(let[o,c]of[[0,0],[1,0],[0,1],[1,1]])this.set(t+o,n+a,e+c,"log");for(let a=3;a<=s;a+=1){let o=ac(a);for(let c=-16;c<=17;c+=1)for(let l=-16;l<=17;l+=1){let u=Math.hypot(l-.5,c-.5);if(u>o||u<o-4.5||this.get(t+l,n+a,e+c)===mu.log)continue;let h=Math.atan2(c-.5,l-.5)/Math.PI/2+a/6.5,d=u>o-1.05&&h-Math.floor(h)<.17,m=mn(l+20,a,c+20);this.set(t+l,n+a,e+c,d&&m<.85?["bulb_gold","bulb_red","bulb_gold","bulb_blue"][Math.floor(m*40)%4]:"leaves")}}let r=n+s+1;for(let[a,o,c]of[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[-1,1,0],[2,1,0],[0,2,0],[1,2,0],[0,3,0],[1,3,0]])this.set(t+a,r+o,e+c,"gold_block");this.set(t,r+1,e+1,"glowstone"),this.set(t+1,r+1,e+1,"glowstone")}house(t,e,n,s){let r=this.ground(t+(n>>1),e+s);for(let o=-1;o<=s;o+=1)for(let c=-1;c<=n;c+=1){for(let l=r+1;l<r+14;l+=1)this.set(t+c,l,e+o,"air");o>=0&&o<s&&c>=0&&c<n||this.ground(t+c,e+o)>=r&&this.set(t+c,r,e+o,"snowgrass")}for(let o=0;o<s;o+=1)for(let c=0;c<n;c+=1){for(let h=this.top(t+c,e+o);h<=r;h+=1)this.set(t+c,h,e+o,"cobble");let l=c===0||o===0||c===n-1||o===s-1,u=(c===0||c===n-1)&&(o===0||o===s-1);for(let h=1;h<=5;h+=1){let d=l&&!u&&h>=2&&h<=3&&(o===s-1||o===0?c%4===2:o%3===2);this.set(t+c,r+h,e+o,l?u?"log":h===1?"cobble":d?"window":"planks":"air")}}let a=t+(n>>1);for(let o=1;o<=2;o+=1)this.set(a,r+o,e+s-1,"air");this.set(a,r+1,e+s-3,"lantern");for(let o=-1;o<=n;o+=1){let c=Math.min(o+1,n-o);for(let l=-1;l<=s;l+=1)if(this.set(t+o,r+5+c,e+l,"log"),l>-1&&l<s&&(l===0||l===s-1))for(let u=6;u<5+c;u+=1)this.set(t+o,r+u,e+l,"planks")}for(let o=0;o<n;o+=2)this.set(t+o,r+5,e+s,["bulb_red","bulb_gold","bulb_blue"][(o>>1)%3]);for(let o=6;o<13;o+=1)this.set(t+2,r+o,e+2,"bricks");(this.smoke||=[]).push([t+2.5,r+13.2,e+2.5])}lamp(t,e){let n=this.ground(t,e);this.set(t,n+1,e,"post"),this.set(t,n+2,e,"post"),this.set(t,n+3,e,"lantern")}light(){let{blocks:t,sky:e,glow:n}=this;e.fill(0),n.fill(0);let s=(o,c)=>{for(let l=0;l<c.length;l+=1){let u=c[l],h=o[u]-1;if(h<=0)continue;let d=u%132,m=Math.floor(u/132)%60,g=Math.floor(u/7920),y=f=>{!Hi[t[f]]&&o[f]<h&&(o[f]=h,c.push(f))};d>0&&y(u-1),d<131&&y(u+1),m>0&&y(u-132),m<59&&y(u+132),g>0&&y(u-7920),g<89&&y(u+7920)}},r=[],a=[];for(let o=0;o<60;o+=1)for(let c=0;c<132;c+=1)for(let l=89;l>=0;l-=1){let u=this.i(c,l,o);if(Hi[t[u]])break;e[u]=15,r.push(u)}for(let o=0;o<t.length;o+=1){let c=t[o]&&on[t[o]][4];c&&(n[o]=c,a.push(o))}s(e,r),s(n,a)}lightAt(t,e,n){if(n>=60)return[e>45?15:10,0];if(!this.inside(t,e,n))return[15,0];let s=this.i(t,e,n);return[this.sky[s],this.glow[s]]}mesh(t,e,n,s){let r=[],a=[],o=[],c=[];for(let l=n;l<s;l+=1)for(let u=0;u<60;u+=1)for(let h=t;h<e;h+=1){let d=this.blocks[this.i(h,l,u)];if(!d)continue;let m=on[d],g=m[6];for(let y of D0){let f=h+y.n[0],p=l+y.n[1],M=u+y.n[2];if(p<0||M<0||f<0||f>=132)continue;let w=this.get(f,p,M);if(Hi[w]&&!(g&&y.n[1]>=0)||w===d&&!Hi[d]&&!g&&y.n[0]+y.n[1]+y.n[2]<0)continue;let E=y.n[1]>0?m[2]:y.n[1]<0?m[3]:m[1],T=r.length/3,A=[];for(let _ of y.c){let b=g||[0,0,0,16,16,16];r.push(h+b[_[0]*3]/16,l+b[_[1]*3+1]/16,u+b[_[2]*3+2]/16);let F=g?y.u===0?b[_[0]*3]:b[_[2]*3+2]:_[3]*16,P=g&&!y.n[1]?b[_[1]*3+1]:_[4]*16;a.push((E%16*16+.02+F*.9975)/256,1-((E>>4)*16+15.98-P*.9975)/256);let L=[0,0,0],W=[0,0,0];L[y.a]=_[y.a]?1:-1,W[y.b]=_[y.b]?1:-1;let U=[f+L[0],p+L[1],M+L[2]],I=[f+W[0],p+W[1],M+W[2]],q=[f+L[0]+W[0],p+L[1]+W[1],M+L[2]+W[2]],O=Hi[this.get(...U)],D=Hi[this.get(...I)],K=O&&D||Hi[this.get(...q)],z=this.lightAt(f,p,M),Z=[z,O?z:this.lightAt(...U),D?z:this.lightAt(...I),K?z:this.lightAt(...q)],it=1-(O+D+K)*.2;A.push(it);let bt=m[4]>=8?15:0;o.push(Z.reduce((zt,$)=>zt+$[0],0)/60,Math.max(bt,Z.reduce((zt,$)=>zt+$[1],0)/4)/15,it*y.shade)}A[0]+A[2]>A[1]+A[3]?c.push(T,T+1,T+2,T,T+2,T+3):c.push(T+1,T+2,T+3,T+1,T+3,T)}}return{pos:r,uv:a,lit:o,index:c}}},D0=[{n:[0,1,0],a:0,b:2,u:0,shade:1,c:[[0,1,1,0,0],[1,1,1,1,0],[1,1,0,1,1],[0,1,0,0,1]]},{n:[0,-1,0],a:0,b:2,u:0,shade:.5,c:[[0,0,0,0,0],[1,0,0,1,0],[1,0,1,1,1],[0,0,1,0,1]]},{n:[0,0,1],a:0,b:1,u:0,shade:.8,c:[[0,0,1,0,0],[1,0,1,1,0],[1,1,1,1,1],[0,1,1,0,1]]},{n:[0,0,-1],a:0,b:1,u:0,shade:.8,c:[[1,0,0,0,0],[0,0,0,1,0],[0,1,0,1,1],[1,1,0,0,1]]},{n:[1,0,0],a:2,b:1,u:2,shade:.6,c:[[1,0,1,0,0],[1,0,0,1,0],[1,1,0,1,1],[1,1,1,0,1]]},{n:[-1,0,0],a:2,b:1,u:2,shade:.6,c:[[0,0,0,0,0],[0,0,1,1,0],[0,1,1,1,1],[0,1,0,0,1]]}];var xu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAHdElNRQfqDBAAIiabXesHAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEyLTE2VDAwOjMyOjM5KzAwOjAwPYlXbgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMi0xNlQwMDozMjozOSswMDowMEzU79IAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTItMTZUMDA6MzQ6MzgrMDA6MDCwqLX+AAA/hUlEQVR42u29eXhb1bnv/92SrFm2bMmWLSVxEju2IWQg2AHihBvahKmhFMqFlpa2FA4tQydoSw/39iltf6el8wCnA4VyKFA60HLbQiAlkJyQhIwkcRJix3M8arIka5Yl7d8fW2tpbVk2lJz79HCf9/M8fqy991ra03rXO+4tKZnPy0ZJgkhKlgEARklCSpYx13YASAufGQZJwnzfyYjk89j/4MfRPzEFABjxhgEAG1cvnbVuaDKExfXVfPvOowPYuHop3jRfoNpPOBxGPB4HAFgsFsTjccRiMVitVr5OJJPJwO/3IxgMqtYHAtMAgNbWJXwdaxMITMPprAQA1NTU4OjRo6q+zc3N2LhxIw4dOoRYLIaNGzdi586d6Ovr49v7+vrQ3NyMiy666KyO3263IxwOq9bN15/h8XhQjrGxMf757ezfabOpr1s0+o6Pn31+q/52ux1zcTbXb679R6NR2ArnWbp/n893VuOnra3t/1p/p7MSDodj3v7a/++BBx4ovYg6SUIWQFyWkSsRWjYhZAvr07KMKo2Gt9EV/mcLn1OyDJ0kqb4zXfiOtCzj6Yd/iCqrEa8dG4TdagIA5GQZEc8GHNz9n7BbTdi4eilsFiOm4yk+OXT1T+Bo3wQsDU1IpVIIBoPI5/OIx+OwWCzQ6/UAAL1eD6vVCr1ej1AohHg8DkmSoNfrEY/H0dvbi5ERLyYngwiFosjlZCQSaX6+kpSH2WxWXTwAMJsNCASmMTIyhNWrV6O+vh5btmxBPp/HunXrcOjQIbS3t2P79u1Ys2YNFi9ejHw+j1OnTiGZTPJJYNGiRWWPf2RkBKFQCLFYDAsXLlQdv9frRU1NDeLxOPL5PBd6tr26uhp6vR52ux2VlZXQ6XTIT70JhyEGMyJIR/3I6ux8n+L+m5LPIGnrgF6vh9frRXV19azrJ+4/K8tIZDLwh0LIyvI/fP3Z8Xu9XgwPDyMUCvF+dXV1/PhZf6/Xi4mJCX5P2PEfHN2PM1PDcJnreT+j0cj790yfQig7BUSlsvtnnycnJ7F06dJZ/fV6PWZmZjA1NYVAIIB0Oo18Po+TJ0+qxk8EWWTjM297/CQS0bMaf6X9P9rcB23jpUgkoggEpsv2n56O8X1JsqxW4amCgIpUaTRAQWOzz4xI4QIaCoLPrIZylLMW9j/4cew8OgAUtPwnrriAL0PQ9oyhSWWAsHb6czfzWR6AStOVar7S2R+CxqutrYXf71fNlAMD46q2lZXKd01Px/jnRCKMUCiE6mrFOhE/A8Btt92GRx99FM3NzcVzKlgEVqsVCxYsmHX8k5OT2L9/P5yuauQyQEtLC+rr62GxWPDcc8/BaDTiyiuv5N8Xj8fhxDBa3UvRMz6AABphsVjg9XpVms8UfxOt7qU4GjGqzkvcf2trK3p6ehTLxbkbh1JX8O+YnJxUjt+5GwAwUvXxWf2tVitisRikwrKlvn7e68/6PzV8JYy6N5DKrkE+dBTXNffy76wvfIfH48HXn14Jvf0o7uic5v2PB47h2w//CpcM3Iebf16j2lc8HsdAso9v//RvFpbdfzQaBQC8eMfn8IUd2xAOh/n5Mu0fjUZhf+BOPPvc6/iod6Ls+Pn73ffggq//L2WsFiazfCjJx8+6P/wQj/3uP/GBmQx6/vYi1/Di+PMePw4AmIrHEdMWr1m58Vfav7a2Ft3d3RgYGMdnOrx46KBL1X96OobPdHgBAE/0NEHHNs4n+BAEvdQlmJhWbkRDpWJSlJr+IgZJwlAkgobKSt6vf2IKUdcaXN0Qxs6jA+ifmOLmPtP2C112jHjDWOhSTC/RRWA3m5m04XCYm3KiuSaayczEA4CenkFuDpXOspWVVm5G1dbWAgC/Say9Xu/k5j4Kk87BgwfR0dHBBZ1pe4boCjDBYoPcYrGgq6uLC7+j1oSuri7s378fN910E6699lrE43GVmcqE/5wlCzAk1cMimLFMiJTG5+JoRH3+pddOFP5rVkwBx19CN67nAsXW/+V4Ddf27I9NBCt//Wv+/V2f/CSfGFh7cf9s3/et64LD4UIw2IWvv9AIq3UCf+5bhpXLr8EFnr8hHA4jHA7jp58dQzCowdhY8fxXOFfhkoH74P31Vlgsn+KTwgrnKng8Hnjg4dvtzvtUbo7H41GNkc/19/J7woT9TlcDNGcGEA6HUbl3CHenkxgrnEPp+Lns71vRUxg/l/3hJ1zYa0PK2PI/+TI+AACnu+F0Vqr6M8G/8sgRfnxPt7TgnIsumnP8le4/GAxy4b/mYkVG9mET79/kfwbXXDyFv7xeA6ezEtoHCi5AXBB+Q8FkZ+a8qOVLBfz1gQE4bDYcGRyEXq9HhV6P0elpmAwGWDUaxGWZL48WhP7I4CAcNht6x8cxfehlpLyDyMky1ixz46973sSGVUswHU9haDKkcg/GrOfCEJ9ATpb5upS5Hnq9npuxMzMziEajKhPPaDSq/qLRKDdTjx17UzGFpLxK+AGofKhEIgGLxYJEIsEvdiAwje7ukzh16hS2bNmCrVu3YmpqCiaTCVNTU5ienkZfXx+mpqawevVqbNmyBWvWrEE+n0d9fT3efPNNeDwevPLKK/D5fGhsbMTMzAyampqg1xkwNjYGnzeEbDaLCy+8EAaDATMzM3zgs3Os9ixHWLKiL5zH2NgYQqEQMpkMFluDsOuTuHBxAxbZNIhMncZYKI9MJgO9Xs+FkZnRXq9XJfzV127A0f/0YyixCAsWLIDb7cYNi14EAAwu+B5isRji8Tg/jhseegi5I0fQLkm4JpPBBR/5CJxPPAEcPozMpk2YmZlBeGQEequVH78yiSr3b3R0FNFoFG4osZPOZuCCRRMIh8Po7+9HKBSC3W7H2NiY6vz1ej3aj1Vho6YddrsdB0f3Yyw8heaaJUilUjAajVjf48IV5vVAQZOL+2fnDwBTA30YH1csv8WTUbR7FmG66w1+nKZ0UrX/0vEzcvQkHz/mlAZt+Rxwurs4fkbOAMEAHz/T0zHe/3+99hosExOq63fujh3QHDmCvpaWsuNP7M/G7+0rR3DNxYX797Ifo1jK93/Lql0AgK3pT6K7ewDar3ztaw9kAeQE4Wc+vk4Q9lxhma1jvv1/3HUrLBdciEPPP4wVF7wXsbTiv8TSabw+MMB9wSODg/j3j1yO3JvH0Os9CmPDOdD/n1+hq78fQ5MhNNZXIxRLQiNJqLIa0dU/gXAshTPeMA/+TfS/CbvVhOl4iscGvFoX7HY7UqkU9Ho9/0PBj2QXKxqNYmJiAul0WjFRJQl1dXVwu+uwaJEHgUAADoej4DMZMDkZRHW1DWazmX+HLMsIBoNIJhWTbuFCN8LhMJqbmzE0NISamhpMTU2hubkZNTU1XNOHQiHU1tZiaGgI27dvx+TkJE6dOgWTyYTzzjsPGzZswIoVK5DP5zEzMwOLxYKlS5fi/PPPR0dHB9xuN3cNmEZnx88muHA4jFQqhaqZPly4uAFXtzejbVEj1qxaC7tRi0B4GqP5BkiSBLd+Aue7HUiZnMjn8/z6xeNxfKfzWVz86XaYzmmEtvpOLBp/CgenLy5ev8WfQp/2KnR1dfH9O202RGIxxK65BmtefhkXzswA3/kOpB/8AP0/+QkmL70UicKkc8Mjj+BDg4PY1toKt8OBrCzz/YdCIUxNTWF7+ha8GViMDU0hPjG9mjwHXaevwjLHG6r7Jx4/0+THvlyLii1N2D74O1QMZaFLVsx5/0vPPxqN4rO/+BF62psw+uyLqIgrQc1bvvcNHG5zIbJtN6LR6Lzj54cvPYupKzsw+ssnYU4qAvuFX/0UR5e7ETvRj9DIKB8/q1efx/ufuugiXHnkiOr6/ebGG3Fq7Vo+/m5/8kl8YmICQ01N0DXUqfo7HA786uqXcfFnhfsXeAqvjC7n/bvSG/H61Fp0d3dj4UI3JDELwHx3FtiDYPKXmv6RfB4GScJ/fvsePPHSNjTWN0PfvgAfvv1beOaR+5E5NIqNq5vw/EQlahb6sS5rQP9EkJvy7H9zg6zy8SvXXI3pN/7GTX0APOLPPov9B4zncvNUjM6OjY1x87I0si3CsgAo8f2Zj8XMK2YZTE8rAsjcg8suuwwAeMTfarWivb193nXt7e149NFHEQqFcN1118Hj8fDos+gOQIhE79m3C/HpFCyVRjQtbkFTUxNQcGfKnf9ieRLnLFkAAHhxKMu/v9QtKu3vcDhw5czdqL52A0LPvYa/HK+Bfs030NXVVfb6if1RyAqcZzDw5RPpNIYnJ/l5WCwWOG02BAo+N1vX39+P57tvQXtnI5a11KP39CS6Tv4F//o+DcLhMPaEb8aylnq0ZH7Fj13s7/V6cST6Jsy/uAy/sH4Krf97BRYsrIbntVpc0Xyp6jiPB44BAFY4V3F3xOPx4LLPfwq/mezFM94KAEDF3l2409WA6a438Pi1N6Ji7y7u+88aPy1t+MKX7lT1T+zYjqt9Ywh3n8bhr/0bEju24wMzGRx8+o98/LAovjj+LjAWYzSHC5YJG3+XL6gDAGwb9ZXt39bWhnua/714/16vwQvB8+ccvzwIyAS8nLlfTvgZ3/nQBpWwlqbvFrrseO3YIDasWjJrPUpSf++k/4DxXMXiKAlClaZ9Sv1ecaJg5pRIa+uSWYFBZnKxiwfBykDBtxeDfaIFwAKDLB6wevVqHuFnQi8G/+LTKaxcuZILen9/P/qHTsNeZcLa9o1ciNnkxoSAXQMxzccEnV0jl6sYGCqNFVitVqxcuRJXztyNFyse5vsWr9995zyCvxyvwUjVx5V4RCFYJlut815/1g4A6oQJ7NGjF6F9+Wp87IK9fHswGMThw4f597hcLjQ1NaGrq0sVs2BBPgAYC0/B/IvLsOPBh7FgYTVmVniw+GcZeOw1WGpS7ktpQNBut6O7uxsopNTyi5aiNh6B31IFADj9962qbdNdb/CJEgB27dqFYDCIoVAIF1y1BQCQC/mhra5FLuTH0df3K0J91RbkQn68sXWnavw4HA5V0E9T7So7/libMynM6l86ftevX4t7mv8dP+y7CyjEDVgbp7MSj2x5BX95vQb9tR8uBgHF6L2o/dOyzCP8KKkBqNJouDYu1cwQIvalwgsArx0bxOL66rPu71mnHuiled35iMfjqgsjXsRgMMgDJ8FgUJVPhZBLFbU7SgJ8zc3NZbX/xo0bi9ezMMNbLBYu/PYqE3IZoKurC01NTYjH42hqauKWARPGeDzOhaGnpweLrUG0updi2+kIenp6YC342qnJo3Da9OhsWYp9Pd2Ix61cI3s8HvT09KDd+BKuWTGFp6a/DgAFza+cu3gdvV4vHj7zBaCqeBw/3LkT+ve8B7/89a+R+9a3uHZnNQLa++9HuyThkCyjXZJwwY03IvPYY/jqhz4Ej8eD9pnVWNZSz691OByG1+vF85MfwJb6/4Pt6VuQ7zsK7PHjjk4LDh8+DBSyA2qBXoVfdO3EgoXVuDd5O3AAGGsoTpAAsMJSDBjG0x/lwb5nvBVo6e+F5swA+gsTC3MHfjPZi7EfPAlLYVyx8cWUR8vPHsBhbwVyv38CfbsLwWCt4lQ/tWMrfjPZi+BXH0I4GOSWJRs/3uPH8YexMeX6/e53eLoF0FS7VONvzW9+M/v6vfoqburo4OP34639uObiKdz+/Huxe/cBNPlrgNqi8LPxGwhMKxNDYZsky7IsZgCY5i/NCrD1pRbC/Td0ci3NfHUmuGxZZC5T/p329zo6uLCLkX5x0M41IYTDYbz6qpLSYqbR0qVuvp3NruINY1YACmaU2+2cpenFQh9R24uZgNtuuw2HDh3CggULeGBrcnISXV1dMBqNPPUHIVLOzqO/vx8AuHVgt9sx2b0TF7W2AcAs099ut3OX4MWh7KzrEo/Hcd85j6D62g347fM3or+/H01NTfzcWRCOYbVa0drayvu7vv1t3FJXhwdvvZW3EQuEAtEoNjqduOTgQWiWL0fqoYew7777sDMQUJ1Hf38/vF4vXC4XvF4vfte3CcbqapznbgQAdJ38C65r7sXv+jbhQ83blX27XPjFx0bg/fVW/Mh5X9l7Hg6Hudlfl6tHa2urqk3lyjXKGOh6g1tj8Xgc2ntvxjPeClTsVQJnLBvAhKm/vx+vvrobzeuVCf6NrTtV46flZw/gGW8FEjuUY73aN4a+3YdU4wcAPrz/NdxSV4cfbNjATf5y42/nEg+/fj/YsAHbRn287Z8/cRDV127AV7+3Et3d3bMKhFhKu7LSitbWJTh48DgqK63FGAAT7HKpP1H4qzQalRXwjRvXc0Eu9dn7J6bw2rFBfOIKpVrvP146zLV5xLOB+/pn0z/kWAmXyzUrxSSatKL/iRJ3IBwO8xlStAYwj9+PgkmIQiUYAO7Xr169mmt85udXV1fjtttu4/s8dOgQrx7s6OiAy+VSTQJMKMqlzUQ3YdV5a7gQsMntysU6mKtd+NORMZUVUOr3M2KxGFpbW/mgDgaDGBsbm1WXwHL/16yYwlcP3sS3xWKxt33939fYyPf7wvAwb8cEHgB+17cJt63ex7f97tD/5HGBlsyvMDY2hqMzn0af7zl8vCUGr9eL1tZWHpkXhZ5NJru+WPDJP/13nG87V1UbEo1GucBbLBY8fu2NuOGpXyMajXKzHwA0Zwa4q2ATJrfS8XP4a//G6wACgWk0r2+HtlrR5Ie3Pg8AWFxdzceP3+/H4sI1O5xKveX4YzGA+OLFvD/z/SGkCUW3QMz9MyuBtecWQLnSXdEqKLUQWJvHP7tlll/e1FDDNfSbWIpzoQT5RrxhDE2GsGHVklmf32n/lvfcgFLK5f7LbbPb7Th58qTqgjHfi9Hd3T3LRRCDL6+++io6Ojp4e9EFEM1/VvjDJgsA+N73voebb74ZELQ6iwWUBvnE7SLlSltRxh0CgNTkUVTb9DB41s3azgQQhWIg9h1er5e7BwDg/OQzyIV+hv/4xkkcSl2hiiew75CE2gPm6zOYZRCIRlXBwJ/vqUQmrPjdn3vfCD8XcWJix3xa/y/oPT2JTvuTmAt2bl/P/hKXfuVuVWDw1okbVG3mGiOMsbExVRHQ3ekkvz4sBjPf+GEFQZc9o9QFbNi1QxW8Y/19vb2oKdzPqXgcl1x99VuOP8bBg0qMoLLSivXr1wIAdu8+AKezEu9zHOE1Afz+ffkk9mFT+UpACFV7hpKJoXSiuP+GTpVQlgrxXIja/mz67800zQrwlavpFgeoGKhiM/h8F7c0yCLWB0SjUZVpX2ruM4vg0UcfnXUOzc3NaGtrQ39/P/bv34/mFjeC/iQvh73zzjsBAIcPH0YwNIJwJImAN4RrrrlGFdAT691ZUdCQVI+xsTFoo72otul5oRAAnBocVVUMxuNxtGWfBQoa/junbofFYsHCyBPo1l3Pg4LV1yoB398+fyMAJUYhav2lP/0pbqmrw3G/Hytqa/G4z4fjN9zAJ4H3PfggVtTW4tHPfx4n+/pU1sHKlSv5tf760zZ8qF3xpVkxEAA0p7+PdevW4bM/9aC9sxHvW/y3WRYNCwiyCP/3DU/BddV58G49wQODNz+3ml8vMRbCNHx9fT23yLT33oyP1S+blR24u1APII4f5vdfcfHFfPw4vvmZWf1ZdkDrD6qE/yOnT8+6fm987GP8+39wYDdW1Nbipo4OVUzq4MHjKg3/w7674Pf7cRG28yIglhkAgK9+T7nWPAbwdoS/NBXI3IPvfGgDN+EBYEZrRkUuoYrysxLf/3jpsKrCj20/m/7pps18Ni4V+HKR/9IqtD//+Xm+LMYBRM0jRv9L/beWlsVob2/nAb6dO3fySkBxYhDjA6JlkEqluOnfP3QaAW8IF154oUrTT05O4vTp0wiF1NvYZJce24tW91LsGc/NmgA9Hg/3/83VLhx+4zCGpHp+zex2O2zDP+GFP9rqO5EL/QwPPbEJDoeDC/nCyBO4ZsUUXqx4mKcEPR4PdDll0DONfmdXFzTLl2On2cxTgOxYmfZn6xrr65HValX37+jMp7GspR7P7dyPT527i6f/nnl8P3762TF0dXXxyaK/v19l8YglwZ/+zUJ+r1+bOICxDX4lMChkTsRMSX7RUvjWLcazz72OTceOwGazwWKxoKmpCV+PJTCz7hJeJciqAgHwGFLz+nbUffYmXvmH0918/Lx2yaUwX7oJlxUyCrmQnwcLRS5fUId/raiAZvly/Etv79safwB4AFC8f5/+cgMvCxaDhGxy6OkZBAB1HYCY3isVfhExNsBcALGOn5XysnUoCfpBMPdLhfwf7e91dMwS/PkoNe+YDz+X78RMKjGgwiaH2tpa3l/U+mLpbzlXQNzW1tZWdqJ68cUXkUqlcO211/LB3iSY06WmfnpsL0LRDHK2ZXO6BYxyTw+KWv6hJzbNasP2za7BRyu/hqemvz5r4mV1ACfSaW7ei7zV04O/fPMSnOduRNfJv+D7H6tVnXdpOrJ0UrdYLKqAIHNhSoN+pQFi1r/h4g3QnBlQbWPtWQqwdP+ZTKY4floUv7rnby+qxg+LAwRf3zNr/DDY+GPxgG2jvrc1/sT+3774DzwQuHv3AVV/BrNyHtnyCn7Yd5cyAbCN5R7kmU/4AfAJoFSrs4Ke0nx/qWZnpv877V8uBlA6KEpjAmJAULyBYjAHhcjp0qXussUa7CYcOXJk1sNAX/rSlwAh2McmgR07dqjqAdjDQChjrYglr/Mdf6mQi21EIZmr+Kf0OxwOh0rQ3u7+57v+ot//Vv1Fv1/MPJRrhzKTWbn6iHIC/3aOnxVozbd/UYG8k/Ej1vifbX/2mQn5fP3ZOqmz1SEnkiksqLViKqakiKKhOBoXVqmWbdUW1Fh1GPXHeNtoPInWRbUIpTWoNuRRYa7ATGKGLwNAhbkCvlCOL4vbAGBFqwepdAZGgx563eynBTNZac71g74Yjnv1OHTokNTe3i77fD7U1dXh0KFDUmdnpyzLMvbu3Su1t7fLhw4dktatWyfv3btXghKIkw0GA9LpNAbDw1hibwTrPxgeRpurBbIso8fXiyX2RgyGh9Fatww9PsU0W2JvxH+H/pfeuQ0AYDLqYLMqRUlV5oJFl1CuWzSWQTKVRZ3TzLcBQO+ZOKb3/SuisRg2b1ZcqWeffRZVVUowbvPmzaiqqkIkEsGZ4TPoOd2D1pZWrFi5gq/TarSots9O185FKBzin48cPYI249BZ3f/2U1HoNEAmL0MDCWYdYNZpEEznccfhryF68jG8cNs4vKkcdBJgq1CyXNGZPHIycOe263Hs2SFsO3ASvrhSxn7zpWuw6vrFOPbsEADgyR1voM5iwP3PvQlEenH4Z/dj24GT0Nbb8ZVfvC5dsumDssWqPIUYj01h1/Y/zf1EXOlEc6hVdXK6iCJz2SrdrHUMtm3ggAW7vh+a8/wlAJUVEjSSNOf5FwuBDEZEvX7YLKayyyJsYmACfcnKBtV2dkNT6QwqLRWYrpspfKde1W5X1wRfn0pnkEoDE5EMqgyA2ajn7TNZCal0RvUdU5EYqgxAIBAAE2xR0JnwNzQ0yADQ0NAg7927V1q3bp0sSRIvFQ4EAmh1K4K1pK4oaEz49HEdYAf0cR16fL1orVuG/079S4X/XI+EsRAw6lMGs82qnzUxjPrSSKYKk3tB+KuqqnC86zjWdqzFgYMHcGshp88EnX3uOd0DABgfH4Pb7UG1vRoj4yOwmq2IJWKwmtUvHgGAWCI2a53Y7mzuv1kHVGgkNFoVjR5NppDNy9ALT637UjkYNBJ0EhBM56GTAINWgkkCdHW3Y9X1j3BB15l0eGZfF7YdOInL1y7HkzveQEOTC5sWeYCIMvmuun4xbw8AV1f2IzGlpHXNNTbsmkPYr/zAv8jxmGLlipOE+fw7IGtWAACk4E8BAPrqS4sdQzuU/4HCuxKWXacsH/jNvOcvy0A4IyMr5+c+fwDIpXLoOePHXGiNSqBm1D/7RjJt3j2imEIGg/LwTJUhg0gaSKQyvG0ipawDgFa3BdWGPJ8s2I1tqCoOiKmIen9mo563r6myYtAXg9vtnlPQUQj0GAwG5bFQj0ceHR1FXV0dhoaGJI/HI7vd7jkFrbQ/ALD+UZ1i4v6z+5cT/t4zcb6+yizxyUAU/FKOdx3HosZF2Pf66yqtD2DWemYJjI+PwVnjVAl/OWEXBT4YDMJgMvB2Z3v/rRVaSBIwEo5DIwE1Rh0kCdDni0rYY9Ehk1PGqdNcAZNej1A8iZws41ufuEYl6LlJxeT3xdN4Zl8XdCZFRz6zrwtP7rgC3//363Ds2SHe/hL5fPnVfA3AvIw8cMmmJrmcFcCsg2XnbVBpfVmzAlKPUoEpG82QFl6hEvpEzKuyDEwjLyltgHnPP52TUWPQoEIrzXn+uhqrDtEQYLOYEI0nucCPB4sXP1cIE+RSOT4Z1Fh1iMbVJ7hyieKDZLLKudcU1rObxtYN+mK8zUQkg3Q6rJo80ukwZhKK1VBhVlInM4kZ7mKw9TOJGezd2yWVCsrExAT27t0rdXZ2yqKm9Xg83EVYt26dvGfPHsnRXMsnioMHDwLvf79yoU7tQ5urBeX6My3d7T1dHGSs//FC/+veWf+PKBY9tt1d97b63yho9/09RQFfUGdQCb3JqFPdK3H55ZdfRmtLK/a9/jqihfTimeEzXMuz9a0trVjUuIi7A5FIBCvPW4VYIoZ0Mq0SdLbOYDLwiYEts7al9//pZ39ZPMAzrwAAPnLPH4rrC+tu+PTT/P7HZjTI5IEqvQY6jYRAMos8oLIAwukc7IZCtiE1A19iBo12C2LJFLT1dpWWX3VPp8ol0Jl0uO/ne5Ht/RK+8sW/4ot3/VmZqJqU+of3Zo/iPQ4ZK1a2FibSHrwalua0AuajVPjlWBpsFmFmv8lZeEVYoU1sJjfn+VcbtfAlc9BrMOf56yBoeC7wqRxQsPzdDit6ChMD9BqYTUYkkinUWK3cPUilMzAYzCpTrRTRhKsyFJeX1Fmh11kwGYyj3sECM8p/9Tq1KZhIZVCz0Io/7h1GqaB3dnbK6XQaIyMjqKtTKqeGhoakdDotezwelZXQ4+vlgsaEHwUfW+wf1cUxMDAAj8ej0tKq/sfPrj8T/n+kP4P5++Iy8/1RcAUY4udIJIIFHs8s/55NCszkv/766xGJRICCRQCAb0sn05hOTqMSlSqhZ7DAExP+6eQ0amtqZ93/cjClIrJscS2//xVTk8jLMqbSeZi0QKVeAxnAZDLH21doJPiTOczIMlxGLcwA+qZiyMrARL8XOpMOmxZ5cMG//hGI9OKCOwHgfjy54w08+P33A5Fe6Opux4cvGsIz+7pQ63bgvgefQNb3CH78le1YsbIBpouUNw2tALAvNFH2XCYmfbhk0wflicliCa8ukoUU/Kki/FaDWvhTCSRiSn7fbHVBNioKUkolAKuBn9tc5x/OZGHSSvOevwYAF2qbxYQaq45PCFpN0YqpsepUy4xQWsOFmp9oJIOJSAaJlPLHlvmgSxf7ptIZZLISaqqsmI7PYDIY5/8jafDl6XgxjsBMQDYZ7NmzRxoaGpKYoMuyjEOHDklM27NSh1JzmgUEu72nuUnNGAwPc207V38WkPtn94/GMlyw65xmmIw6lfDXOc0q4a8ySzwewHz9zZs3Y8XKFTjedRxnhs/AZrVyLd/a0orjXcd5cJBZB60traqgnsFk4EIeDAaRTqb5hOBwOFTCz6wA8f7jzCvFvwKTwfisdeL9n0rnEc0q18em1yKYzmPB7Vm0f644ITbdkcOKz+Rh0kiYTOYwlc5DggSztmCparSKX1/w8bO+R7Dq+sWosxhw7NkhZH2P8MAfE35UFSdf00ULoV/7Oejal/GJoBy9J16Tdm3/k9R74rVZgiRZiwJUTvjhrIZkNfD1mWMnkE7Fy57/RCKHCkmCWSchD2AqnYdGQtnz1wx7Z+dqc3kZ0XgSZpMRqXSKa3qzyTirLfPjI+miVk+nE2io0sNsVP4aqooaR7QEqg15JFKKr8fcBLNRacv+11RZudArgSKl/VQkxuMLzP/fs2cPj/SXxgQ6OzvlQOHhE2YlsGPSxxXzynlqHzqDQThP7ePrmLZtc7VA7N/masGs/tftQ+eng3Be9876b7u7DkPf6MS2u+vedn8m/Axxuc5pVgk/SgKB0VgGkUgEbrcHL7/8Mo8DAIDb7YHNakVVVRV6TvdgfHyMxwXGx8cQjcWwYuUKDI4OYjqp1E34p/zwT/kxnZxW/fmn/LPasc/i/S9HTdXsoKJ4/1scVrQ5rHAaNcjmZZi0mBNJAlodViyptqDGoIFRK0Fn0sEXT+OLd/0Zh392P7I+JSB47Nkh+OJpbDtwEl+86894Zl8XtPV25CbDSrveL3F3AADy+a3QaK7CfFyy6YMyAIgxgGyVDhACfnJMmRhloxlmq4sLv3Lj1fEAAGXP366XYNQCRq2EWqMW5zitsOqk8ufPhV4w+1k8oMaqU0X8o/EkbBYTjwmoBpahGLxhvjzT+g1VRQtBsRYy/IaPTSpmJfP1DQYz0ukE9/WPh9TbS9uw9B/LADCtXhoT2LNnD1svDw0NSUNDSopnib0RvowPHrsHg+FhrlXF/oPhYcVfL1ytqC7O/fd/dv9yQT3m/zM3YK70YDKVxZkzSqDPZrVifLz44hQm5KVugc1qhdutuAzHu44jXXiDbTKhuIkms0m1LK4rxWQ2YWx49v0VOd4zNmtdJA1+/y/f/vV5hc62/FZ0Llc+d35i9vYP+07gBz/cA/94EE/ueEMV/WeTQ0OTC/fe04nvfvkFaOvt2HbgJJ7c8QZuvnQNXvj7EST3jRRE5ydI7htBYipa9ljKuQAiTPjBzPzCRIASiwBCTGA4rFiOjXbFVZbjSeRlGQadBpABbzKHQCqOaoMGdp0GwVgCMgCTToMKjVSsA8ilcmhtdvHgXzSeRKPLxvP9jS4bhr1R1f+pWBZuh7XokxXMsolIBg1VetUEwNYZDXoM+mJoqNKjd8iPFa0enucVffxKS/kBwchkJUxFYvjxn7tm5fnFmAD7v2fPHqmhoUGemJjg5heLAZTm2cXgG/vf7T0NfVyHjKUocKz9P7P/e+76Ow/oMfOeCbgvkODbFtQZ4KkGTxGyiYPVATAff9/rryv3XxD+413H+T6Z389iByvPW1X2/oTCIRw5egTnrz5/3jqB8X2/Pqv7/417q+YV/ujJx+b9Htvyx5D1PcKFe6LfizqLAVP5HGrdDuQmwzz/n/U9gi/e9WfoTDo8+P33Q7fse/gfm68HqwFg/CO1AOlXmmT9qvPmFn5hWZwAzFYXTrwaw4mHIpAhI5DKQ6+R4DRqkc7lEZmRoZWUVKBWArKyUitQWSEhJwPJnAwZBZ1iNhmRQGrWwYnaH0JMwGYxYXgkAlu1BaG0BnMhmv7MAhBNPdZ3Oj7DswTs/3Q8o0ohmo16JFIZ/h8FTVAu/VdO25daCipXoST9Vk7bBnp9qgwBE9Zy6bs5+wsZgnfSX8wQsP7vE9KAKCn+QUHL1znNaG0AeiZmpwJF4WdpP7fbg/HxMZVF0HO6B7bC04wsG/Dyyy+jr79v1stSxFRgtb0aoXCobI1ALBGDVrj/X/3CRpTyhQeex48e2DJrHbv/v/3YKHQaIC8D1QYtRuNZdHxeuQZM83cdVM4r9pQNY5E4TDoJNRZFuC7frpj7l69djm0HTuLHf3wJWd8jOPbsELafGcPla5fz2AArDKp1O/CDH+7Bvfd8iQu8Tq9o4GymfDDz7TKX8KMg9ImYV8kEFNZHMnnoNIq5X23QYiSehSQBVp0Eg0ZCNCvDqpPgtCrfNxaJw6yTsKBKOV7uAjB/H4KpzyoAUWYy4De4UAcQSRfTfuDpnQQMBrMqQMhcANZXmf31qui+CIsFiJMAmG8YiZVN/7EJgU0E5QqFyrkKogmuj+u4md1at0yVIRAr8t52/+Nn11/MEIj9F9QZuNAz7V8aADzXI+FAvwxfQBk0JqOOpwZbW1qx7aWXuNAz8x4FLR+NxWCzWmGzWhGNxRCJRHic4Prrr8ebJ97kAi/WAYipPpYCtJqtvNyVtSu9/6WI91+E3X+nUcmDZ3IysnkZ5zitAMqb4N5oAgatkh/vm4rBopN4cM8XT+PmS9dw4d92QHlM/Ml+L4D7ser6xXydfzyIWrejEAM4Hzq9BQZ9cZDPNQnMVQiEQAgwmovC7qxW0n+B0KzvMC9ugxxLIxHzIp1C2fOPpVKYycnIyzJcJi3yslInoNdKs85fBwCJZKpsgA+FNCD7eYxcKgejwQjEYrNSh6KQFzV/+ZsXSQPmwu4On1S+vcJcIdQBFGMA4rZ0WrlAM4kZHjsIBCRV+m/Pnj2SqO31ev3brghs87Sg23ta5Zfr9XpF2AQtN1dF37z9cXb9FwvXT+wfScgq375U+KvMEt4ck2cFC1mhENMvzOdnmt7t9qh8fzYhrO1Yy7MBx7uOI5lKqnL/ENKCDJYJKC0CspqtOCDc/3L0Ds0uUBubjPD7P5lUSl1tOuUaDIfjwMMa2PUaoODzdz2kgQaAtQIIpBWFZS6kx1g1X0OTi/v2DU0ufPm774Ou7nZ85ysf521YXUCNRhn7OpMOuqxa+MXPpcxVCJSIeWGGiws/mxTELEAi5oV5ceElHoJVMJnMzj5/AHaWDkzkIElKuk8rzT5/ndthRd9o4Z3osSwv8GEFQhAsAgA8RsACgSwNyDQzCwSWlv2iMNtnBEMilNZg05p6TAbjqKmyCr6gMqCmIjFVHcBkEKh3WFT14X/c+7okmvrltD3mKBRqaGiQmU/NTG3ulwtluQDQMTHBa/eZEIo++Vv2/+TZ9T/9vzvK9p9L+FkqENDPWi+6DEzrM2FnRT9ivf/mzZt5bIAJPuuHEpOfCXslKhFGmKcJyxUFpZNpXLDcze9/OS5Y7p61TowbVfiUR4sD6TwkCVhgVtLVI8LPczkMGqRyMjQS0OYovJMvllDKYk161LoduLdQAPTkjjfgHw9CV3c7ULVMtb6hycXz/9/98gvIJrPA/KEKFUzrl0sDlhN+Fu1PQDH7xfSg2eqCwRhDhSYz5/nn8kpGwKyb5/wh1AEwK8BmMWEqloXWqOVuAUoKhtiEID7YM+hT6rOVPH95k47B0oDT8Rlu5rHADgTTTxwcZqOeB4pSBQuzvb19lqlfLgVYrlDI51O0rGhql/PLSyvy2jwtSKfTXEv/M/szRA0vVvmxLIDNqp9lBaAQAxCFnbkAYsoPQlyAuQesFNhsUibo6eQ0Kk2ViuZPApWmSr4Pg8nAJwE2EfCiIOH+f/NHO1X3nymVb/5oJ1DyjAm7/4sqJMgyUFcocY0lU0hl86iqKMamYjN5mHQS9FoNxiKKhqwyaNFqNSPptuHeezqhW/Y9XHCnUgT0+f95Bb7zlY9z4d924CR0Jh3uvacTqFoGHW7H5WuVSYGZ+0zzpzPpfzgOoItkITvV0X6x9NdsdXGfn1kFSowgBts855/JyQhnZOTluc9fJwq4mPZTLICcMhEIBUClTw7yvlVW1BRuktlYtARQiOiKhTylsIIhs7FY4MGeG1hSZ+U3n7UTOXSoi/v0c6UABwYGMDExwS0Ft9stsycIxej7XH75wMCASlPLsqw8wVenjt7/M/oDxQd/SoVfTP+xOIG4zlMNODdvVgk7y/+LKT8ILsLmzZt5KTAAZFGsuBPNfvZ5cHRw9ogvZghhP8v7b9JpIRdKXIPJGdgNWmTySgScUanXIpDKQUIOZp0EnQYIpnLwJuIAbDj27BAuuLOX+/91FgMm+r34yhf/qmj5govw3S+/gMvXqsuEkVD7/O8kCJit0gH9vTy1N0v4BcFnFYGS1YB0Kj7v+dv0Giy0mxBNpuY8f13pwYiWQKmfzywFRjSeBBxW7OqaUFkCb/U4cF21lvv4vUP+Yr2/UBPA4gGDvhiPCYjPAjBEn35wcBBLly5VaUsxHlCuUEiMvpfrv8TZqNLU80Xv/xn9ReFHSZkvhNx/aT0AywrsLCn5ZZMAE3j2HwWtX1VVxYOA4+NjiCcSKAerAwgHlDr/uWoBzvb+n4kpvmydUYtENg9vIgedBnAIY3cqnUNlhQSDVgNvUvGJawvBs2jhQZ9V1xeDf1P5HM8GfPfLL2Aqn4N/PIhsMsvjATqTDrVuB3b94u0/+luO0z1KPCWdisNgtPDPDIOxEFdJicsx3uZMbGbO89dqFI2flTHn+UunB4dkfYUOyVQaGo0GVTYl4jvu9UGr0aDGXgWtRouhsTFU6HRwVCuPPQVDYeRyOYQevZgfbN9oEs0LTKplncmAxY6iOTYUzCObTKN5gQl9o0n0NH72rH4f3ZG4GnVOFxxVLgQjyizpC3hR53Th/R2dWNupDNDf/cmCielenOrv4u2PHn0Dl9+lgd1mRzgaht02z+/OC9vZ51O9YWy6Yh1kWYZGo4Esy5AkCfl8HprC25VZGa9UeIGKuCzLMsLT02fV/+daO2RZqXJjlC7Px183Xsj3lcvl+H5KjyOfz0OSJNV2WZaRjIfPSgCIfy66KpsV+go9FrkVUyszM4OZmSxMBgNkWYY3EEQ2m4XFZEKFToexSS/0FRUwm4yoqKhApVst8ADQWLKu0a0kCIfHk8gm03jv2hq+jb2zbK53npV7S4r44wrnLFKEuaFSCZaJAv7Xg3uw57Sy7cVdvwcALFzigaNKMasMNh3stkp0vdmLRDINQPnNNrOpGMkNhgJwVDsBAN3JUUxNRVFTY4PZ5MeJk8fx3ssv5sIgCVLHBFVcXyrM4vZ33n9+YX+r7RqNBrlcDlqtFpIk8WU2KYnHUHoc8hw/A0+8e9BV2WzQSBLGJr3QarVwOR3QSBKMRgOSyRTcdXUw6CuQKrw6y+2qgyRJiCeSyOZyODmeROPqCwtftxN3fDcEIISff7kajasvRN/oTgyPJ3HHd0PY+mM3+kaTGOZ9dsLhcMDhcOD5yIcREX4ffqltN/8xA/FHDYYrvgW94SjWtwWwe/cB+AJeOKpcODGyG76AYgGwCSEY8eJUfxcazlcmB4NNh/MWrseJkd2zLoQo9IxEMg2T0YZFC2sx7o+h0mji7RJJtenNhFhEFNi88L7F0uX/iv7lEL9O/CxJxWWm2dkkwARfXM+OjW1j+5ferplB/LdFE4lGMe7zocZeBWe1HeNeHyZ8fmSzWbicDkwGAvAFp2DU62HU6xEIhXBmfBwWswlmk1HR+j7lLbG6gnC4HLnCRKDAPl/1+XFu+gNA8wITenoGEQwGcUvzdmyy9GBL1TPIoBFtbW2YqL0BhjW/xFVXvQcdHSuwfv1a3LF5O27tCMDv9xd/Fz3i5Vo9Hc3i6NE3VBPCiZHdMNh0eM/5H8TSepm3rXO6EI4qPuroWAA6owmLFtZCZzRxATebDOg+PYpsKolsKgmd0cTXM0QNzoRWU9CmKAgZaydJEiTh839Ff5FSQRfXSVJxHfvMvoO5IPl8XuWSMIHXarV8HWtPvPvR6Sv0yOZyGPf5UWm1oKbaDsgyBkZG4Q0EYbNYYDDoMTrpRSqdRuMCD6wWC04PDmEmK2QCfF34zmMRuBxKVNjlyPGJgS8XJoN7bzLybczkZy8yDASmccf6w9i9+wBuXb8WwGP8hYbl3tXPXIDOlmYEI16MRMdgsOm48DN3wBfw4sTIbkxMu3CqvwvpaBYLl3hgt9lxBn4s8DiRTSVxZiTJzf6KilrI2hjMosYXJgYIgiMKEgDkCxqzVLNLkgRRz59t/9I5oFwsYD5LnWlyti8m8KLGZ9YBayv2Id7d6CZ8PmRzOZhNRlRXVmJ4fAKJZBImoxH6Ch1msjmMe31KcNBiweDIKMxGIyRJQqXV+g/vkE0EKMQKrrrqPYDwCzwA8HjfJqQMF6DV/xJvuz3einDvGly68GG+rrV1CRx6xdxf2xnHntMuYEkxCAgA5y1cj6X1ykANRrwIRrxIR7PCJFGp0vYAYDLalHXJUZhNBlUcgLVNJNOw2xsUISkIpSwILQrCnM/nuSSy7ZBlaArm9tn2L0X0+UuFv5x1oC28l59p/nJBRybsbHJg7ckKePeja2tSfmEnnclgJpuFzWKGzWJGLp+HvqICNosF+ooKTMdiiMUTOLe58JNViSTSM/MX+wyPJ8uuf2pbnAcCUdDsgcA0jifvR3tnI64t/D78X08Oo9NW+OGFRddi2fp62Ee3q37YoPN/NGNtZ+G97pXL0FC5DCeg9PEFvDiBotavcyqWgMGmZD/PaVoJYEhlzuuMJiCZhtlk4Oa+q2EhpFyhGAl+JJJpJFNRhMMTitlccn6iaS4VbG2VVhWE9+z7zx/kK91W2j6Xy0Gj0XBNz/YpxgGYa4DChMGOgyyAdz+6M+NKgG2RWym5zOdl5PI5mI1GyACGRpX0n8vpQJ2jBtOxGGQZsJhN0OvVdZBbf3sFbvnMCwCAx7+6kE8A4npO3UrA1wW/349nh65A+5rVuD7+IGrNtcAo0GEGOjoAv1+poW8zPwaMggs/8//FSP+rR/6kfLXTpQT7sJunB5krgMLEcE7TSpzq70JriQUwHVJiAooFoAh6MgGYzIplYDYZ+F8yMTs9p1zDHDQa7azIPkqCfeUi/P94fxQ+F9vMNymUugil31maEhQFXZwkxHgA8e5F57BXQ4aM7v4BGA0GeOpdSKZyGB6fgF6nQ0XhzxsIIpFKwVltRzabw6TfP3sA+Lrw+EPvA3xdQqR/f3F9oQ0TfhR8+fblyu/DT24Pcs3udFZiR/QjuH7xS3g+8mHkh5TXLr9/sZ/HDZzOSu7rszTgOU0r0VC5DEvrZUxMK8LP2kAQ/obKZTgF5RjMJgP395OCuc+26RoUS8Bdq1gB44W3I4fDyrvfJEFDlxPw0jQaSgT+bPsD5QX+7dQDiPsT3YFS856Z/+JxkAvw7kfjn5rCdDQGi9kMt6sO3f0DGJmYhMlggM1qRS6fh9ViweIFHpzb3IR8XkalzYrWpUvA3AfGVZ8fxyvP78RVny88P+jrwh3fDWF4PInho/tx1U0v4ZUDU7jqpqJvHwhMo8P8GOyj/4a2tjY4nZWqH998PvJhnOdu5D8QCQDDtV/C9HQMgcA09/VPjOzmgn1iZDf2nO7Dqf4ujAyOIR3NcgugzuniE4TiAihEppVIv6PaiUQyrUrzTYfCmA6FcWbEjzMjfkg5K7KponsjCmypD68y9fN5la9dLq/+TvoXj0N9c8uZ/6xNMUCorMjn88jlcvz7xXNjQl/qEpAF8O5H56l3QZIkpNMZzMxksaK1BdlsFunMDHL5HBo9buTzeYxNemE0GmAyGpFIJjHu9aG6qvjABxP6H/xWqVl84LEAvEHtrM9PbYsDKJZpsko/Vg24I/oRXGp7GsFgEHd0HMbPX94EuIFlLfXoMAfQ3a1YDH2+63HV4ilAedcDz/2Lmp8F+5jwMytBzAa0QjkH0edvK+T9mTsAAJWFCshsKomZmWI2QlMSlZ8rl4+SiD+Pup9l/1LKVQUyylkDTIuL3y0G/VCYHFgMgIJ//2+hGxwZhVarhaPwW2dnxschQYLTUQMZMgZHRqHRaKDVaGDVWjAyoZi9VTYb9BXqunMxwl+6XPr5lm+O4PGvKm9Q9fv9+OvQOYXfhw+jraONr7904cNoM7dx/9/hcKC+pR7AtfD7H0SdIPwM9tln86qEX8kGKNtY2TAKNQAsDQgAZ0aU/+KkwLaxZe+E8hv2TL7EAhqRuar7mMCdbX9127e2AkrXiyW+pW4GCxCKlkpp2pJ4d6MxGQyo0GkxMjGBMa8XDXV1WNBQj+HRMQyOjKLKZoXbVQeb1QKtVoPzWpbhvJZlqLRaMeZVhGh4PImtP3ZzLc/9fQAP3OpU7VBcZkHCYDCI1vRW3LG5H3ds7sfPX27iOf890fU4mLgVBxO38nLgZx7fD7Bf5w14uXB/6INxXvvfULmMR/1P9XfhxMhuDExKeHHX73GqvwvnLVzP3YcFHid0RhP/q6hQ3kWfSKa5+T86FkAimUY2lYS71gpXgzJ5MVNYrJ0XBUbU9KLQsH5n23++4J9o8pdSblupaS8WKrFMgZgOJBfg3Y+u2l6FfD6PhQ0NkCQJM9ksEskUah01SKXS8AaCyOdlWC1mGPV6TPj9ioVQbce5zU0o/ZXzx7+6kAf4Hv/qQrxyYIpr+lu+OYK/v57hy68cmELPSPFx0a1bX0Xtxqfx4Vvq8dzOJdhS9QxWLr+G/z78HZvb0N3djTs2bwcA7N59AK3mZdyk33Ma6Gxpxou7fs9TfazgB0JFYJ3TxV0FQHnPG9Pwiu9fNP1ZirCyyQ4pZ0VkehTdp0dnVQLOFThj5jPTrhpJ+SEHUYOfbX/MEfBjFsFc28R9FL9H7WKw4xInBpYhICvg3Y/OYjJBlmUEQiHMzGRR56hBKpOGTqtDjd0IT70LmZkZjHuVl09U2qzQV1RgwudHKpPBwIiWP+B97QYL1+ofvdyCVw4o7z8bHk+ibzSJj15uwcCIIvjNC0wYGNHy3y5nGv/58WEAQD50FLXNtQh2fwl2cxvu2FysFmRt169fC+mMS/UMwMCkxIXcF/Bi4RIP3t/Rib8e3DPrKcGByWUAhmbV9Yv+PiObSiKRVCYGUfhFoRUFWvSjRU2eFwTrv6L/W0f52XfPHRsQYcJebjJCiVvwdp5HIP57o+vuH4Ber8cidwOi8TgGR8dg1OvRUFcLrVaLCb8fMzMzqLFXwWQ0Ymh0DBqNBgsb6qERRpRS36+d9UiwOEEon9XtRYLBILY4nkGtuRYdHerqQOb/B4NB/oSg3+9HelBd+otCHQD7z4R9z2ll3cjgGP6KPQA68eKu32NFfQJTU1Ge0psLu135BeTSdqIglz4+KwpvqUCJkfWz6S/W+YtCPtfnYv/iZ3E/EFJ+pQ8GlU5I5AIQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBDEf/z8RVzsdM+UfvgAAAABJRU5ErkJggg==";var vu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAkFBMVEUAAAAAAAEAAQIBAgMAAQMBAgQBAgUCAwYBAgYCAwcDBAgDBQkEBgoDBQoEBgsFBw0FCA4GCRAHChIHCxMEBgwIDBQIDBUJDRcHChEKDxoLEBsKDxsIDBYJDRgMER4MEh8NEyAKDhkLEBwOFCIOFCMOFSQPFiYPFicQFyjZ5P+Ql6VQVmZfZ3qvuMx0fZMPFSVUzqJUAAABHElEQVR42oWTWW7DMAxEh4tQ5f4X7V/ciqQC0k4EOB8aLzA8DxotJOEjwtK8/aUbMdeb3k9e9PYn8iqErptK+Z1eqpCJ5fKJ4LTjYtJFucyJIJV2RDGYBXDpzLgSonQCRMzC3YjkivA59QiPHINQvnTrQzKkArwdengRhPKF+3hQSAHO89mO8CKIwJIAPxq5FmAyxzPCk6gZiCiz/jRvV8SQ8WcR5p4jkCSgrNoaAJpMxzALS8BPQJVVWhMhMUDw72O4hdkFqAq3BJjE1FqMBEa42QeQDBBSuBjDfQwz/wZ4ggQTtoBbhAL4jliT7E4AO90muZbZgUkAbsu8bxT679qo/VbvDmt73NuC2Zfctmh3Zb9tnH3r7Zt31/4v6PpqPDT+u7kAAAAASUVORK5CYII=";var yu="data:image/png;base64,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";var Mu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAQCAYAAACRBXRYAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAHdElNRQfqDBAAARWaJP1wAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEyLTE1VDIzOjU5OjU5KzAwOjAwnt9zzAAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNS0xMi0wOVQxNToyMzowNCswMDowMD3UblMAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTItMTZUMDA6MDE6MjErMDA6MDCWUV32AAACcElEQVRo3u2YUZLDIAhAaWavZY7il7cyXxylB5P9KTssg0ZId5N2yowfSXjEGAQEiOj2GZ+hR0qJiOhWayXrub7P+j2er/V9OPtDP6P/86NslGc2pUQ9B+vZrrVShP+CjwxlXdd2v9+XKLeuawMA8NjIOYf5nLP7/azLLAAAIkIpBZjnZ3Juxho1L//WDhh1HsnLn+IRXugIX0pZAKB5eMPRurxeF57riH/MCUopCyI2ae8Qf3a6+Ys0xHyvfvHyvfrmCN+zIVOVh6+1EqdBi5f61nWUlyk3wv9ZBDwafZ4hvOvkXDzzYl5/1ygqSfsRPvp+1pXRRfIyNes0nXMO8zrCefmXScGeWoh15cfrWmSWtXjLMTzvP4NHREDEpvgGhqN7+N4mmeVvRHQbfUg0im3b1hARuBD22tG83ml7LDwKYQ+vo8vVeL6+Ei8DQ+j9ozpG5vTIYD5ai/03r/U8vKX3bH5kx6oZNT/6l1Fe1n5ePqVEu4eQI4X8sw4Tr8D31mmW7/XJIryci+RHAcXL9+bp4WuttJvOZlLeSKJtjFcTuU5WHbknuk8mn83YkzwigsWXUhb9P6w+3R6vDxJRvpSyDGvAs0VONMLCZNHeY6/CgzMQWDw7ha7BZK09y8ua/ih/6VNw1Pkg+OM0C6KjPytWIX6U3zvA6TZThzejqG4Mz/DyeZRnJ720Ax5J/09kXenU2DRttgvQifhNRhTLzk6b5hdvbQYvr9c2yDcAgEun4HeRbdvabPvI0uO2Egw2lm498f3ZiCpbJSAc3eLB2AhR/tIR8F1kNhr39GZ43VxmsSKSxQu9NrD9w1tRPcJ/A/sae4EqwpUPAAAAAElFTkSuQmCC";var Su="data:image/png;base64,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";var bu="data:image/png;base64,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";var Eu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAIfUlEQVR4Xu2avYudRRSH1y6KNoKx8DPgBr/AwkCwCcZGQRCLYKdFCg0oWoiCrGIjmAhaqIjpjKCxSZcoGMs0Qv6FNJb5J648895n9rez77z37ubumg8PHObMnHNmzu/Mmbnvfe9dW1tAb7/5xuy1V16cvXD0uS3MGDrlMUZXJ+oTNl3+5v5Dsz/uXptdfejA7J8jj5SWPoyuzrJX9Mn77xSgLTjG0KUMf7nxcWn1qRP1aRvo5F/uPlgT0CYBXZ1lr0ggCTLHHFdux+pEfSpAk9oEJPjrLz+9vwkQiOBzh9u2rY6dJmBMzvIHPG1WQZ1lryhBCr4FznibAMfqRH3aBrqXgEzCviVAYAIW9NgR8ILMsQqzT9tAp+wdMAZ+X+6ABJycIG0fffj+wrtJQI/zEhT8viYgwSRnYhzLBKirMPu0DXSyH4MmIcHv9GPwh6++KHHVAYiB3MmUBTKVgJR7/iTC4yGbuKkdTuDtERiz0U5dzq3OTxFt1k5vfFSDNPCUE1Ryq8MnZVrmzvlb8OgMsA1cZpevXLkyu3btWrkbrl+/XmTG0KVtby7HR++QNrg2SDn7Y7opf+QxRteCBlSCBnACHxszGZkQQTOWibECGEO3ZiBjbKCeR3fcfgIZ42X0gu4BZjzXx8/+lE8mwyRYAYJHV+8APreTXSwXbFn9In/kMUbXA1AvqU1q199CU8k4vXaggGXnYWTGyjrsAsEQNLfkL2e/La0gDBQ7F3dX1fd8rQBkzjs67wX1E4Arxe1dGJmxajBCmRCTwM7DgkdXj4BgkhlXR3vvPXcVzrEpXxMwZqO+RjxB2CdgZMbsLyIScebMmVIZyrRF2V5YyQkAHvucn/LNC3GM0c1jXEgJeCfgk5aptpqQLFVLF2DVsEMbLx2evbp+cHby+UOF6dMyVuUnBr3txvH1alsn6hA2v3393uz7D0/Mjjxw35ZqgqvhbumZpw6VidxJgHu2l8l8Ak4WIHMKGv7xxLM1Acsk+OyJZ2efvXW8JsHNMRHVcLd0owkQKG2yY8zJ/O4+jOyadaIOOQ9JIAErr4A8AoLeyRHI3RZgVgXzwaxz6LEHa+t4nahDzMU8znnDFUAA7DqM3CYAZmKYMRkbbAkkAS5KQOrlMR9BwpR9a5+2VIJ3AozMEcGmAu1RWWxegrJJELjj2cfGAAxY2eBawGO26hgTQAIUvH76cnfY5zjA9k0AvhVojzZeWt9yBhMgpWmZYicPQQ9yBmWiCObd14/OThx7sjAyY+oTjL6ALBdiU1EXPzhaZXWCN17YOWAS8OfPnxffCrRHYwngPNH3aDCGHRkddmSQhyQMu+cZhE0Cgbg77fwJyCQkq7cCaFPnOsnqb7gCPOMmgIDbBFx8/2hpDciLyETgT+XkcVKPbYIGILvKjtFaCepcoze/lQpwwetbgfZoLAEsYunDjLUJsGVBg0t/gSq3enwMeAh284jBjDk390LOpZzzET/AEzy+FWiPWIwECNaMtjvIpCZAGV8WZCGDkVv/Vo+PAQPUoyK7ky3Q7DNvrkNcMBVEi20F2iMMSQBZlf1sdQEmwsbdUcaXpzjAaGtAlqVsImR8TChAubSuXvqutDBjrHHp/E+FL1+4sE1u42XXPTLaVKA9AsyiDCObKLgAnyfCG9ldELzPFd4jJkHGh3vEuyTvlKwygPEkaqss6NQzJ6yO8Qq0R5wvH3icEJlEmABkgksGPL5WQCbOJLQVoL5NdIK2utwY7NhJW2XA9eZDp30F2iMBm0UzR+uE6N15g/RiKv35HZCBkDh32ypqA13GnlawtMppn0lOf2wr0B6xiMANyGpgEgMxGBidVUICcmFYW/vOYX8n9rSuRWts+uiXLTpjrEBvNzr5/OMVnOBvN4yTxN2jbEXYvyPIz3rA7nkFeO5upsz6FomY7sgKMAHyzbQ5KyVKvXbmBGAfwOCqaGjM95aj3z88VkGw67DgF4FJ31uWeEIkeJ8U4WXAQ/re0jSc9c3P/GUJn/yovKPojgYP3RaXn+Q3wHwf8Pfly5Pf9NK+Dv5Pe0R7nWWe8VnDVnnqqy467evgTogJln30nQpkFcRzvu8AaJWnvv35tXjXsd2Mz/5Jyzz7L7uBKyeTxy7w0oOdoM/4oqAh3jT5RpgXnMyz+aLj1EJ/KJ8b9LW/58Rilqg/qgB+2WMleF6N8yQn8NOfLv+GJx+AWH+ZdVdGq0gA4Hnk3U0F+EXJ/koqwBKuAxOELczCuzkCAud5n3anFVD897MCCMpdF3wmAPa3gXwZalI887BfdjIBMsdB2V+T8E3g1X8/vwMAPMvUvkDlfK2uDluA+nMYMkwJY2e/gJr/gAqbAHQmAGr9q2JO+teBVZA/lAAq38+3CfEHD3kAhTz8lKWtSSFQd9wk8OsxzE9nJABdDSSo+s/fHzjO+4GVvyMYSnO9BG6pA5jz3kuAPn7HR59sEtDBlj8tbAWgq4E01Pozpr82K6EhuPUCOBPAGe8lIH8PBEjvlx0uP1gwVgSySaiBLCC/IsO7eb/QJRNAwAIAzLIVABD0ANXeW98EIHPhkQg4k1AD2QGtNAmAIBhA5A7mjsJtAixN2vRz901EmxgYn95Ftyyt7DIEEODYcQH4EZcfi9gQMKzPkJDDm/afflT40vlzs7/K9/lz22T7wzzjlyDfAn1nAOe7hOxXhxshgbFD23dw64+q2Aocn9Kf/7/oV54U5wkwGYw53rbY4FsD+a/Iss4KQM4KQIY5x+Usx3HI0jZRgKTvjitniw22Y7h57CYGd1w528mvygQ9aRDkTgJQAPqbAORMiEnAl7Pf+xSwApSzxQbbGkiQ/qwLK2eLTXVoiSAJuA5MEJORURgZ1t9xgds3GQaS7TDf5rP/MM+pLS06ZGxrIEGuWQcaMhY6/wLfKvDFhGJFLAAAAABJRU5ErkJggg==";var Au="data:image/png;base64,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";var Tu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAE8ElEQVR4Xu1ZsW4kRRScOyHkSwiQOAnQBYAjMiTEL/ATiBCR8RtnAkIiCAhISfkBJyASILUTRML+AxpUrauncu3r7e7ZnfUYuaSS1++9efOqunvGtzdNDTx97aP5GEajOlBT5Tdvvjf//Gyaf3v3Yv7r4xflJ34HkYsua8EFZXzxy78pkYtGdeyJVv747HkY4CYgF13Wgot1umhnNKqjCFW4ASp+9+mH2zXgna+uCpcakH3W7Q/x+Km7ILqsBV9xp4pd2wA1YZMGqPBTGcBnQCb+f/UMoGCnPgQpflMG+DFQIhfrXMeeaCVfgzRBxZ/kNehn+tw8tMIq3I9AVsM65rQ3c3yLsObeDeCAPjiJVb6+vp5vb2/Ls2G325XPiCGntbVejKfPkHOvuN/PRUOUioZgFZ7FaIYaQtGIqTHcAYghd+8GUHRNMOJxXg2HrlEzaAJ3AMUjt2eAPsAy4j3vMbB1XY01AaGyE4fMeDldFLFYeRCfESv38YFqQiicf+x4vnZdi0sFt6CG0ASsPEjxyHUZQNHO1nU9jImnaXry5P2jjch6wIirq6uyM/gZP0vSByJVDMU5s9pRvpoxAAGZiBZ6ruvabb7K0+tv32UDHMTNYtz7O6NRBWqe9o+CY4Eh7jReYACvpSj+TgP4u/PRgK3sAK5cGWjBDnhQR4ADL6WeSRJx39612iX1PYwVaYFCltJvTCI3Iqa3by9DYAt+41H6jZU9NWsxBLbggpQ4862Y33grDIEtqBini81iLjiLRW76oCumOX82kNnrVGMhsAUV43SxWWxv6CQWuURsFtOciyQfDXjcAY9H4OCxiDPegp5np5/3LLZ3bpNY5JLznsU05yJJiM3IfAhswv/UNapY0ON7QyexyCVis5jmXDioQp3Mhb4mEtFKFQ96fm/oMxjgojOGvmPx2cuvZ2UkKvjz6d/zxfPPg9PlTeG3b/wwf/HJW83rW0B/8td/dvNPv/9RGAWnxhIDIDYCxOXNKgaQUXBqbN2Aze4A3f5rHoHVd0ALEKWEUIrHZx34y+++v1MLIoYcasvREdNAvZ6MWsflTbk3aiJ2bmTiuU0h1udBjKuoIkEKdcYD1oAcTYjgucEhVThZXqMG3caZERSrjB1ioGlZbjX4lubgLp4GeL2LV6JPiBXS5BjiFXjvLHc2YAAXQvbuACXFOos5CWhCBM4NiHQRZGZAq54rStE9Alv5JrhlIzCITFQmHmCtHxc1oFf4ycABlpowYgCAXEbkvA/I62roqUmh7oP8PQoGAAHsQzFLwB5OnTOLRYMWKDJrSGqNMxol0JVcCp+lNRPz0aAFbzzKaLQS/H6gCnUyFw1a8AajjEYrwe/Xy2hwLEb/NehfUfkXKFFYgX65suQLDjVBj0UUjGLUAB36vg1QM2LAUTxkA+5lB2zpCJxkB7TAV91S6pkfYQxg4Kq3GBccCxc0ShfWyxjAoKsOUrDH44Jj4YJG6cJ6GQNU4IJPLpxwQXjVeazG7P8VehkDNLCacCIT5bEaUauvTb46PeYsr9etIBPlsRo3a8DIkzIT5bEaz2HA8BHgE/OhG0DhzhCawV8ZPTshW1WP1XiKHeACdf4a72iiyEMXao0zE+WxGlHrfzmOGuDzgD6/EzW8fs/BUWaiDtHrXBwFesxzh+Y/ZAJzvD5tMMJRA5wusJfHzs/r/wN1BBmKDKOVcgAAAABJRU5ErkJggg==";var wu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAFr0lEQVR4Xu1aPW9cRRTdMnFJQYMoQhWloogltEiWI0UOCPEr+AEIqlRpaDBI/AK3/AXzB1xFREIiVGgbZIK0cUEQEgVIi87wzvi+8+6dmf14u2uRIx3P7L135s05b/Z92J5MKvji5KNFiZ/ff2/x+P3j3No+2jxRDNSE/OaNO4vvbk8W3791a/HL/bdTi88gcpjAO44XWwkQ+eTBSRb3eHqUWsSQU9HazxPFyGI9fnv7zWyAmoBcnmUsUCREWSKWdsDhdJCzzBPFSEIt1AArfv7o3vYN4A6gKPR1B0TMMmNkA7y+3f4Qj9bugjzLWKjtAApdXM6u+ftvoxhgTdiqAaUdgM8U3ePlLOWyzBgD0bbPa4Anfm+uAZEBy+yAiPYiSPFbNwBnOmJxBxxOIaKGgWhL3gZpghW/kdugCto2S2fYCtevgFfDOubs3MzxLsKaZMDXj/4Tjtb2W82ojS/luUBdOImzfHFxsZjNZunaMJ/PUx8x5GxtNBfj7jXkk3fuFRfYwmg85rZk3sZUNERZ0RBshXsxmmENoWjErDHcAYghN/n07ruhAFzpnxw/TO0/P/7QY8p1jMZjbs7P1vbRUnQkGHHU8ji2XxpjzaAJ3AEUj9wEV+roALyXP7hzNzFd7C5n+TPztfGlfCQA1yeOh6H2esU+8/hcMuPLya0kFmceRB+xdBw823MyHoB9Co0MIKPxfG8I850BFKzg/DkgKOWtITQBZx6keOTS7QJnBItBa/s8wN8v54u/nj3Ltzj0EWM+Go+5S/Mzn1ctqOa795AcEHA8jDg9PU07g320aSx+YEFsbZ8TDO7xHZkvjj+cFvN5tQV4dV4sAo6F1u42xjwgUWIR6awUiDm4E5Qt8zvraR3XDJ1YWYQKVjrzKWvo1WMnNo5rRu8ADouwYvNX5bUB/R3QfX97NLEaBmMbx/nAlfHX7jGTcCYPiYW71B3QxQZ1FerxlmAbIFgNyLi68mlgF8lF4wr78sWLxZ+v/khEn1f9qJ6t7dvaFdgGiI/409OnLm2NJwhXdIhmHH3EmPfq0VoDGGPtCmyDFaNU4a0G4ClPDUCMea8ebbodHj/sxVi7AttgxShVuGcAzhgPyjOI53w1wL4bePUUTeGsZ+0KbIMVo1ThYxqQ2g8+vu7v0oCDg4NEFV4zgIy+AloXGjA92p4Buijw/Px8cXZ2Noh7NI+wWRBiaGkCWsZAOxYcGNCZYudegc3QgXkHaNyjZwC+wxBNftZd7EoGpLYzwMZYuwKboQNX3gEQSWqdl6MB+HqoAYzpPEuwGTpwKXoGaE2UpwEk7wI2pnMswWbowLXpmeDFSCuYv4NcUzy4GfB6YK4J+4Zx17XvBozx+4AeXhswwlegux704MUasbF1/X/x8/PnG3eQT4Fg1w/RPRz14MVGw6YNwC3Mika/u60VYZ4Ubyb4oNO9+PSAGPM52CGqzx/GhH2zU+pboPc2mCfCGcSfwqZH4cLTGXbyePxFyydBGxsdVoxShdcMILzFezGCObwLfHXy4e4N4MJUeKsB3vb1YoQ1IPevDUPrMUItv3+oGHDz4F3ovBhRMQCtxwi1/HjgVd4TW8oR1gADClJGqOX7sI+6SuegiVKTURNYywfoHdswQi3fhxWjdA6aKDWK9Cuw/KlDJ3wQ17mX4NZQE6zQhSpr0PrWcRHWHb9bA9Z93193PLDTHbCugHXHAzs1oFv8OgLWHV+FXWSPFnhqBLRmDW4X0Svz4H8H5P8HCBrQw9WVilqG20VkgL4n6LtCiah1hLVyP6Dib5wBuvhlBXjUuoiodc5sKzcDXfyyAjxqXUTUOsJauRno4rtFJeiClTqO5FOj1itR6whrZQlaq9wodPL0l2X8hVnjG+beQBdm3xvGZAlaq9wodPJ92AGDNQl70GTv0bdEHbdlllBbSw+aHAiNqOO2zAhcRxP+BZ+sdlMkVOL+AAAAAElFTkSuQmCC";var Ru="data:image/png;base64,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";var Cu="data:image/png;base64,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";var Iu="data:image/png;base64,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";var Pu="data:image/png;base64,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";var Lu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAEz0lEQVR4Xu1aO47UQBTcBLGLhJAAQYAIyFaIkAsQcQNOs+Rswi2IOAAX2HAlTrAS2nBSQCJBg8pMPdXU9HPbHns80rqkkvt9uvvVc9uzw3ByUsH9e8/X+zAWyoGclJ8fv1p/OztZX784Xd++fdlcYYOIxSpTwQX1ZSyUY0e08svZs2iANwGxWGUquCDwyaN3O76MsVCORqjCG6DiV+9fz9sAiP/962/aBPeHzBzRgNJYjz/E46qnIFaZCiqGdJHq9+bEQjl2RGcN0CbM2gAXrvTmhMwcO6J1zHdASfxs7wAVWGPIzBFiS9SXIMXfqQbwY5BNUPGjfAz6HWujH+8x2HaHVbg/AqUc5jGmazPGTxHmbDUgE/jwwZudFxx8njeELNALJ3GXr66u1jc3N827YbVaNWP4ENPcbC36i+8QFuICQYgEn55/iCbQT1/fRniTXTREqWgIVuElH5uhDaFo+LQxPAHwIZaeAIoEzz9+3RKsPvp1nYylJlN0Jhj+eF4NbXO0GWwCTwDFI1Z8B6hIEEWDFEybcW+C32WlxzIBoXID7FcaE23N+HRy2ojFnQcxhq/ZR4tRDj0BpbvcxkzwvtCGsAm48yDFI5Y2AFTBKlJ96ie7igej4gmBRlxeXjYng2Ncm6AXVGJJZMk3hJsaD4JOp83vNp93MhITuEBn6Z2BMXyIxUIJdK0+dXWGF6ebdNlICyxxacByAo7sEcCRd+IRqL3J+dy6X4kcfZzGYq02MJ7JGliksutneZs4xLShHh/KWm30h8AafGJm9yHF3/740xQ7RRPcRz+bEwJr8Im+aF9OLb5GagiBNSAZBar4UsHuc1v9EP39+mfThDEa4PPbbI5DYA0sGFfSi6bPbc1RMj60CX4zsvpKNschsAZM0C82auui5xdft23LUWrhzKGvRIoF9XFETPci22yOQ2ANmIA7hStJOxa9+O/TTTxHSVEqkGJKLDVBxWf1lWyOQ2ANSMYx1UW27I14+DDmJo0tRShdlIopsZaf1UeqzbpCYA2YgCOHK0lbF3WbOSxKWRPkbMvXvcg2m+MQWAMmZNRFSzboYmqCSmzL172UXovbIbAGThhKF1MTVGJbvu/XlSFwDEy28AiYvC4Vf2wNOEhdd74BesyO7QQc5BFYsGDBYBzjO+OgwF9mB91wwYIFg+DPqtuA+9yeEr6X2vx6TttzOwFva53oNsZuH/IN7/XQJtXuXRcmZNRFSzYYC00E3UvptbgdC3SBT6JdI/Onhu/ndTiZNwr6Luz/qKHzu6zB+WCfeSXsMzegRXRZ7Bgb0KXuFEsDetx94BhPQBQ3BfSZVfIdUKL+A2hf9v7xc2p4gUoILREx/f3PmcX0Z7MoYG54kVqs+zRGIX1ijOM6t+6AF8gi20Qwx31dYmQUMDdQDI+10n1qt8VqNsdz6w6gGH+xYUwfqbbme6xmcxwFzA0Ug1+NvUj+5EWqrT+Heaxmczy37gCKwVdSNoFFNj75/U9tjrvkus1xFDAG8C0qjA3cp7aOIRx2U1jy/wfcjnyJ4Up2mcv9AffB5hhQ22MN4PQk/cvPbYyZzwJBFcAcUm2Ou+S6zTFr8Thtj9P2+ZGgi9Cu0fPdrtHz3c6InH3q1/k7X3aUnuP2nKzV4vHM/gdRutdpYCJWzwAAAABJRU5ErkJggg==";var Du="data:image/png;base64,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";var Nu="data:image/png;base64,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";var Uu="data:image/png;base64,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";var Fu="data:image/png;base64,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";var Ou="data:image/png;base64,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";var Bu="data:image/png;base64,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";var No=Math.PI*2,{sin:$t,cos:Uo,abs:Mn,max:Rs,min:ws}=Math,Ln=(i,t=0,e=1)=>ws(e,Rs(t,i)),Mr=1.8*.9375/16,Lo=32*Mr,zu=1.05,ku=.22,e_=1.5,n_=24,oc=1,Fo=(i,t)=>{i.rz=-2.65+$t(t*9)*.32,i.rx=-.1,i.hz=.1},lc=(i,t)=>{i.y=Mn($t(t*5))*.75,i.rz=-2.6+$t(t*10)*.2,i.lz=2.6-$t(t*10)*.2},i_={wave(i,t){t%7<4.6?Fo(i,t):(i.hz=$t(t*1.6)*.08,i.roll=$t(t*1.6)*.03)},dance(i,t){let e=t*5.2;i.y=Mn($t(e))*.16,i.roll=$t(e)*.1,i.twist=$t(e)*.3,i.hz=-$t(e)*.16,i.rx=-1.5+$t(e)*.9,i.lx=-1.5-$t(e)*.9,i.rz=.25,i.lz=-.25,i.rl=Rs(0,$t(e))*-.45,i.ll=Rs(0,-$t(e))*-.45},flex(i,t){let e=t%8,n=2.15+$t(t*12)*.05;i.rz=e<2.4||e>4.8?-n:-.25,i.lz=e>2.4?n:.25,i.hy=e<2.4?-.7:e<4.8?.7:0,i.look=e<4.8?0:1,i.roll=e<2.4?.06:e<4.8?-.06:0},spin(i,t){let e=t%9;e<3.4?(i.spin=(e/3.4)**2*(3-2*e/3.4)*No*3,i.rz=-1.5,i.lz=1.5,i.look=0):e<5.6?(i.roll=$t(t*6)*.12*(5.6-e)/2.2,i.hz=$t(t*6+1)*.3*(5.6-e)/2.2,i.rz=-.5,i.lz=.5,i.look=0):e<7&&lc(i,t)},sneak(i,t,e){let n=t%6.4,s=e.side<0?n<2.6:n>2.2&&n<5;i.yaw=e.side<0?1:-1,i.look=.25,s&&$t(t*15)>0?(i.y=-.12,i.lean=.5,i.hx=-.4,i.rx=.25,i.lx=.25):n>5.2&&lc(i,t)},stargaze(i,t,e){i.y=-10*Mr,i.look=0,i.rl=-1.35+$t(t*2.2+e.phase)*.22,i.ll=-1.35-$t(t*2.2+e.phase)*.22,i.hx=-.38+$t(t*.5+e.phase)*.12,i.hy=$t(t*.37+e.phase)*.4,i.lean=-.12,i.rx=.35,i.lx=.35,i.rz=-.2,i.lz=.2,(t+e.phase*3)%11<2.6&&(i.rx=-2.3,i.rz=-.2,i.hy=0)},golem(i,t){let e=t%10;e<5?(i.rx=-1.45,i.hx=.12,i.look=.4):e<7.5&&(i.rx=-1.2-Mn($t(t*7))*1.2,i.lx=-1.2-Mn(Uo(t*7))*1.2,i.y=Mn($t(t*7))*.12)},walk(i,t,e){let{from:n,to:s,pace:r}=e,a=Mn(s-n)/r,o=2.4,c=(t+e.phase)%((a+o)*2),l=c>a+o,u=l?c-a-o:c,h=u<a,d=(s>n?1:-1)*(l?-1:1),m=Ln(u/a);if(i.at=n+(s-n)*(l?1-m:m),i.yaw=h?d*1.35:0,h){let g=$t(t*r*3.1+e.phase)*.75;i.rx=g,i.lx=-g,i.rl=-g,i.ll=g,i.y=Mn(g)*.07,i.look=.35}else u<a+1.7&&Fo(i,t)},throws(i,t,e,n){let s=(t+(e.side<0?0:2.4))%4.8,r=(t+(e.side<0?2.4:0))%4.8,a=e.side<0?"r":"l";i.yaw=-e.side*1.3-e.face,i.look=0;let o=s<.7?-2.7*Ts(s/.7):s<.95?-2.7+2*Ts((s-.7)/.25):-.7*(1-Ts(Ln((s-.95)/.5)));i[`${a}x`]=o,i.twist=-e.side*.3*(s<.7?-Ts(s/.7):s<.95?-1+2*Ts((s-.7)/.25):1-Ts(Ln((s-.95)/.5))),r>1.6&&r<1.95&&(i.lean=-.35,i.hx=-.3,i.rz=-.9,i.lz=.9),n.ball(e,e[a],(s-.84)/.76)},friends(i,t,e,n){let s=t%n_,r=e.side,a=r>0,o=r<0?"l":"r",c=r<0?"r":"l",l=-r,u=$t(t*2.4);if(i.x=r*oc,i.look=.35,i.closed=a&&t%3.7<.13,s<5)i[`${o}x`]=u*.45,i[`${o}z`]=l*.2,i.roll=-u*.05,i.hz=r*.2,i.look=.15,i.hy=-r*.35,i.y=Mn($t(t*2.4))*.06;else if(s<8.4){let h=(s-5.6)*4.6,d=s>5.6?Mn($t(h)):0;i.yaw=-r*1.5,i.look=0,i.y=d*.85,i.x=r*(oc-.02),i.rx=i.lx=s>5.6?-1.75-d*.5:-.3,i.hx=-.12,i.rl=-d*.35,i.ll=d*.35,s>5.6&&n.once(e,`five${Math.floor(h/Math.PI+.5)}`)&&a&&n.clap()}else if(s<14)i.yaw=-r*.95,i.x=r*.68,i.look=0,i.sway=$t(t*1.7)*.06,i.y=$t(t*2.6)*.03,i.closed=a,i[`${o}x`]=-.5,i[`${o}z`]=l*.35,i[`${c}x`]=-1.5,i[`${c}z`]=l*.5,i.hy=r*.6,i.hz=r*.24,i.hx=.06,a&&s>9.2&&n.every("heart",.42,()=>n.float("heart",e.pair,3.5));else if(s<21.6){let h=a&&s>15.6;i.closed=h||a&&s>14.9&&s<15.2,i.y=-10*Mr,i.x=r*.9,i.rl=-1.45,i.ll=-1.5,i.look=a?0:.1,i.yaw=0,i[`${c}x`]=-.55,a?(i.lean=h?.04+$t(t*1.5)*.02:0,i.roll=h?.13:0,i.hz=h?.5:$t(t*2)*.1,i.hx=h?.3:0,i.rx=-.5,i.lx=-.6,h&&n.every("z",1.1,()=>n.float("z",e,3.5))):(i.lz=1.25+(s>16?$t(t*3)*.07:0),i.lx=.3,i.hz=s>16?-.2:0,i.hy=s>17&&s<19.5?.75:.1,i.hx=.1,s>17&&n.every("soft",2,()=>n.float("heart",e,3.7)))}else i[`${c}z`]=r*(2.6+$t(t*9)*.3),i[`${o}z`]=l*.2,i.hz=r*.12,i.look=.8,i.y=s<22.2?Mn($t((s-21.6)*5.2))*.35:0}},Vu=[{name:"frangona",skin:Cu,act:"friends",side:-1,at:[64.6,50.4],tall:[89,57.6],turn:.42},{name:"SleepyyTeddy",skin:Nu,act:"friends",side:1,at:[64.6,50.4],tall:[89,57.6],turn:.42},{name:"Drastic_MC",skin:Ru,act:"throws",side:-1,at:[53.4,50.2],tall:[78.4,57.4]},{name:"KcinXavi",skin:Pu,act:"throws",side:1,at:[58.9,50.2],tall:[83.4,57.4]},{name:"Skibze",skin:Du,act:"sneak",side:-1,at:[70,50],tall:[94.4,57.4]},{name:"70z2",skin:Su,act:"sneak",side:1,at:[73.6,50.4],tall:[97.6,57.4]},{name:"stupdity503",skin:Uu,act:"spin",at:[51,45],tall:[80.9,54.4]},{name:"Vemoth",skin:Fu,act:"wave",slim:!0,at:[57.6,44.8],tall:[85.8,54.4]},{name:"Ceeb_The_Rock",skin:Tu,act:"dance",at:[64.4,44.4],tall:[92,54.4]},{name:"XdodaXpng",skin:Ou,act:"flex",at:[75.2,46.6],tall:[96,54.2]},{name:"Cluft",skin:wu,act:"walk",at:[51.6,40.6],to:60.5,pace:1.7,tall:[99.6,55]},{name:"HogSqueezer1ST",skin:Iu,act:"walk",at:[67.4,39.8],to:73.6,pace:1.5,tall:[89,54]},{name:"RetakeEden",skin:Lu,act:"stargaze",at:[64.5,31.4],roof:!0,tall:[100.4,57.6]},{name:"8xR",skin:bu,act:"stargaze",at:[45.5,43.4],roof:!0,tall:[77.6,55]},{name:"Ainz0666",skin:Eu,act:"golem",at:[102.2,51.2],tall:[102.4,54.4]},{name:"Badrinio",skin:Au,act:"wave",at:[63.4,34.4],tall:[75.6,57.2]},{name:"Zaynom",skin:Bu,act:"wave",at:[99.2,52.6],tall:[75,54.2]}],Ts=i=>i*i*(3-2*i),Wu=Vu.map(i=>i.skin);function s_(i,t,e,n,s,r,a,o){let c=[],l=[],u=[],h=[],d=([m,g],y)=>{let f=i/2+y,p=e/2+y,M=a+y,w=a-t-y,E=(T,A,_,b,F,P)=>{let L=c.length/3;T.forEach((W,U)=>{c.push(...W),u.push(1,.66,P),l.push((A+(U===1||U===2?b-.02:.02))/64,1-(_+(U>1?.02:F-.02))/64)}),h.push(L,L+1,L+2,L,L+2,L+3)};E([[-f,w,p],[f,w,p],[f,M,p],[-f,M,p]],m+e,g+e,i,t,.95),E([[f,w,-p],[-f,w,-p],[-f,M,-p],[f,M,-p]],m+e*2+i,g+e,i,t,.72),E([[-f,w,-p],[-f,w,p],[-f,M,p],[-f,M,-p]],m,g+e,e,t,.7),E([[f,w,p],[f,w,-p],[f,M,-p],[f,M,p]],m+e+i,g+e,e,t,.7),E([[-f,M,p],[f,M,p],[f,M,-p],[-f,M,-p]],m+e,g,i,e,1),E([[-f,w,-p],[f,w,-p],[f,w,p],[-f,w,p]],m+e+i,g,i,e,.5)};return d(n,0),d(s,r),o({pos:c,uv:l,lit:u,index:h})}function r_(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0),e.getImageData(54,20,1,1).data[3]===0}function a_(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.drawImage(i,0,0);for(let n of[9,13])e.fillStyle="#ffcc99",e.fillRect(n,12,2,1),e.fillStyle="#17120e",e.fillRect(n,13,2,1);return t}function o_(i,{bufferOf:t,blockMaterial:e,pixelTexture:n}){let s=e(n(i),{side:an}),r=r_(i)?3:4,a=new un,o=new un,c=(g,y,f,...p)=>{let M=new Te(s_(...p,t),s);return M.position.set(y,f,0),g.add(M),M};o.position.y=12,c(o,0,0,8,12,4,[16,16],[16,32],.25,12);let l=c(o,0,12,8,8,8,[0,0],[32,0],.5,8),u=c(o,-4-r/2,10,r,12,4,[40,16],[40,32],.25,2),h=c(o,4+r/2,10,r,12,4,[32,48],[48,48],.25,2),d=c(a,-2,12,4,12,4,[0,16],[0,32],.24,0),m=c(a,2,12,4,12,4,[16,48],[0,48],.24,0);return a.add(o),a.scale.setScalar(Mr),{root:a,torso:o,head:l,r:u,l:h,rl:d,ll:m,mat:s}}function cc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Ui(n);return s.generateMipmaps=!1,s.minFilter=Ve,s}function l_(i){let t='32px "Mine", "Monocraft", monospace',e=document.createElement("canvas").getContext("2d");e.font=t;let n=Math.ceil(e.measureText(i).width)+16,s=44,r=cc(n,s,o=>{o.fillStyle="rgb(0 0 0 / .5)",o.fillRect(0,0,n,s),o.font=t,o.textBaseline="middle",o.fillStyle="#fff",o.fillText(i,8,s/2+1)}),a=new pi(new jn({map:r,transparent:!0,depthWrite:!1}));return a.userData.shape=n/s,a.renderOrder=6,a}var Gu=(i,t)=>cc(i[0].length*8,i.length*8,e=>i.forEach((n,s)=>[...n].forEach((r,a)=>{t[r]&&(e.fillStyle=t[r],e.fillRect(a*8,s*8,8,8))}))),c_=[".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrrk",".krrrrrk.","..krrrk..","...krk...","....k...."],h_=["kkkkkkk","kwwwwwk","kkkkwwk",".kkwwkk","kkwwkk.","kwwkkkk","kwwwwwk","kkkkkkk"],Do={x:0,y:0,z:0,yaw:0,spin:0,roll:0,sway:0,lean:0,twist:0,hx:0,hy:0,hz:0,rx:0,rz:-.06,lx:0,lz:.06,rl:0,ll:0,look:1},Hu=[.75,.85,1],u_=[1,.82,.4];function Xu({scene:i,terrain:t,camera:e,sparks:n,images:s,tools:r}){let a=new un;i.add(a);let o=cc(64,64,O=>{let D=O.createRadialGradient(32,32,4,32,32,31);D.addColorStop(0,"rgb(8 12 40 / .62)"),D.addColorStop(.55,"rgb(8 12 40 / .34)"),D.addColorStop(1,"rgb(8 12 40 / 0)"),O.fillStyle=D,O.fillRect(0,0,64,64)}),c=new wn(2.5,2.1).rotateX(-Math.PI/2),l=Vu.map((O,D)=>{let K=o_(s[D],r),z=l_(O.name),Z=new Te(c,new xn({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return a.add(K.root,z,Z),{...O,...K,tag:z,shadow:Z,phase:O.side?0:D*1.37,pose:{...Do},hy:0,hx:0,floor:null,cell:"",glad:0,box:new Bn,pos:new B,seen:"",from:0,lift:0,tagAt:null,paused:0}}),[u,h]=l,d={pos:new B,tall:0};u.pair=h.pair=d;let m=[h.mat.uniforms.map.value,r.pixelTexture(a_(s[1]))],g={heart:Gu(c_,{k:"#3a0610",r:"#ff2b3d",w:"#ffd9dc"}),z:Gu(h_,{w:"#eef3ff",k:"#27346f"})},y=Array.from({length:18},()=>{let O=new pi(new jn({transparent:!0,depthWrite:!1}));return O.visible=!1,O.renderOrder=5,a.add(O),{s:O,age:9,kind:"heart",at:new B,r:0}}),f=new Te(new vn(.42,.42,.42),new xn({color:"#f4f8ff"}));f.visible=!1,a.add(f);let p=l.filter(O=>O.act==="throws"),M=new B,w=new B,E={},T={by:null,hit:!1,start:new B},A=0,_=!1,b={once(O,D){return E[O.name]===D?!1:(E[O.name]=D,!0)},every(O,D,K){A-(E[O]??-9)<D||(E[O]=A,K())},float(O,D,K){let z=y.find(Z=>Z.age>2.2);z&&(z.kind=O,z.age=0,z.r=Math.random(),z.at.set(D.pos.x+(O==="z"?.5:(Math.random()-.5)*1.5),D.pos.y+K,D.pos.z+.7),z.s.material.map=g[O],z.s.material.needsUpdate=!0)},clap(){n.burst(M.copy(d.pos).setY(d.pos.y+3.1),10,4,u_,.3,0)},ball(O,D,K){if(K<-.95||K>1.1)return;if(K<0){if(O.busy){T.by=null;return}T.by=O.name,T.hit=!1,D.localToWorld(M.set(0,-10.5,1.5)),T.start.copy(M),f.position.copy(M),f.scale.setScalar(ws(1,(K+.95)*4)),f.visible=_=!0;return}if(T.by!==O.name||T.hit)return;let z=p.find(Z=>Z.name!==O.name);if(w.copy(z.pos).y+=Lo*.66,w.x+=z.side*-.5,K>=1){T.hit=!0,n.burst(w,12,4,Hu,.3,10);return}f.position.lerpVectors(T.start,w,K),f.position.y+=$t(K*Math.PI)*.9,f.rotation.set(K*5,K*4,0),f.visible=_=!0}},F=!1,P=!1,L=null,W=(O,D,K)=>{let z=Math.floor(D),Z=Math.floor(K),it=`${z},${Z}`;return O.cell!==it&&(O.cell=it,O.ground=(O.roof&&!F?t.top(z,Z):t.ground(z,Z))+1),O.ground},U={},I=new B;return{group:a,people:l,arrange(O){F=O;for(let D of l){let[K,z]=F?D.tall:D.at;D.x=K,D.z=z,D.cell="",D.floor=null,D.from=F?K-.6:K,D.goal=F?K+.6:D.to,D.delay=.8*Ln((K-(F?75:45))/(F?28:58)),D.face=D.turn!==void 0&&!F?D.turn:Ln(Math.atan2((F?89:80)-K,41),-.5,.5)}},settle(){for(let O of l)O.cell=""},find(O,D){let K=null;for(let z of l){let Z=O.intersectBox(z.box,I);if(!Z)continue;let it=Z.distanceTo(O.origin);it<D&&(D=it,K=z)}return K},update(O,D,{scroll:K=0,still:z,lookAt:Z,poked:it,cheered:bt,px:zt,view:$}){A=D,_=!1,L!==null&&(L+=O),(L===null?K>.006:K<.003&&L>4)&&(L=L===null?0:null),P||(z=P=!0);let _t=z?1:1-Math.exp(-O*11);for(let k of l){Object.assign(U,Do),U.at=void 0,U.closed=!1;let at=i_[F&&k.act==="stargaze"?"wave":k.act];k.act==="walk"&&k.busy&&(k.paused+=O),at(U,k.side?D:D+k.phase-k.paused,{...k,to:k.goal,phase:k.side?0:k.phase,pair:d,pos:k.pos},q(k)),k===h&&(k.mat.uniforms.map.value=m[U.closed?1:0]),k.glad=bt===k?1.5:Rs(0,k.glad-O),(!k.side||k.act!=="friends")&&(k.glad>0?(U.lean=U.hx=0,!k.roof||F?(lc(U,D),U.yaw=0):Fo(U,D),U.look=1):it===k&&k.act!=="walk"&&((!k.roof||F)&&(U.yaw=U.y=U.lean=U.spin=0),Fo(U,D),U.look=1));let Ut=z||L===null?-1:L-k.delay,Xt=Ln((Ut-ku)/zu),wt=$t(Xt*Math.PI),qt=k.act==="friends",oe=Ut>0&&Ut<ku+zu+(qt?.25:e_);if(oe){let{at:x}=U;Object.assign(U,Do,{at:x,closed:!1,look:Xt>0&&Xt<1?0:.6});let G=k.roof&&!F?1-ws(1,wt*1.1):0;if(U.y=-10*Mr*G,qt&&(U.x=k.side*oc,U.hz=k.side*.16),Xt===0?(k.roof||(U.y=-.14,U.lean=.22,U.hx=-.15),U.rx=U.lx=.45):Xt<1?(qt?(U[k.side<0?"lz":"rz"]=-k.side*2.3,U[k.side<0?"rz":"lz"]=k.side*2.4):(U.rz=-2.4,U.lz=2.4,U.spin=(Xt-$t(Xt*No)/No)*No),U.rl=-.4*wt,U.ll=.4*wt):qt||(U.rz=-2.5+$t(D*7+k.phase)*.22,U.lz=2.5-$t(D*7+k.phase)*.22,U.roll=$t(D*3.5+k.phase)*.05),G&&(U.rl=U.rl*(1-G)-1.35*G,U.ll=U.ll*(1-G)-1.35*G),k.leap<1&&Xt===1&&n.burst(M.copy(k.pos).setY(k.floor+.2),10,4,Hu,.3,12),k===h&&k.leap<.5&&Xt>=.5)for(let st=0;st<5;st+=1)b.float("heart",d,2.6+Math.random()*1.4)}if(k.busy=oe,k.leap=Xt,!z){let x=$t(D*1.7+k.phase)*.035;U.rz-=x,U.lz+=x}let St=k.pose;for(let x in Do)if(x==="spin"){let G=U.spin-St.spin;St.spin+=Math.atan2($t(G),Uo(G))*(z?1:1-Math.exp(-O*(k.busy?11:24)))}else x==="y"||/^(rl|ll)$/.test(x)?St[x]+=(U[x]-St[x])*(z?1:1-Math.exp(-O*20)):St[x]+=(U[x]-St[x])*_t;let fe=wt*(qt?1.9:1.6+k.phase%1*.5),ye=Uo(k.face),Le=$t(k.face),Gt=(U.at??k.x)+St.x*ye+St.z*Le,ge=k.z-St.x*Le+St.z*ye,Me=W(k,Gt,ge);k.floor=k.floor===null||z?Me:k.floor+(Me-k.floor)*(1-Math.exp(-O*10)),k.pos.set(Gt,k.floor+St.y+fe,ge),k.root.position.copy(k.pos),k.root.rotation.set(0,k.face+St.yaw+St.spin,St.roll+St.sway,"YXZ"),k.torso.rotation.set(St.lean,St.twist,0),k.r.rotation.set(St.rx,0,St.rz),k.l.rotation.set(St.lx,0,St.lz),k.rl.rotation.x=St.rl,k.ll.rotation.x=St.ll,I.copy(k.pos).y+=Lo*.85;let me=Z||e.position,Ie=k.face+St.yaw+St.spin,Ue=Math.atan2(me.x-I.x,me.z-I.z)-Ie;Ue=Math.atan2($t(Ue),Uo(Ue));let N=Ln(-Math.atan2(me.y-I.y,Math.hypot(me.x-I.x,me.z-I.z)),-.6,.5);k.hy+=(Ln(Ue,-1,1)*St.look-k.hy)*(z?1:1-Math.exp(-O*7)),k.hx+=(N*St.look-k.hx)*(z?1:1-Math.exp(-O*7)),k.head.rotation.set(Ln(k.hx+St.hx,-1,.8),Ln(k.hy+St.hy,-1.2,1.2),St.hz,"YXZ"),k.shadow.position.set(Gt,k.floor+.03,ge),k.shadow.material.opacity=Ln(1-Rs(0,St.y+fe)*.5,.2,1);let qe=e.position.z-ge,le=qe*zt,se=le*(k===it?21:17);k.tag.scale.set(se*k.tag.userData.shape,se,1);let ft=k.floor+ws(0,St.y)+Lo+.55;I.set(Gt,ft,ge+.2).project(e);let _e=se/le,Ft=I.x*$.w/2,kt=I.y*$.h/2,S=_e*k.tag.userData.shape/2;k.tagAt={X:Ft,Y:kt,half:S,pxH:_e,unit:le,x:Gt,y:ft+Rs(0,St.y)+fe+se/2,z:ge+.2},k.box.min.set(Gt-1,k.floor,ge-.7),k.box.max.set(Gt+1,k.pos.y+Lo,ge+.7)}let Tt=[];for(let k of l){let at=k.tagAt;if(k.tag.visible=!F||k.act==="friends"||k===it,!k.tag.visible)continue;let Ut=0;for(let Xt=!0,wt=0;Xt&&wt<8;wt+=1){Xt=!1;for(let qt of Tt)Mn(at.X-qt.X)<at.half+qt.half+3&&Mn(at.Y+Ut-qt.Y)<(at.pxH+qt.pxH)/2+1&&(Ut=qt.Y+(at.pxH+qt.pxH)/2+1.5-at.Y,Xt=!0)}Tt.push({...at,Y:at.Y+Ut}),k.lift+=(Ut-k.lift)*_t,k.tag.position.set(at.x,at.y+k.lift*at.unit,at.z)}d.pos.copy(u.pos).add(h.pos).multiplyScalar(.5),f.visible=_&&!z;for(let k of y){if(k.age+=O,k.s.visible=!z&&k.age<2.2,!k.s.visible)continue;let at=k.age/2.2,Ut=(k.kind==="z"?.55+at*.4:.62)*ws(1,k.age*6);k.s.position.set(k.at.x+$t(k.age*3+k.r*6)*.18+(k.kind==="z"?at*.9:0),k.at.y+at*2,k.at.z),k.s.scale.set(k.kind==="z"?Ut*7/8:Ut*9/8,Ut,1),k.s.material.opacity=ws(1,(1-at)*2.2)}}};function q(){return b}}ne.enabled=!1;var bi=48,Ju=45,si=Math.tan(Ju/2*Math.PI/180),Is=16,Ps=8,ri=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Sr=i=>i*i*(3-2*i),d_=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function br(i,{mips:t=0,repeat:e=!1}={}){let n=new Ge(i);if(n.magFilter=De,n.minFilter=De,n.generateMipmaps=!1,e&&(n.wrapS=n.wrapT=us),t){let s=[];for(let r=0;r<=t;r+=1){let a=document.createElement("canvas");a.width=i.width>>r,a.height=i.height>>r,a.getContext("2d",{willReadFrequently:!0}).drawImage(r?s[r-1]:i,0,0,a.width,a.height),s.push(a)}n.image=s[0],n.mipmaps=s,n.minFilter=zi}return n.needsUpdate=!0,n}var Vn={torch:{value:new B(0,-99,0)},torchOn:{value:0},flicker:{value:1},time:{value:0},fog:{value:new ie("#141b3d")}};function qu(i,t={}){return new We({uniforms:{map:{value:i},...Vn},vertexShader:`
      attribute vec3 lit; centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
      void main() {
        vUv = uv; vLit = lit;
        vec4 w = modelMatrix * vec4(position, 1.0); vPos = w.xyz;
        vec4 v = viewMatrix * w; vFar = -v.z;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      uniform sampler2D map; uniform vec3 torch; uniform float torchOn; uniform float flicker; uniform vec3 fog;
      centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
      void main() {
        vec4 t = texture2D(map, vUv);
        if (t.a < .4) discard;
        float near = clamp(1.0 - distance(vPos, torch) / 11.0, 0.0, 1.0);
        vec3 light = vec3(.20, .21, .26)
          + vec3(.36, .45, .74) * pow(vLit.x, 1.35)
          + vec3(1.12, .76, .40) * pow(vLit.y, 1.7) * flicker
          + vec3(1.05, .78, .48) * near * near * torchOn * flicker;
        vec3 c = t.rgb * vLit.z * min(light, vec3(1.32, 1.18, 1.08));
        float haze = smoothstep(52.0, 128.0, vFar) * .72;
        gl_FragColor = vec4(mix(c, fog, haze), 1.0);
      }`,...t})}var Yu=[37,37,38,37,37],f_=39,uc=40,p_=31,m_=32,g_=[["1110000111","1111001111","0111111110","0011111100","0001111000","0001111000","0011111100","0111111110","1111001111","1110000111"],["0011111100","0111111110","1111001111","1110000111","1110000111","1110000111","1110000111","1111001111","0111111111","0011111011"],["0011111100","0111111110","1111001111","1110000110","1110000000","1110000000","1110000110","1111001111","0111111110","0011111100"]],__={U:["1001","1001","1001","1001","1111"],P:["1111","1001","1111","1000","1000"],D:["1110","1001","1001","1001","1110"],A:["1111","1001","1111","1001","1001"],T:["111","010","010","010","010"],E:["111","100","110","100","111"],S:["1111","1000","1111","0001","1111"]},Zu=["...RRRR...","..RRRRRR..",".RRRRRRRR.","RRRRRRRRR.","RR.WWWWWWWW","WW.WWWWWWWW","WW........."],Er=class{constructor(t=!1){this.cells=new Map,this.snowy=t}get(t,e,n){return this.cells.get(`${t},${e},${n}`)||0}put(t,e,n,s){this.cells.set(`${t},${e},${n}`,s)}word(t,e,n,s){let r=new Set,a=t[0].length,o=0;for(let h of t)h.forEach((d,m)=>[...d].forEach((g,y)=>{g==="1"&&r.add(`${o+y},${a-1-m}`)})),o+=h[0].length+e;for(let h of r){let[d,m]=h.split(",").map(Number);for(let g=1;g<=s;g+=1)this.put(d,m,g,n(d,m));for(let g=-1;g<=1;g+=1)for(let y=-1;y<=1;y+=1)for(let f=0;f<s;f+=1)this.get(d+g,m+y,f)||this.put(d+g,m+y,f,uc)}let c=o-e,l=new Set,u=[[-2,-2]];for(;u.length;){let[h,d]=u.pop(),m=`${h},${d}`;h<-2||d<-2||h>c+1||d>a+1||l.has(m)||this.get(h,d,0)||(l.add(m),u.push([h+1,d],[h-1,d],[h,d+1],[h,d-1]))}for(let h=0;h<c;h+=1)for(let d=0;d<a;d+=1)if(!l.has(`${h},${d}`)&&!this.get(h,d,0))for(let m=0;m<s;m+=1)this.get(h,d,m)||this.put(h,d,m,uc);return this.width=c,this.tall=a,this}geometry(){let t=[],e=[],n=[],s=[],r=(a,o,c,l,u)=>{let h=t.length/3,d=o%16*16,m=(o>>4)*16;a.forEach((g,y)=>{t.push(...g),e.push((d+(y===1||y===2?15.97:.03))/256,1-(m+(y>1?.03:15.97))/256),n.push(l,u,c)}),s.push(h,h+1,h+2,h,h+2,h+3)};for(let[a,o]of this.cells){let[c,l,u]=a.split(",").map(Number),h=c+1,d=l+1,m=u+1,g=!this.get(c,l+1,u),y=this.snowy&&g&&o!==uc;if(this.get(c,l,u+1)||r([[c,l,m],[h,l,m],[h,d,m],[c,d,m]],o,1,1,.72),y&&!this.get(c,l,u+1)&&r([[c,d-.26,m+.05],[h,d-.26,m+.05],[h,d+.14,m+.05],[c,d+.14,m+.05]],0,1,1,.9),this.get(c,l,u-1)||r([[h,l,u],[c,l,u],[c,d,u],[h,d,u]],o,.7,.6,.3),g){let f=y?d+.14:d,p=y?m+.05:m;r([[c,f,p],[h,f,p],[h,f,u],[c,f,u]],y?0:o,1,1,.55)}this.get(c,l-1,u)||r([[c,l,u],[h,l,u],[h,l,m],[c,l,m]],o,.42,.5,.6),this.get(c+1,l,u)||r([[h,l,m],[h,l,u],[h,d,u],[h,d,m]],o,.6,.6,.4),this.get(c-1,l,u)||r([[c,l,u],[c,l,m],[c,d,m],[c,d,u]],o,.6,.6,.4)}return pc({pos:t,uv:e,lit:n,index:s})}},x_=new xs(.5,36,24);function v_(i){return new We({uniforms:{map:{value:null},focus:{value:0},crack:{value:0},time:Vn.time,phase:{value:i},torch:Vn.torch,torchOn:Vn.torchOn},vertexShader:`varying vec3 vO; varying vec3 vN; varying vec3 vPos;
      void main() { vO = normal; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vPos = w.xyz;
        // Drawn flat-on from its own centre, so it stays a true circle near the edges of the screen.
        vec4 mid = viewMatrix * modelMatrix[3], v = viewMatrix * w;
        gl_Position = projectionMatrix * vec4(mid.xy + (v.xy - mid.xy), mid.z, 1.0);
        vec4 deep = projectionMatrix * v; gl_Position.z = deep.z / deep.w * gl_Position.w; }`,fragmentShader:`uniform sampler2D map; uniform float focus; uniform float crack; uniform float time; uniform float phase; uniform vec3 torch; uniform float torchOn;
      varying vec3 vO; varying vec3 vN; varying vec3 vPos;
      void main() {
        vec3 O = normalize(vO), N = normalize(vN), V = vec3(0.0, 0.0, 1.0);
        // The picture faces forwards, undistorted, inside a metal ring.
        vec3 c = texture2D(map, .5 + O.xy / .94 * .5).rgb;
        float ring = smoothstep(.345, .325, abs(O.z));
        vec3 metal = mix(vec3(.96, .72, .26), vec3(.29, .86, .93), focus);
        c = mix(c, metal, ring);
        float day = .74 + .30 * max(0.0, dot(N, normalize(vec3(-.25, .75, .6))));
        float near = clamp(1.0 - distance(vPos, torch) / 12.0, 0.0, 1.0);
        c *= day * (vec3(1.0) + vec3(.34, .25, .12) * near * near * torchOn + .22 * focus);
        // Glass: a window reflection, a soft lower glow, and a glint that crosses now and then.
        vec3 R = reflect(-V, N);
        c += vec3(1.0, .97, .9) * pow(max(0.0, dot(R, normalize(vec3(-.45, .62, .64)))), 70.0) * .95;
        c += vec3(.55, .70, 1.0) * pow(1.0 - max(0.0, dot(N, V)), 3.0) * .42;
        float run = fract(time * .13 + phase) * 9.0 - 1.5, line = O.x * .8 + O.y * .6;
        c += vec3(1.0) * smoothstep(.16, 0.0, abs(line - run)) * .34;
        c *= 1.0 - crack * .45;
        gl_FragColor = vec4(c, 1.0);
      }`})}var fc=class{constructor(t=900){this.max=t,this.next=0,this.pos=new Float32Array(t*3).fill(-999),this.vel=new Float32Array(t*3),this.look=new Float32Array(t*4),this.age=new Float32Array(t).fill(9),this.span=new Float32Array(t).fill(1),this.size=new Float32Array(t),this.fall=new Float32Array(t);let e=new Fe;e.setAttribute("position",new sn(this.pos,3)),e.setAttribute("look",new sn(this.look,4)),this.scale={value:900},this.points=new mi(e,new We({uniforms:{scale:this.scale},transparent:!0,depthWrite:!1,blending:yi,vertexShader:`attribute vec4 look; uniform float scale; varying vec3 c;
        void main() { c = look.rgb; vec4 v = viewMatrix * vec4(position, 1.0); gl_PointSize = clamp(scale * look.a / -v.z, 0.0, 40.0); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec3 c; void main() { // a five pixel cross
        vec2 q = abs(floor(gl_PointCoord * 5.0) - 2.0); if (min(q.x, q.y) > .5) discard;
        gl_FragColor = vec4(c * (q.x + q.y < .5 ? 1.0 : q.x + q.y < 1.5 ? .75 : .35), 1.0); }`})),this.points.frustumCulled=!1}add(t,e,n,s,r,a,o,c,l,u=0){let h=this.next;this.next=(h+1)%this.max,this.pos.set([t,e,n],h*3),this.vel.set([s,r,a],h*3),this.look.set([...o,0],h*4),this.age[h]=0,this.span[h]=l,this.size[h]=c,this.fall[h]=u}burst(t,e,n,s,r,a){for(let o=0;o<e;o+=1){let c=Math.random()*Math.PI*2,l=n*(.4+Math.random()*.6);this.add(t.x,t.y,t.z+.4,Math.cos(c)*l,(a?Math.random():Math.sin(c))*l,Math.abs(Math.sin(c))*l*.6,s,r,.5+Math.random()*.5,a)}}step(t){for(let e=0;e<this.max;e+=1){if(this.age[e]>=this.span[e]){this.look[e*4+3]=0;continue}this.age[e]+=t,this.vel[e*3+1]-=this.fall[e]*t;for(let n=0;n<3;n+=1)this.pos[e*3+n]+=this.vel[e*3+n]*t;this.look[e*4+3]=this.size[e]*Math.sin(Math.min(1,this.age[e]/this.span[e])*Math.PI)}this.points.geometry.attributes.position.needsUpdate=this.points.geometry.attributes.look.needsUpdate=!0}},$u=[1,.82,.4],y_=[.75,.85,1],M_=[.35,.9,1];function pc({pos:i,uv:t,lit:e,index:n}){let s=new Fe;return s.setAttribute("position",new Ae(i,3)),s.setAttribute("uv",new Ae(t,2)),s.setAttribute("lit",new Ae(e,3)),s.setIndex(n),s}async function S_(i){let t=i.querySelector("canvas"),[e,n,s,r,...a]=await Promise.all([xu,vu,yu,Mu,...Wu].map(d_));await Promise.race([document.fonts.load('32px "Mine"'),new Promise(J=>setTimeout(J,1500))]).catch(()=>{});let o=new wo({canvas:t,antialias:!0,powerPreference:"high-performance"});o.outputColorSpace=Pi,t.addEventListener("webglcontextlost",()=>i.classList.remove("is-ready")),t.addEventListener("webglcontextrestored",()=>i.classList.add("is-ready"));let c=matchMedia("(prefers-reduced-motion: reduce)"),l={last:0,time:0},u=new Ks,h=new nn(Ju,1,.5,600),d=new Po,m=br(e,{mips:4}),g=qu(m),y=new Map;function f(J,j){let xt=`${J},${j}`,Bt=d.mesh(J*Is,Math.min(132,(J+1)*Is),j*Ps,Math.min(90,(j+1)*Ps)),Rt=y.get(xt);if(Rt&&(Rt.geometry.dispose(),u.remove(Rt),y.delete(xt)),!Bt.index.length)return;let Nt=new Te(pc(Bt),g);y.set(xt,Nt),u.add(Nt)}for(let J=0;J*Is<132;J+=1)for(let j=0;j*Ps<90;j+=1)f(J,j);let p=new Te(new xs(400,24,16),new We({side:Xe,depthWrite:!1,vertexShader:"varying vec3 p; void main() { p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 p; void main() {
      float h = p.y;
      vec3 c = mix(vec3(.31, .22, .40), vec3(.10, .13, .31), smoothstep(-.04, .20, h));
      c = mix(c, vec3(.025, .035, .11), smoothstep(.16, .62, h));
      gl_FragColor = vec4(c, 1.0); }`}));u.add(p);let M=[];for(let J=0;J<900;J+=1){let j=Math.random()*Math.PI*2,xt=Math.random()**.8*.95+.04,Bt=Math.sqrt(1-Math.min(.99,xt*xt));M.push(Math.cos(j)*Bt*380,xt*380,Math.sin(j)*Bt*380)}let w=new mi(new Fe().setAttribute("position",new Ae(M,3)),new Ni({color:"#dfe6ff",size:2,sizeAttenuation:!1,transparent:!0,opacity:.75,depthWrite:!1}));u.add(w);let E=new Te(new wn(74,74),new xn({map:br(n),blending:yi,transparent:!0,depthWrite:!1})),T=br(s,{repeat:!0});T.repeat.set(.22,.22);let A=new Te(new wn(680,680),new xn({map:T,transparent:!0,opacity:.2,color:"#b7c4ff",depthWrite:!1,side:an}));A.rotation.x=-Math.PI/2,A.position.set(132/2,108,-90),u.add(E,A);let _=document.createElement("canvas");_.width=_.height=64;let b=_.getContext("2d"),F=b.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"rgb(255 255 255 / .75)"),F.addColorStop(.25,"rgb(255 255 255 / .22)"),F.addColorStop(1,"rgb(255 255 255 / 0)"),b.fillStyle=F,b.fillRect(0,0,64,64);let P=new Ui(_),L={lantern:["#ffb45c",7],glowstone:["#ffd98a",13],window:["#ffae52",3],bulb_red:["#ff5548",2.4],bulb_gold:["#ffc34d",2.4],bulb_blue:["#58a8ff",2.4]},W=[];function U(){W.forEach(j=>{u.remove(j),j.geometry.dispose(),j.material.dispose()});let J={};d.blocks.forEach((j,xt)=>{let Bt=on[j]?.[0];if(!L[Bt])return;let Rt=xt%132,Nt=Math.floor(xt/132)%60,It=Math.floor(xt/7920);(J[Bt]||=[]).push(Rt+.5,It+(Bt==="lantern"?.35:.5),Nt+(Bt==="lantern"?.5:1.06))}),W=Object.entries(J).map(([j,xt])=>{let Bt=new mi(new Fe().setAttribute("position",new Ae(xt,3)),new Ni({map:P,color:L[j][0],size:L[j][1],transparent:!0,blending:yi,depthWrite:!1}));return u.add(Bt),Bt})}U();let I=new Float32Array(2600*3).map(()=>Math.random()*60),q=new mi(new Fe().setAttribute("position",new sn(I,3)),new We({uniforms:{time:{value:0},eye:{value:h.position},scale:{value:900}},transparent:!0,depthWrite:!1,vertexShader:`uniform float time; uniform vec3 eye; uniform float scale; varying float a;
      void main() {
        vec3 p = position; float s = fract(position.x * 7.13);
        p.y -= time * (2.2 + s * 1.6); p.x += sin(time * .7 + s * 30.0) * .8 + time * .5;
        p = mod(p - eye, 60.0) - 30.0 + eye + vec3(0.0, 0.0, -24.0);
        a = smoothstep(46.0, 50.0, p.y) * .85;
        vec4 v = viewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(scale * (.05 + s * .05) / -v.z, 1.5, 9.0);
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:"varying float a; void main() { if (a < .02) discard; gl_FragColor = vec4(.93, .96, 1.0, a); }"}));q.frustumCulled=!1,c.matches||u.add(q);let O=[],D=new wn(1,1);for(let J of d.smoke)for(let j=0;j<9;j+=1){let xt=new Te(D,new xn({color:"#8f93a8",transparent:!0,depthWrite:!1}));O.push({m:xt,at:J,t:j/9}),u.add(xt)}let K=(J,j)=>Yu[(J*7+j*13+(J*j>>1))%Yu.length],z=new Er(!0).word(g_,1,K,3),Z=new Er().word([..."UPDATES"].map(J=>__[J]),1,()=>f_,2),it=new Er;Zu.forEach((J,j)=>[...J].forEach((xt,Bt)=>{if(xt!==".")for(let Rt=0;Rt<(xt==="W"?5:4);Rt+=1)it.put(Bt,Zu.length-1-j,Rt,xt==="W"?m_:p_)}));let bt=new un,zt=[z,Z,it];for(let J of zt)J.mesh=new Te(J.geometry(),g),bt.add(J.mesh);Z.mesh.scale.setScalar(.52),Z.mesh.position.set(z.width-Z.width*.52+.6,-2.3,3.4),it.mesh.scale.setScalar(.62),it.mesh.position.set(-2.5,7.9,1.6),it.mesh.rotation.z=.24,u.add(bt);let $=[1,2,3,4,5,6,7,7,8],_t=d.treeBase+1,Tt=window.MINE_PEOPLE||{from:"",list:[]},k=Tt.list.map(J=>[Math.random(),J]).sort((J,j)=>J[0]-j[0]).map(J=>J[1]),at=new vn(.24,.15,.24),Ut=new We({vertexShader:"varying vec3 n; void main() { n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 n; void main() { gl_FragColor = vec4(vec3(1.0, .80, .30) * (n.y > .5 ? 1.0 : n.z > .5 ? .92 : .6), 1.0); }"}),Xt=k.map(([J,j],xt)=>{let Bt=v_(xt/k.length),Rt=new Te(x_,Bt),Nt=new Te(at,Ut);Nt.position.y=.54,Rt.add(Nt),Rt.visible=!1,u.add(Rt);let It={name:j,mesh:Rt,cap:Nt,mat:Bt,home:null,r:[0,1,2,3].map(()=>Math.random()),born:1/0,focus:0,stage:0,last:new B,i:xt,away:0,slot:null};Rt.userData.who=It;let Yt=new Image;Yt.crossOrigin="anonymous";let ce=Dt=>{let gt=new Ge(Dt);gt.anisotropy=8,gt.needsUpdate=!0,Bt.uniforms.map.value=gt,It.born=l.time+(c.matches?-9:.15+Math.random()*1.1)};return Yt.onload=()=>ce(Yt),Yt.onerror=()=>{let Dt=document.createElement("canvas");Dt.width=Dt.height=64;let gt=Dt.getContext("2d");gt.imageSmoothingEnabled=!1,gt.drawImage(e,176,16,16,16,0,0,64,64),ce(Dt)},Yt.src=Tt.from+J,It}),wt={x:0,y:0},qt=0;$.forEach((J,j)=>{let xt=yn.tall-2.6-j*2.62;for(let Bt=0;Bt<J&&qt<Xt.length;Bt+=1,qt+=1){let Rt=Xt[qt],Nt=2+Rt.r[1]*.45,It=xt+(Rt.r[0]-.5)*.7,Yt=Math.max(1,...[-1,0,1].map(gt=>ac(Math.round(It+gt)))),ce=J>1?(Bt/(J-1)*2-1)*Math.min(Yt*.86,(J-1)*1.62)+(Rt.r[2]-.5)*.5:0,Dt=Math.sqrt(Math.max(1,(Yt+.6)**2-ce*ce));Rt.home={x:yn.x+1+ce,y:d.treeBase+It,z:yn.z+1+Dt+Nt*.35,size:Nt,turn:Math.atan2(ce,Dt)*.55},Rt.start=.06+xt/yn.tall*.07+Rt.r[2]*.12}});let oe=i.querySelector(".hero-tag"),St=i.querySelector(".hero-chat"),fe=null,ye=null,Le=0,Gt=new B,ge=new B,Me=new B,me=new fc,Ie=new pi(new jn({map:P,color:"#4fdcec",transparent:!0,depthWrite:!1,blending:yi}));u.add(me.points,Ie);function Ue(J,j,xt,Bt){let Rt=c.matches;if(Le+=J,!Rt&&Le>2.6&&j<.03){let gt=Xt.filter(re=>re!==ye&&re.mesh.visible&&!re.away&&Math.abs(re.ndc?.x??9)<.9&&re.ndc.y<.8&&re.ndc.y>-.8);ye=gt[Math.floor(Math.random()*gt.length)]||null,Le=0}fe=Bt?.who||(j<.03?ye:null);let Nt=Wl.lerp,It=ri(j/.1),Yt=h.position.z-60;for(let gt of Xt){gt.away>0&&(gt.away-=J,gt.away<=0&&(gt.away=0,gt.born=xt));let re=gt.away?0:ri((xt-gt.born)/.7);if(gt.mesh.visible=re>0,!re)continue;let{home:Ee,slot:v,r:C}=gt,X=re===1?1:1+2.7*(re-1)**3+1.7*(re-1)**2,H=ri((j-gt.start)/.13),V=ri((j-gt.start-.13)/.22),lt=Sr(ri((j-.62-C[0]*.12)/.2));gt.focus+=((gt===fe?1:0)-gt.focus)*(1-Math.exp(-J*10));let Et=Nt(Nt(Ee.size,2.3,V),v.size,lt)*X*(1+gt.focus*Nt(.5,.18,lt)),mt=(Rt?0:Math.sin(xt*(1.2+C[0]*.5)+C[0]*9))*(.04+It*.13)*(1-H);if(Gt.set(Ee.x+Math.sin(mt)*Ee.size*.6,Ee.y,Ee.z+gt.focus*1.8),H&&(ge.set(Ee.x+(C[3]-.5)*7,_t+Ee.size/2,55+C[1]*3),Gt.set(Nt(Gt.x,ge.x,H),Nt(Gt.y,ge.y,H*H),Nt(Gt.z,ge.z,Math.sqrt(H)))),V){let Qt=gt.i*2.4+j*5+(Rt?0:xt*.14),At=Yt*(.12+.3*(.5+.5*Math.sin(Qt))),te=(Yt-At)*si,Pe=(gt.i+.5)/Xt.length*2-1;Me.set(h.position.x+(.5-ht)*2*te*h.aspect+Math.cos(Qt)*te*h.aspect*.8,h.position.y+Pe*te*.82+(Rt?0:Math.sin(xt*.8+C[2]*9)*.25),60+At+1.4);let xe=1-(1-V)**3;Gt.set(Nt(ge.x,Me.x,Sr(V)),Nt(ge.y,Me.y,Sr(V))+Math.sin(Math.PI*Math.sqrt(V))*(2.5+C[0]*3),Nt(ge.z,Me.z,xe))}lt&&Gt.set(Nt(Gt.x,v.x,lt),Nt(Gt.y,v.y,lt),Nt(Gt.z,60+v.size*.12+v.out*.3,lt)),gt.mesh.position.copy(Gt),gt.mesh.scale.setScalar(Math.max(.001,Et));let yt=C[0]<.5?-1:1,Lt=Sr(ri(H*.4+V*.6))*Math.PI*2*yt,Wt=Rt?0:Math.sin(xt*.7+C[1]*9)*.22*V*(1-lt);if(gt.mesh.rotation.set(Lt,Ee.turn*(1-H)*(1-gt.focus)+wt.x*.12*(1-lt)+lt*Math.PI*2*yt+Wt,mt*1.6+Wt*.5),gt.cap.visible=lt<.5,gt.mat.uniforms.focus.value=gt.focus,gt.ndc=gt.mesh.position.clone().project(h),!Rt){let Qt=gt.last.distanceTo(Gt)/Math.max(J,.004),At=lt===1?3:V?2:H?1:0;Qt>5&&Qt<400&&Math.random()<J*26&&me.add(Gt.x+(Math.random()-.5)*Et*.7,Gt.y+(Math.random()-.5)*Et*.7,Gt.z,0,.4,0,Math.random()<.7?$u:M_,.22+Math.random()*.2,.7+Math.random()*.6),gt.stage===1&&At===2&&me.burst(ge,9,6,y_,.26,12),gt.stage===2&&At===3&&me.burst(Gt,7,4,$u,.26,0),Math.random()<J*.16&&me.add(Gt.x+(Math.random()-.5)*Et*.8,Gt.y+Et*(.1+Math.random()*.35),Gt.z+Et*.5,0,0,0,[1,1,1],.5,.6),gt.stage=At}gt.last.copy(Gt)}Rt||me.step(J);let ce=fe?.mesh.visible?fe:null;Ie.visible=!!ce,ce&&(Ie.position.copy(ce.mesh.position),Ie.position.z-=.4,Ie.scale.setScalar(ce.mesh.scale.x*2.6),Ie.material.opacity=ce.focus*(.75+Math.sin(xt*4)*.1));let Dt=fe&&fe.mesh.visible&&fe.focus>.4?fe:null;if(oe.hidden=!Dt,Dt){oe.textContent!==Dt.name&&(oe.textContent=Dt.name);let gt=Dt.mesh.position.clone(),re=(1-Dt.ndc.y)/2*x<190;gt.y+=Dt.mesh.scale.x*(re?-.35:.7),gt.z+=Dt.mesh.scale.x*.5,gt.project(h),oe.style.translate=`calc(${Math.round((gt.x+1)/2*S)}px - 50%) calc(${Math.round((1-gt.y)/2*x)}px - 100%)`}}function N(J){let j=document.createElement("p");for(j.textContent=`${J} joined the game`,St.append(j);St.children.length>5;)St.firstChild.remove();setTimeout(()=>j.classList.add("is-out"),4200),setTimeout(()=>j.remove(),5e3)}function qe(J){let j=Math.floor(S/bi),xt=Math.floor(x/bi),Bt=new Set,Rt=7,Nt=()=>(Rt=Rt*16807%2147483647,Rt/2147483647);for(let It of Xt){let Yt=It.r[3]>.72&&j>20?3:2;It.slot={x:J+Nt()*j,y:-9,size:Yt,out:.5};for(let ce=0;ce<60;ce+=1){let Dt=Math.floor(Nt()*(j-Yt+1)),gt=Math.floor(Nt()*(xt-Yt)),re=[];for(let Ee=0;Ee<Yt;Ee+=1)for(let v=0;v<Yt;v+=1)re.push(`${Dt+Ee},${gt+v}`);if(!re.some(Ee=>Bt.has(Ee))){re.forEach(Ee=>Bt.add(Ee)),It.slot={x:J+Dt+Yt/2,y:5+gt+Yt/2,size:Yt,out:.18+It.r[0]*.5};break}}}}let le=Xu({scene:u,terrain:d,camera:h,sparks:me,images:a,tools:{bufferOf:pc,blockMaterial:qu,pixelTexture:br}}),se=null,ft=null,_e=new er(new rr(new vn(1.004,1.004,1.004)),new _s({color:"#000",transparent:!0,opacity:.55})),Ft=br(r);Ft.repeat.set(.1,1);let kt=new Te(new vn(1.003,1.003,1.003),new xn({map:Ft,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));_e.visible=kt.visible=!1,u.add(_e,kt);let S=1,x=1,G=1,st,nt,ht=.5,ct=1;function Q(){S=i.clientWidth,x=innerHeight,i.style.height=`${Math.round(x*4.2/bi)*bi}px`,G=i.offsetHeight-x;let J=Math.min(devicePixelRatio||1,1.75)*ct;o.setPixelRatio(J),o.setSize(S,x,!1),q.material.uniforms.scale.value=me.scale.value=x*J,h.aspect=S/x,h.updateProjectionMatrix();let j=h.aspect<1,xt=j?.5:.715,Bt=Math.round(yn.x+1-xt*S/bi),Rt=Bt+xt*S/bi,Nt=x/bi/2/si;ht=xt,h.setViewOffset(S,x,(.5-xt)*S,0,S,x),st={at:new B(Rt,j?64:62.5,Math.max(j?127:91,52+14.5/(2*(1-xt)*si*h.aspect)))},nt={at:new B(Rt,5+x/bi/2,60+Nt)},qe(Bt),le.arrange(j);let It=j?Math.min(.8,.46*x/S):Math.min(.37,800/S),Yt=It*2*30*si*h.aspect/(z.width+2),ce=j?.5:.25,Dt=j?.205:.37;bt.scale.setScalar(Yt),bt.position.set(Rt+(ce-xt)*2*30*si*h.aspect-z.width*Yt/2,st.at.y+(1-Dt*2)*30*si-z.tall*Yt/2,st.at.z-30-3*Yt);let gt=x/(60*si)*Yt;i.style.setProperty("--menu-x",`${ce*S}px`),i.style.setProperty("--menu-y",`${Dt*x+(z.tall/2+4.4)*gt}px`),ut(0)}let et=new B;function ut(J){let j=Sr(ri(J/.94)**1.4);h.position.lerpVectors(st.at,nt.at,j),et.set(h.position.x,h.position.y,0);let xt=1-j;h.position.x+=wt.x*2.2*xt,h.position.y-=wt.y*1.2*xt,h.lookAt(et)}let R={x:0,y:0,in:!1},tt=new lr;function Y(J,j,xt,Bt){let Rt=[Math.floor(J.x),Math.floor(J.y),Math.floor(J.z)],Nt=[j.x,j.y,j.z],It=[J.x,J.y,J.z],Yt=Nt.map(Math.sign),ce=Nt.map(gt=>Math.abs(1/gt)),Dt=Nt.map((gt,re)=>(gt>0?Rt[re]+1-It[re]:It[re]-Rt[re])*ce[re]);for(let gt=0;gt<xt;){let re=Dt[0]<Dt[1]?Dt[0]<Dt[2]?0:2:Dt[1]<Dt[2]?1:2;gt=Dt[re],Dt[re]+=ce[re],Rt[re]+=Yt[re];let Ee=Bt(...Rt);if(Ee)return{x:Rt[0],y:Rt[1],z:Rt[2],id:Ee,t:gt}}return null}function pt(){if(!R.in)return null;tt.setFromCamera(new jt(R.x/S*2-1,1-R.y/x*2),h);let{origin:J,direction:j}=tt.ray,xt=null,Bt=It=>{It&&(!xt||It.t<xt.t)&&(xt={...It,point:J.clone().addScaledVector(j,It.t)})},Rt=Y(J,j,150,(It,Yt,ce)=>d.get(It,Yt,ce));Rt&&Bt({...Rt,name:on[Rt.id][5]});for(let It of zt){let Yt=It.mesh.matrixWorld.clone().invert(),ce=J.clone().applyMatrix4(Yt),Dt=j.clone().transformDirection(Yt),gt=bt.scale.x*It.mesh.scale.x,re=Y(ce,Dt,80/gt,(Ee,v,C)=>It.get(Ee,v,C));re&&Bt({...re,t:re.t*gt,model:It,name:"snow"})}let Nt=tt.intersectObjects(Xt.filter(It=>It.mesh.visible).map(It=>It.mesh),!1)[0];return Nt&&Bt({x:0,y:0,z:0,t:Nt.distance,who:Nt.object.userData.who,name:"snow"}),xt}let ot=!1,dt=null,Ct=0,Jt=0,rt=0,Ot=0,Kt=(J,j)=>J&&j&&J.x===j.x&&J.y===j.y&&J.z===j.z&&J.model===j.model&&J.who===j.who,vt=J=>{let j=J.who?J.point.clone():new B(J.x+.5,J.y+.5,J.z+.5),xt=J.who?1:J.model?bt.scale.x*J.model.mesh.scale.x:1;J.model&&j.applyMatrix4(J.model.mesh.matrixWorld);let Bt=j.distanceTo(h.position),Rt=x/(2*Bt*si)*xt;return j.project(h),[(j.x+1)/2*S,(1-j.y)/2*x,Rt]};function ue(J,j){let xt=window.MineGame;if(!xt||!j){Ct=0;return}if(Jt>0){Jt-=J;return}rt-=J,rt<=0&&(rt=.2,xt.hit(j.name,...vt(j)));let Bt=j.who?.55:xt.seconds(j.name);if(!Bt||(Ct+=J/Bt,Ct<1))return;if(xt.broke(j.name,...vt(j)),Ct=0,Jt=.3,Ot+=1,j.who){N(j.who.name),j.who.away=3.5,j.who.mat.uniforms.crack.value=0;return}if(j.model){j.model.cells.delete(`${j.x},${j.y},${j.z}`),j.model.mesh.geometry.dispose(),j.model.mesh.geometry=j.model.geometry(),xt.earn("minecwaft");return}let Rt=on[j.id][4]>0;d.set(j.x,j.y,j.z,"air"),on[d.get(j.x,j.y+1,j.z)]?.[0]==="layer"&&d.set(j.x,j.y+1,j.z,"air"),d.light(),le.settle();let Nt=Rt?15:1;for(let It=Math.floor((j.x-Nt)/Is);It<=Math.floor((j.x+Nt)/Is);It+=1)for(let Yt=Math.floor((j.y-Nt)/Ps);Yt<=Math.floor((j.y+Nt)/Ps);Yt+=1)It>=0&&Yt>=0&&It*Is<132&&Yt*Ps<90&&f(It,Yt);Rt&&U()}let we=J=>J.target.closest?.("a, button, .mine-hud");addEventListener("pointermove",J=>{if(J.pointerType!=="mouse")return;let j=t.getBoundingClientRect();R.x=J.clientX-j.left,R.y=J.clientY-j.top,R.in=R.y>=0&&R.y<j.height&&!we(J),wt.tx=J.clientX/innerWidth*2-1,wt.ty=J.clientY/innerHeight*2-1}),i.addEventListener("pointerdown",J=>{if(se&&J.button===0&&!we(J)){ft=se;return}J.pointerType!=="mouse"||J.button!==0||we(J)||!window.MineGame?.on()||(ot=!0,Ct=0,Jt=0,rt=0)}),i.addEventListener("mousedown",J=>{we(J)||J.preventDefault()});for(let J of["pointerup","pointercancel","blur"])addEventListener(J,()=>{ot=!1,Ct=0});document.documentElement.addEventListener("pointerleave",()=>{R.in=!1});let je=[],Wi=!0,Ei=!1,Ye=null;function Ls(J){if(!Wi){Ei=!1;return}requestAnimationFrame(Ls);let j=J-l.last,xt=ri(j/1e3||.016,0,.05);if(j<200&&(je.push(j),je.length>24&&je.shift()),je.length===24&&ct>.8&&je.reduce((Dt,gt)=>Dt+gt)/24>21){ct=Math.max(.8,ct*.9),je.length=0;let Dt=Math.min(devicePixelRatio||1,1.75)*ct;o.setPixelRatio(Dt),q.material.uniforms.scale.value=me.scale.value=x*Dt}l.last=J;let Bt=c.matches;Bt||(l.time+=xt);let Rt=l.time,Nt=ri((scrollY-i.offsetTop)/G);Ye=Ye===null||Bt||Math.abs(Nt-Ye)>.6?Nt:Ye+(Nt-Ye)*(1-Math.exp(-xt*(Nt===1?18:6))),Math.abs(Nt-Ye)<3e-4&&(Ye=Nt),Bt||(wt.x+=((wt.tx||0)-wt.x)*(1-Math.exp(-xt*3)),wt.y+=((wt.ty||0)-wt.y)*(1-Math.exp(-xt*3))),ut(Ye),p.position.copy(h.position),w.position.copy(h.position),E.position.copy(h.position).add(new B(124,97,-330)),E.lookAt(h.position),T.offset.x=Rt*.0011,q.material.uniforms.time.value=Rt,Vn.flicker.value=Bt?1:1+Math.sin(Rt*9)*.018+Math.sin(Rt*23.7)*.014;for(let Dt of O){let gt=(Dt.t+Rt*.09)%1;Dt.m.position.set(Dt.at[0]+gt*2.6+Math.sin(gt*9+Dt.t*7)*.25,Dt.at[1]+gt*7,Dt.at[2]),Dt.m.scale.setScalar(.5+gt*1.5),Dt.m.material.opacity=.34*(1-gt)*Math.min(1,gt*6)}let It=pt();se=R.in&&Ye<.2?le.find(tt.ray,It?It.t:150):null;let Yt=It?.point||null;se&&(It=null),i.style.cursor=se?"pointer":"",Vn.time.value=Rt,Ue(xt,Ye,Rt,It),Vn.torchOn.value+=((It?1:0)-Vn.torchOn.value)*(1-Math.exp(-xt*8)),It&&Vn.torch.value.lerp(It.point.clone().addScaledVector(tt.ray.direction,-1.6),1-Math.exp(-xt*14)),ot&&(Kt(It,dt)||(Ct=0,dt=It),ue(xt,It));let ce=It&&!It.who&&window.MineGame?.on();_e.visible=!!ce,kt.visible=!!(ce&&ot&&Ct>.02);for(let Dt of Xt)Dt.mat.uniforms.crack.value=ot&&It?.who===Dt?Math.floor(Ct*6)/6:0;if(ce){let Dt=It.model?It.model.mesh:u;for(let gt of[_e,kt])gt.parent!==Dt&&Dt.add(gt),gt.position.set(It.x+.5,It.y+.5,It.z+.5);Ft.offset.x=Math.min(9,Math.floor(Ct*10))/10}Ye<.5&&le.update(xt,Rt,{scroll:Ye,still:Bt,lookAt:Yt,poked:se,cheered:ft,px:2*si/x,view:{w:S,h:x}}),ft=null,i.style.setProperty("--p",Ye.toFixed(4)),i.classList.toggle("is-under",Ye>.24),window.MineGame?.depth(60+(h.position.y-nt.at.y)*.4),o.render(u,h)}let Ds=()=>{Wi&&!Ei&&(Ei=!0,l.last=performance.now(),requestAnimationFrame(Ls))};new IntersectionObserver(([J])=>{Wi=J.isIntersecting,Ds()}).observe(i),Q(),addEventListener("resize",Q),Ds(),i.classList.add("is-ready");let Wn=(J,j,xt,Bt,Rt=[])=>{let Nt=[h.position.clone(),h.aspect];for(let Yt of Rt)for(let ce of{logo:[bt],people:[le.group],names:le.people.map(Dt=>Dt.tag),wall:[...Xt.map(Dt=>Dt.mesh),me.points,Ie]}[Yt])ce.visible=!1;o.setPixelRatio(1),o.setSize(xt,Bt,!1),h.aspect=xt/Bt,h.updateProjectionMatrix(),J?(h.position.set(...J),h.lookAt(...j)):(ut(0),h.updateMatrixWorld()),p.position.copy(h.position),w.position.copy(h.position),E.position.copy(h.position).add(new B(124,97,-330)),E.lookAt(h.position),_e.visible=kt.visible=!1,Vn.torchOn.value=0,o.render(u,h);let It=t.toDataURL("image/png");return h.position.copy(Nt[0]),h.aspect=Nt[1],It},Ns=J=>[(J.ndc.x+1)/2*S,(1-J.ndc.y)/2*x];return{get broken(){return Ot},get quality(){return ct},still:Wn,wall:()=>Xt.map(J=>({name:J.name,up:J.mesh.visible,at:J.ndc&&Ns(J)}))}}var dc=document.querySelector("[data-hero-world]");dc&&(window.MineHero=S_(dc).catch(i=>{console.warn("3D opening unavailable, showing the picture instead:",i),dc.classList.add("no-3d")}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
