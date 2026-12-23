(()=>{var IQ="188";var CQ=0,i1=1,PQ=2;var n8=1,_Q=2,C8=3,P8=0,y6=1,X7=2,o7=0,s8=1,o1=2,a1=3,r1=4,TQ=5;var _8=100,SQ=101,jQ=102,fQ=103,yQ=104,vQ=200,hQ=201,bQ=202,xQ=203,gQ=204,pQ=205,lQ=206,mQ=207,dQ=208,uQ=209,cQ=210,nQ=211,sQ=212,iQ=213,oQ=214,aQ=0,rQ=1,tQ=2,t1=3,eQ=4,J$=5,Q$=6,$$=7,H$=0,W$=1,K$=2,G7=0,e1=1,J5=2,Q5=3,$5=4,H5=5,W5=6,K5=7;var a7=301,b7=302,i8=303,o8=304,Z$=1000,x9=1001,E$=1002,g6=1003,g9=1004;var Z5=1005;var d6=1006,U$=1007;var T8=1008;var H7=1009,Y$=1010,X$=1011,a8=1012,E5=1013,x7=1014,N7=1015,q7=1016,U5=1017,Y5=1018,r7=1020,G$=35902,N$=35899,q$=1021,R$=1022,I7=1023,t7=1026,C7=1027,F$=1028,X5=1029,e7=1030,G5=1031;var N5=1033,p9=33776,l9=33777,m9=33778,d9=33779,q5=35840,R5=35841,F5=35842,D5=35843,O5=36196,M5=37492,k5=37496,L5=37488,z5=37489,u9=37490,V5=37491,w5=37808,B5=37809,A5=37810,I5=37811,C5=37812,P5=37813,_5=37814,T5=37815,S5=37816,j5=37817,f5=37818,y5=37819,v5=37820,h5=37821,b5=36492,x5=36494,g5=36495,p5=36283,l5=36284,c9=36285,m5=36286;var d5=0,D$=1,J8="",n9="srgb",u5="srgb-linear",c5="linear",e0="srgb";var O$=512,M$=513,k$=514,n5=515,L$=516,z$=517,s5=518,i5=519;var o5="300 es",a5=2000;function sH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var iH={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")iH.Float16Array=Float16Array;function oH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function c8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function V$(){let J=c8("canvas");return J.style.display="block",J}var eJ={},A8=null;function r5(...J){let Q="THREE."+J.shift();if(A8)A8("log",Q,...J);else console.log(Q,...J)}function w$(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function _0(...J){J=w$(J);let Q="THREE."+J.shift();if(A8)A8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function P0(...J){J=w$(J);let Q="THREE."+J.shift();if(A8)A8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function Y7(...J){let Q=J.join(" ");if(Q in eJ)return;eJ[Q]=!0,_0(...J)}function B$(J,Q,$){return new Promise(function(H,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:H()}}setTimeout(K,$)})}var A$={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class P7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let H=$[J];if(H!==void 0){let W=H.indexOf(Q);if(W!==-1)H.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let H=$.slice(0);for(let W=0,K=H.length;W<K;W++)H[W].call(this,J);J.target=null}}}var I6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],JQ=1234567,d8=Math.PI/180,I8=180/Math.PI;function S8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,H=Math.random()*4294967295|0;return(I6[J&255]+I6[J>>8&255]+I6[J>>16&255]+I6[J>>24&255]+"-"+I6[Q&255]+I6[Q>>8&255]+"-"+I6[Q>>16&15|64]+I6[Q>>24&255]+"-"+I6[$&63|128]+I6[$>>8&255]+"-"+I6[$>>16&255]+I6[$>>24&255]+I6[H&255]+I6[H>>8&255]+I6[H>>16&255]+I6[H>>24&255]).toLowerCase()}function m0(J,Q,$){return Math.max(Q,Math.min($,J))}function t5(J,Q){return(J%Q+Q)%Q}function aH(J,Q,$,H,W){return H+(J-Q)*(W-H)/($-Q)}function rH(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function u8(J,Q,$){return(1-$)*J+$*Q}function tH(J,Q,$,H){return u8(J,Q,1-Math.exp(-$*H))}function eH(J,Q=1){return Q-Math.abs(t5(J,Q*2)-Q)}function JW(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function QW(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function $W(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function HW(J,Q){return J+Math.random()*(Q-J)}function WW(J){return J*(0.5-Math.random())}function KW(J){if(J!==void 0)JQ=J;let Q=JQ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function ZW(J){return J*d8}function EW(J){return J*I8}function UW(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function YW(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function r8(J){return Math.pow(2,Math.floor(Math.log2(J)))}function XW(J,Q,$,H,W){let{cos:K,sin:Z}=Math,E=K($/2),U=Z($/2),Y=K((Q+H)/2),X=Z((Q+H)/2),N=K((Q-H)/2),q=Z((Q-H)/2),D=K((H-Q)/2),k=Z((H-Q)/2);switch(W){case"XYX":J.set(E*X,U*N,U*q,E*Y);break;case"YZY":J.set(U*q,E*X,U*N,E*Y);break;case"ZXZ":J.set(U*N,U*q,E*X,E*Y);break;case"XZX":J.set(E*X,U*k,U*D,E*Y);break;case"YXY":J.set(U*D,E*X,U*k,E*Y);break;case"ZYZ":J.set(U*k,U*D,E*X,E*Y);break;default:_0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function e5(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function I$(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=e5(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function C$(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=e5(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var t8={DEG2RAD:d8,RAD2DEG:I8,generateUUID:S8,clamp:m0,euclideanModulo:t5,mapLinear:aH,inverseLerp:rH,lerp:u8,damp:tH,pingpong:eH,smoothstep:JW,smootherstep:QW,randInt:$W,randFloat:HW,randFloatSpread:WW,seededRandom:KW,degToRad:ZW,radToDeg:EW,isPowerOfTwo:UW,ceilPowerOfTwo:YW,floorPowerOfTwo:r8,setQuaternionFromProperEuler:XW,normalize:C$,denormalize:I$};class l0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,H=J.elements;return this.x=H[0]*Q+H[3]*$+H[6],this.y=H[1]*Q+H[4]*$+H[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=m0(this.x,J.x,Q.x),this.y=m0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=m0(this.x,J,Q),this.y=m0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(m0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(m0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),H=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*$-K*H+J.x,this.y=W*H+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _7{constructor(J=0,Q=0,$=0,H=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=H}static slerpFlat(J,Q,$,H,W,K,Z){let E=$[H+0],U=$[H+1],Y=$[H+2],X=$[H+3],N=W[K+0],q=W[K+1],D=W[K+2],k=W[K+3];if(X!==k||E!==N||U!==q||Y!==D){let w=E*N+U*q+Y*D+X*k;if(w<0)N=-N,q=-q,D=-D,k=-k,w=-w;let R=1-Z;if(w<0.9995){let F=Math.acos(w),A=Math.sin(F);R=Math.sin(R*F)/A,Z=Math.sin(Z*F)/A,E=E*R+N*Z,U=U*R+q*Z,Y=Y*R+D*Z,X=X*R+k*Z}else{E=E*R+N*Z,U=U*R+q*Z,Y=Y*R+D*Z,X=X*R+k*Z;let F=1/Math.sqrt(E*E+U*U+Y*Y+X*X);E*=F,U*=F,Y*=F,X*=F}}J[Q]=E,J[Q+1]=U,J[Q+2]=Y,J[Q+3]=X}static multiplyQuaternionsFlat(J,Q,$,H,W,K){let Z=$[H],E=$[H+1],U=$[H+2],Y=$[H+3],X=W[K],N=W[K+1],q=W[K+2],D=W[K+3];return J[Q]=Z*D+Y*X+E*q-U*N,J[Q+1]=E*D+Y*N+U*X-Z*q,J[Q+2]=U*D+Y*q+Z*N-E*X,J[Q+3]=Y*D-Z*X-E*N-U*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,H){return this._x=J,this._y=Q,this._z=$,this._w=H,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:H,_z:W,_order:K}=J,Z=Math.cos,E=Math.sin,U=Z($/2),Y=Z(H/2),X=Z(W/2),N=E($/2),q=E(H/2),D=E(W/2);switch(K){case"XYZ":this._x=N*Y*X+U*q*D,this._y=U*q*X-N*Y*D,this._z=U*Y*D+N*q*X,this._w=U*Y*X-N*q*D;break;case"YXZ":this._x=N*Y*X+U*q*D,this._y=U*q*X-N*Y*D,this._z=U*Y*D-N*q*X,this._w=U*Y*X+N*q*D;break;case"ZXY":this._x=N*Y*X-U*q*D,this._y=U*q*X+N*Y*D,this._z=U*Y*D+N*q*X,this._w=U*Y*X-N*q*D;break;case"ZYX":this._x=N*Y*X-U*q*D,this._y=U*q*X+N*Y*D,this._z=U*Y*D-N*q*X,this._w=U*Y*X+N*q*D;break;case"YZX":this._x=N*Y*X+U*q*D,this._y=U*q*X+N*Y*D,this._z=U*Y*D-N*q*X,this._w=U*Y*X-N*q*D;break;case"XZY":this._x=N*Y*X-U*q*D,this._y=U*q*X-N*Y*D,this._z=U*Y*D+N*q*X,this._w=U*Y*X+N*q*D;break;default:_0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,H=Math.sin($);return this._x=J.x*H,this._y=J.y*H,this._z=J.z*H,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],H=Q[4],W=Q[8],K=Q[1],Z=Q[5],E=Q[9],U=Q[2],Y=Q[6],X=Q[10],N=$+Z+X;if(N>0){let q=0.5/Math.sqrt(N+1);this._w=0.25/q,this._x=(Y-E)*q,this._y=(W-U)*q,this._z=(K-H)*q}else if($>Z&&$>X){let q=2*Math.sqrt(1+$-Z-X);this._w=(Y-E)/q,this._x=0.25*q,this._y=(H+K)/q,this._z=(W+U)/q}else if(Z>X){let q=2*Math.sqrt(1+Z-$-X);this._w=(W-U)/q,this._x=(H+K)/q,this._y=0.25*q,this._z=(E+Y)/q}else{let q=2*Math.sqrt(1+X-$-Z);this._w=(K-H)/q,this._x=(W+U)/q,this._y=(E+Y)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(m0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let H=Math.min(1,Q/$);return this.slerp(J,H),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:H,_z:W,_w:K}=J,Z=Q._x,E=Q._y,U=Q._z,Y=Q._w;return this._x=$*Y+K*Z+H*U-W*E,this._y=H*Y+K*E+W*Z-$*U,this._z=W*Y+K*U+$*E-H*Z,this._w=K*Y-$*Z-H*E-W*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:H,_z:W,_w:K}=J,Z=this.dot(J);if(Z<0)$=-$,H=-H,W=-W,K=-K,Z=-Z;let E=1-Q;if(Z<0.9995){let U=Math.acos(Z),Y=Math.sin(U);E=Math.sin(E*U)/Y,Q=Math.sin(Q*U)/Y,this._x=this._x*E+$*Q,this._y=this._y*E+H*Q,this._z=this._z*E+W*Q,this._w=this._w*E+K*Q,this._onChangeCallback()}else this._x=this._x*E+$*Q,this._y=this._y*E+H*Q,this._z=this._z*E+W*Q,this._w=this._w*E+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),H=Math.sqrt(1-$),W=Math.sqrt($);return this.set(H*Math.sin(J),H*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class l{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(QQ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(QQ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,H=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*H,this.y=W[1]*Q+W[4]*$+W[7]*H,this.z=W[2]*Q+W[5]*$+W[8]*H,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,H=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*$+W[11]*H+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*H+W[12])*K,this.y=(W[1]*Q+W[5]*$+W[9]*H+W[13])*K,this.z=(W[2]*Q+W[6]*$+W[10]*H+W[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,H=this.z,W=J.x,K=J.y,Z=J.z,E=J.w,U=2*(K*H-Z*$),Y=2*(Z*Q-W*H),X=2*(W*$-K*Q);return this.x=Q+E*U+K*X-Z*Y,this.y=$+E*Y+Z*U-W*X,this.z=H+E*X+W*Y-K*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,H=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*H,this.y=W[1]*Q+W[5]*$+W[9]*H,this.z=W[2]*Q+W[6]*$+W[10]*H,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=m0(this.x,J.x,Q.x),this.y=m0(this.y,J.y,Q.y),this.z=m0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=m0(this.x,J,Q),this.y=m0(this.y,J,Q),this.z=m0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(m0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:H,z:W}=J,K=Q.x,Z=Q.y,E=Q.z;return this.x=H*E-W*Z,this.y=W*K-$*E,this.z=$*Z-H*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return I1.copy(this).projectOnVector(J),this.sub(I1)}reflect(J){return this.sub(I1.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(m0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,H=this.z-J.z;return Q*Q+$*$+H*H}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let H=Math.sin(Q)*J;return this.x=H*Math.sin($),this.y=Math.cos(Q)*J,this.z=H*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),H=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=H,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var I1=new l,QQ=new _7;class f0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,H,W,K,Z,E,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,H,W,K,Z,E,U)}set(J,Q,$,H,W,K,Z,E,U){let Y=this.elements;return Y[0]=J,Y[1]=H,Y[2]=Z,Y[3]=Q,Y[4]=W,Y[5]=E,Y[6]=$,Y[7]=K,Y[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,H=Q.elements,W=this.elements,K=$[0],Z=$[3],E=$[6],U=$[1],Y=$[4],X=$[7],N=$[2],q=$[5],D=$[8],k=H[0],w=H[3],R=H[6],F=H[1],A=H[4],I=H[7],V=H[2],C=H[5],B=H[8];return W[0]=K*k+Z*F+E*V,W[3]=K*w+Z*A+E*C,W[6]=K*R+Z*I+E*B,W[1]=U*k+Y*F+X*V,W[4]=U*w+Y*A+X*C,W[7]=U*R+Y*I+X*B,W[2]=N*k+q*F+D*V,W[5]=N*w+q*A+D*C,W[8]=N*R+q*I+D*B,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],H=J[2],W=J[3],K=J[4],Z=J[5],E=J[6],U=J[7],Y=J[8];return Q*K*Y-Q*Z*U-$*W*Y+$*Z*E+H*W*U-H*K*E}invert(){let J=this.elements,Q=J[0],$=J[1],H=J[2],W=J[3],K=J[4],Z=J[5],E=J[6],U=J[7],Y=J[8],X=Y*K-Z*U,N=Z*E-Y*W,q=U*W-K*E,D=Q*X+$*N+H*q;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let k=1/D;return J[0]=X*k,J[1]=(H*U-Y*$)*k,J[2]=(Z*$-H*K)*k,J[3]=N*k,J[4]=(Y*Q-H*E)*k,J[5]=(H*W-Z*Q)*k,J[6]=q*k,J[7]=($*E-U*Q)*k,J[8]=(K*Q-$*W)*k,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,H,W,K,Z){let E=Math.cos(W),U=Math.sin(W);return this.set($*E,$*U,-$*(E*K+U*Z)+K+J,-H*U,H*E,-H*(-U*K+E*Z)+Z+Q,0,0,1),this}scale(J,Q){return Y7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(C1.makeScale(J,Q)),this}rotate(J){return Y7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(C1.makeRotation(-J)),this}translate(J,Q){return Y7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(C1.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let H=0;H<9;H++)if(Q[H]!==$[H])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var C1=new f0,$Q=new f0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),HQ=new f0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function GW(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,Z){if(this.enabled===!1||K===Z||!K||!Z)return W;if(this.spaces[K].transfer==="srgb")W.r=w7(W.r),W.g=w7(W.g),W.b=w7(W.b);if(this.spaces[K].primaries!==this.spaces[Z].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[Z].fromXYZ);if(this.spaces[Z].transfer==="srgb")W.r=B8(W.r),W.g=B8(W.g),W.b=B8(W.b);return W},workingToColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},colorSpaceToWorking:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,Z){return W.copy(this.spaces[Z].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],H=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:H,transfer:"linear",toXYZ:$Q,fromXYZ:HQ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:H,transfer:"srgb",toXYZ:$Q,fromXYZ:HQ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var u0=GW();function w7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function B8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var G8;class JJ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(G8===void 0)G8=c8("canvas");G8.width=J.width,G8.height=J.height;let H=G8.getContext("2d");if(J instanceof ImageData)H.putImageData(J,0,0);else H.drawImage(J,0,0,J.width,J.height);$=G8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=c8("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let H=$.getImageData(0,0,J.width,J.height),W=H.data;for(let K=0;K<W.length;K++)W[K]=w7(W[K]/255)*255;return $.putImageData(H,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(w7(Q[$]/255)*255);else Q[$]=w7(Q[$]);return{data:Q,width:J.width,height:J.height}}else return _0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var NW=0;class e8{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NW++}),this.uuid=S8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},H=this.data;if(H!==null){let W;if(Array.isArray(H)){W=[];for(let K=0,Z=H.length;K<Z;K++)if(H[K].isDataTexture)W.push(P1(H[K].image));else W.push(P1(H[K]))}else W=P1(H);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function P1(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return JJ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return _0("Texture: Unable to serialize Texture."),{}}var qW=0,_1=new l;class V6 extends P7{constructor(J=V6.DEFAULT_IMAGE,Q=V6.DEFAULT_MAPPING,$=1001,H=1001,W=1006,K=1008,Z=1023,E=1009,U=V6.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:qW++}),this.uuid=S8(),this.name="",this.source=new e8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=H,this.magFilter=W,this.minFilter=K,this.anisotropy=U,this.format=Z,this.internalFormat=null,this.type=E,this.offset=new l0(0,0),this.repeat=new l0(1,1),this.center=new l0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new f0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_1).x}get height(){return this.source.getSize(_1).y}get depth(){return this.source.getSize(_1).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){_0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let H=this[Q];if(H===void 0){_0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(H&&$&&(H.isVector2&&$.isVector2))H.copy($);else if(H&&$&&(H.isVector3&&$.isVector3))H.copy($);else if(H&&$&&(H.isMatrix3&&$.isMatrix3))H.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}V6.DEFAULT_IMAGE=null;V6.DEFAULT_MAPPING=300;V6.DEFAULT_ANISOTROPY=1;class K6{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,H=1){this.x=J,this.y=Q,this.z=$,this.w=H}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,H){return this.x=J,this.y=Q,this.z=$,this.w=H,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,H=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*H+K[12]*W,this.y=K[1]*Q+K[5]*$+K[9]*H+K[13]*W,this.z=K[2]*Q+K[6]*$+K[10]*H+K[14]*W,this.w=K[3]*Q+K[7]*$+K[11]*H+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=m0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,H,W,K=0.01,Z=0.1,E=J.elements,U=E[0],Y=E[4],X=E[8],N=E[1],q=E[5],D=E[9],k=E[2],w=E[6],R=E[10];if(Math.abs(Y-N)<0.01&&Math.abs(X-k)<0.01&&Math.abs(D-w)<0.01){if(Math.abs(Y+N)<0.1&&Math.abs(X+k)<0.1&&Math.abs(D+w)<0.1&&Math.abs(U+q+R-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let A=(U+1)/2,I=(q+1)/2,V=(R+1)/2,C=(Y+N)/4,B=(X+k)/4,G=(D+w)/4;if(A>I&&A>V)if(A<0.01)$=0,H=0.707106781,W=0.707106781;else $=Math.sqrt(A),H=C/$,W=B/$;else if(I>V)if(I<0.01)$=0.707106781,H=0,W=0.707106781;else H=Math.sqrt(I),$=C/H,W=G/H;else if(V<0.01)$=0.707106781,H=0.707106781,W=0;else W=Math.sqrt(V),$=B/W,H=G/W;return this.set($,H,W,Q),this}let F=Math.sqrt((w-D)*(w-D)+(X-k)*(X-k)+(N-Y)*(N-Y));if(Math.abs(F)<0.001)F=1;return this.x=(w-D)/F,this.y=(X-k)/F,this.z=(N-Y)/F,this.w=Math.acos((U+q+R-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=m0(this.x,J.x,Q.x),this.y=m0(this.y,J.y,Q.y),this.z=m0(this.z,J.z,Q.z),this.w=m0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=m0(this.x,J,Q),this.y=m0(this.y,J,Q),this.z=m0(this.z,J,Q),this.w=m0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(m0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QJ extends P7{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new K6(0,0,J,Q),this.scissorTest=!1,this.viewport=new K6(0,0,J,Q),this.textures=[];let H=$.count;for(let W=0;W<H;W++)this.textures[W]=new V6({width:J,height:Q,depth:$.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,K=this.textures.length;W<K;W++){let Z=this.textures[W],E=Z.images?Z.images[0]:Z.image;if(E.width=J,E.height=Q,E.depth=$,Z.isData3DTexture!==!0)Z.isArrayTexture=E.depth>1}let H=this._depthTexture;if(this.textures.length===0&&H!==null&&H.renderTarget===this)H.image.width=J,H.image.height=Q,H.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let H=Object.assign({},J.textures[Q].image);this.textures[Q].source=new e8(H)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class u6 extends QJ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class s9 extends V6{constructor(J=null,Q=1,$=1,H=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:H},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class $J extends V6{constructor(J=null,Q=1,$=1,H=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:H},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class Z6{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,H,W,K,Z,E,U,Y,X,N,q,D,k,w){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,H,W,K,Z,E,U,Y,X,N,q,D,k,w)}set(J,Q,$,H,W,K,Z,E,U,Y,X,N,q,D,k,w){let R=this.elements;return R[0]=J,R[4]=Q,R[8]=$,R[12]=H,R[1]=W,R[5]=K,R[9]=Z,R[13]=E,R[2]=U,R[6]=Y,R[10]=X,R[14]=N,R[3]=q,R[7]=D,R[11]=k,R[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Z6().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,H=1/N8.setFromMatrixColumn(J,0).length(),W=1/N8.setFromMatrixColumn(J,1).length(),K=1/N8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*H,Q[1]=$[1]*H,Q[2]=$[2]*H,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,H=J.y,W=J.z,K=Math.cos($),Z=Math.sin($),E=Math.cos(H),U=Math.sin(H),Y=Math.cos(W),X=Math.sin(W);if(J.order==="XYZ"){let N=K*Y,q=K*X,D=Z*Y,k=Z*X;Q[0]=E*Y,Q[4]=-E*X,Q[8]=U,Q[1]=q+D*U,Q[5]=N-k*U,Q[9]=-Z*E,Q[2]=k-N*U,Q[6]=D+q*U,Q[10]=K*E}else if(J.order==="YXZ"){let N=E*Y,q=E*X,D=U*Y,k=U*X;Q[0]=N+k*Z,Q[4]=D*Z-q,Q[8]=K*U,Q[1]=K*X,Q[5]=K*Y,Q[9]=-Z,Q[2]=q*Z-D,Q[6]=k+N*Z,Q[10]=K*E}else if(J.order==="ZXY"){let N=E*Y,q=E*X,D=U*Y,k=U*X;Q[0]=N-k*Z,Q[4]=-K*X,Q[8]=D+q*Z,Q[1]=q+D*Z,Q[5]=K*Y,Q[9]=k-N*Z,Q[2]=-K*U,Q[6]=Z,Q[10]=K*E}else if(J.order==="ZYX"){let N=K*Y,q=K*X,D=Z*Y,k=Z*X;Q[0]=E*Y,Q[4]=D*U-q,Q[8]=N*U+k,Q[1]=E*X,Q[5]=k*U+N,Q[9]=q*U-D,Q[2]=-U,Q[6]=Z*E,Q[10]=K*E}else if(J.order==="YZX"){let N=K*E,q=K*U,D=Z*E,k=Z*U;Q[0]=E*Y,Q[4]=k-N*X,Q[8]=D*X+q,Q[1]=X,Q[5]=K*Y,Q[9]=-Z*Y,Q[2]=-U*Y,Q[6]=q*X+D,Q[10]=N-k*X}else if(J.order==="XZY"){let N=K*E,q=K*U,D=Z*E,k=Z*U;Q[0]=E*Y,Q[4]=-X,Q[8]=U*Y,Q[1]=N*X+k,Q[5]=K*Y,Q[9]=q*X-D,Q[2]=D*X-q,Q[6]=Z*Y,Q[10]=k*X+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(RW,J,FW)}lookAt(J,Q,$){let H=this.elements;if(b6.subVectors(J,Q),b6.lengthSq()===0)b6.z=1;if(b6.normalize(),f7.crossVectors($,b6),f7.lengthSq()===0){if(Math.abs($.z)===1)b6.x+=0.0001;else b6.z+=0.0001;b6.normalize(),f7.crossVectors($,b6)}return f7.normalize(),q9.crossVectors(b6,f7),H[0]=f7.x,H[4]=q9.x,H[8]=b6.x,H[1]=f7.y,H[5]=q9.y,H[9]=b6.y,H[2]=f7.z,H[6]=q9.z,H[10]=b6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,H=Q.elements,W=this.elements,K=$[0],Z=$[4],E=$[8],U=$[12],Y=$[1],X=$[5],N=$[9],q=$[13],D=$[2],k=$[6],w=$[10],R=$[14],F=$[3],A=$[7],I=$[11],V=$[15],C=H[0],B=H[4],G=H[8],L=H[12],_=H[1],y=H[5],S=H[9],p=H[13],f=H[2],v=H[6],n=H[10],t=H[14],x=H[3],J0=H[7],c=H[11],r=H[15];return W[0]=K*C+Z*_+E*f+U*x,W[4]=K*B+Z*y+E*v+U*J0,W[8]=K*G+Z*S+E*n+U*c,W[12]=K*L+Z*p+E*t+U*r,W[1]=Y*C+X*_+N*f+q*x,W[5]=Y*B+X*y+N*v+q*J0,W[9]=Y*G+X*S+N*n+q*c,W[13]=Y*L+X*p+N*t+q*r,W[2]=D*C+k*_+w*f+R*x,W[6]=D*B+k*y+w*v+R*J0,W[10]=D*G+k*S+w*n+R*c,W[14]=D*L+k*p+w*t+R*r,W[3]=F*C+A*_+I*f+V*x,W[7]=F*B+A*y+I*v+V*J0,W[11]=F*G+A*S+I*n+V*c,W[15]=F*L+A*p+I*t+V*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],H=J[8],W=J[12],K=J[1],Z=J[5],E=J[9],U=J[13],Y=J[2],X=J[6],N=J[10],q=J[14],D=J[3],k=J[7],w=J[11],R=J[15],F=E*q-U*N,A=Z*q-U*X,I=Z*N-E*X,V=K*q-U*Y,C=K*N-E*Y,B=K*X-Z*Y;return Q*(k*F-w*A+R*I)-$*(D*F-w*V+R*C)+H*(D*A-k*V+R*B)-W*(D*I-k*C+w*B)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],H=J[8],W=J[1],K=J[5],Z=J[9],E=J[2],U=J[6],Y=J[10];return Q*(K*Y-Z*U)-$*(W*Y-Z*E)+H*(W*U-K*E)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let H=this.elements;if(J.isVector3)H[12]=J.x,H[13]=J.y,H[14]=J.z;else H[12]=J,H[13]=Q,H[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],H=J[2],W=J[3],K=J[4],Z=J[5],E=J[6],U=J[7],Y=J[8],X=J[9],N=J[10],q=J[11],D=J[12],k=J[13],w=J[14],R=J[15],F=Q*Z-$*K,A=Q*E-H*K,I=Q*U-W*K,V=$*E-H*Z,C=$*U-W*Z,B=H*U-W*E,G=Y*k-X*D,L=Y*w-N*D,_=Y*R-q*D,y=X*w-N*k,S=X*R-q*k,p=N*R-q*w,f=F*p-A*S+I*y+V*_-C*L+B*G;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/f;return J[0]=(Z*p-E*S+U*y)*v,J[1]=(H*S-$*p-W*y)*v,J[2]=(k*B-w*C+R*V)*v,J[3]=(N*C-X*B-q*V)*v,J[4]=(E*_-K*p-U*L)*v,J[5]=(Q*p-H*_+W*L)*v,J[6]=(w*I-D*B-R*A)*v,J[7]=(Y*B-N*I+q*A)*v,J[8]=(K*S-Z*_+U*G)*v,J[9]=($*_-Q*S-W*G)*v,J[10]=(D*C-k*I+R*F)*v,J[11]=(X*I-Y*C-q*F)*v,J[12]=(Z*L-K*y-E*G)*v,J[13]=(Q*y-$*L+H*G)*v,J[14]=(k*A-D*V-w*F)*v,J[15]=(Y*V-X*A+N*F)*v,this}scale(J){let Q=this.elements,$=J.x,H=J.y,W=J.z;return Q[0]*=$,Q[4]*=H,Q[8]*=W,Q[1]*=$,Q[5]*=H,Q[9]*=W,Q[2]*=$,Q[6]*=H,Q[10]*=W,Q[3]*=$,Q[7]*=H,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],H=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,H))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),H=Math.sin(Q),W=1-$,K=J.x,Z=J.y,E=J.z,U=W*K,Y=W*Z;return this.set(U*K+$,U*Z-H*E,U*E+H*Z,0,U*Z+H*E,Y*Z+$,Y*E-H*K,0,U*E-H*Z,Y*E+H*K,W*E*E+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,H,W,K){return this.set(1,$,W,0,J,1,K,0,Q,H,1,0,0,0,0,1),this}compose(J,Q,$){let H=this.elements,W=Q._x,K=Q._y,Z=Q._z,E=Q._w,U=W+W,Y=K+K,X=Z+Z,N=W*U,q=W*Y,D=W*X,k=K*Y,w=K*X,R=Z*X,F=E*U,A=E*Y,I=E*X,V=$.x,C=$.y,B=$.z;return H[0]=(1-(k+R))*V,H[1]=(q+I)*V,H[2]=(D-A)*V,H[3]=0,H[4]=(q-I)*C,H[5]=(1-(N+R))*C,H[6]=(w+F)*C,H[7]=0,H[8]=(D+A)*B,H[9]=(w-F)*B,H[10]=(1-(N+k))*B,H[11]=0,H[12]=J.x,H[13]=J.y,H[14]=J.z,H[15]=1,this}decompose(J,Q,$){let H=this.elements;J.x=H[12],J.y=H[13],J.z=H[14];let W=this.determinantAffine();if(W===0)return $.set(1,1,1),Q.identity(),this;let K=N8.set(H[0],H[1],H[2]).length(),Z=N8.set(H[4],H[5],H[6]).length(),E=N8.set(H[8],H[9],H[10]).length();if(W<0)K=-K;t6.copy(this);let U=1/K,Y=1/Z,X=1/E;return t6.elements[0]*=U,t6.elements[1]*=U,t6.elements[2]*=U,t6.elements[4]*=Y,t6.elements[5]*=Y,t6.elements[6]*=Y,t6.elements[8]*=X,t6.elements[9]*=X,t6.elements[10]*=X,Q.setFromRotationMatrix(t6),$.x=K,$.y=Z,$.z=E,this}makePerspective(J,Q,$,H,W,K,Z=2000,E=!1){let U=this.elements,Y=2*W/(Q-J),X=2*W/($-H),N=(Q+J)/(Q-J),q=($+H)/($-H),D,k;if(E)D=W/(K-W),k=K*W/(K-W);else if(Z===2000)D=-(K+W)/(K-W),k=-2*K*W/(K-W);else if(Z===2001)D=-K/(K-W),k=-K*W/(K-W);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Z);return U[0]=Y,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=X,U[9]=q,U[13]=0,U[2]=0,U[6]=0,U[10]=D,U[14]=k,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,H,W,K,Z=2000,E=!1){let U=this.elements,Y=2/(Q-J),X=2/($-H),N=-(Q+J)/(Q-J),q=-($+H)/($-H),D,k;if(E)D=1/(K-W),k=K/(K-W);else if(Z===2000)D=-2/(K-W),k=-(K+W)/(K-W);else if(Z===2001)D=-1/(K-W),k=-W/(K-W);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Z);return U[0]=Y,U[4]=0,U[8]=0,U[12]=N,U[1]=0,U[5]=X,U[9]=0,U[13]=q,U[2]=0,U[6]=0,U[10]=D,U[14]=k,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let H=0;H<16;H++)if(Q[H]!==$[H])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var N8=new l,t6=new Z6,RW=new l(0,0,0),FW=new l(1,1,1),f7=new l,q9=new l,b6=new l,WQ=new Z6,KQ=new _7;class A7{constructor(J=0,Q=0,$=0,H=A7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=H}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,H=this._order){return this._x=J,this._y=Q,this._z=$,this._order=H,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let H=J.elements,W=H[0],K=H[4],Z=H[8],E=H[1],U=H[5],Y=H[9],X=H[2],N=H[6],q=H[10];switch(Q){case"XYZ":if(this._y=Math.asin(m0(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(-Y,q),this._z=Math.atan2(-K,W);else this._x=Math.atan2(N,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-m0(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(Z,q),this._z=Math.atan2(E,U);else this._y=Math.atan2(-X,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(m0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-X,q),this._z=Math.atan2(-K,U);else this._y=0,this._z=Math.atan2(E,W);break;case"ZYX":if(this._y=Math.asin(-m0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(N,q),this._z=Math.atan2(E,W);else this._x=0,this._z=Math.atan2(-K,U);break;case"YZX":if(this._z=Math.asin(m0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(-Y,U),this._y=Math.atan2(-X,W);else this._x=0,this._y=Math.atan2(Z,q);break;case"XZY":if(this._z=Math.asin(-m0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,U),this._y=Math.atan2(Z,W);else this._x=Math.atan2(-Y,q),this._y=0;break;default:_0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return WQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(WQ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return KQ.setFromEuler(this),this.setFromQuaternion(KQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}A7.DEFAULT_ORDER="XYZ";class i9{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var DW=0,ZQ=new l,q8=new _7,O7=new Z6,R9=new l,g8=new l,OW=new l,MW=new _7,EQ=new l(1,0,0),UQ=new l(0,1,0),YQ=new l(0,0,1),XQ={type:"added"},kW={type:"removed"},R8={type:"childadded",child:null},T1={type:"childremoved",child:null},S1=!0,j1=!0;class f6 extends P7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:DW++}),this.uuid=S8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=f6.DEFAULT_UP.clone();let J=new l,Q=new A7,$=new _7,H=new l(1,1,1);function W(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:H},modelViewMatrix:{value:new Z6},normalMatrix:{value:new f0}}),this.matrix=new Z6,this.matrixWorld=new Z6,this.matrixAutoUpdate=S1,this.matrixWorldAutoUpdate=j1,this.matrixWorldNeedsUpdate=!1,this.layers=new i9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return q8.setFromAxisAngle(J,Q),this.quaternion.multiply(q8),this}rotateOnWorldAxis(J,Q){return q8.setFromAxisAngle(J,Q),this.quaternion.premultiply(q8),this}rotateX(J){return this.rotateOnAxis(EQ,J)}rotateY(J){return this.rotateOnAxis(UQ,J)}rotateZ(J){return this.rotateOnAxis(YQ,J)}translateOnAxis(J,Q){return ZQ.copy(J).applyQuaternion(this.quaternion),this.position.add(ZQ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(EQ,J)}translateY(J){return this.translateOnAxis(UQ,J)}translateZ(J){return this.translateOnAxis(YQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(O7.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)R9.copy(J);else R9.set(J,Q,$);let H=this.parent;if(this.updateWorldMatrix(!0,!1),g8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)O7.lookAt(g8,R9,this.up);else O7.lookAt(R9,g8,this.up);if(this.quaternion.setFromRotationMatrix(O7),H)O7.extractRotation(H.matrixWorld),q8.setFromRotationMatrix(O7),this.quaternion.premultiply(q8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return P0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XQ),R8.child=J,this.dispatchEvent(R8),R8.child=null;else P0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(kW),T1.child=J,this.dispatchEvent(T1),T1.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),O7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),O7.multiply(J.parent.matrixWorld);return J.applyMatrix4(O7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XQ),R8.child=J,this.dispatchEvent(R8),R8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,H=this.children.length;$<H;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let H=this.children;for(let W=0,K=H.length;W<K;W++)H[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g8,J,OW),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g8,MW,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,H=Q.length;$<H;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,H=Q.length;$<H;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:H}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*$-W[8]*H,W[13]+=$-W[1]*Q-W[5]*$-W[9]*H,W[14]+=H-W[2]*Q-W[6]*$-W[10]*H}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,H=Q.length;$<H;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let H=this.parent;if(J===!0&&H!==null){if(H.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let W=this.children;for(let K=0,Z=W.length;K<Z;K++)W[K].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let H={};if(H.uuid=this.uuid,H.type=this.type,H.name=this.name,H.castShadow=this.castShadow,H.receiveShadow=this.receiveShadow,H.visible=this.visible,H.frustumCulled=this.frustumCulled,H.renderOrder=this.renderOrder,H.static=this.static,H.matrixAutoUpdate=this.matrixAutoUpdate,H.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)H.userData=this.userData;if(H.layers=this.layers.mask,H.matrix=this.matrix.toArray(),H.up=this.up.toArray(),this.pivot!==null)H.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)H.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)H.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)H.count=this.count;if(this.isInstancedMesh){if(H.type="InstancedMesh",H.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)H.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)H.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(H.type="BatchedMesh",H.perObjectFrustumCulled=this.perObjectFrustumCulled,H.sortObjects=this.sortObjects,H.drawRanges=this._drawRanges,H.reservedRanges=this._reservedRanges,H.geometryInfo=this._geometryInfo.map((Z)=>({...Z,boundingBox:Z.boundingBox?Z.boundingBox.toJSON():void 0,boundingSphere:Z.boundingSphere?Z.boundingSphere.toJSON():void 0})),H.instanceInfo=this._instanceInfo.map((Z)=>({...Z})),H.availableInstanceIds=this._availableInstanceIds.slice(),H.availableGeometryIds=this._availableGeometryIds.slice(),H.nextIndexStart=this._nextIndexStart,H.nextVertexStart=this._nextVertexStart,H.geometryCount=this._geometryCount,H.maxInstanceCount=this._maxInstanceCount,H.maxVertexCount=this._maxVertexCount,H.maxIndexCount=this._maxIndexCount,H.geometryInitialized=this._geometryInitialized,H.matricesTexture=this._matricesTexture.toJSON(J),H.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)H.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)H.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)H.boundingBox=this.boundingBox.toJSON()}function W(Z,E){if(Z[E.uuid]===void 0)Z[E.uuid]=E.toJSON(J);return E.uuid}if(this.isScene){if(this.background){if(this.background.isColor)H.background=this.background.toJSON();else if(this.background.isTexture)H.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)H.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){H.geometry=W(J.geometries,this.geometry);let Z=this.geometry.parameters;if(Z!==void 0&&Z.shapes!==void 0){let E=Z.shapes;if(Array.isArray(E))for(let U=0,Y=E.length;U<Y;U++){let X=E[U];W(J.shapes,X)}else W(J.shapes,E)}}if(this.isSkinnedMesh){if(H.bindMode=this.bindMode,H.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),H.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Z=[];for(let E=0,U=this.material.length;E<U;E++)Z.push(W(J.materials,this.material[E]));H.material=Z}else H.material=W(J.materials,this.material);if(this.children.length>0){H.children=[];for(let Z=0;Z<this.children.length;Z++)H.children.push(this.children[Z].toJSON(J).object)}if(this.animations.length>0){H.animations=[];for(let Z=0;Z<this.animations.length;Z++){let E=this.animations[Z];H.animations.push(W(J.animations,E))}}if(Q){let Z=K(J.geometries),E=K(J.materials),U=K(J.textures),Y=K(J.images),X=K(J.shapes),N=K(J.skeletons),q=K(J.animations),D=K(J.nodes);if(Z.length>0)$.geometries=Z;if(E.length>0)$.materials=E;if(U.length>0)$.textures=U;if(Y.length>0)$.images=Y;if(X.length>0)$.shapes=X;if(N.length>0)$.skeletons=N;if(q.length>0)$.animations=q;if(D.length>0)$.nodes=D}return $.object=H,$;function K(Z){let E=[];for(let U in Z){let Y=Z[U];delete Y.metadata,E.push(Y)}return E}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let H=J.children[$];this.add(H.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Y7('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),S1}static set DEFAULT_MATRIX_AUTO_UPDATE(J){Y7('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),S1=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Y7('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),j1}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){Y7('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),j1=J}}f6.DEFAULT_UP=new l(0,1,0);class $7 extends f6{constructor(){super();this.isGroup=!0,this.type="Group"}}var LW={type:"move"};class J9{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new $7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new $7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new l,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new l;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new $7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new l,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new l,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let H=null,W=null,K=null,Z=this._targetRay,E=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){K=!0;for(let k of J.hand.values()){let w=Q.getJointPose(k,$),R=this._getHandJoint(U,k);if(w!==null)R.matrix.fromArray(w.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.matrixWorldNeedsUpdate=!0,R.jointRadius=w.radius;R.visible=w!==null}let Y=U.joints["index-finger-tip"],X=U.joints["thumb-tip"],N=Y.position.distanceTo(X.position),q=0.02,D=0.005;if(U.inputState.pinching&&N>q+D)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&N<=q-D)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(E!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,$),W!==null){if(E.matrix.fromArray(W.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,W.linearVelocity)E.hasLinearVelocity=!0,E.linearVelocity.copy(W.linearVelocity);else E.hasLinearVelocity=!1;if(W.angularVelocity)E.hasAngularVelocity=!0,E.angularVelocity.copy(W.angularVelocity);else E.hasAngularVelocity=!1;if(E.eventsEnabled)E.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Z!==null){if(H=Q.getPose(J.targetRaySpace,$),H===null&&W!==null)H=W;if(H!==null){if(Z.matrix.fromArray(H.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldNeedsUpdate=!0,H.linearVelocity)Z.hasLinearVelocity=!0,Z.linearVelocity.copy(H.linearVelocity);else Z.hasLinearVelocity=!1;if(H.angularVelocity)Z.hasAngularVelocity=!0,Z.angularVelocity.copy(H.angularVelocity);else Z.hasAngularVelocity=!1;this.dispatchEvent(LW)}}}if(Z!==null)Z.visible=H!==null;if(E!==null)E.visible=W!==null;if(U!==null)U.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new $7;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var P$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},e6={h:0,s:0,l:0},d7={h:0,s:0,l:0};function f1(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class j0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let H=J;if(H&&H.isColor)this.copy(H);else if(typeof H==="number")this.setHex(H);else if(typeof H==="string")this.setStyle(H)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,u0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,H=u0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,u0.colorSpaceToWorking(this,H),this}setHSL(J,Q,$,H=u0.workingColorSpace){if(J=t5(J,1),Q=m0(Q,0,1),$=m0($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-W;this.r=f1(K,W,J+0.3333333333333333),this.g=f1(K,W,J),this.b=f1(K,W,J-0.3333333333333333)}return u0.colorSpaceToWorking(this,H),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)_0("Color: Alpha component of "+J+" will be ignored.")}let H;if(H=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=H[1],Z=H[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Z))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Z))return $(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Z))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:_0("Color: Unknown color model "+J)}}else if(H=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=H[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else _0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=P$[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else _0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=w7(J.r),this.g=w7(J.g),this.b=w7(J.b),this}copyLinearToSRGB(J){return this.r=B8(J.r),this.g=B8(J.g),this.b=B8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return u0.workingToColorSpace(C6.copy(this),J),Math.round(m0(C6.r*255,0,255))*65536+Math.round(m0(C6.g*255,0,255))*256+Math.round(m0(C6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=u0.workingColorSpace){u0.workingToColorSpace(C6.copy(this),Q);let{r:$,g:H,b:W}=C6,K=Math.max($,H,W),Z=Math.min($,H,W),E,U,Y=(Z+K)/2;if(Z===K)E=0,U=0;else{let X=K-Z;switch(U=Y<=0.5?X/(K+Z):X/(2-K-Z),K){case $:E=(H-W)/X+(H<W?6:0);break;case H:E=(W-$)/X+2;break;case W:E=($-H)/X+4;break}E/=6}return J.h=E,J.s=U,J.l=Y,J}getRGB(J,Q=u0.workingColorSpace){return u0.workingToColorSpace(C6.copy(this),Q),J.r=C6.r,J.g=C6.g,J.b=C6.b,J}getStyle(J="srgb"){u0.workingToColorSpace(C6.copy(this),J);let{r:Q,g:$,b:H}=C6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${H.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(H*255)})`}offsetHSL(J,Q,$){return this.getHSL(e6),this.setHSL(e6.h+J,e6.s+Q,e6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(e6),J.getHSL(d7),e6.s===0)e6.h=d7.h;if(d7.s===0)d7.h=e6.h;let $=u8(e6.h,d7.h,Q),H=u8(e6.s,d7.s,Q),W=u8(e6.l,d7.l,Q);return this.setHSL($,H,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,H=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*H,this.g=W[1]*Q+W[4]*$+W[7]*H,this.b=W[2]*Q+W[5]*$+W[8]*H,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var C6=new j0;j0.NAMES=P$;class o9 extends f6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new A7,this.environmentIntensity=1,this.environmentRotation=new A7,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var J7=new l,M7=new l,y1=new l,k7=new l,F8=new l,D8=new l,GQ=new l,v1=new l,h1=new l,b1=new l,x1=new K6,g1=new K6,p1=new K6;class V7{constructor(J=new l,Q=new l,$=new l){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,H){H.subVectors($,Q),J7.subVectors(J,Q),H.cross(J7);let W=H.lengthSq();if(W>0)return H.multiplyScalar(1/Math.sqrt(W));return H.set(0,0,0)}static getBarycoord(J,Q,$,H,W){J7.subVectors(H,Q),M7.subVectors($,Q),y1.subVectors(J,Q);let K=J7.dot(J7),Z=J7.dot(M7),E=J7.dot(y1),U=M7.dot(M7),Y=M7.dot(y1),X=K*U-Z*Z;if(X===0)return W.set(0,0,0),null;let N=1/X,q=(U*E-Z*Y)*N,D=(K*Y-Z*E)*N;return W.set(1-q-D,D,q)}static containsPoint(J,Q,$,H){if(this.getBarycoord(J,Q,$,H,k7)===null)return!1;return k7.x>=0&&k7.y>=0&&k7.x+k7.y<=1}static getInterpolation(J,Q,$,H,W,K,Z,E){if(this.getBarycoord(J,Q,$,H,k7)===null){if(E.x=0,E.y=0,"z"in E)E.z=0;if("w"in E)E.w=0;return null}return E.setScalar(0),E.addScaledVector(W,k7.x),E.addScaledVector(K,k7.y),E.addScaledVector(Z,k7.z),E}static getInterpolatedAttribute(J,Q,$,H,W,K){return x1.setScalar(0),g1.setScalar(0),p1.setScalar(0),x1.fromBufferAttribute(J,Q),g1.fromBufferAttribute(J,$),p1.fromBufferAttribute(J,H),K.setScalar(0),K.addScaledVector(x1,W.x),K.addScaledVector(g1,W.y),K.addScaledVector(p1,W.z),K}static isFrontFacing(J,Q,$,H){return J7.subVectors($,Q),M7.subVectors(J,Q),J7.cross(M7).dot(H)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,H){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[H]),this}setFromAttributeAndIndices(J,Q,$,H){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,H),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return J7.subVectors(this.c,this.b),M7.subVectors(this.a,this.b),J7.cross(M7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return V7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return V7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,H,W){return V7.getInterpolation(J,this.a,this.b,this.c,Q,$,H,W)}containsPoint(J){return V7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return V7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,H=this.b,W=this.c,K,Z;F8.subVectors(H,$),D8.subVectors(W,$),v1.subVectors(J,$);let E=F8.dot(v1),U=D8.dot(v1);if(E<=0&&U<=0)return Q.copy($);h1.subVectors(J,H);let Y=F8.dot(h1),X=D8.dot(h1);if(Y>=0&&X<=Y)return Q.copy(H);let N=E*X-Y*U;if(N<=0&&E>=0&&Y<=0&&E-Y>0)return K=E/(E-Y),Q.copy($).addScaledVector(F8,K);b1.subVectors(J,W);let q=F8.dot(b1),D=D8.dot(b1);if(D>=0&&q<=D)return Q.copy(W);let k=q*U-E*D;if(k<=0&&U>=0&&D<=0)return Z=U/(U-D),Q.copy($).addScaledVector(D8,Z);let w=Y*D-q*X;if(w<=0&&X-Y>=0&&q-D>=0)return GQ.subVectors(W,H),Z=(X-Y)/(X-Y+(q-D)),Q.copy(H).addScaledVector(GQ,Z);let R=1/(w+k+N);return K=k*R,Z=N*R,Q.copy($).addScaledVector(F8,K).addScaledVector(D8,Z)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class Q8{constructor(J=new l(1/0,1/0,1/0),Q=new l(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(Q7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(Q7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=Q7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,Z=W.count;K<Z;K++){if(J.isMesh===!0)J.getVertexPosition(K,Q7);else Q7.fromBufferAttribute(W,K);Q7.applyMatrix4(J.matrixWorld),this.expandByPoint(Q7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();F9.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();F9.copy($.boundingBox)}F9.applyMatrix4(J.matrixWorld),this.union(F9)}}let H=J.children;for(let W=0,K=H.length;W<K;W++)this.expandByObject(H[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,Q7),Q7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(p8),D9.subVectors(this.max,p8),O8.subVectors(J.a,p8),M8.subVectors(J.b,p8),k8.subVectors(J.c,p8),!l1(zW,O8,M8,k8,D9))return!1;y7.subVectors(M8,O8),v7.subVectors(k8,M8),u7.subVectors(O8,k8);let Q=[0,-y7.z,y7.y,0,-v7.z,v7.y,0,-u7.z,u7.y,y7.z,0,-y7.x,v7.z,0,-v7.x,u7.z,0,-u7.x,-y7.y,y7.x,0,-v7.y,v7.x,0,-u7.y,u7.x,0];if(!l1(Q,O8,M8,k8,D9))return!1;return O9.crossVectors(y7,v7),Q=[O9.x,O9.y,O9.z],l1(Q,O8,M8,k8,D9)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,Q7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(Q7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return L7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),L7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),L7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),L7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),L7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),L7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),L7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),L7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(L7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var L7=[new l,new l,new l,new l,new l,new l,new l,new l],Q7=new l,F9=new Q8,O8=new l,M8=new l,k8=new l,y7=new l,v7=new l,u7=new l,p8=new l,D9=new l,O9=new l,c7=new l,zW=[1,0,0,0,1,0,0,0,1];function l1(J,Q,$,H,W){for(let K=0,Z=J.length-3;K<=Z;K+=3){c7.fromArray(J,K);let E=W.x*Math.abs(c7.x)+W.y*Math.abs(c7.y)+W.z*Math.abs(c7.z),U=Q.dot(c7),Y=$.dot(c7),X=H.dot(c7);if(Math.max(-Math.max(U,Y,X),Math.min(U,Y,X))>E)return!1}return!0}var N6=new l,M9=new l0,VW=0;class B7 extends P7{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VW++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?e5(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let H=0,W=this.itemSize;H<W;H++)this.array[J+H]=Q.array[$+H];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)M9.fromBufferAttribute(this,Q),M9.applyMatrix3(J),this.setXY(Q,M9.x,M9.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)N6.fromBufferAttribute(this,Q),N6.applyMatrix3(J),this.setXYZ(Q,N6.x,N6.y,N6.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)N6.fromBufferAttribute(this,Q),N6.applyMatrix4(J),this.setXYZ(Q,N6.x,N6.y,N6.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)N6.fromBufferAttribute(this,Q),N6.applyNormalMatrix(J),this.setXYZ(Q,N6.x,N6.y,N6.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)N6.fromBufferAttribute(this,Q),N6.transformDirection(J),this.setXYZ(Q,N6.x,N6.y,N6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,H){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),H=this._normalize(H);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=H,this}setXYZW(J,Q,$,H,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),H=this._normalize(H),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=H,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):I$(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):C$(J,this.array)}}class a9 extends B7{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class r9 extends B7{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class R6 extends B7{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var wW=new Q8,l8=new l,m1=new l;class Q9{constructor(J=new l,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else wW.setFromPoints(J).getCenter($);let H=0;for(let W=0,K=J.length;W<K;W++)H=Math.max(H,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(H),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;l8.subVectors(J,this.center);let Q=l8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),H=($-this.radius)*0.5;this.center.addScaledVector(l8,H/$),this.radius+=H}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m1.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(l8.copy(J.center).add(m1)),this.expandByPoint(l8.copy(J.center).sub(m1));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var BW=0,m6=new Z6,d1=new f6,L8=new l,x6=new Q8,m8=new Q8,Z7=new l,k9=new l,L9=new l;class v6 extends P7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BW++}),this.uuid=S8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((sH(J))?r9:a9)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new f0().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let H=this.attributes.tangent;if(H!==void 0)H.transformDirection(J),H.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return m6.makeRotationFromQuaternion(J),this.applyMatrix4(m6),this}rotateX(J){return m6.makeRotationX(J),this.applyMatrix4(m6),this}rotateY(J){return m6.makeRotationY(J),this.applyMatrix4(m6),this}rotateZ(J){return m6.makeRotationZ(J),this.applyMatrix4(m6),this}translate(J,Q,$){return m6.makeTranslation(J,Q,$),this.applyMatrix4(m6),this}scale(J,Q,$){return m6.makeScale(J,Q,$),this.applyMatrix4(m6),this}lookAt(J){return d1.lookAt(J),d1.updateMatrix(),this.applyMatrix4(d1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(L8).negate(),this.translate(L8.x,L8.y,L8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let H=0,W=J.length;H<W;H++){let K=J[H];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new R6($,3))}else{let $=Math.min(J.length,Q.count);for(let H=0;H<$;H++){let W=J[H];Q.setXYZ(H,W.x,W.y,W.z||0)}if(J.length>Q.count)_0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Q8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){P0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new l(-1/0,-1/0,-1/0),new l(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,H=Q.length;$<H;$++){let W=Q[$];if(x6.setFromBufferAttribute(W),this.morphTargetsRelative)k9.addVectors(this.boundingBox.min,x6.min),L9.addVectors(this.boundingBox.max,x6.max),this.boundingBox.expandByPoint(k9),this.boundingBox.expandByPoint(L9);else this.boundingBox.expandByPoint(x6.min),this.boundingBox.expandByPoint(x6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))P0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Q9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){P0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new l,1/0);return}if(J){let $=this.boundingSphere.center;if(x6.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let Z=Q[W];if(m8.setFromBufferAttribute(Z),this.morphTargetsRelative)k9.addVectors(x6.min,m8.min),L9.addVectors(x6.max,m8.max),x6.expandByPoint(k9),x6.expandByPoint(L9);else x6.expandByPoint(m8.min),x6.expandByPoint(m8.max)}x6.getCenter($);let H=0;for(let W=0,K=J.count;W<K;W++)Z7.fromBufferAttribute(J,W),H=Math.max(H,$.distanceToSquared(Z7));if(Q)for(let W=0,K=Q.length;W<K;W++){let Z=Q[W],E=this.morphTargetsRelative;for(let U=0,Y=Z.count;U<Y;U++){if(Z7.fromBufferAttribute(Z,U),E)L8.fromBufferAttribute(J,U),Z7.add(L8);H=Math.max(H,$.distanceToSquared(Z7))}}if(this.boundingSphere.radius=Math.sqrt(H),isNaN(this.boundingSphere.radius))P0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){P0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:H,uv:W}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new B7(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let Z=[],E=[],U=new Uint8Array($.count);for(let L=0;L<$.count;L++)Z[L]=new l,E[L]=new l;let Y=new l,X=new l,N=new l,q=new l0,D=new l0,k=new l0,w=new l,R=new l;function F(L,_,y){U[L]=U[_]=U[y]=1,Y.fromBufferAttribute($,L),X.fromBufferAttribute($,_),N.fromBufferAttribute($,y),q.fromBufferAttribute(W,L),D.fromBufferAttribute(W,_),k.fromBufferAttribute(W,y),X.sub(Y),N.sub(Y),D.sub(q),k.sub(q);let S=1/(D.x*k.y-k.x*D.y);if(!isFinite(S))return;w.copy(X).multiplyScalar(k.y).addScaledVector(N,-D.y).multiplyScalar(S),R.copy(N).multiplyScalar(D.x).addScaledVector(X,-k.x).multiplyScalar(S),Z[L].add(w),Z[_].add(w),Z[y].add(w),E[L].add(R),E[_].add(R),E[y].add(R)}let A=this.groups;if(A.length===0)A=[{start:0,count:J.count}];for(let L=0,_=A.length;L<_;++L){let y=A[L],S=y.start,p=y.count;for(let f=S,v=Math.min(J.count,S+p);f<v;f+=3)F(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let I=new l,V=new l,C=new l,B=new l;function G(L){C.fromBufferAttribute(H,L),B.copy(C);let _=Z[L];if(I.copy(_),I.sub(C.multiplyScalar(C.dot(_))).normalize(),I.lengthSq()===0){if(Math.abs(B.x)<0.9)I.set(1,0,0);else I.set(0,1,0);I.crossVectors(B,I).normalize()}V.crossVectors(B,_);let S=V.dot(E[L])<0?-1:1;K.setXYZW(L,I.x,I.y,I.z,S)}for(let L=0,_=$.count;L<_;++L)if(U[L])G(L);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new B7(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,q=$.count;N<q;N++)$.setXYZ(N,0,0,0);let H=new l,W=new l,K=new l,Z=new l,E=new l,U=new l,Y=new l,X=new l;if(J)for(let N=0,q=J.count;N<q;N+=3){let D=J.getX(N+0),k=J.getX(N+1),w=J.getX(N+2);H.fromBufferAttribute(Q,D),W.fromBufferAttribute(Q,k),K.fromBufferAttribute(Q,w),Y.subVectors(K,W),X.subVectors(H,W),Y.cross(X),Z.fromBufferAttribute($,D),E.fromBufferAttribute($,k),U.fromBufferAttribute($,w),Z.add(Y),E.add(Y),U.add(Y),$.setXYZ(D,Z.x,Z.y,Z.z),$.setXYZ(k,E.x,E.y,E.z),$.setXYZ(w,U.x,U.y,U.z)}else for(let N=0,q=Q.count;N<q;N+=3)H.fromBufferAttribute(Q,N+0),W.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),Y.subVectors(K,W),X.subVectors(H,W),Y.cross(X),$.setXYZ(N+0,Y.x,Y.y,Y.z),$.setXYZ(N+1,Y.x,Y.y,Y.z),$.setXYZ(N+2,Y.x,Y.y,Y.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)Z7.fromBufferAttribute(J,Q),Z7.normalize(),J.setXYZ(Q,Z7.x,Z7.y,Z7.z)}toNonIndexed(){function J(Z,E){let{array:U,itemSize:Y,normalized:X}=Z,N=new U.constructor(E.length*Y),q=0,D=0;for(let k=0,w=E.length;k<w;k++){if(Z.isInterleavedBufferAttribute)q=E[k]*Z.data.stride+Z.offset;else q=E[k]*Y;for(let R=0;R<Y;R++)N[D++]=U[q++]}return new B7(N,Y,X)}if(this.index===null)return _0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new v6,$=this.index.array,H=this.attributes;for(let Z in H){let E=H[Z],U=J(E,$);Q.setAttribute(Z,U)}let W=this.morphAttributes;for(let Z in W){let E=[],U=W[Z];for(let Y=0,X=U.length;Y<X;Y++){let N=U[Y],q=J(N,$);E.push(q)}Q.morphAttributes[Z]=E}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let Z=0,E=K.length;Z<E;Z++){let U=K[Z];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let E=this.parameters;for(let U in E)if(E[U]!==void 0)J[U]=E[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let E in $){let U=$[E];J.data.attributes[E]=U.toJSON(J.data)}let H={},W=!1;for(let E in this.morphAttributes){let U=this.morphAttributes[E],Y=[];for(let X=0,N=U.length;X<N;X++){let q=U[X];Y.push(q.toJSON(J.data))}if(Y.length>0)H[E]=Y,W=!0}if(W)J.data.morphAttributes=H,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let Z=this.boundingSphere;if(Z!==null)J.data.boundingSphere=Z.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let H=J.attributes;for(let U in H){let Y=H[U];this.setAttribute(U,Y.clone(Q))}let W=J.morphAttributes;for(let U in W){let Y=[],X=W[U];for(let N=0,q=X.length;N<q;N++)Y.push(X[N].clone(Q));this.morphAttributes[U]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let U=0,Y=K.length;U<Y;U++){let X=K[U];this.addGroup(X.start,X.count,X.materialIndex)}let Z=J.boundingBox;if(Z!==null)this.boundingBox=Z.clone();let E=J.boundingSphere;if(E!==null)this.boundingSphere=E.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var u1=new l,AW=new l,IW=new f0;class U7{constructor(J=new l(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,H){return this.normal.set(J,Q,$),this.constant=H,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let H=u1.subVectors($,Q).cross(AW.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(H,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let H=J.delta(u1),W=this.normal.dot(H);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/W;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(H,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||IW.getNormalMatrix(J),H=this.coplanarPoint(u1).applyMatrix4(J),W=this.normal.applyMatrix3($).normalize();return this.constant=-H.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var CW=0;class $8 extends P7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:CW++}),this.uuid=S8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){_0(`Material: parameter '${Q}' has value of undefined.`);continue}let H=this[Q];if(H===void 0){_0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(H&&H.isColor)H.set($);else if(H&&H.isVector2&&($&&$.isVector2)||H&&H.isEuler&&($&&$.isEuler)||H&&H.isVector3&&($&&$.isVector3))H.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function H(W){let K=[];for(let Z in W){let E=W[Z];delete E.metadata,K.push(E)}return K}if(Q){let W=H(J.textures),K=H(J.images);if(W.length>0)$.textures=W;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new j0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new U7().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new l0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new l0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let H=Q.length;$=new Array(H);for(let W=0;W!==H;++W)$[W]=Q[W].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var z7=new l,c1=new l,z9=new l,V9=new l;class HJ{constructor(J=new l,Q=new l(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,z7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=z7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return z7.copy(this.origin).addScaledVector(this.direction,Q),z7.distanceToSquared(J)}distanceSqToSegment(J,Q,$,H){c1.copy(J).add(Q).multiplyScalar(0.5),z9.copy(Q).sub(J).normalize(),V9.copy(this.origin).sub(c1);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(z9),Z=V9.dot(this.direction),E=-V9.dot(z9),U=V9.lengthSq(),Y=Math.abs(1-K*K),X,N,q,D;if(Y>0)if(X=K*E-Z,N=K*Z-E,D=W*Y,X>=0)if(N>=-D)if(N<=D){let k=1/Y;X*=k,N*=k,q=X*(X+K*N+2*Z)+N*(K*X+N+2*E)+U}else N=W,X=Math.max(0,-(K*N+Z)),q=-X*X+N*(N+2*E)+U;else N=-W,X=Math.max(0,-(K*N+Z)),q=-X*X+N*(N+2*E)+U;else if(N<=-D)X=Math.max(0,-(-K*W+Z)),N=X>0?-W:Math.min(Math.max(-W,-E),W),q=-X*X+N*(N+2*E)+U;else if(N<=D)X=0,N=Math.min(Math.max(-W,-E),W),q=N*(N+2*E)+U;else X=Math.max(0,-(K*W+Z)),N=X>0?W:Math.min(Math.max(-W,-E),W),q=-X*X+N*(N+2*E)+U;else N=K>0?-W:W,X=Math.max(0,-(K*N+Z)),q=-X*X+N*(N+2*E)+U;if($)$.copy(this.origin).addScaledVector(this.direction,X);if(H)H.copy(c1).addScaledVector(z9,N);return q}intersectSphere(J,Q){if(J.radius<0)return null;z7.subVectors(J.center,this.origin);let $=z7.dot(this.direction),H=z7.dot(z7)-$*$,W=J.radius*J.radius;if(H>W)return null;let K=Math.sqrt(W-H),Z=$-K,E=$+K;if(E<0)return null;if(Z<0)return this.at(E,Q);return this.at(Z,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,H,W,K,Z,E,U=1/this.direction.x,Y=1/this.direction.y,X=1/this.direction.z,N=this.origin;if(U>=0)$=(J.min.x-N.x)*U,H=(J.max.x-N.x)*U;else $=(J.max.x-N.x)*U,H=(J.min.x-N.x)*U;if(Y>=0)W=(J.min.y-N.y)*Y,K=(J.max.y-N.y)*Y;else W=(J.max.y-N.y)*Y,K=(J.min.y-N.y)*Y;if($>K||W>H)return null;if(W>$||isNaN($))$=W;if(K<H||isNaN(H))H=K;if(X>=0)Z=(J.min.z-N.z)*X,E=(J.max.z-N.z)*X;else Z=(J.max.z-N.z)*X,E=(J.min.z-N.z)*X;if($>E||Z>H)return null;if(Z>$||$!==$)$=Z;if(E<H||H!==H)H=E;if(H<0)return null;return this.at($>=0?$:H,Q)}intersectsBox(J){return this.intersectBox(J,z7)!==null}intersectTriangle(J,Q,$,H,W){let K=this.origin,Z=this.direction,E=Z.x,U=Z.y,Y=Z.z,X=J.x-K.x,N=J.y-K.y,q=J.z-K.z,D=Q.x-K.x,k=Q.y-K.y,w=Q.z-K.z,R=$.x-K.x,F=$.y-K.y,A=$.z-K.z,I=Math.abs(E),V=Math.abs(U),C=Math.abs(Y),B,G,L,_,y,S,p,f,v,n,t,x;if(I>=V&&I>=C)if(L=E,S=X,v=D,x=R,E>=0)B=U,G=Y,_=N,y=q,p=k,f=w,n=F,t=A;else B=Y,G=U,_=q,y=N,p=w,f=k,n=A,t=F;else if(V>=C)if(L=U,S=N,v=k,x=F,U>=0)B=Y,G=E,_=q,y=X,p=w,f=D,n=A,t=R;else B=E,G=Y,_=X,y=q,p=D,f=w,n=R,t=A;else if(L=Y,S=q,v=w,x=A,Y>=0)B=E,G=U,_=X,y=N,p=D,f=k,n=R,t=F;else B=U,G=E,_=N,y=X,p=k,f=D,n=F,t=R;if(L===0)return null;let J0=B/L,c=G/L,r=1/L,z0=_-J0*S,D0=y-c*S,o=p-J0*v,Q0=f-c*v,k0=n-J0*x,I0=t-c*x,C0=k0*Q0-I0*o,L0=z0*I0-D0*k0,o0=o*D0-Q0*z0;if(H){if(C0<0||L0<0||o0<0)return null}else if((C0<0||L0<0||o0<0)&&(C0>0||L0>0||o0>0))return null;let g0=C0+L0+o0;if(g0===0)return null;let v0=r*(C0*S+L0*v+o0*x);if(g0>0?v0<0:v0>0)return null;return this.at(v0/g0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class H8 extends $8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new A7,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var NQ=new Z6,n7=new HJ,w9=new Q9,qQ=new l,B9=new l,A9=new l,I9=new l,RQ=new l,FQ=new l,DQ=new l,C9=new l0,P9=new l0,_9=new l0,n1=new K6,T9=new K6,OQ=new l,S9=new l;class S6 extends f6{constructor(J=new v6,Q=new H8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let H=Q[$[0]];if(H!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=H.length;W<K;W++){let Z=H[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Z]=W}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let H=this.geometry,W=H.attributes[J],K=H.morphAttributes[J],Z=H.morphTargetsRelative;$.fromBufferAttribute(W,Q);let E=this.morphTargetInfluences;if(K&&E){T9.setScalar(0);for(let U=0,Y=K.length;U<Y;U++){let X=E[U];if(X===0)continue;if(n1.fromBufferAttribute(K[U],Q),Z)T9.addScaledVector(n1,X);else T9.addScaledVector(n1.sub($),X)}$.add(T9)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,H=this.material,W=this.matrixWorld;if(H===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(w9.copy($.boundingSphere),w9.applyMatrix4(W),n7.copy(J.ray).recast(J.near),w9.containsPoint(n7.origin)===!1){if(n7.intersectSphere(w9,qQ)===null)return;if(n7.origin.distanceToSquared(qQ)>(J.far-J.near)**2)return}if(NQ.copy(W).invert(),n7.copy(J.ray).applyMatrix4(NQ),$.boundingBox!==null){if(n7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,n7)}_computeIntersections(J,Q,$){let H,W=this.geometry,K=this.material,Z=W.index,E=W.attributes.position,U=W.attributes.uv,Y=W.attributes.uv1,X=W.attributes.normal,N=W.groups,q=W.drawRange;if(Z!==null)if(Array.isArray(K))for(let D=0,k=N.length;D<k;D++){let w=N[D],R=K[w.materialIndex],F=Math.max(w.start,q.start),A=Math.min(Z.count,Math.min(w.start+w.count,q.start+q.count));for(let I=F,V=A;I<V;I+=3){let C=Z.getX(I),B=Z.getX(I+1),G=Z.getX(I+2);if(H=j9(this,R,J,$,U,Y,X,C,B,G),H)H.faceIndex=Math.floor(I/3),H.face.materialIndex=w.materialIndex,Q.push(H)}}else{let D=Math.max(0,q.start),k=Math.min(Z.count,q.start+q.count);for(let w=D,R=k;w<R;w+=3){let F=Z.getX(w),A=Z.getX(w+1),I=Z.getX(w+2);if(H=j9(this,K,J,$,U,Y,X,F,A,I),H)H.faceIndex=Math.floor(w/3),Q.push(H)}}else if(E!==void 0)if(Array.isArray(K))for(let D=0,k=N.length;D<k;D++){let w=N[D],R=K[w.materialIndex],F=Math.max(w.start,q.start),A=Math.min(E.count,Math.min(w.start+w.count,q.start+q.count));for(let I=F,V=A;I<V;I+=3){let C=I,B=I+1,G=I+2;if(H=j9(this,R,J,$,U,Y,X,C,B,G),H)H.faceIndex=Math.floor(I/3),H.face.materialIndex=w.materialIndex,Q.push(H)}}else{let D=Math.max(0,q.start),k=Math.min(E.count,q.start+q.count);for(let w=D,R=k;w<R;w+=3){let F=w,A=w+1,I=w+2;if(H=j9(this,K,J,$,U,Y,X,F,A,I),H)H.faceIndex=Math.floor(w/3),Q.push(H)}}}}function PW(J,Q,$,H,W,K,Z,E){let U;if(Q.side===1)U=H.intersectTriangle(Z,K,W,!0,E);else U=H.intersectTriangle(W,K,Z,Q.side===0,E);if(U===null)return null;S9.copy(E),S9.applyMatrix4(J.matrixWorld);let Y=$.ray.origin.distanceTo(S9);if(Y<$.near||Y>$.far)return null;return{distance:Y,point:S9.clone(),object:J}}function j9(J,Q,$,H,W,K,Z,E,U,Y){J.getVertexAttribute("position",E,B9),J.getVertexAttribute("position",U,A9),J.getVertexAttribute("position",Y,I9);let X=PW(J,Q,$,H,B9,A9,I9,OQ);if(X){let N=new l;if(V7.getBarycoord(OQ,B9,A9,I9,N),W)J.getVertexAttribute("uv",E,C9),J.getVertexAttribute("uv",U,P9),J.getVertexAttribute("uv",Y,_9),X.uv=new l0().addScaledVector(C9,N.x).addScaledVector(P9,N.y).addScaledVector(_9,N.z);if(K)J.getVertexAttribute("uv1",E,C9),J.getVertexAttribute("uv1",U,P9),J.getVertexAttribute("uv1",Y,_9),X.uv1=new l0().addScaledVector(C9,N.x).addScaledVector(P9,N.y).addScaledVector(_9,N.z);if(Z){if(J.getVertexAttribute("normal",E,RQ),J.getVertexAttribute("normal",U,FQ),J.getVertexAttribute("normal",Y,DQ),X.normal=new l().addScaledVector(RQ,N.x).addScaledVector(FQ,N.y).addScaledVector(DQ,N.z),X.normal.dot(H.direction)>0)X.normal.multiplyScalar(-1)}let q={a:E,b:U,c:Y,normal:new l,materialIndex:0};V7.getNormal(B9,A9,I9,q.normal),X.face=q,X.barycoord=N}return X}class WJ extends V6{constructor(J=null,Q=1,$=1,H,W,K,Z,E,U=1003,Y=1003,X,N){super(null,K,Z,E,U,Y,H,W,X,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var s7=new Q9,_W=new l0(0.5,0.5),f9=new l;class i7{constructor(J=new U7,Q=new U7,$=new U7,H=new U7,W=new U7,K=new U7){this.planes=[J,Q,$,H,W,K]}set(J,Q,$,H,W,K){let Z=this.planes;return Z[0].copy(J),Z[1].copy(Q),Z[2].copy($),Z[3].copy(H),Z[4].copy(W),Z[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let H=this.planes,W=J.elements,K=W[0],Z=W[1],E=W[2],U=W[3],Y=W[4],X=W[5],N=W[6],q=W[7],D=W[8],k=W[9],w=W[10],R=W[11],F=W[12],A=W[13],I=W[14],V=W[15];if(H[0].setComponents(U-K,q-Y,R-D,V-F).normalize(),H[1].setComponents(U+K,q+Y,R+D,V+F).normalize(),H[2].setComponents(U+Z,q+X,R+k,V+A).normalize(),H[3].setComponents(U-Z,q-X,R-k,V-A).normalize(),$)H[4].setComponents(E,N,w,I).normalize(),H[5].setComponents(U-E,q-N,R-w,V-I).normalize();else if(H[4].setComponents(U-E,q-N,R-w,V-I).normalize(),Q===2000)H[5].setComponents(U+E,q+N,R+w,V+I).normalize();else if(Q===2001)H[5].setComponents(E,N,w,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();s7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();s7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(s7)}intersectsSprite(J){s7.center.set(0,0,0);let Q=_W.distanceTo(J.center);return s7.radius=0.7071067811865476+Q,s7.applyMatrix4(J.matrixWorld),this.intersectsSphere(s7)}intersectsSphere(J){let Q=this.planes,$=J.center,H=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint($)<H)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let H=Q[$];if(f9.x=H.normal.x>0?J.max.x:J.min.x,f9.y=H.normal.y>0?J.max.y:J.min.y,f9.z=H.normal.z>0?J.max.z:J.min.z,H.distanceToPoint(f9)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var MQ=new Z6;class t9{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let H=0;H<Q.length;H++){let W=Q[H];if(MQ.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$[H]===void 0)$[H]=new i7;$[H].setFromProjectionMatrix(MQ,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let H=0;H<J._count;H++){if(Q[H]===void 0)Q[H]=new i7;Q[H].copy($[H])}return this._count=J._count,this}clone(){return new t9().copy(this)}}class e9 extends V6{constructor(J=[],Q=301,$,H,W,K,Z,E,U,Y){super(J,Q,$,H,W,K,Z,E,U,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class j8 extends V6{constructor(J,Q,$,H,W,K,Z,E,U){super(J,Q,$,H,W,K,Z,E,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class g7 extends V6{constructor(J,Q,$=1014,H,W,K,Z=1003,E=1003,U,Y=1026,X=1){if(Y!==1026&&Y!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:X};super(N,H,W,K,Z,E,Y,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new e8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class J1 extends g7{constructor(J,Q=1014,$=301,H,W,K=1003,Z=1003,E,U=1026){let Y={width:J,height:J,depth:1},X=[Y,Y,Y,Y,Y,Y];super(J,J,Q,$,H,W,K,Z,E,U);this.image=X,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class Q1 extends V6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class f8 extends v6{constructor(J=1,Q=1,$=1,H=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:H,heightSegments:W,depthSegments:K};let Z=this;H=Math.floor(H),W=Math.floor(W),K=Math.floor(K);let E=[],U=[],Y=[],X=[],N=0,q=0;D("z","y","x",-1,-1,$,Q,J,K,W,0),D("z","y","x",1,-1,$,Q,-J,K,W,1),D("x","z","y",1,1,J,$,Q,H,K,2),D("x","z","y",1,-1,J,$,-Q,H,K,3),D("x","y","z",1,-1,J,Q,$,H,W,4),D("x","y","z",-1,-1,J,Q,-$,H,W,5),this.setIndex(E),this.setAttribute("position",new R6(U,3)),this.setAttribute("normal",new R6(Y,3)),this.setAttribute("uv",new R6(X,2));function D(k,w,R,F,A,I,V,C,B,G,L){let _=I/B,y=V/G,S=I/2,p=V/2,f=C/2,v=B+1,n=G+1,t=0,x=0,J0=new l;for(let c=0;c<n;c++){let r=c*y-p;for(let z0=0;z0<v;z0++){let D0=z0*_-S;J0[k]=D0*F,J0[w]=r*A,J0[R]=f,U.push(J0.x,J0.y,J0.z),J0[k]=0,J0[w]=0,J0[R]=C>0?1:-1,Y.push(J0.x,J0.y,J0.z),X.push(z0/B),X.push(1-c/G),t+=1}}for(let c=0;c<G;c++)for(let r=0;r<B;r++){let z0=N+r+v*c,D0=N+r+v*(c+1),o=N+(r+1)+v*(c+1),Q0=N+(r+1)+v*c;E.push(z0,D0,Q0),E.push(D0,o,Q0),x+=6}Z.addGroup(q,x,L),q+=x,N+=t}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class $9 extends v6{constructor(J=1,Q=1,$=1,H=32,W=1,K=!1,Z=0,E=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:H,heightSegments:W,openEnded:K,thetaStart:Z,thetaLength:E};let U=this;H=Math.floor(H),W=Math.floor(W);let Y=[],X=[],N=[],q=[],D=0,k=[],w=$/2,R=0;if(F(),K===!1){if(J>0)A(!0);if(Q>0)A(!1)}this.setIndex(Y),this.setAttribute("position",new R6(X,3)),this.setAttribute("normal",new R6(N,3)),this.setAttribute("uv",new R6(q,2));function F(){let I=new l,V=new l,C=0,B=(Q-J)/$;for(let G=0;G<=W;G++){let L=[],_=G/W,y=_*(Q-J)+J;for(let S=0;S<=H;S++){let p=S/H,f=p*E+Z,v=Math.sin(f),n=Math.cos(f);V.x=y*v,V.y=-_*$+w,V.z=y*n,X.push(V.x,V.y,V.z),I.set(v,B,n).normalize(),N.push(I.x,I.y,I.z),q.push(p,1-_),L.push(D++)}k.push(L)}for(let G=0;G<H;G++)for(let L=0;L<W;L++){let _=k[L][G],y=k[L+1][G],S=k[L+1][G+1],p=k[L][G+1];if(J>0||L!==0)Y.push(_,y,p),C+=3;if(Q>0||L!==W-1)Y.push(y,S,p),C+=3}U.addGroup(R,C,0),R+=C}function A(I){let V=D,C=new l0,B=new l,G=0,L=I===!0?J:Q,_=I===!0?1:-1;for(let S=1;S<=H;S++)X.push(0,w*_,0),N.push(0,_,0),q.push(0.5,0.5),D++;let y=D;for(let S=0;S<=H;S++){let f=S/H*E+Z,v=Math.cos(f),n=Math.sin(f);B.x=L*n,B.y=w*_,B.z=L*v,X.push(B.x,B.y,B.z),N.push(0,_,0),C.x=v*0.5+0.5,C.y=n*0.5*_+0.5,q.push(C.x,C.y),D++}for(let S=0;S<H;S++){let p=V+S,f=y+S;if(I===!0)Y.push(f,f+1,p);else Y.push(f+1,f,p);G+=3}U.addGroup(R,G,I===!0?1:2),R+=G}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $9(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class T7 extends v6{constructor(J=1,Q=1,$=1,H=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:H};let W=J/2,K=Q/2,Z=Math.floor($),E=Math.floor(H),U=Z+1,Y=E+1,X=J/Z,N=Q/E,q=[],D=[],k=[],w=[];for(let R=0;R<Y;R++){let F=R*N-K;for(let A=0;A<U;A++){let I=A*X-W;D.push(I,-F,0),k.push(0,0,1),w.push(A/Z),w.push(1-R/E)}}for(let R=0;R<E;R++)for(let F=0;F<Z;F++){let A=F+U*R,I=F+U*(R+1),V=F+1+U*(R+1),C=F+1+U*R;q.push(A,I,C),q.push(I,V,C)}this.setIndex(q),this.setAttribute("position",new R6(D,3)),this.setAttribute("normal",new R6(k,3)),this.setAttribute("uv",new R6(w,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T7(J.width,J.height,J.widthSegments,J.heightSegments)}}function W8(J){let Q={};for(let $ in J){Q[$]={};for(let H in J[$]){let W=J[$][H];if(kQ(W))if(W.isRenderTargetTexture)_0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][H]=null;else Q[$][H]=W.clone();else if(Array.isArray(W))if(kQ(W[0])){let K=[];for(let Z=0,E=W.length;Z<E;Z++)K[Z]=W[Z].clone();Q[$][H]=K}else Q[$][H]=W.slice();else Q[$][H]=W}}return Q}function P6(J){let Q={};for(let $=0;$<J.length;$++){let H=W8(J[$]);for(let W in H)Q[W]=H[W]}return Q}function kQ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function TW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function KJ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return u0.workingColorSpace}var _$={clone:W8,merge:P6},SW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class S7 extends $8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SW,this.fragmentShader=jW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=W8(J.uniforms),this.uniformsGroups=TW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let H in this.uniforms){let K=this.uniforms[H].value;if(K&&K.isTexture)Q.uniforms[H]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[H]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[H]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[H]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[H]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[H]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[H]={type:"m4",value:K.toArray()};else Q.uniforms[H]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let H in this.extensions)if(this.extensions[H]===!0)$[H]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let H=J.uniforms[$];switch(this.uniforms[$]={},H.type){case"t":this.uniforms[$].value=Q[H.value]||null;break;case"c":this.uniforms[$].value=new j0().setHex(H.value);break;case"v2":this.uniforms[$].value=new l0().fromArray(H.value);break;case"v3":this.uniforms[$].value=new l().fromArray(H.value);break;case"v4":this.uniforms[$].value=new K6().fromArray(H.value);break;case"m3":this.uniforms[$].value=new f0().fromArray(H.value);break;case"m4":this.uniforms[$].value=new Z6().fromArray(H.value);break;default:this.uniforms[$].value=H.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class ZJ extends S7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class H9 extends $8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new A7,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class EJ extends $8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class UJ extends $8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function z8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function y9(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class K8{constructor(J,Q,$,H){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=H!==void 0?H:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,H=Q[$],W=Q[$-1];$:{J:{let K;Q:{H:if(!(J<H)){for(let Z=$+2;;){if(H===void 0){if(J<W)break H;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Z)break;if(W=H,H=Q[++$],J<H)break J}K=Q.length;break Q}if(!(J>=W)){let Z=Q[1];if(J<Z)$=2,W=Z;for(let E=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===E)break;if(H=W,W=Q[--$-1],J>=W)break J}K=$,$=0;break Q}break $}while($<K){let Z=$+K>>>1;if(J<Q[Z])K=Z;else $=Z+1}if(H=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(H===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,H)}return this.interpolate_($,W,J,H)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,H=this.valueSize,W=J*H;for(let K=0;K!==H;++K)Q[K]=$[W+K];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class YJ extends K8{constructor(J,Q,$,H){super(J,Q,$,H);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let H=this.parameterPositions,W=J-2,K=J+1,Z=H[W],E=H[K];if(Z===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Z=2*Q-$;break;case 2402:W=H.length-2,Z=Q+H[W]-H[W+1];break;default:W=J,Z=$}if(E===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,E=2*$-Q;break;case 2402:K=1,E=$+H[1]-H[0];break;default:K=J-1,E=Q}let U=($-Q)*0.5,Y=this.valueSize;this._weightPrev=U/(Q-Z),this._weightNext=U/(E-$),this._offsetPrev=W*Y,this._offsetNext=K*Y}interpolate_(J,Q,$,H){let W=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,E=J*Z,U=E-Z,Y=this._offsetPrev,X=this._offsetNext,N=this._weightPrev,q=this._weightNext,D=($-Q)/(H-Q),k=D*D,w=k*D,R=-N*w+2*N*k-N*D,F=(1+N)*w+(-1.5-2*N)*k+(-0.5+N)*D+1,A=(-1-q)*w+(1.5+q)*k+0.5*D,I=q*w-q*k;for(let V=0;V!==Z;++V)W[V]=R*K[Y+V]+F*K[U+V]+A*K[E+V]+I*K[X+V];return W}}class XJ extends K8{constructor(J,Q,$,H){super(J,Q,$,H)}interpolate_(J,Q,$,H){let W=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,E=J*Z,U=E-Z,Y=($-Q)/(H-Q),X=1-Y;for(let N=0;N!==Z;++N)W[N]=K[U+N]*X+K[E+N]*Y;return W}}class GJ extends K8{constructor(J,Q,$,H){super(J,Q,$,H)}interpolate_(J){return this.copySampleValue_(J-1)}}class NJ extends K8{interpolate_(J,Q,$,H){let W=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,E=J*Z,U=E-Z,Y=this.inTangents,X=this.outTangents;if(!Y||!X){let D=($-Q)/(H-Q),k=1-D;for(let w=0;w!==Z;++w)W[w]=K[U+w]*k+K[E+w]*D;return W}let N=Z*2,q=J-1;for(let D=0;D!==Z;++D){let k=K[U+D],w=K[E+D],R=q*N+D*2,F=X[R],A=X[R+1],I=J*N+D*2,V=Y[I],C=Y[I+1],B=yW($,Q,F,V,H);W[D]=T$(B,k,A,C,w)}return W}}function T$(J,Q,$,H,W){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*H+J*J*J*W}function fW(J,Q,$,H,W){let K=1-J;return 3*K*K*($-Q)+6*K*J*(H-$)+3*J*J*(W-H)}function yW(J,Q,$,H,W){let K=(J-Q)/(W-Q);for(let Z=0;Z<8;Z++){let E=T$(K,Q,$,H,W)-J;if(Math.abs(E)<0.0000000001)break;let U=fW(K,Q,$,H,W);if(Math.abs(U)<0.0000000001)break;K=Math.max(0,Math.min(1,K-E/U))}return K}class c6{constructor(J,Q,$,H){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=z8(Q,this.TimeBufferType),this.values=z8($,this.ValueBufferType),this.setInterpolation(H||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:z8(J.times,Array),values:z8(J.values,Array)};let H=J.getInterpolation();if(H!==J.DefaultInterpolation)$.interpolation=H;if(y9(J.settings))$.settings={inTangents:z8(J.settings.inTangents,Array),outTangents:z8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new GJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new XJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new YJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new NJ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return _0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,H=Q.length;$!==H;++$)Q[$]+=J;if(y9(this.settings))LQ(this.settings.inTangents,J),LQ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,H=Q.length;$!==H;++$)Q[$]*=J;if(y9(this.settings))zQ(this.settings.inTangents,J),zQ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,H=$.length,W=0,K=H-1;while(W!==H&&$[W]<J)++W;while(K!==-1&&$[K]>Q)--K;if(++K,W!==0||K!==H){if(W>=K)K=Math.max(K,1),W=K-1;let Z=this.getValueSize();this.times=$.slice(W,K),this.values=this.values.slice(W*Z,K*Z)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)P0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,H=this.values,W=$.length;if(W===0)P0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let Z=0;Z!==W;Z++){let E=$[Z];if(typeof E==="number"&&isNaN(E)){P0("KeyframeTrack: Time is not a valid number.",this,Z,E),J=!1;break}if(K!==null&&K>E){P0("KeyframeTrack: Out of order keys.",this,Z,E,K),J=!1;break}K=E}if(H!==void 0){if(oH(H))for(let Z=0,E=H.length;Z!==E;++Z){let U=H[Z];if(isNaN(U)){P0("KeyframeTrack: Value is not a valid number.",this,Z,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),H=this.getInterpolation()===2302,W=J.length-1,K=1;for(let Z=1;Z<W;++Z){let E=!1,U=J[Z],Y=J[Z+1];if(U!==Y&&(Z!==1||U!==J[0]))if(!H){let X=Z*$,N=X-$,q=X+$;for(let D=0;D!==$;++D){let k=Q[X+D];if(k!==Q[N+D]||k!==Q[q+D]){E=!0;break}}}else E=!0;if(E){if(Z!==K){J[K]=J[Z];let X=Z*$,N=K*$;for(let q=0;q!==$;++q)Q[N+q]=Q[X+q]}++K}}if(W>0){J[K]=J[W];for(let Z=W*$,E=K*$,U=0;U!==$;++U)Q[E+U]=Q[Z+U];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),H=new this.constructor(this.name,J,Q);if(H.createInterpolant=this.createInterpolant,y9(this.settings))H.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return H}}function LQ(J,Q){for(let $=0,H=J.length;$!==H;$+=2)J[$]+=Q}function zQ(J,Q){for(let $=0,H=J.length;$!==H;$+=2)J[$]*=Q}c6.prototype.ValueTypeName="";c6.prototype.TimeBufferType=Float32Array;c6.prototype.ValueBufferType=Float32Array;c6.prototype.DefaultInterpolation=2301;class Z8 extends c6{constructor(J,Q,$){super(J,Q,$)}}Z8.prototype.ValueTypeName="bool";Z8.prototype.ValueBufferType=Array;Z8.prototype.DefaultInterpolation=2300;Z8.prototype.InterpolantFactoryMethodLinear=void 0;Z8.prototype.InterpolantFactoryMethodSmooth=void 0;class qJ extends c6{constructor(J,Q,$,H){super(J,Q,$,H)}}qJ.prototype.ValueTypeName="color";class RJ extends c6{constructor(J,Q,$,H){super(J,Q,$,H)}}RJ.prototype.ValueTypeName="number";class FJ extends K8{constructor(J,Q,$,H){super(J,Q,$,H)}interpolate_(J,Q,$,H){let W=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,E=($-Q)/(H-Q),U=J*Z;for(let Y=U+Z;U!==Y;U+=4)_7.slerpFlat(W,0,K,U-Z,K,U,E);return W}}class $1 extends c6{constructor(J,Q,$,H){super(J,Q,$,H)}InterpolantFactoryMethodLinear(J){return new FJ(this.times,this.values,this.getValueSize(),J)}}$1.prototype.ValueTypeName="quaternion";$1.prototype.InterpolantFactoryMethodSmooth=void 0;class E8 extends c6{constructor(J,Q,$){super(J,Q,$)}}E8.prototype.ValueTypeName="string";E8.prototype.ValueBufferType=Array;E8.prototype.DefaultInterpolation=2300;E8.prototype.InterpolantFactoryMethodLinear=void 0;E8.prototype.InterpolantFactoryMethodSmooth=void 0;class DJ extends c6{constructor(J,Q,$,H){super(J,Q,$,H)}}DJ.prototype.ValueTypeName="vector";class OJ{constructor(J,Q,$){let H=this,W=!1,K=0,Z=0,E=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(Y){if(Z++,W===!1){if(H.onStart!==void 0)H.onStart(Y,K,Z)}W=!0},this.itemEnd=function(Y){if(K++,H.onProgress!==void 0)H.onProgress(Y,K,Z);if(K===Z){if(W=!1,H.onLoad!==void 0)H.onLoad()}},this.itemError=function(Y){if(H.onError!==void 0)H.onError(Y)},this.resolveURL=function(Y){if(Y=Y.normalize("NFC"),E)return E(Y);return Y},this.setURLModifier=function(Y){return E=Y,this},this.addHandler=function(Y,X){return U.push(Y,X),this},this.removeHandler=function(Y){let X=U.indexOf(Y);if(X!==-1)U.splice(X,2);return this},this.getHandler=function(Y){for(let X=0,N=U.length;X<N;X+=2){let q=U[X],D=U[X+1];if(q.global)q.lastIndex=0;if(q.test(Y))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var S$=new OJ;class MJ{constructor(J){if(this.manager=J!==void 0?J:S$,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(H,W){$.load(J,H,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}MJ.DEFAULT_MATERIAL_NAME="__DEFAULT";class H1 extends f6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new j0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class W1 extends H1{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(f6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var s1=new Z6,VQ=new l,wQ=new l;class kJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new l0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Z6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new i7,this._frameExtents=new l0(1,1),this._viewportCount=1,this._viewports=[new K6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;VQ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(VQ),wQ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(wQ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,H){s1.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(s1,J.coordinateSystem,J.reversedDepth);let W=this._frameExtents,K=H?H.z/W.x:1,Z=H?H.w/W.y:1,E=H?H.x/W.x:0,U=H?H.y/W.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+E,0,0.5*Z,0,0.5*Z+U,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+E,0,0.5*Z,0,0.5*Z+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(s1)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var v9=new l,h9=new _7,E7=new l;class K1 extends f6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Z6,this.projectionMatrix=new Z6,this.projectionMatrixInverse=new Z6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(v9,h9,E7),E7.x===1&&E7.y===1&&E7.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(v9,h9,E7.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let H=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(v9,h9,E7),E7.x===1&&E7.y===1&&E7.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(v9,h9,E7.set(1,1,1)).invert();return H}clone(){return new this.constructor().copy(this)}}var h7=new l,BQ=new l0,AQ=new l0;class j6 extends K1{constructor(J=50,Q=1,$=0.1,H=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=H,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=I8*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(d8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return I8*2*Math.atan(Math.tan(d8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){h7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(h7.x,h7.y).multiplyScalar(-J/h7.z),h7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(h7.x,h7.y).multiplyScalar(-J/h7.z)}getViewSize(J,Q){return this.getViewBounds(J,BQ,AQ),Q.subVectors(AQ,BQ)}setViewOffset(J,Q,$,H,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=H,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(d8*0.5*this.fov)/this.zoom,$=2*Q,H=this.aspect*$,W=-0.5*H,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:E,fullHeight:U}=K;W+=K.offsetX*H/E,Q-=K.offsetY*$/U,H*=K.width/E,$*=K.height/U}let Z=this.filmOffset;if(Z!==0)W+=J*Z/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+H,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class Z1 extends K1{constructor(J=-1,Q=1,$=1,H=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=H,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,H,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=H,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,H=(this.top+this.bottom)/2,W=$-J,K=$+J,Z=H+Q,E=H-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=U*this.view.offsetX,K=W+U*this.view.width,Z-=Y*this.view.offsetY,E=Z-Y*this.view.height}this.projectionMatrix.makeOrthographic(W,K,Z,E,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class j$ extends kJ{constructor(){super(new Z1(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class E1 extends H1{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(f6.DEFAULT_UP),this.updateMatrix(),this.target=new f6,this.shadow=new j$}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var V8=-90,w8=1;class W9 extends f6{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let H=new j6(V8,w8,J,Q);H.layers=this.layers,this.add(H);let W=new j6(V8,w8,J,Q);W.layers=this.layers,this.add(W);let K=new j6(V8,w8,J,Q);K.layers=this.layers,this.add(K);let Z=new j6(V8,w8,J,Q);Z.layers=this.layers,this.add(Z);let E=new j6(V8,w8,J,Q);E.layers=this.layers,this.add(E);let U=new j6(V8,w8,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,H,W,K,Z,E]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),H.up.set(0,1,0),H.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),Z.up.set(0,1,0),Z.lookAt(0,0,1),E.up.set(0,1,0),E.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),H.up.set(0,-1,0),H.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),Z.up.set(0,-1,0),Z.lookAt(0,0,1),E.up.set(0,-1,0),E.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:H}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,Z,E,U,Y]=this.children,X=J.getRenderTarget(),N=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let k=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let w=!1;if(J.isWebGLRenderer===!0)w=J.state.buffers.depth.getReversed();else w=J.reversedDepthBuffer;if(J.setRenderTarget($,0,H),w&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,1,H),w&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,H),w&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,3,H),w&&J.autoClear===!1)J.clearDepth();if(J.render(Q,E),J.setRenderTarget($,4,H),w&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=k,J.setRenderTarget($,5,H),w&&J.autoClear===!1)J.clearDepth();J.render(Q,Y),J.setRenderTarget(X,N,q),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class LJ extends j6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var zJ="\\[\\]\\.:\\/",vW=new RegExp("["+zJ+"]","g"),VJ="[^"+zJ+"]",hW="[^"+zJ.replace("\\.","")+"]",bW=/((?:WC+[\/:])*)/.source.replace("WC",VJ),xW=/(WCOD+)?/.source.replace("WCOD",hW),gW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",VJ),pW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",VJ),lW=new RegExp("^"+bW+xW+gW+pW+"$"),mW=["material","materials","bones","map"],b9=["__proto__","constructor","prototype"];class f${constructor(J,Q,$){let H=$||a0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,H)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,H=this._bindings[$];if(H!==void 0)H.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let H=this._targetGroup.nCachedObjects_,W=$.length;H!==W;++H)$[H].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class a0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||a0.parseTrackName(Q),this.node=a0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new a0(J,Q,$);else return new a0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(vW,"")}static parseTrackName(J){let Q=lW.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},H=$.nodeName&&$.nodeName.lastIndexOf(".");if(H!==void 0&&H!==-1){let W=$.nodeName.substring(H+1);if(mW.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,H),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let K=0;K<W.length;K++){let Z=W[K];if(Z.name===Q||Z.uuid===Q)return Z;let E=$(Z.children);if(E)return E}return null},H=$(J.children);if(H)return H}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let H=0,W=$.length;H!==W;++H)J[Q++]=$[H]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let H=0,W=$.length;H!==W;++H)$[H]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let H=0,W=$.length;H!==W;++H)$[H]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let H=0,W=$.length;H!==W;++H)$[H]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,H=Q.propertyName,W=Q.propertyIndex;if(!J)J=a0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){_0("PropertyBinding: No target node found for track: "+this.path+".");return}if(b9.includes($)||b9.includes(Q.objectIndex)||b9.includes(H)||b9.includes(W)){P0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){P0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){P0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){P0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===U){U=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){P0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){P0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){P0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){P0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let K=J[H];if(K===void 0){let U=Q.nodeName;P0("PropertyBinding: Trying to update property for track: "+U+"."+H+" but it wasn't found.",J);return}let Z=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Z=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Z=this.Versioning.MatrixWorldNeedsUpdate;let E=this.BindingType.Direct;if(W!==void 0){if(H==="morphTargetInfluences"){if(!J.geometry){P0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){P0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}if(K[W]===void 0){P0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}E=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)E=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))E=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=H;this.getValue=this.GetterByBindingType[E],this.setValue=this.SetterByBindingTypeAndVersioning[E][Z]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}a0.Composite=f$;a0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};a0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};a0.prototype.GetterByBindingType=[a0.prototype._getValue_direct,a0.prototype._getValue_array,a0.prototype._getValue_arrayElement,a0.prototype._getValue_toArray];a0.prototype.SetterByBindingTypeAndVersioning=[[a0.prototype._setValue_direct,a0.prototype._setValue_direct_setNeedsUpdate,a0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_array,a0.prototype._setValue_array_setNeedsUpdate,a0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_arrayElement,a0.prototype._setValue_arrayElement_setNeedsUpdate,a0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_fromArray,a0.prototype._setValue_fromArray_setNeedsUpdate,a0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $X=new Float32Array(1);class y${static{this.prototype.isMatrix2=!0}constructor(J,Q,$,H){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,H)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,H){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=$,W[3]=H,this}}function wJ(J,Q,$,H){let W=dW(H);switch($){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function dW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)_0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function $H(){let J=null,Q=!1,$=null,H=null;function W(K,Z){H=J.requestAnimationFrame(W),$(K,Z)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;H=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(H);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function uW(J){let Q=new WeakMap;function $(U,Y){let{array:X,usage:N}=U,q=X.byteLength,D=J.createBuffer();J.bindBuffer(Y,D),J.bufferData(Y,X,N),U.onUploadCallback();let k;if(X instanceof Float32Array)k=J.FLOAT;else if(typeof Float16Array!=="undefined"&&X instanceof Float16Array)k=J.HALF_FLOAT;else if(X instanceof Uint16Array)k=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)k=J.SHORT;else if(X instanceof Uint32Array)k=J.UNSIGNED_INT;else if(X instanceof Int32Array)k=J.INT;else if(X instanceof Int8Array)k=J.BYTE;else if(X instanceof Uint8Array)k=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)k=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:D,type:k,bytesPerElement:X.BYTES_PER_ELEMENT,version:U.version,size:q}}function H(U,Y,X){let{array:N,updateRanges:q}=Y;if(J.bindBuffer(X,U),q.length===0)J.bufferSubData(X,0,N);else{q.sort(W);let D=0;for(let k=1;k<q.length;k++){let w=q[D],R=q[k];if(R.start<=w.start+w.count+1)w.count=Math.max(w.count,R.start+R.count-w.start);else++D,q[D]=R}q.length=D+1;for(let k=0,w=q.length;k<w;k++){let R=q[k];J.bufferSubData(X,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}Y.clearUpdateRanges()}Y.onUploadCallback()}function W(U,Y){return U.start-Y.start}function K(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function Z(U){if(U.isInterleavedBufferAttribute)U=U.data;let Y=Q.get(U);if(Y)J.deleteBuffer(Y.buffer),Q.delete(U)}function E(U,Y){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let N=Q.get(U);if(!N||N.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let X=Q.get(U);if(X===void 0)Q.set(U,$(U,Y));else if(X.version<U.version){if(X.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");H(X.buffer,U,Y),X.version=U.version}}return{get:K,remove:Z,update:E}}var cW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nW=`#ifdef USE_ALPHAHASH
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
#endif`,sW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rW=`#ifdef USE_AOMAP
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
#endif`,tW=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eW=`#ifdef USE_BATCHING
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
#endif`,JK=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QK=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$K=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HK=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WK=`#ifdef USE_IRIDESCENCE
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
#endif`,KK=`#ifdef USE_BUMPMAP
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
#endif`,ZK=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,EK=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UK=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YK=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XK=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GK=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,NK=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qK=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RK=`#define PI 3.141592653589793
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
} // validated`,FK=`vec3 transformedNormal = objectNormal;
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
#endif`,DK=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OK=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MK=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kK=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LK="gl_FragColor = linearToOutputTexel( gl_FragColor );",zK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VK=`#ifdef USE_ENVMAP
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
#endif`,wK=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BK=`#ifdef USE_ENVMAP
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
#endif`,AK=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IK=`#ifdef USE_ENVMAP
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
#endif`,CK=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PK=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_K=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TK=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,SK=`#ifdef USE_GRADIENTMAP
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
}`,jK=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fK=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vK=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hK=`#ifdef USE_ANISOTROPY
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
#endif`,bK=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gK=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lK=`PhysicalMaterial material;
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
#endif`,mK=`uniform sampler2D dfgLUT;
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
}`,dK=`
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
#endif`,uK=`#if defined( RE_IndirectDiffuse )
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
#endif`,cK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nK=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sK=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iK=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oK=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aK=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JZ=`#if defined( USE_POINTS_UV )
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
#endif`,QZ=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$Z=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HZ=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WZ=`#if defined( USE_MORPHCOLORS )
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
#endif`,KZ=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZZ=`#ifdef USE_MORPHTARGETS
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
#endif`,EZ=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UZ=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YZ=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,XZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NZ=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qZ=`#ifdef USE_NORMALMAP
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
#endif`,RZ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FZ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DZ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OZ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MZ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kZ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LZ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zZ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VZ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wZ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BZ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AZ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PZ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_Z=`float getShadowMask() {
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
}`,TZ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SZ=`#ifdef USE_SKINNING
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
#endif`,jZ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fZ=`#ifdef USE_SKINNING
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
#endif`,yZ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vZ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hZ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bZ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xZ=`#ifdef USE_TRANSMISSION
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
#endif`,gZ=`#ifdef USE_TRANSMISSION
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
#endif`,pZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dZ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uZ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cZ=`uniform sampler2D t2D;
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
}`,nZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sZ=`uniform float backgroundBlurriness;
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
}`,iZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oZ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aZ=`#include <common>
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
}`,rZ=`#if DEPTH_PACKING == 3200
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
}`,tZ=`#define DISTANCE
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
}`,eZ=`#define DISTANCE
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
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$E=`uniform float scale;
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
}`,HE=`uniform vec3 diffuse;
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
}`,WE=`#include <common>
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
}`,KE=`uniform vec3 diffuse;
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
}`,ZE=`#define LAMBERT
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
}`,EE=`#define LAMBERT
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
}`,UE=`#define MATCAP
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
}`,YE=`#define MATCAP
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
}`,XE=`#define NORMAL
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
}`,GE=`#define NORMAL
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
}`,NE=`#define PHONG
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
}`,qE=`#define PHONG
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
}`,RE=`#define STANDARD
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
}`,FE=`#define STANDARD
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
}`,DE=`#define TOON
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
}`,OE=`#define TOON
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
}`,ME=`uniform float size;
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
}`,kE=`uniform vec3 diffuse;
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
}`,LE=`#include <common>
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
}`,zE=`uniform vec3 color;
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
}`,VE=`uniform float rotation;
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
}`,wE=`uniform vec3 diffuse;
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
}`,b0={alphahash_fragment:cW,alphahash_pars_fragment:nW,alphamap_fragment:sW,alphamap_pars_fragment:iW,alphatest_fragment:oW,alphatest_pars_fragment:aW,aomap_fragment:rW,aomap_pars_fragment:tW,batching_pars_vertex:eW,batching_vertex:JK,begin_vertex:QK,beginnormal_vertex:$K,bsdfs:HK,iridescence_fragment:WK,bumpmap_pars_fragment:KK,clipping_planes_fragment:ZK,clipping_planes_pars_fragment:EK,clipping_planes_pars_vertex:UK,clipping_planes_vertex:YK,color_fragment:XK,color_pars_fragment:GK,color_pars_vertex:NK,color_vertex:qK,common:RK,defaultnormal_vertex:FK,displacementmap_pars_vertex:DK,displacementmap_vertex:OK,emissivemap_fragment:MK,emissivemap_pars_fragment:kK,colorspace_fragment:LK,colorspace_pars_fragment:zK,envmap_fragment:VK,envmap_common_pars_fragment:wK,envmap_pars_fragment:BK,envmap_pars_vertex:AK,envmap_physical_pars_fragment:hK,envmap_vertex:IK,fog_vertex:CK,fog_pars_vertex:PK,fog_fragment:_K,fog_pars_fragment:TK,gradientmap_pars_fragment:SK,lightmap_pars_fragment:jK,lights_lambert_fragment:fK,lights_lambert_pars_fragment:yK,lights_pars_begin:vK,lights_toon_fragment:bK,lights_toon_pars_fragment:xK,lights_phong_fragment:gK,lights_phong_pars_fragment:pK,lights_physical_fragment:lK,lights_physical_pars_fragment:mK,lights_fragment_begin:dK,lights_fragment_maps:uK,lights_fragment_end:cK,lightprobes_pars_fragment:nK,logdepthbuf_fragment:sK,logdepthbuf_pars_fragment:iK,logdepthbuf_pars_vertex:oK,logdepthbuf_vertex:aK,map_fragment:rK,map_pars_fragment:tK,map_particle_fragment:eK,map_particle_pars_fragment:JZ,metalnessmap_fragment:QZ,metalnessmap_pars_fragment:$Z,morphinstance_vertex:HZ,morphcolor_vertex:WZ,morphnormal_vertex:KZ,morphtarget_pars_vertex:ZZ,morphtarget_vertex:EZ,normal_fragment_begin:UZ,normal_fragment_maps:YZ,normal_pars_fragment:XZ,normal_pars_vertex:GZ,normal_vertex:NZ,normalmap_pars_fragment:qZ,clearcoat_normal_fragment_begin:RZ,clearcoat_normal_fragment_maps:FZ,clearcoat_pars_fragment:DZ,iridescence_pars_fragment:OZ,opaque_fragment:MZ,packing:kZ,premultiplied_alpha_fragment:LZ,project_vertex:zZ,dithering_fragment:VZ,dithering_pars_fragment:wZ,roughnessmap_fragment:BZ,roughnessmap_pars_fragment:AZ,shadowmap_pars_fragment:IZ,shadowmap_pars_vertex:CZ,shadowmap_vertex:PZ,shadowmask_pars_fragment:_Z,skinbase_vertex:TZ,skinning_pars_vertex:SZ,skinning_vertex:jZ,skinnormal_vertex:fZ,specularmap_fragment:yZ,specularmap_pars_fragment:vZ,tonemapping_fragment:hZ,tonemapping_pars_fragment:bZ,transmission_fragment:xZ,transmission_pars_fragment:gZ,uv_pars_fragment:pZ,uv_pars_vertex:lZ,uv_vertex:mZ,worldpos_vertex:dZ,background_vert:uZ,background_frag:cZ,backgroundCube_vert:nZ,backgroundCube_frag:sZ,cube_vert:iZ,cube_frag:oZ,depth_vert:aZ,depth_frag:rZ,distance_vert:tZ,distance_frag:eZ,equirect_vert:JE,equirect_frag:QE,linedashed_vert:$E,linedashed_frag:HE,meshbasic_vert:WE,meshbasic_frag:KE,meshlambert_vert:ZE,meshlambert_frag:EE,meshmatcap_vert:UE,meshmatcap_frag:YE,meshnormal_vert:XE,meshnormal_frag:GE,meshphong_vert:NE,meshphong_frag:qE,meshphysical_vert:RE,meshphysical_frag:FE,meshtoon_vert:DE,meshtoon_frag:OE,points_vert:ME,points_frag:kE,shadow_vert:LE,shadow_frag:zE,sprite_vert:VE,sprite_frag:wE};class N1 extends u6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},H=[$,$,$,$,$,$];this.texture=new e9(H),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},H=new f8(5,5,5),W=new S7({name:"CubemapFromEquirect",uniforms:W8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:y6,blending:o7});W.uniforms.tEquirect.value=Q;let K=new S6(H,W),Z=Q.minFilter;if(Q.minFilter===T8)Q.minFilter=d6;return new W9(1,10,this).update(J,K),Q.minFilter=Z,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,H=!0){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,H);J.setRenderTarget(W)}}class CJ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new W9(1,10,null),this._boxMesh=new S6(new f8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===a7||J.mapping===b7){if(this._cubemapMaterial===null)this._cubemapMaterial=h$(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=v$(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let H=this._boxMesh,W=this._cubeCamera;H.material=$,W.renderTarget=J,W.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),W.update(this._renderer,H),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=h$(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=v$(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function X1(J,Q,$){return new N1(J,{minFilter:T8,generateMipmaps:Q,type:q7,colorSpace:u5,depthBuffer:$})}function y8(J,Q,$){return new S7({name:J,uniforms:Q,vertexShader:b0.cube_vert,fragmentShader:$,side:y6,blending:o7,depthTest:!1,depthWrite:!1})}function v$(J){return y8(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h$(J){return y8(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var BE=256,b$=256,AE=512;class HH{constructor(J){this._cubeMapGenerator=new CJ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let H=Q*9-1,W=(H<0?Math.max(H+1,0):Math.pow(2,H))/64,K=Math.min(Math.max(r8(6/W),16),BE),Z=Math.min(2*K,b$),E=2/Z,U=2/K,Y=Math.max(Math.sqrt(Math.max(W*W-U*U/3-E*E/6,0)),0.25*U);if($!==null&&$.width!==K)$.dispose(),$=null;if($===null)$=X1(K,!1,!1),$.texture.minFilter=d6;let X=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=IE();let N=this._blurMaterial.uniforms;return N.envMap.value=X.texture,N.falloff.value=-0.5/(Y*Y),N.level.value=Math.log2(X.width/Z),N.sourceSize.value=Z,N.radius.value=K>16?Math.ceil(4*Y/E):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,H=J.mapping===a7||J.mapping===b7?Q[0].width||Q[0].image.width:Q.width/8,W=Math.min(Math.max(r8(H),b$),AE);if(this._sourceTarget!==null&&this._sourceTarget.width!==W)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=X1(W,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function IE(){return y8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var N0={common:{diffuse:{value:new j0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new f0},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new f0}},envmap:{envMap:{value:null},envMapRotation:{value:new f0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new f0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new f0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new f0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new f0},normalScale:{value:new l0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new f0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new f0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new f0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new f0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new j0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new j0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0},uvTransform:{value:new f0}},sprite:{diffuse:{value:new j0(16777215)},opacity:{value:1},center:{value:new l0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new f0},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0}}},F7={basic:{uniforms:P6([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.fog]),vertexShader:b0.meshbasic_vert,fragmentShader:b0.meshbasic_frag},lambert:{uniforms:P6([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new j0(0)},envMapIntensity:{value:1}}]),vertexShader:b0.meshlambert_vert,fragmentShader:b0.meshlambert_frag},phong:{uniforms:P6([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new j0(0)},specular:{value:new j0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:b0.meshphong_vert,fragmentShader:b0.meshphong_frag},standard:{uniforms:P6([N0.common,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.roughnessmap,N0.metalnessmap,N0.fog,N0.lights,{emissive:{value:new j0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:b0.meshphysical_vert,fragmentShader:b0.meshphysical_frag},toon:{uniforms:P6([N0.common,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.gradientmap,N0.fog,N0.lights,{emissive:{value:new j0(0)}}]),vertexShader:b0.meshtoon_vert,fragmentShader:b0.meshtoon_frag},matcap:{uniforms:P6([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,{matcap:{value:null}}]),vertexShader:b0.meshmatcap_vert,fragmentShader:b0.meshmatcap_frag},points:{uniforms:P6([N0.points,N0.fog]),vertexShader:b0.points_vert,fragmentShader:b0.points_frag},dashed:{uniforms:P6([N0.common,N0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:b0.linedashed_vert,fragmentShader:b0.linedashed_frag},depth:{uniforms:P6([N0.common,N0.displacementmap]),vertexShader:b0.depth_vert,fragmentShader:b0.depth_frag},normal:{uniforms:P6([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,{opacity:{value:1}}]),vertexShader:b0.meshnormal_vert,fragmentShader:b0.meshnormal_frag},sprite:{uniforms:P6([N0.sprite,N0.fog]),vertexShader:b0.sprite_vert,fragmentShader:b0.sprite_frag},background:{uniforms:{uvTransform:{value:new f0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:b0.background_vert,fragmentShader:b0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new f0}},vertexShader:b0.backgroundCube_vert,fragmentShader:b0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:b0.cube_vert,fragmentShader:b0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:b0.equirect_vert,fragmentShader:b0.equirect_frag},distance:{uniforms:P6([N0.common,N0.displacementmap,{referencePosition:{value:new l},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:b0.distance_vert,fragmentShader:b0.distance_frag},shadow:{uniforms:P6([N0.lights,N0.fog,{color:{value:new j0(0)},opacity:{value:1}}]),vertexShader:b0.shadow_vert,fragmentShader:b0.shadow_frag}};F7.physical={uniforms:P6([F7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new f0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new f0},clearcoatNormalScale:{value:new l0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new f0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new f0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new f0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new f0},sheen:{value:0},sheenColor:{value:new j0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new f0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new f0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new f0},transmissionSamplerSize:{value:new l0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new f0},attenuationDistance:{value:0},attenuationColor:{value:new j0(0)},specularColor:{value:new j0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new f0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new f0},anisotropyVector:{value:new l0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new f0}}]),vertexShader:b0.meshphysical_vert,fragmentShader:b0.meshphysical_frag};var U1={r:0,b:0,g:0},CE=new Z6,WH=new f0;WH.set(-1,0,0,0,1,0,0,0,1);function PE(J,Q,$,H,W,K){let Z=new j0(0),E=W===!0?0:1,U,Y,X=null,N=0,q=null,D=new WeakMap,k=null;function w(C){let B=C.isScene===!0?C.background:null;if(B&&B.isTexture){let G=B.mapping;if((G===a7||G===b7||G===i8||G===o8)&&C.backgroundBlurriness>0&&B.isPMREMTexture===!1)B=R(C);else B=Q.get(B)}return B}function R(C){let B=C.background,G=D.get(C);if(G===void 0)G={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){G.texture.removeEventListener("dispose",G.onTextureDispose),G.texture=null,G.renderTarget.dispose(),G.renderTarget=null}},D.set(C,G);let L=C.backgroundBlurriness;if(G.texture!==B||G.version!==B.pmremVersion||G.blurriness!==L){let _=B.image;if(!(_&&(B.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(k===null)k=new HH(J);if(G.renderTarget=k.fromTexture(B,L,G.renderTarget),G.texture!==B){if(G.texture!==null)G.texture.removeEventListener("dispose",G.onTextureDispose);B.addEventListener("dispose",G.onTextureDispose),G.texture=B}G.version=B.pmremVersion,G.blurriness=L}return G.renderTarget.texture}function F(C){let B=!1,G=w(C);if(G===null)I(Z,E);else if(G&&G.isColor)I(G,1),B=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(L==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||B)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function A(C,B){let G=w(B);if(G&&G.isCubeTexture){if(Y===void 0)Y=new S6(new f8(1,1,1),new S7({name:"BackgroundCubeMaterial",uniforms:W8(F7.backgroundCube.uniforms),vertexShader:F7.backgroundCube.vertexShader,fragmentShader:F7.backgroundCube.fragmentShader,side:y6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Y.geometry.deleteAttribute("uv"),Y.onBeforeRender=function(L,_,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(Y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),H.update(Y);if(Y.material.uniforms.envMap.value=G,Y.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,Y.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,Y.material.uniforms.backgroundRotation.value.setFromMatrix4(CE.makeRotationFromEuler(B.backgroundRotation)).transpose(),G.isRenderTargetTexture===!1)Y.material.uniforms.backgroundRotation.value.premultiply(WH);if(Y.material.toneMapped=u0.getTransfer(G.colorSpace)!==e0,X!==G||N!==G.version||q!==J.toneMapping)Y.material.needsUpdate=!0,X=G,N=G.version,q=J.toneMapping;Y.layers.enableAll(),C.unshift(Y,Y.geometry,Y.material,0,0,null)}else if(G&&G.isTexture){if(U===void 0)U=new S6(new T7(2,2),new S7({name:"BackgroundMaterial",uniforms:W8(F7.background.uniforms),vertexShader:F7.background.vertexShader,fragmentShader:F7.background.fragmentShader,side:P8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),H.update(U);if(U.material.uniforms.t2D.value=G,U.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,U.material.toneMapped=u0.getTransfer(G.colorSpace)!==e0,G.matrixAutoUpdate===!0)G.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(G.matrix),X!==G||N!==G.version||q!==J.toneMapping)U.material.needsUpdate=!0,X=G,N=G.version,q=J.toneMapping;U.layers.enableAll(),C.unshift(U,U.geometry,U.material,0,0,null)}}function I(C,B){C.getRGB(U1,KJ(J)),$.buffers.color.setClear(U1.r,U1.g,U1.b,B,K)}function V(){if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(D=new WeakMap,k!==null)k.dispose(),k=null}return{getClearColor:function(){return Z},setClearColor:function(C,B=1){Z.set(C),E=B,I(Z,E)},getClearAlpha:function(){return E},setClearAlpha:function(C){E=C,I(Z,E)},render:F,addToRenderList:A,dispose:V}}function _E(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),H={},W=q(null),K=W,Z=!1;function E(S,p,f,v,n){let t=!1,x=N(S,v,f,p);if(K!==x)K=x,Y(K.object);if(t=D(S,v,f,n),t)k(S,v,f,n);if(n!==null)Q.update(n,J.ELEMENT_ARRAY_BUFFER);if(t||Z){if(Z=!1,V(S,p,f,v),n!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(n).buffer)}}function U(){return J.createVertexArray()}function Y(S){return J.bindVertexArray(S)}function X(S){return J.deleteVertexArray(S)}function N(S,p,f,v){let n=v.wireframe===!0,t=H[p.id];if(t===void 0)t={},H[p.id]=t;let x=S.isInstancedMesh===!0?S.id:0,J0=t[x];if(J0===void 0)J0={},t[x]=J0;let c=J0[f.id];if(c===void 0)c={},J0[f.id]=c;let r=c[n];if(r===void 0)r=q(U()),c[n]=r;return r}function q(S){let p=[],f=[],v=[];for(let n=0;n<$;n++)p[n]=0,f[n]=0,v[n]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:f,attributeDivisors:v,object:S,attributes:{},index:null}}function D(S,p,f,v){let n=K.attributes,t=p.attributes,x=0,J0=f.getAttributes();for(let c in J0)if(J0[c].location>=0){let z0=n[c],D0=t[c];if(D0===void 0){if(c==="instanceMatrix"&&S.instanceMatrix)D0=S.instanceMatrix;if(c==="instanceColor"&&S.instanceColor)D0=S.instanceColor}if(z0===void 0)return!0;if(z0.attribute!==D0)return!0;if(D0&&z0.data!==D0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==v)return!0;return!1}function k(S,p,f,v){let n={},t=p.attributes,x=0,J0=f.getAttributes();for(let c in J0)if(J0[c].location>=0){let z0=t[c];if(z0===void 0){if(c==="instanceMatrix"&&S.instanceMatrix)z0=S.instanceMatrix;if(c==="instanceColor"&&S.instanceColor)z0=S.instanceColor}let D0={};if(D0.attribute=z0,z0&&z0.data)D0.data=z0.data;n[c]=D0,x++}K.attributes=n,K.attributesNum=x,K.index=v}function w(){let S=K.newAttributes;for(let p=0,f=S.length;p<f;p++)S[p]=0}function R(S){F(S,0)}function F(S,p){let{newAttributes:f,enabledAttributes:v,attributeDivisors:n}=K;if(f[S]=1,v[S]===0)J.enableVertexAttribArray(S),v[S]=1;if(n[S]!==p)J.vertexAttribDivisor(S,p),n[S]=p}function A(){let{newAttributes:S,enabledAttributes:p}=K;for(let f=0,v=p.length;f<v;f++)if(p[f]!==S[f])J.disableVertexAttribArray(f),p[f]=0}function I(S,p,f,v,n,t,x){if(x===!0)J.vertexAttribIPointer(S,p,f,n,t);else J.vertexAttribPointer(S,p,f,v,n,t)}function V(S,p,f,v){w();let n=v.attributes,t=f.getAttributes(),x=p.defaultAttributeValues;for(let J0 in t){let c=t[J0];if(c.location>=0){let r=n[J0];if(r===void 0){if(J0==="instanceMatrix"&&S.instanceMatrix)r=S.instanceMatrix;if(J0==="instanceColor"&&S.instanceColor)r=S.instanceColor}if(r!==void 0){let{normalized:z0,itemSize:D0}=r,o=Q.get(r);if(o===void 0)continue;let{buffer:Q0,type:k0,bytesPerElement:I0}=o,C0=k0===J.INT||k0===J.UNSIGNED_INT||r.gpuType===E5;if(r.isInterleavedBufferAttribute){let L0=r.data,o0=L0.isInterleavedBuffer===!0?L0.stride:L0.itemSize,g0=r.offset;if(L0.isInstancedInterleavedBuffer||L0.isInstancedBufferAttribute){for(let v0=0;v0<c.locationSize;v0++)F(c.location+v0,L0.meshPerAttribute);if(S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=L0.meshPerAttribute*L0.count}else for(let v0=0;v0<c.locationSize;v0++)R(c.location+v0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let v0=0;v0<c.locationSize;v0++)I(c.location+v0,D0/c.locationSize,k0,z0,o0*I0,(g0+D0/c.locationSize*v0)*I0,C0)}else{if(r.isInstancedBufferAttribute){for(let L0=0;L0<c.locationSize;L0++)F(c.location+L0,r.meshPerAttribute);if(S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=r.meshPerAttribute*r.count}else for(let L0=0;L0<c.locationSize;L0++)R(c.location+L0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let L0=0;L0<c.locationSize;L0++)I(c.location+L0,D0/c.locationSize,k0,z0,D0*I0,D0/c.locationSize*L0*I0,C0)}}else if(x!==void 0){let z0=x[J0];if(z0!==void 0)switch(z0.length){case 2:J.vertexAttrib2fv(c.location,z0);break;case 3:J.vertexAttrib3fv(c.location,z0);break;case 4:J.vertexAttrib4fv(c.location,z0);break;default:J.vertexAttrib1fv(c.location,z0)}}}}A()}function C(){_();for(let S in H){let p=H[S];for(let f in p){let v=p[f];for(let n in v){let t=v[n];for(let x in t)X(t[x].object),delete t[x];delete v[n]}}delete H[S]}}function B(S){if(H[S.id]===void 0)return;let p=H[S.id];for(let f in p){let v=p[f];for(let n in v){let t=v[n];for(let x in t)X(t[x].object),delete t[x];delete v[n]}}delete H[S.id]}function G(S){for(let p in H){let f=H[p];for(let v in f){let n=f[v];if(n[S.id]===void 0)continue;let t=n[S.id];for(let x in t)X(t[x].object),delete t[x];delete n[S.id]}}}function L(S){for(let p in H){let f=H[p],v=S.isInstancedMesh===!0?S.id:0,n=f[v];if(n===void 0)continue;for(let t in n){let x=n[t];for(let J0 in x)X(x[J0].object),delete x[J0];delete n[t]}if(delete f[v],Object.keys(f).length===0)delete H[p]}}function _(){if(y(),Z=!0,K===W)return;K=W,Y(K.object)}function y(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:E,reset:_,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:B,releaseStatesOfObject:L,releaseStatesOfProgram:G,initAttributes:w,enableAttribute:R,disableUnusedAttributes:A}}function TE(J,Q,$){let H;function W(U){H=U}function K(U,Y){J.drawArrays(H,U,Y),$.update(Y,H,1)}function Z(U,Y,X){if(X===0)return;J.drawArraysInstanced(H,U,Y,X),$.update(Y,H,X)}function E(U,Y,X){if(X===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(H,U,0,Y,0,X);let q=0;for(let D=0;D<X;D++)q+=Y[D];$.update(q,H,1)}this.setMode=W,this.render=K,this.renderInstances=Z,this.renderMultiDraw=E}function SE(J,Q,$,H){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let G=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function Z(G){if(G!==I7&&H.convert(G)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function E(G){let L=G===q7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(G!==H7&&G!==N7&&!L&&H.convert(G)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(G){if(G==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";G="mediump"}if(G==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=$.precision!==void 0?$.precision:"highp",X=U(Y);if(X!==Y)_0("WebGLRenderer:",Y,"not supported, using",X,"instead."),Y=X;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)_0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)_0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=J.getParameter(J.MAX_TEXTURE_SIZE),R=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),A=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),I=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),B=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:U,textureFormatReadable:Z,textureTypeReadable:E,precision:Y,logarithmicDepthBuffer:q,reversedDepthBuffer:N,maxTextures:D,maxVertexTextures:k,maxTextureSize:w,maxCubemapSize:R,maxAttributes:F,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:V,maxSamples:C,samples:B}}function jE(J){let Q=this,$=null,H=0,W=!1,K=!1,Z=new U7,E=new f0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(N,q){let D=N.length!==0||q||H!==0||W;return W=q,H=N.length,D},this.beginShadows=function(){K=!0,X(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,q){$=X(N,q,0)},this.setState=function(N,q,D){let{clippingPlanes:k,clipIntersection:w,clipShadows:R}=N,F=J.get(N);if(!W||k===null||k.length===0||K&&!R)if(K)X(null);else Y();else{let A=K?0:H,I=A*4,V=F.clippingState||null;U.value=V,V=X(k,q,I,D);for(let C=0;C!==I;++C)V[C]=$[C];F.clippingState=V,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function Y(){if(U.value!==$)U.value=$,U.needsUpdate=H>0;Q.numPlanes=H,Q.numIntersection=0}function X(N,q,D,k){let w=N!==null?N.length:0,R=null;if(w!==0){if(R=U.value,k!==!0||R===null){let F=D+w*4,A=q.matrixWorldInverse;if(E.getNormalMatrix(A),R===null||R.length<F)R=new Float32Array(F);for(let I=0,V=D;I!==w;++I,V+=4)Z.copy(N[I]).applyMatrix4(A,E),Z.normal.toArray(R,V),R[V+3]=Z.constant}U.value=R,U.needsUpdate=!0}return Q.numPlanes=w,Q.numIntersection=0,R}}var x$=256,fE=3,yE=20,KH=256,ZH=16,vE=3,hE=new l,bE=new j0;class G1{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new CJ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,H=100,W={}){let{size:K=256,position:Z=hE}=W,E=this._renderer;this._setSize(K);let U=this._allocateTarget(),Y=this._getSourceTarget(!0);if(Q>0)Y.texture.mipmapsAutoUpdate=!1;let{autoClear:X,autoClearColor:N,autoClearDepth:q,autoClearStencil:D}=E,k=J.background;if(E.autoClear=!0,E.autoClearColor=!0,E.autoClearDepth=!0,E.autoClearStencil=!0,k===null)J.background=E.getClearColor(bE);let w=new W9($,H,Y);if(w.position.copy(Z),w.update(E,J),E.autoClear=X,E.autoClearColor=N,E.autoClearDepth=q,E.autoClearStencil=D,J.background=k,Q>0)Y.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(x$,r8(J))}_fromTexture(J,Q){if(J.mapping===a7||J.mapping===b7)this._setSize(J.image.length===0?x$:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=X1(J,!1,!1),$=Math.log2(J)-fE;for(let H=0;H<=$;H++)Q.texture.mipmaps.push({width:J>>H,height:J>>H});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=X1(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=xE(),this._integrationMaterial=gE();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,H=this._ggxMaterial.uniforms;H.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/ZH);for(let K=0;K<=$;K++){let Z=G1.lodToRoughness(K,$);if(K>$-vE)W.roughness.value=Z,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let E=Z>0?Math.log2(Q)+0.5*Math.log2(6/(KH*Math.pow(Z,4)))+0.5:0;H.roughness.value=Z,H.lodBias.value=E,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=pE();let $=this._blurMaterial,H=$.uniforms,W=this._sourceTarget;H.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,H.envMap.value=W.texture,this._cubeMapGenerator.render(J,0,$),H.envMap.value=J.texture,this._cubeMapGenerator.render(W,0,$)}}function xE(){return y8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${KH}u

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
	`)}function gE(){return y8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ZH}},`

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
	`)}function pE(){return y8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yE}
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
	`)}function lE(J){let Q=new WeakMap,$=new WeakMap,H=null;function W(q,D=!1){if(q===null||q===void 0)return null;if(D)return Z(q);return K(q)}function K(q){if(q&&q.isTexture){let D=q.mapping;if(D===i8||D===o8)if(Q.has(q)){let k=Q.get(q).texture;return E(k,q.mapping)}else{let k=q.image;if(k&&k.height>0){let w=new N1(k.height);return w.fromEquirectangularTexture(J,q),Q.set(q,w),q.addEventListener("dispose",Y),E(w.texture,q.mapping)}else return null}}return q}function Z(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let D=q.mapping,k=D===i8||D===o8,w=D===a7||D===b7;if(k||w){let R=$.get(q),F=R!==void 0?R.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==F){if(H===null)H=new G1(J);return R=k?H.fromEquirectangular(q,R):H.fromCubemap(q,R),R.texture.pmremVersion=q.pmremVersion,$.set(q,R),R.texture}else if(R!==void 0)return R.texture;else{let A=q.image;if(k&&A&&A.height>0||w&&A&&U(A)){if(H===null)H=new G1(J);return R=k?H.fromEquirectangular(q):H.fromCubemap(q),R.texture.pmremVersion=q.pmremVersion,$.set(q,R),q.addEventListener("dispose",X),R.texture}else return null}}}return q}function E(q,D){if(D===i8)q.mapping=a7;else if(D===o8)q.mapping=b7;return q}function U(q){let D=0,k=6;for(let w=0;w<k;w++)if(q[w]!==void 0)D++;return D===k}function Y(q){let D=q.target;D.removeEventListener("dispose",Y);let k=Q.get(D);if(k!==void 0)Q.delete(D),k.dispose()}function X(q){let D=q.target;D.removeEventListener("dispose",X);let k=$.get(D);if(k!==void 0)$.delete(D),k.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,H!==null)H.dispose(),H=null}return{get:W,dispose:N}}function mE(J){let Q={};function $(H){if(Q[H]!==void 0)return Q[H];let W=J.getExtension(H);return Q[H]=W,W}return{has:function(H){return $(H)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(H){let W=$(H);if(W===null)Y7("WebGLRenderer: "+H+" extension not supported.");return W}}}function dE(J,Q,$,H){let W={},K=new WeakMap,Z=new FinalizationRegistry((k)=>delete W[k]);function E(k){U(k.target)}function U(k){if(k.index!==null)Q.remove(k.index);for(let R in k.attributes)Q.remove(k.attributes[R]);k.removeEventListener("dispose",E),delete W[k.id],Z.unregister(k);let w=K.get(k);if(w)Q.remove(w),K.delete(k);if(H.releaseStatesOfGeometry(k),k.isInstancedBufferGeometry===!0)delete k._maxInstanceCount;$.memory.geometries--}function Y(k,w){if(W[w.id]!==void 0)return w;return w.addEventListener("dispose",E),W[w.id]=new WeakRef(w),Z.register(w,w.id,w),$.memory.geometries++,w}function X(k){let w=k.attributes;for(let R in w)Q.update(w[R],J.ARRAY_BUFFER)}function N(k){let w=k.index,R=k.attributes.position,F=0;if(R===void 0)return;let A=w!==null?w.count:R.count-1,V=new(R.count>=65535?r9:a9)(Math.ceil(A/3)*6,1),C=V.array;if(w!==null){let G=w.array;F=w.version;for(let L=0,_=0;L<A;L+=3){let y=G[L+0],S=G[L+1],p=G[L+2];C[_++]=y,C[_++]=S,C[_++]=S,C[_++]=p,C[_++]=p,C[_++]=y}}else{F=R.version;for(let G=0,L=0;G<A;G+=3){let _=G+0,y=G+1,S=G+2;C[L++]=_,C[L++]=y,C[L++]=y,C[L++]=S,C[L++]=S,C[L++]=_}}V.version=F;let B=K.get(k);if(B)Q.remove(B);K.set(k,V)}function q(k){let w=K.get(k);if(w){let R=k.index;if(R!==null){if(w.version<R.version)N(k)}}else N(k);return K.get(k)}function D(){for(let k in W){let w=W[k].deref();if(w!==void 0)U(w)}}return{get:Y,update:X,getWireframeAttribute:q,dispose:D}}function uE(J,Q,$){let H;function W(N){H=N}let K,Z;function E(N){K=N.type,Z=N.bytesPerElement}function U(N,q){J.drawElements(H,q,K,N*Z),$.update(q,H,1)}function Y(N,q,D){if(D===0)return;J.drawElementsInstanced(H,q,K,N*Z,D),$.update(q,H,D)}function X(N,q,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(H,q,0,K,N,0,D);let w=0;for(let R=0;R<D;R++)w+=q[R];$.update(w,H,1)}this.setMode=W,this.setIndex=E,this.render=U,this.renderInstances=Y,this.renderMultiDraw=X}function cE(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function H(K,Z,E){switch($.calls++,Z){case J.TRIANGLES:$.triangles+=E*(K/3);break;case J.LINES:$.lines+=E*(K/2);break;case J.LINE_STRIP:$.lines+=E*(K-1);break;case J.LINE_LOOP:$.lines+=E*K;break;case J.POINTS:$.points+=E*K;break;default:P0("WebGLInfo: Unknown draw mode:",Z);break}}function W(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:W,update:H}}function nE(J,Q,$){let H=new WeakMap,W=new K6;function K(Z,E,U){let Y=Z.morphTargetInfluences,X=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,N=X!==void 0?X.length:0,q=H.get(E);if(q===void 0||q.count!==N){let _=function(){G.dispose(),H.delete(E),E.removeEventListener("dispose",_)};if(q!==void 0)q.texture.dispose();let D=E.morphAttributes.position!==void 0,k=E.morphAttributes.normal!==void 0,w=E.morphAttributes.color!==void 0,R=E.morphAttributes.position||[],F=E.morphAttributes.normal||[],A=E.morphAttributes.color||[],I=0;if(D===!0)I=1;if(k===!0)I=2;if(w===!0)I=3;let V=E.attributes.position.count*I,C=1;if(V>Q.maxTextureSize)C=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let B=new Float32Array(V*C*4*N),G=new s9(B,V,C,N);G.type=N7,G.needsUpdate=!0;let L=I*4;for(let y=0;y<N;y++){let S=R[y],p=F[y],f=A[y],v=V*C*4*y;for(let n=0;n<S.count;n++){let t=n*L;if(D===!0)W.fromBufferAttribute(S,n),B[v+t+0]=W.x,B[v+t+1]=W.y,B[v+t+2]=W.z,B[v+t+3]=0;if(k===!0)W.fromBufferAttribute(p,n),B[v+t+4]=W.x,B[v+t+5]=W.y,B[v+t+6]=W.z,B[v+t+7]=0;if(w===!0)W.fromBufferAttribute(f,n),B[v+t+8]=W.x,B[v+t+9]=W.y,B[v+t+10]=W.z,B[v+t+11]=f.itemSize===4?W.w:1}}q={count:N,texture:G,size:new l0(V,C)},H.set(E,q),E.addEventListener("dispose",_)}if(Z.isInstancedMesh===!0&&Z.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",Z.morphTexture,$);else{let D=0;for(let w=0;w<Y.length;w++)D+=Y[w];let k=E.morphTargetsRelative?1:1-D;U.getUniforms().setValue(J,"morphTargetBaseInfluence",k),U.getUniforms().setValue(J,"morphTargetInfluences",Y)}U.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:K}}function sE(J,Q,$,H,W){let K=new WeakMap;function Z(Y){let X=W.render.frame,N=Y.geometry,q=Q.get(Y,N);if(K.get(q)!==X)Q.update(q),K.set(q,X);if(Y.isInstancedMesh){if(Y.hasEventListener("dispose",U)===!1)Y.addEventListener("dispose",U);if(K.get(Y)!==X){if($.update(Y.instanceMatrix,J.ARRAY_BUFFER),Y.instanceColor!==null)$.update(Y.instanceColor,J.ARRAY_BUFFER);K.set(Y,X)}}if(Y.isSkinnedMesh){let D=Y.skeleton;if(K.get(D)!==X)D.update(),K.set(D,X)}return q}function E(){K=new WeakMap}function U(Y){let X=Y.target;if(X.removeEventListener("dispose",U),H.releaseStatesOfObject(X),$.remove(X.instanceMatrix),X.instanceColor!==null)$.remove(X.instanceColor)}return{update:Z,dispose:E}}var iE={[e1]:"LINEAR_TONE_MAPPING",[J5]:"REINHARD_TONE_MAPPING",[Q5]:"CINEON_TONE_MAPPING",[$5]:"ACES_FILMIC_TONE_MAPPING",[W5]:"AGX_TONE_MAPPING",[K5]:"NEUTRAL_TONE_MAPPING",[H5]:"CUSTOM_TONE_MAPPING"};function oE(J,Q,$,H,W,K){let Z=new u6(Q,$,{type:J,depthBuffer:W,stencilBuffer:K,samples:H?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),E=null,U=null,Y=null,X=new v6;X.setAttribute("position",new R6([-1,3,0,-1,-1,0,3,-1,0],3)),X.setAttribute("uv",new R6([0,2,0,0,2,0],2));let N=new ZJ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new S6(X,N),D=new Z1(-1,1,1,-1,0,1),k=null,w=null,R=!1,F,A=null,I=[],V=!1,C=performance.now();this.setSize=function(B,G){if(Z.setSize(B,G),E!==null)E.setSize(B,G);if(U!==null)U.setSize(B,G);for(let L=0;L<I.length;L++){let _=I[L];if(_.setSize)_.setSize(B,G)}},this.setEffects=function(B){I=B,V=I.length>0&&I[0].isRenderPass===!0;let{width:G,height:L}=Z;if(I.length>0&&E===null)E=new u6(G,L,{type:q7,depthBuffer:!1,stencilBuffer:!1}),U=new u6(G,L,{type:q7,depthBuffer:!1,stencilBuffer:!1});let _=W===!0&&I.some((y)=>y.needsDepthTexture===!0);if(_!==(Z.depthTexture!==null)){if(_===!0&&Y===null){if(Y=new g7(G,L),K===!0)Y.format=C7,Y.type=r7}Z.dispose(),Z.depthTexture=_?Y:null,Z.resolveDepthBuffer=_,Z.storeMultisampledDepthBuffer=_}for(let y=0;y<I.length;y++){let S=I[y];if(S.setSize)S.setSize(G,L);if(_&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(Y)}},this.begin=function(B,G){if(R)return!1;if(B.toneMapping===G7&&I.length===0)return!1;if(A=G,G!==null){let{width:L,height:_}=G;if(Z.width!==L||Z.height!==_)this.setSize(L,_)}if(V===!1)B.setRenderTarget(Z);return F=B.toneMapping,B.toneMapping=G7,!0},this.hasRenderPass=function(){return V},this.end=function(B){B.toneMapping=F,R=!0;let G=performance.now(),L=(G-C)/1000;C=G;let _=Z,y=E;for(let S=0;S<I.length;S++){let p=I[S];if(p.enabled===!1)continue;if(p.render(B,y,_,L),p.needsSwap!==!1)_=y,y=y===E?U:E}if(k!==B.outputColorSpace||w!==B.toneMapping){if(k=B.outputColorSpace,w=B.toneMapping,N.defines={},u0.getTransfer(k)===e0)N.defines.SRGB_TRANSFER="";let S=iE[w];if(S)N.defines[S]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=_.texture,B.setRenderTarget(A),B.render(q,D),A=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){if(Z.dispose(),E!==null)E.dispose();if(U!==null)U.dispose();if(Y!==null)Y.dispose();X.dispose(),N.dispose()}}var EH=new V6,UH=new g7(1,1),YH=new J1(1),XH=new s9,GH=new $J,NH=new e9,g$=[],p$=[],l$=new Float32Array(16),m$=new Float32Array(9),d$=new Float32Array(4);function v8(J,Q,$){let H=J[0];if(H<=0||H>0)return J;let W=Q*$,K=g$[W];if(K===void 0)K=new Float32Array(W),g$[W]=K;if(Q!==0){H.toArray(K,0);for(let Z=1,E=0;Z!==Q;++Z)E+=$,J[Z].toArray(K,E)}return K}function F6(J,Q){if(J.length!==Q.length)return!1;for(let $=0,H=J.length;$<H;$++)if(J[$]!==Q[$])return!1;return!0}function D6(J,Q){for(let $=0,H=Q.length;$<H;$++)J[$]=Q[$]}function q1(J,Q){let $=p$[Q];if($===void 0)$=new Int32Array(Q),p$[Q]=$;for(let H=0;H!==Q;++H)$[H]=J.allocateTextureUnit();return $}function aE(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function rE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(F6($,Q))return;J.uniform2fv(this.addr,Q),D6($,Q)}}function tE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(F6($,Q))return;J.uniform3fv(this.addr,Q),D6($,Q)}}function eE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(F6($,Q))return;J.uniform4fv(this.addr,Q),D6($,Q)}}function JU(J,Q){let $=this.cache,H=Q.elements;if(H===void 0){if(F6($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),D6($,Q)}else{if(F6($,H))return;d$.set(H),J.uniformMatrix2fv(this.addr,!1,d$),D6($,H)}}function QU(J,Q){let $=this.cache,H=Q.elements;if(H===void 0){if(F6($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),D6($,Q)}else{if(F6($,H))return;m$.set(H),J.uniformMatrix3fv(this.addr,!1,m$),D6($,H)}}function $U(J,Q){let $=this.cache,H=Q.elements;if(H===void 0){if(F6($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),D6($,Q)}else{if(F6($,H))return;l$.set(H),J.uniformMatrix4fv(this.addr,!1,l$),D6($,H)}}function HU(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function WU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(F6($,Q))return;J.uniform2iv(this.addr,Q),D6($,Q)}}function KU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(F6($,Q))return;J.uniform3iv(this.addr,Q),D6($,Q)}}function ZU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(F6($,Q))return;J.uniform4iv(this.addr,Q),D6($,Q)}}function EU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function UU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(F6($,Q))return;J.uniform2uiv(this.addr,Q),D6($,Q)}}function YU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(F6($,Q))return;J.uniform3uiv(this.addr,Q),D6($,Q)}}function XU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(F6($,Q))return;J.uniform4uiv(this.addr,Q),D6($,Q)}}function R1(J){if(J.version===0)J.compareFunction=i5,J.needsUpdate=!0;return J}function GU(J,Q,$){let H=this.cache,W=$.allocateTextureUnit();if(H[0]!==W)J.uniform1i(this.addr,W),H[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=R1(UH);else K=EH;$.setTexture2D(Q||K,W)}function NU(J,Q,$){let H=this.cache,W=$.allocateTextureUnit();if(H[0]!==W)J.uniform1i(this.addr,W),H[0]=W;$.setTexture3D(Q||GH,W)}function qU(J,Q,$){let H=this.cache,W=$.allocateTextureUnit();if(H[0]!==W)J.uniform1i(this.addr,W),H[0]=W;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=R1(YH);else K=NH;$.setTextureCube(Q||K,W)}function RU(J,Q,$){let H=this.cache,W=$.allocateTextureUnit();if(H[0]!==W)J.uniform1i(this.addr,W),H[0]=W;$.setTexture2DArray(Q||XH,W)}function FU(J){switch(J){case 5126:return aE;case 35664:return rE;case 35665:return tE;case 35666:return eE;case 35674:return JU;case 35675:return QU;case 35676:return $U;case 5124:case 35670:return HU;case 35667:case 35671:return WU;case 35668:case 35672:return KU;case 35669:case 35673:return ZU;case 5125:return EU;case 36294:return UU;case 36295:return YU;case 36296:return XU;case 35678:case 36198:case 36298:case 36306:case 35682:return GU;case 35679:case 36299:case 36307:return NU;case 35680:case 36300:case 36308:case 36293:return qU;case 36289:case 36303:case 36311:case 36292:return RU}}function DU(J,Q){J.uniform1fv(this.addr,Q)}function OU(J,Q){let $=v8(Q,this.size,2);J.uniform2fv(this.addr,$)}function MU(J,Q){let $=v8(Q,this.size,3);J.uniform3fv(this.addr,$)}function kU(J,Q){let $=v8(Q,this.size,4);J.uniform4fv(this.addr,$)}function LU(J,Q){let $=v8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function zU(J,Q){let $=v8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function VU(J,Q){let $=v8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function wU(J,Q){J.uniform1iv(this.addr,Q)}function BU(J,Q){J.uniform2iv(this.addr,Q)}function AU(J,Q){J.uniform3iv(this.addr,Q)}function IU(J,Q){J.uniform4iv(this.addr,Q)}function CU(J,Q){J.uniform1uiv(this.addr,Q)}function PU(J,Q){J.uniform2uiv(this.addr,Q)}function _U(J,Q){J.uniform3uiv(this.addr,Q)}function TU(J,Q){J.uniform4uiv(this.addr,Q)}function SU(J,Q,$){let H=this.cache,W=Q.length,K=q1($,W);if(!F6(H,K))J.uniform1iv(this.addr,K),D6(H,K);let Z;if(this.type===J.SAMPLER_2D_SHADOW)Z=R1(UH);else Z=EH;for(let E=0;E!==W;++E)$.setTexture2D(Q[E]||Z,K[E])}function jU(J,Q,$){let H=this.cache,W=Q.length,K=q1($,W);if(!F6(H,K))J.uniform1iv(this.addr,K),D6(H,K);for(let Z=0;Z!==W;++Z)$.setTexture3D(Q[Z]||GH,K[Z])}function fU(J,Q,$){let H=this.cache,W=Q.length,K=q1($,W);if(!F6(H,K))J.uniform1iv(this.addr,K),D6(H,K);let Z;if(this.type===J.SAMPLER_CUBE_SHADOW)Z=R1(YH);else Z=NH;for(let E=0;E!==W;++E)$.setTextureCube(Q[E]||Z,K[E])}function yU(J,Q,$){let H=this.cache,W=Q.length,K=q1($,W);if(!F6(H,K))J.uniform1iv(this.addr,K),D6(H,K);for(let Z=0;Z!==W;++Z)$.setTexture2DArray(Q[Z]||XH,K[Z])}function vU(J){switch(J){case 5126:return DU;case 35664:return OU;case 35665:return MU;case 35666:return kU;case 35674:return LU;case 35675:return zU;case 35676:return VU;case 5124:case 35670:return wU;case 35667:case 35671:return BU;case 35668:case 35672:return AU;case 35669:case 35673:return IU;case 5125:return CU;case 36294:return PU;case 36295:return _U;case 36296:return TU;case 35678:case 36198:case 36298:case 36306:case 35682:return SU;case 35679:case 36299:case 36307:return jU;case 35680:case 36300:case 36308:case 36293:return fU;case 36289:case 36303:case 36311:case 36292:return yU}}class qH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=FU(Q.type)}}class RH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=vU(Q.type)}}class FH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let H=this.seq;for(let W=0,K=H.length;W!==K;++W){let Z=H[W];Z.setValue(J,Q[Z.id],$)}}}var BJ=/(\w+)(\])?(\[|\.)?/g;function u$(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function hU(J,Q,$){let H=J.name,W=H.length;BJ.lastIndex=0;while(!0){let K=BJ.exec(H),Z=BJ.lastIndex,E=K[1],U=K[2]==="]",Y=K[3];if(U)E=E|0;if(Y===void 0||Y==="["&&Z+2===W){u$($,Y===void 0?new qH(E,J,Q):new RH(E,J,Q));break}else{let N=$.map[E];if(N===void 0)N=new FH(E),u$($,N);$=N}}}class E9{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let Z=J.getActiveUniform(Q,K),E=J.getUniformLocation(Q,Z.name);hU(Z,E,this)}let H=[],W=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)H.push(K);else W.push(K);if(H.length>0)this.seq=H.concat(W)}setValue(J,Q,$,H){let W=this.map[Q];if(W!==void 0)W.setValue(J,$,H)}setOptional(J,Q,$){let H=Q[$];if(H!==void 0)this.setValue(J,$,H)}static upload(J,Q,$,H){for(let W=0,K=Q.length;W!==K;++W){let Z=Q[W],E=$[Z.id];if(E.needsUpdate!==!1)Z.setValue(J,E.value,H)}}static seqWithValue(J,Q){let $=[];for(let H=0,W=J.length;H!==W;++H){let K=J[H];if(K.id in Q)$.push(K)}return $}}function c$(J,Q,$){let H=J.createShader(Q);return J.shaderSource(H,$),J.compileShader(H),H}var bU=37297,xU=0;function gU(J,Q){let $=J.split(`
`),H=[],W=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let Z=W;Z<K;Z++){let E=Z+1;H.push(`${E===Q?">":" "} ${E}: ${$[Z]}`)}return H.join(`
`)}var n$=new f0;function pU(J){u0._getMatrix(n$,u0.workingColorSpace,J);let Q=`mat3( ${n$.elements.map(($)=>$.toFixed(4))} )`;switch(u0.getTransfer(J)){case c5:return[Q,"LinearTransferOETF"];case e0:return[Q,"sRGBTransferOETF"];default:return _0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function s$(J,Q,$){let H=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(H&&K==="")return"";let Z=/ERROR: 0:(\d+)/.exec(K);if(Z){let E=parseInt(Z[1]);return $.toUpperCase()+`

`+K+`

`+gU(J.getShaderSource(Q),E)}else return K}function lU(J,Q){let $=pU(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mU={[e1]:"Linear",[J5]:"Reinhard",[Q5]:"Cineon",[$5]:"ACESFilmic",[W5]:"AgX",[K5]:"Neutral",[H5]:"Custom"};function dU(J,Q){let $=mU[Q];if($===void 0)return _0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var Y1=new l;function uU(){u0.getLuminanceCoefficients(Y1);let J=Y1.x.toFixed(4),Q=Y1.y.toFixed(4),$=Y1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function cU(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Z9).join(`
`)}function nU(J){let Q=[];for(let $ in J){let H=J[$];if(H===!1)continue;Q.push("#define "+$+" "+H)}return Q.join(`
`)}function sU(J,Q){let $={},H=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<H;W++){let K=J.getActiveAttrib(Q,W),Z=K.name,E=1;if(K.type===J.FLOAT_MAT2)E=2;if(K.type===J.FLOAT_MAT3)E=3;if(K.type===J.FLOAT_MAT4)E=4;$[Z]={type:K.type,location:J.getAttribLocation(Q,Z),locationSize:E}}return $}function Z9(J){return J!==""}function i$(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function o$(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var iU=/^[ \t]*#include +<([\w\d./]+)>/gm;function IJ(J){return J.replace(iU,oU)}function oU(J,Q){let $=b0[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return IJ($)}var aU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a$(J){return J.replace(aU,rU)}function rU(J,Q,$,H){let W="";for(let K=parseInt(Q);K<parseInt($);K++)W+=H.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function r$(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var tU={[n8]:"SHADOWMAP_TYPE_PCF",[C8]:"SHADOWMAP_TYPE_VSM"};function eU(J){return tU[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JY={[b7]:"ENVMAP_MODE_REFRACTION"};function QY(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return JY[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $Y={[H$]:"ENVMAP_BLENDING_MULTIPLY",[W$]:"ENVMAP_BLENDING_MIX",[K$]:"ENVMAP_BLENDING_ADD"};function HY(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return $Y[J.combine]||"ENVMAP_BLENDING_NONE"}function WY(J,Q,$,H){let W=J.getContext(),K=$.defines,Z=$.vertexShader,E=$.fragmentShader,U=eU($),Y=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",X=QY($),N=HY($),q=cU($),D=nU(K),k=W.createProgram(),w,R,F=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(w=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(Z9).join(`
`),w.length>0)w+=`
`;if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(Z9).join(`
`),R.length>0)R+=`
`}else w=[r$($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Z9).join(`
`),R=[r$($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+Y:"",$.envMap?"#define "+X:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==G7?"#define TONE_MAPPING":"",$.toneMapping!==G7?b0.tonemapping_pars_fragment:"",$.toneMapping!==G7?dU("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",b0.colorspace_pars_fragment,lU("linearToOutputTexel",$.outputColorSpace),uU(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(Z9).join(`
`);if(Z=IJ(Z),Z=i$(Z,$),Z=o$(Z,$),E=IJ(E),E=i$(E,$),E=o$(E,$),Z=a$(Z),E=a$(E),$.isRawShaderMaterial!==!0)F=`#version 300 es
`,w=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,R=["#define varying in",$.glslVersion===o5?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===o5?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let A=F+w+Z,I=F+R+E,V=c$(W,W.VERTEX_SHADER,A),C=c$(W,W.FRAGMENT_SHADER,I);if(W.attachShader(k,V),W.attachShader(k,C),$.index0AttributeName!==void 0)W.bindAttribLocation(k,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)W.bindAttribLocation(k,0,"position");W.linkProgram(k);function B(y){if(J.debug.checkShaderErrors){let S=W.getProgramInfoLog(k)||"",p=W.getShaderInfoLog(V)||"",f=W.getShaderInfoLog(C)||"",v=S.trim(),n=p.trim(),t=f.trim(),x=!0,J0=!0;if(W.getProgramParameter(k,W.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,k,V,C);else{let c=s$(W,V,"vertex"),r=s$(W,C,"fragment");P0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(k,W.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+v+`
`+c+`
`+r)}else if(v!=="")_0("WebGLProgram: Program Info Log:",v);else if(n===""||t==="")J0=!1;if(J0)y.diagnostics={runnable:x,programLog:v,vertexShader:{log:n,prefix:w},fragmentShader:{log:t,prefix:R}}}W.deleteShader(V),W.deleteShader(C),G=new E9(W,k),L=sU(W,k)}let G;this.getUniforms=function(){if(G===void 0)B(this);return G};let L;this.getAttributes=function(){if(L===void 0)B(this);return L};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=W.getProgramParameter(k,bU);return _},this.destroy=function(){H.releaseStatesOfProgram(this),W.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=xU++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=V,this.fragmentShader=C,this}var KY=0;class DH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let H=this._getShaderCacheForMaterial(J);if(H.has(Q)===!1)H.add(Q),Q.usedTimes++;if(H.has($)===!1)H.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new OH(J),Q.set(J,$);return $}}class OH{constructor(J){this.id=KY++,this.code=J,this.usedTimes=0}}function ZY(J){return J===e7||J===u9||J===c9}function EY(J,Q,$,H,W,K){let Z=new i9,E=new DH,U=new Set,Y=[],X=new Map,N=H.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(G){if(U.add(G),G===0)return"uv";return`uv${G}`}function k(G,L,_,y,S,p){let f=y.fog,v=S.geometry,n=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?y.environment:null,t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,x=Q.get(G.envMap||n,t),J0=q[G.type],c=H.precision;if(G.precision!==null){if(c=H.getMaxPrecision(G.precision),c!==G.precision)_0("WebGLProgram.getParameters:",G.precision,"not supported, using",c,"instead.")}let r=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,z0=r!==void 0?r.length:0,D0=0;if(v.morphAttributes.position!==void 0)D0=1;if(v.morphAttributes.normal!==void 0)D0=2;if(v.morphAttributes.color!==void 0)D0=3;let o,Q0,k0,I0;if(J0){let G0=F7[J0];o=G0.vertexShader,Q0=G0.fragmentShader}else{o=G.vertexShader,Q0=G.fragmentShader;let G0=E.getVertexShaderStage(G),x0=E.getFragmentShaderStage(G);E.update(G,G0,x0),k0=G0.id,I0=x0.id}let C0=J.getRenderTarget(),L0=J.state.buffers.depth.getReversed(),o0=S.isInstancedMesh===!0,g0=S.isBatchedMesh===!0,v0=!!G.map,H6=!!G.matcap,n0=!!x,U6=n0&&x.isPMREMTexture===!0,X6=!!G.aoMap,L6=!!G.lightMap,i6=!!G.bumpMap&&G.wireframe===!1,Y6=!!G.normalMap,z6=!!G.displacementMap,h6=!!G.emissiveMap,_6=!!G.metalnessMap,o6=!!G.roughnessMap,j=G.anisotropy>0,a6=G.clearcoat>0,r0=G.diffuseRoughness>0,M6=G.dispersion>0,Y0=G.retroreflectivity>0,J6=G.iridescence>0,T0=G.sheen>0,y0=G.transmission>0,w6=j&&!!G.anisotropyMap,z=a6&&!!G.clearcoatMap,O=a6&&!!G.clearcoatNormalMap,h=a6&&!!G.clearcoatRoughnessMap,e=r0&&!!G.diffuseRoughnessMap,i=J6&&!!G.iridescenceMap,H0=J6&&!!G.iridescenceThicknessMap,Z0=T0&&!!G.sheenColorMap,d=T0&&!!G.sheenRoughnessMap,s=!!G.specularMap,K0=!!G.specularColorMap,B0=!!G.specularIntensityMap,P=y0&&!!G.transmissionMap,u=y0&&!!G.thicknessMap,a=!!G.gradientMap,$0=!!G.alphaMap,X0=G.alphaTest>0,q0=!!G.alphaHash,F0=!!G.extensions,W0=G7;if(G.toneMapped){if(C0===null||C0.isXRRenderTarget===!0)W0=J.toneMapping}let h0=U6?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,w0={shaderID:J0,shaderType:G.type,shaderName:G.name,vertexShader:o,fragmentShader:Q0,defines:G.defines,customVertexShaderID:k0,customFragmentShaderID:I0,isRawShaderMaterial:G.isRawShaderMaterial===!0,glslVersion:G.glslVersion,precision:c,batching:g0,batchingColor:g0&&S._colorsTexture!==null,instancing:o0,instancingColor:o0&&S.instanceColor!==null,instancingMorph:o0&&S.morphTexture!==null,outputColorSpace:C0===null?J.outputColorSpace:C0.isXRRenderTarget===!0?C0.texture.colorSpace:u0.workingColorSpace,alphaToCoverage:!!G.alphaToCoverage,map:v0,matcap:H6,envMap:n0,envMapMode:n0&&x.mapping,envMapPMREM:U6,envMapMaxLod:U6?h0.length-1:null,envMapSize:U6?h0[0].width:null,aoMap:X6,lightMap:L6,bumpMap:i6,normalMap:Y6,displacementMap:z6,emissiveMap:h6,normalMapObjectSpace:Y6&&G.normalMapType===D$,normalMapTangentSpace:Y6&&G.normalMapType===d5,packedNormalMap:Y6&&G.normalMapType===d5&&ZY(G.normalMap.format),metalnessMap:_6,roughnessMap:o6,anisotropy:j,anisotropyMap:w6,clearcoat:a6,clearcoatMap:z,clearcoatNormalMap:O,clearcoatRoughnessMap:h,diffuseRoughness:r0,diffuseRoughnessMap:e,dispersion:M6,retroreflection:Y0,iridescence:J6,iridescenceMap:i,iridescenceThicknessMap:H0,sheen:T0,sheenColorMap:Z0,sheenRoughnessMap:d,specularMap:s,specularColorMap:K0,specularIntensityMap:B0,transmission:y0,transmissionMap:P,thicknessMap:u,gradientMap:a,opaque:G.transparent===!1&&G.blending===s8&&G.alphaToCoverage===!1,alphaMap:$0,alphaTest:X0,alphaHash:q0,combine:G.combine,mapUv:v0&&D(G.map.channel),aoMapUv:X6&&D(G.aoMap.channel),lightMapUv:L6&&D(G.lightMap.channel),bumpMapUv:i6&&D(G.bumpMap.channel),normalMapUv:Y6&&D(G.normalMap.channel),displacementMapUv:z6&&D(G.displacementMap.channel),emissiveMapUv:h6&&D(G.emissiveMap.channel),metalnessMapUv:_6&&D(G.metalnessMap.channel),roughnessMapUv:o6&&D(G.roughnessMap.channel),anisotropyMapUv:w6&&D(G.anisotropyMap.channel),clearcoatMapUv:z&&D(G.clearcoatMap.channel),clearcoatNormalMapUv:O&&D(G.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&D(G.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&D(G.diffuseRoughnessMap.channel),iridescenceMapUv:i&&D(G.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&D(G.iridescenceThicknessMap.channel),sheenColorMapUv:Z0&&D(G.sheenColorMap.channel),sheenRoughnessMapUv:d&&D(G.sheenRoughnessMap.channel),specularMapUv:s&&D(G.specularMap.channel),specularColorMapUv:K0&&D(G.specularColorMap.channel),specularIntensityMapUv:B0&&D(G.specularIntensityMap.channel),transmissionMapUv:P&&D(G.transmissionMap.channel),thicknessMapUv:u&&D(G.thicknessMap.channel),alphaMapUv:$0&&D(G.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(Y6||j),vertexNormals:!!v.attributes.normal,vertexColors:G.vertexColors,vertexAlphas:G.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!v.attributes.uv&&(v0||$0),fog:!!f,useFog:G.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:G.wireframe===!1&&(G.flatShading===!0||v.attributes.normal===void 0&&Y6===!1&&(G.isMeshLambertMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isMeshPhysicalMaterial)),sizeAttenuation:G.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:L0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:z0,morphTextureStride:D0,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:p.filter((G0)=>G0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:G.dithering,shadowMapEnabled:J.shadowMap.enabled&&_.length>0,shadowMapType:J.shadowMap.type,toneMapping:W0,decodeVideoTexture:v0&&G.map.isVideoTexture===!0&&u0.getTransfer(G.map.colorSpace)===e0,decodeVideoTextureEmissive:h6&&G.emissiveMap.isVideoTexture===!0&&u0.getTransfer(G.emissiveMap.colorSpace)===e0,premultipliedAlpha:G.premultipliedAlpha,doubleSided:G.side===X7,flipSided:G.side===y6,useDepthPacking:G.depthPacking>=0,depthPacking:G.depthPacking||0,index0AttributeName:G.index0AttributeName,extensionClipCullDistance:F0&&G.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F0&&G.extensions.multiDraw===!0||g0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:G.customProgramCacheKey()};return w0.vertexUv1s=U.has(1),w0.vertexUv2s=U.has(2),w0.vertexUv3s=U.has(3),U.clear(),w0}function w(G){let L=[];if(G.shaderID)L.push(G.shaderID);else L.push(G.customVertexShaderID),L.push(G.customFragmentShaderID);if(G.defines!==void 0)for(let _ in G.defines)L.push(_),L.push(G.defines[_]);if(G.isRawShaderMaterial===!1)R(L,G),F(L,G);return L.push(G.customProgramCacheKey),L.join()}function R(G,L){G.push(L.precision),G.push(L.outputColorSpace),G.push(L.envMapMode),G.push(L.envMapPMREM),G.push(L.envMapMaxLod),G.push(L.envMapSize),G.push(L.mapUv),G.push(L.alphaMapUv),G.push(L.lightMapUv),G.push(L.aoMapUv),G.push(L.bumpMapUv),G.push(L.normalMapUv),G.push(L.displacementMapUv),G.push(L.emissiveMapUv),G.push(L.metalnessMapUv),G.push(L.roughnessMapUv),G.push(L.anisotropyMapUv),G.push(L.clearcoatMapUv),G.push(L.clearcoatNormalMapUv),G.push(L.clearcoatRoughnessMapUv),G.push(L.diffuseRoughnessMapUv),G.push(L.iridescenceMapUv),G.push(L.iridescenceThicknessMapUv),G.push(L.sheenColorMapUv),G.push(L.sheenRoughnessMapUv),G.push(L.specularMapUv),G.push(L.specularColorMapUv),G.push(L.specularIntensityMapUv),G.push(L.transmissionMapUv),G.push(L.thicknessMapUv),G.push(L.combine),G.push(L.fogExp2),G.push(L.sizeAttenuation),G.push(L.morphTargetsCount),G.push(L.numSunLights),G.push(L.numDirLights),G.push(L.numPointLights),G.push(L.numSpotLights),G.push(L.numSpotLightMaps),G.push(L.numHemiLights),G.push(L.numRectAreaLights),G.push(L.numSunLightShadows),G.push(L.numDirLightShadows),G.push(L.numPointLightShadows),G.push(L.numSpotLightShadows),G.push(L.numSpotLightShadowsWithMaps),G.push(L.numLightProbeGrids),G.push(L.shadowMapType),G.push(L.toneMapping),G.push(L.numClippingPlanes),G.push(L.numClipIntersection),G.push(L.depthPacking)}function F(G,L){if(Z.disableAll(),L.instancing)Z.enable(0);if(L.instancingColor)Z.enable(1);if(L.instancingMorph)Z.enable(2);if(L.matcap)Z.enable(3);if(L.envMap)Z.enable(4);if(L.normalMapObjectSpace)Z.enable(5);if(L.normalMapTangentSpace)Z.enable(6);if(L.clearcoat)Z.enable(7);if(L.iridescence)Z.enable(8);if(L.alphaTest)Z.enable(9);if(L.vertexColors)Z.enable(10);if(L.vertexAlphas)Z.enable(11);if(L.vertexUv1s)Z.enable(12);if(L.vertexUv2s)Z.enable(13);if(L.vertexUv3s)Z.enable(14);if(L.vertexTangents)Z.enable(15);if(L.anisotropy)Z.enable(16);if(L.alphaHash)Z.enable(17);if(L.batching)Z.enable(18);if(L.dispersion)Z.enable(19);if(L.retroreflection)Z.enable(24);if(L.diffuseRoughness)Z.enable(25);if(L.batchingColor)Z.enable(20);if(L.gradientMap)Z.enable(21);if(L.packedNormalMap)Z.enable(22);if(L.vertexNormals)Z.enable(23);if(G.push(Z.mask),Z.disableAll(),L.fog)Z.enable(0);if(L.useFog)Z.enable(1);if(L.flatShading)Z.enable(2);if(L.logarithmicDepthBuffer)Z.enable(3);if(L.reversedDepthBuffer)Z.enable(4);if(L.skinning)Z.enable(5);if(L.morphTargets)Z.enable(6);if(L.morphNormals)Z.enable(7);if(L.morphColors)Z.enable(8);if(L.premultipliedAlpha)Z.enable(9);if(L.shadowMapEnabled)Z.enable(10);if(L.doubleSided)Z.enable(11);if(L.flipSided)Z.enable(12);if(L.useDepthPacking)Z.enable(13);if(L.dithering)Z.enable(14);if(L.transmission)Z.enable(15);if(L.sheen)Z.enable(16);if(L.opaque)Z.enable(17);if(L.pointsUvs)Z.enable(18);if(L.decodeVideoTexture)Z.enable(19);if(L.decodeVideoTextureEmissive)Z.enable(20);if(L.alphaToCoverage)Z.enable(21);if(L.numLightProbeGrids>0)Z.enable(22);if(L.hasPositionAttribute)Z.enable(23);G.push(Z.mask)}function A(G){let L=q[G.type],_;if(L){let y=F7[L];_=_$.clone(y.uniforms)}else _=G.uniforms;return _}function I(G,L){let _=X.get(L);if(_!==void 0)++_.usedTimes;else _=new WY(J,L,G,W),Y.push(_),X.set(L,_);return _}function V(G){if(--G.usedTimes===0){let L=Y.indexOf(G);Y[L]=Y[Y.length-1],Y.pop(),X.delete(G.cacheKey),G.destroy()}}function C(G){E.remove(G)}function B(){E.dispose()}return{getParameters:k,getProgramCacheKey:w,getUniforms:A,acquireProgram:I,releaseProgram:V,releaseShaderCache:C,programs:Y,dispose:B}}function UY(){let J=new WeakMap;function Q(Z){return J.has(Z)}function $(Z){let E=J.get(Z);if(E===void 0)E={},J.set(Z,E);return E}function H(Z){J.delete(Z)}function W(Z,E,U){J.get(Z)[E]=U}function K(){J=new WeakMap}return{has:Q,get:$,remove:H,update:W,dispose:K}}function YY(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function t$(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function e$(){let J=[],Q=0,$=[],H=[],W=[];function K(){Q=0,$.length=0,H.length=0,W.length=0}function Z(q){let D=0;if(q.isInstancedMesh)D+=2;if(q.isSkinnedMesh)D+=1;return D}function E(q,D,k,w,R,F){let A=J[Q];if(A===void 0)A={id:q.id,object:q,geometry:D,material:k,materialVariant:Z(q),groupOrder:w,renderOrder:q.renderOrder,z:R,group:F},J[Q]=A;else A.id=q.id,A.object=q,A.geometry=D,A.material=k,A.materialVariant=Z(q),A.groupOrder=w,A.renderOrder=q.renderOrder,A.z=R,A.group=F;return Q++,A}function U(q,D,k,w,R,F,A){if(A.reversedDepth===!0)R=-R;let I=E(q,D,k,w,R,F);if(k.transmission>0)H.push(I);else if(k.transparent===!0)W.push(I);else $.push(I)}function Y(q,D,k,w,R,F){let A=E(q,D,k,w,R,F);if(k.transmission>0)H.unshift(A);else if(k.transparent===!0)W.unshift(A);else $.unshift(A)}function X(q,D){if($.length>1)$.sort(q||YY);if(H.length>1)H.sort(D||t$);if(W.length>1)W.sort(D||t$)}function N(){for(let q=Q,D=J.length;q<D;q++){let k=J[q];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:$,transmissive:H,transparent:W,init:K,push:U,unshift:Y,finish:N,sort:X}}function XY(){let J=new WeakMap;function Q(H,W){let K=J.get(H),Z;if(K===void 0)Z=new e$,J.set(H,[Z]);else if(W>=K.length)Z=new e$,K.push(Z);else Z=K[W];return Z}function $(){J=new WeakMap}return{get:Q,dispose:$}}function GY(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new l,color:new j0};break;case"SpotLight":$={position:new l,direction:new l,color:new j0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new l,color:new j0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new l,skyColor:new j0,groundColor:new j0};break;case"RectAreaLight":$={color:new j0,position:new l,halfWidth:new l,halfHeight:new l};break}return J[Q.id]=$,$}}}function NY(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var qY=0;function RY(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function FY(J){let Q=new GY,$=NY(),H={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},W=new l,K=new Z6,Z=new Z6;function E(Y){let X=0,N=0,q=0,D=0,k=0,w=0,R=0,F=0,A=0,I=0,V=0,C=0,B=0,G=0,L=0,_=0;Y.sort(RY);for(let S=0,p=Y.length;S<p;S++){let f=Y[S],v=f.color,n=f.intensity,t=f.distance,x=null;if(f.shadow&&f.shadow.map)if(f.shadow.map.texture.format===e7)x=f.shadow.map.texture;else x=f.shadow.map.depthTexture||f.shadow.map.texture;if(f.isAmbientLight)X+=v.r*n,N+=v.g*n,q+=v.b*n;else if(f.isSunLight){let J0=Q.get(f);if(J0.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),H.sunShadow[k]=r,H.sunShadowMap[k]=x;let z0=c.getViewportCount();for(let D0=0;D0<z0;D0++)H.sunShadowMatrix[w+D0]=c.getMatrix(D0),H.sunShadowCascade[w+D0]=c._cascadeData[D0];w+=z0,k++}H.sun[D]=J0,D++}else if(f.isDirectionalLight){let J0=Q.get(f);if(J0.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,H.directionalShadow[R]=r,H.directionalShadowMap[R]=x,H.directionalShadowMatrix[R]=f.shadow.matrix,C++}H.directional[R]=J0,R++}else if(f.isSpotLight){let J0=Q.get(f);J0.position.setFromMatrixPosition(f.matrixWorld),J0.color.copy(v).multiplyScalar(n),J0.distance=t,J0.coneCos=Math.cos(f.angle),J0.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),J0.decay=f.decay,H.spot[A]=J0;let c=f.shadow;if(f.map){if(H.spotLightMap[L]=f.map,L++,c.updateMatrices(f),f.castShadow)_++}if(H.spotLightMatrix[A]=c.matrix,f.castShadow){let r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,H.spotShadow[A]=r,H.spotShadowMap[A]=x,G++}A++}else if(f.isRectAreaLight){let J0=Q.get(f);J0.color.copy(v).multiplyScalar(n),J0.halfWidth.set(f.width*0.5,0,0),J0.halfHeight.set(0,f.height*0.5,0),H.rectArea[I]=J0,I++}else if(f.isPointLight){let J0=Q.get(f);if(J0.color.copy(f.color).multiplyScalar(f.intensity),J0.distance=f.distance,J0.decay=f.decay,f.castShadow){let c=f.shadow,r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,r.shadowCameraNear=c.camera.near,r.shadowCameraFar=c.camera.far,H.pointShadow[F]=r,H.pointShadowMap[F]=x,H.pointShadowMatrix[F]=f.shadow.matrix,B++}H.point[F]=J0,F++}else if(f.isHemisphereLight){let J0=Q.get(f);J0.skyColor.copy(f.color).multiplyScalar(n),J0.groundColor.copy(f.groundColor).multiplyScalar(n),H.hemi[V]=J0,V++}}if(I>0)if(J.has("OES_texture_float_linear")===!0)H.rectAreaLTC1=N0.LTC_FLOAT_1,H.rectAreaLTC2=N0.LTC_FLOAT_2;else H.rectAreaLTC1=N0.LTC_HALF_1,H.rectAreaLTC2=N0.LTC_HALF_2;H.ambient[0]=X,H.ambient[1]=N,H.ambient[2]=q;let y=H.hash;if(y.sunLength!==D||y.directionalLength!==R||y.pointLength!==F||y.spotLength!==A||y.rectAreaLength!==I||y.hemiLength!==V||y.numSunShadows!==k||y.numDirectionalShadows!==C||y.numPointShadows!==B||y.numSpotShadows!==G||y.numSpotMaps!==L)H.sun.length=D,H.directional.length=R,H.spot.length=A,H.rectArea.length=I,H.point.length=F,H.hemi.length=V,H.sunShadow.length=k,H.sunShadowMap.length=k,H.sunShadowMatrix.length=w,H.sunShadowCascade.length=w,H.directionalShadow.length=C,H.directionalShadowMap.length=C,H.directionalShadowMatrix.length=C,H.pointShadow.length=B,H.pointShadowMap.length=B,H.pointShadowMatrix.length=B,H.spotShadow.length=G,H.spotShadowMap.length=G,H.spotLightMatrix.length=G+L-_,H.spotLightMap.length=L,H.numSpotLightShadowsWithMaps=_,y.sunLength=D,y.directionalLength=R,y.pointLength=F,y.spotLength=A,y.rectAreaLength=I,y.hemiLength=V,y.numSunShadows=k,y.numDirectionalShadows=C,y.numPointShadows=B,y.numSpotShadows=G,y.numSpotMaps=L,H.version=qY++}function U(Y,X){let N=0,q=0,D=0,k=0,w=0,R=0,F=X.matrixWorldInverse;for(let A=0,I=Y.length;A<I;A++){let V=Y[A];if(V.isSunLight){let C=H.sun[N];C.direction.setFromMatrixPosition(V.matrixWorld),C.direction.transformDirection(F),N++}else if(V.isDirectionalLight){let C=H.directional[q];C.direction.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(V.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(F),q++}else if(V.isSpotLight){let C=H.spot[k];C.position.setFromMatrixPosition(V.matrixWorld),C.position.applyMatrix4(F),C.direction.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(V.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(F),k++}else if(V.isRectAreaLight){let C=H.rectArea[w];C.position.setFromMatrixPosition(V.matrixWorld),C.position.applyMatrix4(F),Z.identity(),K.copy(V.matrixWorld),K.premultiply(F),Z.extractRotation(K),C.halfWidth.set(V.width*0.5,0,0),C.halfHeight.set(0,V.height*0.5,0),C.halfWidth.applyMatrix4(Z),C.halfHeight.applyMatrix4(Z),w++}else if(V.isPointLight){let C=H.point[D];C.position.setFromMatrixPosition(V.matrixWorld),C.position.applyMatrix4(F),D++}else if(V.isHemisphereLight){let C=H.hemi[R];C.direction.setFromMatrixPosition(V.matrixWorld),C.direction.transformDirection(F),R++}}}return{setup:E,setupView:U,state:H}}function JH(J){let Q=new FY(J),$=[],H=[],W=[];function K(N){X.camera=N,$.length=0,H.length=0,W.length=0}function Z(N){if(N.isLightProbeGrid)W.push(N);else $.push(N)}function E(N){H.push(N)}function U(){Q.setup($),W.sort((N,q)=>N.priority-q.priority||N.id-q.id)}function Y(N){Q.setupView($,N)}let X={lightsArray:$,shadowsArray:H,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:X,setupLights:U,setupLightsView:Y,pushLight:Z,pushShadow:E}}function DY(J){let Q=new WeakMap;function $(W,K=0){let Z=Q.get(W),E;if(Z===void 0)E=new JH(J),Q.set(W,[E]);else if(K>=Z.length)E=new JH(J),Z.push(E);else E=Z[K];return E}function H(){Q=new WeakMap}return{get:$,dispose:H}}var OY=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MY=`uniform sampler2D shadow_pass;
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
}`,kY=[new l(1,0,0),new l(-1,0,0),new l(0,1,0),new l(0,-1,0),new l(0,0,1),new l(0,0,-1)],LY=[new l(0,-1,0),new l(0,-1,0),new l(0,0,1),new l(0,0,-1),new l(0,-1,0),new l(0,-1,0)],QH=new Z6,K9=new l,AJ=new l;function zY(J,Q,$){let H=new i7,W=new l0,K=new l0,Z=new K6,E=new EJ,U=new UJ,Y={},X=$.maxTextureSize,N={[P8]:y6,[y6]:P8,[X7]:X7},q=new S7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new l0},radius:{value:4}},vertexShader:OY,fragmentShader:MY}),D=q.clone();D.defines.HORIZONTAL_PASS=1;let k=new v6;k.setAttribute("position",new B7(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let w=new S6(k,q),R=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n8;let F=this.type;this.render=function(B,G,L){if(R.enabled===!1)return;if(R.autoUpdate===!1&&R.needsUpdate===!1)return;if(B.length===0)return;if(this.type===_Q)_0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=n8;let _=J.getRenderTarget(),y=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(o7),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let f=F!==this.type;if(f)G.traverse(function(v){if(v.material)if(Array.isArray(v.material))v.material.forEach((n)=>n.needsUpdate=!0);else v.material.needsUpdate=!0});for(let v=0,n=B.length;v<n;v++){let t=B[v],x=t.shadow;if(x===void 0){_0("WebGLShadowMap:",t,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;W.copy(x.mapSize);let J0=x.getFrameExtents();if(W.multiply(J0),K.copy(x.mapSize),W.x>X||W.y>X){if(W.x>X)K.x=Math.floor(X/J0.x),W.x=K.x*J0.x,x.mapSize.x=K.x;if(W.y>X)K.y=Math.floor(X/J0.y),W.y=K.y*J0.y,x.mapSize.y=K.y}let c=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=c,x.map===null||f===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===C8){if(t.isPointLight){_0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new u6(W.x,W.y,{format:e7,type:q7,minFilter:d6,magFilter:d6,generateMipmaps:!1}),x.map.texture.name=t.name+".shadowMap",x.map.depthTexture=new g7(W.x,W.y,N7),x.map.depthTexture.name=t.name+".shadowMapDepth",x.map.depthTexture.format=t7,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=g6,x.map.depthTexture.magFilter=g6}else{if(t.isPointLight)x.map=new N1(W.x),x.map.depthTexture=new J1(W.x,x7);else x.map=new u6(W.x,W.y),x.map.depthTexture=new g7(W.x,W.y,x7);if(x.map.depthTexture.name=t.name+".shadowMap",x.map.depthTexture.format=t7,this.type===n8)x.map.depthTexture.compareFunction=c?s5:n5,x.map.depthTexture.minFilter=d6,x.map.depthTexture.magFilter=d6;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=g6,x.map.depthTexture.magFilter=g6}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==W.x||x.map.height!==W.y))x.map.setSize(W.x,W.y);let r=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(t.isPointLight!==!0)x.updateMatrices(t,L);let z0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:L.layers;for(let D0=0;D0<r;D0++){let o=x.getCamera(D0);if(t.isPointLight){let{camera:Q0,matrix:k0}=x,I0=t.distance||Q0.far;if(I0!==Q0.far)Q0.far=I0,Q0.updateProjectionMatrix();K9.setFromMatrixPosition(t.matrixWorld),Q0.position.copy(K9),AJ.copy(Q0.position),AJ.add(kY[D0]),Q0.up.copy(LY[D0]),Q0.lookAt(AJ),Q0.updateMatrixWorld(),k0.makeTranslation(-K9.x,-K9.y,-K9.z),QH.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(QH,Q0.coordinateSystem,Q0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,D0),J.clear();else{if(D0===0)J.setRenderTarget(x.map),J.clear();let Q0=x.getViewport(D0);Z.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),p.viewport(Z)}H=x.getFrustum(D0),V(G,L,o,t,z0,this.type)}if(x.isPointLightShadow!==!0&&this.type===C8)A(x,L);x.needsUpdate=!1}F=this.type,R.needsUpdate=!1,J.setRenderTarget(_,y,S)};function A(B,G){let L=Q.update(w);if(q.defines.VSM_SAMPLES!==B.blurSamples)q.defines.VSM_SAMPLES=B.blurSamples,D.defines.VSM_SAMPLES=B.blurSamples,q.needsUpdate=!0,D.needsUpdate=!0;if(B.mapPass===null)B.mapPass=new u6(W.x,W.y,{format:e7,type:q7});else if(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)B.mapPass.setSize(B.map.width,B.map.height);q.uniforms.shadow_pass.value=B.map.depthTexture,q.uniforms.resolution.value.set(B.map.width,B.map.height),q.uniforms.radius.value=B.radius,J.setRenderTarget(B.mapPass),J.clear(),J.renderBufferDirect(G,null,L,q,w,null),D.uniforms.shadow_pass.value=B.mapPass.texture,D.uniforms.resolution.value.set(B.map.width,B.map.height),D.uniforms.radius.value=B.radius,J.setRenderTarget(B.map),J.clear(),J.renderBufferDirect(G,null,L,D,w,null)}function I(B,G,L,_){let y=null,S=L.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(S!==void 0)y=S;else if(y=L.isPointLight===!0?U:E,J.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let p=y.uuid,f=G.uuid,v=Y[p];if(v===void 0)v={},Y[p]=v;let n=v[f];if(n===void 0)n=y.clone(),v[f]=n,G.addEventListener("dispose",C);y=n}if(y.visible=G.visible,y.wireframe=G.wireframe,_===C8)y.side=G.shadowSide!==null?G.shadowSide:G.side;else y.side=G.shadowSide!==null?G.shadowSide:N[G.side];if(y.alphaMap=G.alphaMap,y.alphaTest=G.alphaToCoverage===!0?0.5:G.alphaTest,y.map=G.map,y.clipShadows=G.clipShadows,y.clippingPlanes=G.clippingPlanes,y.clipIntersection=G.clipIntersection,y.displacementMap=G.displacementMap,y.displacementScale=G.displacementScale,y.displacementBias=G.displacementBias,y.wireframeLinewidth=G.wireframeLinewidth,y.linewidth=G.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let p=J.properties.get(y);p.light=L}return y}function V(B,G,L,_,y,S){if(B.visible===!1)return;if(B.layers.test(y)&&(B.isMesh||B.isLine||B.isPoints)){if((B.castShadow||B.receiveShadow&&S===C8)&&(!B.frustumCulled||B.intersectsFrustum(H))){B.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,B.matrixWorld);let v=Q.update(B),n=B.material;if(Array.isArray(n)){let t=v.groups;for(let x=0,J0=t.length;x<J0;x++){let c=t[x],r=n[c.materialIndex];if(r&&r.visible){let z0=I(B,r,_,S);B.onBeforeShadow(J,B,G,L,v,z0,c),J.renderBufferDirect(L,null,v,z0,B,c),B.onAfterShadow(J,B,G,L,v,z0,c)}}}else if(n.visible){let t=I(B,n,_,S);B.onBeforeShadow(J,B,G,L,v,t,null),J.renderBufferDirect(L,null,v,t,B,null),B.onAfterShadow(J,B,G,L,v,t,null)}}}let f=B.children;for(let v=0,n=f.length;v<n;v++)V(f[v],G,L,_,y,S)}function C(B){B.target.removeEventListener("dispose",C);for(let L in Y){let _=Y[L],y=B.target.uuid;if(y in _)_[y].dispose(),delete _[y]}}}function VY(J,Q){function $(){let P=!1,u=new K6,a=null,$0=new K6(0,0,0,0);return{setMask:function(X0){if(a!==X0&&!P)J.colorMask(X0,X0,X0,X0),a=X0},setLocked:function(X0){P=X0},setClear:function(X0,q0,F0,W0,h0){if(h0===!0)X0*=W0,q0*=W0,F0*=W0;if(u.set(X0,q0,F0,W0),$0.equals(u)===!1)J.clearColor(X0,q0,F0,W0),$0.copy(u)},reset:function(){P=!1,a=null,$0.set(-1,0,0,0)}}}function H(){let P=!1,u=!1,a=null,$0=null,X0=null;return{setReversed:function(q0){if(u!==q0){let F0=Q.get("EXT_clip_control");if(q0)F0.clipControlEXT(F0.LOWER_LEFT_EXT,F0.ZERO_TO_ONE_EXT);else F0.clipControlEXT(F0.LOWER_LEFT_EXT,F0.NEGATIVE_ONE_TO_ONE_EXT);u=q0;let W0=X0;X0=null,this.setClear(W0)}},getReversed:function(){return u},setTest:function(q0){if(q0)L0(J.DEPTH_TEST);else o0(J.DEPTH_TEST)},setMask:function(q0){if(a!==q0&&!P)J.depthMask(q0),a=q0},setFunc:function(q0){if(u)q0=A$[q0];if($0!==q0){switch(q0){case aQ:J.depthFunc(J.NEVER);break;case rQ:J.depthFunc(J.ALWAYS);break;case tQ:J.depthFunc(J.LESS);break;case t1:J.depthFunc(J.LEQUAL);break;case eQ:J.depthFunc(J.EQUAL);break;case J$:J.depthFunc(J.GEQUAL);break;case Q$:J.depthFunc(J.GREATER);break;case $$:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}$0=q0}},setLocked:function(q0){P=q0},setClear:function(q0){if(X0!==q0){if(X0=q0,u)q0=1-q0;J.clearDepth(q0)}},reset:function(){P=!1,a=null,$0=null,X0=null,u=!1}}}function W(){let P=!1,u=null,a=null,$0=null,X0=null,q0=null,F0=null,W0=null,h0=null;return{setTest:function(w0){if(!P)if(w0)L0(J.STENCIL_TEST);else o0(J.STENCIL_TEST)},setMask:function(w0){if(u!==w0&&!P)J.stencilMask(w0),u=w0},setFunc:function(w0,G0,x0){if(a!==w0||$0!==G0||X0!==x0)J.stencilFunc(w0,G0,x0),a=w0,$0=G0,X0=x0},setOp:function(w0,G0,x0){if(q0!==w0||F0!==G0||W0!==x0)J.stencilOp(w0,G0,x0),q0=w0,F0=G0,W0=x0},setLocked:function(w0){P=w0},setClear:function(w0){if(h0!==w0)J.clearStencil(w0),h0=w0},reset:function(){P=!1,u=null,a=null,$0=null,X0=null,q0=null,F0=null,W0=null,h0=null}}}let K=new $,Z=new H,E=new W,U={},Y=new WeakMap,X={},N={},q={},D=new WeakMap,k=[],w=null,R=!1,F=null,A=null,I=null,V=null,C=null,B=null,G=null,L=new j0(0,0,0),_=0,y=!1,S=null,p=null,f=null,v=null,n=null,t=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,J0=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)J0=parseFloat(/^WebGL (\d)/.exec(c)[1]),x=J0>=1;else if(c.indexOf("OpenGL ES")!==-1)J0=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),x=J0>=2;let r=null,z0={},D0=J.getParameter(J.SCISSOR_BOX),o=J.getParameter(J.VIEWPORT),Q0=new K6().fromArray(D0),k0=new K6().fromArray(o);function I0(P,u,a,$0){let X0=new Uint8Array(4),q0=J.createTexture();J.bindTexture(P,q0),J.texParameteri(P,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(P,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let F0=0;F0<a;F0++)if(P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texImage3D(u,0,J.RGBA,1,1,$0,0,J.RGBA,J.UNSIGNED_BYTE,X0);else J.texImage2D(u+F0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,X0);return q0}let C0={};C0[J.TEXTURE_2D]=I0(J.TEXTURE_2D,J.TEXTURE_2D,1),C0[J.TEXTURE_CUBE_MAP]=I0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),C0[J.TEXTURE_2D_ARRAY]=I0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),C0[J.TEXTURE_3D]=I0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),Z.setClear(1),E.setClear(0),L0(J.DEPTH_TEST),Z.setFunc(t1),Y6(!1),z6(i1),L0(J.CULL_FACE),L6(o7);function L0(P){if(X[P]!==!0)J.enable(P),X[P]=!0}function o0(P){if(X[P]!==!1)J.disable(P),X[P]=!1}function g0(P,u){if(P===J.FRAMEBUFFER){if(q[J.DRAW_FRAMEBUFFER]===u&&q[J.READ_FRAMEBUFFER]===u)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,u),q[J.DRAW_FRAMEBUFFER]=u,q[J.READ_FRAMEBUFFER]=u,!0}if(q[P]===u)return!1;return J.bindFramebuffer(P,u),q[P]=u,!0}function v0(P){if(P===J.FRAMEBUFFER)P=J.DRAW_FRAMEBUFFER;return q[P]||null}function H6(P,u){let a=k,$0=!1;if(P){if(a=D.get(u),a===void 0)a=[],D.set(u,a);let X0=P.textures;if(a.length!==X0.length||a[0]!==J.COLOR_ATTACHMENT0){for(let q0=0,F0=X0.length;q0<F0;q0++)a[q0]=J.COLOR_ATTACHMENT0+q0;a.length=X0.length,$0=!0}}else if(a[0]!==J.BACK)a[0]=J.BACK,$0=!0;if($0)J.drawBuffers(a)}function n0(P){if(w!==P)return J.useProgram(P),w=P,!0;return!1}let U6={[_8]:J.FUNC_ADD,[SQ]:J.FUNC_SUBTRACT,[jQ]:J.FUNC_REVERSE_SUBTRACT};U6[fQ]=J.MIN,U6[yQ]=J.MAX;let X6={[vQ]:J.ZERO,[hQ]:J.ONE,[bQ]:J.SRC_COLOR,[gQ]:J.SRC_ALPHA,[cQ]:J.SRC_ALPHA_SATURATE,[dQ]:J.DST_COLOR,[lQ]:J.DST_ALPHA,[xQ]:J.ONE_MINUS_SRC_COLOR,[pQ]:J.ONE_MINUS_SRC_ALPHA,[uQ]:J.ONE_MINUS_DST_COLOR,[mQ]:J.ONE_MINUS_DST_ALPHA,[nQ]:J.CONSTANT_COLOR,[sQ]:J.ONE_MINUS_CONSTANT_COLOR,[iQ]:J.CONSTANT_ALPHA,[oQ]:J.ONE_MINUS_CONSTANT_ALPHA};function L6(P,u,a,$0,X0,q0,F0,W0,h0,w0){if(P===o7){if(R===!0)o0(J.BLEND),R=!1;return}if(R===!1)L0(J.BLEND),R=!0;if(P!==TQ){if(P!==F||w0!==y){if(A!==_8||C!==_8)J.blendEquation(J.FUNC_ADD),A=_8,C=_8;if(w0)switch(P){case s8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case o1:J.blendFunc(J.ONE,J.ONE);break;case a1:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case r1:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:P0("WebGLState: Invalid blending: ",P);break}else switch(P){case s8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case o1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case a1:P0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case r1:P0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:P0("WebGLState: Invalid blending: ",P);break}I=null,V=null,B=null,G=null,L.set(0,0,0),_=0,F=P,y=w0}return}if(X0=X0||u,q0=q0||a,F0=F0||$0,u!==A||X0!==C)J.blendEquationSeparate(U6[u],U6[X0]),A=u,C=X0;if(a!==I||$0!==V||q0!==B||F0!==G)J.blendFuncSeparate(X6[a],X6[$0],X6[q0],X6[F0]),I=a,V=$0,B=q0,G=F0;if(W0.equals(L)===!1||h0!==_)J.blendColor(W0.r,W0.g,W0.b,h0),L.copy(W0),_=h0;F=P,y=!1}function i6(P,u){P.side===X7?o0(J.CULL_FACE):L0(J.CULL_FACE);let a=P.side===y6;if(u)a=!a;Y6(a),P.blending===s8&&P.transparent===!1?L6(o7):L6(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),Z.setFunc(P.depthFunc),Z.setTest(P.depthTest),Z.setMask(P.depthWrite),K.setMask(P.colorWrite);let $0=P.stencilWrite;if(E.setTest($0),$0)E.setMask(P.stencilWriteMask),E.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),E.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);_6(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?L0(J.SAMPLE_ALPHA_TO_COVERAGE):o0(J.SAMPLE_ALPHA_TO_COVERAGE)}function Y6(P){if(S!==P){if(P)J.frontFace(J.CW);else J.frontFace(J.CCW);S=P}}function z6(P){if(P!==CQ){if(L0(J.CULL_FACE),P!==p)if(P===i1)J.cullFace(J.BACK);else if(P===PQ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else o0(J.CULL_FACE);p=P}function h6(P){if(P!==f){if(x)J.lineWidth(P);f=P}}function _6(P,u,a){if(P){if(L0(J.POLYGON_OFFSET_FILL),v!==u||n!==a){if(v=u,n=a,Z.getReversed())u=-u,a=-a;J.polygonOffset(u,a)}}else o0(J.POLYGON_OFFSET_FILL)}function o6(P){if(P)L0(J.SCISSOR_TEST);else o0(J.SCISSOR_TEST)}function j(P){if(P===void 0)P=J.TEXTURE0+t-1;if(r!==P)J.activeTexture(P),r=P}function a6(P,u,a){if(a===void 0)if(r===null)a=J.TEXTURE0+t-1;else a=r;let $0=z0[a];if($0===void 0)$0={type:void 0,texture:void 0},z0[a]=$0;if($0.type!==P||$0.texture!==u){if(r!==a)J.activeTexture(a),r=a;J.bindTexture(P,u||C0[P]),$0.type=P,$0.texture=u}}function r0(){let P=z0[r];if(P!==void 0&&P.type!==void 0)J.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function M6(){try{J.compressedTexImage2D(...arguments)}catch(P){P0("WebGLState:",P)}}function Y0(){try{J.compressedTexImage3D(...arguments)}catch(P){P0("WebGLState:",P)}}function J6(){try{J.texSubImage2D(...arguments)}catch(P){P0("WebGLState:",P)}}function T0(){try{J.texSubImage3D(...arguments)}catch(P){P0("WebGLState:",P)}}function y0(){try{J.compressedTexSubImage2D(...arguments)}catch(P){P0("WebGLState:",P)}}function w6(){try{J.compressedTexSubImage3D(...arguments)}catch(P){P0("WebGLState:",P)}}function z(){try{J.texStorage2D(...arguments)}catch(P){P0("WebGLState:",P)}}function O(){try{J.texStorage3D(...arguments)}catch(P){P0("WebGLState:",P)}}function h(){try{J.texImage2D(...arguments)}catch(P){P0("WebGLState:",P)}}function e(){try{J.texImage3D(...arguments)}catch(P){P0("WebGLState:",P)}}function i(P){if(N[P]!==void 0)return N[P];else return J.getParameter(P)}function H0(P,u){if(N[P]!==u)J.pixelStorei(P,u),N[P]=u}function Z0(P){if(Q0.equals(P)===!1)J.scissor(P.x,P.y,P.z,P.w),Q0.copy(P)}function d(P){if(k0.equals(P)===!1)J.viewport(P.x,P.y,P.z,P.w),k0.copy(P)}function s(P,u){let a=Y.get(u);if(a===void 0)a=new WeakMap,Y.set(u,a);let $0=a.get(P);if($0===void 0)$0=J.getUniformBlockIndex(u,P.name),J.uniformBlockBinding(u,$0,$0),a.set(P,$0)}function K0(P,u,a){let X0=Y.get(u).get(P);if(U[X0]!==a)J.bindBufferBase(J.UNIFORM_BUFFER,X0,a),U[X0]=a}function B0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Z.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),X={},N={},r=null,z0={},q={},U={},D=new WeakMap,k=[],w=null,R=!1,F=null,A=null,I=null,V=null,C=null,B=null,G=null,L=new j0(0,0,0),_=0,y=!1,S=null,p=null,f=null,v=null,n=null,Q0.set(0,0,J.canvas.width,J.canvas.height),k0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),Z.reset(),E.reset()}return{buffers:{color:K,depth:Z,stencil:E},enable:L0,disable:o0,bindFramebuffer:g0,getBoundFramebuffer:v0,drawBuffers:H6,useProgram:n0,setBlending:L6,setMaterial:i6,setFlipSided:Y6,setCullFace:z6,setLineWidth:h6,setPolygonOffset:_6,setScissorTest:o6,activeTexture:j,bindTexture:a6,unbindTexture:r0,compressedTexImage2D:M6,compressedTexImage3D:Y0,texImage2D:h,texImage3D:e,pixelStorei:H0,getParameter:i,updateUBOMapping:s,uniformBlockBinding:K0,texStorage2D:z,texStorage3D:O,texSubImage2D:J6,texSubImage3D:T0,compressedTexSubImage2D:y0,compressedTexSubImage3D:w6,scissor:Z0,viewport:d,reset:B0}}function wY(J,Q,$,H,W,K,Z){let E=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new l0,X=new WeakMap,N=new Set,q,D=new WeakMap,k=new Set,w=new FinalizationRegistry((z)=>k.delete(z)),R=!1;try{R=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function F(z,O){return R?new OffscreenCanvas(z,O):c8("canvas")}function A(z,O,h){let e=1,i=w6(z);if(i.width>h||i.height>h)e=h/Math.max(i.width,i.height);if(e<1)if(typeof HTMLImageElement!=="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&z instanceof VideoFrame){let H0=Math.floor(e*i.width),Z0=Math.floor(e*i.height);if(q===void 0)q=F(H0,Z0);let d=O?F(H0,Z0):q;return d.width=H0,d.height=Z0,d.getContext("2d").drawImage(z,0,0,H0,Z0),_0("WebGLRenderer: Texture has been resized from ("+i.width+"x"+i.height+") to ("+H0+"x"+Z0+")."),d}else{if("data"in z)_0("WebGLRenderer: Image in DataTexture is too big ("+i.width+"x"+i.height+").");return z}return z}function I(z){if(z.type===N7&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return z.generateMipmaps}function V(z){J.generateMipmap(z)}function C(z){if(z.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(z.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function B(z,O,h,e,i,H0=!1){if(z!==null){if(J[z]!==void 0)return J[z];_0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Z0;if(e){if(Z0=Q.get("EXT_texture_norm16"),!Z0)_0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=O;if(O===J.RED){if(h===J.FLOAT)d=J.R32F;if(h===J.HALF_FLOAT)d=J.R16F;if(h===J.UNSIGNED_BYTE)d=J.R8;if(h===J.UNSIGNED_SHORT&&Z0)d=Z0.R16_EXT;if(h===J.SHORT&&Z0)d=Z0.R16_SNORM_EXT}if(O===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)d=J.R8UI;if(h===J.UNSIGNED_SHORT)d=J.R16UI;if(h===J.UNSIGNED_INT)d=J.R32UI;if(h===J.BYTE)d=J.R8I;if(h===J.SHORT)d=J.R16I;if(h===J.INT)d=J.R32I}if(O===J.RG){if(h===J.FLOAT)d=J.RG32F;if(h===J.HALF_FLOAT)d=J.RG16F;if(h===J.UNSIGNED_BYTE)d=J.RG8;if(h===J.UNSIGNED_SHORT&&Z0)d=Z0.RG16_EXT;if(h===J.SHORT&&Z0)d=Z0.RG16_SNORM_EXT}if(O===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)d=J.RG8UI;if(h===J.UNSIGNED_SHORT)d=J.RG16UI;if(h===J.UNSIGNED_INT)d=J.RG32UI;if(h===J.BYTE)d=J.RG8I;if(h===J.SHORT)d=J.RG16I;if(h===J.INT)d=J.RG32I}if(O===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)d=J.RGB8UI;if(h===J.UNSIGNED_SHORT)d=J.RGB16UI;if(h===J.UNSIGNED_INT)d=J.RGB32UI;if(h===J.BYTE)d=J.RGB8I;if(h===J.SHORT)d=J.RGB16I;if(h===J.INT)d=J.RGB32I}if(O===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(h===J.UNSIGNED_INT)d=J.RGBA32UI;if(h===J.BYTE)d=J.RGBA8I;if(h===J.SHORT)d=J.RGBA16I;if(h===J.INT)d=J.RGBA32I}if(O===J.RGB){if(h===J.UNSIGNED_SHORT&&Z0)d=Z0.RGB16_EXT;if(h===J.SHORT&&Z0)d=Z0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(O===J.RGBA){let s=H0?c5:u0.getTransfer(i);if(h===J.FLOAT)d=J.RGBA32F;if(h===J.HALF_FLOAT)d=J.RGBA16F;if(h===J.UNSIGNED_BYTE)d=s===e0?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&Z0)d=Z0.RGBA16_EXT;if(h===J.SHORT&&Z0)d=Z0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function G(z,O){let h;if(z){if(O===null||O===x7||O===r7)h=J.DEPTH24_STENCIL8;else if(O===N7)h=J.DEPTH32F_STENCIL8;else if(O===a8)h=J.DEPTH24_STENCIL8,_0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(O===null||O===x7||O===r7)h=J.DEPTH_COMPONENT24;else if(O===N7)h=J.DEPTH_COMPONENT32F;else if(O===a8)h=J.DEPTH_COMPONENT16;return h}function L(z,O){if(I(z)===!0||z.isFramebufferTexture&&z.minFilter!==g6&&z.minFilter!==d6)return Math.log2(Math.max(O.width,O.height))+1;else if(z.mipmaps.length>0)return z.mipmaps.length;else if(z.isCompressedTexture&&Array.isArray(z.image))return O.mipmaps.length;else return 1}function _(z){let O=new WeakRef(z);H.get(z).__ref=O,k.add(O),w.register(z,O,O)}function y(z){let O=H.get(z).__ref;if(O===void 0)return;k.delete(O),w.unregister(O)}function S(z){f(z.target)}function p(z){v(z.target)}function f(z){if(z.removeEventListener("dispose",S),y(z),t(z),z.isVideoTexture)X.delete(z);if(z.isHTMLTexture)N.delete(z)}function v(z){z.removeEventListener("dispose",p),y(z),J0(z)}function n(){for(let z of k){let O=z.deref();if(O===void 0)continue;if(O.isRenderTarget===!0)v(O);else f(O)}k.clear(),N.clear()}function t(z){let O=H.get(z);if(O.__webglInit===void 0)return;let h=z.source,e=D.get(h);if(e){let i=e[O.__cacheKey];if(i.usedTimes--,i.usedTimes===0)x(z);if(Object.keys(e).length===0)D.delete(h)}H.remove(z)}function x(z){let O=H.get(z);J.deleteTexture(O.__webglTexture);let h=z.source,e=D.get(h);delete e[O.__cacheKey],Z.memory.textures--}function J0(z){let O=H.get(z);if(O.__depthDisposeCallback)O.__depthDisposeCallback();let h=z.depthTexture;if(h&&h.renderTarget===z)f(h);if(z.isWebGLCubeRenderTarget)for(let i=0;i<6;i++){if(Array.isArray(O.__webglFramebuffer[i]))for(let H0=0;H0<O.__webglFramebuffer[i].length;H0++)J.deleteFramebuffer(O.__webglFramebuffer[i][H0]);else J.deleteFramebuffer(O.__webglFramebuffer[i]);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer[i])}else{if(Array.isArray(O.__webglFramebuffer))for(let i=0;i<O.__webglFramebuffer.length;i++)J.deleteFramebuffer(O.__webglFramebuffer[i]);else J.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)J.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let i=0;i<O.__webglColorRenderbuffer.length;i++)if(O.__webglColorRenderbuffer[i])J.deleteRenderbuffer(O.__webglColorRenderbuffer[i])}if(O.__webglDepthRenderbuffer)J.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let e=z.textures;for(let i=0,H0=e.length;i<H0;i++){let Z0=H.get(e[i]);if(Z0.__webglTexture)J.deleteTexture(Z0.__webglTexture),Z.memory.textures--;H.remove(e[i])}H.remove(z)}let c=0;function r(){c=0}function z0(){return c}function D0(z){c=z}function o(){let z=c;if(z>=W.maxTextures)_0("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+W.maxTextures);return c+=1,z}function Q0(z){let O=[];return O.push(z.wrapS),O.push(z.wrapT),O.push(z.wrapR||0),O.push(z.magFilter),O.push(z.minFilter),O.push(z.anisotropy),O.push(z.internalFormat),O.push(z.format),O.push(z.type),O.push(z.generateMipmaps),O.push(z.mipmapsAutoUpdate),O.push(z.premultiplyAlpha),O.push(z.flipY),O.push(z.unpackAlignment),O.push(z.colorSpace),O.join()}function k0(z,O){let h=H.get(z);if(z.isVideoTexture)T0(z);if(z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&h.__version!==z.version){let e=z.image;if(e===null)_0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)_0("WebGLRenderer: Texture marked for update but image is incomplete");else{L6(h,z,O);return}}else if(z.isExternalTexture)h.__webglTexture=z.sourceTexture?z.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+O)}function I0(z,O){let h=H.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&h.__version!==z.version){L6(h,z,O);return}else if(z.isExternalTexture)h.__webglTexture=z.sourceTexture?z.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+O)}function C0(z,O){let h=H.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&h.__version!==z.version){L6(h,z,O);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+O)}function L0(z,O){let h=H.get(z);if(z.version>0&&h.__version!==z.version){i6(h,z,O);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+O)}let o0={[Z$]:J.REPEAT,[x9]:J.CLAMP_TO_EDGE,[E$]:J.MIRRORED_REPEAT},g0={[g6]:J.NEAREST,[g9]:J.NEAREST_MIPMAP_NEAREST,[Z5]:J.NEAREST_MIPMAP_LINEAR,[d6]:J.LINEAR,[U$]:J.LINEAR_MIPMAP_NEAREST,[T8]:J.LINEAR_MIPMAP_LINEAR},v0={[O$]:J.NEVER,[i5]:J.ALWAYS,[M$]:J.LESS,[n5]:J.LEQUAL,[k$]:J.EQUAL,[s5]:J.GEQUAL,[L$]:J.GREATER,[z$]:J.NOTEQUAL};function H6(z,O){let{magFilter:h,minFilter:e}=O;if(O.type===N7&&O.format!==t7&&O.format!==C7&&Q.has("OES_texture_float_linear")===!1){if(h!==g6||e!==g6&&e!==g9)Y7("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");h=g6,e=e!==g6&&e!==d6&&O.mipmaps.length>0?g9:g6}if(J.texParameteri(z,J.TEXTURE_WRAP_S,o0[O.wrapS]),J.texParameteri(z,J.TEXTURE_WRAP_T,o0[O.wrapT]),z===J.TEXTURE_3D||z===J.TEXTURE_2D_ARRAY)J.texParameteri(z,J.TEXTURE_WRAP_R,o0[O.wrapR]);if(J.texParameteri(z,J.TEXTURE_MAG_FILTER,g0[h]),J.texParameteri(z,J.TEXTURE_MIN_FILTER,g0[e]),O.compareFunction)J.texParameteri(z,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(z,J.TEXTURE_COMPARE_FUNC,v0[O.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===g6)return;if(O.minFilter!==Z5&&O.minFilter!==T8)return;if(O.type===N7&&Q.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||H.get(O).__currentAnisotropy){let i=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(z,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,W.getMaxAnisotropy())),H.get(O).__currentAnisotropy=O.anisotropy}}}function n0(z,O){let h=!1;if(z.__webglInit===void 0)z.__webglInit=!0,O.addEventListener("dispose",S),_(O);let e=O.source,i=D.get(e);if(i===void 0)i={},D.set(e,i);let H0=Q0(O);if(H0!==z.__cacheKey){if(i[H0]===void 0)i[H0]={texture:J.createTexture(),usedTimes:0},Z.memory.textures++,h=!0;i[H0].usedTimes++;let Z0=i[z.__cacheKey];if(Z0!==void 0){if(i[z.__cacheKey].usedTimes--,Z0.usedTimes===0)x(O)}z.__cacheKey=H0,z.__webglTexture=i[H0].texture}return h}function U6(z,O,h){return Math.floor(Math.floor(z/h)/O)}function X6(z,O,h,e){let H0=z.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,O.width,O.height,h,e,O.data);else{H0.sort((B0,P)=>B0.start-P.start);let Z0=0;for(let B0=1;B0<H0.length;B0++){let P=H0[Z0],u=H0[B0],a=P.start+P.count,$0=U6(u.start,O.width,4),X0=U6(P.start,O.width,4);if(u.start<=a+1&&$0===X0&&U6(u.start+u.count-1,O.width,4)===$0)P.count=Math.max(P.count,u.start+u.count-P.start);else++Z0,H0[Z0]=u}H0.length=Z0+1;let d=$.getParameter(J.UNPACK_ROW_LENGTH),s=$.getParameter(J.UNPACK_SKIP_PIXELS),K0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,O.width);for(let B0=0,P=H0.length;B0<P;B0++){let u=H0[B0],a=Math.floor(u.start/4),$0=Math.ceil(u.count/4),X0=a%O.width,q0=Math.floor(a/O.width),F0=$0,W0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,X0),$.pixelStorei(J.UNPACK_SKIP_ROWS,q0),$.texSubImage2D(J.TEXTURE_2D,0,X0,q0,F0,1,h,e,O.data)}z.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,d),$.pixelStorei(J.UNPACK_SKIP_PIXELS,s),$.pixelStorei(J.UNPACK_SKIP_ROWS,K0)}}function L6(z,O,h){let e=J.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(O.isData3DTexture)e=J.TEXTURE_3D;let i=n0(z,O),H0=O.source;$.bindTexture(e,z.__webglTexture,J.TEXTURE0+h);let Z0=H.get(H0);if(H0.version!==Z0.__version||i===!0){if($.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap!=="undefined"&&O.image instanceof ImageBitmap)===!1){let W0=u0.getPrimaries(u0.workingColorSpace),h0=O.colorSpace===J8?null:u0.getPrimaries(O.colorSpace),w0=O.colorSpace===J8||W0===h0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0)}$.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment);let s=A(O.image,!1,W.maxTextureSize);s=y0(O,s);let K0=K.convert(O.format,O.colorSpace),B0=K.convert(O.type),P=B(O.internalFormat,K0,B0,O.normalized,O.colorSpace,O.isVideoTexture);H6(e,O);let u,a=O.mipmaps,$0=O.isVideoTexture!==!0,X0=Z0.__version===void 0||i===!0,q0=H0.dataReady,F0=L(O,s);if(O.isDepthTexture){if(P=G(O.format===C7,O.type),X0)if($0)$.texStorage2D(J.TEXTURE_2D,1,P,s.width,s.height);else $.texImage2D(J.TEXTURE_2D,0,P,s.width,s.height,0,K0,B0,null)}else if(O.isDataTexture)if(a.length>0){if($0&&X0)$.texStorage2D(J.TEXTURE_2D,F0,P,a[0].width,a[0].height);for(let W0=0,h0=a.length;W0<h0;W0++)if(u=a[W0],$0){if(q0)$.texSubImage2D(J.TEXTURE_2D,W0,0,0,u.width,u.height,K0,B0,u.data)}else $.texImage2D(J.TEXTURE_2D,W0,P,u.width,u.height,0,K0,B0,u.data);O.generateMipmaps=!1}else if($0){if(X0)$.texStorage2D(J.TEXTURE_2D,F0,P,s.width,s.height);if(q0)X6(O,s,K0,B0)}else $.texImage2D(J.TEXTURE_2D,0,P,s.width,s.height,0,K0,B0,s.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if($0&&X0)$.texStorage3D(J.TEXTURE_2D_ARRAY,F0,P,a[0].width,a[0].height,s.depth);for(let W0=0,h0=a.length;W0<h0;W0++)if(u=a[W0],O.format!==I7)if(K0!==null)if($0){if(q0)if(O.layerUpdates.size>0){let w0=wJ(u.width,u.height,O.format,O.type);for(let G0 of O.layerUpdates){let x0=u.data.subarray(G0*w0/u.data.BYTES_PER_ELEMENT,(G0+1)*w0/u.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,G0,u.width,u.height,1,K0,x0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,0,u.width,u.height,s.depth,K0,u.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,W0,P,u.width,u.height,s.depth,0,u.data,0,0);else _0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(q0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,0,u.width,u.height,s.depth,K0,B0,u.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,W0,P,u.width,u.height,s.depth,0,K0,B0,u.data);if(O.layerUpdates.size>0)O.clearLayerUpdates()}else{if($0&&X0)$.texStorage2D(J.TEXTURE_2D,F0,P,a[0].width,a[0].height);for(let W0=0,h0=a.length;W0<h0;W0++)if(u=a[W0],O.format!==I7)if(K0!==null)if($0){if(q0)$.compressedTexSubImage2D(J.TEXTURE_2D,W0,0,0,u.width,u.height,K0,u.data)}else $.compressedTexImage2D(J.TEXTURE_2D,W0,P,u.width,u.height,0,u.data);else _0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(q0)$.texSubImage2D(J.TEXTURE_2D,W0,0,0,u.width,u.height,K0,B0,u.data)}else $.texImage2D(J.TEXTURE_2D,W0,P,u.width,u.height,0,K0,B0,u.data)}else if(O.isDataArrayTexture)if($0){if(X0)$.texStorage3D(J.TEXTURE_2D_ARRAY,F0,P,s.width,s.height,s.depth);if(q0)if(O.layerUpdates.size>0){let W0=wJ(s.width,s.height,O.format,O.type);for(let h0 of O.layerUpdates){let w0=s.data.subarray(h0*W0/s.data.BYTES_PER_ELEMENT,(h0+1)*W0/s.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,h0,s.width,s.height,1,K0,B0,w0)}O.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,K0,B0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,P,s.width,s.height,s.depth,0,K0,B0,s.data);else if(O.isData3DTexture)if($0){if(X0)$.texStorage3D(J.TEXTURE_3D,F0,P,s.width,s.height,s.depth);if(q0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,K0,B0,s.data)}else $.texImage3D(J.TEXTURE_3D,0,P,s.width,s.height,s.depth,0,K0,B0,s.data);else if(O.isFramebufferTexture){if(X0)if($0)$.texStorage2D(J.TEXTURE_2D,F0,P,s.width,s.height);else{let{width:W0,height:h0}=s;for(let w0=0;w0<F0;w0++)$.texImage2D(J.TEXTURE_2D,w0,P,W0,h0,0,K0,B0,null),W0>>=1,h0>>=1}}else if(O.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let W0=J.canvas;if(W0.getAttribute("content")!=="drawable")W0.setAttribute("content","drawable");if(!s.hasAttribute("drawable"))s.setAttribute("drawable","");if(s.parentNode!==W0){W0.appendChild(s),N.add(O),W0.onpaint=(x0)=>{let G6=x0.changedElements;for(let l6 of N)if(G6.includes(l6.image))l6.needsUpdate=!0},W0.requestPaint();return}let h0;try{h0=W0.getElementImageDefaultSize(s)}catch(x0){if(x0.name!=="InvalidStateError")throw x0;W0.requestPaint();return}let w0=Math.ceil(h0.width),G0=Math.ceil(h0.height);if(w0===0||G0===0)return;if(X0||z.__width!==w0||z.__height!==G0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,w0,G0,0,J.RGBA,J.UNSIGNED_BYTE,null),z.__width=w0,z.__height=G0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,s,{width:w0,height:G0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(a.length>0){if($0&&X0){let W0=w6(a[0]);$.texStorage2D(J.TEXTURE_2D,F0,P,W0.width,W0.height)}for(let W0=0,h0=a.length;W0<h0;W0++)if(u=a[W0],$0){if(q0)$.texSubImage2D(J.TEXTURE_2D,W0,0,0,K0,B0,u)}else $.texImage2D(J.TEXTURE_2D,W0,P,K0,B0,u);O.generateMipmaps=!1}else if($0){if(X0){let W0=w6(s);$.texStorage2D(J.TEXTURE_2D,F0,P,W0.width,W0.height)}if(q0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,K0,B0,s)}else $.texImage2D(J.TEXTURE_2D,0,P,K0,B0,s);if(I(O)&&O.mipmapsAutoUpdate===!0)V(e);if(Z0.__version=H0.version,O.onUpdate)O.onUpdate(O)}z.__version=O.version}function i6(z,O,h){if(O.image.length!==6)return;let e=n0(z,O),i=O.source;$.bindTexture(J.TEXTURE_CUBE_MAP,z.__webglTexture,J.TEXTURE0+h);let H0=H.get(i);if(i.version!==H0.__version||e===!0){$.activeTexture(J.TEXTURE0+h);let Z0=u0.getPrimaries(u0.workingColorSpace),d=O.colorSpace===J8?null:u0.getPrimaries(O.colorSpace),s=O.colorSpace===J8||Z0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let K0=O.isCompressedTexture||O.image[0].isCompressedTexture,B0=O.image[0]&&O.image[0].isDataTexture,P=[];for(let G0=0;G0<6;G0++){if(!K0&&!B0)P[G0]=A(O.image[G0],!0,W.maxCubemapSize);else P[G0]=B0?O.image[G0].image:O.image[G0];P[G0]=y0(O,P[G0])}let u=P[0],a=K.convert(O.format,O.colorSpace),$0=K.convert(O.type),X0=B(O.internalFormat,a,$0,O.normalized,O.colorSpace),q0=O.isVideoTexture!==!0,F0=H0.__version===void 0||e===!0,W0=i.dataReady,h0=L(O,u);H6(J.TEXTURE_CUBE_MAP,O);let w0;if(O.isDepthTexture){if(X0=G(O.format===C7,O.type),F0)if(q0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,X0,u.width,u.height);else for(let G0=0;G0<6;G0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,X0,u.width,u.height,0,a,$0,null)}else if(K0){if(q0&&F0)$.texStorage2D(J.TEXTURE_CUBE_MAP,h0,X0,u.width,u.height);for(let G0=0;G0<6;G0++){w0=P[G0].mipmaps;for(let x0=0;x0<w0.length;x0++){let G6=w0[x0];if(O.format!==I7)if(a!==null)if(q0){if(W0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0,0,0,G6.width,G6.height,a,G6.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0,X0,G6.width,G6.height,0,G6.data);else _0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(q0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0,0,0,G6.width,G6.height,a,$0,G6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0,X0,G6.width,G6.height,0,a,$0,G6.data)}}}else{if(w0=O.mipmaps,q0&&F0){if(w0.length>0)h0++;let G0=w6(P[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,h0,X0,G0.width,G0.height)}for(let G0=0;G0<6;G0++)if(B0){if(q0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,0,0,P[G0].width,P[G0].height,a,$0,P[G0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,X0,P[G0].width,P[G0].height,0,a,$0,P[G0].data);for(let x0=0;x0<w0.length;x0++){let l6=w0[x0].image[G0].image;if(q0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0+1,0,0,l6.width,l6.height,a,$0,l6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0+1,X0,l6.width,l6.height,0,a,$0,l6.data)}}else{if(q0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,0,0,a,$0,P[G0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,X0,a,$0,P[G0]);for(let x0=0;x0<w0.length;x0++){let G6=w0[x0];if(q0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0+1,0,0,a,$0,G6.image[G0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,x0+1,X0,a,$0,G6.image[G0])}}}if(I(O)&&O.mipmapsAutoUpdate===!0)V(J.TEXTURE_CUBE_MAP);if(H0.__version=i.version,O.onUpdate)O.onUpdate(O)}z.__version=O.version}function Y6(z,O,h,e,i,H0){let Z0=K.convert(h.format,h.colorSpace),d=K.convert(h.type),s=B(h.internalFormat,Z0,d,h.normalized,h.colorSpace),K0=H.get(O),B0=H.get(h);if(B0.__renderTarget=O,!K0.__hasExternalTextures){let P=Math.max(1,O.width>>H0),u=Math.max(1,O.height>>H0);if(i===J.TEXTURE_3D||i===J.TEXTURE_2D_ARRAY)$.texImage3D(i,H0,s,P,u,O.depth,0,Z0,d,null);else $.texImage2D(i,H0,s,P,u,0,Z0,d,null)}if($.bindFramebuffer(J.FRAMEBUFFER,z),J6(O))E.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,i,B0.__webglTexture,0,Y0(O));else if(i===J.TEXTURE_2D||i>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,i,B0.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function z6(z,O,h){if(J.bindRenderbuffer(J.RENDERBUFFER,z),O.depthBuffer){let e=O.depthTexture,i=e&&e.isDepthTexture?e.type:null,H0=G(O.stencilBuffer,i),Z0=O.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(J6(O))E.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,Y0(O),H0,O.width,O.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,Y0(O),H0,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,O.width,O.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,z)}else{let e=O.textures;for(let i=0;i<e.length;i++){let H0=e[i],Z0=K.convert(H0.format,H0.colorSpace),d=K.convert(H0.type),s=B(H0.internalFormat,Z0,d,H0.normalized,H0.colorSpace);if(J6(O))E.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,Y0(O),s,O.width,O.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,Y0(O),s,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,s,O.width,O.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function h6(z,O,h){let e=O.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,z),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let i=H.get(O.depthTexture);i.__renderTarget=O;let H0=e?O.depthTexture.image[0]:O.depthTexture.image;if(!i.__webglTexture||H0.width!==O.width||H0.height!==O.height)H0.width=O.width,H0.height=O.height,O.depthTexture.needsUpdate=!0;if(e)L0(O.depthTexture,0);else k0(O.depthTexture,0);let Z0=i.__webglTexture,d=Y0(O),s=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,K0=O.depthTexture.format===C7?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(O.depthTexture.format===t7)if(J6(O))E.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,s,Z0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,K0,s,Z0,0);else if(O.depthTexture.format===C7)if(J6(O))E.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,s,Z0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,K0,s,Z0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _6(z){let O=H.get(z),h=z.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==z.depthTexture){let e=z.depthTexture;if(O.__depthDisposeCallback)O.__depthDisposeCallback();if(e){let i=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,e.removeEventListener("dispose",i)};e.addEventListener("dispose",i),O.__depthDisposeCallback=i}O.__boundDepthTexture=e}if(z.depthTexture&&!O.__autoAllocateDepthBuffer)if(h)for(let e=0;e<6;e++)h6(O.__webglFramebuffer[e],z,e);else if(z.texture.mipmaps.length>0)h6(O.__webglFramebuffer[0],z,0);else h6(O.__webglFramebuffer,z,0);else if(h){O.__webglDepthbuffer=[];for(let e=0;e<6;e++)if($.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[e]),O.__webglDepthbuffer[e]===void 0)O.__webglDepthbuffer[e]=J.createRenderbuffer(),z6(O.__webglDepthbuffer[e],z,!1);else{let i=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=O.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,H0)}}else{if(z.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer);if(O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=J.createRenderbuffer(),z6(O.__webglDepthbuffer,z,!1);else{let i=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=O.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function o6(z,O,h){let e=H.get(z);if(O!==void 0)Y6(e.__webglFramebuffer,z,z.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)_6(z)}function j(z){let O=z.texture,h=H.get(z),e=H.get(O);z.addEventListener("dispose",p),_(z);let i=z.textures,H0=z.isWebGLCubeRenderTarget===!0,Z0=i.length>1;if(!Z0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=O.version,Z.memory.textures++}if(H0){h.__webglFramebuffer=[];for(let d=0;d<6;d++)if(O.mipmaps.length>0){h.__webglFramebuffer[d]=[];for(let s=0;s<O.mipmaps.length;s++)h.__webglFramebuffer[d][s]=J.createFramebuffer()}else h.__webglFramebuffer[d]=J.createFramebuffer()}else{if(O.mipmaps.length>0){h.__webglFramebuffer=[];for(let d=0;d<O.mipmaps.length;d++)h.__webglFramebuffer[d]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(Z0)for(let d=0,s=i.length;d<s;d++){let K0=H.get(i[d]);if(K0.__webglTexture===void 0)K0.__webglTexture=J.createTexture(),Z.memory.textures++}if(z.samples>0&&J6(z)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let d=0;d<i.length;d++){let s=i[d];h.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[d]);let K0=K.convert(s.format,s.colorSpace),B0=K.convert(s.type),P=B(s.internalFormat,K0,B0,s.normalized,s.colorSpace,z.isXRRenderTarget===!0),u=Y0(z);J.renderbufferStorageMultisample(J.RENDERBUFFER,u,P,z.width,z.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,h.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),z.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),z6(h.__webglDepthRenderbuffer,z,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),H6(J.TEXTURE_CUBE_MAP,O);for(let d=0;d<6;d++)if(O.mipmaps.length>0)for(let s=0;s<O.mipmaps.length;s++)Y6(h.__webglFramebuffer[d][s],z,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,s);else Y6(h.__webglFramebuffer[d],z,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(I(O))V(J.TEXTURE_CUBE_MAP);else if(O.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,O.mipmaps.length-1);$.unbindTexture()}else if(Z0){for(let d=0,s=i.length;d<s;d++){let K0=i[d],B0=H.get(K0),P=J.TEXTURE_2D;if(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)P=z.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P,B0.__webglTexture),H6(P,K0),Y6(h.__webglFramebuffer,z,K0,J.COLOR_ATTACHMENT0+d,P,0),I(K0))V(P)}$.unbindTexture()}else{let d=J.TEXTURE_2D;if(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)d=z.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(d,e.__webglTexture),H6(d,O),O.mipmaps.length>0)for(let s=0;s<O.mipmaps.length;s++)Y6(h.__webglFramebuffer[s],z,O,J.COLOR_ATTACHMENT0,d,s);else Y6(h.__webglFramebuffer,z,O,J.COLOR_ATTACHMENT0,d,0);if(I(O))V(d);else if(O.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,O.mipmaps.length-1);$.unbindTexture()}if(z.depthBuffer)_6(z)}function a6(z){let O=z.textures;for(let h=0,e=O.length;h<e;h++){let i=O[h];if(I(i)&&i.mipmapsAutoUpdate===!0){let H0=C(z),Z0=H.get(i).__webglTexture;$.bindTexture(H0,Z0),V(H0),$.unbindTexture()}}}let r0=[];function M6(z){if(z.samples>0){if(J6(z)===!1){let{textures:O,width:h,height:e}=z,i=J.COLOR_BUFFER_BIT,H0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=H.get(z),d=O.length>1;if(d)for(let K0=0;K0<O.length;K0++)$.bindFramebuffer(J.FRAMEBUFFER,Z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,Z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,Z0.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,Z0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,Z0.__webglFramebuffer);for(let K0=0;K0<O.length;K0++){if(z.resolveDepthBuffer){if(z.depthBuffer)i|=J.DEPTH_BUFFER_BIT;if(z.stencilBuffer&&z.resolveStencilBuffer)i|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,Z0.__webglColorRenderbuffer[K0]);let B0=H.get(O[K0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,B0,0)}if(J.blitFramebuffer(0,0,h,e,0,0,h,e,i,J.NEAREST),U===!0){if(r0.length=0,r0.push(J.COLOR_ATTACHMENT0+K0),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1)r0.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,r0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let K0=0;K0<O.length;K0++){$.bindFramebuffer(J.FRAMEBUFFER,Z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.RENDERBUFFER,Z0.__webglColorRenderbuffer[K0]);let B0=H.get(O[K0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,Z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.TEXTURE_2D,B0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,Z0.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&U){let O=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[O])}}}function Y0(z){return Math.min(W.maxSamples,z.samples)}function J6(z){let O=H.get(z);return z.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function T0(z){let O=Z.render.frame;if(X.get(z)!==O)X.set(z,O),z.update()}function y0(z,O){let{colorSpace:h,format:e,type:i}=z;if(z.isCompressedTexture===!0||z.isVideoTexture===!0)return O;if(h!==u5&&h!==J8)if(u0.getTransfer(h)===e0){if(e!==I7||i!==H7)_0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else P0("WebGLTextures: Unsupported texture color space:",h);return O}function w6(z){if(typeof HTMLImageElement!=="undefined"&&z instanceof HTMLImageElement)Y.width=z.naturalWidth||z.width,Y.height=z.naturalHeight||z.height;else if(typeof VideoFrame!=="undefined"&&z instanceof VideoFrame)Y.width=z.displayWidth,Y.height=z.displayHeight;else Y.width=z.width,Y.height=z.height;return Y}this.allocateTextureUnit=o,this.resetTextureUnits=r,this.getTextureUnits=z0,this.setTextureUnits=D0,this.setTexture2D=k0,this.setTexture2DArray=I0,this.setTexture3D=C0,this.setTextureCube=L0,this.rebindTextures=o6,this.setupRenderTarget=j,this.updateRenderTargetMipmap=a6,this.updateMultisampleRenderTarget=M6,this.setupDepthRenderbuffer=_6,this.setupFrameBufferTexture=Y6,this.useMultisampledRTT=J6,this.dispose=n}function BY(J,Q){function $(H,W=J8){let K,Z=u0.getTransfer(W);if(H===H7)return J.UNSIGNED_BYTE;if(H===U5)return J.UNSIGNED_SHORT_4_4_4_4;if(H===Y5)return J.UNSIGNED_SHORT_5_5_5_1;if(H===G$)return J.UNSIGNED_INT_5_9_9_9_REV;if(H===N$)return J.UNSIGNED_INT_10F_11F_11F_REV;if(H===Y$)return J.BYTE;if(H===X$)return J.SHORT;if(H===a8)return J.UNSIGNED_SHORT;if(H===E5)return J.INT;if(H===x7)return J.UNSIGNED_INT;if(H===N7)return J.FLOAT;if(H===q7)return J.HALF_FLOAT;if(H===q$)return J.ALPHA;if(H===R$)return J.RGB;if(H===I7)return J.RGBA;if(H===t7)return J.DEPTH_COMPONENT;if(H===C7)return J.DEPTH_STENCIL;if(H===F$)return J.RED;if(H===X5)return J.RED_INTEGER;if(H===e7)return J.RG;if(H===G5)return J.RG_INTEGER;if(H===N5)return J.RGBA_INTEGER;if(H===p9||H===l9||H===m9||H===d9)if(Z===e0)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(H===p9)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(H===l9)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(H===m9)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(H===d9)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(H===p9)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(H===l9)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(H===m9)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(H===d9)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(H===q5||H===R5||H===F5||H===D5)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(H===q5)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(H===R5)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(H===F5)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(H===D5)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(H===O5||H===M5||H===k5||H===L5||H===z5||H===u9||H===V5)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(H===O5||H===M5)return Z===e0?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(H===k5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(H===L5)return K.COMPRESSED_R11_EAC;if(H===z5)return K.COMPRESSED_SIGNED_R11_EAC;if(H===u9)return K.COMPRESSED_RG11_EAC;if(H===V5)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(H===w5||H===B5||H===A5||H===I5||H===C5||H===P5||H===_5||H===T5||H===S5||H===j5||H===f5||H===y5||H===v5||H===h5)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(H===w5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(H===B5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(H===A5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(H===I5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(H===C5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(H===P5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(H===_5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(H===T5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(H===S5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(H===j5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(H===f5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(H===y5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(H===v5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(H===h5)return Z===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(H===b5||H===x5||H===g5)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(H===b5)return Z===e0?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(H===x5)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(H===g5)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(H===p5||H===l5||H===c9||H===m5)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(H===p5)return K.COMPRESSED_RED_RGTC1_EXT;if(H===l5)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(H===c9)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(H===m5)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(H===r7)return J.UNSIGNED_INT_24_8;return J[H]!==void 0?J[H]:null}return{convert:$}}var AY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IY=`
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

}`;class MH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new Q1(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new S7({vertexShader:AY,fragmentShader:IY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new S6(new T7(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kH extends P7{constructor(J,Q){super();let $=this,H=null,W=1,K=null,Z="local-floor",E=1,U=null,Y=null,X=null,N=null,q=null,D=null,k=typeof XRWebGLBinding!=="undefined",w=new MH,R={},F=Q.getContextAttributes(),A=null,I=null,V=[],C=[],B=new l0,G=null,L=null,_=new j6;_.viewport=new K6;let y=new j6;y.viewport=new K6;let S=[_,y],p=new LJ,f=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let Q0=V[o];if(Q0===void 0)Q0=new J9,V[o]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(o){let Q0=V[o];if(Q0===void 0)Q0=new J9,V[o]=Q0;return Q0.getGripSpace()},this.getHand=function(o){let Q0=V[o];if(Q0===void 0)Q0=new J9,V[o]=Q0;return Q0.getHandSpace()};function n(o){let Q0=C.indexOf(o.inputSource);if(Q0===-1)return;let k0=V[Q0];if(k0!==void 0)k0.update(o.inputSource,o.frame,U||K),k0.dispatchEvent({type:o.type,data:o.inputSource})}function t(){H.removeEventListener("select",n),H.removeEventListener("selectstart",n),H.removeEventListener("selectend",n),H.removeEventListener("squeeze",n),H.removeEventListener("squeezestart",n),H.removeEventListener("squeezeend",n),H.removeEventListener("end",t),H.removeEventListener("inputsourceschange",x);for(let o=0;o<V.length;o++){let Q0=C[o];if(Q0===null)continue;C[o]=null,V[o].disconnect(Q0)}f=null,v=null,w.reset();for(let o in R)delete R[o];if(J.setRenderTarget(A),q=null,N=null,X=null,H=null,I=null,D0.stop(),$.isPresenting=!1,J.setPixelRatio(G),J.setSize(B.width,B.height,!1),L!==null){let o=L.camera;o.fov=L.fov,o.zoom=L.zoom,o.updateProjectionMatrix(),L=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(W=o,$.isPresenting===!0)_0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(Z=o,$.isPresenting===!0)_0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||K},this.setReferenceSpace=function(o){U=o},this.getBaseLayer=function(){return N!==null?N:q},this.getBinding=function(){if(X===null&&k)X=new XRWebGLBinding(H,Q);return X},this.getFrame=function(){return D},this.getSession=function(){return H},this.setSession=async function(o){if(H=o,H!==null){if(A=J.getRenderTarget(),H.addEventListener("select",n),H.addEventListener("selectstart",n),H.addEventListener("selectend",n),H.addEventListener("squeeze",n),H.addEventListener("squeezestart",n),H.addEventListener("squeezeend",n),H.addEventListener("end",t),H.addEventListener("inputsourceschange",x),F.xrCompatible!==!0)await Q.makeXRCompatible();if(G=J.getPixelRatio(),J.getSize(B),!(k&&("createProjectionLayer"in XRWebGLBinding.prototype))){let k0={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:W};q=new XRWebGLLayer(H,Q,k0),H.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),I=new u6(q.framebufferWidth,q.framebufferHeight,{format:I7,type:H7,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let k0=null,I0=null,C0=null;if(F.depth)C0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=F.stencil?C7:t7,I0=F.stencil?r7:x7;let L0={colorFormat:Q.RGBA8,depthFormat:C0,scaleFactor:W};X=this.getBinding(),N=X.createProjectionLayer(L0),H.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),I=new u6(N.textureWidth,N.textureHeight,{format:I7,type:H7,depthTexture:new g7(N.textureWidth,N.textureHeight,I0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(E),U=null,K=await H.requestReferenceSpace(Z),D0.setContext(H),D0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(H!==null)return H.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function x(o){for(let Q0=0;Q0<o.removed.length;Q0++){let k0=o.removed[Q0],I0=C.indexOf(k0);if(I0>=0)C[I0]=null,V[I0].disconnect(k0)}for(let Q0=0;Q0<o.added.length;Q0++){let k0=o.added[Q0],I0=C.indexOf(k0);if(I0===-1){for(let L0=0;L0<V.length;L0++)if(L0>=C.length){C.push(k0),I0=L0;break}else if(C[L0]===null){C[L0]=k0,I0=L0;break}if(I0===-1)break}let C0=V[I0];if(C0)C0.connect(k0)}}function J0(o,Q0){if(Q0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(Q0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(H===null)return;let{near:Q0,far:k0}=o;if(w.texture!==null){if(w.depthNear>0)Q0=w.depthNear;if(w.depthFar>0)k0=w.depthFar}if(p.near=y.near=_.near=Q0,p.far=y.far=_.far=k0,f!==p.near||v!==p.far)H.updateRenderState({depthNear:p.near,depthFar:p.far}),f=p.near,v=p.far;p.layers.mask=o.layers.mask|6,_.layers.mask=p.layers.mask&-5,y.layers.mask=p.layers.mask&-3;let I0=o.parent,C0=p.cameras;J0(p,I0);for(let L0=0;L0<C0.length;L0++)J0(C0[L0],I0);if(p.projectionMatrix.copy(_.projectionMatrix),p.projectionMatrixInverse.copy(_.projectionMatrixInverse),L===null&&o.isPerspectiveCamera)L={camera:o,fov:o.fov,zoom:o.zoom};c(o,p,I0)};function c(o,Q0,k0){if(k0===null)o.matrix.copy(Q0.matrixWorld);else o.matrix.copy(k0.matrixWorld),o.matrix.invert(),o.matrix.multiply(Q0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(Q0.projectionMatrix),o.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=I8*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(N===null&&q===null)return;return E},this.setFoveation=function(o){if(E=o,N!==null)N.fixedFoveation=o;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=o},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(p)},this.getCameraTexture=function(o){return R[o]};let r=null;function z0(o,Q0){if(Y=Q0.getViewerPose(U||K),D=Q0,Y!==null){let k0=Y.views;if(q!==null)J.setRenderTargetFramebuffer(I,q.framebuffer),J.setRenderTarget(I);let I0=!1;if(k0.length!==p.cameras.length)p.cameras.length=0,I0=!0;for(let g0=0;g0<k0.length;g0++){let v0=k0[g0],H6=null;if(q!==null)H6=q.getViewport(v0);else{let U6=X.getViewSubImage(N,v0);if(H6=U6.viewport,g0===0)J.setRenderTargetTextures(I,U6.colorTexture,U6.depthStencilTexture),J.setRenderTarget(I)}let n0=S[g0];if(n0===void 0)n0=new j6,n0.layers.enable(g0),n0.viewport=new K6,S[g0]=n0;if(n0.matrix.fromArray(v0.transform.matrix),n0.matrix.decompose(n0.position,n0.quaternion,n0.scale),n0.projectionMatrix.fromArray(v0.projectionMatrix),n0.projectionMatrixInverse.copy(n0.projectionMatrix).invert(),n0.viewport.set(H6.x,H6.y,H6.width,H6.height),g0===0)p.matrix.copy(n0.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(I0===!0)p.cameras.push(n0)}let C0=H.enabledFeatures;if(C0&&C0.includes("depth-sensing")&&H.depthUsage=="gpu-optimized"&&k){X=$.getBinding();let g0=X.getDepthInformation(k0[0]);if(g0&&g0.isValid&&g0.texture)w.init(g0,H.renderState)}if(C0&&C0.includes("camera-access")&&k){J.state.unbindTexture(),X=$.getBinding();for(let g0=0;g0<k0.length;g0++){let v0=k0[g0].camera;if(v0){let H6=R[v0];if(!H6)H6=new Q1,R[v0]=H6;let n0=X.getCameraImage(v0);H6.sourceTexture=n0}}}}for(let k0=0;k0<V.length;k0++){let I0=C[k0],C0=V[k0];if(I0!==null&&C0!==void 0)C0.update(I0,Q0,U||K)}if(r)r(o,Q0);if(Q0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Q0});D=null}let D0=new $H;D0.setAnimationLoop(z0),this.setAnimationLoop=function(o){r=o},this.dispose=function(){}}}var CY=new Z6,LH=new f0;LH.set(-1,0,0,0,1,0,0,0,1);function PY(J,Q){function $(R,F){if(R.matrixAutoUpdate===!0)R.updateMatrix();F.value.copy(R.matrix)}function H(R,F){if(F.color.getRGB(R.fogColor.value,KJ(J)),F.isFog)R.fogNear.value=F.near,R.fogFar.value=F.far;else if(F.isFogExp2)R.fogDensity.value=F.density}function W(R,F,A,I,V){if(F.isNodeMaterial)F.uniformsNeedUpdate=!1;else if(F.isMeshBasicMaterial)K(R,F);else if(F.isMeshLambertMaterial){if(K(R,F),F.envMap)R.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshToonMaterial)K(R,F),N(R,F);else if(F.isMeshPhongMaterial){if(K(R,F),X(R,F),F.envMap)R.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshStandardMaterial){if(K(R,F),q(R,F),F.isMeshPhysicalMaterial)D(R,F,V)}else if(F.isMeshMatcapMaterial)K(R,F),k(R,F);else if(F.isMeshDepthMaterial)K(R,F);else if(F.isMeshDistanceMaterial)K(R,F),w(R,F);else if(F.isMeshNormalMaterial)K(R,F);else if(F.isLineBasicMaterial){if(Z(R,F),F.isLineDashedMaterial)E(R,F)}else if(F.isPointsMaterial)U(R,F,A,I);else if(F.isSpriteMaterial)Y(R,F);else if(F.isShadowMaterial)R.color.value.copy(F.color),R.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function K(R,F){if(R.opacity.value=F.opacity,F.color)R.diffuse.value.copy(F.color);if(F.emissive)R.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)R.map.value=F.map,$(F.map,R.mapTransform);if(F.alphaMap)R.alphaMap.value=F.alphaMap,$(F.alphaMap,R.alphaMapTransform);if(F.bumpMap){if(R.bumpMap.value=F.bumpMap,$(F.bumpMap,R.bumpMapTransform),R.bumpScale.value=F.bumpScale,F.side===y6)R.bumpScale.value*=-1}if(F.normalMap){if(R.normalMap.value=F.normalMap,$(F.normalMap,R.normalMapTransform),R.normalScale.value.copy(F.normalScale),F.side===y6)R.normalScale.value.negate()}if(F.displacementMap)R.displacementMap.value=F.displacementMap,$(F.displacementMap,R.displacementMapTransform),R.displacementScale.value=F.displacementScale,R.displacementBias.value=F.displacementBias;if(F.emissiveMap)R.emissiveMap.value=F.emissiveMap,$(F.emissiveMap,R.emissiveMapTransform);if(F.specularMap)R.specularMap.value=F.specularMap,$(F.specularMap,R.specularMapTransform);if(F.alphaTest>0)R.alphaTest.value=F.alphaTest;let A=Q.get(F),I=A.envMap,V=A.envMapRotation;if(I){if(R.envMap.value=I,R.envMapRotation.value.setFromMatrix4(CY.makeRotationFromEuler(V)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)R.envMapRotation.value.premultiply(LH);R.reflectivity.value=F.reflectivity,R.ior.value=F.ior,R.refractionRatio.value=F.refractionRatio}if(F.lightMap)R.lightMap.value=F.lightMap,R.lightMapIntensity.value=F.lightMapIntensity,$(F.lightMap,R.lightMapTransform);if(F.aoMap)R.aoMap.value=F.aoMap,R.aoMapIntensity.value=F.aoMapIntensity,$(F.aoMap,R.aoMapTransform)}function Z(R,F){if(R.diffuse.value.copy(F.color),R.opacity.value=F.opacity,F.map)R.map.value=F.map,$(F.map,R.mapTransform)}function E(R,F){R.dashSize.value=F.dashSize,R.totalSize.value=F.dashSize+F.gapSize,R.scale.value=F.scale}function U(R,F,A,I){if(R.diffuse.value.copy(F.color),R.opacity.value=F.opacity,R.size.value=F.size*A,R.scale.value=I*0.5,F.map)R.map.value=F.map,$(F.map,R.uvTransform);if(F.alphaMap)R.alphaMap.value=F.alphaMap,$(F.alphaMap,R.alphaMapTransform);if(F.alphaTest>0)R.alphaTest.value=F.alphaTest}function Y(R,F){if(R.diffuse.value.copy(F.color),R.opacity.value=F.opacity,R.rotation.value=F.rotation,F.map)R.map.value=F.map,$(F.map,R.mapTransform);if(F.alphaMap)R.alphaMap.value=F.alphaMap,$(F.alphaMap,R.alphaMapTransform);if(F.alphaTest>0)R.alphaTest.value=F.alphaTest}function X(R,F){R.specular.value.copy(F.specular),R.shininess.value=Math.max(F.shininess,0.0001)}function N(R,F){if(F.gradientMap)R.gradientMap.value=F.gradientMap}function q(R,F){if(R.metalness.value=F.metalness,F.metalnessMap)R.metalnessMap.value=F.metalnessMap,$(F.metalnessMap,R.metalnessMapTransform);if(R.roughness.value=F.roughness,F.roughnessMap)R.roughnessMap.value=F.roughnessMap,$(F.roughnessMap,R.roughnessMapTransform);if(F.envMap)R.envMapIntensity.value=F.envMapIntensity}function D(R,F,A){if(R.ior.value=F.ior,F.diffuseRoughness>0){if(R.diffuseRoughness.value=F.diffuseRoughness,F.diffuseRoughnessMap)R.diffuseRoughnessMap.value=F.diffuseRoughnessMap,$(F.diffuseRoughnessMap,R.diffuseRoughnessMapTransform)}if(F.sheen>0){if(R.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),R.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)R.sheenColorMap.value=F.sheenColorMap,$(F.sheenColorMap,R.sheenColorMapTransform);if(F.sheenRoughnessMap)R.sheenRoughnessMap.value=F.sheenRoughnessMap,$(F.sheenRoughnessMap,R.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(R.clearcoat.value=F.clearcoat,R.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)R.clearcoatMap.value=F.clearcoatMap,$(F.clearcoatMap,R.clearcoatMapTransform);if(F.clearcoatRoughnessMap)R.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,$(F.clearcoatRoughnessMap,R.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(R.clearcoatNormalMap.value=F.clearcoatNormalMap,$(F.clearcoatNormalMap,R.clearcoatNormalMapTransform),R.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===y6)R.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)R.dispersion.value=F.dispersion;if(F.retroreflectivity>0)R.retroreflectivity.value=F.retroreflectivity;if(F.iridescence>0){if(R.iridescence.value=F.iridescence,R.iridescenceIOR.value=F.iridescenceIOR,R.iridescenceThicknessMinimum.value=F.iridescenceThicknessMinimum,R.iridescenceThicknessMaximum.value=F.iridescenceThicknessMaximum,F.iridescenceMap)R.iridescenceMap.value=F.iridescenceMap,$(F.iridescenceMap,R.iridescenceMapTransform);if(F.iridescenceThicknessMap)R.iridescenceThicknessMap.value=F.iridescenceThicknessMap,$(F.iridescenceThicknessMap,R.iridescenceThicknessMapTransform)}if(F.transmission>0){if(R.transmission.value=F.transmission,R.transmissionSamplerMap.value=A.texture,R.transmissionSamplerSize.value.set(A.width,A.height),F.transmissionMap)R.transmissionMap.value=F.transmissionMap,$(F.transmissionMap,R.transmissionMapTransform);if(R.thickness.value=F.thickness,F.thicknessMap)R.thicknessMap.value=F.thicknessMap,$(F.thicknessMap,R.thicknessMapTransform);R.attenuationDistance.value=F.attenuationDistance,R.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(R.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)R.anisotropyMap.value=F.anisotropyMap,$(F.anisotropyMap,R.anisotropyMapTransform)}if(R.specularIntensity.value=F.specularIntensity,R.specularColor.value.copy(F.specularColor),F.specularColorMap)R.specularColorMap.value=F.specularColorMap,$(F.specularColorMap,R.specularColorMapTransform);if(F.specularIntensityMap)R.specularIntensityMap.value=F.specularIntensityMap,$(F.specularIntensityMap,R.specularIntensityMapTransform)}function k(R,F){if(F.matcap)R.matcap.value=F.matcap}function w(R,F){let A=Q.get(F).light;R.referencePosition.value.setFromMatrixPosition(A.matrixWorld),R.nearDistance.value=A.shadow.camera.near,R.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:H,refreshMaterialUniforms:W}}function _Y(J,Q,$,H){let W={},K={};function Z(A,I){let V=I.program;H.uniformBlockBinding(A,V,W[A.id])}function E(A,I){let V=W[A.id];if(V===void 0)k(A),V=U(A),W[A.id]=V,A.addEventListener("dispose",R);let C=I.program;H.updateUBOMapping(A,C);let B=Q.render.frame;if(K[A.id]!==B)Y(A),K[A.id]=B}function U(A){let I=J.createBuffer(),V=A.__size,C=A.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,V,C),J.bindBuffer(J.UNIFORM_BUFFER,null),I}function Y(A){let I=W[A.id],V=A.uniforms,C=A.__cache;J.bindBuffer(J.UNIFORM_BUFFER,I);for(let B=0,G=V.length;B<G;B++){let L=V[B];if(Array.isArray(L))for(let _=0,y=L.length;_<y;_++)X(L[_],B,_,C);else X(L,B,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function X(A,I,V,C){if(q(A,I,V,C)===!0){let{__offset:B,value:G}=A;if(Array.isArray(G)){let L=0;for(let _=0;_<G.length;_++){let y=G[_],S=w(y,!0);N(y,A.__data,L),L+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else N(G,A.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,B,A.__data)}}function N(A,I,V){if(typeof A==="number"||typeof A==="boolean")I[V]=A;else if(A.isMatrix3)I[V]=A.elements[0],I[V+1]=A.elements[1],I[V+2]=A.elements[2],I[V+3]=0,I[V+4]=A.elements[3],I[V+5]=A.elements[4],I[V+6]=A.elements[5],I[V+7]=0,I[V+8]=A.elements[6],I[V+9]=A.elements[7],I[V+10]=A.elements[8],I[V+11]=0;else if(ArrayBuffer.isView(A))I.set(A.subarray(0,I.length-V),V);else A.toArray(I,V)}function q(A,I,V,C){let B=A.value,G=I+"_"+V;if(Array.isArray(B)){if(C[G]===void 0)C[G]=[];let L=C[G],_=!1;for(let y=0;y<B.length;y++)if(D(B[y],L,y)===!0)_=!0;return _}return D(B,C,G)}function D(A,I,V){if(I[V]===void 0){if(typeof A==="number"||typeof A==="boolean")I[V]=A;else if(ArrayBuffer.isView(A))I[V]=A.slice();else I[V]=A.clone();return!0}else{let C=I[V];if(typeof A==="number"||typeof A==="boolean"){if(C!==A)return I[V]=A,!0}else if(ArrayBuffer.isView(A))return!0;else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function k(A){let I=A.uniforms,V=0,C=16;for(let G=0,L=I.length;G<L;G++){let _=Array.isArray(I[G])?I[G]:[I[G]];for(let y=0,S=_.length;y<S;y++){let p=_[y],f=Array.isArray(p.value)?p.value:[p.value],v=Array.isArray(I[G])||Array.isArray(p.value),n=V;for(let x=0,J0=f.length;x<J0;x++){let c=f[x],r=w(c,v),z0=V%C,D0=z0%r.boundary,o=z0+D0;if(V+=D0,o!==0&&C-o<r.storage)V+=C-o;if(x===0)n=V;V+=r.storage}let t=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new t((V-n)/Float32Array.BYTES_PER_ELEMENT),p.__offset=n}}let B=V%C;if(B>0)V+=C-B;return A.__size=V,A.__cache={},this}function w(A,I){let V={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")V.boundary=4,V.storage=4;else if(A.isVector2)V.boundary=8,V.storage=8;else if(A.isVector3||A.isColor)V.boundary=16,V.storage=12;else if(A.isVector4)V.boundary=16,V.storage=16;else if(A.isMatrix3)V.boundary=16,V.storage=48;else if(A.isMatrix4)V.boundary=16,V.storage=64;else if(A.isTexture)_0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(A))V.boundary=16,V.storage=A.byteLength;else _0("WebGLRenderer: Unsupported uniform value type.",A);if(I===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function R(A){let I=A.target;I.removeEventListener("dispose",R),J.deleteBuffer(W[I.id]),delete W[I.id],delete K[I.id]}function F(){for(let A in W)J.deleteBuffer(W[A]);W={},K={}}return{bind:Z,update:E,dispose:F}}var TY=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),R7=null;function SY(){if(R7===null)R7=new WJ(TY,16,16,e7,q7),R7.name="DFG_LUT",R7.minFilter=d6,R7.magFilter=d6,R7.wrapS=x9,R7.wrapT=x9,R7.generateMipmaps=!1,R7.needsUpdate=!0;return R7}class PJ{constructor(J={}){let{canvas:Q=V$(),context:$=null,depth:H=!0,stencil:W=!1,alpha:K=!1,antialias:Z=!1,premultipliedAlpha:E=!0,preserveDrawingBuffer:U=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:X=!1,reversedDepthBuffer:N=!1,outputBufferType:q=H7}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=K;let k=q,w=new Set([N5,G5,X5]),R=new Set([H7,x7,a8,r7,U5,Y5]),F=new Uint32Array(4),A=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},V=null,C=null,B=[],G=[],L=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=G7,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,y=!1,S=null,p=null,f=null,v=null;this._outputColorSpace=n9;let n=0,t=0,x=null,J0=-1,c=null,r=new K6,z0=new K6,D0=null,o=new j0(0),Q0=0,k0=Q.width,I0=Q.height,C0=1,L0=null,o0=null,g0=new K6(0,0,k0,I0),v0=new K6(0,0,k0,I0),H6=!1,n0=new i7,U6=new t9,X6=!1,L6=!1,i6=new Z6,Y6=new l,z6=new K6,h6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_6=!1;function o6(){return x===null?C0:1}let j=$;function a6(M,T){return Q.getContext(M,T)}let r0,M6,Y0,J6,T0,y0,w6,z,O,h,e,i,H0,Z0,d,s,K0,B0,P,u,a,$0,X0;try{let M={alpha:!0,depth:H,stencil:W,antialias:Z,premultipliedAlpha:E,preserveDrawingBuffer:U,powerPreference:Y,failIfMajorPerformanceCaveat:X};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${IQ}`);if(Q.addEventListener("webglcontextlost",W0,!1),Q.addEventListener("webglcontextrestored",h0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),j===null){if(j=a6("webgl2",M),j===null)if(a6("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}q0()}catch(M){throw Q.removeEventListener("webglcontextlost",W0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),P0("WebGLRenderer: "+M.message),M}function q0(){if(r0=new mE(j),r0.init(),a=new BY(j,r0),M6=new SE(j,r0,J,a),Y0=new VY(j,r0),M6.reversedDepthBuffer&&N)Y0.buffers.depth.setReversed(!0);p=j.createFramebuffer(),f=j.createFramebuffer(),v=j.createFramebuffer(),J6=new cE(j),T0=new UY,y0=new wY(j,r0,Y0,T0,M6,a,J6),w6=new lE(_),z=new uW(j),$0=new _E(j,z),O=new dE(j,z,J6,$0),h=new sE(j,O,z,$0,J6),B0=new nE(j,M6,y0),d=new jE(T0),e=new EY(_,w6,r0,M6,$0,d),i=new PY(_,T0),H0=new XY,Z0=new DY(r0),K0=new PE(_,w6,Y0,h,D,E),s=new zY(_,h,M6),X0=new _Y(j,J6,M6,Y0),P=new TE(j,r0,J6),u=new uE(j,r0,J6),J6.programs=e.programs,_.capabilities=M6,_.extensions=r0,_.properties=T0,_.renderLists=H0,_.shadowMap=s,_.state=Y0,_.info=J6}if(k!==H7)L=new oE(k,Q.width,Q.height,Z,H,W);let F0=new kH(_,j);this.xr=F0,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let M=r0.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=r0.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return C0},this.setPixelRatio=function(M){if(M===void 0||M===C0)return;C0=M,this.setSize(k0,I0,!1)},this.getSize=function(M){return M.set(k0,I0)},this.setSize=function(M,T,m=!0){if(F0.isPresenting){_0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(k0=M,I0=T,Q.width=Math.floor(M*C0),Q.height=Math.floor(T*C0),m===!0)Q.style.width=M+"px",Q.style.height=T+"px";if(L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,M,T)},this.getDrawingBufferSize=function(M){return M.set(k0*C0,I0*C0).floor()},this.setDrawingBufferSize=function(M,T,m){if(k0=M,I0=T,C0=m,Q.width=Math.floor(M*m),Q.height=Math.floor(T*m),L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,M,T)},this.setEffects=function(M){if(k===H7){P0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let T=0;T<M.length;T++)if(M[T].isOutputPass===!0){_0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(r)},this.getViewport=function(M){return M.copy(g0)},this.setViewport=function(M,T,m,b){if(M.isVector4)g0.set(M.x,M.y,M.z,M.w);else g0.set(M,T,m,b);Y0.viewport(r.copy(g0).multiplyScalar(o6()).round())},this.getScissor=function(M){return M.copy(v0)},this.setScissor=function(M,T,m,b){if(M.isVector4)v0.set(M.x,M.y,M.z,M.w);else v0.set(M,T,m,b);Y0.scissor(z0.copy(v0).multiplyScalar(o6()).round())},this.getScissorTest=function(){return H6},this.setScissorTest=function(M){Y0.setScissorTest(H6=M)},this.setOpaqueSort=function(M){L0=M},this.setTransparentSort=function(M){o0=M},this.getClearColor=function(M){return M.copy(K0.getClearColor())},this.setClearColor=function(){K0.setClearColor(...arguments)},this.getClearAlpha=function(){return K0.getClearAlpha()},this.setClearAlpha=function(){K0.setClearAlpha(...arguments)},this.clear=function(M=!0,T=!0,m=!0){let b=0;if(M){let g=!1;if(x!==null){let E0=x.texture.format;g=w.has(E0)}if(g){let E0=x.texture.type,O0=R.has(E0),U0=K0.getClearColor(),R0=K0.getClearAlpha(),A0=U0.r,S0=U0.g,d0=U0.b;if(O0)F[0]=A0,F[1]=S0,F[2]=d0,F[3]=R0,j.clearBufferuiv(j.COLOR,0,F);else A[0]=A0,A[1]=S0,A[2]=d0,A[3]=R0,j.clearBufferiv(j.COLOR,0,A)}else b|=j.COLOR_BUFFER_BIT}if(T)b|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)b|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(b!==0)j.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),S=M},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",W0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),L!==null)L.dispose();K0.dispose(),H0.dispose(),Z0.dispose(),y0.dispose(),T0.dispose(),w6.dispose(),h.dispose(),O.dispose(),$0.dispose(),X0.dispose(),e.dispose(),F0.dispose(),F0.removeEventListener("sessionstart",dJ),F0.removeEventListener("sessionend",uJ),p7.stop()};function W0(M){M.preventDefault(),r5("WebGLRenderer: Context Lost."),y=!0}function h0(){r5("WebGLRenderer: Context Restored."),y=!1;let M=J6.autoReset,T=s.enabled,m=s.autoUpdate,b=s.needsUpdate,g=s.type;q0(),J6.autoReset=M,s.enabled=T,s.autoUpdate=m,s.needsUpdate=b,s.type=g}function w0(M){P0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function G0(M){let T=M.target;T.removeEventListener("dispose",G0),x0(T)}function x0(M){G6(M),T0.remove(M)}function G6(M){let T=T0.get(M).programs;if(T!==void 0){if(T.forEach(function(m){e.releaseProgram(m)}),M.isShaderMaterial||M.isNodeMaterial)e.releaseShaderCache(M)}}this.renderBufferDirect=function(M,T,m,b,g,E0){if(T===null)T=h6;let O0=g.isMesh&&g.matrixWorld.determinantAffine()<0,U0=uH(M,T,m,b,g);Y0.setMaterial(b,O0);let R0=m.index,A0=1;if(b.wireframe===!0){if(R0=O.getWireframeAttribute(m),R0===void 0)return;A0=2}let S0=m.drawRange,d0=m.attributes.position,V0=S0.start*A0,p0=(S0.start+S0.count)*A0;if(E0!==null)V0=Math.max(V0,E0.start*A0),p0=Math.min(p0,(E0.start+E0.count)*A0);if(R0!==null)V0=Math.max(V0,0),p0=Math.min(p0,R0.count);else if(d0!==void 0&&d0!==null)V0=Math.max(V0,0),p0=Math.min(p0,d0.count);let E6=p0-V0;if(E6<0||E6===1/0)return;$0.setup(g,b,U0,m,R0);let Q6,t0=P;if(R0!==null)Q6=z.get(R0),t0=u,t0.setIndex(Q6);if(g.isMesh)if(b.wireframe===!0)Y0.setLineWidth(b.wireframeLinewidth*o6()),t0.setMode(j.LINES);else t0.setMode(j.TRIANGLES);else if(g.isLine){let B6=b.linewidth;if(B6===void 0)B6=1;if(Y0.setLineWidth(B6*o6()),g.isLineSegments)t0.setMode(j.LINES);else if(g.isLineLoop)t0.setMode(j.LINE_LOOP);else t0.setMode(j.LINE_STRIP)}else if(g.isPoints)t0.setMode(j.POINTS);else if(g.isSprite)t0.setMode(j.TRIANGLES);if(g.isBatchedMesh)if(!r0.get("WEBGL_multi_draw")){let{_multiDrawStarts:B6,_multiDrawCounts:M0,_multiDrawCount:T6}=g,s0=R0?z.get(R0).bytesPerElement:1,l7=T0.get(b).currentProgram.getUniforms();for(let A6=0;A6<T6;A6++)l7.setValue(j,"_gl_DrawID",A6),t0.render(B6[A6]/s0,M0[A6])}else t0.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)t0.renderInstances(V0,E6,g.count);else if(m.isInstancedBufferGeometry){let B6=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,M0=Math.min(m.instanceCount,B6);t0.renderInstances(V0,E6,M0)}else t0.render(V0,E6)};function l6(M,T,m,b){if(S!==null&&M.isNodeMaterial)S.setObject(b,M);if(X6===!0)d.setState(M,m,!1);if(M.transparent===!0&&M.side===X7&&M.forceSinglePass===!1)M.side=y6,M.needsUpdate=!0,x8(M,T,b),M.side=P8,M.needsUpdate=!0,x8(M,T,b),M.side=X7;else x8(M,T,b)}this.compile=function(M,T,m=null){if(m===null)m=M;if(S!==null)S.renderStart(M,T,m);if(C=Z0.get(m),C.init(T),G.push(C),m.traverseVisible(function(g){if(g.isLight&&g.layers.test(T.layers)){if(C.pushLight(g),g.castShadow)C.pushShadow(g)}}),M!==m)M.traverseVisible(function(g){if(g.isLight&&g.layers.test(T.layers)){if(C.pushLight(g),g.castShadow)C.pushShadow(g)}});if(C.setupLights(),S!==null)S.updateLights(C.state.lightsArray);if(L6=this.localClippingEnabled,X6=d.init(this.clippingPlanes,L6),X6===!0)d.setGlobalState(this.clippingPlanes,T);if(S!==null)s.render(C.state.shadowsArray,m,T);let b=new Set;if(M.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let E0=g.material;if(E0)if(Array.isArray(E0))for(let O0=0;O0<E0.length;O0++){let U0=E0[O0];l6(U0,m,T,g),b.add(U0)}else l6(E0,m,T,g),b.add(E0)}),C=G.pop(),S!==null)S.renderEnd();return b},this.compileAsync=function(M,T,m=null){let b=this.compile(M,T,m);return new Promise((g)=>{function E0(){if(b.forEach(function(O0){let R0=T0.get(O0).currentProgram;if(R0===void 0||R0.isReady())b.delete(O0)}),b.size===0){g(M);return}setTimeout(E0,10)}if(r0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let B1=null;function mH(M){if(B1)B1(M)}function dJ(){p7.stop()}function uJ(){p7.start()}let p7=new $H;if(p7.setAnimationLoop(mH),typeof self!=="undefined")p7.setContext(self);this.setAnimationLoop=function(M){B1=M,F0.setAnimationLoop(M),M===null?p7.stop():p7.start()},F0.addEventListener("sessionstart",dJ),F0.addEventListener("sessionend",uJ),this.render=function(M,T){if(T!==void 0&&T.isCamera!==!0){P0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(S!==null)S.renderStart(M,T);let m=F0.enabled===!0&&F0.isPresenting===!0,b=L!==null&&(x===null||m)&&L.begin(_,x);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(F0.enabled===!0&&F0.isPresenting===!0&&(L===null||L.isCompositing()===!1)){if(F0.cameraAutoUpdate===!0)F0.updateCamera(T);T=F0.getCamera()}if(M.isScene===!0)M.onBeforeRender(_,M,T,x);if(C=Z0.get(M,G.length),C.init(T),C.state.textureUnits=y0.getTextureUnits(),G.push(C),i6.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)U6.setFromArrayCamera(T);else n0.setFromProjectionMatrix(i6,a5,T.reversedDepth);if(L6=this.localClippingEnabled,X6=d.init(this.clippingPlanes,L6),V=H0.get(M,B.length),V.init(),B.push(V),this.info.render.frame++,F0.enabled===!0&&F0.isPresenting===!0){let O0=_.xr.getDepthSensingMesh();if(O0!==null)A1(O0,T,-1/0,_.sortObjects)}if(A1(M,T,0,_.sortObjects),V.finish(),S!==null)S.updateLights(C.state.lightsArray);if(_.sortObjects===!0)V.sort(L0,o0);if(_6=F0.enabled===!1||F0.isPresenting===!1||F0.hasDepthSensing()===!1,_6)K0.addToRenderList(V,M);if(this.info.autoReset===!0)this.info.reset();if(X6===!0)d.beginShadows();let g=C.state.shadowsArray;if(s.render(g,M,T),X6===!0)d.endShadows();if((b&&L.hasRenderPass())===!1){let{opaque:O0,transmissive:U0}=V;if(C.setupLights(),T.isArrayCamera){let R0=T.cameras;if(U0.length>0)for(let A0=0,S0=R0.length;A0<S0;A0++){let d0=R0[A0];nJ(O0,U0,M,d0)}if(_6)K0.render(M);for(let A0=0,S0=R0.length;A0<S0;A0++){let d0=R0[A0];cJ(V,M,d0,d0.viewport)}}else{if(U0.length>0)nJ(O0,U0,M,T);if(_6)K0.render(M);cJ(V,M,T)}}if(x!==null&&t===0)y0.updateMultisampleRenderTarget(x),y0.updateRenderTargetMipmap(x);if(b)L.end(_);if(M.isScene===!0)M.onAfterRender(_,M,T);if($0.resetDefaultState(),J0=-1,c=null,G.pop(),G.length>0){if(C=G[G.length-1],y0.setTextureUnits(C.state.textureUnits),X6===!0)d.setGlobalState(_.clippingPlanes,C.state.camera)}else C=null;if(B.pop(),B.length>0)V=B[B.length-1];else V=null;if(S!==null)S.renderEnd()};function A1(M,T,m,b){if(M.visible===!1)return;if(M.layers.test(T.layers)){if(M.isGroup)m=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(T)}else if(M.isLight){if(C.pushLight(M),M.castShadow)C.pushShadow(M)}else if(M.isSprite){let O0=T.isArrayCamera?U6:n0;if(!M.frustumCulled||M.intersectsFrustum(O0)){if(b)z6.setFromMatrixPosition(M.matrixWorld).applyMatrix4(i6);let U0=h.update(M),R0=M.material;if(R0.visible)V.push(M,U0,R0,m,z6.z,null,T)}}else if(M.isMesh||M.isLine||M.isPoints){let O0=T.isArrayCamera?U6:n0;if(!M.frustumCulled||M.intersectsFrustum(O0)){let U0=h.update(M),R0=M.material;if(b){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();z6.copy(M.boundingSphere.center)}else{if(U0.boundingSphere===null)U0.computeBoundingSphere();z6.copy(U0.boundingSphere.center)}z6.applyMatrix4(M.matrixWorld).applyMatrix4(i6)}if(Array.isArray(R0)){let A0=U0.groups;for(let S0=0,d0=A0.length;S0<d0;S0++){let V0=A0[S0],p0=R0[V0.materialIndex];if(p0&&p0.visible)V.push(M,U0,p0,m,z6.z,V0,T)}}else if(R0.visible)V.push(M,U0,R0,m,z6.z,null,T)}}}let E0=M.children;for(let O0=0,U0=E0.length;O0<U0;O0++)A1(E0[O0],T,m,b)}function cJ(M,T,m,b){let{opaque:g,transmissive:E0,transparent:O0}=M;if(C.setupLightsView(m),X6===!0)d.setGlobalState(_.clippingPlanes,m);if(b)Y0.viewport(r.copy(b));if(g.length>0)G9(g,T,m);if(E0.length>0)G9(E0,T,m);if(O0.length>0)G9(O0,T,m);Y0.buffers.depth.setTest(!0),Y0.buffers.depth.setMask(!0),Y0.buffers.color.setMask(!0),Y0.setPolygonOffset(!1)}function nJ(M,T,m,b){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[b.id]===void 0){let V0=r0.has("EXT_color_buffer_half_float")||r0.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[b.id]=new u6(1,1,{generateMipmaps:!0,type:V0?q7:H7,minFilter:T8,samples:Math.max(4,M6.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:u0.workingColorSpace})}let E0=C.state.transmissionRenderTarget[b.id],O0=b.viewport||r;E0.setSize(O0.z*_.transmissionResolutionScale,O0.w*_.transmissionResolutionScale);let U0=_.getRenderTarget(),R0=_.getActiveCubeFace(),A0=_.getActiveMipmapLevel();if(_.setRenderTarget(E0),_.getClearColor(o),Q0=_.getClearAlpha(),Q0<1)_.setClearColor(16777215,0.5);if(_.clear(),_6)K0.render(m);let S0=_.toneMapping;_.toneMapping=G7;let d0=b.viewport;if(b.viewport!==void 0)b.viewport=void 0;if(C.setupLightsView(b),X6===!0)d.setGlobalState(_.clippingPlanes,b);if(G9(M,m,b),y0.updateMultisampleRenderTarget(E0),y0.updateRenderTargetMipmap(E0),r0.has("WEBGL_multisampled_render_to_texture")===!1){let V0=!1;for(let p0=0,E6=T.length;p0<E6;p0++){let Q6=T[p0],{object:t0,geometry:B6,material:M0,group:T6}=Q6;if(M0.side===X7&&t0.layers.test(b.layers)){let s0=M0.side;M0.side=y6,M0.needsUpdate=!0,sJ(t0,m,b,B6,M0,T6),M0.side=s0,M0.needsUpdate=!0,V0=!0}}if(V0===!0)y0.updateMultisampleRenderTarget(E0),y0.updateRenderTargetMipmap(E0)}if(_.setRenderTarget(U0,R0,A0),_.setClearColor(o,Q0),d0!==void 0)b.viewport=d0;_.toneMapping=S0}function G9(M,T,m){let b=T.isScene===!0?T.overrideMaterial:null;for(let g=0,E0=M.length;g<E0;g++){let O0=M[g],{object:U0,geometry:R0,group:A0}=O0,S0=O0.material;if(S0.allowOverride===!0&&b!==null)S0=b;if(U0.layers.test(m.layers))sJ(U0,T,m,R0,S0,A0)}}function sJ(M,T,m,b,g,E0){if(S!==null&&g.isNodeMaterial)S.setObject(M,g);if(M.onBeforeRender(_,T,m,b,g,E0),M.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),g.onBeforeRender(_,T,m,b,M,E0),g.transparent===!0&&g.side===X7&&g.forceSinglePass===!1)g.side=y6,g.needsUpdate=!0,_.renderBufferDirect(m,T,b,g,M,E0),g.side=P8,g.needsUpdate=!0,_.renderBufferDirect(m,T,b,g,M,E0),g.side=X7;else _.renderBufferDirect(m,T,b,g,M,E0);M.onAfterRender(_,T,m,b,g,E0)}function iJ(M){let T=0;for(let m of M)if(m.texture!==null)T++;return T}function x8(M,T,m){if(T.isScene!==!0)T=h6;let b=T0.get(M),g=C.state.lights,E0=C.state.shadowsArray,O0=g.state.version,U0=e.getParameters(M,g.state,E0,T,m,C.state.lightProbeGridArray),R0=e.getProgramCacheKey(U0),A0=b.programs;b.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,b.fog=T.fog;let S0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(b.envMap=w6.get(M.envMap||b.environment,S0),b.envMapRotation=b.environment!==null&&M.envMap===null?T.environmentRotation:M.envMapRotation,A0===void 0)M.addEventListener("dispose",G0),A0=new Map,b.programs=A0,b.programVariants=new Map;let d0=A0.get(R0);if(d0!==void 0){if(b.currentProgram===d0&&b.lightsStateVersion===O0)return aJ(M,U0),d0}else{if(U0.uniforms=e.getUniforms(M),S!==null&&M.isNodeMaterial)S.build(M,m,U0);M.onBeforeCompile(U0,_),d0=e.acquireProgram(U0,R0),A0.set(R0,d0),b.uniforms=U0.uniforms}let V0=b.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)V0.clippingPlanes=d.uniform;if(aJ(M,U0),b.needsLights=nH(M),b.lightsStateVersion=O0,b.needsLights)V0.ambientLightColor.value=g.state.ambient,V0.sunLights.value=g.state.sun,V0.sunLightShadows.value=g.state.sunShadow,V0.directionalLights.value=g.state.directional,V0.directionalLightShadows.value=g.state.directionalShadow,V0.spotLights.value=g.state.spot,V0.spotLightShadows.value=g.state.spotShadow,V0.rectAreaLights.value=g.state.rectArea,V0.ltc_1.value=g.state.rectAreaLTC1,V0.ltc_2.value=g.state.rectAreaLTC2,V0.pointLights.value=g.state.point,V0.pointLightShadows.value=g.state.pointShadow,V0.hemisphereLights.value=g.state.hemi,V0.sunShadowMatrix.value=g.state.sunShadowMatrix,V0.sunShadowCascade.value=g.state.sunShadowCascade,V0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,V0.spotLightMatrix.value=g.state.spotLightMatrix,V0.spotLightMap.value=g.state.spotLightMap,V0.pointShadowMatrix.value=g.state.pointShadowMatrix;return b.numLightProbeGrids=iJ(C.state.lightProbeGridArray),b.currentProgram=d0,b.uniformsList=null,d0}function dH(M,T,m,b,g){let E0=T0.get(M),O0=E0.currentProgram.id+","+b+","+g,U0=E0.programVariants.get(O0);if(U0===void 0)U0=x8(M,T,m),E0.programVariants.set(O0,U0);else E0.currentProgram=U0,E0.uniformsList=null,E0.outputColorSpace=b,E0.toneMapping=g;return U0}function oJ(M){if(M.uniformsList===null){let T=M.currentProgram.getUniforms();M.uniformsList=E9.seqWithValue(T.seq,M.uniforms)}return M.uniformsList}function aJ(M,T){let m=T0.get(M);m.outputColorSpace=T.outputColorSpace,m.batching=T.batching,m.batchingColor=T.batchingColor,m.instancing=T.instancing,m.instancingColor=T.instancingColor,m.instancingMorph=T.instancingMorph,m.skinning=T.skinning,m.morphTargets=T.morphTargets,m.morphNormals=T.morphNormals,m.morphColors=T.morphColors,m.morphTargetsCount=T.morphTargetsCount,m.numClippingPlanes=T.numClippingPlanes,m.numIntersection=T.numClipIntersection,m.vertexAlphas=T.vertexAlphas,m.vertexTangents=T.vertexTangents,m.toneMapping=T.toneMapping}function uH(M,T,m,b,g){if(T.isScene!==!0)T=h6;y0.resetTextureUnits();let E0=T.fog,O0=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,U0=x===null?_.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:u0.workingColorSpace,R0=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,A0=w6.get(b.envMap||O0,R0),S0=b.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,d0=!!m.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),V0=!!m.morphAttributes.position,p0=!!m.morphAttributes.normal,E6=!!m.morphAttributes.color,Q6=G7;if(b.toneMapped){if(x===null||x.isXRRenderTarget===!0)Q6=_.toneMapping}let t0=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,B6=t0!==void 0?t0.length:0,M0=T0.get(b),T6=C.state.lights;if(X6===!0){if(L6===!0||M!==c){let W6=M===c&&b.id===J0;d.setState(b,M,W6)}}let s0=!1,l7=!1;if(b.version===M0.__version){if(M0.needsLights&&M0.lightsStateVersion!==T6.state.version)s0=!0;else if(g.isBatchedMesh&&M0.batching===!1)s0=!0;else if(!g.isBatchedMesh&&M0.batching===!0)s0=!0;else if(g.isBatchedMesh&&M0.batchingColor===!0&&g._colorsTexture===null)s0=!0;else if(g.isBatchedMesh&&M0.batchingColor===!1&&g._colorsTexture!==null)s0=!0;else if(g.isInstancedMesh&&M0.instancing===!1)s0=!0;else if(!g.isInstancedMesh&&M0.instancing===!0)s0=!0;else if(g.isSkinnedMesh&&M0.skinning===!1)s0=!0;else if(!g.isSkinnedMesh&&M0.skinning===!0)s0=!0;else if(g.isInstancedMesh&&M0.instancingColor===!0&&g.instanceColor===null)s0=!0;else if(g.isInstancedMesh&&M0.instancingColor===!1&&g.instanceColor!==null)s0=!0;else if(g.isInstancedMesh&&M0.instancingMorph===!0&&g.morphTexture===null)s0=!0;else if(g.isInstancedMesh&&M0.instancingMorph===!1&&g.morphTexture!==null)s0=!0;else if(M0.envMap!==A0)s0=!0;else if(b.fog===!0&&M0.fog!==E0)s0=!0;else if(M0.numClippingPlanes!==void 0&&(M0.numClippingPlanes!==d.numPlanes||M0.numIntersection!==d.numIntersection))s0=!0;else if(M0.vertexAlphas!==S0)s0=!0;else if(M0.vertexTangents!==d0)s0=!0;else if(M0.morphTargets!==V0)s0=!0;else if(M0.morphNormals!==p0)s0=!0;else if(M0.morphColors!==E6)s0=!0;else if(M0.morphTargetsCount!==B6)s0=!0;else if(M0.numLightProbeGrids!==iJ(C.state.lightProbeGridArray))s0=!0;else if(M0.outputColorSpace!==U0||M0.toneMapping!==Q6)l7=!0}else s0=!0,M0.__version=b.version;let A6=M0.currentProgram;if(s0===!0||l7===!0){if(A6=l7===!0?dH(b,T,g,U0,Q6):x8(b,T,g),S&&b.isNodeMaterial)S.onUpdateProgram(b,A6,M0)}let N9=!1,j7=!1,m7=!1,c0=A6.getUniforms(),k6=M0.uniforms;if(Y0.useProgram(A6.program))N9=!0,j7=!0,m7=!0;if(b.id!==J0)J0=b.id,j7=!0;if(N9||c!==M){if(Y0.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();c0.setValue(j,"projectionMatrix",M.projectionMatrix),c0.setValue(j,"viewMatrix",M.matrixWorldInverse);let q6=c0.map.cameraPosition;if(q6!==void 0)q6.setValue(j,Y6.setFromMatrixPosition(M.matrixWorld));if(M6.logarithmicDepthBuffer)c0.setValue(j,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)c0.setValue(j,"isOrthographic",M.isOrthographicCamera===!0);if(c!==M)c=M,j7=!0,m7=!0}if(M0.needsLights){if(T6.state.sunShadowMap.length>0)c0.setValue(j,"sunShadowMap",T6.state.sunShadowMap,y0);if(T6.state.directionalShadowMap.length>0)c0.setValue(j,"directionalShadowMap",T6.state.directionalShadowMap,y0);if(T6.state.spotShadowMap.length>0)c0.setValue(j,"spotShadowMap",T6.state.spotShadowMap,y0);if(T6.state.pointShadowMap.length>0)c0.setValue(j,"pointShadowMap",T6.state.pointShadowMap,y0)}if(g.isSkinnedMesh){c0.setOptional(j,g,"bindMatrix"),c0.setOptional(j,g,"bindMatrixInverse");let W6=g.skeleton;if(W6){if(W6.boneTexture===null)W6.computeBoneTexture();c0.setValue(j,"boneTexture",W6.boneTexture,y0)}}if(g.isBatchedMesh){if(c0.setOptional(j,g,"batchingTexture"),c0.setValue(j,"batchingTexture",g._matricesTexture,y0),c0.setOptional(j,g,"batchingIdTexture"),c0.setValue(j,"batchingIdTexture",g._indirectTexture,y0),c0.setOptional(j,g,"batchingColorTexture"),g._colorsTexture!==null)c0.setValue(j,"batchingColorTexture",g._colorsTexture,y0)}let r6=m.morphAttributes;if(r6.position!==void 0||r6.normal!==void 0||r6.color!==void 0)B0.update(g,m,A6);if(j7||M0.receiveShadow!==g.receiveShadow)M0.receiveShadow=g.receiveShadow,c0.setValue(j,"receiveShadow",g.receiveShadow);if((b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&T.environment!==null)k6.envMapIntensity.value=T.environmentIntensity;if(k6.dfgLUT!==void 0)k6.dfgLUT.value=SY();if(j7){if(c0.setValue(j,"toneMappingExposure",_.toneMappingExposure),M0.needsLights)cH(k6,m7);if(E0&&b.fog===!0)i.refreshFogUniforms(k6,E0);if(i.refreshMaterialUniforms(k6,b,C0,I0,C.state.transmissionRenderTarget[M.id]),M0.needsLights&&M0.numLightProbeGrids>0){let W6=I,q6=0;for(let K7 of C.state.lightProbeGridArray){if(K7.texture===null)continue;W6.textures[q6]=K7.texture,W6.min[q6]=K7.boundingBox.min,W6.max[q6]=K7.boundingBox.max,W6.resolution[q6]=K7.resolution,W6.intensity[q6]=K7.intensity,q6++}for(let K7 in W6)W6[K7].length=q6;k6.probesSH.value=W6.textures,k6.probesMin.value=W6.min,k6.probesMax.value=W6.max,k6.probesResolution.value=W6.resolution,k6.probesIntensity.value=W6.intensity}E9.upload(j,oJ(M0),k6,y0)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0)E9.upload(j,oJ(M0),k6,y0),b.uniformsNeedUpdate=!1;if(b.isSpriteMaterial)c0.setValue(j,"center",g.center);if(c0.setValue(j,"modelViewMatrix",g.modelViewMatrix),c0.setValue(j,"normalMatrix",g.normalMatrix),c0.setValue(j,"modelMatrix",g.matrixWorld),b.uniformsGroups!==void 0){let W6=b.uniformsGroups;for(let q6=0,K7=W6.length;q6<K7;q6++){let tJ=W6[q6];X0.update(tJ,A6),X0.bind(tJ,A6)}}return A6}function cH(M,T){M.ambientLightColor.needsUpdate=T,M.sunLights.needsUpdate=T,M.sunLightShadows.needsUpdate=T,M.directionalLights.needsUpdate=T,M.directionalLightShadows.needsUpdate=T,M.pointLights.needsUpdate=T,M.pointLightShadows.needsUpdate=T,M.spotLights.needsUpdate=T,M.spotLightShadows.needsUpdate=T,M.rectAreaLights.needsUpdate=T,M.hemisphereLights.needsUpdate=T}function nH(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return n},this.getActiveMipmapLevel=function(){return t},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(M,T,m){let b=T0.get(M);if(b.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1)b.__useRenderToTexture=!1;T0.get(M.texture).__webglTexture=T,T0.get(M.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:m,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,T){let m=T0.get(M);m.__webglFramebuffer=T,m.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(M,T=0,m=0){x=M,n=T,t=m;let b=null,g=!1,E0=!1;if(M){let U0=T0.get(M);if(U0.__useDefaultFramebuffer!==void 0){Y0.bindFramebuffer(j.FRAMEBUFFER,U0.__webglFramebuffer),r.copy(M.viewport),z0.copy(M.scissor),D0=M.scissorTest,Y0.viewport(r),Y0.scissor(z0),Y0.setScissorTest(D0),J0=-1;return}else if(U0.__webglFramebuffer===void 0)y0.setupRenderTarget(M);else if(U0.__hasExternalTextures)y0.rebindTextures(M,T0.get(M.texture).__webglTexture,T0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let S0=M.depthTexture;if(U0.__boundDepthTexture!==S0){if(S0!==null&&T0.has(S0)&&(M.width!==S0.image.width||M.height!==S0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");y0.setupDepthRenderbuffer(M)}}let R0=M.texture;if(R0.isData3DTexture||R0.isDataArrayTexture||R0.isCompressedArrayTexture)E0=!0;let A0=T0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(A0[T]))b=A0[T][m];else b=A0[T];g=!0}else if(M.samples>0&&y0.useMultisampledRTT(M)===!1)b=T0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(A0))b=A0[m];else b=A0;r.copy(M.viewport),z0.copy(M.scissor),D0=M.scissorTest}else r.copy(g0).multiplyScalar(C0).round(),z0.copy(v0).multiplyScalar(C0).round(),D0=H6;if(m!==0)b=p;if(Y0.bindFramebuffer(j.FRAMEBUFFER,b))Y0.drawBuffers(M,b);if(Y0.viewport(r),Y0.scissor(z0),Y0.setScissorTest(D0),g){let U0=T0.get(M.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+T,U0.__webglTexture,m)}else if(E0){let U0=T;for(let R0=0;R0<M.textures.length;R0++){let A0=T0.get(M.textures[R0]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+R0,A0.__webglTexture,m,U0)}}else if(M!==null&&m!==0){let U0=T0.get(M.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,U0.__webglTexture,m)}J0=-1};function rJ(M){let T=T0.get(M);if(T.__readFormat!==M.format||T.__readType!==M.type)T.__readFormat=M.format,T.__readType=M.type,T.__formatReadable=M6.textureFormatReadable(M.format),T.__typeReadable=M6.textureTypeReadable(M.type);return T}if(this.readRenderTargetPixels=function(M,T,m,b,g,E0,O0,U0=0){if(!(M&&M.isWebGLRenderTarget)){P0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let R0=T0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&O0!==void 0)R0=R0[O0];if(Array.isArray(R0))R0=R0[0];if(R0){let A0=Y0.getBoundFramebuffer(j.READ_FRAMEBUFFER);Y0.bindFramebuffer(j.READ_FRAMEBUFFER,R0);try{let S0=M.textures[U0],d0=S0.format,V0=S0.type;if(M.textures.length>1)j.readBuffer(j.COLOR_ATTACHMENT0+U0);let p0=rJ(S0);if(p0.__formatReadable===!1){P0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(p0.__typeReadable===!1){P0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=M.width-b&&(m>=0&&m<=M.height-g))j.readPixels(T,m,b,g,a.convert(d0),a.convert(V0),E0)}finally{Y0.bindFramebuffer(j.READ_FRAMEBUFFER,A0)}}},this.readRenderTargetPixelsAsync=async function(M,T,m,b,g,E0,O0,U0=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let R0=T0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&O0!==void 0)R0=R0[O0];if(Array.isArray(R0))R0=R0[0];if(R0)if(T>=0&&T<=M.width-b&&(m>=0&&m<=M.height-g)){let A0=Y0.getBoundFramebuffer(j.READ_FRAMEBUFFER);Y0.bindFramebuffer(j.READ_FRAMEBUFFER,R0);let S0=M.textures[U0],d0=S0.format,V0=S0.type;if(M.textures.length>1)j.readBuffer(j.COLOR_ATTACHMENT0+U0);let p0=rJ(S0);if(p0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(p0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let E6=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,E6),j.bufferData(j.PIXEL_PACK_BUFFER,E0.byteLength,j.STREAM_READ),j.readPixels(T,m,b,g,a.convert(d0),a.convert(V0),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Y0.bindFramebuffer(j.READ_FRAMEBUFFER,A0);let Q6=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await B$(j,Q6,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,E6),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,E0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(E6),j.deleteSync(Q6),E0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,T=null,m=0){let b=Math.pow(2,-m),g=Math.floor(M.image.width*b),E0=Math.floor(M.image.height*b),O0=T!==null?T.x:0,U0=T!==null?T.y:0;y0.setTexture2D(M,0),Y0.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,m,0,0,O0,U0,g,E0),Y0.unbindTexture()},this.copyTextureToTexture=function(M,T,m=null,b=null,g=0,E0=0){let O0,U0,R0,A0,S0,d0,V0,p0,E6,Q6=M.isCompressedTexture?M.mipmaps[E0]:M.image;if(m!==null)O0=m.max.x-m.min.x,U0=m.max.y-m.min.y,R0=m.isBox3?m.max.z-m.min.z:1,A0=m.min.x,S0=m.min.y,d0=m.isBox3?m.min.z:0;else{let c0=Math.pow(2,-g);if(O0=Math.floor(M.width*c0),U0=Math.floor(M.height*c0),M.isDataArrayTexture)R0=Q6.depth;else if(M.isData3DTexture)R0=Math.floor(Q6.depth*c0);else R0=1;A0=0,S0=0,d0=0}if(b!==null)V0=b.x,p0=b.y,E6=b.z;else V0=0,p0=0,E6=0;let t0=a.convert(T.format),B6=a.convert(T.type),M0;if(T.isData3DTexture)y0.setTexture3D(T,0),M0=j.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)y0.setTexture2DArray(T,0),M0=j.TEXTURE_2D_ARRAY;else y0.setTexture2D(T,0),M0=j.TEXTURE_2D;Y0.activeTexture(j.TEXTURE0),Y0.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,T.flipY),Y0.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),Y0.pixelStorei(j.UNPACK_ALIGNMENT,T.unpackAlignment);let T6=Y0.getParameter(j.UNPACK_ROW_LENGTH),s0=Y0.getParameter(j.UNPACK_IMAGE_HEIGHT),l7=Y0.getParameter(j.UNPACK_SKIP_PIXELS),A6=Y0.getParameter(j.UNPACK_SKIP_ROWS),N9=Y0.getParameter(j.UNPACK_SKIP_IMAGES);Y0.pixelStorei(j.UNPACK_ROW_LENGTH,Q6.width),Y0.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Q6.height),Y0.pixelStorei(j.UNPACK_SKIP_PIXELS,A0),Y0.pixelStorei(j.UNPACK_SKIP_ROWS,S0),Y0.pixelStorei(j.UNPACK_SKIP_IMAGES,d0);let j7=M.isDataArrayTexture||M.isData3DTexture,m7=T.isDataArrayTexture||T.isData3DTexture;if(M.isDepthTexture){let c0=T0.get(M),k6=T0.get(T),r6=T0.get(c0.__renderTarget),W6=T0.get(k6.__renderTarget);Y0.bindFramebuffer(j.READ_FRAMEBUFFER,r6.__webglFramebuffer),Y0.bindFramebuffer(j.DRAW_FRAMEBUFFER,W6.__webglFramebuffer);for(let q6=0;q6<R0;q6++){if(j7)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,T0.get(M).__webglTexture,g,d0+q6),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,T0.get(T).__webglTexture,E0,E6+q6);j.blitFramebuffer(A0,S0,A0+O0,S0+U0,V0,p0,V0+O0,p0+U0,j.DEPTH_BUFFER_BIT,j.NEAREST)}Y0.bindFramebuffer(j.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(g!==0||M.isRenderTargetTexture||T0.has(M)){let c0=T0.get(M),k6=T0.get(T);Y0.bindFramebuffer(j.READ_FRAMEBUFFER,f),Y0.bindFramebuffer(j.DRAW_FRAMEBUFFER,v);for(let r6=0;r6<R0;r6++){if(j7)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,c0.__webglTexture,g,d0+r6);else j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,c0.__webglTexture,g);if(m7)j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,k6.__webglTexture,E0,E6+r6);else j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,k6.__webglTexture,E0);if(g!==0)j.blitFramebuffer(A0,S0,A0+O0,S0+U0,V0,p0,V0+O0,p0+U0,j.COLOR_BUFFER_BIT,j.NEAREST);else if(m7)j.copyTexSubImage3D(M0,E0,V0,p0,E6+r6,A0,S0,O0,U0);else j.copyTexSubImage2D(M0,E0,V0,p0,A0,S0,O0,U0)}Y0.bindFramebuffer(j.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(m7)if(M.isDataTexture||M.isData3DTexture)j.texSubImage3D(M0,E0,V0,p0,E6,O0,U0,R0,t0,B6,Q6.data);else if(T.isCompressedArrayTexture)j.compressedTexSubImage3D(M0,E0,V0,p0,E6,Q6.width,Q6.height,R0,t0,Q6.data);else j.texSubImage3D(M0,E0,V0,p0,E6,O0,U0,R0,t0,B6,Q6);else if(M.isDataTexture)j.texSubImage2D(j.TEXTURE_2D,E0,V0,p0,O0,U0,t0,B6,Q6.data);else if(M.isCompressedTexture)j.compressedTexSubImage2D(j.TEXTURE_2D,E0,V0,p0,Q6.width,Q6.height,t0,Q6.data);else j.texSubImage2D(j.TEXTURE_2D,E0,V0,p0,O0,U0,t0,B6,Q6);if(Y0.pixelStorei(j.UNPACK_ROW_LENGTH,T6),Y0.pixelStorei(j.UNPACK_IMAGE_HEIGHT,s0),Y0.pixelStorei(j.UNPACK_SKIP_PIXELS,l7),Y0.pixelStorei(j.UNPACK_SKIP_ROWS,A6),Y0.pixelStorei(j.UNPACK_SKIP_IMAGES,N9),E0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)j.generateMipmap(M0);Y0.unbindTexture()},this.initRenderTarget=function(M){if(T0.get(M).__webglFramebuffer===void 0)y0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)y0.setTextureCube(M,0);else if(M.isData3DTexture)y0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)y0.setTexture2DArray(M,0);else y0.setTexture2D(M,0);Y0.unbindTexture()},this.resetState=function(){n=0,t=0,x=null,Y0.reset(),$0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return a5}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=u0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=u0._getUnpackColorSpace()}}var O6={body:"#1b1c1f",alpha:"#26272a",mod:"#1f2023",legend:"#c9cbd0"},n6={body:"#dfe1e5",alpha:"#f7f7f8",mod:"#f7f7f8",legend:"#5b5f66"},$6={...O6,glow:"rainbow"},F1={...O6,glow:"#ff2a1c"},p6={bezel:0},h8={...p6,top:1.1},zH={air75:{size:75,...n6,body:"#eceef0",low:!0,keys:{Escape:"#2fd6b4",Delete:"#f4c52e"},knob:"#ee4b26"},kbsim:{size:75,...n6,body:"#22252b",alpha:"#f6f3ec",mod:"#f6f3ec",keys:{Escape:"#d9743f",F5:"#35b3a6",F10:"#c8322f",Backspace:"#3f86c6",Tab:"#efa6bf",CapsLock:"#2f7bd0",Enter:"#d9743f",ShiftLeft:"#35b3a6",ArrowUp:"#c8322f",Space:"#e8dcb4",PageUp:"#26386f",ArrowLeft:"#8a5a37",ArrowDown:"#efa6bf",ArrowRight:"#3f86c6"}},k3max:{size:75,body:"#2d2f33",alpha:"#7d828b",mod:"#555a63",legend:"#eceef1",low:!0,keys:{Escape:"#ee7a2c"}},one3pro:{size:60,...$6,body:"#2c3340",alpha:"#3b4a6b",mod:"#25262d"},azoth:{size:75,body:"#44474d",alpha:"#4a4d53",mod:"#2b2d31",legend:"#d5d7da",screen:"top"},woot:{size:"tkl",...$6},pop:{size:75,body:"#b9a9e6",plate:"#55707c",alpha:"#fafafa",mod:"#dbe06a",legend:"#4c4a59",round:!0,keys:{Escape:"#5a3f8e",Insert:"#a48bd8",Home:"#a48bd8",PageUp:"#a48bd8",PageDown:"#a48bd8",End:"#a48bd8",ArrowUp:"#fafafa",ArrowDown:"#fafafa",ArrowLeft:"#fafafa",ArrowRight:"#fafafa"},functions:"alpha"},k2:{size:75,...O6,sides:"#a86a3c",keys:{Escape:"#ee8450",Enter:"#ee8450"}},mk:{size:96,body:"#a5dfd0",alpha:"#f7d79a",mod:"#a9ddd1",legend:"#6d5a55",numpad:"#ee9aa8",digits:"#ee9aa8",functions:"#ee9aa8",keys:{Space:"#ee9aa8"},knob:"#d9788a"},hh:{size:"hhkb",body:"#3b3c40",plate:"#303135",alpha:"#46474b",mod:"#3c3d41",legend:"#222326"},q5:{size:96,body:"#141a26",alpha:"#f6f5f0",mod:"#1d2a47",legend:"#30343d",numpad:"#f6f5f0",keys:{Escape:"#2fae9c"},arrows:"#f6f5f0"},apex:{size:100,...$6,screen:"top"},mx:{size:75,body:"#96979a",alpha:"#67696d",mod:"#46484c",legend:"#e6e7e9",low:!0},akko:{size:65,...O6,legend:"#c8a763"},dragon:{size:75,body:"#1d3a4c",alpha:"#1f5f86",mod:"#1c3558",legend:"#bfe6ee",keys:{Escape:"#58c4d0",F5:"#58c4d0",F6:"#58c4d0",F7:"#58c4d0",F8:"#58c4d0",Enter:"#6cc9d3",Space:"#58b9ca"},knob:"#31424d"},k70:{size:100,...$6,...h8},razer:{size:60,...$6,...p6},g713:{size:"tkl",...n6,body:"#d5d5e4",top:0.8},k65:{size:75,...$6,alpha:"#55585f",mod:"#2c2d31",knob:"#b9bcc1"},fal:{size:65,...n6,...p6,strip:"#83776a",low:!0},w60:{size:60,...$6,keys:{},strap:"#f0b91f"},mon:{size:75,...O6,knob:"#222327"},sf:{size:65,body:"#f5b721",alpha:"#fbc02d",mod:"#fbc02d",legend:"#5d4710"},cherry:{size:100,...n6,...p6,body:"#c3c7cc"},rv3:{size:100,...$6,...p6,knob:"#2b2c30"},g515:{size:"tkl",body:"#3d4048",alpha:"#2a2c31",mod:"#2a2c31",legend:"#d0d2d6",top:0.7,low:!0},glorious:{size:65,...n6,body:"#c4606e",plate:"#dfe1e5",knob:"#a34351"},gpro:{size:"tkl",...n6,...p6,body:"#d3d5d9",top:0.8},v5:{size:65,...n6,glow:"pastel",body:"#f0eff1"},x60:{size:60,...$6,...p6},k95:{size:100,...$6,...h8,macros:"#8a8b90",aura:"top"},k70mk2:{size:100,...$6,...h8},k100:{size:100,...$6,...h8,macros:"#8a8b90",aura:"rainbow",dial:"#3a3b40"},k70mini:{size:60,...$6,aura:"rainbow"},k65mini:{size:65,...O6,glow:"#25b5e8"},k70core:{size:100,...F1,glow:"#a8281f",knob:"#3a3b40",top:0.6},k70tkl:{size:"tkl",...F1,knob:"#8d8f94",top:0.7},makr:{size:75,...O6,body:"#2c2d30",alpha:"#f3f3ec",legendAlpha:"#3a3b3f",keys:{Escape:"#ede32c",Enter:"#ede32c",Backquote:"#26272a"},knob:"#1d1e21"},van96:{size:96,...$6,screen:"top",knob:"#26272b",top:0.7},galleon:{size:"tkl",...F1,body:"#3a3b3f",deck:!0,strip:"#e0372c",knob:"#6f7176"},k100air:{size:100,...O6,body:"#2b2c2f",low:!0,...h8,glow:"#5a3a38"},van99:{size:96,...O6,body:"#25272c",macros:"#2458c8",glow:"#2d63d8",low:!0,screen:"top",knob:"#aeb1b6",top:0.7},elite:{size:100,...$6,aura:"rainbow",knob:"#2b2c30",top:0.6},hte:{size:"tkl",...O6,...p6},sf2:{size:65,...$6,keys:{Enter:"#d8202c"}},onex:{size:60,...$6,body:"#26303b",keys:{Enter:"#f0a368"}},outlaw:{size:65,...n6,body:"#17181a",glow:"pastel",top:0.4},extreme:{size:75,...$6,body:"#5a5753",screen:"top",top:0.5},morph:{size:96,...O6,body:"#4b4c50",glow:"#ffab2e",aura:"#ffc766"},sk621:{size:65,...$6,body:"#a7a49f",low:!0,...p6},sk630:{size:"tkl",...$6,body:"#a7a49f",low:!0,...p6},vulcan:{size:100,...$6,body:"#a9abae",low:!0,...h8,knob:"#26272a"},gk50:{size:100,...F1,body:"#393b40",low:!0,...p6},fmini:{size:75,...$6,body:"#f3f3f4"},func2:{size:100,...$6,...p6},felite:{size:75,...$6,body:"#4a4650",aura:"rainbow"},mx31:{size:100,...n6,body:"#e7dfda",glow:"pastel",aura:"rainbow"},mx83:{size:"tkl",body:"#2f3542",alpha:"#8e9cb0",mod:"#3a4356",legend:"#e8edf4",strip:"#17181b",screen:"nav",functions:"alpha",top:0.4},mx82:{size:"tkl",...$6,...p6},g515r:{size:"tkl",body:"#474b52",alpha:"#33363b",mod:"#33363b",legend:"#c4c7cc",low:!0,top:0.7,keys:{KeyW:"#9a9da2",KeyA:"#9a9da2",KeyS:"#9a9da2",KeyD:"#9a9da2"}},gx2:{size:"tkl",...O6,body:"#363a40",glow:"#3d8fb0",top:0.5,keys:{Escape:"#e9eaec"}},mod007b:{size:75,...n6,body:"#ecdfca",glow:"pastel",knob:"#dcd9d4"},mod68:{size:65,...n6,glow:"rainbow",tint:0.4,body:"#f4f4f6"},fun60:{size:60,...$6},k98m:{size:96,body:"#dfe5f8",alpha:"#8f9ce0",mod:"#8f9ce0",legend:"#f3f4fd",numpad:"#8f9ce0",keys:{Escape:"#d9dbe0",Space:"#d3d5da",Enter:"#d9dbe0",Home:"#d9dbe0",End:"#d9dbe0",PageUp:"#d9dbe0",PageDown:"#d9dbe0"}},magic:{size:"magic",body:"#d9dbde",alpha:"#fbfbfb",mod:"#fbfbfb",legend:"#6a6d72",chiclet:!0,keys:{TouchId:"#e6e7e9"}},dark:{size:100,...O6,glow:"#ff7a1e",aura:"#ff8a3a",top:0.6},light:{size:100,...O6,body:"#2c2d30",glow:"#ff7a1e",aura:"#ff8a3a",top:0.6,macros:"#202124"},kb65:{size:65,...O6,glow:"#cfe03a"},h75:{size:75,...O6,body:"#25262b",glow:"#4a45a8",knob:"#1f2024"},kb7:{size:"tkl",...O6,body:"#77757a",strip:"#c0703c",deck:!0,top:0.7},raycast:{size:75,...O6,body:"#232427",low:!0,glow:"#e23a26",keys:{CapsLock:"#ee4a2e"},knob:"#ee4a2e"}},VH={size:75,...O6};var TJ=4,jY=({x0:J,z0:Q,x1:$,z1:H,r:W,y:K})=>{let Z=Math.min(W,($-J)/2,(H-Q)/2);return[[$-Z,H-Z,0],[J+Z,H-Z,1],[J+Z,Q+Z,2],[$-Z,Q+Z,3]].flatMap(([U,Y,X])=>Array.from({length:TJ+1},(N,q)=>{let D=(X+q/TJ)*Math.PI/2;return[U+Math.cos(D)*Z,K,Y+Math.sin(D)*Z]}))},D1=(J,Q=0)=>{let $=[],H=[],W=(TJ+1)*4;J.forEach((U)=>jY(U).forEach((Y)=>$.push(...Y)));for(let U=0;U<J.length-1;U++)for(let Y=0;Y<W;Y++){let X=U*W+Y,N=U*W+(Y+1)%W;H.push(X,X+W,N,N,X+W,N+W)}let K=J.at(-1),Z=(J.length-1)*W;$.push((K.x0+K.x1)/2,K.y-Q,(K.z0+K.z1)/2);for(let U=0;U<W;U++)H.push(Z+U,J.length*W,Z+(U+1)%W);let E=new v6;return E.setAttribute("position",new R6($,3)),E.setIndex(H),E.computeVertexNormals(),E},D7=(J,Q,$,H=J.r)=>({x0:J.x0+Q,z0:J.z0+Q,x1:J.x1-Q,z1:J.z1-Q,r:H,y:$});var U8=(J)=>[...J].map((Q)=>[`Key${Q}`,1]),jJ=[..."1234567890"].map((J)=>[`Digit${J}`,1]),b8=(J,Q)=>Array.from({length:Q-J+1},($,H)=>[`F${J+H}`,1]),fY=[["Backquote",1],...jJ,["Minus",1],["Equal",1],["Backspace",2]],yY=[["Tab",1.5],...U8("QWERTYUIOP"),["BracketLeft",1],["BracketRight",1],["Backslash",1.5]],vY=[["CapsLock",1.75],...U8("ASDFGHJKL"),["Semicolon",1],["Quote",1],["Enter",2.25]],O1=[...U8("ZXCVBNM"),["Comma",1],["Period",1],["Slash",1]],wH=[["ControlLeft",1.25],["MetaLeft",1.25],["AltLeft",1.25],["Space",6.25]],i0=(J,Q,$=0,H=1)=>{let W=$;return J.map(([K,Z])=>{let E={code:K,x:W,z:Q,w:Z,d:H};return W+=Z,E}).filter((K)=>K.code)},SJ=(J)=>[null,J],U9=(J)=>[...i0(fY,J),...i0(yY,J+1),...i0(vY,J+2)],fJ=(J)=>[...i0([["ShiftLeft",2.25],...O1,["ShiftRight",1.75],["ArrowUp",1]],J),...i0([...wH,["AltRight",1],["Fn",1],["ControlRight",1],["ArrowLeft",1],["ArrowDown",1],["ArrowRight",1]],J+1)],BH=(J)=>[...i0([["ShiftLeft",2.25],...O1,["ShiftRight",2.75]],J),...i0([...wH,["AltRight",1.25],["MetaRight",1.25],["Fn",1.25],["ControlRight",1.25]],J+1)],hY=i0([["Escape",1],SJ(1),...b8(1,4),SJ(0.5),...b8(5,8),SJ(0.5),...b8(9,12)],0),AH=(J,Q)=>[...i0([["NumLock",1],["NumpadDivide",1],["NumpadMultiply",1],["NumpadSubtract",1]],Q,J),...i0([["Numpad7",1],["Numpad8",1],["Numpad9",1]],Q+1,J),{code:"NumpadAdd",x:J+3,z:Q+1,w:1,d:2},...i0([["Numpad4",1],["Numpad5",1],["Numpad6",1]],Q+2,J),...i0([["Numpad1",1],["Numpad2",1],["Numpad3",1]],Q+3,J),{code:"NumpadEnter",x:J+3,z:Q+3,w:1,d:2}],bY=()=>[...U9(0),...BH(3)],xY=()=>[...U9(0),...["Home","PageUp","PageDown"].map((J,Q)=>({code:J,x:15,z:Q,w:1,d:1})),...fJ(3),{code:"End",x:15,z:3,w:1,d:1}],gY=()=>[...i0([["Escape",1],...b8(1,12),["PrintScreen",1],["Delete",1],["Insert",1]],0),...U9(1.15),...["Home","PageUp","PageDown","End"].map((J,Q)=>({code:J,x:15,z:Q+1.15,w:1,d:1})),...fJ(4.15)],pY=(J,Q)=>[...i0([["PrintScreen",1],["ScrollLock",1],["Pause",1]],0,J),...i0([["Insert",1],["Home",1],["PageUp",1]],Q,J),...i0([["Delete",1],["End",1],["PageDown",1]],Q+1,J),{code:"ArrowUp",x:J+1,z:Q+3,w:1,d:1},...i0([["ArrowLeft",1],["ArrowDown",1],["ArrowRight",1]],Q+4,J)],IH=()=>[...hY,...U9(1.25),...BH(4.25),...pY(15.25,1.25)],lY=()=>[...IH(),...AH(18.5,1.25),...i0([["Numpad0",2],["NumpadDecimal",1]],5.25,18.5)],mY=()=>[...i0([["Escape",1],...b8(1,12),["PrintScreen",1],["Delete",1],["Home",1],["End",1],["PageUp",1],["PageDown",1]],0),...U9(1.15),...fJ(4.15).filter((J)=>J.code!=="ArrowUp"),{code:"ArrowUp",x:14,z:4.15,w:1,d:1},...AH(15,1.15),...i0([["Numpad0",1],["NumpadDecimal",1]],5.15,16)],dY=()=>[...i0([["Escape",1],...jJ,["Minus",1],["Equal",1],["Backslash",1],["Backquote",1]],0),...i0([["Tab",1.5],...U8("QWERTYUIOP"),["BracketLeft",1],["BracketRight",1],["Backspace",1.5]],1),...i0([["ControlLeft",1.75],...U8("ASDFGHJKL"),["Semicolon",1],["Quote",1],["Enter",2.25]],2),...i0([["ShiftLeft",2.25],...O1,["ShiftRight",1.75],["Fn",1]],3),...i0([["AltLeft",1],["MetaLeft",1.5],["Space",6],["MetaRight",1.5],["AltRight",1]],4,1.5)],uY=()=>[...i0([["Escape",1.5],...b8(1,12),["TouchId",1]],0),...i0([["Backquote",1],...jJ,["Minus",1],["Equal",1],["Backspace",1.5]],1),...i0([["Tab",1.5],...U8("QWERTYUIOP"),["BracketLeft",1],["BracketRight",1],["Backslash",1]],2),...i0([["CapsLock",1.75],...U8("ASDFGHJKL"),["Semicolon",1],["Quote",1],["Enter",1.75]],3),...i0([["ShiftLeft",2.25],...O1,["ShiftRight",2.25]],4),...i0([["Fn",1],["ControlLeft",1],["AltLeft",1],["MetaLeft",1.25],["Space",5],["MetaRight",1.25],["AltRight",1],["ArrowLeft",1]],5),{code:"ArrowUp",x:12.5,z:5,w:1,d:0.5},{code:"ArrowDown",x:12.5,z:5.5,w:1,d:0.5},{code:"ArrowRight",x:13.5,z:5,w:1,d:1}],CH={60:bY,65:xY,75:gY,tkl:IH,96:mY,100:lY,hhkb:dY,magic:uY},cY={Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backspace:"Backspace",Tab:"Tab",CapsLock:"Caps",Enter:"Enter",ShiftLeft:"Shift",ShiftRight:"Shift",ControlLeft:"Ctrl",ControlRight:"Ctrl",MetaLeft:"Win",MetaRight:"Win",AltLeft:"Alt",AltRight:"Alt",Fn:"Fn",Space:"",Escape:"Esc",Delete:"Del",Insert:"Ins",Home:"Home",End:"End",PageUp:"PgUp",PageDown:"PgDn",PrintScreen:"Prt",ScrollLock:"Scr",Pause:"Pse",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",NumLock:"Num",NumpadDivide:"/",NumpadMultiply:"*",NumpadSubtract:"-",NumpadAdd:"+",NumpadEnter:"Ent",NumpadDecimal:".",TouchId:""},PH=(J)=>cY[J]??J.replace(/^(Key|Digit|Numpad)/,""),_H=(J)=>/^(Key|Digit|Space$|Minus|Equal|Bracket|Semicolon|Quote|Comma|Period|Slash|Backquote|Backslash)/.test(J),TH=(J)=>/^Num/.test(J),SH=(J)=>/^F\d/.test(J);var jH=128,yJ=2048,vJ=96,fH=(J)=>new j0().setHSL(J*0.84,1,0.5),yH=(J,Q)=>{if(!J)return new j0(0,0,0);if(J==="rainbow")return fH(Q);if(J==="pastel")return fH(Q).lerp(new j0(1,1,1),0.35).multiplyScalar(0.45);return new j0(J)},nY=(J,Q)=>{if(Q.keys?.[J])return Q.keys[J];if(Q.digits&&/^(Digit|Minus|Equal)/.test(J))return Q.digits;if(Q.arrows&&J.startsWith("Arrow"))return Q.arrows;if(Q.numpad&&TH(J))return Q.numpad;if(Q.functions&&SH(J))return Q.functions==="alpha"?Q.alpha:Q.functions;return _H(J)?Q.alpha:Q.mod},sY=(J,Q)=>{let $=new j0(J),H=new j0(J===Q.alpha&&Q.legendAlpha?Q.legendAlpha:Q.legend),W=(K)=>K.getHSL({}).l;if(Math.abs(W($)-W(H))>0.12||J===Q.alpha)return H;return new j0(W($)>0.5?"#3a3c42":"#eceef2")},iY=(J)=>{if(J.chiclet)return{gap:0.07,height:0.16,taper:0.01,r:0.14,bevel:0.02,dish:0};if(J.round)return{gap:0.05,height:0.42,taper:0.05,r:0.5,bevel:0.05,dish:0.05};if(J.low)return{gap:0.05,height:0.34,taper:0.05,r:0.12,bevel:0.03,dish:0.02};return{gap:0.04,height:0.62,taper:0.12,r:0.1,bevel:0.04,dish:0.05}},oY=(J,Q)=>{let $=Q.image.getContext("2d");$.fillStyle="#000",$.fillRect(0,0,Q.image.width,Q.image.height),$.fillStyle="#fff",$.textAlign="center",$.textBaseline="middle",J.forEach(({code:H,x:W,y:K,w:Z,d:E})=>{let U=PH(H),Y=U.length===1,X=vJ*(Y?0.42:U.length>5?0.21:0.24);$.font=`${Y?600:500} ${X}px sans-serif`,$.fillText(U,W+Z/2,K+E/2+X*0.04)}),Q.needsUpdate=!0},aY=(J)=>{let Q=0,$=0,H=0;return J.map((W)=>{let K=W.w*vJ,Z=W.d*vJ;if(Q+K>yJ)Q=0,$+=H,H=0;let E={code:W.code,x:Q,y:$,w:K,d:Z};return Q+=K,H=Math.max(H,Z),E})};class hJ{constructor(J){this.group=new $7,this.travelUniform={value:1},this.press=new Float32Array(jH),this.index=new Map;let Q=document.createElement("canvas");Q.width=yJ,Q.height=1024,this.atlas=new j8(Q),this.atlas.anisotropy=J,this.capMaterial=this.createCapMaterial(),this.caps=new S6(new v6,this.capMaterial),this.caps.frustumCulled=!1,this.group.add(this.caps),this.parts=new $7,this.group.add(this.parts)}createCapMaterial(){let J=new H9({roughness:0.62,metalness:0});return J.onBeforeCompile=(Q)=>{Q.uniforms.press={value:this.press},Q.uniforms.travel=this.travelUniform,Q.uniforms.legends={value:this.atlas},Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
          attribute float keyIndex;
          attribute float level;
          attribute vec2 cell;
          attribute vec3 capColor;
          attribute vec3 legendColor;
          attribute vec3 glowColor;
          uniform float press[${jH}];
          varying float vLevel;
          varying float vPress;
          varying vec2 vCell;
          varying vec3 vCap;
          varying vec3 vLegend;
          varying vec3 vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPress = press[int(keyIndex + 0.5)];
          transformed.y -= vPress;
          vLevel = level;
          vCell = cell;
          vCap = capColor;
          vLegend = legendColor;
          vGlow = glowColor;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
          uniform float travel;
          uniform sampler2D legends;
          varying float vLevel;
          varying float vPress;
          varying vec2 vCell;
          varying vec3 vCap;
          varying vec3 vLegend;
          varying vec3 vGlow;`).replace("#include <color_fragment>",`
          float lit = clamp(vPress / travel, 0.0, 1.0);
          float light = dot(vCap, vec3(0.3, 0.6, 0.1));
          float mark = texture2D(legends, vCell).r * step(0.9, vLevel);
          float shade = mix(0.35, 1.0, smoothstep(0.0, 0.85, vLevel - vPress * 0.8));
          diffuseColor.rgb = mix(vCap, vLegend, mark) * shade * (1.0 - 0.3 * lit * light);`).replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGlow * (mark * 0.75 + (1.0 - smoothstep(0.0, 0.7, vLevel)) * 0.55);
          totalEmissiveRadiance += (vec3(0.07) * (1.0 - light) + vCap * 0.12 * (1.0 - light) + vGlow * 0.4) * lit;`)},J}build(J){this.press.fill(0),this.index.clear();let Q=CH[J.size](),$=Math.max(...Q.map((U)=>U.x+U.w)),H=Math.max(...Q.map((U)=>U.z+U.d)),W=J.top??0,K=null;if(J.knob)if(W>0||J.deck)K={x:$-0.6,z:-W/2-0.1,r:Math.max(0.32,W*0.45)};else{let U=Q.filter((Y)=>Y.z===0).reduce((Y,X)=>Y.x>X.x?Y:X);Q=Q.filter((Y)=>Y!==U),K={x:U.x+U.w-0.5,z:U.z+0.5,r:0.42}}if(J.macros)Q=Q.concat(Array.from({length:6},(U,Y)=>({code:`Macro${Y}`,x:-1.25,z:H-6+Y,w:1,d:1,color:J.macros})));Q.forEach((U,Y)=>this.index.set(U.code,Y)),this.centers=new Map(Q.map((U)=>[U.code,(U.x+U.w/2)/$*2-1])),this.buildCaps(Q,J,$),this.buildBody(Q,J,{width:$,depth:H,top:W,knob:K});let Z=J.macros?-1.25:0,E=J.deck?$+4:$;this.bounds={x0:Z,x1:E,z0:-W,z1:H},this.group.position.set(-(Z+E)/2,0,-(H-W)/2)}lean(J){return this.centers.get(J)??0}buildCaps(J,Q,$){let H=iY(Q),W=aY(J.map((X)=>X.color?{...X,code:""}:X));oY(W,this.atlas);let K={position:[],normal:[],cell:[],capColor:[],legendColor:[],glowColor:[],level:[],keyIndex:[]},Z=[],E=new Map;J.forEach((X,N)=>{let q=`${X.w}x${X.d}`;if(!E.has(q)){let B={x0:H.gap,z0:H.gap,x1:X.w-H.gap,z1:X.d-H.gap,r:H.r},G=H.height-H.bevel;E.set(q,D1([D7(B,0,0.04),D7(B,H.taper*0.75,G*0.8),D7(B,H.taper,G),D7(B,H.taper+H.bevel*0.4,H.height-H.bevel*0.25),D7(B,H.taper+H.bevel*1.4,H.height)],H.dish))}let D=E.get(q),{position:k,normal:w}=D.attributes,R=K.keyIndex.length,F=X.color??nY(X.code,Q),A=yH(Q.glow,(X.x+X.w/2)/$),I=new j0(F);if(Q.tint)I.lerp(A,Q.tint);let V=sY(F,Q),C=W[N];for(let B=0;B<k.count;B++){let G=k.getX(B),L=k.getZ(B);K.position.push(G+X.x,k.getY(B),L+X.z),K.normal.push(w.getX(B),w.getY(B),w.getZ(B)),K.cell.push((C.x+G/X.w*C.w)/yJ,1-(C.y+L/X.d*C.d)/this.atlas.image.height),K.capColor.push(I.r,I.g,I.b),K.legendColor.push(V.r,V.g,V.b),K.glowColor.push(A.r,A.g,A.b),K.level.push(B===k.count-1?1:Math.min(1,k.getY(B)/H.height)),K.keyIndex.push(N)}D.index.array.forEach((B)=>Z.push(R+B))}),E.forEach((X)=>X.dispose());let U=new v6,Y={cell:2,level:1,keyIndex:1};Object.entries(K).forEach(([X,N])=>U.setAttribute(X,new R6(N,Y[X]??3))),U.setIndex(Z),this.caps.geometry.dispose(),this.caps.geometry=U,this.travel=H.height*0.6,this.travelUniform.value=this.travel}addPart(J,Q,$={}){let H=new S6(J,new H9({color:Q,roughness:0.55,metalness:0.1,...$}));return this.parts.add(H),H}buildBody(J,Q,{width:$,depth:H,top:W,knob:K}){this.parts.children.forEach((I)=>{I.geometry.dispose(),I.material.dispose()}),this.parts.clear();let Z=Q.bezel??0.24,E=Z>0?0.38:0.14,U=Q.deck?4:0,Y=Q.macros?1.25:0,X={x0:-0.06-Y,z0:-0.06,x1:$+0.06,z1:H+0.06,r:0.12},N={x0:-E-Y,z0:-E-W,x1:$+E+U,z1:H+E,r:Q.round||Q.chiclet?0.8:0.35},q=Q.chiclet||Q.low?0.5:0.85;this.addPart(D1([D7(N,0.12,-q),D7(N,0,-q+0.14),D7(N,0,Z-0.08),D7(N,0.07,Z),{...X,y:Z+0.001},{...X,y:0}]),Q.body),this.outer=N,this.height=q;let D=24,k=new T7(X.x1-X.x0,X.z1-X.z0,D,1);k.rotateX(-Math.PI/2),k.translate((X.x0+X.x1)/2,0.015,(X.z0+X.z1)/2);let w=new j0(Q.plate??Q.body).multiplyScalar(Q.glow?0.5:0.7),R=[];for(let I=0;I<k.attributes.position.count;I++){let V=yH(Q.glow,t8.clamp(k.attributes.position.getX(I)/$,0,1)).multiplyScalar(0.8).add(w);R.push(V.r,V.g,V.b)}k.setAttribute("color",new R6(R,3));let F=new S6(k,new H8({vertexColors:!0}));this.parts.add(F);let A=(I,V,C,B,G,L,_,y)=>this.addPart(D1([{x0:I,z0:V,x1:C,z1:B,r:0.1,y:G},{x0:I,z0:V,x1:C,z1:B,r:0.1,y:G+L-0.03},{x0:I+0.03,z0:V+0.03,x1:C-0.03,z1:B-0.03,r:0.08,y:G+L}]),_,y);if(Q.sides)A(N.x0-0.22,N.z0,N.x0+0.05,N.z1,-q,q+Z+0.04,Q.sides),A(N.x1-0.05,N.z0,N.x1+0.22,N.z1,-q,q+Z+0.04,Q.sides);if(Q.strip)A(N.x0+0.1,N.z0-0.12,N.x1-0.1,N.z0+0.12,-0.2,Z+0.32,Q.strip);if(Q.strap)A(N.x0-0.08,H*0.35,N.x0+0.12,H*0.6,-0.3,Z+0.34,Q.strap);if(Q.screen){let I=K?K.x-K.r-0.25:$-0.1;if(Q.screen==="nav")A(15.3,3.5,18.2,4.15,Z*0.2,0.2,"#0c0d10",{roughness:0.2});else if(W>0)A(I-2.2,-W-0.12,I,-0.2,Z,0.06,"#0c0d10",{roughness:0.2,emissive:"#2a2f55",emissiveIntensity:0.5})}if(U){A($+0.35,-W-0.05,$+3.9,H-0.1,Z,0.06,"#101114",{roughness:0.3}),A($+0.6,0.7,$+3.65,2.3,Z+0.05,0.03,"#2c3170",{emissive:"#3a42a8",emissiveIntensity:0.6});for(let I=0;I<12;I++){let V=$+0.6+I%3*1.03,C=2.55+Math.floor(I/3)*0.86;A(V,C,V+0.92,C+0.76,Z+0.05,0.12,"#3a3b41")}}[K&&{...K,color:Q.knob},Q.dial&&{x:1.2,z:-W/2-0.1,r:0.55,color:Q.dial}].filter(Boolean).forEach(({x:I,z:V,r:C,color:B})=>{let G=new $9(C*0.94,C,0.55,40);G.translate(I,Z+0.28,V),this.addPart(G,B,{roughness:0.35,metalness:0.35}),A(I-0.03,V-C*0.8,I+0.03,V-C*0.25,Z+0.55,0.02,"#f1f1f1")})}}var rY=75,tY=45,eY={stiffness:3200,damping:95},JX={stiffness:900,damping:34},M1={stiffness:260,damping:17},vH={pitch:0,yaw:0.09},hH={pitch:-0.24,yaw:0.22},xH=document.querySelector("canvas"),z1=new PJ({canvas:xH,alpha:!0,antialias:!0,powerPreference:"high-performance"});z1.setPixelRatio(Math.min(window.devicePixelRatio,2));var V1=new o9,Y8=new j6(24,1,1,120),L1=new $7,W7=new hJ(Math.min(8,z1.capabilities.getMaxAnisotropy()));L1.add(W7.group);V1.add(L1);V1.add(new W1("#ffffff","#8f939c",2.1));var gH=new E1("#ffffff",1.9);gH.position.set(-6,12,5);V1.add(gH);var X9=document.createElement("canvas");X9.width=512;X9.height=256;var mJ=new j8(X9);mJ.colorSpace=n9;var xJ=new S6(new T7(1,1).rotateX(-Math.PI/2),new H8({map:mJ,transparent:!0,depthWrite:!1}));W7.group.add(xJ);var Y9=(J,Q,{stiffness:$,damping:H},W)=>{return J.velocity+=($*(Q-J.value)-H*J.velocity)*W,J.value+=J.velocity*W,Math.abs(Q-J.value)>0.0004||Math.abs(J.velocity)>0.004},X8=new Map,s6={pitch:{value:0,velocity:0},yaw:{value:0,velocity:0},sink:{value:0,velocity:0},lean:{value:0,velocity:0}},gJ=null,pJ=0,lJ=0,k1=null,QX=(J)=>{let Q=X9.getContext("2d"),{width:$,height:H}=X9;Q.clearRect(0,0,$,H);let W=$*0.14,K=H*0.2;if(J.aura){let X=Q.createLinearGradient(W,0,$-W,0);if(J.aura==="rainbow"||J.aura==="top")["#ff3b3b","#ffd23b","#46e36a","#3bb9ff","#a04bff","#ff4bb4"].forEach((N,q)=>X.addColorStop(q/5,N));else X.addColorStop(0,J.aura),X.addColorStop(1,J.aura);Q.filter="blur(22px)",Q.globalAlpha=0.75,Q.fillStyle=X,Q.fillRect(W*0.8,K*0.8,$-W*1.6,(H-K*1.6)*(J.aura==="top"?0.4:1))}Q.globalAlpha=0.5,Q.filter="blur(12px)",Q.fillStyle="#23262e",Q.fillRect(W*1.05,K*1.15,$-W*2.05,H-K*2.05),Q.filter="none",Q.globalAlpha=1,mJ.needsUpdate=!0;let{x0:Z,x1:E,z0:U,z1:Y}=W7.outer;xJ.scale.set((E-Z)/0.72,1,(Y-U)/0.6),xJ.position.set((Z+E)/2,-W7.height-0.02,(U+Y)/2+0.15)},pH=()=>{let{innerWidth:J,innerHeight:Q}=window;if(!J||!Q||!W7.outer)return;z1.setSize(J,Q,!1),Y8.aspect=J/Q;let{x0:$,x1:H,z0:W,z1:K}=W7.outer,Z=(H-$)/2*1.09,E=0.92,U=((K-W)/2*Math.sin(E)+0.75)*1.12,Y=Math.tan(t8.degToRad(Y8.fov/2)),X=Math.max(Z/(Y*Y8.aspect),U/Y)+(K-W)/2*Math.cos(E);Y8.position.set(0,Math.sin(E)*X,Math.cos(E)*X),Y8.lookAt(0,-0.1,0.1),Y8.updateProjectionMatrix()},lH=(J)=>{let Q=Math.min(Math.max(J-lJ,0)/1000,0.05);lJ=J;let $=!1,H=Math.max(1,Math.ceil(Q/0.004)),W=Q/H;for(let K=0;K<H;K++)$=!1,X8.forEach((Z,E)=>{let U=Z.isDown||J<Z.holdUntil;if(Y9(Z,U?1:0,U?eY:JX,W)||U&&!Z.isDown)$=!0;else if(!U)Z.value=0,X8.delete(E);W7.press[Z.index]=Math.max(-0.05,Z.value)*W7.travel}),$=Y9(s6.pitch,vH.pitch,M1,W)||$,$=Y9(s6.yaw,vH.yaw,M1,W)||$,$=Y9(s6.sink,0,M1,W)||$,$=Y9(s6.lean,0,M1,W)||$;if(L1.rotation.set(s6.pitch.value,s6.yaw.value,s6.lean.value),L1.position.y=s6.sink.value,z1.render(V1,Y8),k1&&window.innerWidth&&window.innerHeight){let K=k1;k1=null,requestAnimationFrame(K)}pJ=$?requestAnimationFrame(lH):0},w1=()=>{if(pJ||!gJ)return;lJ=performance.now(),pJ=requestAnimationFrame(lH)},bH=(J)=>{let Q=W7.index.get(J);if(Q===void 0)return;let $=X8.get(J)??{value:0,velocity:0,index:Q};$.isDown=!0,$.holdUntil=performance.now()+rY,X8.set(J,$),s6.sink.velocity-=0.5,s6.lean.velocity-=W7.lean(J)*0.05,w1()},bJ=(J)=>{let Q=X8.get(J);if(!Q)return;Q.isDown=!1,w1()};window.board3d={show(J){if(J!==gJ){let Q=zH[J]??VH;X8.clear(),W7.build(Q),QX(Q),pH(),Object.assign(s6.pitch,{value:hH.pitch,velocity:0}),Object.assign(s6.yaw,{value:hH.yaw,velocity:0}),gJ=J}k1=()=>window.host?.onShown(J),w1()},press:bH,release:bJ,tap(J){bH(J),bJ(J)},type(J){J.forEach((Q,$)=>$?setTimeout(this.tap,$*tY,Q):this.tap(Q))},releaseAll(){[...X8.keys()].forEach(bJ)}};window.addEventListener("resize",()=>{pH(),w1()});xH.addEventListener("webglcontextlost",()=>window.host?.onLost());window.host?.onReady();})();
