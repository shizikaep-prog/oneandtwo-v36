
(()=>{
function buildCamera(Xh,initial){
let {innerWidth,innerHeight,devicePixelRatio}=initial;
let fraction=0,compact,topLimit,bottomLimit,fo=0;
function makeSurface(){return typeof document==='undefined'?new OffscreenCanvas(1,1):document.createElement('canvas')}
// Render the phone at one consistent density during a dolly, even on a slow GPU.
function pixelScale(){
  if(innerWidth<=820){
    return Math.min(Math.max(2,devicePixelRatio),4,4096/Math.max(innerWidth,innerHeight),Math.sqrt(4450000/(innerWidth*innerHeight)));
  }
  return Math.min(Math.max(1.15,devicePixelRatio),2,Math.sqrt(3400000/(innerWidth*innerHeight)));
}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pu=0,Il=1,mu=2;var oo=1,gu=2,An=3,Yn=0,Ne=1,Cn=2;var Wn=0,Xi=1,Ll=2,Ul=3,Dl=4,_u=5,di=100,xu=101,yu=102,Nl=103,Ol=104,vu=200,Mu=201,Su=202,bu=203,aa=204,la=205,Eu=206,Tu=207,wu=208,Au=209,Ru=210,Cu=211,Pu=212,Iu=213,Lu=214,Uu=0,Du=1,Nu=2,Er=3,Ou=4,Fu=5,Bu=6,zu=7,ah=0,Hu=1,ku=2,Xn=0,Vu=1,Gu=2,Wu=3,Ja=4,Xu=5,qu=6;var lh=300,Zi=301,Ji=302,ca=303,ha=304,ao=306,$i=1e3,ln=1001,ua=1002,He=1003,Fl=1004;var Ao=1005;var Qe=1006,Yu=1007;var Rs=1008;var qn=1009,Zu=1010,Ju=1011,$a=1012,ch=1013,Vn=1014,Gn=1015,Cs=1016,hh=1017,uh=1018,pi=1020,$u=1021,cn=1023,Ku=1024,Qu=1025,mi=1026,Ki=1027,ju=1028,dh=1029,td=1030,fh=1031,ph=1033,Ro=33776,Co=33777,Po=33778,Io=33779,Bl=35840,zl=35841,Hl=35842,kl=35843,mh=36196,Vl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Jl=37813,$l=37814,Kl=37815,Ql=37816,jl=37817,tc=37818,ec=37819,nc=37820,ic=37821,Lo=36492,sc=36494,rc=36495,ed=36283,oc=36284,ac=36285,lc=36286;var Tr=2300,wr=2301,Uo=2302,cc=2400,hc=2401,uc=2402;var gh=3e3,gi=3001,nd=3200,id=3201,_h=0,sd=1,je="",xe="srgb",In="srgb-linear",Ka="display-p3",lo="display-p3-linear",Ar="linear",re="srgb",Rr="rec709",Cr="p3";var Ei=7680;var dc=519,rd=512,od=513,ad=514,xh=515,ld=516,cd=517,hd=518,ud=519,fc=35044;var pc="300 es",da=1035,Pn=2e3,Pr=2001,Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mc=1234567,Ms=Math.PI/180,Qi=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Qa(i,t){return(i%t+t)%t}function dd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function pd(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function md(i,t=1){return t-Math.abs(Qa(i,t*2)-t)}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function vd(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(mc=i);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(i){return i*Ms}function bd(i){return i*Qi}function fa(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ir(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Td(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ja={DEG2RAD:Ms,RAD2DEG:Qi,generateUUID:Mi,clamp:Te,euclideanModulo:Qa,mapLinear:dd,inverseLerp:fd,lerp:Ss,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:xd,randFloat:yd,randFloatSpread:vd,seededRandom:Md,degToRad:Sd,radToDeg:bd,isPowerOfTwo:fa,ceilPowerOfTwo:Ed,floorPowerOfTwo:Ir,setQuaternionFromProperEuler:Td,normalize:Be,denormalize:Hi},at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],T=s[1],_=s[4],E=s[7],L=s[2],A=s[5],R=s[8];return r[0]=a*x+o*T+l*L,r[3]=a*m+o*_+l*A,r[6]=a*f+o*E+l*R,r[1]=c*x+h*T+u*L,r[4]=c*m+h*_+u*A,r[7]=c*f+h*E+u*R,r[2]=d*x+p*T+g*L,r[5]=d*m+p*_+g*A,r[8]=d*f+p*E+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Do.makeScale(t,e)),this}rotate(t){return this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Do=new Vt;function yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=Lr("canvas");return i.style.display="block",i}var gc={};function bs(i){i in gc||(gc[i]=!0,console.warn(i))}var _c=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xc=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qs={[In]:{transfer:Ar,primaries:Rr,toReference:i=>i,fromReference:i=>i},[xe]:{transfer:re,primaries:Rr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[lo]:{transfer:Ar,primaries:Cr,toReference:i=>i.applyMatrix3(xc),fromReference:i=>i.applyMatrix3(_c)},[Ka]:{transfer:re,primaries:Cr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(xc),fromReference:i=>i.applyMatrix3(_c).convertLinearToSRGB()}},Ad=new Set([In,lo]),jt={enabled:!0,_workingColorSpace:In,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ad.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Qs[t].toReference,s=Qs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Qs[i].primaries},getTransfer:function(i){return i===je?Ar:Qs[i].transfer}};function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function No(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ti,Ur=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=Lr("canvas")),Ti.width=t.width,Ti.height=t.height;let n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Mi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ur.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,tn=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ln,s=ln,r=Qe,a=Rs,o=cn,l=qn,c=i.DEFAULT_ANISOTROPY,h=je){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Mi(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(bs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===gi?xe:je),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return bs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xe?gi:gh}set encoding(t){bs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===gi?xe:je}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=lh;tn.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,E=(p+1)/2,L=(f+1)/2,A=(h+d)/4,R=(u+x)/4,k=(g+m)/4;return _>E&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=R/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=k/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=k/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends Zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(bs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===gi?xe:je),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Dr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ma=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*x,T=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let L=Math.sqrt(_),A=Math.atan2(L,f*T);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}let E=o*T;if(l=l*m+d*E,c=c*m+p*E,h=h*m+g*E,u=u*m+x*E,m===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new C,yc=new Jn,_i=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),tr.subVectors(this.max,gs),wi.subVectors(t.a,gs),Ai.subVectors(t.b,gs),Ri.subVectors(t.c,gs),Fn.subVectors(Ai,wi),Bn.subVectors(Ri,Ai),ai.subVectors(wi,Ri);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-ai.z,ai.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,ai.z,0,-ai.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-ai.y,ai.x,0];return!Bo(e,wi,Ai,Ri,tr)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,wi,Ai,Ri,tr))?!1:(er.crossVectors(Fn,Bn),e=[er.x,er.y,er.z],Bo(e,wi,Ai,Ri,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Sn=[new C,new C,new C,new C,new C,new C,new C,new C],rn=new C,js=new _i,wi=new C,Ai=new C,Ri=new C,Fn=new C,Bn=new C,ai=new C,gs=new C,tr=new C,er=new C,li=new C;function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){li.fromArray(i,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pd=new _i,_s=new C,zo=new C,Ps=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(zo)),this.expandByPoint(_s.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new C,Ho=new C,nr=new C,zn=new C,ko=new C,ir=new C,Vo=new C,ga=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=zn.dot(this.direction),l=-zn.dot(nr),c=zn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ho).addScaledVector(nr,d),p}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){ko.subVectors(e,t),ir.subVectors(n,t),Vo.crossVectors(ko,ir);let a=this.direction.dot(Vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,t);let l=o*this.direction.dot(ir.crossVectors(zn,ir));if(l<0)return null;let c=o*this.direction.dot(ko.cross(zn));if(c<0||l+c>a)return null;let h=-o*zn.dot(Vo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Ld)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Hn.crossVectors(n,Ze),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Hn.crossVectors(n,Ze)),Hn.normalize(),sr.crossVectors(Ze,Hn),s[0]=Hn.x,s[4]=sr.x,s[8]=Ze.x,s[1]=Hn.y,s[5]=sr.y,s[9]=Ze.y,s[2]=Hn.z,s[6]=sr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],T=n[3],_=n[7],E=n[11],L=n[15],A=s[0],R=s[4],k=s[8],M=s[12],b=s[1],O=s[5],q=s[9],nt=s[13],I=s[2],N=s[6],H=s[10],Z=s[14],Y=s[3],G=s[7],j=s[11],tt=s[15];return r[0]=a*A+o*b+l*I+c*Y,r[4]=a*R+o*O+l*N+c*G,r[8]=a*k+o*q+l*H+c*j,r[12]=a*M+o*nt+l*Z+c*tt,r[1]=h*A+u*b+d*I+p*Y,r[5]=h*R+u*O+d*N+p*G,r[9]=h*k+u*q+d*H+p*j,r[13]=h*M+u*nt+d*Z+p*tt,r[2]=g*A+x*b+m*I+f*Y,r[6]=g*R+x*O+m*N+f*G,r[10]=g*k+x*q+m*H+f*j,r[14]=g*M+x*nt+m*Z+f*tt,r[3]=T*A+_*b+E*I+L*Y,r[7]=T*R+_*O+E*N+L*G,r[11]=T*k+_*q+E*H+L*j,r[15]=T*M+_*nt+E*Z+L*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+x*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],T=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,_=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,E=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,L=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=e*T+n*_+s*E+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=T*R,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*f+n*l*f)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,t[4]=_*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*R,t[8]=E*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*R,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=L*R,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,T=l*c,_=l*h,E=l*u,L=n.x,A=n.y,R=n.z;return s[0]=(1-(x+f))*L,s[1]=(p+E)*L,s[2]=(g-_)*L,s[3]=0,s[4]=(p-E)*A,s[5]=(1-(d+f))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+_)*R,s[9]=(m-T)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ci.set(s[0],s[1],s[2]).length(),a=Ci.set(s[4],s[5],s[6]).length(),o=Ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);let c=1/r,h=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Pn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===Pn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Pr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h,g,x;if(o===Pn)g=(a+r)*u,x=-2*u;else if(o===Pr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ci=new C,on=new ye,Id=new C(0,0,0),Ld=new C(1,1,1),Hn=new C,sr=new C,Ze=new C,vc=new ye,Mc=new Jn,Or=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Or.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,Sc=new C,Pi=new Jn,En=new ye,rr=new C,xs=new C,Dd=new C,Nd=new Jn,bc=new C(1,0,0),Ec=new C(0,1,0),Tc=new C(0,0,1),Od={type:"added"},Fd={type:"removed"},Ce=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Or,n=new Jn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Vt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(bc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return Sc.copy(t).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(xs,rr,this.up):En.lookAt(rr,xs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(En),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Od)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new C(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new C,Tn=new C,Go=new C,wn=new C,Ii=new C,Li=new C,wc=new C,Wo=new C,Xo=new C,qo=new C,or=!1,ki=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Tn.subVectors(n,e),Go.subVectors(t,e);let a=an.dot(an),o=an.dot(Tn),l=an.dot(Go),c=Tn.dot(Tn),h=Tn.dot(Go),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getUV(t,e,n,s,r,a,o,l){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Tn.subVectors(t,e),an.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),an.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Li.subVectors(r,n),Wo.subVectors(t,n);let l=Ii.dot(Wo),c=Li.dot(Wo);if(l<=0&&c<=0)return e.copy(n);Xo.subVectors(t,s);let h=Ii.dot(Xo),u=Li.dot(Xo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ii,a);qo.subVectors(t,r);let p=Ii.dot(qo),g=Li.dot(qo);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Li,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return wc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(wc,o);let f=1/(m+x+d);return a=x*f,o=d*f,e.copy(n).addScaledVector(Ii,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Qa(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yo(a,r,t+1/3),this.g=Yo(a,r,t),this.b=Yo(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return jt.fromWorkingColorSpace(De.copy(this),t),Math.round(Te(De.r*255,0,255))*65536+Math.round(Te(De.g*255,0,255))*256+Math.round(Te(De.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=xe){jt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(ar);let n=Ss(kn.h,ar.h,e),s=Ss(kn.s,ar.s,e),r=Ss(kn.l,ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Gt;Gt.NAMES=vh;var Bd=0,$n=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Xi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new C,lr=new at,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var Br=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var zd=0,Ke=new ye,Zo=new Ce,Ui=new C,Je=new _i,ys=new _i,Ee=new C,Ve=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yh(t)?zr:Br)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Je.min,ys.min),Je.expandByPoint(Ee),Ee.addVectors(Je.max,ys.max),Je.expandByPoint(Ee)):(Je.expandByPoint(ys.min),Je.expandByPoint(ys.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),Ee.add(Ui)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<o;b++)c[b]=new C,h[b]=new C;let u=new C,d=new C,p=new C,g=new at,x=new at,m=new at,f=new C,T=new C;function _(b,O,q){u.fromArray(s,b*3),d.fromArray(s,O*3),p.fromArray(s,q*3),g.fromArray(a,b*2),x.fromArray(a,O*2),m.fromArray(a,q*2),d.sub(u),p.sub(u),x.sub(g),m.sub(g);let nt=1/(x.x*m.y-m.x*x.y);isFinite(nt)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(nt),T.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(nt),c[b].add(f),c[O].add(f),c[q].add(f),h[b].add(T),h[O].add(T),h[q].add(T))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let b=0,O=E.length;b<O;++b){let q=E[b],nt=q.start,I=q.count;for(let N=nt,H=nt+I;N<H;N+=3)_(n[N+0],n[N+1],n[N+2])}let L=new C,A=new C,R=new C,k=new C;function M(b){R.fromArray(r,b*3),k.copy(R);let O=c[b];L.copy(O),L.sub(R.multiplyScalar(R.dot(O))).normalize(),A.crossVectors(k,O);let nt=A.dot(h[b])<0?-1:1;l[b*4]=L.x,l[b*4+1]=L.y,l[b*4+2]=L.z,l[b*4+3]=nt}for(let b=0,O=E.length;b<O;++b){let q=E[b],nt=q.start,I=q.count;for(let N=nt,H=nt+I;N<H;N+=3)M(n[N+0]),M(n[N+1]),M(n[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new ye,ci=new ga,cr=new Ps,Rc=new C,Di=new C,Ni=new C,Oi=new C,Jo=new C,hr=new C,ur=new at,dr=new at,fr=new at,Cc=new C,Pc=new C,Ic=new C,pr=new C,mr=new C,$t=class extends Ce{constructor(t=new Ve,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Jo.fromBufferAttribute(u,t),a?hr.addScaledVector(Jo,h):hr.addScaledVector(Jo.sub(e),h))}e.add(hr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(cr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(cr,Rc)===null||ci.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),ci.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=T,L=_;E<L;E+=3){let A=o.getX(E),R=o.getX(E+1),k=o.getX(E+2);s=gr(this,f,t,n,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=o.getX(m),_=o.getX(m+1),E=o.getX(m+2);s=gr(this,a,t,n,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=T,L=_;E<L;E+=3){let A=E,R=E+1,k=E+2;s=gr(this,f,t,n,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=m,_=m+1,E=m+2;s=gr(this,a,t,n,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hd(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yn,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Di),i.getVertexPosition(l,Ni),i.getVertexPosition(c,Oi);let h=Hd(i,t,e,n,Di,Ni,Oi,pr);if(h){s&&(ur.fromBufferAttribute(s,o),dr.fromBufferAttribute(s,l),fr.fromBufferAttribute(s,c),h.uv=ki.getInterpolation(pr,Di,Ni,Oi,ur,dr,fr,new at)),r&&(ur.fromBufferAttribute(r,o),dr.fromBufferAttribute(r,l),fr.fromBufferAttribute(r,c),h.uv1=ki.getInterpolation(pr,Di,Ni,Oi,ur,dr,fr,new at),h.uv2=h.uv1),a&&(Cc.fromBufferAttribute(a,o),Pc.fromBufferAttribute(a,l),Ic.fromBufferAttribute(a,c),h.normal=ki.getInterpolation(pr,Di,Ni,Oi,Cc,Pc,Ic,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};ki.getNormal(Di,Ni,Oi,u.normal),h.face=u}return h}var Un=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(x,m,f,T,_,E,L,A,R,k,M){let b=E/R,O=L/k,q=E/2,nt=L/2,I=A/2,N=R+1,H=k+1,Z=0,Y=0,G=new C;for(let j=0;j<H;j++){let tt=j*O-nt;for(let ut=0;ut<N;ut++){let V=ut*b-q;G[x]=V*T,G[m]=tt*_,G[f]=I,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[f]=A>0?1:-1,h.push(G.x,G.y,G.z),u.push(ut/R),u.push(1-j/k),Z+=1}}for(let j=0;j<k;j++)for(let tt=0;tt<R;tt++){let ut=d+tt+N*j,V=d+tt+N*(j+1),$=d+(tt+1)+N*(j+1),dt=d+(tt+1)+N*j;l.push(ut,V,dt),l.push(V,$,dt),Y+=6}o.addGroup(p,Y,M),p+=Y,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){return i.getRenderTarget()===null?i.outputColorSpace:jt.workingColorSpace}var Vd={clone:ji,merge:ze},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Re=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fi=-90,Bi=1,_a=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Fi,Bi,t,e);s.layers=this.layers,this.add(s);let r=new Re(Fi,Bi,t,e);r.layers=this.layers,this.add(r);let a=new Re(Fi,Bi,t,e);a.layers=this.layers,this.add(a);let o=new Re(Fi,Bi,t,e);o.layers=this.layers,this.add(o);let l=new Re(Fi,Bi,t,e);l.layers=this.layers,this.add(l);let c=new Re(Fi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends tn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(bs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===gi?xe:je),this.texture=new kr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Wn});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=Qe),new _a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$o=new C,Xd=new C,qd=new Vt,Rn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hi=new Ps,_r=new C,Is=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],T=s[13],_=s[14],E=s[15];if(n[0].setComponents(l-r,d-c,m-p,E-f).normalize(),n[1].setComponents(l+r,d+c,m+p,E+f).normalize(),n[2].setComponents(l+a,d+h,m+g,E+T).normalize(),n[3].setComponents(l-a,d-h,m-g,E-T).normalize(),n[4].setComponents(l-o,d-u,m-x,E-_).normalize(),e===Pn)n[5].setComponents(l+o,d+u,m+x,E+_).normalize();else if(e===Pr)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),p.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let f=g[x];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var xn=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let _=0;_<c;_++){let E=_*u-r;g.push(E,-T,0),x.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let _=T+c*f,E=T+c*(f+1),L=T+1+c*(f+1),A=T+1+c*f;p.push(_,E,A),p.push(E,L,A)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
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
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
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
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Vf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Zf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,hp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Up=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
}`,Jp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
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
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
}`,om=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ym=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,vm=`#define TOON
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
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Am=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Bt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:$d,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:of,bsdfs:af,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:xf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:vf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:bf,emissivemap_pars_fragment:Ef,colorspace_fragment:Tf,colorspace_pars_fragment:wf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Vf,envmap_vertex:If,fog_vertex:Lf,fog_pars_vertex:Uf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Of,lightmap_fragment:Ff,lightmap_pars_fragment:Bf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Hf,lights_pars_begin:kf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:Zf,lights_fragment_begin:Jf,lights_fragment_maps:$f,lights_fragment_end:Kf,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:op,metalnessmap_pars_fragment:ap,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:bp,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:wp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Lp,shadowmask_pars_fragment:Up,skinbase_vertex:Dp,skinning_pars_vertex:Np,skinning_vertex:Op,skinnormal_vertex:Fp,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:Hp,tonemapping_pars_fragment:kp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:$p,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:jp,depth_vert:tm,depth_frag:em,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:om,linedashed_frag:am,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:_m,meshphysical_vert:xm,meshphysical_frag:ym,meshtoon_vert:vm,meshtoon_frag:Mm,points_vert:Sm,points_frag:bm,shadow_vert:Em,shadow_frag:Tm,sprite_vert:wm,sprite_frag:Am},ot={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},_n={basic:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:ze([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:ze([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:ze([ot.points,ot.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:ze([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:ze([ot.common,ot.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:ze([ot.sprite,ot.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:ze([ot.common,ot.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:ze([ot.lights,ot.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};_n.physical={uniforms:ze([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var xr={r:0,b:0,g:0};function Rm(i,t,e,n,s,r,a){let o=new Gt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(m,f){let T=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),T=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ao)?(h===void 0&&(h=new $t(new Un(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:ji(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $t(new xn(2,2),new Dn({name:"BackgroundMaterial",uniforms:ji(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,f){m.getRGB(xr,Mh(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),l=f,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function Cm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(I,N,H,Z,Y){let G=!1;if(a){let j=x(Z,H,N);c!==j&&(c=j,p(c.object)),G=f(I,Z,H,Y),G&&T(I,Z,H,Y)}else{let j=N.wireframe===!0;(c.geometry!==Z.id||c.program!==H.id||c.wireframe!==j)&&(c.geometry=Z.id,c.program=H.id,c.wireframe=j,G=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,k(I,N,H,Z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,N,H){let Z=H.wireframe===!0,Y=o[I.id];Y===void 0&&(Y={},o[I.id]=Y);let G=Y[N.id];G===void 0&&(G={},Y[N.id]=G);let j=G[Z];return j===void 0&&(j=m(d()),G[Z]=j),j}function m(I){let N=[],H=[],Z=[];for(let Y=0;Y<s;Y++)N[Y]=0,H[Y]=0,Z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:Z,object:I,attributes:{},index:null}}function f(I,N,H,Z){let Y=c.attributes,G=N.attributes,j=0,tt=H.getAttributes();for(let ut in tt)if(tt[ut].location>=0){let $=Y[ut],dt=G[ut];if(dt===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),$===void 0||$.attribute!==dt||dt&&$.data!==dt.data)return!0;j++}return c.attributesNum!==j||c.index!==Z}function T(I,N,H,Z){let Y={},G=N.attributes,j=0,tt=H.getAttributes();for(let ut in tt)if(tt[ut].location>=0){let $=G[ut];$===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let dt={};dt.attribute=$,$&&$.data&&(dt.data=$.data),Y[ut]=dt,j++}c.attributes=Y,c.attributesNum=j,c.index=Z}function _(){let I=c.newAttributes;for(let N=0,H=I.length;N<H;N++)I[N]=0}function E(I){L(I,0)}function L(I,N){let H=c.newAttributes,Z=c.enabledAttributes,Y=c.attributeDivisors;H[I]=1,Z[I]===0&&(i.enableVertexAttribArray(I),Z[I]=1),Y[I]!==N&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,N),Y[I]=N)}function A(){let I=c.newAttributes,N=c.enabledAttributes;for(let H=0,Z=N.length;H<Z;H++)N[H]!==I[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function R(I,N,H,Z,Y,G,j){j===!0?i.vertexAttribIPointer(I,N,H,Y,G):i.vertexAttribPointer(I,N,H,Z,Y,G)}function k(I,N,H,Z){if(n.isWebGL2===!1&&(I.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Y=Z.attributes,G=H.getAttributes(),j=N.defaultAttributeValues;for(let tt in G){let ut=G[tt];if(ut.location>=0){let V=Y[tt];if(V===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let $=V.normalized,dt=V.itemSize,yt=e.get(V);if(yt===void 0)continue;let mt=yt.buffer,At=yt.type,Ut=yt.bytesPerElement,vt=n.isWebGL2===!0&&(At===i.INT||At===i.UNSIGNED_INT||V.gpuType===ch);if(V.isInterleavedBufferAttribute){let It=V.data,w=It.stride,st=V.offset;if(It.isInstancedInterleavedBuffer){for(let X=0;X<ut.locationSize;X++)L(ut.location+X,It.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let X=0;X<ut.locationSize;X++)E(ut.location+X);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let X=0;X<ut.locationSize;X++)R(ut.location+X,dt/ut.locationSize,At,$,w*Ut,(st+dt/ut.locationSize*X)*Ut,vt)}else{if(V.isInstancedBufferAttribute){for(let It=0;It<ut.locationSize;It++)L(ut.location+It,V.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let It=0;It<ut.locationSize;It++)E(ut.location+It);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let It=0;It<ut.locationSize;It++)R(ut.location+It,dt/ut.locationSize,At,$,dt*Ut,dt/ut.locationSize*It*Ut,vt)}}else if(j!==void 0){let $=j[tt];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(ut.location,$);break;case 3:i.vertexAttrib3fv(ut.location,$);break;case 4:i.vertexAttrib4fv(ut.location,$);break;default:i.vertexAttrib1fv(ut.location,$)}}}}A()}function M(){q();for(let I in o){let N=o[I];for(let H in N){let Z=N[H];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete N[H]}delete o[I]}}function b(I){if(o[I.id]===void 0)return;let N=o[I.id];for(let H in N){let Z=N[H];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete N[H]}delete o[I.id]}function O(I){for(let N in o){let H=o[N];if(H[I.id]===void 0)continue;let Z=H[I.id];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete H[I.id]}}function q(){nt(),h=!0,c!==l&&(c=l,p(c.object))}function nt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:q,resetDefaultState:nt,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:E,disableUnusedAttributes:A}}function Pm(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Im(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,E=a||t.has("OES_texture_float"),L=_&&E,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:T,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:L,maxSamples:A}}function Lm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,_=T*4,E=f.clippingState||null;l.value=E,E=h(g,d,_,p);for(let L=0;L!==_;++L)E[L]=e[L];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,E=p;_!==x;++_,E+=4)a.copy(u[_]).applyMatrix4(T,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Um(i){let t=new WeakMap;function e(a,o){return o===ca?a.mapping=Zi:o===ha&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ca||o===ha)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xa(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vr=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vi=4,Lc=[.125,.215,.35,.446,.526,.582],fi=20,Ko=new Vr,Uc=new Gt,Qo=null,jo=0,ta=0,ui=(1+Math.sqrt(5))/2,zi=1/ui,Dc=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,ui,zi),new C(0,ui,-zi),new C(zi,0,ui),new C(-zi,0,ui),new C(ui,zi,0),new C(-ui,zi,0)],ts=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,jo,ta),t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Cs,format:cn,colorSpace:In,depthBuffer:!1},s=Nc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Nm(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,s){let o=new Re(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Uc),h.toneMapping=Xn,h.autoClear=!1;let p=new ke({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new $t(new Un,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Uc),x=!0);for(let f=0;f<6;f++){let T=f%3;T===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):T===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let _=this._cubeSize;yr(s,T*_,f>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ko)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Dc[(s-1)%Dc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);let f=[],T=0;for(let R=0;R<fi;++R){let k=R/x,M=Math.exp(-k*k/2);f.push(M),R===0?T+=M:R<m&&(T+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let E=this._sizeLods[s],L=3*E*(s>_-Vi?s-_+Vi:0),A=4*(this._cubeSize-E);yr(e,L,A,3*E,2*E),l.setRenderTarget(e),l.render(u,Ko)}};function Dm(i){let t=[],e=[],n=[],s=i,r=i-Vi+1+Lc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Vi?l=Lc[a-i+Vi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*p),_=new Float32Array(m*g*p),E=new Float32Array(f*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,k=A>2?0:-1,M=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];T.set(M,x*g*A),_.set(d,m*g*A);let b=[A,A,A,A,A,A];E.set(b,f*g*A)}let L=new Ve;L.setAttribute("position",new Xe(T,x)),L.setAttribute("uv",new Xe(_,m)),L.setAttribute("faceIndex",new Xe(E,f)),t.push(L),s>Vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nc(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nm(i,t,e){let n=new Float32Array(fi),s=new C(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Oc(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Fc(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Om(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ca||l===ha,h=l===Zi||l===Ji;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new ts(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ts(i));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let _=0,E=T.length;_<E;_+=3){let L=T[_+0],A=T[_+1],R=T[_+2];d.push(L,A,A,R,R,L)}}else if(g!==void 0){let T=g.array;x=g.version;for(let _=0,E=T.length/3-1;_<E;_+=3){let L=_+0,A=_+1,R=_+2;d.push(L,A,A,R,R,L)}}else return;let m=new(yh(d)?zr:Br)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function zm(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,g){i.drawElements(r,g,o,p*l),e.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,o,p*l,x),e.update(g,r,x)}function d(p,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<x;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let f=0;for(let T=0;T<x;T++)f+=g[T];e.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function km(i,t){return i[0]-t[0]}function Vm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Gm(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new ae,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let T=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],k=0;T===!0&&(k=1),_===!0&&(k=2),E===!0&&(k=3);let M=h.attributes.position.count*k,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let O=new Float32Array(M*b*4*g),q=new Nr(O,M,b,g);q.type=Gn,q.needsUpdate=!0;let nt=k*4;for(let N=0;N<g;N++){let H=L[N],Z=A[N],Y=R[N],G=M*b*4*N;for(let j=0;j<H.count;j++){let tt=j*nt;T===!0&&(a.fromBufferAttribute(H,j),O[G+tt+0]=a.x,O[G+tt+1]=a.y,O[G+tt+2]=a.z,O[G+tt+3]=0),_===!0&&(a.fromBufferAttribute(Z,j),O[G+tt+4]=a.x,O[G+tt+5]=a.y,O[G+tt+6]=a.z,O[G+tt+7]=0),E===!0&&(a.fromBufferAttribute(Y,j),O[G+tt+8]=a.x,O[G+tt+9]=a.y,O[G+tt+10]=a.z,O[G+tt+11]=Y.itemSize===4?a.w:1)}}x={count:g,texture:q,size:new at(M,b)},r.set(h,x),h.addEventListener("dispose",I)}let m=0;for(let T=0;T<d.length;T++)m+=d[T];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let _=0;_<p;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<p;_++){let E=g[_];E[0]=_,E[1]=d[_]}g.sort(Vm);for(let _=0;_<8;_++)_<p&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(km);let x=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let E=o[_],L=E[0],A=E[1];L!==Number.MAX_SAFE_INTEGER&&A?(x&&h.getAttribute("morphTarget"+_)!==x[L]&&h.setAttribute("morphTarget"+_,x[L]),m&&h.getAttribute("morphNormal"+_)!==m[L]&&h.setAttribute("morphNormal"+_,m[L]),s[_]=A,f+=A):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let T=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",T),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Wm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Gr=class extends tn{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:mi,h!==mi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mi&&(n=Vn),n===void 0&&h===Ki&&(n=pi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bh=new tn,Eh=new Gr(1,1);Eh.compareFunction=xh;var Th=new Nr,wh=new ma,Ah=new kr,Bc=[],zc=[],Hc=new Float32Array(16),kc=new Float32Array(9),Vc=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function co(i,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Vc.set(n),i.uniformMatrix2fv(this.addr,!1,Vc),Me(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),Me(e,n)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Hc.set(n),i.uniformMatrix4fv(this.addr,!1,Hc),Me(e,n)}}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Eh:bh;e.setTexture2D(t||r,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wh,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ah,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _g(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function yg(i,t){i.uniform2iv(this.addr,t)}function vg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function bg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function wg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bh,r[a])}function Ag(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wh,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ah,r[a])}function Cg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Th,r[a])}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}var ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}},va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}},Ma=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ea=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function Ig(i,t,e){let n=i.name,s=n.length;for(ea.lastIndex=0;;){let r=ea.exec(n),a=ea.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gc(e,c===void 0?new ya(o,i,t):new va(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ma(o),Gc(e,u)),e=u}}}var Yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ig(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lg=37297,Ug=0;function Dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ng(i){let t=jt.getPrimaries(jt.workingColorSpace),e=jt.getPrimaries(i),n;switch(t===e?n="":t===Cr&&e===Rr?n="LinearDisplayP3ToLinearSRGB":t===Rr&&e===Cr&&(n="LinearSRGBToLinearDisplayP3"),i){case In:case lo:return[n,"LinearTransferOETF"];case xe:case Ka:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Xc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Dg(i.getShaderSource(t),a)}else return s}function Og(i,t){let e=Ng(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Fg(i,t){let e;switch(t){case Vu:e="Linear";break;case Gu:e="Reinhard";break;case Wu:e="OptimizedCineon";break;case Ja:e="ACESFilmic";break;case qu:e="AgX";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Bg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Gi).join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Gi).join(`
`)}function Hg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gi(i){return i!==""}function qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sa(i){return i.replace(Vg,Wg)}var Gg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Wg(i,t){let e=Bt[t];if(e===void 0){let n=Gg.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sa(e)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(Xg,qg)}function qg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ji&&(t="ENVMAP_MODE_REFRACTION"),t}function $g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Hu:t="ENVMAP_BLENDING_MIX";break;case ku:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yg(e),c=Zg(e),h=Jg(e),u=$g(e),d=Kg(e),p=e.isWebGL2?"":Bg(e),g=zg(e),x=Hg(r),m=s.createProgram(),f,T,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gi).join(`
`),f.length>0&&(f+=`
`),T=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gi).join(`
`),T.length>0&&(T+=`
`)):(f=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),T=[p,Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gi).join(`
`)),a=Sa(a),a=qc(a,e),a=Yc(a,e),o=Sa(o),o=qc(o,e),o=Yc(o,e),a=Zc(a),o=Zc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,T=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+T);let E=_+f+a,L=_+T+o,A=Wc(s,s.VERTEX_SHADER,E),R=Wc(s,s.FRAGMENT_SHADER,L);s.attachShader(m,A),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function k(q){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(A).trim(),N=s.getShaderInfoLog(R).trim(),H=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,R);else{let Y=Xc(s,A,"vertex"),G=Xc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+nt+`
`+Y+`
`+G)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(I===""||N==="")&&(Z=!1);Z&&(q.diagnostics={runnable:H,programLog:nt,vertexShader:{log:I,prefix:f},fragmentShader:{log:N,prefix:T}})}s.deleteShader(A),s.deleteShader(R),M=new Yi(s,m),b=kg(s,m)}let M;this.getUniforms=function(){return M===void 0&&k(this),M};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,Lg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var jg=0,ba=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ea(t),e.set(t,n)),n}},Ea=class{constructor(t){this.id=jg++,this.code=t,this.usedTimes=0}};function t0(i,t,e,n,s,r,a){let o=new Fr,l=new ba,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,b,O,q,nt){let I=q.fog,N=nt.geometry,H=M.isMeshStandardMaterial?q.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),Y=Z&&Z.mapping===ao?Z.image.height:null,G=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=j!==void 0?j.length:0,ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let V,$,dt,yt;if(G){let Oe=_n[G];V=Oe.vertexShader,$=Oe.fragmentShader}else V=M.vertexShader,$=M.fragmentShader,l.update(M),dt=l.getVertexShaderID(M),yt=l.getFragmentShaderID(M);let mt=i.getRenderTarget(),At=nt.isInstancedMesh===!0,Ut=nt.isBatchedMesh===!0,vt=!!M.map,It=!!M.matcap,w=!!Z,st=!!M.aoMap,X=!!M.lightMap,it=!!M.bumpMap,W=!!M.normalMap,St=!!M.displacementMap,ft=!!M.emissiveMap,v=!!M.metalnessMap,y=!!M.roughnessMap,D=M.anisotropy>0,et=M.clearcoat>0,K=M.iridescence>0,J=M.sheen>0,xt=M.transmission>0,lt=D&&!!M.anisotropyMap,gt=et&&!!M.clearcoatMap,Et=et&&!!M.clearcoatNormalMap,Nt=et&&!!M.clearcoatRoughnessMap,Q=K&&!!M.iridescenceMap,Jt=K&&!!M.iridescenceThicknessMap,Xt=J&&!!M.sheenColorMap,Lt=J&&!!M.sheenRoughnessMap,bt=!!M.specularMap,_t=!!M.specularColorMap,Ft=!!M.specularIntensityMap,Kt=xt&&!!M.transmissionMap,ue=xt&&!!M.thicknessMap,Ht=!!M.gradientMap,rt=!!M.alphaMap,P=M.alphaTest>0,ct=!!M.alphaHash,ht=!!M.extensions,Rt=!!N.attributes.uv1,Tt=!!N.attributes.uv2,ee=!!N.attributes.uv3,ne=Xn;return M.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ne=i.toneMapping),{isWebGL2:h,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:$,defines:M.defines,customVertexShaderID:dt,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ut,instancing:At,instancingColor:At&&nt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:In,map:vt,matcap:It,envMap:w,envMapMode:w&&Z.mapping,envMapCubeUVHeight:Y,aoMap:st,lightMap:X,bumpMap:it,normalMap:W,displacementMap:d&&St,emissiveMap:ft,normalMapObjectSpace:W&&M.normalMapType===sd,normalMapTangentSpace:W&&M.normalMapType===_h,metalnessMap:v,roughnessMap:y,anisotropy:D,anisotropyMap:lt,clearcoat:et,clearcoatMap:gt,clearcoatNormalMap:Et,clearcoatRoughnessMap:Nt,iridescence:K,iridescenceMap:Q,iridescenceThicknessMap:Jt,sheen:J,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:bt,specularColorMap:_t,specularIntensityMap:Ft,transmission:xt,transmissionMap:Kt,thicknessMap:ue,gradientMap:Ht,opaque:M.transparent===!1&&M.blending===Xi,alphaMap:rt,alphaTest:P,alphaHash:ct,combine:M.combine,mapUv:vt&&x(M.map.channel),aoMapUv:st&&x(M.aoMap.channel),lightMapUv:X&&x(M.lightMap.channel),bumpMapUv:it&&x(M.bumpMap.channel),normalMapUv:W&&x(M.normalMap.channel),displacementMapUv:St&&x(M.displacementMap.channel),emissiveMapUv:ft&&x(M.emissiveMap.channel),metalnessMapUv:v&&x(M.metalnessMap.channel),roughnessMapUv:y&&x(M.roughnessMap.channel),anisotropyMapUv:lt&&x(M.anisotropyMap.channel),clearcoatMapUv:gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(M.sheenRoughnessMap.channel),specularMapUv:bt&&x(M.specularMap.channel),specularColorMapUv:_t&&x(M.specularColorMap.channel),specularIntensityMapUv:Ft&&x(M.specularIntensityMap.channel),transmissionMapUv:Kt&&x(M.transmissionMap.channel),thicknessMapUv:ue&&x(M.thicknessMap.channel),alphaMapUv:rt&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(W||D),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Tt,vertexUv3s:ee,pointsUvs:nt.isPoints===!0&&!!N.attributes.uv&&(vt||rt),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:nt.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,useLegacyLights:i._useLegacyLights,decodeVideoTexture:vt&&M.map.isVideoTexture===!0&&jt.getTransfer(M.map.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Ne,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ht&&M.extensions.derivatives===!0,extensionFragDepth:ht&&M.extensions.fragDepth===!0,extensionDrawBuffers:ht&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)b.push(O),b.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(T(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function T(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function E(M){let b=g[M.type],O;if(b){let q=_n[b];O=Vd.clone(q.uniforms)}else O=M.uniforms;return O}function L(M,b){let O;for(let q=0,nt=c.length;q<nt;q++){let I=c[q];if(I.cacheKey===b){O=I,++O.usedTimes;break}}return O===void 0&&(O=new Qg(i,b,M,r),c.push(O)),O}function A(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:E,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:k}}function e0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||n0),n.length>1&&n.sort(d||$c),s.length>1&&s.sort(d||$c)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function i0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kc,i.set(n,[a])):s>=r.length?(a=new Kc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function s0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Gt};break;case"SpotLight":e={position:new C,direction:new C,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function r0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o0=0;function a0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l0(i,t){let e=new s0,n=r0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,a=new ye,o=new ye;function l(h,u){let d=0,p=0,g=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let x=0,m=0,f=0,T=0,_=0,E=0,L=0,A=0,R=0,k=0,M=0;h.sort(a0);let b=u===!0?Math.PI:1;for(let q=0,nt=h.length;q<nt;q++){let I=h[q],N=I.color,H=I.intensity,Z=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*H*b,p+=N.g*H*b,g+=N.b*H*b;else if(I.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(I.sh.coefficients[G],H);M++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*b),I.castShadow){let j=I.shadow,tt=n.get(I);tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,s.directionalShadow[x]=tt,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=I.shadow.matrix,E++}s.directional[x]=G,x++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(H*b),G.distance=Z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,s.spot[f]=G;let j=I.shadow;if(I.map&&(s.spotLightMap[R]=I.map,R++,j.updateMatrices(I),I.castShadow&&k++),s.spotLightMatrix[f]=j.matrix,I.castShadow){let tt=n.get(I);tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,s.spotShadow[f]=tt,s.spotShadowMap[f]=Y,A++}f++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(H),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),s.rectArea[T]=G,T++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*b),G.distance=I.distance,G.decay=I.decay,I.castShadow){let j=I.shadow,tt=n.get(I);tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,tt.shadowCameraNear=j.camera.near,tt.shadowCameraFar=j.camera.far,s.pointShadow[m]=tt,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=I.shadow.matrix,L++}s.point[m]=G,m++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(H*b),G.groundColor.copy(I.groundColor).multiplyScalar(H*b),s.hemi[_]=G,_++}}T>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==x||O.pointLength!==m||O.spotLength!==f||O.rectAreaLength!==T||O.hemiLength!==_||O.numDirectionalShadows!==E||O.numPointShadows!==L||O.numSpotShadows!==A||O.numSpotMaps!==R||O.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=T,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=A+R-k,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=M,O.directionalLength=x,O.pointLength=m,O.spotLength=f,O.rectAreaLength=T,O.hemiLength=_,O.numDirectionalShadows=E,O.numPointShadows=L,O.numSpotShadows=A,O.numSpotMaps=R,O.numLightProbes=M,s.version=o0++)}function c(h,u){let d=0,p=0,g=0,x=0,m=0,f=u.matrixWorldInverse;for(let T=0,_=h.length;T<_;T++){let E=h[T];if(E.isDirectionalLight){let L=s.directional[d];L.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),d++}else if(E.isSpotLight){let L=s.spot[g];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(f),L.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let L=s.rectArea[x];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(f),o.identity(),a.copy(E.matrixWorld),a.premultiply(f),o.extractRotation(a),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let L=s.point[p];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(f),p++}else if(E.isHemisphereLight){let L=s.hemi[m];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:s}}function Qc(i,t){let e=new l0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c0(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Qc(i,t),e.set(r,[l])):a>=o.length?(l=new Qc(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ta=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},h0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d0(i,t,e){let n=new Is,s=new at,r=new at,a=new ae,o=new Ta({depthPacking:id}),l=new wa,c={},h=e.maxTextureSize,u={[Yn]:Ne,[Ne]:Yn,[Cn]:Cn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:h0,fragmentShader:u0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let f=this.type;this.render=function(A,R,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Wn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let nt=f!==An&&this.type===An,I=f===An&&this.type!==An;for(let N=0,H=A.length;N<H;N++){let Z=A[N],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let G=Y.getFrameExtents();if(s.multiply(G),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,Y.mapSize.y=r.y)),Y.map===null||nt===!0||I===!0){let tt=this.type!==An?{minFilter:He,magFilter:He}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ln(s.x,s.y,tt),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let j=Y.getViewportCount();for(let tt=0;tt<j;tt++){let ut=Y.getViewport(tt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),q.viewport(a),Y.updateMatrices(Z,tt),n=Y.getFrustum(),E(R,k,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===An&&T(Y,k),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,O)};function T(A,R){let k=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,k,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,k,p,x,null)}function _(A,R,k,M){let b=null,O=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)b=O;else if(b=k.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let q=b.uuid,nt=R.uuid,I=c[q];I===void 0&&(I={},c[q]=I);let N=I[nt];N===void 0&&(N=b.clone(),I[nt]=N,R.addEventListener("dispose",L)),b=N}if(b.visible=R.visible,b.wireframe=R.wireframe,M===An?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=i.properties.get(b);q.light=k}return b}function E(A,R,k,M,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===An)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let nt=t.update(A),I=A.material;if(Array.isArray(I)){let N=nt.groups;for(let H=0,Z=N.length;H<Z;H++){let Y=N[H],G=I[Y.materialIndex];if(G&&G.visible){let j=_(A,G,M,b);A.onBeforeShadow(i,A,R,k,nt,j,Y),i.renderBufferDirect(k,null,nt,j,A,Y),A.onAfterShadow(i,A,R,k,nt,j,Y)}}}else if(I.visible){let N=_(A,I,M,b);A.onBeforeShadow(i,A,R,k,nt,N,null),i.renderBufferDirect(k,null,nt,N,A,null),A.onAfterShadow(i,A,R,k,nt,N,null)}}let q=A.children;for(let nt=0,I=q.length;nt<I;nt++)E(q[nt],R,k,M,b)}function L(A){A.target.removeEventListener("dispose",L);for(let k in c){let M=c[k],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function f0(i,t,e){let n=e.isWebGL2;function s(){let P=!1,ct=new ae,ht=null,Rt=new ae(0,0,0,0);return{setMask:function(Tt){ht!==Tt&&!P&&(i.colorMask(Tt,Tt,Tt,Tt),ht=Tt)},setLocked:function(Tt){P=Tt},setClear:function(Tt,ee,ne,Se,Oe){Oe===!0&&(Tt*=Se,ee*=Se,ne*=Se),ct.set(Tt,ee,ne,Se),Rt.equals(ct)===!1&&(i.clearColor(Tt,ee,ne,Se),Rt.copy(ct))},reset:function(){P=!1,ht=null,Rt.set(-1,0,0,0)}}}function r(){let P=!1,ct=null,ht=null,Rt=null;return{setTest:function(Tt){Tt?Ut(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Tt){ct!==Tt&&!P&&(i.depthMask(Tt),ct=Tt)},setFunc:function(Tt){if(ht!==Tt){switch(Tt){case Uu:i.depthFunc(i.NEVER);break;case Du:i.depthFunc(i.ALWAYS);break;case Nu:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Ou:i.depthFunc(i.EQUAL);break;case Fu:i.depthFunc(i.GEQUAL);break;case Bu:i.depthFunc(i.GREATER);break;case zu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Tt}},setLocked:function(Tt){P=Tt},setClear:function(Tt){Rt!==Tt&&(i.clearDepth(Tt),Rt=Tt)},reset:function(){P=!1,ct=null,ht=null,Rt=null}}}function a(){let P=!1,ct=null,ht=null,Rt=null,Tt=null,ee=null,ne=null,Se=null,Oe=null;return{setTest:function(ie){P||(ie?Ut(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!P&&(i.stencilMask(ie),ct=ie)},setFunc:function(ie,Fe,gn){(ht!==ie||Rt!==Fe||Tt!==gn)&&(i.stencilFunc(ie,Fe,gn),ht=ie,Rt=Fe,Tt=gn)},setOp:function(ie,Fe,gn){(ee!==ie||ne!==Fe||Se!==gn)&&(i.stencilOp(ie,Fe,gn),ee=ie,ne=Fe,Se=gn)},setLocked:function(ie){P=ie},setClear:function(ie){Oe!==ie&&(i.clearStencil(ie),Oe=ie)},reset:function(){P=!1,ct=null,ht=null,Rt=null,Tt=null,ee=null,ne=null,Se=null,Oe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,x=[],m=null,f=!1,T=null,_=null,E=null,L=null,A=null,R=null,k=null,M=new Gt(0,0,0),b=0,O=!1,q=null,nt=null,I=null,N=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,G=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=G>=2);let tt=null,ut={},V=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),dt=new ae().fromArray(V),yt=new ae().fromArray($);function mt(P,ct,ht,Rt){let Tt=new Uint8Array(4),ee=i.createTexture();i.bindTexture(P,ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<ht;ne++)n&&(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)?i.texImage3D(ct,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ct+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return ee}let At={};At[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(At[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ut(i.DEPTH_TEST),l.setFunc(Er),ft(!1),v(Il),Ut(i.CULL_FACE),W(Wn);function Ut(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function vt(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function It(P,ct){return p[P]!==ct?(i.bindFramebuffer(P,ct),p[P]=ct,n&&(P===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ct),P===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ct)),!0):!1}function w(P,ct){let ht=x,Rt=!1;if(P)if(ht=g.get(ct),ht===void 0&&(ht=[],g.set(ct,ht)),P.isWebGLMultipleRenderTargets){let Tt=P.texture;if(ht.length!==Tt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,ne=Tt.length;ee<ne;ee++)ht[ee]=i.COLOR_ATTACHMENT0+ee;ht.length=Tt.length,Rt=!0}}else ht[0]!==i.COLOR_ATTACHMENT0&&(ht[0]=i.COLOR_ATTACHMENT0,Rt=!0);else ht[0]!==i.BACK&&(ht[0]=i.BACK,Rt=!0);Rt&&(e.isWebGL2?i.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function st(P){return m!==P?(i.useProgram(P),m=P,!0):!1}let X={[di]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};if(n)X[Nl]=i.MIN,X[Ol]=i.MAX;else{let P=t.get("EXT_blend_minmax");P!==null&&(X[Nl]=P.MIN_EXT,X[Ol]=P.MAX_EXT)}let it={[vu]:i.ZERO,[Mu]:i.ONE,[Su]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function W(P,ct,ht,Rt,Tt,ee,ne,Se,Oe,ie){if(P===Wn){f===!0&&(vt(i.BLEND),f=!1);return}if(f===!1&&(Ut(i.BLEND),f=!0),P!==_u){if(P!==T||ie!==O){if((_!==di||A!==di)&&(i.blendEquation(i.FUNC_ADD),_=di,A=di),ie)switch(P){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,L=null,R=null,k=null,M.set(0,0,0),b=0,T=P,O=ie}return}Tt=Tt||ct,ee=ee||ht,ne=ne||Rt,(ct!==_||Tt!==A)&&(i.blendEquationSeparate(X[ct],X[Tt]),_=ct,A=Tt),(ht!==E||Rt!==L||ee!==R||ne!==k)&&(i.blendFuncSeparate(it[ht],it[Rt],it[ee],it[ne]),E=ht,L=Rt,R=ee,k=ne),(Se.equals(M)===!1||Oe!==b)&&(i.blendColor(Se.r,Se.g,Se.b,Oe),M.copy(Se),b=Oe),T=P,O=!1}function St(P,ct){P.side===Cn?vt(i.CULL_FACE):Ut(i.CULL_FACE);let ht=P.side===Ne;ct&&(ht=!ht),ft(ht),P.blending===Xi&&P.transparent===!1?W(Wn):W(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),o.setMask(P.colorWrite);let Rt=P.stencilWrite;c.setTest(Rt),Rt&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),D(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ut(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(P){q!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),q=P)}function v(P){P!==pu?(Ut(i.CULL_FACE),P!==nt&&(P===Il?i.cullFace(i.BACK):P===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),nt=P}function y(P){P!==I&&(Y&&i.lineWidth(P),I=P)}function D(P,ct,ht){P?(Ut(i.POLYGON_OFFSET_FILL),(N!==ct||H!==ht)&&(i.polygonOffset(ct,ht),N=ct,H=ht)):vt(i.POLYGON_OFFSET_FILL)}function et(P){P?Ut(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function K(P){P===void 0&&(P=i.TEXTURE0+Z-1),tt!==P&&(i.activeTexture(P),tt=P)}function J(P,ct,ht){ht===void 0&&(tt===null?ht=i.TEXTURE0+Z-1:ht=tt);let Rt=ut[ht];Rt===void 0&&(Rt={type:void 0,texture:void 0},ut[ht]=Rt),(Rt.type!==P||Rt.texture!==ct)&&(tt!==ht&&(i.activeTexture(ht),tt=ht),i.bindTexture(P,ct||At[P]),Rt.type=P,Rt.texture=ct)}function xt(){let P=ut[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Jt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ft(P){dt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),dt.copy(P))}function Kt(P){yt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function ue(P,ct){let ht=u.get(ct);ht===void 0&&(ht=new WeakMap,u.set(ct,ht));let Rt=ht.get(P);Rt===void 0&&(Rt=i.getUniformBlockIndex(ct,P.name),ht.set(P,Rt))}function Ht(P,ct){let Rt=u.get(ct).get(P);h.get(ct)!==Rt&&(i.uniformBlockBinding(ct,Rt,P.__bindingPointIndex),h.set(ct,Rt))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},tt=null,ut={},p={},g=new WeakMap,x=[],m=null,f=!1,T=null,_=null,E=null,L=null,A=null,R=null,k=null,M=new Gt(0,0,0),b=0,O=!1,q=null,nt=null,I=null,N=null,H=null,dt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ut,disable:vt,bindFramebuffer:It,drawBuffers:w,useProgram:st,setBlending:W,setMaterial:St,setFlipSided:ft,setCullFace:v,setLineWidth:y,setPolygonOffset:D,setScissorTest:et,activeTexture:K,bindTexture:J,unbindTexture:xt,compressedTexImage2D:lt,compressedTexImage3D:gt,texImage2D:bt,texImage3D:_t,updateUBOMapping:ue,uniformBlockBinding:Ht,texStorage2D:Xt,texStorage3D:Lt,texSubImage2D:Et,texSubImage3D:Nt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Jt,scissor:Ft,viewport:Kt,reset:rt}}function p0(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,y){return p?new OffscreenCanvas(v,y):Lr("canvas")}function x(v,y,D,et){let K=1;if((v.width>et||v.height>et)&&(K=et/Math.max(v.width,v.height)),K<1||y===!0)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap){let J=y?Ir:Math.floor,xt=J(K*v.width),lt=J(K*v.height);u===void 0&&(u=g(xt,lt));let gt=D?g(xt,lt):u;return gt.width=xt,gt.height=lt,gt.getContext("2d").drawImage(v,0,0,xt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+xt+"x"+lt+")."),gt}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),v;return v}function m(v){return fa(v.width)&&fa(v.height)}function f(v){return o?!1:v.wrapS!==ln||v.wrapT!==ln||v.minFilter!==He&&v.minFilter!==Qe}function T(v,y){return v.generateMipmaps&&y&&v.minFilter!==He&&v.minFilter!==Qe}function _(v){i.generateMipmap(v)}function E(v,y,D,et,K=!1){if(o===!1)return y;if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let J=y;if(y===i.RED&&(D===i.FLOAT&&(J=i.R32F),D===i.HALF_FLOAT&&(J=i.R16F),D===i.UNSIGNED_BYTE&&(J=i.R8)),y===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(J=i.R8UI),D===i.UNSIGNED_SHORT&&(J=i.R16UI),D===i.UNSIGNED_INT&&(J=i.R32UI),D===i.BYTE&&(J=i.R8I),D===i.SHORT&&(J=i.R16I),D===i.INT&&(J=i.R32I)),y===i.RG&&(D===i.FLOAT&&(J=i.RG32F),D===i.HALF_FLOAT&&(J=i.RG16F),D===i.UNSIGNED_BYTE&&(J=i.RG8)),y===i.RGBA){let xt=K?Ar:jt.getTransfer(et);D===i.FLOAT&&(J=i.RGBA32F),D===i.HALF_FLOAT&&(J=i.RGBA16F),D===i.UNSIGNED_BYTE&&(J=xt===re?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function L(v,y,D){return T(v,D)===!0||v.isFramebufferTexture&&v.minFilter!==He&&v.minFilter!==Qe?Math.log2(Math.max(y.width,y.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?y.mipmaps.length:1}function A(v){return v===He||v===Fl||v===Ao?i.NEAREST:i.LINEAR}function R(v){let y=v.target;y.removeEventListener("dispose",R),M(y),y.isVideoTexture&&h.delete(y)}function k(v){let y=v.target;y.removeEventListener("dispose",k),O(y)}function M(v){let y=n.get(v);if(y.__webglInit===void 0)return;let D=v.source,et=d.get(D);if(et){let K=et[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(v),Object.keys(et).length===0&&d.delete(D)}n.remove(v)}function b(v){let y=n.get(v);i.deleteTexture(y.__webglTexture);let D=v.source,et=d.get(D);delete et[y.__cacheKey],a.memory.textures--}function O(v){let y=v.texture,D=n.get(v),et=n.get(y);if(et.__webglTexture!==void 0&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),v.depthTexture&&v.depthTexture.dispose(),v.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(D.__webglFramebuffer[K]))for(let J=0;J<D.__webglFramebuffer[K].length;J++)i.deleteFramebuffer(D.__webglFramebuffer[K][J]);else i.deleteFramebuffer(D.__webglFramebuffer[K]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[K])}else{if(Array.isArray(D.__webglFramebuffer))for(let K=0;K<D.__webglFramebuffer.length;K++)i.deleteFramebuffer(D.__webglFramebuffer[K]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let K=0;K<D.__webglColorRenderbuffer.length;K++)D.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[K]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}if(v.isWebGLMultipleRenderTargets)for(let K=0,J=y.length;K<J;K++){let xt=n.get(y[K]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(y[K])}n.remove(y),n.remove(v)}let q=0;function nt(){q=0}function I(){let v=q;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),q+=1,v}function N(v){let y=[];return y.push(v.wrapS),y.push(v.wrapT),y.push(v.wrapR||0),y.push(v.magFilter),y.push(v.minFilter),y.push(v.anisotropy),y.push(v.internalFormat),y.push(v.format),y.push(v.type),y.push(v.generateMipmaps),y.push(v.premultiplyAlpha),y.push(v.flipY),y.push(v.unpackAlignment),y.push(v.colorSpace),y.join()}function H(v,y){let D=n.get(v);if(v.isVideoTexture&&St(v),v.isRenderTargetTexture===!1&&v.version>0&&D.__version!==v.version){let et=v.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(D,v,y);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+y)}function Z(v,y){let D=n.get(v);if(v.version>0&&D.__version!==v.version){dt(D,v,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+y)}function Y(v,y){let D=n.get(v);if(v.version>0&&D.__version!==v.version){dt(D,v,y);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+y)}function G(v,y){let D=n.get(v);if(v.version>0&&D.__version!==v.version){yt(D,v,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+y)}let j={[$i]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},tt={[He]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Yu]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},ut={[rd]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[xh]:i.LEQUAL,[ad]:i.EQUAL,[hd]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function V(v,y,D){if(D?(i.texParameteri(v,i.TEXTURE_WRAP_S,j[y.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,j[y.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,j[y.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,tt[y.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,tt[y.minFilter])):(i.texParameteri(v,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(v,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==ln||y.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(v,i.TEXTURE_MAG_FILTER,A(y.magFilter)),i.texParameteri(v,i.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==He&&y.minFilter!==Qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let et=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===He||y.minFilter!==Ao&&y.minFilter!==Rs||y.type===Gn&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===Cs&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(v,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function $(v,y){let D=!1;v.__webglInit===void 0&&(v.__webglInit=!0,y.addEventListener("dispose",R));let et=y.source,K=d.get(et);K===void 0&&(K={},d.set(et,K));let J=N(y);if(J!==v.__cacheKey){K[J]===void 0&&(K[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[J].usedTimes++;let xt=K[v.__cacheKey];xt!==void 0&&(K[v.__cacheKey].usedTimes--,xt.usedTimes===0&&b(y)),v.__cacheKey=J,v.__webglTexture=K[J].texture}return D}function dt(v,y,D){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);let K=$(v,y),J=y.source;e.bindTexture(et,v.__webglTexture,i.TEXTURE0+D);let xt=n.get(J);if(J.version!==xt.__version||K===!0){e.activeTexture(i.TEXTURE0+D);let lt=jt.getPrimaries(jt.workingColorSpace),gt=y.colorSpace===je?null:jt.getPrimaries(y.colorSpace),Et=y.colorSpace===je||lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Nt=f(y)&&m(y.image)===!1,Q=x(y.image,Nt,!1,s.maxTextureSize);Q=ft(y,Q);let Jt=m(Q)||o,Xt=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),bt=E(y.internalFormat,Xt,Lt,y.colorSpace,y.isVideoTexture);V(et,y,Jt);let _t,Ft=y.mipmaps,Kt=o&&y.isVideoTexture!==!0&&bt!==mh,ue=xt.__version===void 0||K===!0,Ht=L(y,Q,Jt);if(y.isDepthTexture)bt=i.DEPTH_COMPONENT,o?y.type===Gn?bt=i.DEPTH_COMPONENT32F:y.type===Vn?bt=i.DEPTH_COMPONENT24:y.type===pi?bt=i.DEPTH24_STENCIL8:bt=i.DEPTH_COMPONENT16:y.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===mi&&bt===i.DEPTH_COMPONENT&&y.type!==$a&&y.type!==Vn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Vn,Lt=r.convert(y.type)),y.format===Ki&&bt===i.DEPTH_COMPONENT&&(bt=i.DEPTH_STENCIL,y.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=pi,Lt=r.convert(y.type))),ue&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,bt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,bt,Q.width,Q.height,0,Xt,Lt,null));else if(y.isDataTexture)if(Ft.length>0&&Jt){Kt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ht,bt,Ft[0].width,Ft[0].height);for(let rt=0,P=Ft.length;rt<P;rt++)_t=Ft[rt],Kt?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,_t.width,_t.height,Xt,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,rt,bt,_t.width,_t.height,0,Xt,Lt,_t.data);y.generateMipmaps=!1}else Kt?(ue&&e.texStorage2D(i.TEXTURE_2D,Ht,bt,Q.width,Q.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,Xt,Lt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,bt,Q.width,Q.height,0,Xt,Lt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Kt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,bt,Ft[0].width,Ft[0].height,Q.depth);for(let rt=0,P=Ft.length;rt<P;rt++)_t=Ft[rt],y.format!==cn?Xt!==null?Kt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,Q.depth,Xt,_t.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,bt,_t.width,_t.height,Q.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,Q.depth,Xt,Lt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,bt,_t.width,_t.height,Q.depth,0,Xt,Lt,_t.data)}else{Kt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ht,bt,Ft[0].width,Ft[0].height);for(let rt=0,P=Ft.length;rt<P;rt++)_t=Ft[rt],y.format!==cn?Xt!==null?Kt?e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,_t.width,_t.height,Xt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,bt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,_t.width,_t.height,Xt,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,rt,bt,_t.width,_t.height,0,Xt,Lt,_t.data)}else if(y.isDataArrayTexture)Kt?(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,bt,Q.width,Q.height,Q.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Xt,Lt,Q.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,Q.width,Q.height,Q.depth,0,Xt,Lt,Q.data);else if(y.isData3DTexture)Kt?(ue&&e.texStorage3D(i.TEXTURE_3D,Ht,bt,Q.width,Q.height,Q.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Xt,Lt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,bt,Q.width,Q.height,Q.depth,0,Xt,Lt,Q.data);else if(y.isFramebufferTexture){if(ue)if(Kt)e.texStorage2D(i.TEXTURE_2D,Ht,bt,Q.width,Q.height);else{let rt=Q.width,P=Q.height;for(let ct=0;ct<Ht;ct++)e.texImage2D(i.TEXTURE_2D,ct,bt,rt,P,0,Xt,Lt,null),rt>>=1,P>>=1}}else if(Ft.length>0&&Jt){Kt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ht,bt,Ft[0].width,Ft[0].height);for(let rt=0,P=Ft.length;rt<P;rt++)_t=Ft[rt],Kt?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Xt,Lt,_t):e.texImage2D(i.TEXTURE_2D,rt,bt,Xt,Lt,_t);y.generateMipmaps=!1}else Kt?(ue&&e.texStorage2D(i.TEXTURE_2D,Ht,bt,Q.width,Q.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,Lt,Q)):e.texImage2D(i.TEXTURE_2D,0,bt,Xt,Lt,Q);T(y,Jt)&&_(et),xt.__version=J.version,y.onUpdate&&y.onUpdate(y)}v.__version=y.version}function yt(v,y,D){if(y.image.length!==6)return;let et=$(v,y),K=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+D);let J=n.get(K);if(K.version!==J.__version||et===!0){e.activeTexture(i.TEXTURE0+D);let xt=jt.getPrimaries(jt.workingColorSpace),lt=y.colorSpace===je?null:jt.getPrimaries(y.colorSpace),gt=y.colorSpace===je||xt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Et=y.isCompressedTexture||y.image[0].isCompressedTexture,Nt=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let rt=0;rt<6;rt++)!Et&&!Nt?Q[rt]=x(y.image[rt],!1,!0,s.maxCubemapSize):Q[rt]=Nt?y.image[rt].image:y.image[rt],Q[rt]=ft(y,Q[rt]);let Jt=Q[0],Xt=m(Jt)||o,Lt=r.convert(y.format,y.colorSpace),bt=r.convert(y.type),_t=E(y.internalFormat,Lt,bt,y.colorSpace),Ft=o&&y.isVideoTexture!==!0,Kt=J.__version===void 0||et===!0,ue=L(y,Jt,Xt);V(i.TEXTURE_CUBE_MAP,y,Xt);let Ht;if(Et){Ft&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,_t,Jt.width,Jt.height);for(let rt=0;rt<6;rt++){Ht=Q[rt].mipmaps;for(let P=0;P<Ht.length;P++){let ct=Ht[P];y.format!==cn?Lt!==null?Ft?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P,0,0,ct.width,ct.height,Lt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P,_t,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P,0,0,ct.width,ct.height,Lt,bt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P,_t,ct.width,ct.height,0,Lt,bt,ct.data)}}}else{Ht=y.mipmaps,Ft&&Kt&&(Ht.length>0&&ue++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,_t,Q[0].width,Q[0].height));for(let rt=0;rt<6;rt++)if(Nt){Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Q[rt].width,Q[rt].height,Lt,bt,Q[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,_t,Q[rt].width,Q[rt].height,0,Lt,bt,Q[rt].data);for(let P=0;P<Ht.length;P++){let ht=Ht[P].image[rt].image;Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P+1,0,0,ht.width,ht.height,Lt,bt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P+1,_t,ht.width,ht.height,0,Lt,bt,ht.data)}}else{Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Lt,bt,Q[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,_t,Lt,bt,Q[rt]);for(let P=0;P<Ht.length;P++){let ct=Ht[P];Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P+1,0,0,Lt,bt,ct.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,P+1,_t,Lt,bt,ct.image[rt])}}}T(y,Xt)&&_(i.TEXTURE_CUBE_MAP),J.__version=K.version,y.onUpdate&&y.onUpdate(y)}v.__version=y.version}function mt(v,y,D,et,K,J){let xt=r.convert(D.format,D.colorSpace),lt=r.convert(D.type),gt=E(D.internalFormat,xt,lt,D.colorSpace);if(!n.get(y).__hasExternalTextures){let Nt=Math.max(1,y.width>>J),Q=Math.max(1,y.height>>J);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,J,gt,Nt,Q,y.depth,0,xt,lt,null):e.texImage2D(K,J,gt,Nt,Q,0,xt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),W(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,n.get(D).__webglTexture,0,it(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,K,n.get(D).__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(v,y,D){if(i.bindRenderbuffer(i.RENDERBUFFER,v),y.depthBuffer&&!y.stencilBuffer){let et=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(D||W(y)){let K=y.depthTexture;K&&K.isDepthTexture&&(K.type===Gn?et=i.DEPTH_COMPONENT32F:K.type===Vn&&(et=i.DEPTH_COMPONENT24));let J=it(y);W(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,et,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,J,et,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,et,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,v)}else if(y.depthBuffer&&y.stencilBuffer){let et=it(y);D&&W(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,y.width,y.height):W(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,v)}else{let et=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let K=0;K<et.length;K++){let J=et[K],xt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),gt=E(J.internalFormat,xt,lt,J.colorSpace),Et=it(y);D&&W(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,gt,y.width,y.height):W(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,gt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(v,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);let et=n.get(y.depthTexture).__webglTexture,K=it(y);if(y.depthTexture.format===mi)W(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===Ki)W(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function vt(v){let y=n.get(v),D=v.isWebGLCubeRenderTarget===!0;if(v.depthTexture&&!y.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Ut(y.__webglFramebuffer,v)}else if(D){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]=i.createRenderbuffer(),At(y.__webglDepthbuffer[et],v,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),At(y.__webglDepthbuffer,v,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(v,y,D){let et=n.get(v);y!==void 0&&mt(et.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&vt(v)}function w(v){let y=v.texture,D=n.get(v),et=n.get(y);v.addEventListener("dispose",k),v.isWebGLMultipleRenderTargets!==!0&&(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++);let K=v.isWebGLCubeRenderTarget===!0,J=v.isWebGLMultipleRenderTargets===!0,xt=m(v)||o;if(K){D.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(o&&y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[lt]=[];for(let gt=0;gt<y.mipmaps.length;gt++)D.__webglFramebuffer[lt][gt]=i.createFramebuffer()}else D.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)D.__webglFramebuffer[lt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(J)if(s.drawBuffers){let lt=v.texture;for(let gt=0,Et=lt.length;gt<Et;gt++){let Nt=n.get(lt[gt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&v.samples>0&&W(v)===!1){let lt=J?y:[y];D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let gt=0;gt<lt.length;gt++){let Et=lt[gt];D.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[gt]);let Nt=r.convert(Et.format,Et.colorSpace),Q=r.convert(Et.type),Jt=E(Et.internalFormat,Nt,Q,Et.colorSpace,v.isXRRenderTarget===!0),Xt=it(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Jt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,D.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),At(D.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),V(i.TEXTURE_CUBE_MAP,y,xt);for(let lt=0;lt<6;lt++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)mt(D.__webglFramebuffer[lt][gt],v,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else mt(D.__webglFramebuffer[lt],v,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);T(y,xt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){let lt=v.texture;for(let gt=0,Et=lt.length;gt<Et;gt++){let Nt=lt[gt],Q=n.get(Nt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),V(i.TEXTURE_2D,Nt,xt),mt(D.__webglFramebuffer,v,Nt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),T(Nt,xt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(o?lt=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,et.__webglTexture),V(lt,y,xt),o&&y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)mt(D.__webglFramebuffer[gt],v,y,i.COLOR_ATTACHMENT0,lt,gt);else mt(D.__webglFramebuffer,v,y,i.COLOR_ATTACHMENT0,lt,0);T(y,xt)&&_(lt),e.unbindTexture()}v.depthBuffer&&vt(v)}function st(v){let y=m(v)||o,D=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let et=0,K=D.length;et<K;et++){let J=D[et];if(T(J,y)){let xt=v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,lt=n.get(J).__webglTexture;e.bindTexture(xt,lt),_(xt),e.unbindTexture()}}}function X(v){if(o&&v.samples>0&&W(v)===!1){let y=v.isWebGLMultipleRenderTargets?v.texture:[v.texture],D=v.width,et=v.height,K=i.COLOR_BUFFER_BIT,J=[],xt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(v),gt=v.isWebGLMultipleRenderTargets===!0;if(gt)for(let Et=0;Et<y.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Et=0;Et<y.length;Et++){J.push(i.COLOR_ATTACHMENT0+Et),v.depthBuffer&&J.push(xt);let Nt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Nt===!1&&(v.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),gt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Et]),Nt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xt])),gt){let Q=n.get(y[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,D,et,0,0,D,et,K,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Et=0;Et<y.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Et]);let Nt=n.get(y[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function it(v){return Math.min(s.maxSamples,v.samples)}function W(v){let y=n.get(v);return o&&v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function St(v){let y=a.render.frame;h.get(v)!==y&&(h.set(v,y),v.update())}function ft(v,y){let D=v.colorSpace,et=v.format,K=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||v.format===da||D!==In&&D!==je&&(jt.getTransfer(D)===re?o===!1?t.has("EXT_sRGB")===!0&&et===cn?(v.format=da,v.minFilter=Qe,v.generateMipmaps=!1):y=Ur.sRGBToLinear(y):(et!==cn||K!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),y}this.allocateTextureUnit=I,this.resetTextureUnits=nt,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=It,this.setupRenderTarget=w,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=W}function m0(i,t,e){let n=e.isWebGL2;function s(r,a=je){let o,l=jt.getTransfer(a);if(r===qn)return i.UNSIGNED_BYTE;if(r===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Zu)return i.BYTE;if(r===Ju)return i.SHORT;if(r===$a)return i.UNSIGNED_SHORT;if(r===ch)return i.INT;if(r===Vn)return i.UNSIGNED_INT;if(r===Gn)return i.FLOAT;if(r===Cs)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===$u)return i.ALPHA;if(r===cn)return i.RGBA;if(r===Ku)return i.LUMINANCE;if(r===Qu)return i.LUMINANCE_ALPHA;if(r===mi)return i.DEPTH_COMPONENT;if(r===Ki)return i.DEPTH_STENCIL;if(r===da)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ju)return i.RED;if(r===dh)return i.RED_INTEGER;if(r===td)return i.RG;if(r===fh)return i.RG_INTEGER;if(r===ph)return i.RGBA_INTEGER;if(r===Ro||r===Co||r===Po||r===Io)if(l===re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Co)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Io)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bl||r===zl||r===Hl||r===kl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Bl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===mh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Vl||r===Gl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Vl)return l===re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Gl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Wl||r===Xl||r===ql||r===Yl||r===Zl||r===Jl||r===$l||r===Kl||r===Ql||r===jl||r===tc||r===ec||r===nc||r===ic)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Wl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ql)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===$l)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Kl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ql)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jl)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ec)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ic)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Lo||r===sc||r===rc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Lo)return l===re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===rc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ed||r===oc||r===ac||r===lc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Lo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ac)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===pi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Aa=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ra=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=e.getContextAttributes(),m=null,f=null,T=[],_=[],E=new at,L=null,A=new Re;A.layers.enable(1),A.viewport=new ae;let R=new Re;R.layers.enable(2),R.viewport=new ae;let k=[A,R],M=new Aa;M.layers.enable(1),M.layers.enable(2);let b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=T[V];return $===void 0&&($=new Es,T[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=T[V];return $===void 0&&($=new Es,T[V]=$),$.getGripSpace()},this.getHand=function(V){let $=T[V];return $===void 0&&($=new Es,T[V]=$),$.getHandSpace()};function q(V){let $=_.indexOf(V.inputSource);if($===-1)return;let dt=T[$];dt!==void 0&&(dt.update(V.inputSource,V.frame,c||a),dt.dispatchEvent({type:V.type,data:V.inputSource}))}function nt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",I);for(let V=0;V<T.length;V++){let $=_[V];$!==null&&(_[V]=null,T[V].disconnect($))}b=null,O=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let $={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Ln(p.framebufferWidth,p.framebufferHeight,{format:cn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let $=null,dt=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=x.stencil?Ki:mi,dt=x.stencil?pi:Vn);let mt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new Ln(d.textureWidth,d.textureHeight,{format:cn,type:qn,depthTexture:new Gr(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let At=t.properties.get(f);At.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(V){for(let $=0;$<V.removed.length;$++){let dt=V.removed[$],yt=_.indexOf(dt);yt>=0&&(_[yt]=null,T[yt].disconnect(dt))}for(let $=0;$<V.added.length;$++){let dt=V.added[$],yt=_.indexOf(dt);if(yt===-1){for(let At=0;At<T.length;At++)if(At>=_.length){_.push(dt),yt=At;break}else if(_[At]===null){_[At]=dt,yt=At;break}if(yt===-1)break}let mt=T[yt];mt&&mt.connect(dt)}}let N=new C,H=new C;function Z(V,$,dt){N.setFromMatrixPosition($.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);let yt=N.distanceTo(H),mt=$.projectionMatrix.elements,At=dt.projectionMatrix.elements,Ut=mt[14]/(mt[10]-1),vt=mt[14]/(mt[10]+1),It=(mt[9]+1)/mt[5],w=(mt[9]-1)/mt[5],st=(mt[8]-1)/mt[0],X=(At[8]+1)/At[0],it=Ut*st,W=Ut*X,St=yt/(-st+X),ft=St*-st;$.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ft),V.translateZ(St),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let v=Ut+St,y=vt+St,D=it-ft,et=W+(yt-ft),K=It*vt/y*v,J=w*vt/y*v;V.projectionMatrix.makePerspective(D,et,K,J,v,y),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function Y(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;M.near=R.near=A.near=V.near,M.far=R.far=A.far=V.far,(b!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,O=M.far);let $=V.parent,dt=M.cameras;Y(M,$);for(let yt=0;yt<dt.length;yt++)Y(dt[yt],$);dt.length===2?Z(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),G(V,M,$)};function G(V,$,dt){dt===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(dt.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Qi*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let j=null;function tt(V,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let yt=!1;dt.length!==M.cameras.length&&(M.cameras.length=0,yt=!0);for(let mt=0;mt<dt.length;mt++){let At=dt[mt],Ut=null;if(p!==null)Ut=p.getViewport(At);else{let It=u.getViewSubImage(d,At);Ut=It.viewport,mt===0&&(t.setRenderTargetTextures(f,It.colorTexture,d.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(f))}let vt=k[mt];vt===void 0&&(vt=new Re,vt.layers.enable(mt),vt.viewport=new ae,k[mt]=vt),vt.matrix.fromArray(At.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(At.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),mt===0&&(M.matrix.copy(vt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),yt===!0&&M.cameras.push(vt)}}for(let dt=0;dt<T.length;dt++){let yt=_[dt],mt=T[dt];yt!==null&&mt!==void 0&&mt.update(yt,$,c||a)}j&&j(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let ut=new Sh;ut.setAnimationLoop(tt),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}};function _0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Mh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,_,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ne&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ne&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f).envMap;if(T&&(m.envMap.value=T,m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(T,_){let E=_.program;n.uniformBlockBinding(T,E)}function c(T,_){let E=s[T.id];E===void 0&&(g(T),E=h(T),s[T.id]=E,T.addEventListener("dispose",m));let L=_.program;n.updateUBOMapping(T,L);let A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){let _=u();T.__bindingPointIndex=_;let E=i.createBuffer(),L=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,E),E}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let _=s[T.id],E=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,R=E.length;A<R;A++){let k=Array.isArray(E[A])?E[A]:[E[A]];for(let M=0,b=k.length;M<b;M++){let O=k[M];if(p(O,A,M,L)===!0){let q=O.__offset,nt=Array.isArray(O.value)?O.value:[O.value],I=0;for(let N=0;N<nt.length;N++){let H=nt[N],Z=x(H);typeof H=="number"||typeof H=="boolean"?(O.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,q+I,O.__data)):H.isMatrix3?(O.__data[0]=H.elements[0],O.__data[1]=H.elements[1],O.__data[2]=H.elements[2],O.__data[3]=0,O.__data[4]=H.elements[3],O.__data[5]=H.elements[4],O.__data[6]=H.elements[5],O.__data[7]=0,O.__data[8]=H.elements[6],O.__data[9]=H.elements[7],O.__data[10]=H.elements[8],O.__data[11]=0):(H.toArray(O.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,_,E,L){let A=T.value,R=_+"_"+E;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let k=L[R];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return L[R]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function g(T){let _=T.uniforms,E=0,L=16;for(let R=0,k=_.length;R<k;R++){let M=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,O=M.length;b<O;b++){let q=M[b],nt=Array.isArray(q.value)?q.value:[q.value];for(let I=0,N=nt.length;I<N;I++){let H=nt[I],Z=x(H),Y=E%L;Y!==0&&L-Y<Z.boundary&&(E+=L-Y),q.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=E,E+=Z.storage}}}let A=E%L;return A>0&&(E+=L-A),T.__size=E,T.__cache={},this}function x(T){let _={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(_.boundary=4,_.storage=4):T.isVector2?(_.boundary=8,_.storage=8):T.isVector3||T.isColor?(_.boundary=16,_.storage=12):T.isVector4?(_.boundary=16,_.storage=16):T.isMatrix3?(_.boundary=48,_.storage=48):T.isMatrix4?(_.boundary=64,_.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),_}function m(T){let _=T.target;_.removeEventListener("dispose",m);let E=a.indexOf(_.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ls=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,f=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this._useLegacyLights=!1,this.toneMapping=Xn,this.toneMappingExposure=1;let _=this,E=!1,L=0,A=0,R=null,k=-1,M=null,b=new ae,O=new ae,q=null,nt=new Gt(0),I=0,N=e.width,H=e.height,Z=1,Y=null,G=null,j=new ae(0,0,N,H),tt=new ae(0,0,N,H),ut=!1,V=new Is,$=!1,dt=!1,yt=null,mt=new ye,At=new at,Ut=new C,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return R===null?Z:1}let w=n;function st(S,U){for(let B=0;B<S.length;B++){let z=S[B],F=e.getContext(z,U);if(F!==null)return F}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",P,!1),e.addEventListener("webglcontextcreationerror",ct,!1),w===null){let U=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&U.shift(),w=st(U,S),w===null)throw st(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&w instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),w.getShaderPrecisionFormat===void 0&&(w.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let X,it,W,St,ft,v,y,D,et,K,J,xt,lt,gt,Et,Nt,Q,Jt,Xt,Lt,bt,_t,Ft,Kt;function ue(){X=new Fm(w),it=new Im(w,X,t),X.init(it),_t=new m0(w,X,it),W=new f0(w,X,it),St=new Hm(w),ft=new e0,v=new p0(w,X,W,ft,it,_t,St),y=new Um(_),D=new Om(_),et=new Yd(w,it),Ft=new Cm(w,X,et,it),K=new Bm(w,et,St,Ft),J=new Wm(w,K,et,St),Xt=new Gm(w,it,v),Nt=new Lm(ft),xt=new t0(_,y,D,X,it,Ft,Nt),lt=new _0(_,ft),gt=new i0,Et=new c0(X,it),Jt=new Rm(_,y,D,W,J,d,l),Q=new d0(_,J,it),Kt=new x0(w,St,it,W),Lt=new Pm(w,X,St,it),bt=new zm(w,X,St,it),St.programs=xt.programs,_.capabilities=it,_.extensions=X,_.properties=ft,_.renderLists=gt,_.shadowMap=Q,_.state=W,_.info=St}ue();let Ht=new Ra(_,w);this.xr=Ht,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let S=X.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=X.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(N,H,!1))},this.getSize=function(S){return S.set(N,H)},this.setSize=function(S,U,B=!0){if(Ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,H=U,e.width=Math.floor(S*Z),e.height=Math.floor(U*Z),B===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(N*Z,H*Z).floor()},this.setDrawingBufferSize=function(S,U,B){N=S,H=U,Z=B,e.width=Math.floor(S*B),e.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(j)},this.setViewport=function(S,U,B,z){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,U,B,z),W.viewport(b.copy(j).multiplyScalar(Z).floor())},this.getScissor=function(S){return S.copy(tt)},this.setScissor=function(S,U,B,z){S.isVector4?tt.set(S.x,S.y,S.z,S.w):tt.set(S,U,B,z),W.scissor(O.copy(tt).multiplyScalar(Z).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(S){W.setScissorTest(ut=S)},this.setOpaqueSort=function(S){Y=S},this.setTransparentSort=function(S){G=S},this.getClearColor=function(S){return S.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(S=!0,U=!0,B=!0){let z=0;if(S){let F=!1;if(R!==null){let pt=R.texture.format;F=pt===ph||pt===fh||pt===dh}if(F){let pt=R.texture.type,Mt=pt===qn||pt===Vn||pt===$a||pt===pi||pt===hh||pt===uh,wt=Jt.getClearColor(),Ct=Jt.getClearAlpha(),zt=wt.r,Dt=wt.g,Ot=wt.b;Mt?(p[0]=zt,p[1]=Dt,p[2]=Ot,p[3]=Ct,w.clearBufferuiv(w.COLOR,0,p)):(g[0]=zt,g[1]=Dt,g[2]=Ot,g[3]=Ct,w.clearBufferiv(w.COLOR,0,g))}else z|=w.COLOR_BUFFER_BIT}U&&(z|=w.DEPTH_BUFFER_BIT),B&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",P,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),gt.dispose(),Et.dispose(),ft.dispose(),y.dispose(),D.dispose(),J.dispose(),Ft.dispose(),Kt.dispose(),xt.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",Oe),Ht.removeEventListener("sessionend",ie),yt&&(yt.dispose(),yt=null),Fe.stop()};function rt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=St.autoReset,U=Q.enabled,B=Q.autoUpdate,z=Q.needsUpdate,F=Q.type;ue(),St.autoReset=S,Q.enabled=U,Q.autoUpdate=B,Q.needsUpdate=z,Q.type=F}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ht(S){let U=S.target;U.removeEventListener("dispose",ht),Rt(U)}function Rt(S){Tt(S),ft.remove(S)}function Tt(S){let U=ft.get(S).programs;U!==void 0&&(U.forEach(function(B){xt.releaseProgram(B)}),S.isShaderMaterial&&xt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,z,F,pt){U===null&&(U=vt);let Mt=F.isMesh&&F.matrixWorld.determinant()<0,wt=hu(S,U,B,z,F);W.setMaterial(z,Mt);let Ct=B.index,zt=1;if(z.wireframe===!0){if(Ct=K.getWireframeAttribute(B),Ct===void 0)return;zt=2}let Dt=B.drawRange,Ot=B.attributes.position,fe=Dt.start*zt,Ye=(Dt.start+Dt.count)*zt;pt!==null&&(fe=Math.max(fe,pt.start*zt),Ye=Math.min(Ye,(pt.start+pt.count)*zt)),Ct!==null?(fe=Math.max(fe,0),Ye=Math.min(Ye,Ct.count)):Ot!=null&&(fe=Math.max(fe,0),Ye=Math.min(Ye,Ot.count));let be=Ye-fe;if(be<0||be===1/0)return;Ft.setup(F,z,wt,B,Ct);let Mn,le=Lt;if(Ct!==null&&(Mn=et.get(Ct),le=bt,le.setIndex(Mn)),F.isMesh)z.wireframe===!0?(W.setLineWidth(z.wireframeLinewidth*It()),le.setMode(w.LINES)):le.setMode(w.TRIANGLES);else if(F.isLine){let kt=z.linewidth;kt===void 0&&(kt=1),W.setLineWidth(kt*It()),F.isLineSegments?le.setMode(w.LINES):F.isLineLoop?le.setMode(w.LINE_LOOP):le.setMode(w.LINE_STRIP)}else F.isPoints?le.setMode(w.POINTS):F.isSprite&&le.setMode(w.TRIANGLES);if(F.isBatchedMesh)le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)le.renderInstances(fe,be,F.count);else if(B.isInstancedBufferGeometry){let kt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,bo=Math.min(B.instanceCount,kt);le.renderInstances(fe,be,bo)}else le.render(fe,be)};function ee(S,U,B){S.transparent===!0&&S.side===Cn&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,Ks(S,U,B),S.side=Yn,S.needsUpdate=!0,Ks(S,U,B),S.side=Cn):Ks(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),m=Et.get(B),m.init(),T.push(m),B.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),S!==B&&S.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights(_._useLegacyLights);let z=new Set;return S.traverse(function(F){let pt=F.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let wt=pt[Mt];ee(wt,B,F),z.add(wt)}else ee(pt,B,F),z.add(pt)}),T.pop(),m=null,z},this.compileAsync=function(S,U,B=null){let z=this.compile(S,U,B);return new Promise(F=>{function pt(){if(z.forEach(function(Mt){ft.get(Mt).currentProgram.isReady()&&z.delete(Mt)}),z.size===0){F(S);return}setTimeout(pt,10)}X.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ne=null;function Se(S){ne&&ne(S)}function Oe(){Fe.stop()}function ie(){Fe.start()}let Fe=new Sh;Fe.setAnimationLoop(Se),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(S){ne=S,Ht.setAnimationLoop(S),S===null?Fe.stop():Fe.start()},Ht.addEventListener("sessionstart",Oe),Ht.addEventListener("sessionend",ie),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(U),U=Ht.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,R),m=Et.get(S,T.length),m.init(),T.push(m),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V.setFromProjectionMatrix(mt),dt=this.localClippingEnabled,$=Nt.init(this.clippingPlanes,dt),x=gt.get(S,f.length),x.init(),f.push(x),gn(S,U,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Y,G),this.info.render.frame++,$===!0&&Nt.beginShadows();let B=m.state.shadowsArray;if(Q.render(B,S,U),$===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Jt.render(x,S),m.setupLights(_._useLegacyLights),U.isArrayCamera){let z=U.cameras;for(let F=0,pt=z.length;F<pt;F++){let Mt=z[F];Tl(x,S,Mt,Mt.viewport)}}else Tl(x,S,U);R!==null&&(v.updateMultisampleRenderTarget(R),v.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,U),Ft.resetDefaultState(),k=-1,M=null,T.pop(),T.length>0?m=T[T.length-1]:m=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function gn(S,U,B,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){z&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(mt);let Mt=J.update(S),wt=S.material;wt.visible&&x.push(S,Mt,wt,B,Ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){let Mt=J.update(S),wt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ut.copy(Mt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(mt)),Array.isArray(wt)){let Ct=Mt.groups;for(let zt=0,Dt=Ct.length;zt<Dt;zt++){let Ot=Ct[zt],fe=wt[Ot.materialIndex];fe&&fe.visible&&x.push(S,Mt,fe,B,Ut.z,Ot)}}else wt.visible&&x.push(S,Mt,wt,B,Ut.z,null)}}let pt=S.children;for(let Mt=0,wt=pt.length;Mt<wt;Mt++)gn(pt[Mt],U,B,z)}function Tl(S,U,B,z){let F=S.opaque,pt=S.transmissive,Mt=S.transparent;m.setupLightsView(B),$===!0&&Nt.setGlobalState(_.clippingPlanes,B),pt.length>0&&cu(F,pt,U,B),z&&W.viewport(b.copy(z)),F.length>0&&$s(F,U,B),pt.length>0&&$s(pt,U,B),Mt.length>0&&$s(Mt,U,B),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function cu(S,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let pt=it.isWebGL2;yt===null&&(yt=new Ln(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")?Cs:qn,minFilter:Rs,samples:pt?4:0})),_.getDrawingBufferSize(At),pt?yt.setSize(At.x,At.y):yt.setSize(Ir(At.x),Ir(At.y));let Mt=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(nt),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let wt=_.toneMapping;_.toneMapping=Xn,$s(S,B,z),v.updateMultisampleRenderTarget(yt),v.updateRenderTargetMipmap(yt);let Ct=!1;for(let zt=0,Dt=U.length;zt<Dt;zt++){let Ot=U[zt],fe=Ot.object,Ye=Ot.geometry,be=Ot.material,Mn=Ot.group;if(be.side===Cn&&fe.layers.test(z.layers)){let le=be.side;be.side=Ne,be.needsUpdate=!0,wl(fe,B,z,Ye,be,Mn),be.side=le,be.needsUpdate=!0,Ct=!0}}Ct===!0&&(v.updateMultisampleRenderTarget(yt),v.updateRenderTargetMipmap(yt)),_.setRenderTarget(Mt),_.setClearColor(nt,I),_.toneMapping=wt}function $s(S,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,pt=S.length;F<pt;F++){let Mt=S[F],wt=Mt.object,Ct=Mt.geometry,zt=z===null?Mt.material:z,Dt=Mt.group;wt.layers.test(B.layers)&&wl(wt,U,B,Ct,zt,Dt)}}function wl(S,U,B,z,F,pt){S.onBeforeRender(_,U,B,z,F,pt),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(_,U,B,z,S,pt),F.transparent===!0&&F.side===Cn&&F.forceSinglePass===!1?(F.side=Ne,F.needsUpdate=!0,_.renderBufferDirect(B,U,z,F,S,pt),F.side=Yn,F.needsUpdate=!0,_.renderBufferDirect(B,U,z,F,S,pt),F.side=Cn):_.renderBufferDirect(B,U,z,F,S,pt),S.onAfterRender(_,U,B,z,F,pt)}function Ks(S,U,B){U.isScene!==!0&&(U=vt);let z=ft.get(S),F=m.state.lights,pt=m.state.shadowsArray,Mt=F.state.version,wt=xt.getParameters(S,F.state,pt,U,B),Ct=xt.getProgramCacheKey(wt),zt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?D:y).get(S.envMap||z.environment),zt===void 0&&(S.addEventListener("dispose",ht),zt=new Map,z.programs=zt);let Dt=zt.get(Ct);if(Dt!==void 0){if(z.currentProgram===Dt&&z.lightsStateVersion===Mt)return Rl(S,wt),Dt}else wt.uniforms=xt.getUniforms(S),S.onBuild(B,wt,_),S.onBeforeCompile(wt,_),Dt=xt.acquireProgram(wt,Ct),zt.set(Ct,Dt),z.uniforms=wt.uniforms;let Ot=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ot.clippingPlanes=Nt.uniform),Rl(S,wt),z.needsLights=du(S),z.lightsStateVersion=Mt,z.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Dt,z.uniformsList=null,Dt}function Al(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Yi.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Rl(S,U){let B=ft.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function hu(S,U,B,z,F){U.isScene!==!0&&(U=vt),v.resetTextureUnits();let pt=U.fog,Mt=z.isMeshStandardMaterial?U.environment:null,wt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:In,Ct=(z.isMeshStandardMaterial?D:y).get(z.envMap||Mt),zt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Dt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ot=!!B.morphAttributes.position,fe=!!B.morphAttributes.normal,Ye=!!B.morphAttributes.color,be=Xn;z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=_.toneMapping);let Mn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=Mn!==void 0?Mn.length:0,kt=ft.get(z),bo=m.state.lights;if($===!0&&(dt===!0||S!==M)){let $e=S===M&&z.id===k;Nt.setState(z,S,$e)}let de=!1;z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==bo.state.version||kt.outputColorSpace!==wt||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||kt.envMap!==Ct||z.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Nt.numPlanes||kt.numIntersection!==Nt.numIntersection)||kt.vertexAlphas!==zt||kt.vertexTangents!==Dt||kt.morphTargets!==Ot||kt.morphNormals!==fe||kt.morphColors!==Ye||kt.toneMapping!==be||it.isWebGL2===!0&&kt.morphTargetsCount!==le)&&(de=!0):(de=!0,kt.__version=z.version);let ri=kt.currentProgram;de===!0&&(ri=Ks(z,U,F));let Cl=!1,ms=!1,Eo=!1,Le=ri.getUniforms(),oi=kt.uniforms;if(W.useProgram(ri.program)&&(Cl=!0,ms=!0,Eo=!0),z.id!==k&&(k=z.id,ms=!0),Cl||M!==S){Le.setValue(w,"projectionMatrix",S.projectionMatrix),Le.setValue(w,"viewMatrix",S.matrixWorldInverse);let $e=Le.map.cameraPosition;$e!==void 0&&$e.setValue(w,Ut.setFromMatrixPosition(S.matrixWorld)),it.logarithmicDepthBuffer&&Le.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Le.setValue(w,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ms=!0,Eo=!0)}if(F.isSkinnedMesh){Le.setOptional(w,F,"bindMatrix"),Le.setOptional(w,F,"bindMatrixInverse");let $e=F.skeleton;$e&&(it.floatVertexTextures?($e.boneTexture===null&&$e.computeBoneTexture(),Le.setValue(w,"boneTexture",$e.boneTexture,v)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(Le.setOptional(w,F,"batchingTexture"),Le.setValue(w,"batchingTexture",F._matricesTexture,v));let To=B.morphAttributes;if((To.position!==void 0||To.normal!==void 0||To.color!==void 0&&it.isWebGL2===!0)&&Xt.update(F,B,ri),(ms||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,Le.setValue(w,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(oi.envMap.value=Ct,oi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),ms&&(Le.setValue(w,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&uu(oi,Eo),pt&&z.fog===!0&&lt.refreshFogUniforms(oi,pt),lt.refreshMaterialUniforms(oi,z,Z,H,yt),Yi.upload(w,Al(kt),oi,v)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Yi.upload(w,Al(kt),oi,v),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Le.setValue(w,"center",F.center),Le.setValue(w,"modelViewMatrix",F.modelViewMatrix),Le.setValue(w,"normalMatrix",F.normalMatrix),Le.setValue(w,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let $e=z.uniformsGroups;for(let wo=0,fu=$e.length;wo<fu;wo++)if(it.isWebGL2){let Pl=$e[wo];Kt.update(Pl,ri),Kt.bind(Pl,ri)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ri}function uu(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function du(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,U,B){ft.get(S.texture).__webglTexture=U,ft.get(S.depthTexture).__webglTexture=B;let z=ft.get(S);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,U){let B=ft.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,B=0){R=S,L=U,A=B;let z=!0,F=null,pt=!1,Mt=!1;if(S){let Ct=ft.get(S);Ct.__useDefaultFramebuffer!==void 0?(W.bindFramebuffer(w.FRAMEBUFFER,null),z=!1):Ct.__webglFramebuffer===void 0?v.setupRenderTarget(S):Ct.__hasExternalTextures&&v.rebindTextures(S,ft.get(S.texture).__webglTexture,ft.get(S.depthTexture).__webglTexture);let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);let Dt=ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[U])?F=Dt[U][B]:F=Dt[U],pt=!0):it.isWebGL2&&S.samples>0&&v.useMultisampledRTT(S)===!1?F=ft.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[B]:F=Dt,b.copy(S.viewport),O.copy(S.scissor),q=S.scissorTest}else b.copy(j).multiplyScalar(Z).floor(),O.copy(tt).multiplyScalar(Z).floor(),q=ut;if(W.bindFramebuffer(w.FRAMEBUFFER,F)&&it.drawBuffers&&z&&W.drawBuffers(S,F),W.viewport(b),W.scissor(O),W.setScissorTest(q),pt){let Ct=ft.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ct.__webglTexture,B)}else if(Mt){let Ct=ft.get(S.texture),zt=U||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ct.__webglTexture,B||0,zt)}k=-1},this.readRenderTargetPixels=function(S,U,B,z,F,pt,Mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt){W.bindFramebuffer(w.FRAMEBUFFER,wt);try{let Ct=S.texture,zt=Ct.format,Dt=Ct.type;if(zt!==cn&&_t.convert(zt)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ot=Dt===Cs&&(X.has("EXT_color_buffer_half_float")||it.isWebGL2&&X.has("EXT_color_buffer_float"));if(Dt!==qn&&_t.convert(Dt)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Dt===Gn&&(it.isWebGL2||X.has("OES_texture_float")||X.has("WEBGL_color_buffer_float")))&&!Ot){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&B>=0&&B<=S.height-F&&w.readPixels(U,B,z,F,_t.convert(zt),_t.convert(Dt),pt)}finally{let Ct=R!==null?ft.get(R).__webglFramebuffer:null;W.bindFramebuffer(w.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(S,U,B=0){let z=Math.pow(2,-B),F=Math.floor(U.image.width*z),pt=Math.floor(U.image.height*z);v.setTexture2D(U,0),w.copyTexSubImage2D(w.TEXTURE_2D,B,0,0,S.x,S.y,F,pt),W.unbindTexture()},this.copyTextureToTexture=function(S,U,B,z=0){let F=U.image.width,pt=U.image.height,Mt=_t.convert(B.format),wt=_t.convert(B.type);v.setTexture2D(B,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,B.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,B.unpackAlignment),U.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,z,S.x,S.y,F,pt,Mt,wt,U.image.data):U.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,z,S.x,S.y,U.mipmaps[0].width,U.mipmaps[0].height,Mt,U.mipmaps[0].data):w.texSubImage2D(w.TEXTURE_2D,z,S.x,S.y,Mt,wt,U.image),z===0&&B.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),W.unbindTexture()},this.copyTextureToTexture3D=function(S,U,B,z,F=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pt=S.max.x-S.min.x+1,Mt=S.max.y-S.min.y+1,wt=S.max.z-S.min.z+1,Ct=_t.convert(z.format),zt=_t.convert(z.type),Dt;if(z.isData3DTexture)v.setTexture3D(z,0),Dt=w.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)v.setTexture2DArray(z,0),Dt=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,z.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,z.unpackAlignment);let Ot=w.getParameter(w.UNPACK_ROW_LENGTH),fe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ye=w.getParameter(w.UNPACK_SKIP_PIXELS),be=w.getParameter(w.UNPACK_SKIP_ROWS),Mn=w.getParameter(w.UNPACK_SKIP_IMAGES),le=B.isCompressedTexture?B.mipmaps[F]:B.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,le.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,le.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,S.min.x),w.pixelStorei(w.UNPACK_SKIP_ROWS,S.min.y),w.pixelStorei(w.UNPACK_SKIP_IMAGES,S.min.z),B.isDataTexture||B.isData3DTexture?w.texSubImage3D(Dt,F,U.x,U.y,U.z,pt,Mt,wt,Ct,zt,le.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),w.compressedTexSubImage3D(Dt,F,U.x,U.y,U.z,pt,Mt,wt,Ct,le.data)):w.texSubImage3D(Dt,F,U.x,U.y,U.z,pt,Mt,wt,Ct,zt,le),w.pixelStorei(w.UNPACK_ROW_LENGTH,Ot),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,fe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ye),w.pixelStorei(w.UNPACK_SKIP_ROWS,be),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Mn),F===0&&z.generateMipmaps&&w.generateMipmap(Dt),W.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?v.setTextureCube(S,0):S.isData3DTexture?v.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?v.setTexture2DArray(S,0):v.setTexture2D(S,0),W.unbindTexture()},this.resetState=function(){L=0,A=0,R=null,W.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ka?"display-p3":"srgb",e.unpackColorSpace=jt.workingColorSpace===lo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xe?gi:gh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===gi?xe:In}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ca=class extends Ls{};Ca.prototype.isWebGL1Renderer=!0;var es=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Us=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],a=[],o=new C,l=new ye;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ds=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new at,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends Ds{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function el(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var vr=new C,na=new el,ia=new el,sa=new el,Ns=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vr.subVectors(s[0],s[1]).add(s[0]),c=vr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),na.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ia.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),sa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ia.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(na.calc(l),ia.calc(l),sa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function y0(i,t){let e=1-i;return e*e*t}function v0(i,t){return 2*(1-i)*i*t}function M0(i,t){return i*i*t}function Ts(i,t,e,n){return y0(i,t)+v0(i,e)+M0(i,n)}function S0(i,t){let e=1-i;return e*e*e*t}function b0(i,t){let e=1-i;return 3*e*e*i*t}function E0(i,t){return 3*(1-i)*i*i*t}function T0(i,t){return i*i*i*t}function ws(i,t,e,n,s){return S0(i,t)+b0(i,e)+E0(i,n)+T0(i,s)}var Wr=class extends en{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ws(t,s.x,r.x,a.x,o.x),ws(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends en{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ws(t,s.x,r.x,a.x,o.x),ws(t,s.y,r.y,a.y,o.y),ws(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends en{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends en{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends en{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,s.x,r.x,a.x),Ts(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends en{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,s.x,r.x,a.x),Ts(t,s.y,r.y,a.y),Ts(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jc(o,l.x,c.x,h.x,u.x),jc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Jr=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:Ns,CubicBezierCurve:Wr,CubicBezierCurve3:Ia,EllipseCurve:Ds,LineCurve:Xr,LineCurve3:La,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:Zr}),Ua=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jr[s.type]().fromJSON(s))}return this}},Kn=class extends Ua{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qr(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wr(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ds(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var $r=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;T(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function T(){let E=new C,L=new C,A=0,R=(e-t)/n;for(let k=0;k<=r;k++){let M=[],b=k/r,O=b*(e-t)+t;for(let q=0;q<=s;q++){let nt=q/s,I=nt*l+o,N=Math.sin(I),H=Math.cos(I);L.x=O*N,L.y=-b*n+m,L.z=O*H,u.push(L.x,L.y,L.z),E.set(N,R,H).normalize(),d.push(E.x,E.y,E.z),p.push(nt,1-b),M.push(g++)}x.push(M)}for(let k=0;k<s;k++)for(let M=0;M<r;M++){let b=x[M][k],O=x[M+1][k],q=x[M+1][k+1],nt=x[M][k+1];h.push(b,O,nt),h.push(O,q,nt),A+=6}c.addGroup(f,A,0),f+=A}function _(E){let L=g,A=new at,R=new C,k=0,M=E===!0?t:e,b=E===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let O=g;for(let q=0;q<=s;q++){let I=q/s*l+o,N=Math.cos(I),H=Math.sin(I);R.x=M*H,R.y=m*b,R.z=M*N,u.push(R.x,R.y,R.z),d.push(0,b,0),A.x=N*.5+.5,A.y=H*.5*b+.5,p.push(A.x,A.y),g++}for(let q=0;q<s;q++){let nt=L+q,I=O+q;E===!0?h.push(I,I+1,nt):h.push(I+1,I,nt),k+=3}c.addGroup(f,k,E===!0?1:2),f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ns=class extends Kn{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Kn().fromJSON(s))}return this}},w0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=I0(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Os(r,a,e,o,l,p,0),a}};function Rh(i,t,e,n,s){let r,a;if(s===V0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=th(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=th(r,i[r],i[r+1],a);return a&&ho(a,a.next)&&(Bs(a),a=a.next),a}function xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||ce(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,a){if(!i)return;!a&&r&&O0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?R0(i,n,s,r):A0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Bs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=C0(xi(i),t,e),Os(i,t,e,n,s,r,2)):a===2&&P0(i,t,e,n,s,r):Os(xi(i),t,e,n,s,r,1);break}}}function A0(i){let t=i.prev,e=i,n=i.next;if(ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Wi(s,o,r,l,a,c,g.x,g.y)&&ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function R0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=Da(p,g,t,e,n),T=Da(x,m,t,e,n),_=i.prevZ,E=i.nextZ;for(;_&&_.z>=f&&E&&E.z<=T;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Wi(o,h,l,u,c,d,_.x,_.y)&&ce(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=p&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Wi(o,h,l,u,c,d,E.x,E.y)&&ce(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Wi(o,h,l,u,c,d,_.x,_.y)&&ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=T;){if(E.x>=p&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Wi(o,h,l,u,c,d,E.x,E.y)&&ce(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function C0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ho(s,r)&&Ch(s,n,n.next,r)&&Fs(s,r)&&Fs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Bs(n),Bs(n.next),n=i=r),n=n.next}while(n!==i);return xi(n)}function P0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z0(a,o)){let l=Ph(a,o);a=xi(a,a.next),l=xi(l,l.next),Os(a,t,e,n,s,r,0),Os(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function I0(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(B0(c));for(s.sort(L0),r=0;r<s.length;r++)e=U0(s[r],e);return e}function L0(i,t){return i.x-t.x}function U0(i,t){let e=D0(i,t);if(!e)return t;let n=Ph(e,i);return xi(n,n.next),xi(e,e.next)}function D0(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Wi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Fs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&N0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function N0(i,t){return ce(i.prev,i,t.prev)<0&&ce(t.next,i,i.next)<0}function O0(i,t,e,n){let s=i;do s.z===0&&(s.z=Da(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F0(s)}function F0(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Da(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function z0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H0(i,t)&&(Fs(i,t)&&Fs(t,i)&&k0(i,t)&&(ce(i.prev,i,t.prev)||ce(i,t.prev,t))||ho(i,t)&&ce(i.prev,i,i.next)>0&&ce(t.prev,t,t.next)>0)}function ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function Ch(i,t,e,n){let s=Sr(ce(i,t,e)),r=Sr(ce(i,t,n)),a=Sr(ce(e,n,i)),o=Sr(ce(e,n,t));return!!(s!==r&&a!==o||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||a===0&&Mr(e,i,n)||o===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sr(i){return i>0?1:i<0?-1:0}function H0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return ce(i.prev,i,i.next)<0?ce(i,t,i.next)>=0&&ce(i,i.prev,t)>=0:ce(i,t,i.prev)<0||ce(i,i.next,t)<0}function k0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ph(i,t){let e=new Na(i.i,i.x,i.y),n=new Na(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function th(i,t,e,n){let s=new Na(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Na(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function V0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];eh(t),nh(n,t);let a=t.length;e.forEach(eh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,nh(n,e[l]);let o=w0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends Ve{constructor(t=new ns([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:G0,_,E=!1,L,A,R,k;f&&(_=f.getSpacedPoints(h),E=!0,d=!1,L=f.computeFrenetFrames(h,!1),A=new C,R=new C,k=new C),d||(m=0,p=0,g=0,x=0);let M=o.extractPoints(c),b=M.shape,O=M.holes;if(!As.isClockWise(b)){b=b.reverse();for(let w=0,st=O.length;w<st;w++){let X=O[w];As.isClockWise(X)&&(O[w]=X.reverse())}}let nt=As.triangulateShape(b,O),I=b;for(let w=0,st=O.length;w<st;w++){let X=O[w];b=b.concat(X)}function N(w,st,X){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(st,X)}let H=b.length,Z=nt.length;function Y(w,st,X){let it,W,St,ft=w.x-st.x,v=w.y-st.y,y=X.x-w.x,D=X.y-w.y,et=ft*ft+v*v,K=ft*D-v*y;if(Math.abs(K)>Number.EPSILON){let J=Math.sqrt(et),xt=Math.sqrt(y*y+D*D),lt=st.x-v/J,gt=st.y+ft/J,Et=X.x-D/xt,Nt=X.y+y/xt,Q=((Et-lt)*D-(Nt-gt)*y)/(ft*D-v*y);it=lt+ft*Q-w.x,W=gt+v*Q-w.y;let Jt=it*it+W*W;if(Jt<=2)return new at(it,W);St=Math.sqrt(Jt/2)}else{let J=!1;ft>Number.EPSILON?y>Number.EPSILON&&(J=!0):ft<-Number.EPSILON?y<-Number.EPSILON&&(J=!0):Math.sign(v)===Math.sign(D)&&(J=!0),J?(it=-v,W=ft,St=Math.sqrt(et)):(it=ft,W=v,St=Math.sqrt(et/2))}return new at(it/St,W/St)}let G=[];for(let w=0,st=I.length,X=st-1,it=w+1;w<st;w++,X++,it++)X===st&&(X=0),it===st&&(it=0),G[w]=Y(I[w],I[X],I[it]);let j=[],tt,ut=G.concat();for(let w=0,st=O.length;w<st;w++){let X=O[w];tt=[];for(let it=0,W=X.length,St=W-1,ft=it+1;it<W;it++,St++,ft++)St===W&&(St=0),ft===W&&(ft=0),tt[it]=Y(X[it],X[St],X[ft]);j.push(tt),ut=ut.concat(tt)}for(let w=0;w<m;w++){let st=w/m,X=p*Math.cos(st*Math.PI/2),it=g*Math.sin(st*Math.PI/2)+x;for(let W=0,St=I.length;W<St;W++){let ft=N(I[W],G[W],it);mt(ft.x,ft.y,-X)}for(let W=0,St=O.length;W<St;W++){let ft=O[W];tt=j[W];for(let v=0,y=ft.length;v<y;v++){let D=N(ft[v],tt[v],it);mt(D.x,D.y,-X)}}}let V=g+x;for(let w=0;w<H;w++){let st=d?N(b[w],ut[w],V):b[w];E?(R.copy(L.normals[0]).multiplyScalar(st.x),A.copy(L.binormals[0]).multiplyScalar(st.y),k.copy(_[0]).add(R).add(A),mt(k.x,k.y,k.z)):mt(st.x,st.y,0)}for(let w=1;w<=h;w++)for(let st=0;st<H;st++){let X=d?N(b[st],ut[st],V):b[st];E?(R.copy(L.normals[w]).multiplyScalar(X.x),A.copy(L.binormals[w]).multiplyScalar(X.y),k.copy(_[w]).add(R).add(A),mt(k.x,k.y,k.z)):mt(X.x,X.y,u/h*w)}for(let w=m-1;w>=0;w--){let st=w/m,X=p*Math.cos(st*Math.PI/2),it=g*Math.sin(st*Math.PI/2)+x;for(let W=0,St=I.length;W<St;W++){let ft=N(I[W],G[W],it);mt(ft.x,ft.y,u+X)}for(let W=0,St=O.length;W<St;W++){let ft=O[W];tt=j[W];for(let v=0,y=ft.length;v<y;v++){let D=N(ft[v],tt[v],it);E?mt(D.x,D.y+_[h-1].y,_[h-1].x+X):mt(D.x,D.y,u+X)}}}$(),dt();function $(){let w=s.length/3;if(d){let st=0,X=H*st;for(let it=0;it<Z;it++){let W=nt[it];At(W[2]+X,W[1]+X,W[0]+X)}st=h+m*2,X=H*st;for(let it=0;it<Z;it++){let W=nt[it];At(W[0]+X,W[1]+X,W[2]+X)}}else{for(let st=0;st<Z;st++){let X=nt[st];At(X[2],X[1],X[0])}for(let st=0;st<Z;st++){let X=nt[st];At(X[0]+H*h,X[1]+H*h,X[2]+H*h)}}n.addGroup(w,s.length/3-w,0)}function dt(){let w=s.length/3,st=0;yt(I,st),st+=I.length;for(let X=0,it=O.length;X<it;X++){let W=O[X];yt(W,st),st+=W.length}n.addGroup(w,s.length/3-w,1)}function yt(w,st){let X=w.length;for(;--X>=0;){let it=X,W=X-1;W<0&&(W=w.length-1);for(let St=0,ft=h+m*2;St<ft;St++){let v=H*St,y=H*(St+1),D=st+it+v,et=st+W+v,K=st+W+y,J=st+it+y;Ut(D,et,K,J)}}}function mt(w,st,X){l.push(w),l.push(st),l.push(X)}function At(w,st,X){vt(w),vt(st),vt(X);let it=s.length/3,W=T.generateTopUV(n,s,it-3,it-2,it-1);It(W[0]),It(W[1]),It(W[2])}function Ut(w,st,X,it){vt(w),vt(st),vt(it),vt(st),vt(X),vt(it);let W=s.length/3,St=T.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);It(St[0]),It(St[1]),It(St[3]),It(St[1]),It(St[2]),It(St[3])}function vt(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function It(w){r.push(w.x),r.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return W0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jr[s.type]().fromJSON(s)),new i(n,t.options)}},G0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(d,1-g),new at(x,1-f)]:[new at(o,1-l),new at(h,1-u),new at(p,1-g),new at(m,1-f)]}};function W0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let T=[],_=f/n,E=0;f===0&&a===0?E=.5/e:f===n&&l===Math.PI&&(E=-.5/e);for(let L=0;L<=e;L++){let A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+E,1-_),T.push(c++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){let _=h[f][T+1],E=h[f][T],L=h[f+1][T],A=h[f+1][T+1];(f!==0||a>0)&&p.push(_,E,A),(f!==n-1||l<Math.PI)&&p.push(E,L,A)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(x,m,T),a.push(m,f,T)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jr=class i extends Ve{constructor(t=new Yr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new at,h=new C,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),T(),f()}function m(_){h=t.getPointAt(_/e,h);let E=a.normals[_],L=a.binormals[_];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,k=Math.sin(R),M=-Math.cos(R);l.x=M*E.x+k*L.x,l.y=M*E.y+k*L.y,l.z=M*E.z+k*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=e;_++)for(let E=1;E<=s;E++){let L=(s+1)*(_-1)+(E-1),A=(s+1)*_+(E-1),R=(s+1)*_+E,k=(s+1)*(_-1)+E;g.push(L,A,k),g.push(A,R,k)}}function T(){for(let _=0;_<=e;_++)for(let E=0;E<=s;E++)c.x=_/e,c.y=E/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var to=class extends $n{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var we=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},eo=class extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function br(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oa=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-n;break;case uc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*n-e;break;case uc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,E=p*m-p*x;for(let L=0;L!==o;++L)r[L]=f*a[h+L]+T*a[c+L]+_*a[l+L]+E*a[u+L];return r}},Fa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ba=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case wr:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=wr;var yi=class extends hn{};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Tr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends hn{};za.prototype.ValueTypeName="color";var Ha=class extends hn{};Ha.prototype.ValueTypeName="number";var ka=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends hn{InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.DefaultInterpolation=wr;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends hn{};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Tr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends hn{};Va.prototype.ValueTypeName="vector";var Ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},q0=new Ga,Wa=class{constructor(t){this.manager=t!==void 0?t:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},no=class extends rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ra=new ye,ih=new C,sh=new C,Hs=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xa=class extends Hs{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Qi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},io=class extends rs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xa}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rh=new ye,vs=new C,oa=new C,qa=class extends Hs{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(vs),oa.copy(n.position),oa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(oa),n.updateMatrixWorld(),s.makeTranslation(-vs.x,-vs.y,-vs.z),rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh)}},Qn=class extends rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qa}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ya=class extends Hs{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ya}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ro=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=oh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function oh(){return(typeof performance>"u"?Date:performance).now()}var nl="\\[\\]\\.:\\/",Y0=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",Z0="[^"+nl.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",il),$0=/(WCOD+)?/.source.replace("WCOD",Z0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),j0=new RegExp("^"+J0+$0+K0+Q0+"$"),t_=["material","materials","bones","map"],Za=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Za;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Lh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ve,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ih(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let g=Ih(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ih(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new Xe(a,e,n);return s!==void 0&&(l.gpuType=s),l}var ks=new C;function nn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ks.copy(t),ks[n]=0,ks.normalize();let c=.5*a/(a+o),h=1-ks.angleTo(i)/l;return Math.sign(ks[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Vs=class extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new C,l=new C,c=new C(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new C,x=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=nn(g,l,"z","y",r,n),d[f+1]=1-nn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-nn(g,l,"z","y",r,n),d[f+1]=1-nn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-nn(g,l,"x","z",r,t),d[f+1]=nn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-nn(g,l,"x","z",r,t),d[f+1]=1-nn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-nn(g,l,"x","y",r,t),d[f+1]=1-nn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=nn(g,l,"x","y",r,t),d[f+1]=1-nn(g,l,"y","x",r,e);break}}};var uo=class extends es{constructor(t=null){super();let e=new Un;e.deleteAttribute("uv");let n=new we({side:Ne}),s=new we,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new Qn(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new $t(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new $t(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new $t(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new $t(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new $t(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new $t(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new $t(e,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new $t(e,as(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new $t(e,as(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new $t(e,as(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let f=new $t(e,as(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let T=new $t(e,as(20));T.position.set(3.235,11.486,-12.541),T.scale.set(2.5,2,.1),this.add(T);let _=new $t(e,as(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function as(i){let t=new ke;return t.color.setScalar(i),t}
var mn=new Ls({canvas:Xh,antialias:true,alpha:true,powerPreference:"high-performance"});mn.setPixelRatio(pixelScale());mn.setSize(innerWidth,innerHeight,!1);mn.toneMapping=Ja;mn.toneMappingExposure=1.05;mn.shadowMap.enabled=!0;mn.shadowMap.type=oo;var On=new es,qh=new ts(mn),Yh=new uo;On.environment=qh.fromScene(Yh,.07).texture;Yh.dispose();qh.dispose();var Si=new Re(35,innerWidth/innerHeight,innerWidth<=820?.062:.01,60);On.add(new no(16777215,9079434,.9));var pn=new io(16777215,78,14,Math.PI/7,.7,1.4);pn.position.set(-2.4,4.6,3.2);pn.target.position.set(0,.9,0);pn.castShadow=!0;pn.shadow.mapSize.set(1024,1024);pn.shadow.camera.near=2;pn.shadow.camera.far=9;pn.shadow.bias=-12e-5;pn.shadow.normalBias=65e-5;pn.shadow.radius=4.6;On.add(pn,pn.target);var Zh=new Qn(16777215,1.65,7,1.6);Zh.position.set(1.6,2.1,-1.6);On.add(Zh);var Jh=new Qn(16777215,1.05,5,2);Jh.position.set(1.4,1.7,1.6);On.add(Jh);var $h=new so(16777215,.84);$h.position.set(3,1,1.8);On.add($h);function vn(i,t,e,n=!0){let s=makeSurface();s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Us(s);return n&&(r.colorSpace=xe),r.anisotropy=Math.min(4,mn.capabilities.getMaxAnisotropy()),r}var Uh=14;function _o(i,t,e,n=1){function s(o,l){let c=i;return vn(256,256,(h,u,d)=>{let p=h.createImageData(u,d),g=new Float32Array(u);for(let x=0;x<d;x++)for(let m=0;m<u;m++){c=Math.imul(c,1664525)+1013904223>>>0;let f=c/4294967296-.5;g[m]=x===0?f:ja.lerp(g[m],f,n);let T=o+g[m]*l,_=(x*u+m)*4;p.data[_]=p.data[_+1]=p.data[_+2]=T,p.data[_+3]=255}h.putImageData(p,0,0)},!1)}let r=s(128,t),a=s(224,e);for(let o of[r,a])o.wrapS=o.wrapT=$i;return{bumpMap:r,roughnessMap:a}}var n_=_o(43,48,23),Dh=_o(71,65,36,.28),rl=_o(89,57,28),Nh=_o(117,72,48,.045),_l=vn(512,16,(i,t,e)=>{for(let n=0;n<t;n++){let s=(1-Math.cos(n*Math.PI/4))/2,r=Math.round(92+90*Math.pow(s,.65));i.fillStyle=`rgb(${r},${r},${r})`,i.fillRect(n,0,1,e)}},!1);_l.wrapS=$i;_l.repeat.x=2;var qt={body:new we({color:1447446,roughness:.74,metalness:.3,...n_,bumpScale:2e-4,envMapIntensity:.85}),metal:new we({color:2829099,roughness:.47,metalness:.82,...Dh,bumpScale:11e-5,envMapIntensity:.9}),alu:new we({color:3815996,roughness:.51,metalness:.85,...Dh,bumpScale:1e-4}),tubes:new we({color:2105635,roughness:.49,metalness:.76,...Nh,bumpScale:11e-5,envMapIntensity:.88}),slider:new we({color:2237222,roughness:.53,metalness:.8,...Nh,bumpScale:9e-5,envMapIntensity:.88}),rubber:new we({color:855309,roughness:1,...rl,bumpScale:2e-4}),knurl:new we({color:1710618,roughness:.58,metalness:.4,bumpMap:_l,bumpScale:34e-5}),glass:new eo({color:395796,roughness:.12,metalness:0,ior:1.52,specularIntensity:.82,clearcoat:.32,clearcoatRoughness:.14,iridescence:.22,iridescenceIOR:1.6}),red:new ke({color:16722458,toneMapped:!1}),green:new ke({color:3407735,toneMapped:!1}),foam:new we({color:1907997,roughness:1,...rl,bumpScale:24e-5}),cable:new we({color:986895,roughness:.74,metalness:.04,...rl,bumpScale:7e-5})},he=(i=0,t=0,e=0)=>new C(i,t,e);function Pt(i,t,e,n=[0,0,0],s=[0,0,0]){let r=new $t(t,e);return r.position.set(...n),r.rotation.set(...s),r.castShadow=!0,r.receiveShadow=!0,i.add(r),r}function xl(i,t,e,n,s,r=14){let a=t.distanceTo(e),o=new $t(new yn(n,n,a,r),s);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(he(0,1,0),e.clone().sub(t).normalize()),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}var xo=(i,t,e,n=.006)=>new Vs(i,t,e,2,n),Ge=(i,t,e,n=24)=>new yn(i,t,e,n).rotateX(Math.PI/2),yl=new $t(new xn(Uh,Uh),new to({opacity:.15}));yl.rotation.x=-Math.PI/2;yl.receiveShadow=!0;On.add(yl);var Wt=new pe;On.add(Wt);var i_=vn(64,64,(i,t,e)=>{let n=i.createRadialGradient(t/2,e/2,1,t/2,e/2,t/2);n.addColorStop(0,"rgba(0,0,0,.38)"),n.addColorStop(.25,"rgba(0,0,0,.32)"),n.addColorStop(.45,"rgba(0,0,0,.11)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)}),s_=new ke({map:i_,transparent:!0,depthWrite:!1,toneMapped:!1}),r_=new xn(.105,.105),us=1.36,Pe=Math.PI/2,Zt=qt.metal.clone();Zt.color.setHex(2105637);Zt.roughness=.56;var me=qt.body.clone();me.color.setHex(2105894);me.metalness=.54;me.roughness=.61;var dn=qt.alu.clone();dn.color.setHex(5330009);dn.roughness=.49;var Ae=new we({color:329224,metalness:.1,roughness:.92,envMapIntensity:.22}),fn=qt.rubber.clone();fn.roughness=.84;fn.color.setHex(1316377);var yo=new pe;Pt(yo,Ge(1,1,.18,28),Ae);Pt(yo,Ge(.72,.86,.27,28),dn,[0,0,.19]);Pt(yo,Ge(.41,.41,.035,6),Ae,[0,0,.34]);function ds(i,t,e=.0026,n=[0,0,0]){let s=yo.clone();s.scale.setScalar(e),s.position.set(...t),s.rotation.set(...n),i.add(s)}function Yt(i,t,e,n,s,r,a=0,o=0){return Pt(i,new yn(t,e,n,Math.max(t,e)<.012?20:40),s,[a,r,o])}function se(i,t,e,n,s,r,a,o,l){return Pt(i,new Vs(t,e,n,1,s),r,[a,o,l])}function Kh(i,t,e){let n=new pe;i.add(n),n.position.set(...t),Pt(n,Ge(e,e,.005),Ae),Pt(n,Ge(e*.87,e*.94,.005),Zt,[0,0,.002]),Pt(n,Ge(e*.69,e*.74,.002),me,[0,0,.005]),ds(n,[0,0,.006],e*.42)}var o_=Math.atan2(.575,1.34),jn=Math.hypot(.575,1.34);for(let i=0;i<3;i++){let t=new pe;Wt.add(t),t.rotation.y=-i*2*Math.PI/3;let e=new pe;t.add(e),e.position.set(0,us,.045),e.rotation.x=-o_;let n=new $t(r_,s_);n.position.set(0,.001,.62),n.rotation.x=-Pe,t.add(n),se(t,.048,.044,.061,.013,me,0,us,.027),Pt(e,Ge(.023,.023,.049),Zt,[0,0,0],[0,Pe,0]);for(let o of[-1,1])Pt(e,Ge(.019,.019,.002),me,[o*.025,0,0],[0,Pe,0]),ds(e,[o*.026,0,0],.006,[0,o*Pe,0]);Yt(e,.023,.021,.054,me,-.035),Yt(e,.021,.019,.004,Zt,-.064),Yt(e,.017,.017,jn*.42,qt.tubes,-.245*jn),Yt(e,.0136,.0136,jn*.31,qt.slider,-.59*jn),Yt(e,.0102,.0102,jn*.27,qt.tubes,-.868*jn);for(let[o,l]of[[.45,.017],[.74,.0136],[.98,.0102]]){let c=new pe;e.add(c),c.position.y=-o*jn;let h=l+.005;Yt(c,h-.001,h,.005,Zt,.018),Yt(c,h,h,.031,me,0),Yt(c,h,h-.002,.006,Zt,-.0185),Yt(c,h-.002,h-.003,.004,fn,-.023);let u=new pe;c.add(u),u.rotation.y=i===1?-1.02:1.02,se(u,.025,.03,.013,.0035,Zt,0,0,h),se(u,.019,.036,.007,.002,fn,0,-.004,h+.009),Pt(u,Ge(.005,.005,.028,24),dn,[0,.008,h+.006],[0,Pe,0]);for(let d of[-1,1])ds(u,[d*.014,.008,h+.006],.0037,[0,d*Pe,0]);for(let d=0;d<4;d++)se(u,.014,.0013,.0018,6e-4,me,0,-.004-d*.004,h+.013);se(c,.003,.026,.002,8e-4,Zt,0,0,h)}let s=us-1.34*.45,r=.045+.575*.45-.012,a=(r+.024)/2;for(let o of[.031,r-.008]){se(t,.022,.023,.031,.004,me,0,s,o),Pt(t,Ge(.005,.005,.027,24),dn,[0,s,o],[0,Pe,0]);for(let l of[-1,1])Pt(t,Ge(.0042,.0052,.002),dn,[l*.014,s,o],[0,l*Pe,0])}se(t,.012,.017,r-.024,.002,Zt,0,s,a);for(let o of[-1,1])se(t,.001,.01,r-.066,5e-4,qt.metal,o*.006,s,a);Yt(e,.011,.012,.025,Zt,-jn+.005),Yt(t,.012,.014,.019,fn,.012,0,.62),Yt(t,.014,.013,.005,Ae,.003,0,.62)}function Qh(i,t,e,n){Yt(i,t,t,e,Zt,n);for(let s=0;s<36;s++){let r=s*Math.PI/18,a=se(i,.0018,e*.92,.0024,65e-5,me,t*Math.sin(r),n,t*Math.cos(r));a.rotation.y=r}}Yt(Wt,.016,.016,.654,qt.tubes,1.065);Yt(Wt,.021,.021,.014,fn,.734);Yt(Wt,.026,.026,.035,me,.757);Qh(Wt,.023,.018,.784);Yt(Wt,.039,.037,.048,Zt,us);Yt(Wt,.032,.035,.006,me,1.385);Yt(Wt,.025,.023,.018,qt.metal,1.394);Qh(Wt,.026,.013,1.404);Yt(Wt,.03,.032,.005,Zt,1.413);se(Wt,.077,.037,.064,.013,me,0,1.428,0);Pt(Wt,Ge(.023,.023,.074,64),Zt,[.008,1.432,0]);Kh(Wt,[.008,1.432,.037],.019);xl(Wt,he(-.028,1.427,0),he(-.054,1.427,0),.006,dn,24);var Zs=new pe;Zs.position.set(-.056,1.427,0);Zs.rotation.z=Pe;Wt.add(Zs);Yt(Zs,.015,.013,.012,Zt,0);for(let i=0;i<3;i++){let t=i*2*Math.PI/3,e=se(Zs,.018,.013,.022,.006,me,.012*Math.sin(t),0,.012*Math.cos(t));e.rotation.y=t}se(Wt,.107,.015,.079,.005,Zt,0,1.459,0);se(Wt,.1,.003,.072,.001,qt.alu,0,1.466,0);se(Wt,.099,.003,.071,.001,fn,0,1.469,0);se(Wt,.036,.011,.004,.002,Ae,0,1.459,.04);var a_=new we({color:6395438,metalness:.18,roughness:.27});xl(Wt,he(-.014,1.459,.043),he(.014,1.459,.043),.0038,a_,24);for(let i of[-.005,.005])Pt(Wt,Ge(.004,.004,85e-5),Zt,[i,1.459,.043],[0,Pe,0]);Pt(Wt,new is(.002,5e-4,8,24),Zt,[0,1.459,.047]);for(let i of[-.043,.043])ds(Wt,[i,1.459,.0396],.0025);var sn=new pe;sn.position.set(.008,us+.072,.053);sn.rotation.z=Math.atan2(.215,-.071);Wt.add(sn);Kh(sn,[0,0,0],.013);Yt(sn,.0062,.0062,.124,Zt,.071);Yt(sn,.0085,.0085,.018,qt.metal,.018);Yt(sn,.01,.0075,.01,me,.125);Yt(sn,.01,.01,.003,dn,.131);Yt(sn,.013,.008,.087,fn,.176);for(let i=0;i<5;i++)Yt(sn,.0126,.0126,.001,Zt,.2+i*.003);Yt(sn,.013,.013,.004,Zt,.22);Yt(sn,.01,.013,.004,fn,.224);var Qt=new pe;Qt.position.set(0,us+.169,0);Qt.rotation.y=-1.52;Wt.add(Qt);function l_(i,t,e,n,s,r){let a=vn(512,256,r),o=new ke({map:a,transparent:!0,depthWrite:!1}),l=Pt(i,new xn(t,e),o,n,s);l.castShadow=l.receiveShadow=!1}function bi(i,t,e){let n=i/2,s=t/2,r=[[-n+e,-s],[n-e,-s],[n,-s+e],[n,s-e],[n-e,s],[-n+e,s],[-n,s-e],[-n,-s+e]];return new ns(r.map(([a,o])=>new at(a,o)))}function ni(i,t,e){let n=new Kr(i,{depth:t-2*e,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:1,curveSegments:10}),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)/.12,s.getY(r)/.12);return n.translate(0,0,-t/2+e)}var c_=ni(bi(.115,.111,.011),.168,.00125);Pt(Qt,c_,me);Pt(Qt,ni(bi(.113,.109,.01),.0028,6e-4),Zt,[0,0,-.085]);Pt(Qt,ni(bi(.101,.099,.009),.003,6e-4),Ae,[0,0,-.087]);Pt(Qt,ni(bi(.111,.107,.01),.003,7e-4),Zt,[0,0,.085]);var jh=bi(.092,.161,.004);for(let i of[-.035,0,.035])for(let t of[-.066,-.042,.042,.066]){let e=new Kn,n=i===0?.0048:.0037;e.absarc(i,-t,n,0,Math.PI*2,!0),jh.holes.push(e),Yt(Qt,n,n,5e-4,Ae,.05685,i,t),Pt(Qt,new is(n+2e-4,23e-5,6,24),qt.metal,[i,.0598,t],[Pe,0,0])}Pt(Qt,ni(jh,.0035,25e-5),me,[0,.0581,0],[-Pe,0,0]);for(let i of[-1,1]){let t=new pe;t.position.set(i*.053,.0505,0),t.rotation.z=-i*Math.PI/4,Qt.add(t);for(let e of[-.068,-.027,.028,.068])Yt(t,.0044,.0044,8e-4,Zt,0,0,e),Yt(t,.0034,.0034,7e-4,Ae,44e-5,0,e),Yt(t,.0024,.0024,2e-4,qt.metal,85e-5,0,e),Pt(t,new yn(.0015,.0015,3e-4,6),Ae,[0,.001,e]);for(let e of[-.039,.039])ds(Qt,[i*.042,e,-.089],.0037,[0,Math.PI,0])}se(Qt,.068,.004,.119,.0015,Zt,0,-.057,0);se(Qt,.065,.002,.112,7e-4,Ae,0,-.059,0);var ge=new pe;ge.rotation.y=Pe;ge.position.x=.0588;Qt.add(ge);function vl(i,t,e,n,s,r,a,o,l){return Pt(i,ni(bi(t,e,n),s,24e-5),r,[a,o,l])}vl(ge,.144,.086,.005,.0015,Ae,-.005,0,0);vl(ge,.142,.084,.004,.0012,Zt,-.005,0,.001);vl(ge,.134,.063,.0018,.0016,fn,-.005,.009,.002);var h_=vn(1560,696,(i,t,e)=>{let n=i.createLinearGradient(0,0,t*.7,e);n.addColorStop(0,"#1b1d20"),n.addColorStop(.45,"#0e0f10"),n.addColorStop(1,"#090909"),i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle="#686969",i.lineWidth=2;for(let s of[44,t-44])for(let r of[100,e-100])i.beginPath(),i.moveTo(s+(s<t/2?38:-38),r),i.lineTo(s,r),i.lineTo(s,r+(r<e/2?38:-38)),i.stroke();i.textBaseline="middle",i.fillStyle="#ced0d2",i.font="500 27px Arial",i.fillText("24 fps      180\xB0      T1.5      ISO 800      5600K",44,48),i.fillStyle="#e65348",i.textAlign="center",i.fillText("00:00:00:00",t/2,48),i.textAlign="right",i.fillStyle="#ced0d2",i.fillText("6K    3:2     100%",t-44,48),i.textAlign="left",i.fillText("BRAW   Q0",44,e-45),i.textAlign="center",i.fillText("1    01:34:28        2    21:44:12",t/2,e-45);for(let s=0;s<20;s++){i.fillStyle=s<9?"#739669":"#35383b";for(let r=0;r<2;r++)i.fillRect(t-240+s*10,e-58+r*16,8,11)}}),Oh=Pt(ge,new xn(.13,.058),new ke({map:h_,toneMapped:!1}),[-.005,.009,.0029]);Oh.castShadow=Oh.receiveShadow=!1;var u_=[["ISO","WB","S","F1","F2","F3"],["\u2295","HFR","\u25C0\u25C0","\u25B6","\u25B6\u25B6","MENU"]],Ml=[];for(let i=0;i<2;i++)u_[i].forEach((t,e)=>{let n=-.036+e*.0149,s=-.0273-i*.0108;se(ge,.0146,.0105,.0021,.0014,Ae,n,s,.002),se(ge,.0128,.0089,.0038,.00135,me,n,s,.0036),Ml.push({x:n,y:s,label:t,size:t.length>2?.0028:.0034})});for(let[i,t]of[[.036,"\u25C9"],[.023,"\u2295"],[-.019,"\u25A3"],[-.034,"REC"]]){let e=t==="REC";se(ge,.013,e?.015:.012,.002,.002,Ae,.074,i,.001),se(ge,.011,e?.013:.01,.004,.0018,e?qt.red:me,.074,i,.0035),Ml.push({x:.074,y:i,label:t,size:e?.0033:.005})}se(ge,.011,.021,.002,.002,Ae,.074,.002,.001);Pt(ge,new yn(.005,.005,.008,48),qt.knurl,[.074,.002,.003],[0,0,Pe]);for(let i=-6;i<=6;i++){let t=i*.2;se(ge,.008,45e-5,45e-5,18e-5,qt.alu,.074,.002+.005*Math.sin(t),.003+.005*Math.cos(t))}se(ge,.02,.009,.002,.002,Ae,-.056,-.037,.002);se(ge,.009,.006,.003,.001,qt.red,-.06,-.037,.003);se(ge,.007,.008,.004,.001,me,-.057,-.037,.0035);for(let i of[-.08,.064])for(let t of[-.039,.039])ds(ge,[i,t,.0019],.0021);function Sl(i,t,e,n,s){let a=vn(Math.round(t*16e3),Math.round(e*16e3),(l,c,h)=>{l.translate(c/2,h/2),l.scale(16e3,16e3),l.fillStyle="#e1e2e4",l.textAlign="center",l.textBaseline="middle",s(l)}),o=Pt(i,new xn(t,e),new ke({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}),[0,0,n]);o.castShadow=o.receiveShadow=!1}function hs(i,t,e,n,s,r=500){i.save(),i.translate(e,-n),i.scale(s/100,s/100),i.font=r+" 100px Arial, sans-serif",i.fillText(t,0,2),i.restore()}Sl(ge,.166,.092,.00562,i=>{for(let t of Ml)if(t.label.startsWith("\u25C0")||t.label.startsWith("\u25B6")){let e=t.label.startsWith("\u25C0")?-1:1,n=t.label.length===1?[0]:[-.0016,.0016];for(let s of n){let r=t.x+s;i.beginPath(),i.moveTo(r-.0013*e,-t.y-.0018),i.lineTo(r+.0013*e,-t.y),i.lineTo(r-.0013*e,-t.y+.0018),i.closePath(),i.fill()}}else hs(i,t.label,t.x,t.y,t.size,600)});Sl(ge,.166,.09,.0022,i=>{hs(i,"Blackmagicdesign",-.059,-.027,.00265),hs(i,"LOCK",-.071,-.037,.0019),hs(i,"\u25B2",.074,.012,.0032),hs(i,"\u25BC",.074,-.009,.0032),i.fillStyle="#eda744";for(let t=0;t<3;t++)i.fillRect(-.0465+t*35e-5,.024+t*.0022,.0017,.0017)});var vo=new pe;vo.position.set(-.0805,0,5e-4);ge.add(vo);vo.rotation.z=Pe;Sl(vo,.062,.006,3e-4,i=>hs(i,"PYXIS  6K",0,0,.0036,600));function We(i,t,e,n,s=e){return Pt(Qt,Ge(e,s,t,96),n,[0,0,-i])}We(.089,.004,.041,Ae);We(.092,.003,.04,dn);We(.094,.002,.039,Zt);We(.104,.019,.034,qt.metal,.035);We(.113,.002,.0365,Ae);We(.115,.002,.037,dn);We(.118,.004,.038,Zt,.04);We(.16,.081,.039,qt.body);We(.13,8e-4,.04,qt.alu);We(.161,.002,.04,Zt);We(.165,.005,.0405,qt.metal);We(.171,.003,.041,Ae);We(.184,.022,.042,Zt);We(.197,.004,.0425,dn);We(.201,.004,.043,Zt);function tu(i,t,e){let n=new ns;for(let r=0;r<e;r++)for(let[a,o]of[[0,.00135],[.19,.00135],[.34,0],[.71,0],[.86,.00135]]){let l=(r+a)*Math.PI*2/e,c=(i-o)*Math.cos(l),h=(i-o)*Math.sin(l);r===0&&a===0?n.moveTo(c,h):n.lineTo(c,h)}n.closePath();let s=new Kn;return s.absarc(0,0,.0382,0,Math.PI*2,!0),n.holes.push(s),ni(n,t,12e-5)}Pt(Qt,tu(.0425,.009,94),Zt,[0,0,-.125]);Pt(Qt,tu(.044,.0095,100),Zt,[0,0,-.168]);var Js=qt.metal.clone();Js.alphaMap=vn(256,256,(i,t,e)=>{i.fillStyle="white",i.fillRect(0,0,t,e),i.fillStyle="black",i.beginPath(),i.arc(t/2,e/2,t/2*.0338/.046,0,2*Math.PI),i.fill()},!1);Js.alphaTest=.5;Js.bumpMap=vn(512,512,(i,t,e)=>{i.fillStyle="#808080",i.fillRect(0,0,t,e),i.strokeStyle="#555",i.lineWidth=1.8;for(let n=190;n<251;n+=5)i.beginPath(),i.arc(t/2,e/2,n,0,Math.PI*2),i.stroke()},!1);Js.bumpScale=9e-5;Pt(Qt,Ge(.046,.046,.014),[qt.metal,qt.metal,Js],[0,0,-.205]);Pt(Qt,new is(.04,.005,12,56),qt.rubber,[0,0,-.214]);qt.glass.normalMap=vn(128,128,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let a=.36*((r+.5)/t*2-1),o=.36*(1-(s+.5)/e*2),l=Math.sqrt(1-a*a-o*o);n.data.set([(a+1)*127.5,(o+1)*127.5,(l+1)*127.5,255],4*(s*t+r))}i.putImageData(n,0,0)},!1);Pt(Qt,new $r(.034,48).rotateY(Math.PI),qt.glass,[0,0,-.21]);function eu(i,t,e,n){let r=2*Math.PI*e,a=vn(Math.round((t-i)*29e3),Math.round(r*29e3/2),(h,u,d)=>{h.translate(0,d/2),h.scale(29e3/1e3,29e3/1e3),h.fillStyle="#e7e8e8",h.textAlign="center",h.textBaseline="middle",n(h)}),o=new yn(e,e,t-i,120,1,!0,0,Math.PI);o.rotateX(Pe);let l=o.attributes.uv;for(let h=0;h<l.count;h++){let u=l.getX(h),d=l.getY(h);l.setXY(h,1-d,u)}let c=new ke({map:a,transparent:!0,depthWrite:!1,toneMapped:!1});for(let h of[0,Math.PI]){let u=Pt(Qt,o,c,[0,0,-(i+t)/2],[0,0,h]);u.castShadow=u.receiveShadow=!1}}function un(i,t,e,n,s,r=400){i.save(),i.translate(e,n),i.scale(.01*s,.01*s),i.font=r+" 100px Arial",i.fillText(t,0,0),i.restore()}eu(.13,.161,.03915,i=>{let t=["1.1","1.2","1.3","1.5","2","3","5","7","10","\u221E"];for(let e=0;e<t.length;e++){let n=(e-4)*9;un(i,t[e],22,n,3),i.fillRect(25,n-.095,5,.19);for(let s=1;s<5;s++)i.fillRect(28,n+s*1.8-.065,2,.13)}for(let[e,n]of["16","11","8","5.6","4","2.8","2","1.5"].entries()){let s=(e-4)*10.2;un(i,n,6,s,3),i.fillRect(.3,s-.09,2.5,.18)}i.fillStyle="#8cd8e9",i.fillRect(11,-.16,8,.32),i.fillStyle="#e7e8e8",un(i,"ft",16,3,2.3),i.save(),i.rotate(-Pe),un(i,"45 mm T1.5",17,12,2.7),i.restore()});eu(.173,.195,.04216,i=>{un(i,"irix",9,-11,6.1,600),un(i,"45",9,0,9.3),i.fillRect(3.2,5.4,11.6,.18),un(i,"T 1.5",9,9,4.2),un(i,"FILTER",9,22,2.3),un(i,"\xD886mm",9,25,2.3),un(i,"FRONT",9,32,2.1),un(i,"\xD895mm",9,35,2.1)});var qe=new pe;qe.position.set(.02,.17,.03);Wt.add(qe);qe.position.add(Qt.position).y-=.014;Pt(Wt,xo(.051,.009,.053,.004),qt.alu,[0,Qt.position.y+.063,0]);Pt(qe,xo(.195,.126,.024,.008),qt.body);Pt(qe,xo(.188,.121,.043,.01),qt.metal,[0,.005,-.024],[-.1,0,0]);Pt(qe,xo(.172,.1,.009,.004),qt.body,[0,.004,-.046]);Pt(qe,new Qr(.0018,8,8),qt.green,[.087,-.054,.0125]);
// Short strain-relieved lead from the camera socket into the rear of the mount.
const cableSocket=Qt.localToWorld(he(.036,.071,-.043));
const cableRoute=new Ns([
  cableSocket,
  cableSocket.clone().add(he(0,.008,-.001)),
  he(.041,Qt.position.y+.087,.023),
  he(.031,Qt.position.y+.095,.005),
  he(.019,Qt.position.y+.102,-.010),
  he(.009,Qt.position.y+.109,-.011)
]);
Pt(Wt,new jr(cableRoute,40,.0021,12),qt.cable);
Yt(Qt,.004,.005,.009,Zt,.0645,.036,-.043);Yt(Qt,.0036,.0036,.003,fn,.0705,.036,-.043);var ii=.172,si=ii*9/16,nu=bi(ii+.0038,si+.0038,.0016),ps=new Kn;ps.moveTo(-ii/2,-si/2);ps.lineTo(-ii/2,si/2);ps.lineTo(ii/2,si/2);ps.lineTo(ii/2,-si/2);ps.closePath();nu.holes.push(ps);Pt(qe,ni(nu,9e-4,14e-5),qt.rubber,[0,0,.0122]);l_(qe,.033,.0165,[0,-.055,.0121],[0,0,0],(i,t,e)=>{i.fillStyle="#b9b9b6",i.font="46px Arial",i.textAlign="center",i.fillText("Blackmagicdesign",t/2,e*.56)});var Mo=makeSurface();Mo.width=1024;Mo.height=576;var f_=Mo.getContext("2d"),So=new Us(Mo);So.colorSpace=xe;So.anisotropy=mn.capabilities.getMaxAnisotropy();var fs=new $t(new xn(ii,si),new ke({map:So,toneMapped:!1}));fs.position.z=.0122;qe.add(fs);var iu=new Qn(16777215,.018,.6,2);iu.position.set(0,0,.08);qe.add(iu);var ei="idle",ul="";function bl(i){let t=Math.floor(i*25),e=Math.floor(t/25),n=Math.floor(e/60),s=r=>String(r).padStart(2,"0");return`00:${s(n%60)}:${s(e%60)}:${s(t%25)}`}function p_(i){
  const t=f_;
  const portrait=fraction>=.5;
  t.save();
  if(portrait){
    t.translate(0,Mo.height);
    t.rotate(-Math.PI/2);
  }
  let e=portrait?576:1024,n=portrait?1024:576,s=Math.sin(Math.PI/12),r=Math.cos(Math.PI/12),a=(s*e+r*n)/2,o=t.createLinearGradient(e/2-s*a,n/2-r*a,e/2+s*a,n/2+r*a);o.addColorStop(0,"#0c0b0b"),o.addColorStop(1,"#0c0b0b"),t.fillStyle=o,t.fillRect(0,0,e,n),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=3;
let l=40,c=46;if([[l,l,1,1],[e-l,l,-1,1],[l,n-l,1,-1],[e-l,n-l,-1,-1]].forEach(([h,u,d,p])=>{t.beginPath(),t.moveTo(h,u+p*c),t.lineTo(h,u),t.lineTo(h+d*c,u),t.stroke()}),t.globalAlpha=Math.max(0,1-5*Math.min(fraction,1-fraction)),t.font=portrait?"bold 19px Afacad, Manrope, sans-serif":"bold 24px Afacad, Manrope, sans-serif",t.textBaseline="middle",t.fillStyle=Math.floor(i*1.4)%2?"#ff3b2f":"rgba(255,59,47,.25)",t.beginPath(),t.arc(80,82,9,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.textAlign="left",t.fillText(ei==="loading"?"LOAD":"STBY",98,83),t.textAlign="center",t.fillText(bl(i),e/2,83),t.textAlign="right",t.fillText("4K 25p",e-150,83),t.strokeStyle="#fff",t.lineWidth=2,t.strokeRect(e-132,72,48,22),t.fillRect(e-84,78,4,10),t.fillStyle="#7dff9a",t.fillRect(e-128,76,32,14),t.fillStyle="rgba(255,255,255,.8)",t.font=portrait?"bold 18px Afacad, Manrope, sans-serif":"bold 22px Afacad, Manrope, sans-serif",t.textAlign="left",t.fillText("ISO 800",80,n-80),t.textAlign="center",t.fillText("1/50   F2.8   5600K",e/2,n-80),t.textAlign="right",t.fillText("S-LOG3",e-80,n-80),t.textAlign="center",t.fillStyle="#f4f3ef",ei==="idle")t.font="700 "+Math.min(104,60*pxScale)+"px OneTwoDisplay, sans-serif",t.letterSpacing="-1px",t.fillText("выберите кейс",e/2,n/2,e-100);else if(ei==="loading"){t.fillStyle="#B5FF70";t.fillRect(e/2-90+(i*.7%1)*120,n/2,60,4)}else t.font="500 "+Math.min(33,15*pxScale)+"px Manrope, sans-serif",t.letterSpacing="-.4px",t.fillStyle="#edeeea",t.fillText("видео временно недоступно",e/2,n/2,e-68);t.strokeStyle="rgba(255,255,255,.5)",t.lineWidth=2,t.beginPath(),t.moveTo(e/2-12,n*.8),t.lineTo(e/2+12,n*.8),t.moveTo(e/2,n*.8-12),t.lineTo(e/2,n*.8+12),t.stroke();t.restore();So.needsUpdate=true;}var ol=(i,t,e)=>i+(t-i)*e,Ws=i=>Math.min(1,Math.max(0,i)),zh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,m_=-.55,Gs,dl;function su(){let i=innerWidth/innerHeight,t=i<1;Gs=t?{pos:he(0,1.25,5.4),look:he(0,.9,0)}:{pos:he(0,1.3,3.9),look:he(0,.9,0)},Wt.rotation.y=0,Wt.updateMatrixWorld(!0);let e=fs.getWorldPosition(he()),n=Math.tan(ja.degToRad(Si.fov/2)),r=ii/(t?.9:.38)/(2*n*i);r=Math.max(r,si/.5/(2*n));let a=t?2*r*n*.2:0;dl={pos:he(e.x,e.y-a,e.z+r),look:he(e.x,e.y-a,e.z)}}su();
const monitor = qe, screenPlane = fs, rig = Wt, camera = Si;
const monitorHome = monitor.position.clone();
const movingParts = new Set(monitor.children);
const swivel = new pe();
rig.add(swivel);
swivel.position.copy(monitorHome);
const stem = Pt(swivel,new yn(.007,.007,1,24),qt.metal);
Pt(swivel,Ge(.012,.012,.026),qt.alu,[0,0,-.055]);
const joint = Pt(swivel,Ge(.016,.016,.009),qt.metal,[0,0,-.052]);
for(const mesh of swivel.children) movingParts.add(mesh);
const basePoint = he(0,Qt.position.y+.064,0);
const armVector = he(), upVector = he(0,1,0);
const frameCenter = he(), nearPosition = he(), nearTarget = he();
// A studio key and a small edge light travel across the enclosure as it turns.
const studioKey=pn;
const edgeLight=new Qn(0xffffff,0,.30,2);
On.add(edgeLight);
function updateLighting(angle){
  const turn=angle/(Math.PI/2);
  const sweep=Math.sin(2*angle);
  const azimuth=turn*1.52;
  studioKey.position.set(
    -2.4*Math.cos(azimuth)+3.2*Math.sin(azimuth),
    4.6-1.6*turn,
    3.2*Math.cos(azimuth)+2.4*Math.sin(azimuth)
  );
  studioKey.intensity=78-30*turn;
  edgeLight.intensity=.053*turn+.032*sweep;
  edgeLight.position.copy(monitor.position);
  edgeLight.position.x+=.105+.022*Math.cos(angle);
  edgeLight.position.y+=.109-.144*turn;
  edgeLight.position.z+=.073;
}
let pxScale=1;function updateMount(){
  const angle = fraction * Math.PI/2;
  const reach = Math.sin(angle);
  monitor.rotation.z = -angle;
  // Clear the upper camera plate at the diagonal, then settle onto the short stem.
  monitor.position.y = monitorHome.y + .023*reach + .016*Math.sin(2*angle);
  updateLighting(angle);
  swivel.position.y = monitor.position.y;
  armVector.copy(basePoint).sub(swivel.position);
  stem.position.copy(armVector).add(joint.position).multiplyScalar(.5);
  armVector.sub(joint.position);
  stem.scale.y = armVector.length();
  stem.quaternion.setFromUnitVectors(upVector,armVector.normalize());

  // Fit the outermost corners throughout the turn, including diagonal poses.
  const tan = Math.tan(camera.fov*Math.PI/360);
  const top=topLimit+fraction*46;
  const bottom=bottomLimit+(compact?18:0)*fraction;
  const areaHeight = Math.max(100,bottom-top);
  const areaWidth = innerWidth * (compact ? .94 : .535);
  const projectedHeight = .198*reach + .132*Math.cos(angle);
  const projectedWidth = .198*Math.cos(angle) + .132*reach;
  const verticalDistance = .198*innerHeight/(2*tan*areaHeight);
  const room = Math.max(projectedHeight/areaHeight,projectedWidth/areaWidth)*innerHeight/(2*tan);
  // Match the 1920 × 1080 reference, with room for the header and timeline on shorter views.
  const horizontalDistance = compact ? dl.pos.z-dl.look.z : ii/(.454*2*tan*camera.aspect);
  const distance = Math.max(ol(horizontalDistance,verticalDistance,fraction),room);
  pxScale=1024*2*tan*distance/(ii*innerHeight);
  const startCenter = innerHeight*(compact ? (innerWidth<innerHeight ? .335 : .45) : .425);
  const center = ol(startCenter,(top+bottom)/2,fraction);
  const halfHeight = projectedHeight*innerHeight/(4*tan*distance);
  const centerY = Math.max(top+halfHeight, Math.min(center,bottom-halfHeight));
  frameCenter.copy(monitor.position);
  // Shift only during the last part of the dolly. The screen and video share the same projection.
  const pan = compact ? 0 : (innerWidth<=1100 ? .135 : innerWidth<=1370 ? .115 : .096)*zh(Ws((fo-.58)/.32));
  frameCenter.x += pan*2*tan*distance*camera.aspect;
  frameCenter.z += screenPlane.position.z;
  frameCenter.y += (centerY/innerHeight-.5)*2*tan*distance;
  nearTarget.copy(frameCenter);
  nearPosition.copy(frameCenter);
  nearPosition.z += distance;
}

const screenCorners = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>he(x*ii/2,y*si/2,0));
const projectedCorner = he();
function screenBounds(){
  camera.updateMatrixWorld();
  screenPlane.updateWorldMatrix(true,false);
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  for(const corner of screenCorners){
    projectedCorner.copy(corner).applyMatrix4(screenPlane.matrixWorld).project(camera);
    const x=(projectedCorner.x+1)*innerWidth/2;
    const y=(1-projectedCorner.y)*innerHeight/2;
    left=Math.min(left,x);
    top=Math.min(top,y);
    right=Math.max(right,x);
    bottom=Math.max(bottom,y);
  }
  return {left,right,top,bottom};
}
Wt.updateMatrixWorld(!0);var qs=new Map;Wt.traverse(i=>{!i.isMesh||movingParts.has(i)||Array.isArray(i.material)||i.material.transparent||!i.castShadow||(qs.has(i.material)||qs.set(i.material,[]),qs.get(i.material).push(i))});for(let[i,t]of qs){if(t.length<2)continue;let e=t.map(s=>{let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();return r.applyMatrix4(s.matrixWorld),r}),n=Lh(e);if(n){for(let s of t)s.removeFromParent();for(let s of e)s.dispose();Pt(Wt,n,i)}}qs.clear();var Vh=new ro,cs=he(),mo=he();
let lastAngle=-1,lastScreen=-1,lastHud=-1,lastHudZoom=-1,hudMode='',hudPortrait=false;
let renderScale=pixelScale(),wasMoving=false;
mn.shadowMap.autoUpdate=false;
return function render(frame){
  if(innerWidth!==frame.innerWidth||innerHeight!==frame.innerHeight||devicePixelRatio!==frame.devicePixelRatio){
    ({innerWidth,innerHeight,devicePixelRatio}=frame);
    Si.aspect=innerWidth/innerHeight;
    Si.updateProjectionMatrix();
    renderScale=pixelScale();
    mn.setDrawingBufferSize(innerWidth,innerHeight,renderScale);
    lastHud=-1;
    su();
  }
  ({fo,fraction,topLimit,bottomLimit,compact,ei,ul}=frame);
  const {t,ls,e,n}=frame;
  const scale=frame.moving && !compact ? Math.min(pixelScale(),frame.budget,Math.sqrt(1500000/(innerWidth*innerHeight))) : pixelScale();
  if(Math.abs(scale-renderScale)>.01){
    renderScale=scale;
    mn.setDrawingBufferSize(innerWidth,innerHeight,scale);
    lastHud=-1;
  }
  Wt.rotation.y=ol(m_,0,e)+Math.sin(t*.35)*.05*(1-e),updateMount(),cs.lerpVectors(Gs.pos,nearPosition,e),mo.lerpVectors(Gs.look,nearTarget,e),cs.lerp(Gs.pos,n),cs.z+=n*1.55,mo.lerp(Gs.look,n),mo.y-=n*.35,Wt.rotation.y=ol(Wt.rotation.y,.38,n);let r=ol(.22,.004,e);cs.x+=ls.x*r,cs.y-=ls.y*r*.5,Si.position.copy(cs),Si.lookAt(mo);
  // Shadows depend on the rig and lights, not the viewing camera.
  if(Math.abs(lastAngle-Wt.rotation.y)>(frame.moving?.045:.015) || Math.abs(lastScreen-fraction)>.012 ||
      (wasMoving && !frame.moving) || (fraction!==lastScreen && (fraction===0||fraction===1))){
    mn.shadowMap.needsUpdate=true;
    lastAngle=Wt.rotation.y;lastScreen=fraction;
  }
  wasMoving=frame.moving;
  if(!frame.playing && (lastHud<0 || ei!==hudMode || (fraction>=.5)!==hudPortrait ||
       (t-lastHud >= (e<.65 ? .12 : .039) && (!compact || e>=.65 || ei==="loading" || Math.abs(lastHudZoom-e)>.025)))){
    p_(t);lastHud=t;lastHudZoom=e;hudMode=ei;hudPortrait=fraction>=.5;
  }
  mn.render(On,Si);
  return frame.playing ? screenBounds() : null;
};
}

function cameraWorker(){
 let draw,context;
 self.onmessage=async({data})=>{
   try{
     if(data.canvas){
       if(self.fonts && self.FontFace){
         await Promise.allSettled(data.faces.map(async info=>{
           const face=new FontFace(info.name,info.source,{weight:info.weight});
           await face.load(); self.fonts.add(face);
         }));
       }
       draw=buildCamera(data.canvas,data.frame);
       context=data.canvas.getContext('webgl2');
     }
     const bounds=draw(data.frame);
     // Keep at most one draw in flight, even if the GPU is slower than the display.
     const fence=context && context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE,0);
     if(!fence){self.postMessage({bounds});return}
     context.flush();
     const finish=()=>{
       if(context.clientWaitSync(fence,0,0)===context.TIMEOUT_EXPIRED){setTimeout(finish,1);return}
       context.deleteSync(fence);
       self.postMessage({bounds});
     };
     setTimeout(finish,0);
   }catch(error){self.postMessage({failure:String(error)})}
 };
}
var Ys=[{logo:'<span class="lg lg-nord">NORD</span>',title:"\u0411\u0435\u0433\u043E\u0432\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",client:"NORD \xB7 \u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u0430\u044F \u043E\u0434\u0435\u0436\u0434\u0430",task:"\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0431\u0435\u0433\u043E\u0432\u0443\u044E \u043B\u0438\u043D\u0435\u0439\u043A\u0443 \u0438 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0451 \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438, \u0430 \u043D\u0435 \u043D\u0430 \u0432\u0435\u0448\u0430\u043B\u043A\u0435.",sol:"\u0421\u043D\u044F\u043B\u0438 \u0438\u043C\u0438\u0434\u0436\u0435\u0432\u044B\u0439 \u0440\u043E\u043B\u0438\u043A \u043D\u0430 \u0441\u0442\u0430\u0434\u0438\u043E\u043D\u0435 \u043D\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0435: \u0434\u043B\u0438\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u043F\u043E \u0434\u043E\u0440\u043E\u0436\u043A\u0435, \u0441\u043B\u043E\u0443\u043C\u043E, \u0436\u0438\u0432\u043E\u0439 \u0437\u0432\u0443\u043A \u0448\u0430\u0433\u043E\u0432.",res:"\u0420\u043E\u043B\u0438\u043A \u0441\u0442\u0430\u043B \u043E\u0441\u043D\u043E\u0432\u043E\u0439 \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u043E\u0439 \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u0438 \u0438 \u0440\u0430\u0437\u043E\u0448\u0451\u043B\u0441\u044F \u043D\u0430 12 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043D\u0430\u0440\u0435\u0437\u043E\u043A.",num:"1.2M",numL:"\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432 \u0437\u0430 \u043D\u0435\u0434\u0435\u043B\u044E",video:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},{logo:'<span class="lg lg-zerno">\u0437\u0435\u0440\u043D\u043E<b>.</b></span>',title:"\u0421\u0435\u0440\u0438\u044F \u0440\u0438\u043B\u0441\u043E\u0432",client:"\u0417\u0435\u0440\u043D\u043E \xB7 \u0441\u0435\u0442\u044C \u043A\u043E\u0444\u0435\u0435\u043D",task:"\u041E\u0436\u0438\u0432\u0438\u0442\u044C \u0441\u043E\u0446\u0441\u0435\u0442\u0438 \u0441\u0435\u0442\u0438 \u043A\u043E\u0444\u0435\u0435\u043D \u0438 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043D\u043E\u0432\u044B\u0445 \u0433\u043E\u0441\u0442\u0435\u0439 \u0432 \u0442\u043E\u0447\u043A\u0438.",sol:"\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0440\u043E\u043B\u0438\u043A\u043E\u0432 \xAB\u0443\u0442\u0440\u043E \u0431\u0430\u0440\u0438\u0441\u0442\u0430\xBB, \u0441\u043D\u044F\u043B\u0438 20 \u0440\u0438\u043B\u0441\u043E\u0432 \u0437\u0430 \u0434\u0432\u0430 \u0441\u044A\u0451\u043C\u043E\u0447\u043D\u044B\u0445 \u0434\u043D\u044F.",res:"\u0420\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442 \u043D\u0430 2 \u043C\u0435\u0441\u044F\u0446\u0430 \u0432\u043F\u0435\u0440\u0451\u0434 \u0438 \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0440\u043E\u0441\u0442 \u043E\u0445\u0432\u0430\u0442\u043E\u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430.",num:"+340%",numL:"\u043E\u0445\u0432\u0430\u0442 \u0437\u0430 2 \u043C\u0435\u0441\u044F\u0446\u0430",video:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},{logo:'<span class="lg lg-lumen">LUMEN</span>',title:"\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432\u044B\u0439 \u0440\u043E\u043B\u0438\u043A",client:"Lumen \xB7 \u0443\u043C\u043D\u044B\u0439 \u0441\u0432\u0435\u0442",task:"\u041E\u0431\u044A\u044F\u0441\u043D\u0438\u0442\u044C, \u043A\u0430\u043A \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043F\u0440\u043E\u0434\u0443\u043A\u0442, \u0437\u0430 30 \u0441\u0435\u043A\u0443\u043D\u0434 \u0438 \u0431\u0435\u0437 \u0437\u0430\u043A\u0430\u0434\u0440\u043E\u0432\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430.",sol:"\u041F\u0440\u0435\u0434\u043C\u0435\u0442\u043D\u0430\u044F \u0441\u044A\u0451\u043C\u043A\u0430 \u0432 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D\u0435, \u043C\u043E\u0443\u0448\u043D-\u0433\u0440\u0430\u0444\u0438\u043A\u0430 \u043F\u043E\u0432\u0435\u0440\u0445 \u0432\u0438\u0434\u0435\u043E, \u0441\u0430\u0443\u043D\u0434-\u0434\u0438\u0437\u0430\u0439\u043D \u043F\u043E\u0434 \u043A\u0430\u0436\u0434\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435.",res:"\u0420\u043E\u043B\u0438\u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435, \u043C\u0430\u0440\u043A\u0435\u0442\u043F\u043B\u0435\u0439\u0441\u0430\u0445 \u0438 \u0432 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F\u0445 \u0434\u043B\u044F \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432.",num:"\xD72",numL:"\u043A\u043E\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",video:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},{logo:'<span class="lg lg-osa">\u041E\u0421\u0410</span>',title:"\u041C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u0438\u043F",client:"\u041E\u0421\u0410 \xB7 \u0430\u0440\u0442\u0438\u0441\u0442",task:"\u0421\u043D\u044F\u0442\u044C \u043A\u043B\u0438\u043F \u043A \u0441\u0438\u043D\u0433\u043B\u0443 \u0441 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043D\u044B\u043C \u0431\u044E\u0434\u0436\u0435\u0442\u043E\u043C \u0438 \u0437\u0430 \u043E\u0434\u043D\u0443 \u0441\u043C\u0435\u043D\u0443.",sol:"\u041E\u0434\u043D\u0430 \u043B\u043E\u043A\u0430\u0446\u0438\u044F, \u0440\u0443\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430, \u0441\u043B\u043E\u0436\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u0438 \u0446\u0432\u0435\u0442\u043E\u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044F \u0432 \u043F\u043B\u0451\u043D\u043E\u0447\u043D\u043E\u0439 \u044D\u0441\u0442\u0435\u0442\u0438\u043A\u0435.",res:"\u041A\u043B\u0438\u043F \u0432\u044B\u0448\u0435\u043B \u0432 \u0434\u0435\u043D\u044C \u0440\u0435\u043B\u0438\u0437\u0430 \u0438 \u043F\u043E\u043F\u0430\u043B \u0432 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0438.",num:"480K",numL:"\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432 \u043A\u043B\u0438\u043F\u0430",video:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"}],Gh=document.getElementById("cases"),sl=Ys.map(i=>i.video);Ys.splice(0,Ys.length,...[{"title":"Level","client":"Имиджевый ролик","task":"Выделить Level среди конкурентов. Показать, как в многоэтажном ЖК сочетаются приватность и культура добрососедства.","sol":"Написали сценарий на основе глубинных интервью. Раскрыли преимущества ЖК через реальные истории жителей и их семей.","res":"Живой имиджевый ролик на стыке интервью и рекламы, где в центре внимания — люди, а не недвижимость.","num":"","numL":"","video":sl[0]},{"title":"Novartis","client":"Интервью","task":"Снять интервью с врачами в офисе клиента без использования профессиональной студии.","sol":"За счёт света, композиции и глубины кадра превратили обычное офисное пространство в съёмочную локацию.","res":"Студийное качество картинки без дополнительных затрат на аренду площадки.","num":"","numL":"","video":sl[1]},{"title":"Фома","client":"Образовательный видеоподкаст","task":"Снять несколько выпусков литературного подкаста за смену с индивидуальным оформлением каждого.","sol":"Через свет и декорации раскрываем суть произведений. Выстраиваем съёмки так, чтобы минимизировать время на перестановки.","res":"Несколько выпусков за смену, каждый со своим визуальным характером и атмосферой.","num":"","numL":"","video":sl[2]},{"title":"Ещё один день","client":"Music video, творческий продакшн","task":"Создать музыкальный клип для локального исполнителя с акцентом на операторскую работу и сценографию.","sol":"Объединили интерьерные и натурные локации, несколько костюмных образов и сложные операторские приёмы.","res":"Четыре съёмочные смены с полноценной киногруппой. Единый художественный образ через свет, декорации и пластику камеры.","num":"","numL":"","video":sl[3]},{"title":"Т-Банк","client":"Вертикальный контент, многокамерная съёмка","task":"Создать потенциально виральные ролики с известными блогерами и сохранить формат живой дискуссии.","sol":"Собрали команду под многокамерную съёмку, учли графики селебрити. Через режиссуру сохранили естественность и динамику диалога.","res":"Серия роликов для YouTube. Лучший набрал 70 000 просмотров без рекламного продвижения.","num":"","numL":"","video":sl[0]},{"title":"Простоквашино","client":"Юмористический бренд-сериал","task":"Создать юмористический сериал для нового аккаунта бренда с нативной интеграцией продукта.","sol":"Совместили высокую выработку с комедийной импровизацией. На посте добавили AI-Матроскина с точным соответствием брендбуку и естественной пластикой.","res":"21 ролик и около 420 кадров за два съёмочных дня. В среднем 35–50 тыс. просмотров, рекорд — 106 тыс.","num":"","numL":"","video":sl[1]},{"title":"Альфа-Банк","client":"Вертикальный контент, срочный продакшн","task":"В сжатые сроки организовать съёмку роликов на нескольких этажах офиса с участием животного.","sol":"Пересобрали команду после переносов. Учли перемещения между этажами, смену костюмов, грима и особенности работы с животным.","res":"Три недели от сбора команды до первых версий роликов. Первые монтажи — через неделю после съёмки.","num":"","numL":"","video":null},{"title":"Ласка","client":"AI-реклама, гибридный продакшн","task":"Создать рекламу с цифровым персонажем и виртуальной средой быстрее и дешевле классического CG.","sol":"Объединили нейросетевые движки с DaVinci Resolve Studio, Photoshop, Lightroom, TouchDesigner и Blender.","res":"Готовый рекламный ролик за два месяца. Экономия относительно классического CG — около 2 млн рублей и двух месяцев производства.","num":"","numL":"","video":sl[3]}]);
const fullProjects=["https://disk.yandex.ru/i/eXP1zXwf4PyY3w","https://disk.yandex.ru/d/tgVCMFidEhl5_Q","https://youtu.be/z_dksJVBH4w?si=4wCod7orTVvAeXKw","https://disk.yandex.ru/i/JIKMxw3uNVHmyQ","https://drive.google.com/drive/folders/1tUd8YN8mrf8uw8TtMFPFaa8o0ZFx9vBi","https://drive.google.com/drive/folders/1c8hx3lEnEp3PD1ObaOtl5IsXeAINclJ-",null,"https://disk.yandex.ru/i/zam9ilIZvvKUxQ"];
const brandPNG=["data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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"];
brandPNG.push('data:image/png;base64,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');
brandPNG.push("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjguNiAxNDYuNCIgZmlsbD0iI2VmMzEyNCI+PHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzAzLjYxIDI4LjkxbC0yNC44NiAyNy44NlYyOC45MWgtMTcuOTl2NzAuMzRoMTcuOTlWNjkuNjRsMjYuNjEgMjkuNjFoMjMuMjRMNjk1Ljg3IDYyLjRsMzAuMzYtMzMuNDloLTIyLjYyem0tNzQuNTcgMjYuMjRoLTI0Ljg3VjI4LjkxaC0xNy45OXY3MC4zNGgxNy45OVY3MS41MmgyNC44N3YyNy43M2gxNy45OVYyOC45MWgtMTcuOTl2MjYuMjR6TTEwNi44MiA2N2MtLjQzIDEzLjEyLTIuMTIgMTUuNzQtOS41IDE1Ljc0djE2LjUxaDIuNzVjMTguMzkgMCAyMi44MS05LjQ5IDIzLjQ5LTMwLjYxbC43NS0yMy4zNmgxNy4yNHY1NGgxOFYyOC45MmgtNTEuNDh6bTk3LjQ0LTE2LjcyaC0xM1YyOC45MWgtMTh2NzAuMzRoMzEuMjRjMTkuNjEgMCAyNi42MS0xMi43NCAyNi42MS0yNC43MyAwLTE1LjUtOS43NS0yNC4yNC0yNi44Ni0yNC4yNG0tMS4zOCAzMy40OGgtMTEuNjFWNjUuOWgxMS42MmM2LjI1IDAgMTAgMi43NCAxMCA4LjYyIDAgNi4zNy0zLjYzIDkuMjQtMTAgOS4yNG04Ni44My01Ni40N1YxLjE4aC0xOHYyNi4xMUMyNTEuMTEgMjkgMjM3LjI0IDQzLjY2IDIzNy4yNCA2NHMxMy44NyAzNS4xMSAzNC40OCAzNi44NnYyNi40OGgxOHYtMjYuNDZDMzEwLjMzIDk5LjI1IDMyNC4yIDg0LjUxIDMyNC4yIDY0cy0xMy44Ny0zNS4xMS0zNC40OS0zNi43M20tMTggNTYuNmMtMTAtMS4zOC0xNi4yNC04Ljg3LTE2LjI0LTE5Ljg3czYuMjUtMTguNDkgMTYuMjQtMTkuODZ6bTE4IDBWNDQuMTZDMjk5LjcxIDQ1LjUzIDMwNiA1MyAzMDYgNjRzLTYuMjUgMTguNDktMTYuMjUgMTkuODdtMTAxLjkxLTYuMjNWNTRjMC0xNy4yNC0xMS0yOC4xMS0yOS40OC0yOC4xMS0xOS4xMiAwLTI5LjI0IDExLjQ5LTMwLjExIDIzLjQ4aDE4LjI0Yy42Mi0yLjYyIDMuMzctNy4xMiAxMS44Ny03LjEyIDcgMCAxMS40OSAzLjI1IDExLjQ5IDExLjc1SDM1NS44Yy0xNiAwLTI1LjQ4IDguMzctMjUuNDggMjIuMzZDMzMwLjMyIDkxIDM0MC43IDEwMSAzNTUuNjggMTAxYzExIDAgMTcuMDgtNS4xOSAxOS43NC05LjEyIDIuMzcgNC43NSA3LjYyIDcuMzcgMTQuNDkgNy4zN2g2LjI1VjgzYy0zLjI1IDAtNC41LTEuNS00LjUtNS4zN20tMTgtNC42MmMwIDguMTItNS43NSAxMi43NC0xMy4yNCAxMi43NC02LjUgMC0xMS42Mi0yLjM3LTExLjYyLTkuMzdzNS42Mi04IDEwLjQ5LThoMTQuMzd6bTk1LjA5LTM0LjFoLTIwLjEyVjE5LjA1aDQ2LjZWMS4xOGgtNjUuNDZ2OTguMDdoMzljMjEuNjEgMCAzNC0xMC43NCAzNC0zMC40OCAwLTE4LjYyLTEyLjM3LTI5Ljg2LTM0LTI5Ljg2bS0uODggNDIuNmgtMTkuMjZWNTZoMTkuMjRjMTAgMCAxNS42MiA0LjYyIDE1LjYyIDEyLjc0IDAgOC4zNy01LjYyIDEyLjc0LTE1LjYyIDEyLjc0bTEwMy43LTMuODRWNTRjMC0xNy4yNC0xMS0yOC4xMS0yOS40OS0yOC4xMUM1MjMgMjUuOTIgNTEyLjg1IDM3LjQxIDUxMiA0OS40aDE4LjI0Yy42My0yLjYyIDMuMzgtNy4xMiAxMS44Ny03LjEyIDcgMCAxMS41IDMuMjUgMTEuNSAxMS43NWgtMTcuOWMtMTYgMC0yNS40OSA4LjM3LTI1LjQ5IDIyLjM2IDAgMTQuNjEgMTAuMzkgMjQuNjEgMjUuMzcgMjQuNjEgMTEgMCAxNy4wNy01LjE5IDE5Ljc0LTkuMTIgMi4zNyA0Ljc1IDcuNjIgNy4zNyAxNC40OSA3LjM3aDYuMjRWODNjLTMuMjQgMC00LjQ5LTEuNS00LjQ5LTUuMzdtLTE4LTQuNjJjMCA4LjEyLTUuNzUgMTIuNzQtMTMuMjUgMTIuNzQtNi40OSAwLTExLjYyLTIuMzctMTEuNjItOS4zN3M1LjYzLTggMTAuNS04aDE0LjM3ek0wIDEyNi40MWg5Ni4ydjE5Ljk5SDB6TTY1LjU5IDE0LjY0QzYyLjg0IDYuNDYgNTkuNjggMCA0OC44NSAwcy0xNC4yIDYuNDMtMTcuMDggMTQuNjRMMiA5OS4yNWgxOS43NGw2Ljg3LTIwLjExaDM4TDczIDk5LjI1aDIxek0zNC4zNiA2Mi4xNUw0Ny44NSAyMmguNWwxMi43NCA0MC4xNXoiLz48L3N2Zz4=");
const clipAssets=[[0,7,28],[8,8,100],[2,2,31],[11,11,32],[3,9,77],[4,4,32],[12,12,100],[6,6,65]];
const projectLink=document.getElementById('project-link');
var Wh=[{lane:"wide-clips",start:0,end:22.9},{lane:"wide-clips",start:37,end:57},{lane:"wide-clips",start:71.4,end:86},{lane:"wide-clips",start:100,end:120},{lane:"vertical-clips",start:22.9,end:37},{lane:"vertical-clips",start:57,end:71.4},{lane:"vertical-clips",start:86,end:100},{lane:"wide-clips",start:22.9,end:37}],
hl=Ys.map((item,k)=>{
 const clip=Wh[k],button=document.createElement('button');
 button.type='button';button.className='case-btn';button.dataset.k=k;
 button.style.left=clip.start/120*100+'%';button.style.width=(clip.end-clip.start)/120*100+'%';
 button.setAttribute('aria-label',item.title+' — '+item.client);button.setAttribute('aria-pressed','false');
 const label=document.createElement('span');label.className='clip-name';label.textContent=item.title;
 button.append(label);
 if(clipAssets[k]){
   const [normal,active,width]=clipAssets[k];
   button.style.setProperty('--mobile-logo',Math.round(width*.78)+'px');
   button.style.setProperty('--logoW','clamp('+width*.48+'px,'+width/19.2+'vw,'+width*1.35+'px)');
   for(const [id,style] of [[normal,'on-gray'],[active,'on-green']]){
     const img=new Image();img.alt='';img.src=brandPNG[id];img.className=style;button.append(img)
   }
 }
 button.addEventListener('click',()=>lu(k));document.getElementById(clip.lane).append(button);return button;
}),Xh=document.getElementById("gl");
var ei="idle",ul="";function bl(i){let t=Math.floor(i*25),e=Math.floor(t/25),n=Math.floor(e/60),s=r=>String(r).padStart(2,"0");return`00:${s(n%60)}:${s(e%60)}:${s(t%25)}`}var ol=(i,t,e)=>i+(t-i)*e,Ws=i=>Math.min(1,Math.max(0,i)),zh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;
var fl=document.getElementById("stage"),al=document.getElementById("hero"),Nn=document.getElementById("screen"),Ie=document.getElementById("vid"),g_=document.getElementById("tc"),Xs=document.getElementById("panel"),ru=0,fo=0,ou=0,po=0,ll=!1,ti=-1,go={x:0,y:0},ls={x:0,y:0},kh=document.getElementById("scene-scroll");function El(){if(document.fullscreenElement||Ie.webkitDisplayingFullscreen)return;let span=innerWidth<=820?kh.offsetHeight/3.75:innerHeight,i=span*2;ru=Ws(scrollY/i),ou=Ws((scrollY-i)/(span*.9));let t=Ws((scrollY+innerHeight-kh.offsetHeight)/(.64*innerHeight));Xh.style.opacity=1-t*t*(3-2*t),fl.classList.toggle("parked",scrollY>=kh.offsetHeight-70)}addEventListener("scroll",El,{passive:!0});El();addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;go.x=i.clientX/innerWidth*2-1,go.y=i.clientY/innerHeight*2-1});addEventListener("resize",El);
function __(i,t){Xs.querySelectorAll(".blk,.metric").forEach(e=>{e.hidden=e.classList.contains("metric")?!i.num:!i.task}),document.getElementById("pTag").textContent=`\u043A\u0435\u0439\u0441 0${t+1}`,document.getElementById("pTitle").textContent=i.title,document.getElementById("pClient").textContent=i.client,document.getElementById("pTask").textContent=i.task,document.getElementById("pSol").textContent=i.sol,document.getElementById("pRes").textContent=i.res,document.getElementById("pNum").textContent=i.num,document.getElementById("pNumL").textContent=i.numL}
let pl;
const stage = fl, player = Nn, video = Ie, timeline = Gh;
const caseButtons = hl, clipLayout = Wh, projects = Ys;
const caseDialog=document.getElementById('case-detail-dialog');
const caseList=document.getElementById('mobile-case-list');
const listItems=document.getElementById('mobile-cases-items');
const mobileCaseButtons=[];
[0,7,4,1,6,5,2,3].forEach((k,i)=>{
 const li=document.createElement('li'),btn=document.createElement('button'),num=document.createElement('small'),label=document.createElement('span');
 btn.type='button';num.textContent=String(i+1).padStart(2,'0');label.textContent=projects[k].title;
 btn.append(num,label);li.append(btn);listItems.append(li);mobileCaseButtons[k]=btn;
 btn.addEventListener('click',()=>{caseList.close();lu(k)});
});
document.getElementById('mobile-cases-open').addEventListener('click',()=>{
 if(!ll)return;
 mobileCaseButtons.forEach((btn,k)=>btn.setAttribute('aria-current',String(k===ti)));
 caseList.showModal();caseList.scrollTop=0;
});
for(const sheet of [caseList,caseDialog])sheet.querySelector('.mobile-sheet-close').addEventListener('click',()=>sheet.close());
const mobileDetail=matchMedia('(max-width:820px)');
function detailCaption(){
 document.getElementById('case-detail-open').textContent=mobileDetail.matches?'О проекте +':'Описание';
 if(!mobileDetail.matches&&caseList.open)caseList.close();
}
mobileDetail.addEventListener('change',detailCaption);detailCaption();
// Keep each heading and its entire copy on a single moving layer.
const caseEntrances=new WeakMap();
function revealCaseCopy(container){
  for(const motion of caseEntrances.get(container)||[])motion.cancel();
  if(reducedMotion.matches || !container.animate)return;
  const blocks=Array.from(container.children).filter(el=>
    el.matches('.case-heading,.blk,.case-section,.project-actions,form') && el.getClientRects().length);
  const duration=parseFloat(getComputedStyle(container).getPropertyValue('--line-time')) || 1280;
  const motions=blocks.map((block,i)=>block.animate([
    {opacity:0,transform:'translate3d(0,28px,0)'},
    {opacity:1,transform:'translate3d(0,0,0)'}
  ],{duration,delay:i*90,easing:'cubic-bezier(.21,.56,.26,1)',fill:'backwards'}));
  caseEntrances.set(container,motions);
}
document.getElementById('case-detail-open').addEventListener('click',()=>{
  const project=projects[ti];if(!project)return;
  for(const [el,key] of [['title','title'],['type','client'],['task','task'],['solution','sol'],['result','res']]){
    document.getElementById('case-detail-'+el).textContent=project[key]||'';
  }
  const full=fullProjects[ti],link=document.getElementById('mobile-full-project');
  link.hidden=!full;if(full)link.href=full;else link.removeAttribute('href');
  caseDialog.showModal();
  caseDialog.scrollTop=0;
  revealCaseCopy(caseDialog);
});
const playerOSD = player.querySelector('.osd');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let fraction = 0, targetFormat = 0, startFormat = 0, turnTime = 0, duration = 0;
let topLimit, bottomLimit, compact;
let mediaReady = false, mediaRequest = 0, queuedClip = false;

// Time and track position share one animation clock, independent of WebGL.
const needle=timeline.querySelector('.playhead');
const counter=document.getElementById('clip-time');
let playTime=0, trackWidth=0, travel=null;
function paintTime(value){
  playTime=value;
  needle.style.transform='translate3d('+(value/120*trackWidth)+'px,0,0)';
  const code=bl(value);
  if(counter.textContent!==code)counter.textContent=code;
}
function currentTimeOnTrack(){
  if(ti<0)return 0;
  const clip=clipLayout[ti];
  const ratio=mediaReady && Number.isFinite(video.duration) && video.duration>0
    ? Ws(video.currentTime/video.duration) : 0;
  return ol(clip.start,clip.end,ratio);
}
function moveToClip(index){
  const button=caseButtons[index].getBoundingClientRect();
  const scrollFrom=timeline.scrollLeft;
  const scrollMax=Math.max(0,timeline.scrollWidth-timeline.clientWidth);
  const scrollTo=Math.min(scrollMax,Math.max(0,scrollFrom+button.left+button.width/2-innerWidth/2));
  const dist=Math.max(Math.abs(clipLayout[index].start-playTime)/120,
    Math.abs(scrollTo-scrollFrom)/Math.max(1,trackWidth));
  travel={from:playTime,scrollFrom,scrollTo,pan:scrollMax>0,start:performance.now(),
    duration:reducedMotion.matches || dist<.0001 ? 0 : 510+530*Math.sqrt(dist)};
  if(!travel.duration)updateTimeline(travel.start);
}
function updateTimeline(now){
  if(ti<0)return;
  const target=currentTimeOnTrack();
  if(!travel){
    if(target!==playTime)paintTime(target);
    return;
  }
  const u=travel.duration && !reducedMotion.matches ? Ws((now-travel.start)/travel.duration) : 1;
  const ease=u*u*u*(10+u*(6*u-15));
  paintTime(u===1?target:ol(travel.from,target,ease));
  if(travel.pan)timeline.scrollLeft=ol(travel.scrollFrom,travel.scrollTo,ease);
  if(u===1)travel=null;
}
function resetTimeline(){
  travel=null;
  timeline.scrollLeft=0;
  paintTime(0);
}
for(const event of ['pointerdown','wheel','touchstart']){
  timeline.addEventListener(event,()=>{if(travel)travel.pan=false},{passive:true});
}
caseButtons.forEach(button=>button.setAttribute('aria-pressed','false'));
Xs.inert=true;

// Shared edit points keep the clips exactly aligned across both video tracks.
function arrangeClips(){
  const width=document.getElementById('wide-clips').getBoundingClientRect().width;
  if(!width)return;
  if(innerWidth<=820){
    timeline.style.setProperty('--mark','32px');
    [0,2,4,6,1,3,5,1].forEach((segment,i)=>{
      const clip=clipLayout[i],btn=caseButtons[i];
      clip.start=segment/7*120;clip.end=(segment+1)/7*120;
      btn.style.left=segment/7*100+'%';btn.style.width='calc('+100/7+'% - 5px)';
    });
    trackWidth=width;
    paintTime(travel?playTime:currentTimeOnTrack());return;
  }
  const h=Math.min(24,Math.floor((width-610)/21));
  timeline.style.setProperty('--mark',h+'px');
  const min=width<1160?[87,64+3.4*h,76+6.67*h,155,62+3.45*h,100+5*h,147]:[57+h,64+3.4*h,76+6.67*h,124+1.03*h,62+3.45*h,100+5*h,117+h];
  const base=min.reduce((sum,n)=>sum+n,0);
  const cuts=[0];
  const share=[.25,.115,.15,.09,.13,.06,.205];
  min.forEach((v,i)=>cuts.push(cuts[i]+120*(v+(width-base)*share[i])/width));
  cuts[7]=120;
  [0,2,4,6,1,3,5,1].forEach((segment,i)=>{
    const clip=clipLayout[i],btn=caseButtons[i];
    clip.start=cuts[segment];clip.end=cuts[segment+1];
    btn.style.left=clip.start/1.2+'%';
    btn.style.width=(clip.end-clip.start)/1.2+'%';
  });
  trackWidth=width;
  if(!travel)paintTime(currentTimeOnTrack());
  else paintTime(playTime);
}
function measureMonitorArea(){
  if(document.fullscreenElement||video.webkitDisplayingFullscreen)return;
  arrangeClips();
  stage.style.setProperty('--header-h',stage.querySelector('header').offsetHeight+'px');
  compact = innerWidth <= 820;
  topLimit = stage.querySelector('header').offsetHeight + 5;
  bottomLimit = innerHeight - timeline.offsetHeight - (compact ? 165 : 10);
  stage.style.setProperty('--track-height', timeline.offsetHeight + 'px');
}
measureMonitorArea();
new ResizeObserver(measureMonitorArea).observe(timeline);
addEventListener('resize',measureMonitorArea);

function fitTitle(){
  const title=document.getElementById('pTitle');
  Xs.classList.remove('short-copy','compact-copy');
  title.style.removeProperty('font-size');
  if(title.clientWidth&&title.scrollWidth>title.clientWidth){
    title.style.fontSize=Math.floor(parseFloat(getComputedStyle(title).fontSize)*(title.clientWidth-2)/title.scrollWidth*10)/10+'px';
  }
  if(innerWidth>820){
    const room=innerHeight-stage.querySelector('header').offsetHeight-timeline.offsetHeight-18;
    if(Xs.offsetHeight>room)Xs.classList.add('compact-copy');
    if(Xs.offsetHeight>room)Xs.classList.add('short-copy');
  }
}
let lastTitleWidth=0;
new ResizeObserver(([entry])=>{if(lastTitleWidth!==entry.contentRect.width){lastTitleWidth=entry.contentRect.width;fitTitle()}}).observe(Xs);
addEventListener('resize',fitTitle);
document.fonts.ready.then(fitTitle);
document.fonts.addEventListener('loadingdone',fitTitle);
new MutationObserver(fitTitle).observe(player,{attributes:true,attributeFilter:['class']});
function aimMonitor(vertical){
  const next = vertical ? 1 : 0;
  if (targetFormat === next) return;
  startFormat = fraction;
  targetFormat = next;
  turnTime = performance.now();
  duration = reducedMotion.matches ? 0 : 850 * Math.sqrt(Math.abs(next - startFormat));
  stage.classList.toggle('reel',vertical);
}

function advanceTurn(){
  const time = duration ? Ws((performance.now()-turnTime)/duration) : 1;
  const eased = time*time*time*(10+time*(6*time-15));
  fraction = time === 1 ? targetFormat : ol(startFormat,targetFormat,eased);
}
const reelChooser=document.getElementById('reel-switch');
const localFilms={5:['care','yes'],7:['laska']};
const mediaFiles={care:"media/prostokvashino-01.mp4",yes:"media/prostokvashino-02.mp4",laska:"media/laska.mp4"};
function chooseFilm(n){
 const id=localFilms[ti]?.[n];
 if(!id)return;
 video.src=mediaFiles[id];
 video.setAttribute('aria-label',projects[ti].title+(ti===5?' — рилс '+(n+1):''));
 reelChooser.hidden=ti!==5;
 [...reelChooser.children].forEach((btn,k)=>btn.setAttribute('aria-pressed',String(n===k)));
}
[...reelChooser.children].forEach((btn,k)=>btn.onclick=()=>{
 if(ti!==5||btn.getAttribute('aria-pressed')==='true')return;
 mediaRequest++;chooseFilm(k);startClip();
});
video.addEventListener('loadeddata',()=>{if(ll&&video.hasAttribute('src'))mediaReady=true});
function stopClip(){
  reelChooser.hidden=true;
  video.removeAttribute('aria-label');
  mediaRequest++;
  mediaReady = false;
  queuedClip = false;
  player.classList.remove('on');
  video.pause();
  if(video.hasAttribute('src')){
    video.removeAttribute('src');
    video.load();
  }
}
function lu(index){
  if(!ll || (index===ti && ei!=='error'))return;
  const first = ti===-1;
  const changeCopy=index!==ti;
  stopClip();
  ti=index;
  const project=projects[index];
  const portrait=clipLayout[index].lane==='vertical-clips';
  aimMonitor(portrait);
  caseButtons.forEach((button,k)=>{
    button.classList.toggle('active',k===index);
    button.setAttribute('aria-pressed',String(k===index));
  });
  moveToClip(index);
  if(changeCopy){
    clearTimeout(pl);
    Xs.classList.remove('show');
    Xs.inert=true;
    const showCopy=()=>{
      if(ti!==index)return;
      const full=fullProjects[index];
      projectLink.hidden=!full;
      if(full)projectLink.href=full;else projectLink.removeAttribute('href');
      document.getElementById('case-link-pending').hidden=!!full;
      projectLink.setAttribute("aria-label","Посмотреть проект полностью — "+project.title);
      __(project,index);
      fitTitle();
      Xs.scrollTop=0;
      Xs.classList.add('show');
      Xs.inert=false;
      revealCaseCopy(Xs);
    };
    if(first || reducedMotion.matches)showCopy();
    else pl=setTimeout(showCopy,230);
  }
  ul=project.title;
  if(!project.video&&!localFilms[index]){ei='error';return}
  ei='loading';
  video.preload='auto';
  if(localFilms[index])chooseFilm(0);else video.src=project.video;
  queuedClip = true;
  if(fraction===targetFormat || (compact && localFilms[index]))startClip();
}
function startClip(){
  queuedClip=false;
  const request=mediaRequest;
  video.play().then(()=>{
    if(request===mediaRequest) mediaReady=true;
  }).catch(()=>{
    if(request===mediaRequest){if(video.error)ei='error';else mediaReady=true}
  });
}
video.addEventListener('error',()=>{
  if(ti>=0 && video.error && video.hasAttribute('src')){
    ei='error';
    queuedClip=false;
    mediaReady=false;
  }
});
function clearCase(){
  travel=null;
  ti=-1;
  ul='';
  stopClip();
  aimMonitor(false);
  caseButtons.forEach(button=>{
    button.classList.remove('active');
    button.setAttribute('aria-pressed','false');
  });
  clearTimeout(pl);
  Xs.inert=true;
  Xs.classList.remove('show');
  ei='idle';
}

function placeVideo({left,top,right,bottom}){
  if(targetFormat===1){
    const mid=Math.round((left+right)*.5)+'px';
    if(stage.style.getPropertyValue('--switch-x')!==mid)stage.style.setProperty('--switch-x',mid);
    left=Math.floor(left)-3;right=Math.ceil(right)+3;top=Math.floor(top)-1;bottom=Math.ceil(bottom)+1;
  }
  if(targetFormat===0){
    const bleed=Math.max(2,Math.ceil((right-left)*.005));
    left=Math.floor(left)-bleed;right=Math.ceil(right)+bleed;
    top=Math.floor(top)-1;bottom=Math.ceil(bottom)+1;
  }
  player.style.left=left+'px';
  player.style.top=top+'px';
  player.style.width=(right-left)+'px';
  player.style.height=(bottom-top)+'px';
  playerOSD.style.fontSize=Math.max(8,Math.max(right-left,bottom-top)*.022)+'px';
  g_.textContent=bl(video.currentTime);
}

// The intro animates a transparent rendering of the very same rig and lens.
// No shader compilation or 3D geometry work is needed to show that frame.
const still=document.getElementById('camera-still');
let surface=document.getElementById('camera-live');
let thread,localDraw,workerURL,pending,ready=false,entered=false,started3D=false;
let elapsed=0,previous=0,noGPU=false;
let phoneZoom=1,pinchTimer,phoneIdleFrame=-Infinity;
function sampleZoom(){
  // Avoid allocating a new multisample buffer for every pinch event.
  clearTimeout(pinchTimer);
  pinchTimer=setTimeout(()=>{
    const next=window.visualViewport.scale>1.08?Math.min(2,Math.ceil(window.visualViewport.scale*4)/4):1;
    if(next!==phoneZoom){phoneZoom=next;lastDisplay='';phoneIdleFrame=-Infinity}
  },125);
}
if(window.visualViewport){
 sampleZoom();window.visualViewport.addEventListener('resize',sampleZoom,{passive:true});
}
let lastMove=-1000,frameStart=0,frameQueued=false,drawAvg=0,budget=1.1;
function frameState(){
 const stamp=performance.now();
 if(Math.abs(ru-fo)>.0005 || Math.abs(ou-po)>.0005 || fraction!==targetFormat)lastMove=stamp;
 const moving=stamp-lastMove<240;
 return {moving,budget,innerWidth,innerHeight,devicePixelRatio:compact?Math.max(2,devicePixelRatio)*phoneZoom:devicePixelRatio,fo,compact,topLimit,bottomLimit,
   e:zh(Ws(fo/.9)),n:zh(po),ls:{...ls},fraction,t:elapsed,ei,ul,
   playing:ll&&mediaReady&&fraction===targetFormat};
}
function activate(){
 if(ready&&entered)Xh.classList.add('live');
}
function drawn({bounds,failure}){
 if(failure){fallback(failure);return}
 const sent=pending;
 if(ready&&sent&&frameStart){
   const cost=performance.now()-frameStart;
   drawAvg=drawAvg?drawAvg*.75+cost*.25:cost;
   if(!sent.moving)budget=drawAvg>60?.70:drawAvg>23?.9:1.1;
   else if(drawAvg>38)budget=Math.min(budget,.70);
 }
 pending=null;
 if(!ready){
   previous=0;
   noGPU=false;ready=true;
   if(workerURL){URL.revokeObjectURL(workerURL);workerURL=null}
   requestAnimationFrame(()=>requestAnimationFrame(activate));
 }
 const show=!!bounds && sent && sent.fraction===targetFormat && mediaReady && ll ;
 if(show)placeVideo(bounds);
 player.classList.toggle('on',!!show);
 if(frameQueued && thread && !cinema && !document.hidden && !stage.classList.contains('parked')){
   frameQueued=false;
   dispatchFrame(frameState());
 }
}
function dispatchFrame(frame){
 if(pending)return;
 frameStart=performance.now();frameQueued=false;
 pending=frame;
 if(thread)thread.postMessage({frame});
 else if(localDraw)drawn({bounds:localDraw(frame)});
 else pending=null;
}
function fallback(reason){
 if(thread){thread.terminate();thread=null}
 if(workerURL){URL.revokeObjectURL(workerURL);workerURL=null}
 pending=null;ready=false;noGPU=true;
 Xh.classList.remove('live');
 if(reason)console.warn('Using local camera renderer',reason);
 function init(){
   const fresh=surface.cloneNode(false);
   surface.replaceWith(fresh);surface=fresh;
   try{
     const frame=frameState();
     localDraw=buildCamera(surface,frame);
     dispatchFrame(frame);
   }catch(error){localDraw=null;noGPU=true;console.warn('3D unavailable',error)}
 }
 if(entered)requestAnimationFrame(init);
 else document.addEventListener('intro-end',()=>requestAnimationFrame(init),{once:true});
}
function startCamera(){
 if(started3D)return;
 started3D=true;
 setTimeout(()=>{if(!ready)noGPU=true},3200);
 if(!surface.transferControlToOffscreen||!window.Worker){fallback();return}
 try{
   const source=new Blob([buildCamera.toString(),'\n(',cameraWorker.toString(),')();'],{type:'text/javascript'});
   workerURL=URL.createObjectURL(source);
   thread=new Worker(workerURL);
   thread.onmessage=e=>drawn(e.data);
   thread.onerror=e=>{e.preventDefault();fallback(e.message)};
   const faces=Array.from(document.styleSheets[0].cssRules)
     .filter(rule=>rule.type===CSSRule.FONT_FACE_RULE && /^(Afacad|Manrope|OneTwoDisplay)$/.test(rule.style.fontFamily))
     .map(rule=>({name:rule.style.fontFamily,weight:rule.style.fontWeight,source:rule.style.getPropertyValue('src')}));
   const canvas=surface.transferControlToOffscreen();
   pending=frameState();
   thread.postMessage({canvas,faces,frame:pending},[canvas]);
 }catch(error){fallback(error.message)}
}
// Scrub the same staggered rise backwards inside the original text masks.
let heroMotions,heroTime,heroEnd;
function scrubHero(dt){
 if(!heroMotions){
   const duration=parseFloat(getComputedStyle(al).getPropertyValue('--line-time'));
   heroEnd=0;
   heroMotions=Array.from(al.querySelectorAll('#title .glyph,.hero-caption .ink'),el=>{
     const delay=parseFloat(el.style.getPropertyValue('--lag'))*1.2;
     heroEnd=Math.max(heroEnd,duration+delay);
     const motion=el.animate([{transform:'translateY(108%)'},{transform:'translateY(0%)'}],
       {delay,duration,easing:'cubic-bezier(.21,.56,.26,1)',fill:'both'});
     motion.pause();
     return motion;
   });
   heroTime=Math.min(heroEnd,Number(document.documentElement.dataset.heroTime??heroEnd));
   delete document.documentElement.dataset.heroTime;
 }else if(heroTime===(reducedMotion.matches?(ru>=.14?0:heroEnd):heroEnd*(1-Ws(ru/.28))))return;
 const target=heroEnd*(1-Ws(ru/.28));
 if(reducedMotion.matches)heroTime=ru>=.14?0:heroEnd;
 else if(Math.abs(target-heroTime)<.5)heroTime=target;
 else heroTime=ol(heroTime,target,1-Math.exp(-dt*5.5));
 for(const motion of heroMotions)motion.currentTime=heroTime;
}
let cinema=false, resumeFrame=0, lastDisplay='';
function syncCinema(){
  cancelAnimationFrame(resumeFrame);
  cinema=true;frameQueued=false;
  if(document.fullscreenElement||video.webkitDisplayingFullscreen)return;
  resumeFrame=requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(document.fullscreenElement||video.webkitDisplayingFullscreen)return;
    measureMonitorArea();El();previous=performance.now();cinema=false;
  }));
}
document.addEventListener('fullscreenchange',syncCinema);
video.addEventListener('webkitbeginfullscreen',()=>{cinema=true;frameQueued=false});
video.addEventListener('webkitendfullscreen',syncCinema);
function animateScene(now){
 const dt=previous?Math.min((now-previous)/1000,.1):0;
 previous=now;
 requestAnimationFrame(animateScene);
 if(document.hidden||cinema||document.fullscreenElement)return;
 scrubHero(dt);
 // Do not advance the dolly ahead of a frame that has not been presented.
 if(!ready && !noGPU)return;
 if(ready)elapsed+=dt;
 fo+=(ru-fo)*(1-Math.exp(-dt*4.5));
 po+=(ou-po)*(1-Math.exp(-dt*6));
 const ease=1-Math.exp(-dt*3);
 if(ready){ls.x+=(go.x-ls.x)*ease;ls.y+=(go.y-ls.y)*ease}
 const zoomed=zh(Ws(fo/.9))>.97&&po<.14&&!stage.classList.contains('parked');
 if(zoomed!==ll){
   ll=zoomed;
   stage.classList.toggle('zoomed',ll);
   if(ll)resetTimeline();else clearCase();
 }
 if(ll)updateTimeline(now);
 if(stage.classList.contains('parked'))return;
 advanceTurn();
 if(queuedClip&&fraction===targetFormat&&ll)startClip();
 if(noGPU){
   player.classList.add('simple');player.classList.toggle('on',ll&&mediaReady&&fraction===targetFormat);
 }
 if(ready){
   player.classList.remove('simple');
   // The video keeps its native playback clock while the stationary camera reuses its last frame.
   if(ll&&mediaReady&&fraction===targetFormat&&fo>.998&&po<.001&&player.classList.contains('on')&&!pending){
     const key=[innerWidth,innerHeight,devicePixelRatio,topLimit,bottomLimit,ti,fraction].join('/');
     if(lastDisplay===key)return;
     lastDisplay=key;
   }else if(!ll||!mediaReady||fraction!==targetFormat||fo<=.998||po>=.001)lastDisplay='';
   // The idle rig only drifts slowly. Give scrolling and film playback priority.
   if(compact && Math.abs(ru-fo)<.0005 && Math.abs(ou-po)<.0005 &&
      fraction===targetFormat && !queuedClip && !mediaReady && ei!=='loading'){
     if(now-phoneIdleFrame<40)return;
     phoneIdleFrame=now;
   }
   if(pending)frameQueued=true;
   else dispatchFrame(frameState());
 }
}
function interactive(){
 if(entered)return;
 entered=true;
 activate();
 startCamera();
 requestAnimationFrame(animateScene);
}
document.addEventListener('intro-end',interactive,{once:true});
if(document.getElementById('loader').classList.contains('done'))interactive();
const stillReady=still.decode?still.decode().catch(()=>{}):Promise.resolve();
Promise.all([stillReady,document.fonts.ready]).then(()=>{
 document.dispatchEvent(new Event('first-frame'));
 // Compile and upload in a worker while the intro still covers the stage.
 if(compact && surface.transferControlToOffscreen && window.Worker && !started3D)startCamera();
});

})();
