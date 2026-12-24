(()=>{var eW="188";var JH=0,EJ=1,QH=2;var I8=1,WH=2,$7=3,K7=0,s1=1,c1=2,z8=0,v7=1,ZJ=2,YJ=3,UJ=4,HH=5;var E7=100,$H=101,KH=102,EH=103,ZH=104,YH=200,UH=201,XH=202,GH=203,NH=204,RH=205,FH=206,DH=207,qH=208,OH=209,MH=210,kH=211,LH=212,VH=213,BH=214,wH=0,IH=1,zH=2,XJ=3,PH=4,CH=5,TH=6,AH=7,_H=0,SH=1,jH=2,T6=0,GJ=1,NJ=2,RJ=3,FJ=4,DJ=5,qJ=6,y7=7;var P8=301,$8=302,b7=303,x7=304,p5=1000,l5=1001,fH=1002,W6=1003,m5=1004;var OJ=1005;var E6=1006,hH=1007;var Z7=1008;var k6=1009,vH=1010,yH=1011,g7=1012,MJ=1013,K8=1014,Z6=1015,A6=1016,kJ=1017,LJ=1018,C8=1020,bH=35902,xH=35899,gH=1021,pH=1022,d6=1023,T8=1026,u6=1027,lH=1028,VJ=1029,A8=1030,BJ=1031;var wJ=1033,d5=33776,u5=33777,c5=33778,n5=33779,IJ=35840,zJ=35841,PJ=35842,CJ=35843,TJ=36196,AJ=37492,_J=37496,SJ=37488,jJ=37489,s5=37490,fJ=37491,hJ=37808,vJ=37809,yJ=37810,bJ=37811,xJ=37812,gJ=37813,pJ=37814,lJ=37815,mJ=37816,dJ=37817,uJ=37818,cJ=37819,nJ=37820,sJ=37821,iJ=36492,oJ=36494,aJ=36495,rJ=36283,tJ=36284,i5=36285,eJ=36286;var JQ=0,mH=1,_8="",E8="srgb",QQ="srgb-linear",WQ="linear",M1="srgb";var dH=512,uH=513,cH=514,HQ=515,nH=516,sH=517,$Q=518,KQ=519;var EQ="300 es",ZQ=2000;function iK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var oK={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")oK.Float16Array=Float16Array;function aK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function _7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function iH(){let J=_7("canvas");return J.style.display="block",J}var OW={},W7=null;function YQ(...J){let Q="THREE."+J.shift();if(W7)W7("log",Q,...J);else console.log(Q,...J)}function oH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let W=J[1];if(W&&W.isStackTrace)J[0]+=" "+W.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function l0(...J){J=oH(J);let Q="THREE."+J.shift();if(W7)W7("warn",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.warn(W.getError(Q));else console.warn(Q,...J)}}function x0(...J){J=oH(J);let Q="THREE."+J.shift();if(W7)W7("error",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.error(W.getError(Q));else console.error(Q,...J)}}function K6(...J){let Q=J.join(" ");if(Q in OW)return;OW[Q]=!0,l0(...J)}function aH(J,Q,W){return new Promise(function(H,$){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(K,W);break;default:H()}}setTimeout(K,W)})}var rH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class c6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let W=this._listeners;if(W[J]===void 0)W[J]=[];if(W[J].indexOf(Q)===-1)W[J].push(Q)}hasEventListener(J,Q){let W=this._listeners;if(W===void 0)return!1;return W[J]!==void 0&&W[J].indexOf(Q)!==-1}removeEventListener(J,Q){let W=this._listeners;if(W===void 0)return;let H=W[J];if(H!==void 0){let $=H.indexOf(Q);if($!==-1)H.splice($,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let W=Q[J.type];if(W!==void 0){J.target=this;let H=W.slice(0);for(let $=0,K=H.length;$<K;$++)H[$].call(this,J);J.target=null}}}var p1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _9=Math.PI/180,x5=180/Math.PI;function Y7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,W=Math.random()*4294967295|0,H=Math.random()*4294967295|0;return(p1[J&255]+p1[J>>8&255]+p1[J>>16&255]+p1[J>>24&255]+"-"+p1[Q&255]+p1[Q>>8&255]+"-"+p1[Q>>16&15|64]+p1[Q>>24&255]+"-"+p1[W&63|128]+p1[W>>8&255]+"-"+p1[W>>16&255]+p1[W>>24&255]+p1[H&255]+p1[H>>8&255]+p1[H>>16&255]+p1[H>>24&255]).toLowerCase()}function e0(J,Q,W){return Math.max(Q,Math.min(W,J))}function rK(J,Q){return(J%Q+Q)%Q}function S9(J,Q,W){return(1-W)*J+W*Q}function o5(J){return Math.pow(2,Math.floor(Math.log2(J)))}function UQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let W=UQ(Q);if(W===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/W,-1)}function eK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let W=UQ(Q);if(W===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*W)}class Y0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,W=this.y,H=J.elements;return this.x=H[0]*Q+H[3]*W+H[6],this.y=H[1]*Q+H[4]*W+H[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(e0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(e0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y;return Q*Q+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let W=Math.cos(Q),H=Math.sin(Q),$=this.x-J.x,K=this.y-J.y;return this.x=$*W-K*H+J.x,this.y=$*H+K*W+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class n6{constructor(J=0,Q=0,W=0,H=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=W,this._w=H}static slerpFlat(J,Q,W,H,$,K,E){let Z=W[H+0],Y=W[H+1],U=W[H+2],X=W[H+3],N=$[K+0],G=$[K+1],F=$[K+2],O=$[K+3];if(X!==O||Z!==N||Y!==G||U!==F){let L=Z*N+Y*G+U*F+X*O;if(L<0)N=-N,G=-G,F=-F,O=-O,L=-L;let D=1-E;if(L<0.9995){let q=Math.acos(L),z=Math.sin(q);D=Math.sin(D*q)/z,E=Math.sin(E*q)/z,Z=Z*D+N*E,Y=Y*D+G*E,U=U*D+F*E,X=X*D+O*E}else{Z=Z*D+N*E,Y=Y*D+G*E,U=U*D+F*E,X=X*D+O*E;let q=1/Math.sqrt(Z*Z+Y*Y+U*U+X*X);Z*=q,Y*=q,U*=q,X*=q}}J[Q]=Z,J[Q+1]=Y,J[Q+2]=U,J[Q+3]=X}static multiplyQuaternionsFlat(J,Q,W,H,$,K){let E=W[H],Z=W[H+1],Y=W[H+2],U=W[H+3],X=$[K],N=$[K+1],G=$[K+2],F=$[K+3];return J[Q]=E*F+U*X+Z*G-Y*N,J[Q+1]=Z*F+U*N+Y*X-E*G,J[Q+2]=Y*F+U*G+E*N-Z*X,J[Q+3]=U*F-E*X-Z*N-Y*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,W,H){return this._x=J,this._y=Q,this._z=W,this._w=H,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:W,_y:H,_z:$,_order:K}=J,E=Math.cos,Z=Math.sin,Y=E(W/2),U=E(H/2),X=E($/2),N=Z(W/2),G=Z(H/2),F=Z($/2);switch(K){case"XYZ":this._x=N*U*X+Y*G*F,this._y=Y*G*X-N*U*F,this._z=Y*U*F+N*G*X,this._w=Y*U*X-N*G*F;break;case"YXZ":this._x=N*U*X+Y*G*F,this._y=Y*G*X-N*U*F,this._z=Y*U*F-N*G*X,this._w=Y*U*X+N*G*F;break;case"ZXY":this._x=N*U*X-Y*G*F,this._y=Y*G*X+N*U*F,this._z=Y*U*F+N*G*X,this._w=Y*U*X-N*G*F;break;case"ZYX":this._x=N*U*X-Y*G*F,this._y=Y*G*X+N*U*F,this._z=Y*U*F-N*G*X,this._w=Y*U*X+N*G*F;break;case"YZX":this._x=N*U*X+Y*G*F,this._y=Y*G*X+N*U*F,this._z=Y*U*F-N*G*X,this._w=Y*U*X-N*G*F;break;case"XZY":this._x=N*U*X-Y*G*F,this._y=Y*G*X-N*U*F,this._z=Y*U*F+N*G*X,this._w=Y*U*X+N*G*F;break;default:l0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let W=Q/2,H=Math.sin(W);return this._x=J.x*H,this._y=J.y*H,this._z=J.z*H,this._w=Math.cos(W),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,W=Q[0],H=Q[4],$=Q[8],K=Q[1],E=Q[5],Z=Q[9],Y=Q[2],U=Q[6],X=Q[10],N=W+E+X;if(N>0){let G=0.5/Math.sqrt(N+1);this._w=0.25/G,this._x=(U-Z)*G,this._y=($-Y)*G,this._z=(K-H)*G}else if(W>E&&W>X){let G=2*Math.sqrt(1+W-E-X);this._w=(U-Z)/G,this._x=0.25*G,this._y=(H+K)/G,this._z=($+Y)/G}else if(E>X){let G=2*Math.sqrt(1+E-W-X);this._w=($-Y)/G,this._x=(H+K)/G,this._y=0.25*G,this._z=(Z+U)/G}else{let G=2*Math.sqrt(1+X-W-E);this._w=(K-H)/G,this._x=($+Y)/G,this._y=(Z+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let W=J.dot(Q)+1;if(W<0.00000001)if(W=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=W;else this._x=0,this._y=-J.z,this._z=J.y,this._w=W;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=W;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(e0(this.dot(J),-1,1)))}rotateTowards(J,Q){let W=this.angleTo(J);if(W===0)return this;let H=Math.min(1,Q/W);return this.slerp(J,H),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:W,_y:H,_z:$,_w:K}=J,E=Q._x,Z=Q._y,Y=Q._z,U=Q._w;return this._x=W*U+K*E+H*Y-$*Z,this._y=H*U+K*Z+$*E-W*Y,this._z=$*U+K*Y+W*Z-H*E,this._w=K*U-W*E-H*Z-$*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:W,_y:H,_z:$,_w:K}=J,E=this.dot(J);if(E<0)W=-W,H=-H,$=-$,K=-K,E=-E;let Z=1-Q;if(E<0.9995){let Y=Math.acos(E),U=Math.sin(Y);Z=Math.sin(Z*Y)/U,Q=Math.sin(Q*Y)/U,this._x=this._x*Z+W*Q,this._y=this._y*Z+H*Q,this._z=this._z*Z+$*Q,this._w=this._w*Z+K*Q,this._onChangeCallback()}else this._x=this._x*Z+W*Q,this._y=this._y*Z+H*Q,this._z=this._z*Z+$*Q,this._w=this._w*Z+K*Q,this.normalize();return this}slerpQuaternions(J,Q,W){return this.copy(J).slerp(Q,W)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),W=Math.random(),H=Math.sqrt(1-W),$=Math.sqrt(W);return this.set(H*Math.sin(J),H*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,W=0){this.x=J,this.y=Q,this.z=W}set(J,Q,W){if(W===void 0)W=this.z;return this.x=J,this.y=Q,this.z=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(MW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(MW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,W=this.y,H=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*W+$[6]*H,this.y=$[1]*Q+$[4]*W+$[7]*H,this.z=$[2]*Q+$[5]*W+$[8]*H,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,W=this.y,H=this.z,$=J.elements,K=1/($[3]*Q+$[7]*W+$[11]*H+$[15]);return this.x=($[0]*Q+$[4]*W+$[8]*H+$[12])*K,this.y=($[1]*Q+$[5]*W+$[9]*H+$[13])*K,this.z=($[2]*Q+$[6]*W+$[10]*H+$[14])*K,this}applyQuaternion(J){let Q=this.x,W=this.y,H=this.z,$=J.x,K=J.y,E=J.z,Z=J.w,Y=2*(K*H-E*W),U=2*(E*Q-$*H),X=2*($*W-K*Q);return this.x=Q+Z*Y+K*X-E*U,this.y=W+Z*U+E*Y-$*X,this.z=H+Z*X+$*U-K*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,W=this.y,H=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*W+$[8]*H,this.y=$[1]*Q+$[5]*W+$[9]*H,this.z=$[2]*Q+$[6]*W+$[10]*H,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this.z=e0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this.z=e0(this.z,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(e0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:W,y:H,z:$}=J,K=Q.x,E=Q.y,Z=Q.z;return this.x=H*Z-$*E,this.y=$*K-W*Z,this.z=W*E-H*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let W=J.dot(this)/Q;return this.copy(J).multiplyScalar(W)}projectOnPlane(J){return j9.copy(this).projectOnVector(J),this.sub(j9)}reflect(J){return this.sub(j9.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(e0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y,H=this.z-J.z;return Q*Q+W*W+H*H}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,W){let H=Math.sin(Q)*J;return this.x=H*Math.sin(W),this.y=Math.cos(Q)*J,this.z=H*Math.cos(W),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,W){return this.x=J*Math.sin(Q),this.y=W,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),W=this.setFromMatrixColumn(J,1).length(),H=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=W,this.z=H,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,W=Math.sqrt(1-Q*Q);return this.x=W*Math.cos(J),this.y=Q,this.z=W*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var j9=new y,MW=new n6;class u0{static{this.prototype.isMatrix3=!0}constructor(J,Q,W,H,$,K,E,Z,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,W,H,$,K,E,Z,Y)}set(J,Q,W,H,$,K,E,Z,Y){let U=this.elements;return U[0]=J,U[1]=H,U[2]=E,U[3]=Q,U[4]=$,U[5]=Z,U[6]=W,U[7]=K,U[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],this}extractBasis(J,Q,W){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),W.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,H=Q.elements,$=this.elements,K=W[0],E=W[3],Z=W[6],Y=W[1],U=W[4],X=W[7],N=W[2],G=W[5],F=W[8],O=H[0],L=H[3],D=H[6],q=H[1],z=H[4],P=H[7],B=H[2],w=H[5],I=H[8];return $[0]=K*O+E*q+Z*B,$[3]=K*L+E*z+Z*w,$[6]=K*D+E*P+Z*I,$[1]=Y*O+U*q+X*B,$[4]=Y*L+U*z+X*w,$[7]=Y*D+U*P+X*I,$[2]=N*O+G*q+F*B,$[5]=N*L+G*z+F*w,$[8]=N*D+G*P+F*I,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[1],H=J[2],$=J[3],K=J[4],E=J[5],Z=J[6],Y=J[7],U=J[8];return Q*K*U-Q*E*Y-W*$*U+W*E*Z+H*$*Y-H*K*Z}invert(){let J=this.elements,Q=J[0],W=J[1],H=J[2],$=J[3],K=J[4],E=J[5],Z=J[6],Y=J[7],U=J[8],X=U*K-E*Y,N=E*Z-U*$,G=Y*$-K*Z,F=Q*X+W*N+H*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/F;return J[0]=X*O,J[1]=(H*Y-U*W)*O,J[2]=(E*W-H*K)*O,J[3]=N*O,J[4]=(U*Q-H*Z)*O,J[5]=(H*$-E*Q)*O,J[6]=G*O,J[7]=(W*Z-Y*Q)*O,J[8]=(K*Q-W*$)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,W,H,$,K,E){let Z=Math.cos($),Y=Math.sin($);return this.set(W*Z,W*Y,-W*(Z*K+Y*E)+K+J,-H*Y,H*Z,-H*(-Y*K+Z*E)+E+Q,0,0,1),this}scale(J,Q){return K6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(f9.makeScale(J,Q)),this}rotate(J){return K6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(f9.makeRotation(-J)),this}translate(J,Q){return K6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(f9.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,W,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,W=J.elements;for(let H=0;H<9;H++)if(Q[H]!==W[H])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<9;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var f9=new u0,kW=new u0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),LW=new u0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function JE(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,K,E){if(this.enabled===!1||K===E||!K||!E)return $;if(this.spaces[K].transfer==="srgb")$.r=l6($.r),$.g=l6($.g),$.b=l6($.b);if(this.spaces[K].primaries!==this.spaces[E].primaries)$.applyMatrix3(this.spaces[K].toXYZ),$.applyMatrix3(this.spaces[E].fromXYZ);if(this.spaces[E].transfer==="srgb")$.r=Q7($.r),$.g=Q7($.g),$.b=Q7($.b);return $},workingToColorSpace:function($,K){return this.convert($,this.workingColorSpace,K)},colorSpaceToWorking:function($,K){return this.convert($,K,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getToneMappingMode:function($){return this.spaces[$].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function($,K=this.workingColorSpace){return $.fromArray(this.spaces[K].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,K,E){return $.copy(this.spaces[E].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],W=[0.2126,0.7152,0.0722],H=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:H,transfer:"linear",toXYZ:kW,fromXYZ:LW,luminanceCoefficients:W,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:H,transfer:"srgb",toXYZ:kW,fromXYZ:LW,luminanceCoefficients:W,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var H1=JE();function l6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Q7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var l8;class XQ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let W;if(J instanceof HTMLCanvasElement)W=J;else{if(l8===void 0)l8=_7("canvas");l8.width=J.width,l8.height=J.height;let H=l8.getContext("2d");if(J instanceof ImageData)H.putImageData(J,0,0);else H.drawImage(J,0,0,J.width,J.height);W=l8}return W.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=_7("canvas");Q.width=J.width,Q.height=J.height;let W=Q.getContext("2d");W.drawImage(J,0,0,J.width,J.height);let H=W.getImageData(0,0,J.width,J.height),$=H.data;for(let K=0;K<$.length;K++)$[K]=l6($[K]/255)*255;return W.putImageData(H,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let W=0;W<Q.length;W++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[W]=Math.floor(l6(Q[W]/255)*255);else Q[W]=l6(Q[W]);return{data:Q,width:J.width,height:J.height}}else return l0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var QE=0;class p7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=Y7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let W={uuid:this.uuid,url:""},H=this.data;if(H!==null){let $;if(Array.isArray(H)){$=[];for(let K=0,E=H.length;K<E;K++)if(H[K].isDataTexture)$.push(h9(H[K].image));else $.push(h9(H[K]))}else $=h9(H);W.url=$}if(!Q)J.images[this.uuid]=W;return W}}function h9(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return XQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return l0("Texture: Unable to serialize Texture."),{}}var WE=0,v9=new y;class v1 extends c6{constructor(J=v1.DEFAULT_IMAGE,Q=v1.DEFAULT_MAPPING,W=1001,H=1001,$=1006,K=1008,E=1023,Z=1009,Y=v1.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=Y7(),this.name="",this.source=new p7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=W,this.wrapT=H,this.magFilter=$,this.minFilter=K,this.anisotropy=Y,this.format=E,this.internalFormat=null,this.type=Z,this.offset=new Y0(0,0),this.repeat=new Y0(1,1),this.center=new Y0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new u0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(v9).x}get height(){return this.source.getSize(v9).y}get depth(){return this.source.getSize(v9).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let W=J[Q];if(W===void 0){l0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let H=this[Q];if(H===void 0){l0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(H&&W&&(H.isVector2&&W.isVector2))H.copy(W);else if(H&&W&&(H.isVector3&&W.isVector3))H.copy(W);else if(H&&W&&(H.isMatrix3&&W.isMatrix3))H.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let W={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)W.userData=this.userData;if(!Q)J.textures[this.uuid]=W;return W}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}v1.DEFAULT_IMAGE=null;v1.DEFAULT_MAPPING=300;v1.DEFAULT_ANISOTROPY=1;class L1{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,W=0,H=1){this.x=J,this.y=Q,this.z=W,this.w=H}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,W,H){return this.x=J,this.y=Q,this.z=W,this.w=H,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,W=this.y,H=this.z,$=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*W+K[8]*H+K[12]*$,this.y=K[1]*Q+K[5]*W+K[9]*H+K[13]*$,this.z=K[2]*Q+K[6]*W+K[10]*H+K[14]*$,this.w=K[3]*Q+K[7]*W+K[11]*H+K[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=e0(J.w,-1,1);this.w=2*Math.acos(Q);let W=Math.sqrt(1-Q*Q);if(W<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/W,this.y=J.y/W,this.z=J.z/W;return this}setAxisAngleFromRotationMatrix(J){let Q,W,H,$,K=0.01,E=0.1,Z=J.elements,Y=Z[0],U=Z[4],X=Z[8],N=Z[1],G=Z[5],F=Z[9],O=Z[2],L=Z[6],D=Z[10];if(Math.abs(U-N)<0.01&&Math.abs(X-O)<0.01&&Math.abs(F-L)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(X+O)<0.1&&Math.abs(F+L)<0.1&&Math.abs(Y+G+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(Y+1)/2,P=(G+1)/2,B=(D+1)/2,w=(U+N)/4,I=(X+O)/4,R=(F+L)/4;if(z>P&&z>B)if(z<0.01)W=0,H=0.707106781,$=0.707106781;else W=Math.sqrt(z),H=w/W,$=I/W;else if(P>B)if(P<0.01)W=0.707106781,H=0,$=0.707106781;else H=Math.sqrt(P),W=w/H,$=R/H;else if(B<0.01)W=0.707106781,H=0.707106781,$=0;else $=Math.sqrt(B),W=I/$,H=R/$;return this.set(W,H,$,Q),this}let q=Math.sqrt((L-F)*(L-F)+(X-O)*(X-O)+(N-U)*(N-U));if(Math.abs(q)<0.001)q=1;return this.x=(L-F)/q,this.y=(X-O)/q,this.z=(N-U)/q,this.w=Math.acos((Y+G+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this.z=e0(this.z,J.z,Q.z),this.w=e0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this.z=e0(this.z,J,Q),this.w=e0(this.w,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(e0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this.w=J.w+(Q.w-J.w)*W,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GQ extends c6{constructor(J=1,Q=1,W={}){super();W=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},W),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=W.depth,this.scissor=new L1(0,0,J,Q),this.scissorTest=!1,this.viewport=new L1(0,0,J,Q),this.textures=[];let H=W.count;for(let $=0;$<H;$++)this.textures[$]=new v1({width:J,height:Q,depth:W.depth}),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;this._setTextureOptions(W),this.depthBuffer=W.depthBuffer,this.stencilBuffer=W.stencilBuffer,this.resolveColorBuffer=W.resolveColorBuffer,this.resolveDepthBuffer=W.resolveDepthBuffer,this.resolveStencilBuffer=W.resolveStencilBuffer,this.storeMultisampledColorBuffer=W.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=W.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=W.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=W.depthTexture,this.samples=W.samples,this.multiview=W.multiview,this.useArrayDepthTexture=W.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let W=0;W<this.textures.length;W++)this.textures[W].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,W=1){if(this.width!==J||this.height!==Q||this.depth!==W){this.width=J,this.height=Q,this.depth=W;for(let $=0,K=this.textures.length;$<K;$++){let E=this.textures[$],Z=E.images?E.images[0]:E.image;if(Z.width=J,Z.height=Q,Z.depth=W,E.isData3DTexture!==!0)E.isArrayTexture=Z.depth>1}let H=this._depthTexture;if(this.textures.length===0&&H!==null&&H.renderTarget===this)H.image.width=J,H.image.height=Q,H.image.depth=W;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,W=J.textures.length;Q<W;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let H=Object.assign({},J.textures[Q].image);this.textures[Q].source=new p7(H)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Y6 extends GQ{constructor(J=1,Q=1,W={}){super(J,Q,W);this.isWebGLRenderTarget=!0}}class a5 extends v1{constructor(J=null,Q=1,W=1,H=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:W,depth:H},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class NQ extends v1{constructor(J=null,Q=1,W=1,H=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:W,depth:H},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class X1{static{this.prototype.isMatrix4=!0}constructor(J,Q,W,H,$,K,E,Z,Y,U,X,N,G,F,O,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,W,H,$,K,E,Z,Y,U,X,N,G,F,O,L)}set(J,Q,W,H,$,K,E,Z,Y,U,X,N,G,F,O,L){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=W,D[12]=H,D[1]=$,D[5]=K,D[9]=E,D[13]=Z,D[2]=Y,D[6]=U,D[10]=X,D[14]=N,D[3]=G,D[7]=F,D[11]=O,D[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new X1().fromArray(this.elements)}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],Q[9]=W[9],Q[10]=W[10],Q[11]=W[11],Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],Q[15]=W[15],this}copyPosition(J){let Q=this.elements,W=J.elements;return Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,W){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),W.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),W.setFromMatrixColumn(this,2),this}makeBasis(J,Q,W){return this.set(J.x,Q.x,W.x,0,J.y,Q.y,W.y,0,J.z,Q.z,W.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,W=J.elements,H=1/m8.setFromMatrixColumn(J,0).length(),$=1/m8.setFromMatrixColumn(J,1).length(),K=1/m8.setFromMatrixColumn(J,2).length();return Q[0]=W[0]*H,Q[1]=W[1]*H,Q[2]=W[2]*H,Q[3]=0,Q[4]=W[4]*$,Q[5]=W[5]*$,Q[6]=W[6]*$,Q[7]=0,Q[8]=W[8]*K,Q[9]=W[9]*K,Q[10]=W[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,W=J.x,H=J.y,$=J.z,K=Math.cos(W),E=Math.sin(W),Z=Math.cos(H),Y=Math.sin(H),U=Math.cos($),X=Math.sin($);if(J.order==="XYZ"){let N=K*U,G=K*X,F=E*U,O=E*X;Q[0]=Z*U,Q[4]=-Z*X,Q[8]=Y,Q[1]=G+F*Y,Q[5]=N-O*Y,Q[9]=-E*Z,Q[2]=O-N*Y,Q[6]=F+G*Y,Q[10]=K*Z}else if(J.order==="YXZ"){let N=Z*U,G=Z*X,F=Y*U,O=Y*X;Q[0]=N+O*E,Q[4]=F*E-G,Q[8]=K*Y,Q[1]=K*X,Q[5]=K*U,Q[9]=-E,Q[2]=G*E-F,Q[6]=O+N*E,Q[10]=K*Z}else if(J.order==="ZXY"){let N=Z*U,G=Z*X,F=Y*U,O=Y*X;Q[0]=N-O*E,Q[4]=-K*X,Q[8]=F+G*E,Q[1]=G+F*E,Q[5]=K*U,Q[9]=O-N*E,Q[2]=-K*Y,Q[6]=E,Q[10]=K*Z}else if(J.order==="ZYX"){let N=K*U,G=K*X,F=E*U,O=E*X;Q[0]=Z*U,Q[4]=F*Y-G,Q[8]=N*Y+O,Q[1]=Z*X,Q[5]=O*Y+N,Q[9]=G*Y-F,Q[2]=-Y,Q[6]=E*Z,Q[10]=K*Z}else if(J.order==="YZX"){let N=K*Z,G=K*Y,F=E*Z,O=E*Y;Q[0]=Z*U,Q[4]=O-N*X,Q[8]=F*X+G,Q[1]=X,Q[5]=K*U,Q[9]=-E*U,Q[2]=-Y*U,Q[6]=G*X+F,Q[10]=N-O*X}else if(J.order==="XZY"){let N=K*Z,G=K*Y,F=E*Z,O=E*Y;Q[0]=Z*U,Q[4]=-X,Q[8]=Y*U,Q[1]=N*X+O,Q[5]=K*U,Q[9]=G*X-F,Q[2]=F*X-G,Q[6]=E*U,Q[10]=O*X+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(HE,J,$E)}lookAt(J,Q,W){let H=this.elements;if(t1.subVectors(J,Q),t1.lengthSq()===0)t1.z=1;if(t1.normalize(),J8.crossVectors(W,t1),J8.lengthSq()===0){if(Math.abs(W.z)===1)t1.x+=0.0001;else t1.z+=0.0001;t1.normalize(),J8.crossVectors(W,t1)}return J8.normalize(),X5.crossVectors(t1,J8),H[0]=J8.x,H[4]=X5.x,H[8]=t1.x,H[1]=J8.y,H[5]=X5.y,H[9]=t1.y,H[2]=J8.z,H[6]=X5.z,H[10]=t1.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,H=Q.elements,$=this.elements,K=W[0],E=W[4],Z=W[8],Y=W[12],U=W[1],X=W[5],N=W[9],G=W[13],F=W[2],O=W[6],L=W[10],D=W[14],q=W[3],z=W[7],P=W[11],B=W[15],w=H[0],I=H[4],R=H[8],V=H[12],A=H[1],v=H[5],_=H[9],g=H[13],S=H[2],h=H[6],m=H[10],n=H[14],b=H[3],a=H[7],u=H[11],i=H[15];return $[0]=K*w+E*A+Z*S+Y*b,$[4]=K*I+E*v+Z*h+Y*a,$[8]=K*R+E*_+Z*m+Y*u,$[12]=K*V+E*g+Z*n+Y*i,$[1]=U*w+X*A+N*S+G*b,$[5]=U*I+X*v+N*h+G*a,$[9]=U*R+X*_+N*m+G*u,$[13]=U*V+X*g+N*n+G*i,$[2]=F*w+O*A+L*S+D*b,$[6]=F*I+O*v+L*h+D*a,$[10]=F*R+O*_+L*m+D*u,$[14]=F*V+O*g+L*n+D*i,$[3]=q*w+z*A+P*S+B*b,$[7]=q*I+z*v+P*h+B*a,$[11]=q*R+z*_+P*m+B*u,$[15]=q*V+z*g+P*n+B*i,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[4],H=J[8],$=J[12],K=J[1],E=J[5],Z=J[9],Y=J[13],U=J[2],X=J[6],N=J[10],G=J[14],F=J[3],O=J[7],L=J[11],D=J[15],q=Z*G-Y*N,z=E*G-Y*X,P=E*N-Z*X,B=K*G-Y*U,w=K*N-Z*U,I=K*X-E*U;return Q*(O*q-L*z+D*P)-W*(F*q-L*B+D*w)+H*(F*z-O*B+D*I)-$*(F*P-O*w+L*I)}determinantAffine(){let J=this.elements,Q=J[0],W=J[4],H=J[8],$=J[1],K=J[5],E=J[9],Z=J[2],Y=J[6],U=J[10];return Q*(K*U-E*Y)-W*($*U-E*Z)+H*($*Y-K*Z)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,W){let H=this.elements;if(J.isVector3)H[12]=J.x,H[13]=J.y,H[14]=J.z;else H[12]=J,H[13]=Q,H[14]=W;return this}invert(){let J=this.elements,Q=J[0],W=J[1],H=J[2],$=J[3],K=J[4],E=J[5],Z=J[6],Y=J[7],U=J[8],X=J[9],N=J[10],G=J[11],F=J[12],O=J[13],L=J[14],D=J[15],q=Q*E-W*K,z=Q*Z-H*K,P=Q*Y-$*K,B=W*Z-H*E,w=W*Y-$*E,I=H*Y-$*Z,R=U*O-X*F,V=U*L-N*F,A=U*D-G*F,v=X*L-N*O,_=X*D-G*O,g=N*D-G*L,S=q*g-z*_+P*v+B*A-w*V+I*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let h=1/S;return J[0]=(E*g-Z*_+Y*v)*h,J[1]=(H*_-W*g-$*v)*h,J[2]=(O*I-L*w+D*B)*h,J[3]=(N*w-X*I-G*B)*h,J[4]=(Z*A-K*g-Y*V)*h,J[5]=(Q*g-H*A+$*V)*h,J[6]=(L*P-F*I-D*z)*h,J[7]=(U*I-N*P+G*z)*h,J[8]=(K*_-E*A+Y*R)*h,J[9]=(W*A-Q*_-$*R)*h,J[10]=(F*w-O*P+D*q)*h,J[11]=(X*P-U*w-G*q)*h,J[12]=(E*V-K*v-Z*R)*h,J[13]=(Q*v-W*V+H*R)*h,J[14]=(O*z-F*B-L*q)*h,J[15]=(U*B-X*z+N*q)*h,this}scale(J){let Q=this.elements,W=J.x,H=J.y,$=J.z;return Q[0]*=W,Q[4]*=H,Q[8]*=$,Q[1]*=W,Q[5]*=H,Q[9]*=$,Q[2]*=W,Q[6]*=H,Q[10]*=$,Q[3]*=W,Q[7]*=H,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],W=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],H=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,W,H))}makeTranslation(J,Q,W){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,W,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(1,0,0,0,0,Q,-W,0,0,W,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,0,W,0,0,1,0,0,-W,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,0,W,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let W=Math.cos(Q),H=Math.sin(Q),$=1-W,K=J.x,E=J.y,Z=J.z,Y=$*K,U=$*E;return this.set(Y*K+W,Y*E-H*Z,Y*Z+H*E,0,Y*E+H*Z,U*E+W,U*Z-H*K,0,Y*Z-H*E,U*Z+H*K,$*Z*Z+W,0,0,0,0,1),this}makeScale(J,Q,W){return this.set(J,0,0,0,0,Q,0,0,0,0,W,0,0,0,0,1),this}makeShear(J,Q,W,H,$,K){return this.set(1,W,$,0,J,1,K,0,Q,H,1,0,0,0,0,1),this}compose(J,Q,W){let H=this.elements,$=Q._x,K=Q._y,E=Q._z,Z=Q._w,Y=$+$,U=K+K,X=E+E,N=$*Y,G=$*U,F=$*X,O=K*U,L=K*X,D=E*X,q=Z*Y,z=Z*U,P=Z*X,B=W.x,w=W.y,I=W.z;return H[0]=(1-(O+D))*B,H[1]=(G+P)*B,H[2]=(F-z)*B,H[3]=0,H[4]=(G-P)*w,H[5]=(1-(N+D))*w,H[6]=(L+q)*w,H[7]=0,H[8]=(F+z)*I,H[9]=(L-q)*I,H[10]=(1-(N+O))*I,H[11]=0,H[12]=J.x,H[13]=J.y,H[14]=J.z,H[15]=1,this}decompose(J,Q,W){let H=this.elements;J.x=H[12],J.y=H[13],J.z=H[14];let $=this.determinantAffine();if($===0)return W.set(1,1,1),Q.identity(),this;let K=m8.set(H[0],H[1],H[2]).length(),E=m8.set(H[4],H[5],H[6]).length(),Z=m8.set(H[8],H[9],H[10]).length();if($<0)K=-K;F6.copy(this);let Y=1/K,U=1/E,X=1/Z;return F6.elements[0]*=Y,F6.elements[1]*=Y,F6.elements[2]*=Y,F6.elements[4]*=U,F6.elements[5]*=U,F6.elements[6]*=U,F6.elements[8]*=X,F6.elements[9]*=X,F6.elements[10]*=X,Q.setFromRotationMatrix(F6),W.x=K,W.y=E,W.z=Z,this}makePerspective(J,Q,W,H,$,K,E=2000,Z=!1){let Y=this.elements,U=2*$/(Q-J),X=2*$/(W-H),N=(Q+J)/(Q-J),G=(W+H)/(W-H),F,O;if(Z)F=$/(K-$),O=K*$/(K-$);else if(E===2000)F=-(K+$)/(K-$),O=-2*K*$/(K-$);else if(E===2001)F=-K/(K-$),O=-K*$/(K-$);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+E);return Y[0]=U,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=X,Y[9]=G,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,W,H,$,K,E=2000,Z=!1){let Y=this.elements,U=2/(Q-J),X=2/(W-H),N=-(Q+J)/(Q-J),G=-(W+H)/(W-H),F,O;if(Z)F=1/(K-$),O=K/(K-$);else if(E===2000)F=-2/(K-$),O=-(K+$)/(K-$);else if(E===2001)F=-1/(K-$),O=-$/(K-$);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+E);return Y[0]=U,Y[4]=0,Y[8]=0,Y[12]=N,Y[1]=0,Y[5]=X,Y[9]=0,Y[13]=G,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,W=J.elements;for(let H=0;H<16;H++)if(Q[H]!==W[H])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<16;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J[Q+9]=W[9],J[Q+10]=W[10],J[Q+11]=W[11],J[Q+12]=W[12],J[Q+13]=W[13],J[Q+14]=W[14],J[Q+15]=W[15],J}}var m8=new y,F6=new X1,HE=new y(0,0,0),$E=new y(1,1,1),J8=new y,X5=new y,t1=new y,VW=new X1,BW=new n6;class m6{constructor(J=0,Q=0,W=0,H=m6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=W,this._order=H}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,W,H=this._order){return this._x=J,this._y=Q,this._z=W,this._order=H,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,W=!0){let H=J.elements,$=H[0],K=H[4],E=H[8],Z=H[1],Y=H[5],U=H[9],X=H[2],N=H[6],G=H[10];switch(Q){case"XYZ":if(this._y=Math.asin(e0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-K,$);else this._x=Math.atan2(N,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-e0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(E,G),this._z=Math.atan2(Z,Y);else this._y=Math.atan2(-X,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(e0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-X,G),this._z=Math.atan2(-K,Y);else this._y=0,this._z=Math.atan2(Z,$);break;case"ZYX":if(this._y=Math.asin(-e0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(N,G),this._z=Math.atan2(Z,$);else this._x=0,this._z=Math.atan2(-K,Y);break;case"YZX":if(this._z=Math.asin(e0(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(-U,Y),this._y=Math.atan2(-X,$);else this._x=0,this._y=Math.atan2(E,G);break;case"XZY":if(this._z=Math.asin(-e0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,Y),this._y=Math.atan2(E,$);else this._x=Math.atan2(-U,G),this._y=0;break;default:l0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,W===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,W){return VW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(VW,Q,W)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return BW.setFromEuler(this),this.setFromQuaternion(BW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}m6.DEFAULT_ORDER="XYZ";class l7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var KE=0,wW=new y,d8=new n6,v6=new X1,G5=new y,V7=new y,EE=new y,ZE=new n6,IW=new y(1,0,0),zW=new y(0,1,0),PW=new y(0,0,1),CW={type:"added"},YE={type:"removed"},u8={type:"childadded",child:null},y9={type:"childremoved",child:null},b9=!0,x9=!0;class Q6 extends c6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Y7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Q6.DEFAULT_UP.clone();let J=new y,Q=new m6,W=new n6,H=new y(1,1,1);function $(){W.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(W,void 0,!1)}Q._onChange($),W._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:W},scale:{configurable:!0,enumerable:!0,value:H},modelViewMatrix:{value:new X1},normalMatrix:{value:new u0}}),this.matrix=new X1,this.matrixWorld=new X1,this.matrixAutoUpdate=b9,this.matrixWorldAutoUpdate=x9,this.matrixWorldNeedsUpdate=!1,this.layers=new l7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return d8.setFromAxisAngle(J,Q),this.quaternion.multiply(d8),this}rotateOnWorldAxis(J,Q){return d8.setFromAxisAngle(J,Q),this.quaternion.premultiply(d8),this}rotateX(J){return this.rotateOnAxis(IW,J)}rotateY(J){return this.rotateOnAxis(zW,J)}rotateZ(J){return this.rotateOnAxis(PW,J)}translateOnAxis(J,Q){return wW.copy(J).applyQuaternion(this.quaternion),this.position.add(wW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(IW,J)}translateY(J){return this.translateOnAxis(zW,J)}translateZ(J){return this.translateOnAxis(PW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(v6.copy(this.matrixWorld).invert())}lookAt(J,Q,W){if(J.isVector3)G5.copy(J);else G5.set(J,Q,W);let H=this.parent;if(this.updateWorldMatrix(!0,!1),V7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)v6.lookAt(V7,G5,this.up);else v6.lookAt(G5,V7,this.up);if(this.quaternion.setFromRotationMatrix(v6),H)v6.extractRotation(H.matrixWorld),d8.setFromRotationMatrix(v6),this.quaternion.premultiply(d8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return x0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(CW),u8.child=J,this.dispatchEvent(u8),u8.child=null;else x0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let W=0;W<arguments.length;W++)this.remove(arguments[W]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(YE),y9.child=J,this.dispatchEvent(y9),y9.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),v6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),v6.multiply(J.parent.matrixWorld);return J.applyMatrix4(v6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(CW),u8.child=J,this.dispatchEvent(u8),u8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let W=0,H=this.children.length;W<H;W++){let K=this.children[W].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,W=[]){if(this[J]===Q)W.push(this);let H=this.children;for(let $=0,K=H.length;$<K;$++)H[$].getObjectsByProperty(J,Q,W);return W}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V7,J,EE),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V7,ZE,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let W=0,H=Q.length;W<H;W++)Q[W].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let W=0,H=Q.length;W<H;W++)Q[W].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:W,z:H}=J,$=this.matrix.elements;$[12]+=Q-$[0]*Q-$[4]*W-$[8]*H,$[13]+=W-$[1]*Q-$[5]*W-$[9]*H,$[14]+=H-$[2]*Q-$[6]*W-$[10]*H}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let W=0,H=Q.length;W<H;W++)Q[W].updateMatrixWorld(J)}updateWorldMatrix(J,Q,W=!1){let H=this.parent;if(J===!0&&H!==null){if(H.updateWorldMatrix(!0,!1)===!0)W=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||W){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,W=!0}if(Q===!0){let $=this.children;for(let K=0,E=$.length;K<E;K++)$[K].updateWorldMatrix(!1,!0,W)}return W}toJSON(J){let Q=J===void 0||typeof J==="string",W={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},W.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let H={};if(H.uuid=this.uuid,H.type=this.type,H.name=this.name,H.castShadow=this.castShadow,H.receiveShadow=this.receiveShadow,H.visible=this.visible,H.frustumCulled=this.frustumCulled,H.renderOrder=this.renderOrder,H.static=this.static,H.matrixAutoUpdate=this.matrixAutoUpdate,H.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)H.userData=this.userData;if(H.layers=this.layers.mask,H.matrix=this.matrix.toArray(),H.up=this.up.toArray(),this.pivot!==null)H.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)H.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)H.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)H.count=this.count;if(this.isInstancedMesh){if(H.type="InstancedMesh",H.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)H.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)H.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(H.type="BatchedMesh",H.perObjectFrustumCulled=this.perObjectFrustumCulled,H.sortObjects=this.sortObjects,H.drawRanges=this._drawRanges,H.reservedRanges=this._reservedRanges,H.geometryInfo=this._geometryInfo.map((E)=>({...E,boundingBox:E.boundingBox?E.boundingBox.toJSON():void 0,boundingSphere:E.boundingSphere?E.boundingSphere.toJSON():void 0})),H.instanceInfo=this._instanceInfo.map((E)=>({...E})),H.availableInstanceIds=this._availableInstanceIds.slice(),H.availableGeometryIds=this._availableGeometryIds.slice(),H.nextIndexStart=this._nextIndexStart,H.nextVertexStart=this._nextVertexStart,H.geometryCount=this._geometryCount,H.maxInstanceCount=this._maxInstanceCount,H.maxVertexCount=this._maxVertexCount,H.maxIndexCount=this._maxIndexCount,H.geometryInitialized=this._geometryInitialized,H.matricesTexture=this._matricesTexture.toJSON(J),H.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)H.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)H.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)H.boundingBox=this.boundingBox.toJSON()}function $(E,Z){if(E[Z.uuid]===void 0)E[Z.uuid]=Z.toJSON(J);return Z.uuid}if(this.isScene){if(this.background){if(this.background.isColor)H.background=this.background.toJSON();else if(this.background.isTexture)H.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)H.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){H.geometry=$(J.geometries,this.geometry);let E=this.geometry.parameters;if(E!==void 0&&E.shapes!==void 0){let Z=E.shapes;if(Array.isArray(Z))for(let Y=0,U=Z.length;Y<U;Y++){let X=Z[Y];$(J.shapes,X)}else $(J.shapes,Z)}}if(this.isSkinnedMesh){if(H.bindMode=this.bindMode,H.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),H.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let E=[];for(let Z=0,Y=this.material.length;Z<Y;Z++)E.push($(J.materials,this.material[Z]));H.material=E}else H.material=$(J.materials,this.material);if(this.children.length>0){H.children=[];for(let E=0;E<this.children.length;E++)H.children.push(this.children[E].toJSON(J).object)}if(this.animations.length>0){H.animations=[];for(let E=0;E<this.animations.length;E++){let Z=this.animations[E];H.animations.push($(J.animations,Z))}}if(Q){let E=K(J.geometries),Z=K(J.materials),Y=K(J.textures),U=K(J.images),X=K(J.shapes),N=K(J.skeletons),G=K(J.animations),F=K(J.nodes);if(E.length>0)W.geometries=E;if(Z.length>0)W.materials=Z;if(Y.length>0)W.textures=Y;if(U.length>0)W.images=U;if(X.length>0)W.shapes=X;if(N.length>0)W.skeletons=N;if(G.length>0)W.animations=G;if(F.length>0)W.nodes=F}return W.object=H,W;function K(E){let Z=[];for(let Y in E){let U=E[Y];delete U.metadata,Z.push(U)}return Z}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let W=0;W<J.children.length;W++){let H=J.children[W];this.add(H.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return K6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),b9}static set DEFAULT_MATRIX_AUTO_UPDATE(J){K6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),b9=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return K6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),x9}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){K6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),x9=J}}Q6.DEFAULT_UP=new y(0,1,0);class M6 extends Q6{constructor(){super();this.isGroup=!0,this.type="Group"}}var UE={type:"move"};class m7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new M6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new M6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new M6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let W of J.hand.values())this._getHandJoint(Q,W)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,W){let H=null,$=null,K=null,E=this._targetRay,Z=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){K=!0;for(let O of J.hand.values()){let L=Q.getJointPose(O,W),D=this._getHandJoint(Y,O);if(L!==null)D.matrix.fromArray(L.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=L.radius;D.visible=L!==null}let U=Y.joints["index-finger-tip"],X=Y.joints["thumb-tip"],N=U.position.distanceTo(X.position),G=0.02,F=0.005;if(Y.inputState.pinching&&N>G+F)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&N<=G-F)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Z!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,W),$!==null){if(Z.matrix.fromArray($.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldNeedsUpdate=!0,$.linearVelocity)Z.hasLinearVelocity=!0,Z.linearVelocity.copy($.linearVelocity);else Z.hasLinearVelocity=!1;if($.angularVelocity)Z.hasAngularVelocity=!0,Z.angularVelocity.copy($.angularVelocity);else Z.hasAngularVelocity=!1;if(Z.eventsEnabled)Z.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(E!==null){if(H=Q.getPose(J.targetRaySpace,W),H===null&&$!==null)H=$;if(H!==null){if(E.matrix.fromArray(H.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,H.linearVelocity)E.hasLinearVelocity=!0,E.linearVelocity.copy(H.linearVelocity);else E.hasLinearVelocity=!1;if(H.angularVelocity)E.hasAngularVelocity=!0,E.angularVelocity.copy(H.angularVelocity);else E.hasAngularVelocity=!1;this.dispatchEvent(UE)}}}if(E!==null)E.visible=H!==null;if(Z!==null)Z.visible=$!==null;if(Y!==null)Y.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let W=new M6;W.matrixAutoUpdate=!1,W.visible=!1,J.joints[Q.jointName]=W,J.add(W)}return J.joints[Q.jointName]}}var tH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},D6={h:0,s:0,l:0},D8={h:0,s:0,l:0};function g9(J,Q,W){if(W<0)W+=1;if(W>1)W-=1;if(W<0.16666666666666666)return J+(Q-J)*6*W;if(W<0.5)return Q;if(W<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-W);return J}class o0{constructor(J,Q,W){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,W)}set(J,Q,W){if(Q===void 0&&W===void 0){let H=J;if(H&&H.isColor)this.copy(H);else if(typeof H==="number")this.setHex(H);else if(typeof H==="string")this.setStyle(H)}else this.setRGB(J,Q,W);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,H1.colorSpaceToWorking(this,Q),this}setRGB(J,Q,W,H=H1.workingColorSpace){return this.r=J,this.g=Q,this.b=W,H1.colorSpaceToWorking(this,H),this}setHSL(J,Q,W,H=H1.workingColorSpace){if(J=rK(J,1),Q=e0(Q,0,1),W=e0(W,0,1),Q===0)this.r=this.g=this.b=W;else{let $=W<=0.5?W*(1+Q):W+Q-W*Q,K=2*W-$;this.r=g9(K,$,J+0.3333333333333333),this.g=g9(K,$,J),this.b=g9(K,$,J-0.3333333333333333)}return H1.colorSpaceToWorking(this,H),this}setStyle(J,Q="srgb"){function W($){if($===void 0)return;if(parseFloat($)<1)l0("Color: Alpha component of "+J+" will be ignored.")}let H;if(H=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,K=H[1],E=H[2];switch(K){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(E))return W($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(E))return W($[4]),this.setRGB(Math.min(100,parseFloat($[1]))/100,Math.min(100,parseFloat($[2]))/100,Math.min(100,parseFloat($[3]))/100,Q);break;case"hsl":case"hsla":if($=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(E))return W($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:l0("Color: Unknown color model "+J)}}else if(H=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=H[1],K=$.length;if(K===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt($,16),Q);else l0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let W=tH[J.toLowerCase()];if(W!==void 0)this.setHex(W,Q);else l0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=l6(J.r),this.g=l6(J.g),this.b=l6(J.b),this}copyLinearToSRGB(J){return this.r=Q7(J.r),this.g=Q7(J.g),this.b=Q7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return H1.workingToColorSpace(l1.copy(this),J),Math.round(e0(l1.r*255,0,255))*65536+Math.round(e0(l1.g*255,0,255))*256+Math.round(e0(l1.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=H1.workingColorSpace){H1.workingToColorSpace(l1.copy(this),Q);let{r:W,g:H,b:$}=l1,K=Math.max(W,H,$),E=Math.min(W,H,$),Z,Y,U=(E+K)/2;if(E===K)Z=0,Y=0;else{let X=K-E;switch(Y=U<=0.5?X/(K+E):X/(2-K-E),K){case W:Z=(H-$)/X+(H<$?6:0);break;case H:Z=($-W)/X+2;break;case $:Z=(W-H)/X+4;break}Z/=6}return J.h=Z,J.s=Y,J.l=U,J}getRGB(J,Q=H1.workingColorSpace){return H1.workingToColorSpace(l1.copy(this),Q),J.r=l1.r,J.g=l1.g,J.b=l1.b,J}getStyle(J="srgb"){H1.workingToColorSpace(l1.copy(this),J);let{r:Q,g:W,b:H}=l1;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${W.toFixed(3)} ${H.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(W*255)},${Math.round(H*255)})`}offsetHSL(J,Q,W){return this.getHSL(D6),this.setHSL(D6.h+J,D6.s+Q,D6.l+W)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,W){return this.r=J.r+(Q.r-J.r)*W,this.g=J.g+(Q.g-J.g)*W,this.b=J.b+(Q.b-J.b)*W,this}lerpHSL(J,Q){if(this.getHSL(D6),J.getHSL(D8),D6.s===0)D6.h=D8.h;if(D8.s===0)D8.h=D6.h;let W=S9(D6.h,D8.h,Q),H=S9(D6.s,D8.s,Q),$=S9(D6.l,D8.l,Q);return this.setHSL(W,H,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,W=this.g,H=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*W+$[6]*H,this.g=$[1]*Q+$[4]*W+$[7]*H,this.b=$[2]*Q+$[5]*W+$[8]*H,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var l1=new o0;o0.NAMES=tH;class U7 extends Q6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new m6,this.environmentIntensity=1,this.environmentRotation=new m6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var q6=new y,y6=new y,p9=new y,b6=new y,c8=new y,n8=new y,TW=new y,l9=new y,m9=new y,d9=new y,u9=new L1,c9=new L1,n9=new L1;class p6{constructor(J=new y,Q=new y,W=new y){this.a=J,this.b=Q,this.c=W}static getNormal(J,Q,W,H){H.subVectors(W,Q),q6.subVectors(J,Q),H.cross(q6);let $=H.lengthSq();if($>0)return H.multiplyScalar(1/Math.sqrt($));return H.set(0,0,0)}static getBarycoord(J,Q,W,H,$){q6.subVectors(H,Q),y6.subVectors(W,Q),p9.subVectors(J,Q);let K=q6.dot(q6),E=q6.dot(y6),Z=q6.dot(p9),Y=y6.dot(y6),U=y6.dot(p9),X=K*Y-E*E;if(X===0)return $.set(0,0,0),null;let N=1/X,G=(Y*Z-E*U)*N,F=(K*U-E*Z)*N;return $.set(1-G-F,F,G)}static containsPoint(J,Q,W,H){if(this.getBarycoord(J,Q,W,H,b6)===null)return!1;return b6.x>=0&&b6.y>=0&&b6.x+b6.y<=1}static getInterpolation(J,Q,W,H,$,K,E,Z){if(this.getBarycoord(J,Q,W,H,b6)===null){if(Z.x=0,Z.y=0,"z"in Z)Z.z=0;if("w"in Z)Z.w=0;return null}return Z.setScalar(0),Z.addScaledVector($,b6.x),Z.addScaledVector(K,b6.y),Z.addScaledVector(E,b6.z),Z}static getInterpolatedAttribute(J,Q,W,H,$,K){return u9.setScalar(0),c9.setScalar(0),n9.setScalar(0),u9.fromBufferAttribute(J,Q),c9.fromBufferAttribute(J,W),n9.fromBufferAttribute(J,H),K.setScalar(0),K.addScaledVector(u9,$.x),K.addScaledVector(c9,$.y),K.addScaledVector(n9,$.z),K}static isFrontFacing(J,Q,W,H){return q6.subVectors(W,Q),y6.subVectors(J,Q),q6.cross(y6).dot(H)<0}set(J,Q,W){return this.a.copy(J),this.b.copy(Q),this.c.copy(W),this}setFromPointsAndIndices(J,Q,W,H){return this.a.copy(J[Q]),this.b.copy(J[W]),this.c.copy(J[H]),this}setFromAttributeAndIndices(J,Q,W,H){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,W),this.c.fromBufferAttribute(J,H),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return q6.subVectors(this.c,this.b),y6.subVectors(this.a,this.b),q6.cross(y6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return p6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return p6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,W,H,$){return p6.getInterpolation(J,this.a,this.b,this.c,Q,W,H,$)}containsPoint(J){return p6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return p6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let W=this.a,H=this.b,$=this.c,K,E;c8.subVectors(H,W),n8.subVectors($,W),l9.subVectors(J,W);let Z=c8.dot(l9),Y=n8.dot(l9);if(Z<=0&&Y<=0)return Q.copy(W);m9.subVectors(J,H);let U=c8.dot(m9),X=n8.dot(m9);if(U>=0&&X<=U)return Q.copy(H);let N=Z*X-U*Y;if(N<=0&&Z>=0&&U<=0&&Z-U>0)return K=Z/(Z-U),Q.copy(W).addScaledVector(c8,K);d9.subVectors(J,$);let G=c8.dot(d9),F=n8.dot(d9);if(F>=0&&G<=F)return Q.copy($);let O=G*Y-Z*F;if(O<=0&&Y>=0&&F<=0)return E=Y/(Y-F),Q.copy(W).addScaledVector(n8,E);let L=U*F-G*X;if(L<=0&&X-U>=0&&G-F>=0)return TW.subVectors($,H),E=(X-U)/(X-U+(G-F)),Q.copy(H).addScaledVector(TW,E);let D=1/(L+O+N);return K=O*D,E=N*D,Q.copy(W).addScaledVector(c8,K).addScaledVector(n8,E)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class L6{constructor(J=new y(1/0,1/0,1/0),Q=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q+=3)this.expandByPoint(O6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,W=J.count;Q<W;Q++)this.expandByPoint(O6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let W=O6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(W),this.max.copy(J).add(W),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let W=J.geometry;if(W!==void 0){let $=W.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,E=$.count;K<E;K++){if(J.isMesh===!0)J.getVertexPosition(K,O6);else O6.fromBufferAttribute($,K);O6.applyMatrix4(J.matrixWorld),this.expandByPoint(O6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();N5.copy(J.boundingBox)}else{if(W.boundingBox===null)W.computeBoundingBox();N5.copy(W.boundingBox)}N5.applyMatrix4(J.matrixWorld),this.union(N5)}}let H=J.children;for(let $=0,K=H.length;$<K;$++)this.expandByObject(H[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,O6),O6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,W;if(J.normal.x>0)Q=J.normal.x*this.min.x,W=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,W=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,W+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,W+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,W+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,W+=J.normal.z*this.min.z;return Q<=-J.constant&&W>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(B7),R5.subVectors(this.max,B7),s8.subVectors(J.a,B7),i8.subVectors(J.b,B7),o8.subVectors(J.c,B7),!s9(XE,s8,i8,o8,R5))return!1;Q8.subVectors(i8,s8),W8.subVectors(o8,i8),q8.subVectors(s8,o8);let Q=[0,-Q8.z,Q8.y,0,-W8.z,W8.y,0,-q8.z,q8.y,Q8.z,0,-Q8.x,W8.z,0,-W8.x,q8.z,0,-q8.x,-Q8.y,Q8.x,0,-W8.y,W8.x,0,-q8.y,q8.x,0];if(!s9(Q,s8,i8,o8,R5))return!1;return F5.crossVectors(Q8,W8),Q=[F5.x,F5.y,F5.z],s9(Q,s8,i8,o8,R5)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,O6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(O6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return x6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),x6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),x6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),x6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),x6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),x6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),x6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),x6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(x6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var x6=[new y,new y,new y,new y,new y,new y,new y,new y],O6=new y,N5=new L6,s8=new y,i8=new y,o8=new y,Q8=new y,W8=new y,q8=new y,B7=new y,R5=new y,F5=new y,O8=new y,XE=[1,0,0,0,1,0,0,0,1];function s9(J,Q,W,H,$){for(let K=0,E=J.length-3;K<=E;K+=3){O8.fromArray(J,K);let Z=$.x*Math.abs(O8.x)+$.y*Math.abs(O8.y)+$.z*Math.abs(O8.z),Y=Q.dot(O8),U=W.dot(O8),X=H.dot(O8);if(Math.max(-Math.max(Y,U,X),Math.min(Y,U,X))>Z)return!1}return!0}var P1=new y,D5=new Y0,GE=0;class J6 extends c6{constructor(J,Q,W=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GE++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=W,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?UQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,W){J*=this.itemSize,W*=Q.itemSize;for(let H=0,$=this.itemSize;H<$;H++)this.array[J+H]=Q.array[W+H];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,W=this.count;Q<W;Q++)D5.fromBufferAttribute(this,Q),D5.applyMatrix3(J),this.setXY(Q,D5.x,D5.y);else if(this.itemSize===3)for(let Q=0,W=this.count;Q<W;Q++)P1.fromBufferAttribute(this,Q),P1.applyMatrix3(J),this.setXYZ(Q,P1.x,P1.y,P1.z);return this}applyMatrix4(J){for(let Q=0,W=this.count;Q<W;Q++)P1.fromBufferAttribute(this,Q),P1.applyMatrix4(J),this.setXYZ(Q,P1.x,P1.y,P1.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)P1.fromBufferAttribute(this,Q),P1.applyNormalMatrix(J),this.setXYZ(Q,P1.x,P1.y,P1.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)P1.fromBufferAttribute(this,Q),P1.transformDirection(J),this.setXYZ(Q,P1.x,P1.y,P1.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let W=this.array[J*this.itemSize+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.array[J*this.itemSize+Q]=W,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=W,this}setXYZ(J,Q,W,H){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),H=this._normalize(H);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=H,this}setXYZW(J,Q,W,H,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),H=this._normalize(H),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=H,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):tK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):eK(J,this.array)}}class d7 extends J6{constructor(J,Q,W){super(new Uint16Array(J),Q,W)}}class u7 extends J6{constructor(J,Q,W){super(new Uint32Array(J),Q,W)}}class q1 extends J6{constructor(J,Q,W){super(new Float32Array(J),Q,W)}}var NE=new L6,w7=new y,i9=new y;class S8{constructor(J=new y,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let W=this.center;if(Q!==void 0)W.copy(Q);else NE.setFromPoints(J).getCenter(W);let H=0;for(let $=0,K=J.length;$<K;$++)H=Math.max(H,W.distanceToSquared(J[$]));return this.radius=Math.sqrt(H),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let W=this.center.distanceToSquared(J);if(Q.copy(J),W>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;w7.subVectors(J,this.center);let Q=w7.lengthSq();if(Q>this.radius*this.radius){let W=Math.sqrt(Q),H=(W-this.radius)*0.5;this.center.addScaledVector(w7,H/W),this.radius+=H}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else i9.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(w7.copy(J.center).add(i9)),this.expandByPoint(w7.copy(J.center).sub(i9));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var RE=0,$6=new X1,o9=new Q6,a8=new y,e1=new L6,I7=new L6,z6=new y,q5=new y,O5=new y;class y1 extends c6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Y7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((iK(J))?u7:d7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,W=0){this.groups.push({start:J,count:Q,materialIndex:W})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let W=this.attributes.normal;if(W!==void 0){let $=new u0().getNormalMatrix(J);W.applyNormalMatrix($),W.needsUpdate=!0}let H=this.attributes.tangent;if(H!==void 0)H.transformDirection(J),H.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return $6.makeRotationFromQuaternion(J),this.applyMatrix4($6),this}rotateX(J){return $6.makeRotationX(J),this.applyMatrix4($6),this}rotateY(J){return $6.makeRotationY(J),this.applyMatrix4($6),this}rotateZ(J){return $6.makeRotationZ(J),this.applyMatrix4($6),this}translate(J,Q,W){return $6.makeTranslation(J,Q,W),this.applyMatrix4($6),this}scale(J,Q,W){return $6.makeScale(J,Q,W),this.applyMatrix4($6),this}lookAt(J){return o9.lookAt(J),o9.updateMatrix(),this.applyMatrix4(o9.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a8).negate(),this.translate(a8.x,a8.y,a8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let W=[];for(let H=0,$=J.length;H<$;H++){let K=J[H];W.push(K.x,K.y,K.z||0)}this.setAttribute("position",new q1(W,3))}else{let W=Math.min(J.length,Q.count);for(let H=0;H<W;H++){let $=J[H];Q.setXYZ(H,$.x,$.y,$.z||0)}if(J.length>Q.count)l0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new L6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let W=0,H=Q.length;W<H;W++){let $=Q[W];if(e1.setFromBufferAttribute($),this.morphTargetsRelative)q5.addVectors(this.boundingBox.min,e1.min),O5.addVectors(this.boundingBox.max,e1.max),this.boundingBox.expandByPoint(q5),this.boundingBox.expandByPoint(O5);else this.boundingBox.expandByPoint(e1.min),this.boundingBox.expandByPoint(e1.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))x0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new S8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(J){let W=this.boundingSphere.center;if(e1.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let E=Q[$];if(I7.setFromBufferAttribute(E),this.morphTargetsRelative)q5.addVectors(e1.min,I7.min),O5.addVectors(e1.max,I7.max),e1.expandByPoint(q5),e1.expandByPoint(O5);else e1.expandByPoint(I7.min),e1.expandByPoint(I7.max)}e1.getCenter(W);let H=0;for(let $=0,K=J.count;$<K;$++)z6.fromBufferAttribute(J,$),H=Math.max(H,W.distanceToSquared(z6));if(Q)for(let $=0,K=Q.length;$<K;$++){let E=Q[$],Z=this.morphTargetsRelative;for(let Y=0,U=E.count;Y<U;Y++){if(z6.fromBufferAttribute(E,Y),Z)a8.fromBufferAttribute(J,Y),z6.add(a8);H=Math.max(H,W.distanceToSquared(z6))}}if(this.boundingSphere.radius=Math.sqrt(H),isNaN(this.boundingSphere.radius))x0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){x0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:W,normal:H,uv:$}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==W.count)K=new J6(new Float32Array(4*W.count),4),this.setAttribute("tangent",K);let E=[],Z=[],Y=new Uint8Array(W.count);for(let V=0;V<W.count;V++)E[V]=new y,Z[V]=new y;let U=new y,X=new y,N=new y,G=new Y0,F=new Y0,O=new Y0,L=new y,D=new y;function q(V,A,v){Y[V]=Y[A]=Y[v]=1,U.fromBufferAttribute(W,V),X.fromBufferAttribute(W,A),N.fromBufferAttribute(W,v),G.fromBufferAttribute($,V),F.fromBufferAttribute($,A),O.fromBufferAttribute($,v),X.sub(U),N.sub(U),F.sub(G),O.sub(G);let _=1/(F.x*O.y-O.x*F.y);if(!isFinite(_))return;L.copy(X).multiplyScalar(O.y).addScaledVector(N,-F.y).multiplyScalar(_),D.copy(N).multiplyScalar(F.x).addScaledVector(X,-O.x).multiplyScalar(_),E[V].add(L),E[A].add(L),E[v].add(L),Z[V].add(D),Z[A].add(D),Z[v].add(D)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let V=0,A=z.length;V<A;++V){let v=z[V],_=v.start,g=v.count;for(let S=_,h=Math.min(J.count,_+g);S<h;S+=3)q(J.getX(S+0),J.getX(S+1),J.getX(S+2))}let P=new y,B=new y,w=new y,I=new y;function R(V){w.fromBufferAttribute(H,V),I.copy(w);let A=E[V];if(P.copy(A),P.sub(w.multiplyScalar(w.dot(A))).normalize(),P.lengthSq()===0){if(Math.abs(I.x)<0.9)P.set(1,0,0);else P.set(0,1,0);P.crossVectors(I,P).normalize()}B.crossVectors(I,A);let _=B.dot(Z[V])<0?-1:1;K.setXYZW(V,P.x,P.y,P.z,_)}for(let V=0,A=W.count;V<A;++V)if(Y[V])R(V);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let W=this.getAttribute("normal");if(W===void 0||W.count!==Q.count)W=new J6(new Float32Array(Q.count*3),3),this.setAttribute("normal",W);else for(let N=0,G=W.count;N<G;N++)W.setXYZ(N,0,0,0);let H=new y,$=new y,K=new y,E=new y,Z=new y,Y=new y,U=new y,X=new y;if(J)for(let N=0,G=J.count;N<G;N+=3){let F=J.getX(N+0),O=J.getX(N+1),L=J.getX(N+2);H.fromBufferAttribute(Q,F),$.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,L),U.subVectors(K,$),X.subVectors(H,$),U.cross(X),E.fromBufferAttribute(W,F),Z.fromBufferAttribute(W,O),Y.fromBufferAttribute(W,L),E.add(U),Z.add(U),Y.add(U),W.setXYZ(F,E.x,E.y,E.z),W.setXYZ(O,Z.x,Z.y,Z.z),W.setXYZ(L,Y.x,Y.y,Y.z)}else for(let N=0,G=Q.count;N<G;N+=3)H.fromBufferAttribute(Q,N+0),$.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,$),X.subVectors(H,$),U.cross(X),W.setXYZ(N+0,U.x,U.y,U.z),W.setXYZ(N+1,U.x,U.y,U.z),W.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),W.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,W=J.count;Q<W;Q++)z6.fromBufferAttribute(J,Q),z6.normalize(),J.setXYZ(Q,z6.x,z6.y,z6.z)}toNonIndexed(){function J(E,Z){let{array:Y,itemSize:U,normalized:X}=E,N=new Y.constructor(Z.length*U),G=0,F=0;for(let O=0,L=Z.length;O<L;O++){if(E.isInterleavedBufferAttribute)G=Z[O]*E.data.stride+E.offset;else G=Z[O]*U;for(let D=0;D<U;D++)N[F++]=Y[G++]}return new J6(N,U,X)}if(this.index===null)return l0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new y1,W=this.index.array,H=this.attributes;for(let E in H){let Z=H[E],Y=J(Z,W);Q.setAttribute(E,Y)}let $=this.morphAttributes;for(let E in $){let Z=[],Y=$[E];for(let U=0,X=Y.length;U<X;U++){let N=Y[U],G=J(N,W);Z.push(G)}Q.morphAttributes[E]=Z}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let E=0,Z=K.length;E<Z;E++){let Y=K[E];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Z=this.parameters;for(let Y in Z)if(Z[Y]!==void 0)J[Y]=Z[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let W=this.attributes;for(let Z in W){let Y=W[Z];J.data.attributes[Z]=Y.toJSON(J.data)}let H={},$=!1;for(let Z in this.morphAttributes){let Y=this.morphAttributes[Z],U=[];for(let X=0,N=Y.length;X<N;X++){let G=Y[X];U.push(G.toJSON(J.data))}if(U.length>0)H[Z]=U,$=!0}if($)J.data.morphAttributes=H,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let E=this.boundingSphere;if(E!==null)J.data.boundingSphere=E.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let W=J.index;if(W!==null)this.setIndex(W.clone());let H=J.attributes;for(let Y in H){let U=H[Y];this.setAttribute(Y,U.clone(Q))}let $=J.morphAttributes;for(let Y in $){let U=[],X=$[Y];for(let N=0,G=X.length;N<G;N++)U.push(X[N].clone(Q));this.morphAttributes[Y]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let Y=0,U=K.length;Y<U;Y++){let X=K[Y];this.addGroup(X.start,X.count,X.materialIndex)}let E=J.boundingBox;if(E!==null)this.boundingBox=E.clone();let Z=J.boundingSphere;if(Z!==null)this.boundingSphere=Z.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var a9=new y,FE=new y,DE=new u0;class C6{constructor(J=new y(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,W,H){return this.normal.set(J,Q,W),this.constant=H,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,W){let H=a9.subVectors(W,Q).cross(FE.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(H,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,W=!0){let H=J.delta(a9),$=this.normal.dot(H);if($===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/$;if(W===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(H,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),W=this.distanceToPoint(J.end);return Q<0&&W>0||W<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let W=Q||DE.getNormalMatrix(J),H=this.coplanarPoint(a9).applyMatrix4(J),$=this.normal.applyMatrix3(W).normalize();return this.constant=-H.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var qE=0;class j8 extends c6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=Y7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new o0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let W=J[Q];if(W===void 0){l0(`Material: parameter '${Q}' has value of undefined.`);continue}let H=this[Q];if(H===void 0){l0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(H&&H.isColor)H.set(W);else if(H&&H.isVector2&&(W&&W.isVector2)||H&&H.isEuler&&(W&&W.isEuler)||H&&H.isVector3&&(W&&W.isVector3))H.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let W={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(W.uuid=this.uuid,W.type=this.type,W.blending=this.blending,W.side=this.side,W.shadowSide=this.shadowSide,W.vertexColors=this.vertexColors,W.opacity=this.opacity,W.transparent=this.transparent,W.blendSrc=this.blendSrc,W.blendDst=this.blendDst,W.blendEquation=this.blendEquation,W.blendSrcAlpha=this.blendSrcAlpha,W.blendDstAlpha=this.blendDstAlpha,W.blendEquationAlpha=this.blendEquationAlpha,W.blendColor=this.blendColor.getHex(),W.blendAlpha=this.blendAlpha,W.depthFunc=this.depthFunc,W.depthTest=this.depthTest,W.depthWrite=this.depthWrite,W.colorWrite=this.colorWrite,W.clipIntersection=this.clipIntersection,W.clipShadows=this.clipShadows,W.stencilWriteMask=this.stencilWriteMask,W.stencilFunc=this.stencilFunc,W.stencilRef=this.stencilRef,W.stencilFuncMask=this.stencilFuncMask,W.stencilFail=this.stencilFail,W.stencilZFail=this.stencilZFail,W.stencilZPass=this.stencilZPass,W.stencilWrite=this.stencilWrite,W.polygonOffset=this.polygonOffset,W.polygonOffsetFactor=this.polygonOffsetFactor,W.polygonOffsetUnits=this.polygonOffsetUnits,W.dithering=this.dithering,W.alphaTest=this.alphaTest,W.alphaHash=this.alphaHash,W.alphaToCoverage=this.alphaToCoverage,W.premultipliedAlpha=this.premultipliedAlpha,W.forceSinglePass=this.forceSinglePass,W.allowOverride=this.allowOverride,W.visible=this.visible,W.toneMapped=this.toneMapped,W.name=this.name,this.color&&this.color.isColor)W.color=this.color.getHex();if(this.roughness!==void 0)W.roughness=this.roughness;if(this.metalness!==void 0)W.metalness=this.metalness;if(this.sheen!==void 0)W.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)W.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)W.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)W.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)W.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)W.specular=this.specular.getHex();if(this.specularIntensity!==void 0)W.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)W.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)W.shininess=this.shininess;if(this.clearcoat!==void 0)W.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)W.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)W.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)W.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)W.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)W.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)W.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,W.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)W.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)W.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)W.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)W.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)W.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)W.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)W.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)W.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)W.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)W.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)W.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)W.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)W.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)W.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)W.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)W.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)W.lightMap=this.lightMap.toJSON(J).uuid,W.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)W.aoMap=this.aoMap.toJSON(J).uuid,W.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)W.bumpMap=this.bumpMap.toJSON(J).uuid,W.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)W.normalMap=this.normalMap.toJSON(J).uuid,W.normalMapType=this.normalMapType,W.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)W.displacementMap=this.displacementMap.toJSON(J).uuid,W.displacementScale=this.displacementScale,W.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)W.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)W.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)W.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)W.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)W.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)W.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(W.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)W.combine=this.combine}if(this.envMapRotation!==void 0)W.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)W.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)W.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)W.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)W.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)W.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)W.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)W.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)W.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)W.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)W.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)W.size=this.size;if(this.sizeAttenuation!==void 0)W.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)W.clippingPlanes=this.clippingPlanes.map(($)=>$.toJSON());if(this.rotation!==void 0)W.rotation=this.rotation;if(this.depthPacking!==void 0)W.depthPacking=this.depthPacking;if(this.linewidth!==void 0)W.linewidth=this.linewidth;if(this.linecap!==void 0)W.linecap=this.linecap;if(this.linejoin!==void 0)W.linejoin=this.linejoin;if(this.dashSize!==void 0)W.dashSize=this.dashSize;if(this.gapSize!==void 0)W.gapSize=this.gapSize;if(this.scale!==void 0)W.scale=this.scale;if(this.wireframe!==void 0)W.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)W.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)W.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)W.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)W.flatShading=this.flatShading;if(this.fog!==void 0)W.fog=this.fog;if(Object.keys(this.userData).length>0)W.userData=this.userData;function H($){let K=[];for(let E in $){let Z=$[E];delete Z.metadata,K.push(Z)}return K}if(Q){let $=H(J.textures),K=H(J.images);if($.length>0)W.textures=$;if(K.length>0)W.images=K}return W}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new o0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((W)=>new C6().fromJSON(W));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];this.normalScale=new Y0().fromArray(W)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Y0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,W=null;if(Q!==null){let H=Q.length;W=new Array(H);for(let $=0;$!==H;++$)W[$]=Q[$].clone()}return this.clippingPlanes=W,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var g6=new y,r9=new y,M5=new y,k5=new y;class r5{constructor(J=new y,Q=new y(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,g6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let W=Q.dot(this.direction);if(W<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,W)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=g6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return g6.copy(this.origin).addScaledVector(this.direction,Q),g6.distanceToSquared(J)}distanceSqToSegment(J,Q,W,H){r9.copy(J).add(Q).multiplyScalar(0.5),M5.copy(Q).sub(J).normalize(),k5.copy(this.origin).sub(r9);let $=J.distanceTo(Q)*0.5,K=-this.direction.dot(M5),E=k5.dot(this.direction),Z=-k5.dot(M5),Y=k5.lengthSq(),U=Math.abs(1-K*K),X,N,G,F;if(U>0)if(X=K*Z-E,N=K*E-Z,F=$*U,X>=0)if(N>=-F)if(N<=F){let O=1/U;X*=O,N*=O,G=X*(X+K*N+2*E)+N*(K*X+N+2*Z)+Y}else N=$,X=Math.max(0,-(K*N+E)),G=-X*X+N*(N+2*Z)+Y;else N=-$,X=Math.max(0,-(K*N+E)),G=-X*X+N*(N+2*Z)+Y;else if(N<=-F)X=Math.max(0,-(-K*$+E)),N=X>0?-$:Math.min(Math.max(-$,-Z),$),G=-X*X+N*(N+2*Z)+Y;else if(N<=F)X=0,N=Math.min(Math.max(-$,-Z),$),G=N*(N+2*Z)+Y;else X=Math.max(0,-(K*$+E)),N=X>0?$:Math.min(Math.max(-$,-Z),$),G=-X*X+N*(N+2*Z)+Y;else N=K>0?-$:$,X=Math.max(0,-(K*N+E)),G=-X*X+N*(N+2*Z)+Y;if(W)W.copy(this.origin).addScaledVector(this.direction,X);if(H)H.copy(r9).addScaledVector(M5,N);return G}intersectSphere(J,Q){if(J.radius<0)return null;g6.subVectors(J.center,this.origin);let W=g6.dot(this.direction),H=g6.dot(g6)-W*W,$=J.radius*J.radius;if(H>$)return null;let K=Math.sqrt($-H),E=W-K,Z=W+K;if(Z<0)return null;if(E<0)return this.at(Z,Q);return this.at(E,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let W=-(this.origin.dot(J.normal)+J.constant)/Q;return W>=0?W:null}intersectPlane(J,Q){let W=this.distanceToPlane(J);if(W===null)return null;return this.at(W,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let W,H,$,K,E,Z,Y=1/this.direction.x,U=1/this.direction.y,X=1/this.direction.z,N=this.origin;if(Y>=0)W=(J.min.x-N.x)*Y,H=(J.max.x-N.x)*Y;else W=(J.max.x-N.x)*Y,H=(J.min.x-N.x)*Y;if(U>=0)$=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else $=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if(W>K||$>H)return null;if($>W||isNaN(W))W=$;if(K<H||isNaN(H))H=K;if(X>=0)E=(J.min.z-N.z)*X,Z=(J.max.z-N.z)*X;else E=(J.max.z-N.z)*X,Z=(J.min.z-N.z)*X;if(W>Z||E>H)return null;if(E>W||W!==W)W=E;if(Z<H||H!==H)H=Z;if(H<0)return null;return this.at(W>=0?W:H,Q)}intersectsBox(J){return this.intersectBox(J,g6)!==null}intersectTriangle(J,Q,W,H,$){let K=this.origin,E=this.direction,Z=E.x,Y=E.y,U=E.z,X=J.x-K.x,N=J.y-K.y,G=J.z-K.z,F=Q.x-K.x,O=Q.y-K.y,L=Q.z-K.z,D=W.x-K.x,q=W.y-K.y,z=W.z-K.z,P=Math.abs(Z),B=Math.abs(Y),w=Math.abs(U),I,R,V,A,v,_,g,S,h,m,n,b;if(P>=B&&P>=w)if(V=Z,_=X,h=F,b=D,Z>=0)I=Y,R=U,A=N,v=G,g=O,S=L,m=q,n=z;else I=U,R=Y,A=G,v=N,g=L,S=O,m=z,n=q;else if(B>=w)if(V=Y,_=N,h=O,b=q,Y>=0)I=U,R=Z,A=G,v=X,g=L,S=F,m=z,n=D;else I=Z,R=U,A=X,v=G,g=F,S=L,m=D,n=z;else if(V=U,_=G,h=L,b=z,U>=0)I=Z,R=Y,A=X,v=N,g=F,S=O,m=D,n=q;else I=Y,R=Z,A=N,v=X,g=O,S=F,m=q,n=D;if(V===0)return null;let a=I/V,u=R/V,i=1/V,L0=A-a*_,F0=v-u*_,r=g-a*h,W0=S-u*h,w0=m-a*b,f0=n-u*b,j0=w0*W0-f0*r,V0=L0*f0-F0*w0,K1=r*F0-W0*L0;if(H){if(j0<0||V0<0||K1<0)return null}else if((j0<0||V0<0||K1<0)&&(j0>0||V0>0||K1>0))return null;let i0=j0+V0+K1;if(i0===0)return null;let b0=i*(j0*_+V0*h+K1*b);if(i0>0?b0<0:b0>0)return null;return this.at(b0/i0,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class f8 extends j8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new o0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new m6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var AW=new X1,M8=new r5,L5=new S8,_W=new y,V5=new y,B5=new y,w5=new y,SW=new y,jW=new y,fW=new y,I5=new Y0,z5=new Y0,P5=new Y0,t9=new L1,C5=new L1,hW=new y,T5=new y;class h1 extends Q6{constructor(J=new y1,Q=new f8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let H=Q[W[0]];if(H!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,K=H.length;$<K;$++){let E=H[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[E]=$}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,W){let H=this.geometry,$=H.attributes[J],K=H.morphAttributes[J],E=H.morphTargetsRelative;W.fromBufferAttribute($,Q);let Z=this.morphTargetInfluences;if(K&&Z){C5.setScalar(0);for(let Y=0,U=K.length;Y<U;Y++){let X=Z[Y];if(X===0)continue;if(t9.fromBufferAttribute(K[Y],Q),E)C5.addScaledVector(t9,X);else C5.addScaledVector(t9.sub(W),X)}W.add(C5)}return W}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,H=this.material,$=this.matrixWorld;if(H===void 0)return;if(W.boundingSphere===null)W.computeBoundingSphere();if(L5.copy(W.boundingSphere),L5.applyMatrix4($),M8.copy(J.ray).recast(J.near),L5.containsPoint(M8.origin)===!1){if(M8.intersectSphere(L5,_W)===null)return;if(M8.origin.distanceToSquared(_W)>(J.far-J.near)**2)return}if(AW.copy($).invert(),M8.copy(J.ray).applyMatrix4(AW),W.boundingBox!==null){if(M8.intersectsBox(W.boundingBox)===!1)return}this._computeIntersections(J,Q,M8)}_computeIntersections(J,Q,W){let H,$=this.geometry,K=this.material,E=$.index,Z=$.attributes.position,Y=$.attributes.uv,U=$.attributes.uv1,X=$.attributes.normal,N=$.groups,G=$.drawRange;if(E!==null)if(Array.isArray(K))for(let F=0,O=N.length;F<O;F++){let L=N[F],D=K[L.materialIndex],q=Math.max(L.start,G.start),z=Math.min(E.count,Math.min(L.start+L.count,G.start+G.count));for(let P=q,B=z;P<B;P+=3){let w=E.getX(P),I=E.getX(P+1),R=E.getX(P+2);if(H=A5(this,D,J,W,Y,U,X,w,I,R),H)H.faceIndex=Math.floor(P/3),H.face.materialIndex=L.materialIndex,Q.push(H)}}else{let F=Math.max(0,G.start),O=Math.min(E.count,G.start+G.count);for(let L=F,D=O;L<D;L+=3){let q=E.getX(L),z=E.getX(L+1),P=E.getX(L+2);if(H=A5(this,K,J,W,Y,U,X,q,z,P),H)H.faceIndex=Math.floor(L/3),Q.push(H)}}else if(Z!==void 0)if(Array.isArray(K))for(let F=0,O=N.length;F<O;F++){let L=N[F],D=K[L.materialIndex],q=Math.max(L.start,G.start),z=Math.min(Z.count,Math.min(L.start+L.count,G.start+G.count));for(let P=q,B=z;P<B;P+=3){let w=P,I=P+1,R=P+2;if(H=A5(this,D,J,W,Y,U,X,w,I,R),H)H.faceIndex=Math.floor(P/3),H.face.materialIndex=L.materialIndex,Q.push(H)}}else{let F=Math.max(0,G.start),O=Math.min(Z.count,G.start+G.count);for(let L=F,D=O;L<D;L+=3){let q=L,z=L+1,P=L+2;if(H=A5(this,K,J,W,Y,U,X,q,z,P),H)H.faceIndex=Math.floor(L/3),Q.push(H)}}}}function OE(J,Q,W,H,$,K,E,Z){let Y;if(Q.side===1)Y=H.intersectTriangle(E,K,$,!0,Z);else Y=H.intersectTriangle($,K,E,Q.side===0,Z);if(Y===null)return null;T5.copy(Z),T5.applyMatrix4(J.matrixWorld);let U=W.ray.origin.distanceTo(T5);if(U<W.near||U>W.far)return null;return{distance:U,point:T5.clone(),object:J}}function A5(J,Q,W,H,$,K,E,Z,Y,U){J.getVertexAttribute("position",Z,V5),J.getVertexAttribute("position",Y,B5),J.getVertexAttribute("position",U,w5);let X=OE(J,Q,W,H,V5,B5,w5,hW);if(X){let N=new y;if(p6.getBarycoord(hW,V5,B5,w5,N),$)J.getVertexAttribute("uv",Z,I5),J.getVertexAttribute("uv",Y,z5),J.getVertexAttribute("uv",U,P5),X.uv=new Y0().addScaledVector(I5,N.x).addScaledVector(z5,N.y).addScaledVector(P5,N.z);if(K)J.getVertexAttribute("uv1",Z,I5),J.getVertexAttribute("uv1",Y,z5),J.getVertexAttribute("uv1",U,P5),X.uv1=new Y0().addScaledVector(I5,N.x).addScaledVector(z5,N.y).addScaledVector(P5,N.z);if(E){if(J.getVertexAttribute("normal",Z,SW),J.getVertexAttribute("normal",Y,jW),J.getVertexAttribute("normal",U,fW),X.normal=new y().addScaledVector(SW,N.x).addScaledVector(jW,N.y).addScaledVector(fW,N.z),X.normal.dot(H.direction)>0)X.normal.multiplyScalar(-1)}let G={a:Z,b:Y,c:U,normal:new y,materialIndex:0};p6.getNormal(V5,B5,w5,G.normal),X.face=G,X.barycoord=N}return X}class t5 extends v1{constructor(J=null,Q=1,W=1,H,$,K,E,Z,Y=1003,U=1003,X,N){super(null,K,E,Z,Y,U,H,$,X,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:W},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class S7 extends J6{constructor(J,Q,W,H=1){super(J,Q,W);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=H}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var r8=new X1,vW=new X1,_5=[],yW=new L6,ME=new X1,z7=new h1,P7=new S8;class e5 extends h1{constructor(J,Q,W){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new S7(new Float32Array(W*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=W,this.boundingBox=null,this.boundingSphere=null;for(let H=0;H<W;H++)this.setMatrixAt(H,ME)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new L6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,r8),yW.copy(J.boundingBox).applyMatrix4(r8),this.boundingBox.union(yW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new S8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,r8),P7.copy(J.boundingSphere).applyMatrix4(r8),this.boundingSphere.union(P7)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let W=Q.morphTargetInfluences,H=this.morphTexture.source.data.data,$=W.length+1,K=J*$+1;for(let E=0;E<W.length;E++)W[E]=H[K+E]}raycast(J,Q){let W=this.matrixWorld,H=this.count;if(z7.geometry=this.geometry,z7.material=this.material,z7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(P7.copy(this.boundingSphere),P7.applyMatrix4(W),J.ray.intersectsSphere(P7)===!1)return;for(let $=0;$<H;$++){this.getMatrixAt($,r8),vW.multiplyMatrices(W,r8),z7.matrixWorld=vW,z7.raycast(J,_5);for(let K=0,E=_5.length;K<E;K++){let Z=_5[K];Z.instanceId=$,Z.object=this,Q.push(Z)}_5.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new S7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let W=Q.morphTargetInfluences,H=W.length+1;if(this.morphTexture===null)this.morphTexture=new t5(new Float32Array(H*this.count),H,this.count,1028,1015);let $=this.morphTexture.source.data.data,K=0;for(let Y=0;Y<W.length;Y++)K+=W[Y];let E=this.geometry.morphTargetsRelative?1:1-K,Z=H*J;return $[Z]=E,$.set(W,Z+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var k8=new S8,kE=new Y0(0.5,0.5),S5=new y;class V8{constructor(J=new C6,Q=new C6,W=new C6,H=new C6,$=new C6,K=new C6){this.planes=[J,Q,W,H,$,K]}set(J,Q,W,H,$,K){let E=this.planes;return E[0].copy(J),E[1].copy(Q),E[2].copy(W),E[3].copy(H),E[4].copy($),E[5].copy(K),this}copy(J){let Q=this.planes;for(let W=0;W<6;W++)Q[W].copy(J.planes[W]);return this}setFromProjectionMatrix(J,Q=2000,W=!1){let H=this.planes,$=J.elements,K=$[0],E=$[1],Z=$[2],Y=$[3],U=$[4],X=$[5],N=$[6],G=$[7],F=$[8],O=$[9],L=$[10],D=$[11],q=$[12],z=$[13],P=$[14],B=$[15];if(H[0].setComponents(Y-K,G-U,D-F,B-q).normalize(),H[1].setComponents(Y+K,G+U,D+F,B+q).normalize(),H[2].setComponents(Y+E,G+X,D+O,B+z).normalize(),H[3].setComponents(Y-E,G-X,D-O,B-z).normalize(),W)H[4].setComponents(Z,N,L,P).normalize(),H[5].setComponents(Y-Z,G-N,D-L,B-P).normalize();else if(H[4].setComponents(Y-Z,G-N,D-L,B-P).normalize(),Q===2000)H[5].setComponents(Y+Z,G+N,D+L,B+P).normalize();else if(Q===2001)H[5].setComponents(Z,N,L,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();k8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();k8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(k8)}intersectsSprite(J){k8.center.set(0,0,0);let Q=kE.distanceTo(J.center);return k8.radius=0.7071067811865476+Q,k8.applyMatrix4(J.matrixWorld),this.intersectsSphere(k8)}intersectsSphere(J){let Q=this.planes,W=J.center,H=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(W)<H)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let W=0;W<6;W++){let H=Q[W];if(S5.x=H.normal.x>0?J.max.x:J.min.x,S5.y=H.normal.y>0?J.max.y:J.min.y,S5.z=H.normal.z>0?J.max.z:J.min.z,H.distanceToPoint(S5)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var bW=new X1;class J9{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,W=this._frustums;for(let H=0;H<Q.length;H++){let $=Q[H];if(bW.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W[H]===void 0)W[H]=new V8;W[H].setFromProjectionMatrix(bW,$.coordinateSystem,$.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,W=J._frustums;for(let H=0;H<J._count;H++){if(Q[H]===void 0)Q[H]=new V8;Q[H].copy(W[H])}return this._count=J._count,this}clone(){return new J9().copy(this)}}class Q9 extends v1{constructor(J=[],Q=301,W,H,$,K,E,Z,Y,U){super(J,Q,W,H,$,K,E,Z,Y,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class Z8 extends v1{constructor(J,Q,W,H,$,K,E,Z,Y){super(J,Q,W,H,$,K,E,Z,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Y8 extends v1{constructor(J,Q,W=1014,H,$,K,E=1003,Z=1003,Y,U=1026,X=1){if(U!==1026&&U!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:X};super(N,H,$,K,E,Z,U,W,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new p7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class W9 extends Y8{constructor(J,Q=1014,W=301,H,$,K=1003,E=1003,Z,Y=1026){let U={width:J,height:J,depth:1},X=[U,U,U,U,U,U];super(J,J,Q,W,H,$,K,E,Z,Y);this.image=X,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class H9 extends v1{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class U8 extends y1{constructor(J=1,Q=1,W=1,H=1,$=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:W,widthSegments:H,heightSegments:$,depthSegments:K};let E=this;H=Math.floor(H),$=Math.floor($),K=Math.floor(K);let Z=[],Y=[],U=[],X=[],N=0,G=0;F("z","y","x",-1,-1,W,Q,J,K,$,0),F("z","y","x",1,-1,W,Q,-J,K,$,1),F("x","z","y",1,1,J,W,Q,H,K,2),F("x","z","y",1,-1,J,W,-Q,H,K,3),F("x","y","z",1,-1,J,Q,W,H,$,4),F("x","y","z",-1,-1,J,Q,-W,H,$,5),this.setIndex(Z),this.setAttribute("position",new q1(Y,3)),this.setAttribute("normal",new q1(U,3)),this.setAttribute("uv",new q1(X,2));function F(O,L,D,q,z,P,B,w,I,R,V){let A=P/I,v=B/R,_=P/2,g=B/2,S=w/2,h=I+1,m=R+1,n=0,b=0,a=new y;for(let u=0;u<m;u++){let i=u*v-g;for(let L0=0;L0<h;L0++){let F0=L0*A-_;a[O]=F0*q,a[L]=i*z,a[D]=S,Y.push(a.x,a.y,a.z),a[O]=0,a[L]=0,a[D]=w>0?1:-1,U.push(a.x,a.y,a.z),X.push(L0/I),X.push(1-u/R),n+=1}}for(let u=0;u<R;u++)for(let i=0;i<I;i++){let L0=N+i+h*u,F0=N+i+h*(u+1),r=N+(i+1)+h*(u+1),W0=N+(i+1)+h*u;Z.push(L0,F0,W0),Z.push(F0,r,W0),b+=6}E.addGroup(G,b,V),G+=b,N+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class U6 extends y1{constructor(J=1,Q=1,W=1,H=32,$=1,K=!1,E=0,Z=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:W,radialSegments:H,heightSegments:$,openEnded:K,thetaStart:E,thetaLength:Z};let Y=this;H=Math.floor(H),$=Math.floor($);let U=[],X=[],N=[],G=[],F=0,O=[],L=W/2,D=0;if(q(),K===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(U),this.setAttribute("position",new q1(X,3)),this.setAttribute("normal",new q1(N,3)),this.setAttribute("uv",new q1(G,2));function q(){let P=new y,B=new y,w=0,I=(Q-J)/W;for(let R=0;R<=$;R++){let V=[],A=R/$,v=A*(Q-J)+J;for(let _=0;_<=H;_++){let g=_/H,S=g*Z+E,h=Math.sin(S),m=Math.cos(S);B.x=v*h,B.y=-A*W+L,B.z=v*m,X.push(B.x,B.y,B.z),P.set(h,I,m).normalize(),N.push(P.x,P.y,P.z),G.push(g,1-A),V.push(F++)}O.push(V)}for(let R=0;R<H;R++)for(let V=0;V<$;V++){let A=O[V][R],v=O[V+1][R],_=O[V+1][R+1],g=O[V][R+1];if(J>0||V!==0)U.push(A,v,g),w+=3;if(Q>0||V!==$-1)U.push(v,_,g),w+=3}Y.addGroup(D,w,0),D+=w}function z(P){let B=F,w=new Y0,I=new y,R=0,V=P===!0?J:Q,A=P===!0?1:-1;for(let _=1;_<=H;_++)X.push(0,L*A,0),N.push(0,A,0),G.push(0.5,0.5),F++;let v=F;for(let _=0;_<=H;_++){let S=_/H*Z+E,h=Math.cos(S),m=Math.sin(S);I.x=V*m,I.y=L*A,I.z=V*h,X.push(I.x,I.y,I.z),N.push(0,A,0),w.x=h*0.5+0.5,w.y=m*0.5*A+0.5,G.push(w.x,w.y),F++}for(let _=0;_<H;_++){let g=B+_,S=v+_;if(P===!0)U.push(S,S+1,g);else U.push(S+1,S,g);R+=3}Y.addGroup(D,R,P===!0?1:2),D+=R}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class c7 extends U6{constructor(J=1,Q=1,W=32,H=1,$=!1,K=0,E=Math.PI*2){super(0,J,Q,W,H,$,K,E);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:W,heightSegments:H,openEnded:$,thetaStart:K,thetaLength:E}}static fromJSON(J){return new c7(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class i1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){l0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let W=this.getUtoTmapping(J);return this.getPoint(W,Q)}getPoints(J=5){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPoint(W/J));return Q}getSpacedPoints(J=5){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPointAt(W/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],W,H=this.getPoint(0),$=0;Q.push(0);for(let K=1;K<=J;K++)W=this.getPoint(K/J),$+=W.distanceTo(H),Q.push($),H=W;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let W=this.getLengths(),H=0,$=W.length,K;if(Q)K=Q;else K=J*W[$-1];let E=0,Z=$-1,Y;while(E<=Z)if(H=Math.floor(E+(Z-E)/2),Y=W[H]-K,Y<0)E=H+1;else if(Y>0)Z=H-1;else{Z=H;break}if(H=Z,W[H]===K)return H/($-1);let U=W[H],N=W[H+1]-U,G=(K-U)/N;return(H+G)/($-1)}getTangent(J,Q){let H=J-0.0001,$=J+0.0001;if(H<0)H=0;if($>1)$=1;let K=this.getPoint(H),E=this.getPoint($),Z=Q||(K.isVector2?new Y0:new y);return Z.copy(E).sub(K).normalize(),Z}getTangentAt(J,Q){let W=this.getUtoTmapping(J);return this.getTangent(W,Q)}computeFrenetFrames(J,Q=!1){let W=new y,H=[],$=[],K=[],E=new y,Z=new X1;for(let G=0;G<=J;G++){let F=G/J;H[G]=this.getTangentAt(F,new y)}$[0]=new y,K[0]=new y;let Y=Number.MAX_VALUE,U=Math.abs(H[0].x),X=Math.abs(H[0].y),N=Math.abs(H[0].z);if(U<=Y)Y=U,W.set(1,0,0);if(X<=Y)Y=X,W.set(0,1,0);if(N<=Y)W.set(0,0,1);E.crossVectors(H[0],W).normalize(),$[0].crossVectors(H[0],E),K[0].crossVectors(H[0],$[0]);for(let G=1;G<=J;G++){if($[G]=$[G-1].clone(),K[G]=K[G-1].clone(),E.crossVectors(H[G-1],H[G]),E.length()>Number.EPSILON){E.normalize();let F=Math.acos(e0(H[G-1].dot(H[G]),-1,1));$[G].applyMatrix4(Z.makeRotationAxis(E,F))}K[G].crossVectors(H[G],$[G])}if(Q===!0){let G=Math.acos(e0($[0].dot($[J]),-1,1));if(G/=J,H[0].dot(E.crossVectors($[0],$[J]))>0)G=-G;for(let F=1;F<=J;F++)$[F].applyMatrix4(Z.makeRotationAxis(H[F],G*F)),K[F].crossVectors(H[F],$[F])}return{tangents:H,normals:$,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class n7 extends i1{constructor(J=0,Q=0,W=1,H=1,$=0,K=Math.PI*2,E=!1,Z=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=W,this.yRadius=H,this.aStartAngle=$,this.aEndAngle=K,this.aClockwise=E,this.aRotation=Z}getPoint(J,Q=new Y0){let W=Q,H=Math.PI*2,$=this.aEndAngle-this.aStartAngle,K=Math.abs($)<Number.EPSILON;while($<0)$+=H;while($>H)$-=H;if($<Number.EPSILON)if(K)$=0;else $=H;if(this.aClockwise===!0&&!K)if($===H)$=-H;else $=$-H;let E=this.aStartAngle+J*$,Z=this.aX+this.xRadius*Math.cos(E),Y=this.aY+this.yRadius*Math.sin(E);if(this.aRotation!==0){let U=Math.cos(this.aRotation),X=Math.sin(this.aRotation),N=Z-this.aX,G=Y-this.aY;Z=N*U-G*X+this.aX,Y=N*X+G*U+this.aY}return W.set(Z,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class RQ extends n7{constructor(J,Q,W,H,$,K){super(J,Q,W,W,H,$,K);this.isArcCurve=!0,this.type="ArcCurve"}}function FQ(){let J=0,Q=0,W=0,H=0;function $(K,E,Z,Y){J=K,Q=Z,W=-3*K+3*E-2*Z-Y,H=2*K-2*E+Z+Y}return{initCatmullRom:function(K,E,Z,Y,U){$(E,Z,U*(Z-K),U*(Y-E))},initNonuniformCatmullRom:function(K,E,Z,Y,U,X,N){let G=(E-K)/U-(Z-K)/(U+X)+(Z-E)/X,F=(Z-E)/X-(Y-E)/(X+N)+(Y-Z)/N;G*=X,F*=X,$(E,Z,G,F)},calc:function(K){let E=K*K,Z=E*K;return J+Q*K+W*E+H*Z}}}var xW=new y,gW=new y,e9=new FQ,JJ=new FQ,QJ=new FQ;class s7 extends i1{constructor(J=[],Q=!1,W="centripetal",H=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=W,this.tension=H}getPoint(J,Q=new y){let W=Q,H=this.points,$=H.length,K=($-(this.closed?0:1))*J,E=Math.floor(K),Z=K-E;if(this.closed)E+=E>0?0:(Math.floor(Math.abs(E)/$)+1)*$;else if(Z===0&&E===$-1)E=$-2,Z=1;let Y,U;if(this.closed||E>0)Y=H[(E-1)%$];else gW.subVectors(H[0],H[1]).add(H[0]),Y=gW;let X=H[E%$],N=H[(E+1)%$];if(this.closed||E+2<$)U=H[(E+2)%$];else xW.subVectors(H[$-1],H[$-2]).add(H[$-1]),U=xW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,F=Math.pow(Y.distanceToSquared(X),G),O=Math.pow(X.distanceToSquared(N),G),L=Math.pow(N.distanceToSquared(U),G);if(O<0.0001)O=1;if(F<0.0001)F=O;if(L<0.0001)L=O;e9.initNonuniformCatmullRom(Y.x,X.x,N.x,U.x,F,O,L),JJ.initNonuniformCatmullRom(Y.y,X.y,N.y,U.y,F,O,L),QJ.initNonuniformCatmullRom(Y.z,X.z,N.z,U.z,F,O,L)}else if(this.curveType==="catmullrom")e9.initCatmullRom(Y.x,X.x,N.x,U.x,this.tension),JJ.initCatmullRom(Y.y,X.y,N.y,U.y,this.tension),QJ.initCatmullRom(Y.z,X.z,N.z,U.z,this.tension);return W.set(e9.calc(Z),JJ.calc(Z),QJ.calc(Z)),W}copy(J){super.copy(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let H=J.points[Q];this.points.push(H.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,W=this.points.length;Q<W;Q++){let H=this.points[Q];J.points.push(H.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let H=J.points[Q];this.points.push(new y().fromArray(H))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function pW(J,Q,W,H,$){let K=(H-Q)*0.5,E=($-W)*0.5,Z=J*J,Y=J*Z;return(2*W-2*H+K+E)*Y+(-3*W+3*H-2*K-E)*Z+K*J+W}function LE(J,Q){let W=1-J;return W*W*Q}function VE(J,Q){return 2*(1-J)*J*Q}function BE(J,Q){return J*J*Q}function T7(J,Q,W,H){return LE(J,Q)+VE(J,W)+BE(J,H)}function wE(J,Q){let W=1-J;return W*W*W*Q}function IE(J,Q){let W=1-J;return 3*W*W*J*Q}function zE(J,Q){return 3*(1-J)*J*J*Q}function PE(J,Q){return J*J*J*Q}function A7(J,Q,W,H,$){return wE(J,Q)+IE(J,W)+zE(J,H)+PE(J,$)}class $9 extends i1{constructor(J=new Y0,Q=new Y0,W=new Y0,H=new Y0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=W,this.v3=H}getPoint(J,Q=new Y0){let W=Q,H=this.v0,$=this.v1,K=this.v2,E=this.v3;return W.set(A7(J,H.x,$.x,K.x,E.x),A7(J,H.y,$.y,K.y,E.y)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class DQ extends i1{constructor(J=new y,Q=new y,W=new y,H=new y){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=W,this.v3=H}getPoint(J,Q=new y){let W=Q,H=this.v0,$=this.v1,K=this.v2,E=this.v3;return W.set(A7(J,H.x,$.x,K.x,E.x),A7(J,H.y,$.y,K.y,E.y),A7(J,H.z,$.z,K.z,E.z)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class K9 extends i1{constructor(J=new Y0,Q=new Y0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new Y0){let W=Q;if(J===1)W.copy(this.v2);else W.copy(this.v2).sub(this.v1),W.multiplyScalar(J).add(this.v1);return W}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new Y0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class qQ extends i1{constructor(J=new y,Q=new y){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new y){let W=Q;if(J===1)W.copy(this.v2);else W.copy(this.v2).sub(this.v1),W.multiplyScalar(J).add(this.v1);return W}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class E9 extends i1{constructor(J=new Y0,Q=new Y0,W=new Y0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=W}getPoint(J,Q=new Y0){let W=Q,H=this.v0,$=this.v1,K=this.v2;return W.set(T7(J,H.x,$.x,K.x),T7(J,H.y,$.y,K.y)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class Z9 extends i1{constructor(J=new y,Q=new y,W=new y){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=W}getPoint(J,Q=new y){let W=Q,H=this.v0,$=this.v1,K=this.v2;return W.set(T7(J,H.x,$.x,K.x),T7(J,H.y,$.y,K.y),T7(J,H.z,$.z,K.z)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class Y9 extends i1{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new Y0){let W=Q,H=this.points,$=(H.length-1)*J,K=Math.floor($),E=$-K,Z=H[K===0?K:K-1],Y=H[K],U=H[K>H.length-2?H.length-1:K+1],X=H[K>H.length-3?H.length-1:K+2];return W.set(pW(E,Z.x,Y.x,U.x,X.x),pW(E,Z.y,Y.y,U.y,X.y)),W}copy(J){super.copy(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let H=J.points[Q];this.points.push(H.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,W=this.points.length;Q<W;Q++){let H=this.points[Q];J.points.push(H.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let H=J.points[Q];this.points.push(new Y0().fromArray(H))}return this}}var g5=Object.freeze({__proto__:null,ArcCurve:RQ,CatmullRomCurve3:s7,CubicBezierCurve:$9,CubicBezierCurve3:DQ,EllipseCurve:n7,LineCurve:K9,LineCurve3:qQ,QuadraticBezierCurve:E9,QuadraticBezierCurve3:Z9,SplineCurve:Y9});class OQ extends i1{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let W=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new g5[W](Q,J))}return this}getPoint(J,Q){let W=J*this.getLength(),H=this.getCurveLengths(),$=0;while($<H.length){if(H[$]>=W){let K=H[$]-W,E=this.curves[$],Z=E.getLength(),Y=Z===0?0:1-K/Z;return E.getPointAt(Y,Q)}$++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let W=0,H=this.curves.length;W<H;W++)Q+=this.curves[W].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPoint(W/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],W;for(let H=0,$=this.curves;H<$.length;H++){let K=$[H],E=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,Z=K.getPoints(E);for(let Y=0;Y<Z.length;Y++){let U=Z[Y];if(W&&W.equals(U))continue;Q.push(U),W=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,W=J.curves.length;Q<W;Q++){let H=J.curves[Q];this.curves.push(H.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,W=this.curves.length;Q<W;Q++){let H=this.curves[Q];J.curves.push(H.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,W=J.curves.length;Q<W;Q++){let H=J.curves[Q];this.curves.push(new g5[H.type]().fromJSON(H))}return this.cacheLengths=null,this}}class B8 extends OQ{constructor(J){super();if(this.type="Path",this.currentPoint=new Y0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,W=J.length;Q<W;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let W=new K9(this.currentPoint.clone(),new Y0(J,Q));return this.curves.push(W),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,W,H){let $=new E9(this.currentPoint.clone(),new Y0(J,Q),new Y0(W,H));return this.curves.push($),this.currentPoint.set(W,H),this}bezierCurveTo(J,Q,W,H,$,K){let E=new $9(this.currentPoint.clone(),new Y0(J,Q),new Y0(W,H),new Y0($,K));return this.curves.push(E),this.currentPoint.set($,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),W=new Y9(Q);return this.curves.push(W),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,W,H,$,K){let E=this.currentPoint.x,Z=this.currentPoint.y;return this.absarc(J+E,Q+Z,W,H,$,K),this}absarc(J,Q,W,H,$,K){return this.absellipse(J,Q,W,W,H,$,K),this}ellipse(J,Q,W,H,$,K,E,Z){let Y=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+Y,Q+U,W,H,$,K,E,Z),this}absellipse(J,Q,W,H,$,K,E,Z){let Y=new n7(J,Q,W,H,$,K,E,Z);if(this.curves.length>0){let X=Y.getPoint(0);if(!X.equals(this.currentPoint))this.lineTo(X.x,X.y)}this.curves.push(Y);let U=Y.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class X7 extends B8{constructor(J){super(J);this.uuid=Y7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let W=0,H=this.holes.length;W<H;W++)Q[W]=this.holes[W].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,W=J.holes.length;Q<W;Q++){let H=J.holes[Q];this.holes.push(H.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,W=this.holes.length;Q<W;Q++){let H=this.holes[Q];J.holes.push(H.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,W=J.holes.length;Q<W;Q++){let H=J.holes[Q];this.holes.push(new B8().fromJSON(H))}return this}}function CE(J,Q,W=2){let H=Q&&Q.length,$=H?Q[0]*W:J.length,K=eH(J,0,$,W,!0),E=[];if(!K||K.next===K.prev)return E;let Z,Y,U;if(H)K=jE(J,Q,K,W);if(J.length>80*W){Z=J[0],Y=J[1];let X=Z,N=Y;for(let G=W;G<$;G+=W){let F=J[G],O=J[G+1];if(F<Z)Z=F;if(O<Y)Y=O;if(F>X)X=F;if(O>N)N=O}U=Math.max(X-Z,N-Y),U=U!==0?32767/U:0}return j7(K,E,W,Z,Y,U,0),E}function eH(J,Q,W,H,$){let K;if($===dE(J,Q,W,H)>0)for(let E=Q;E<W;E+=H)K=lW(E/H|0,J[E],J[E+1],K);else for(let E=W-H;E>=Q;E-=H)K=lW(E/H|0,J[E],J[E+1],K);if(K&&H7(K,K.next))h7(K),K=K.next;return K}function w8(J,Q){if(!J)return J;if(!Q)Q=J;let W=J,H;do if(H=!1,!W.steiner&&(H7(W,W.next)||B1(W.prev,W,W.next)===0)){if(h7(W),W=Q=W.prev,W===W.next)break;H=!0}else W=W.next;while(H||W!==Q);return Q}function j7(J,Q,W,H,$,K,E){if(!J)return;if(!E&&K)bE(J,H,$,K);let Z=J;while(J.prev!==J.next){let{prev:Y,next:U}=J;if(K?AE(J,H,$,K):TE(J)){Q.push(Y.i,J.i,U.i),h7(J),J=U.next,Z=U.next;continue}if(J=U,J===Z){if(!E)j7(w8(J),Q,W,H,$,K,1);else if(E===1)J=_E(w8(J),Q),j7(J,Q,W,H,$,K,2);else if(E===2)SE(J,Q,W,H,$,K);break}}}function TE(J){let Q=J.prev,W=J,H=J.next;if(B1(Q,W,H)>=0)return!1;let $=Q.x,K=W.x,E=H.x,Z=Q.y,Y=W.y,U=H.y,X=Math.min($,K,E),N=Math.min(Z,Y,U),G=Math.max($,K,E),F=Math.max(Z,Y,U),O=H.next;while(O!==Q){if(O.x>=X&&O.x<=G&&O.y>=N&&O.y<=F&&C7($,Z,K,Y,E,U,O.x,O.y)&&B1(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function AE(J,Q,W,H){let $=J.prev,K=J,E=J.next;if(B1($,K,E)>=0)return!1;let Z=$.x,Y=K.x,U=E.x,X=$.y,N=K.y,G=E.y,F=Math.min(Z,Y,U),O=Math.min(X,N,G),L=Math.max(Z,Y,U),D=Math.max(X,N,G),q=HJ(F,O,Q,W,H),z=HJ(L,D,Q,W,H),P=J.prevZ,B=J.nextZ;while(P&&P.z>=q&&B&&B.z<=z){if(P.x>=F&&P.x<=L&&P.y>=O&&P.y<=D&&P!==$&&P!==E&&C7(Z,X,Y,N,U,G,P.x,P.y)&&B1(P.prev,P,P.next)>=0)return!1;if(P=P.prevZ,B.x>=F&&B.x<=L&&B.y>=O&&B.y<=D&&B!==$&&B!==E&&C7(Z,X,Y,N,U,G,B.x,B.y)&&B1(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(P&&P.z>=q){if(P.x>=F&&P.x<=L&&P.y>=O&&P.y<=D&&P!==$&&P!==E&&C7(Z,X,Y,N,U,G,P.x,P.y)&&B1(P.prev,P,P.next)>=0)return!1;P=P.prevZ}while(B&&B.z<=z){if(B.x>=F&&B.x<=L&&B.y>=O&&B.y<=D&&B!==$&&B!==E&&C7(Z,X,Y,N,U,G,B.x,B.y)&&B1(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function _E(J,Q){let W=J;do{let H=W.prev,$=W.next.next;if(!H7(H,$)&&Q$(H,W,W.next,$)&&f7(H,$)&&f7($,H))Q.push(H.i,W.i,$.i),h7(W),h7(W.next),W=J=$;W=W.next}while(W!==J);return w8(W)}function SE(J,Q,W,H,$,K){let E=J;do{let Z=E.next.next;while(Z!==E.prev){if(E.i!==Z.i&&pE(E,Z)){let Y=W$(E,Z);E=w8(E,E.next),Y=w8(Y,Y.next),j7(E,Q,W,H,$,K,0),j7(Y,Q,W,H,$,K,0);return}Z=Z.next}E=E.next}while(E!==J)}function jE(J,Q,W,H){let $=[];for(let K=0,E=Q.length;K<E;K++){let Z=Q[K]*H,Y=K<E-1?Q[K+1]*H:J.length,U=eH(J,Z,Y,H,!1);if(U===U.next)U.steiner=!0;$.push(gE(U))}$.sort(fE);for(let K=0;K<$.length;K++)W=hE($[K],W);return W}function fE(J,Q){let W=J.x-Q.x;if(W===0){if(W=J.y-Q.y,W===0){let H=(J.next.y-J.y)/(J.next.x-J.x),$=(Q.next.y-Q.y)/(Q.next.x-Q.x);W=H-$}}return W}function hE(J,Q){let W=vE(J,Q);if(!W)return Q;let H=W$(W,J);return w8(H,H.next),w8(W,W.next)}function vE(J,Q){let W=Q,H=J.x,$=J.y,K=-1/0,E;if(H7(J,W))return W;do{if(H7(J,W.next))return W.next;else if($<=W.y&&$>=W.next.y&&W.next.y!==W.y){let N=W.x+($-W.y)*(W.next.x-W.x)/(W.next.y-W.y);if(N<=H&&N>K){if(K=N,E=W.x<W.next.x?W:W.next,N===H)return E}}W=W.next}while(W!==Q);if(!E)return null;let Z=E,Y=E.x,U=E.y,X=1/0;W=E;do{if(H>=W.x&&W.x>=Y&&H!==W.x&&J$($<U?H:K,$,Y,U,$<U?K:H,$,W.x,W.y)){let N=Math.abs($-W.y)/(H-W.x);if(f7(W,J)&&(N<X||N===X&&(W.x>E.x||W.x===E.x&&yE(E,W))))E=W,X=N}W=W.next}while(W!==Z);return E}function yE(J,Q){return B1(J.prev,J,Q.prev)<0&&B1(Q.next,J,J.next)<0}function bE(J,Q,W,H){let $=J;do{if($.z===0)$.z=HJ($.x,$.y,Q,W,H);$.prevZ=$.prev,$.nextZ=$.next,$=$.next}while($!==J);$.prevZ.nextZ=null,$.prevZ=null,xE($)}function xE(J){let Q,W=1;do{let H=J,$;J=null;let K=null;Q=0;while(H){Q++;let E=H,Z=0;for(let U=0;U<W;U++)if(Z++,E=E.nextZ,!E)break;let Y=W;while(Z>0||Y>0&&E){if(Z!==0&&(Y===0||!E||H.z<=E.z))$=H,H=H.nextZ,Z--;else $=E,E=E.nextZ,Y--;if(K)K.nextZ=$;else J=$;$.prevZ=K,K=$}H=E}K.nextZ=null,W*=2}while(Q>1);return J}function HJ(J,Q,W,H,$){return J=(J-W)*$|0,Q=(Q-H)*$|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function gE(J){let Q=J,W=J;do{if(Q.x<W.x||Q.x===W.x&&Q.y<W.y)W=Q;Q=Q.next}while(Q!==J);return W}function J$(J,Q,W,H,$,K,E,Z){return($-E)*(Q-Z)>=(J-E)*(K-Z)&&(J-E)*(H-Z)>=(W-E)*(Q-Z)&&(W-E)*(K-Z)>=($-E)*(H-Z)}function C7(J,Q,W,H,$,K,E,Z){return!(J===E&&Q===Z)&&J$(J,Q,W,H,$,K,E,Z)}function pE(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!lE(J,Q)&&(f7(J,Q)&&f7(Q,J)&&mE(J,Q)&&(B1(J.prev,J,Q.prev)||B1(J,Q.prev,Q))||H7(J,Q)&&B1(J.prev,J,J.next)>0&&B1(Q.prev,Q,Q.next)>0)}function B1(J,Q,W){return(Q.y-J.y)*(W.x-Q.x)-(Q.x-J.x)*(W.y-Q.y)}function H7(J,Q){return J.x===Q.x&&J.y===Q.y}function Q$(J,Q,W,H){let $=f5(B1(J,Q,W)),K=f5(B1(J,Q,H)),E=f5(B1(W,H,J)),Z=f5(B1(W,H,Q));if($!==K&&E!==Z)return!0;if($===0&&j5(J,W,Q))return!0;if(K===0&&j5(J,H,Q))return!0;if(E===0&&j5(W,J,H))return!0;if(Z===0&&j5(W,Q,H))return!0;return!1}function j5(J,Q,W){return Q.x<=Math.max(J.x,W.x)&&Q.x>=Math.min(J.x,W.x)&&Q.y<=Math.max(J.y,W.y)&&Q.y>=Math.min(J.y,W.y)}function f5(J){return J>0?1:J<0?-1:0}function lE(J,Q){let W=J;do{if(W.i!==J.i&&W.next.i!==J.i&&W.i!==Q.i&&W.next.i!==Q.i&&Q$(W,W.next,J,Q))return!0;W=W.next}while(W!==J);return!1}function f7(J,Q){return B1(J.prev,J,J.next)<0?B1(J,Q,J.next)>=0&&B1(J,J.prev,Q)>=0:B1(J,Q,J.prev)<0||B1(J,J.next,Q)<0}function mE(J,Q){let W=J,H=!1,$=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if(W.y>K!==W.next.y>K&&W.next.y!==W.y&&$<(W.next.x-W.x)*(K-W.y)/(W.next.y-W.y)+W.x)H=!H;W=W.next}while(W!==J);return H}function W$(J,Q){let W=$J(J.i,J.x,J.y),H=$J(Q.i,Q.x,Q.y),$=J.next,K=Q.prev;return J.next=Q,Q.prev=J,W.next=$,$.prev=W,H.next=W,W.prev=H,K.next=H,H.prev=K,H}function lW(J,Q,W,H){let $=$J(J,Q,W);if(!H)$.prev=$,$.next=$;else $.next=H.next,$.prev=H,H.next.prev=$,H.next=$;return $}function h7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function $J(J,Q,W){return{i:J,x:Q,y:W,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dE(J,Q,W,H){let $=0;for(let K=Q,E=W-H;K<W;K+=H)$+=(J[E]-J[K])*(J[K+1]+J[E+1]),E=K;return $}class H${static triangulate(J,Q,W=2){return CE(J,Q,W)}}class L8{static area(J){let Q=J.length,W=0;for(let H=Q-1,$=0;$<Q;H=$++)W+=J[H].x*J[$].y-J[$].x*J[H].y;return W*0.5}static isClockWise(J){return L8.area(J)<0}static triangulateShape(J,Q){let W=[],H=[],$=[];mW(J),dW(W,J);let K=J.length;Q.forEach(mW);for(let Z=0;Z<Q.length;Z++)H.push(K),K+=Q[Z].length,dW(W,Q[Z]);let E=H$.triangulate(W,H);for(let Z=0;Z<E.length;Z+=3)$.push(E.slice(Z,Z+3));return $}}function mW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function dW(J,Q){for(let W=0;W<Q.length;W++)J.push(Q[W].x),J.push(Q[W].y)}class i7 extends y1{constructor(J=new X7([new Y0(0.5,0.5),new Y0(-0.5,0.5),new Y0(-0.5,-0.5),new Y0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let W=this,H=[],$=[];for(let E=0,Z=J.length;E<Z;E++){let Y=J[E];K(Y)}this.setAttribute("position",new q1(H,3)),this.setAttribute("uv",new q1($,2)),this.computeVertexNormals();function K(E){let Z=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,X=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,O=Q.bevelOffset!==void 0?Q.bevelOffset:0,L=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,q=Q.UVGenerator!==void 0?Q.UVGenerator:uE,z,P=!1,B,w,I,R;if(D){z=D.getSpacedPoints(U),P=!0,N=!1;let e=D.isCatmullRomCurve3?D.closed:!1;B=D.computeFrenetFrames(U,e),w=new y,I=new y,R=new y}if(!N)L=0,G=0,F=0,O=0;let V=E.extractPoints(Y),A=V.shape,v=V.holes;if(!L8.isClockWise(A))A=A.reverse();for(let e=0,$0=v.length;e<$0;e++){let E0=v[e];if(L8.isClockWise(E0))v[e]=E0.reverse()}function g(e){let B0=e[0];for(let I0=1;I0<=e.length;I0++){let h0=I0%e.length,_0=e[h0],J1=_0.x-B0.x,r0=_0.y-B0.y,G1=J1*J1+r0*r0,f=Math.max(Math.abs(_0.x),Math.abs(_0.y),Math.abs(B0.x),Math.abs(B0.y)),T1=0.000000000000000000010000000000000001*f*f;if(G1<=T1){e.splice(h0,1),I0--;continue}B0=_0}}g(A),v.forEach(g);let S=v.length,h=A;for(let e=0;e<S;e++){let $0=v[e];A=A.concat($0)}function m(e,$0,E0){if(!$0)x0("ExtrudeGeometry: vec does not exist");return e.clone().addScaledVector($0,E0)}let n=A.length;function b(e,$0,E0){let B0,I0,h0,_0=e.x-$0.x,J1=e.y-$0.y,r0=E0.x-e.x,G1=E0.y-e.y,f=_0*_0+J1*J1,T1=_0*G1-J1*r0;if(Math.abs(T1)>Number.EPSILON){let n0=Math.sqrt(f),I1=Math.sqrt(r0*r0+G1*G1),X0=$0.x-J1/n0,F1=$0.y+_0/n0,g0=E0.x-G1/I1,d0=E0.y+r0/I1,A1=((g0-X0)*G1-(d0-F1)*r0)/(_0*G1-J1*r0);B0=X0+_0*A1-e.x,I0=F1+J1*A1-e.y;let C=B0*B0+I0*I0;if(C<=2)return new Y0(B0,I0);else h0=Math.sqrt(C/2)}else{let n0=!1;if(_0>Number.EPSILON){if(r0>Number.EPSILON)n0=!0}else if(_0<-Number.EPSILON){if(r0<-Number.EPSILON)n0=!0}else if(Math.sign(J1)===Math.sign(G1))n0=!0;if(n0)B0=-J1,I0=_0,h0=Math.sqrt(f);else B0=_0,I0=J1,h0=Math.sqrt(f/2)}return new Y0(B0/h0,I0/h0)}let a=[];for(let e=0,$0=h.length,E0=$0-1,B0=e+1;e<$0;e++,E0++,B0++){if(E0===$0)E0=0;if(B0===$0)B0=0;a[e]=b(h[e],h[E0],h[B0])}let u=[],i,L0=a.concat();for(let e=0,$0=S;e<$0;e++){let E0=v[e];i=[];for(let B0=0,I0=E0.length,h0=I0-1,_0=B0+1;B0<I0;B0++,h0++,_0++){if(h0===I0)h0=0;if(_0===I0)_0=0;i[B0]=b(E0[B0],E0[h0],E0[_0])}u.push(i),L0=L0.concat(i)}let F0;if(L===0)F0=L8.triangulateShape(h,v);else{let e=[],$0=[];for(let E0=0;E0<L;E0++){let B0=E0/L,I0=G*Math.cos(B0*Math.PI/2),h0=F*Math.sin(B0*Math.PI/2)+O;for(let _0=0,J1=h.length;_0<J1;_0++){let r0=m(h[_0],a[_0],h0);if(V0(r0.x,r0.y,-I0),B0===0)e.push(r0)}for(let _0=0,J1=S;_0<J1;_0++){let r0=v[_0];i=u[_0];let G1=[];for(let f=0,T1=r0.length;f<T1;f++){let n0=m(r0[f],i[f],h0);if(V0(n0.x,n0.y,-I0),B0===0)G1.push(n0)}if(B0===0)$0.push(G1)}}F0=L8.triangulateShape(e,$0)}let r=F0.length,W0=F+O;for(let e=0;e<n;e++){let $0=N?m(A[e],L0[e],W0):A[e];if(!P)V0($0.x,$0.y,0);else I.copy(B.normals[0]).multiplyScalar($0.x),w.copy(B.binormals[0]).multiplyScalar($0.y),R.copy(z[0]).add(I).add(w),V0(R.x,R.y,R.z)}for(let e=1;e<=U;e++)for(let $0=0;$0<n;$0++){let E0=N?m(A[$0],L0[$0],W0):A[$0];if(!P)V0(E0.x,E0.y,X/U*e);else I.copy(B.normals[e]).multiplyScalar(E0.x),w.copy(B.binormals[e]).multiplyScalar(E0.y),R.copy(z[e]).add(I).add(w),V0(R.x,R.y,R.z)}for(let e=L-1;e>=0;e--){let $0=e/L,E0=G*Math.cos($0*Math.PI/2),B0=F*Math.sin($0*Math.PI/2)+O;for(let I0=0,h0=h.length;I0<h0;I0++){let _0=m(h[I0],a[I0],B0);V0(_0.x,_0.y,X+E0)}for(let I0=0,h0=v.length;I0<h0;I0++){let _0=v[I0];i=u[I0];for(let J1=0,r0=_0.length;J1<r0;J1++){let G1=m(_0[J1],i[J1],B0);if(!P)V0(G1.x,G1.y,X+E0);else V0(G1.x,G1.y+z[U-1].y,z[U-1].x+E0)}}}w0(),f0();function w0(){let e=H.length/3;if(N){let $0=0,E0=n*$0;for(let B0=0;B0<r;B0++){let I0=F0[B0];K1(I0[2]+E0,I0[1]+E0,I0[0]+E0)}$0=U+L*2,E0=n*$0;for(let B0=0;B0<r;B0++){let I0=F0[B0];K1(I0[0]+E0,I0[1]+E0,I0[2]+E0)}}else{for(let $0=0;$0<r;$0++){let E0=F0[$0];K1(E0[2],E0[1],E0[0])}for(let $0=0;$0<r;$0++){let E0=F0[$0];K1(E0[0]+n*U,E0[1]+n*U,E0[2]+n*U)}}W.addGroup(e,H.length/3-e,0)}function f0(){let e=H.length/3,$0=0;j0(h,$0),$0+=h.length;for(let E0=0,B0=v.length;E0<B0;E0++){let I0=v[E0];j0(I0,$0),$0+=I0.length}W.addGroup(e,H.length/3-e,1)}function j0(e,$0){let E0=e.length;while(--E0>=0){let B0=E0,I0=E0-1;if(I0<0)I0=e.length-1;for(let h0=0,_0=U+L*2;h0<_0;h0++){let J1=n*h0,r0=n*(h0+1),G1=$0+B0+J1,f=$0+I0+J1,T1=$0+I0+r0,n0=$0+B0+r0;i0(G1,f,T1,n0)}}}function V0(e,$0,E0){Z.push(e),Z.push($0),Z.push(E0)}function K1(e,$0,E0){b0(e),b0($0),b0(E0);let B0=H.length/3,I0=q.generateTopUV(W,H,B0-3,B0-2,B0-1);$1(I0[0]),$1(I0[1]),$1(I0[2])}function i0(e,$0,E0,B0){b0(e),b0($0),b0(B0),b0($0),b0(E0),b0(B0);let I0=H.length/3,h0=q.generateSideWallUV(W,H,I0-6,I0-3,I0-2,I0-1);$1(h0[0]),$1(h0[1]),$1(h0[3]),$1(h0[1]),$1(h0[2]),$1(h0[3])}function b0(e){H.push(Z[e*3+0]),H.push(Z[e*3+1]),H.push(Z[e*3+2])}function $1(e){$.push(e.x),$.push(e.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,W=this.parameters.options;return cE(Q,W,J)}static fromJSON(J,Q){let W=[];for(let $=0,K=J.shapes.length;$<K;$++){let E=Q[J.shapes[$]];W.push(E)}let H=J.options.extrudePath;if(H!==void 0)J.options.extrudePath=new g5[H.type]().fromJSON(H);return new i7(W,J.options)}}var uE={generateTopUV:function(J,Q,W,H,$){let K=Q[W*3],E=Q[W*3+1],Z=Q[H*3],Y=Q[H*3+1],U=Q[$*3],X=Q[$*3+1];return[new Y0(K,E),new Y0(Z,Y),new Y0(U,X)]},generateSideWallUV:function(J,Q,W,H,$,K){let E=Q[W*3],Z=Q[W*3+1],Y=Q[W*3+2],U=Q[H*3],X=Q[H*3+1],N=Q[H*3+2],G=Q[$*3],F=Q[$*3+1],O=Q[$*3+2],L=Q[K*3],D=Q[K*3+1],q=Q[K*3+2];if(Math.abs(Z-X)<Math.abs(E-U))return[new Y0(E,1-Y),new Y0(U,1-N),new Y0(G,1-O),new Y0(L,1-q)];else return[new Y0(Z,1-Y),new Y0(X,1-N),new Y0(F,1-O),new Y0(D,1-q)]}};function cE(J,Q,W){if(W.shapes=[],Array.isArray(J))for(let H=0,$=J.length;H<$;H++){let K=J[H];W.shapes.push(K.uuid)}else W.shapes.push(J.uuid);if(W.options=Object.assign({},Q),Q.extrudePath!==void 0)W.options.extrudePath=Q.extrudePath.toJSON();return W}class _6 extends y1{constructor(J=1,Q=1,W=1,H=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:W,heightSegments:H};let $=J/2,K=Q/2,E=Math.floor(W),Z=Math.floor(H),Y=E+1,U=Z+1,X=J/E,N=Q/Z,G=[],F=[],O=[],L=[];for(let D=0;D<U;D++){let q=D*N-K;for(let z=0;z<Y;z++){let P=z*X-$;F.push(P,-q,0),O.push(0,0,1),L.push(z/E),L.push(1-D/Z)}}for(let D=0;D<Z;D++)for(let q=0;q<E;q++){let z=q+Y*D,P=q+Y*(D+1),B=q+1+Y*(D+1),w=q+1+Y*D;G.push(z,P,w),G.push(P,B,w)}this.setIndex(G),this.setAttribute("position",new q1(F,3)),this.setAttribute("normal",new q1(O,3)),this.setAttribute("uv",new q1(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _6(J.width,J.height,J.widthSegments,J.heightSegments)}}class G7 extends y1{constructor(J=0.5,Q=1,W=32,H=1,$=0,K=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:W,phiSegments:H,thetaStart:$,thetaLength:K},W=Math.max(3,W),H=Math.max(1,H);let E=[],Z=[],Y=[],U=[],X=J,N=(Q-J)/H,G=new y,F=new Y0;for(let O=0;O<=H;O++){for(let L=0;L<=W;L++){let D=$+L/W*K;G.x=X*Math.cos(D),G.y=X*Math.sin(D),Z.push(G.x,G.y,G.z),Y.push(0,0,1),F.x=(G.x/Q+1)/2,F.y=(G.y/Q+1)/2,U.push(F.x,F.y)}X+=N}for(let O=0;O<H;O++){let L=O*(W+1);for(let D=0;D<W;D++){let q=D+L,z=q,P=q+W+1,B=q+W+2,w=q+1;E.push(z,P,w),E.push(P,B,w)}}this.setIndex(E),this.setAttribute("position",new q1(Z,3)),this.setAttribute("normal",new q1(Y,3)),this.setAttribute("uv",new q1(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class N7 extends y1{constructor(J=new Z9(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),Q=64,W=1,H=8,$=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:W,radialSegments:H,closed:$};let K=J.computeFrenetFrames(Q,$);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let E=new y,Z=new y,Y=new Y0,U=new y,X=[],N=[],G=[],F=[];O(),this.setIndex(F),this.setAttribute("position",new q1(X,3)),this.setAttribute("normal",new q1(N,3)),this.setAttribute("uv",new q1(G,2));function O(){for(let z=0;z<Q;z++)L(z);L($===!1?Q:0),q(),D()}function L(z){U=J.getPointAt(z/Q,U);let P=K.normals[z],B=K.binormals[z];for(let w=0;w<=H;w++){let I=w/H*Math.PI*2,R=Math.sin(I),V=-Math.cos(I);Z.x=V*P.x+R*B.x,Z.y=V*P.y+R*B.y,Z.z=V*P.z+R*B.z,Z.normalize(),N.push(Z.x,Z.y,Z.z),E.x=U.x+W*Z.x,E.y=U.y+W*Z.y,E.z=U.z+W*Z.z,X.push(E.x,E.y,E.z)}}function D(){for(let z=1;z<=Q;z++)for(let P=1;P<=H;P++){let B=(H+1)*(z-1)+(P-1),w=(H+1)*z+(P-1),I=(H+1)*z+P,R=(H+1)*(z-1)+P;F.push(B,w,R),F.push(w,I,R)}}function q(){for(let z=0;z<=Q;z++)for(let P=0;P<=H;P++)Y.x=z/Q,Y.y=P/H,G.push(Y.x,Y.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new N7(new g5[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function h8(J){let Q={};for(let W in J){Q[W]={};for(let H in J[W]){let $=J[W][H];if(uW($))if($.isRenderTargetTexture)l0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[W][H]=null;else Q[W][H]=$.clone();else if(Array.isArray($))if(uW($[0])){let K=[];for(let E=0,Z=$.length;E<Z;E++)K[E]=$[E].clone();Q[W][H]=K}else Q[W][H]=$.slice();else Q[W][H]=$}}return Q}function m1(J){let Q={};for(let W=0;W<J.length;W++){let H=h8(J[W]);for(let $ in H)Q[$]=H[$]}return Q}function uW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function nE(J){let Q=[];for(let W=0;W<J.length;W++)Q.push(J[W].clone());return Q}function MQ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return H1.workingColorSpace}var $$={clone:h8,merge:m1},sE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class s6 extends j8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sE,this.fragmentShader=iE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=h8(J.uniforms),this.uniformsGroups=nE(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let H in this.uniforms){let K=this.uniforms[H].value;if(K&&K.isTexture)Q.uniforms[H]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[H]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[H]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[H]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[H]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[H]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[H]={type:"m4",value:K.toArray()};else Q.uniforms[H]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let W={};for(let H in this.extensions)if(this.extensions[H]===!0)W[H]=!0;if(Object.keys(W).length>0)Q.extensions=W;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let W in J.uniforms){let H=J.uniforms[W];switch(this.uniforms[W]={},H.type){case"t":this.uniforms[W].value=Q[H.value]||null;break;case"c":this.uniforms[W].value=new o0().setHex(H.value);break;case"v2":this.uniforms[W].value=new Y0().fromArray(H.value);break;case"v3":this.uniforms[W].value=new y().fromArray(H.value);break;case"v4":this.uniforms[W].value=new L1().fromArray(H.value);break;case"m3":this.uniforms[W].value=new u0().fromArray(H.value);break;case"m4":this.uniforms[W].value=new X1().fromArray(H.value);break;default:this.uniforms[W].value=H.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)this.extensions[W]=J.extensions[W];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class kQ extends s6{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class LQ extends j8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new o0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new o0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new m6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class R7 extends LQ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new o0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new o0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new o0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return e0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return K6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){K6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class VQ extends j8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class BQ extends j8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function t8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function h5(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class v8{constructor(J,Q,W,H){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=H!==void 0?H:new Q.constructor(W),this.sampleValues=Q,this.valueSize=W,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,W=this._cachedIndex,H=Q[W],$=Q[W-1];W:{J:{let K;Q:{H:if(!(J<H)){for(let E=W+2;;){if(H===void 0){if(J<$)break H;return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}if(W===E)break;if($=H,H=Q[++W],J<H)break J}K=Q.length;break Q}if(!(J>=$)){let E=Q[1];if(J<E)W=2,$=E;for(let Z=W-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===Z)break;if(H=$,$=Q[--W-1],J>=$)break J}K=W,W=0;break Q}break W}while(W<K){let E=W+K>>>1;if(J<Q[E])K=E;else W=E+1}if(H=Q[W],$=Q[W-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(H===void 0)return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}this._cachedIndex=W,this.intervalChanged_(W,$,H)}return this.interpolate_(W,$,J,H)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,$=J*H;for(let K=0;K!==H;++K)Q[K]=W[$+K];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class wQ extends v8{constructor(J,Q,W,H){super(J,Q,W,H);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,W){let H=this.parameterPositions,$=J-2,K=J+1,E=H[$],Z=H[K];if(E===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,E=2*Q-W;break;case 2402:$=H.length-2,E=Q+H[$]-H[$+1];break;default:$=J,E=W}if(Z===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Z=2*W-Q;break;case 2402:K=1,Z=W+H[1]-H[0];break;default:K=J-1,Z=Q}let Y=(W-Q)*0.5,U=this.valueSize;this._weightPrev=Y/(Q-E),this._weightNext=Y/(Z-W),this._offsetPrev=$*U,this._offsetNext=K*U}interpolate_(J,Q,W,H){let $=this.resultBuffer,K=this.sampleValues,E=this.valueSize,Z=J*E,Y=Z-E,U=this._offsetPrev,X=this._offsetNext,N=this._weightPrev,G=this._weightNext,F=(W-Q)/(H-Q),O=F*F,L=O*F,D=-N*L+2*N*O-N*F,q=(1+N)*L+(-1.5-2*N)*O+(-0.5+N)*F+1,z=(-1-G)*L+(1.5+G)*O+0.5*F,P=G*L-G*O;for(let B=0;B!==E;++B)$[B]=D*K[U+B]+q*K[Y+B]+z*K[Z+B]+P*K[X+B];return $}}class IQ extends v8{constructor(J,Q,W,H){super(J,Q,W,H)}interpolate_(J,Q,W,H){let $=this.resultBuffer,K=this.sampleValues,E=this.valueSize,Z=J*E,Y=Z-E,U=(W-Q)/(H-Q),X=1-U;for(let N=0;N!==E;++N)$[N]=K[Y+N]*X+K[Z+N]*U;return $}}class zQ extends v8{constructor(J,Q,W,H){super(J,Q,W,H)}interpolate_(J){return this.copySampleValue_(J-1)}}class PQ extends v8{interpolate_(J,Q,W,H){let $=this.resultBuffer,K=this.sampleValues,E=this.valueSize,Z=J*E,Y=Z-E,U=this.inTangents,X=this.outTangents;if(!U||!X){let F=(W-Q)/(H-Q),O=1-F;for(let L=0;L!==E;++L)$[L]=K[Y+L]*O+K[Z+L]*F;return $}let N=E*2,G=J-1;for(let F=0;F!==E;++F){let O=K[Y+F],L=K[Z+F],D=G*N+F*2,q=X[D],z=X[D+1],P=J*N+F*2,B=U[P],w=U[P+1],I=aE(W,Q,q,B,H);$[F]=K$(I,O,z,w,L)}return $}}function K$(J,Q,W,H,$){let K=1-J;return K*K*K*Q+3*K*K*J*W+3*K*J*J*H+J*J*J*$}function oE(J,Q,W,H,$){let K=1-J;return 3*K*K*(W-Q)+6*K*J*(H-W)+3*J*J*($-H)}function aE(J,Q,W,H,$){let K=(J-Q)/($-Q);for(let E=0;E<8;E++){let Z=K$(K,Q,W,H,$)-J;if(Math.abs(Z)<0.0000000001)break;let Y=oE(K,Q,W,H,$);if(Math.abs(Y)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Z/Y))}return K}class X6{constructor(J,Q,W,H){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=t8(Q,this.TimeBufferType),this.values=t8(W,this.ValueBufferType),this.setInterpolation(H||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,W;if(Q.toJSON!==this.toJSON)W=Q.toJSON(J);else{W={name:J.name,times:t8(J.times,Array),values:t8(J.values,Array)};let H=J.getInterpolation();if(H!==J.DefaultInterpolation)W.interpolation=H;if(h5(J.settings))W.settings={inTangents:t8(J.settings.inTangents,Array),outTangents:t8(J.settings.outTangents,Array)}}return W.type=J.ValueTypeName,W}InterpolantFactoryMethodDiscrete(J){return new zQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new IQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new wQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new PQ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let W="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(W);return l0("KeyframeTrack:",W),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let W=0,H=Q.length;W!==H;++W)Q[W]+=J;if(h5(this.settings))cW(this.settings.inTangents,J),cW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let W=0,H=Q.length;W!==H;++W)Q[W]*=J;if(h5(this.settings))nW(this.settings.inTangents,J),nW(this.settings.outTangents,J)}return this}trim(J,Q){let W=this.times,H=W.length,$=0,K=H-1;while($!==H&&W[$]<J)++$;while(K!==-1&&W[K]>Q)--K;if(++K,$!==0||K!==H){if($>=K)K=Math.max(K,1),$=K-1;let E=this.getValueSize();this.times=W.slice($,K),this.values=this.values.slice($*E,K*E)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)x0("KeyframeTrack: Invalid value size in track.",this),J=!1;let W=this.times,H=this.values,$=W.length;if($===0)x0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let E=0;E!==$;E++){let Z=W[E];if(typeof Z==="number"&&isNaN(Z)){x0("KeyframeTrack: Time is not a valid number.",this,E,Z),J=!1;break}if(K!==null&&K>Z){x0("KeyframeTrack: Out of order keys.",this,E,Z,K),J=!1;break}K=Z}if(H!==void 0){if(aK(H))for(let E=0,Z=H.length;E!==Z;++E){let Y=H[E];if(isNaN(Y)){x0("KeyframeTrack: Value is not a valid number.",this,E,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),W=this.getValueSize(),H=this.getInterpolation()===2302,$=J.length-1,K=1;for(let E=1;E<$;++E){let Z=!1,Y=J[E],U=J[E+1];if(Y!==U&&(E!==1||Y!==J[0]))if(!H){let X=E*W,N=X-W,G=X+W;for(let F=0;F!==W;++F){let O=Q[X+F];if(O!==Q[N+F]||O!==Q[G+F]){Z=!0;break}}}else Z=!0;if(Z){if(E!==K){J[K]=J[E];let X=E*W,N=K*W;for(let G=0;G!==W;++G)Q[N+G]=Q[X+G]}++K}}if($>0){J[K]=J[$];for(let E=$*W,Z=K*W,Y=0;Y!==W;++Y)Q[Z+Y]=Q[E+Y];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*W);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),H=new this.constructor(this.name,J,Q);if(H.createInterpolant=this.createInterpolant,h5(this.settings))H.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return H}}function cW(J,Q){for(let W=0,H=J.length;W!==H;W+=2)J[W]+=Q}function nW(J,Q){for(let W=0,H=J.length;W!==H;W+=2)J[W]*=Q}X6.prototype.ValueTypeName="";X6.prototype.TimeBufferType=Float32Array;X6.prototype.ValueBufferType=Float32Array;X6.prototype.DefaultInterpolation=2301;class y8 extends X6{constructor(J,Q,W){super(J,Q,W)}}y8.prototype.ValueTypeName="bool";y8.prototype.ValueBufferType=Array;y8.prototype.DefaultInterpolation=2300;y8.prototype.InterpolantFactoryMethodLinear=void 0;y8.prototype.InterpolantFactoryMethodSmooth=void 0;class CQ extends X6{constructor(J,Q,W,H){super(J,Q,W,H)}}CQ.prototype.ValueTypeName="color";class TQ extends X6{constructor(J,Q,W,H){super(J,Q,W,H)}}TQ.prototype.ValueTypeName="number";class AQ extends v8{constructor(J,Q,W,H){super(J,Q,W,H)}interpolate_(J,Q,W,H){let $=this.resultBuffer,K=this.sampleValues,E=this.valueSize,Z=(W-Q)/(H-Q),Y=J*E;for(let U=Y+E;Y!==U;Y+=4)n6.slerpFlat($,0,K,Y-E,K,Y,Z);return $}}class U9 extends X6{constructor(J,Q,W,H){super(J,Q,W,H)}InterpolantFactoryMethodLinear(J){return new AQ(this.times,this.values,this.getValueSize(),J)}}U9.prototype.ValueTypeName="quaternion";U9.prototype.InterpolantFactoryMethodSmooth=void 0;class b8 extends X6{constructor(J,Q,W){super(J,Q,W)}}b8.prototype.ValueTypeName="string";b8.prototype.ValueBufferType=Array;b8.prototype.DefaultInterpolation=2300;b8.prototype.InterpolantFactoryMethodLinear=void 0;b8.prototype.InterpolantFactoryMethodSmooth=void 0;class _Q extends X6{constructor(J,Q,W,H){super(J,Q,W,H)}}_Q.prototype.ValueTypeName="vector";class SQ{constructor(J,Q,W){let H=this,$=!1,K=0,E=0,Z=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=W,this._abortController=null,this.itemStart=function(U){if(E++,$===!1){if(H.onStart!==void 0)H.onStart(U,K,E)}$=!0},this.itemEnd=function(U){if(K++,H.onProgress!==void 0)H.onProgress(U,K,E);if(K===E){if($=!1,H.onLoad!==void 0)H.onLoad()}},this.itemError=function(U){if(H.onError!==void 0)H.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Z)return Z(U);return U},this.setURLModifier=function(U){return Z=U,this},this.addHandler=function(U,X){return Y.push(U,X),this},this.removeHandler=function(U){let X=Y.indexOf(U);if(X!==-1)Y.splice(X,2);return this},this.getHandler=function(U){for(let X=0,N=Y.length;X<N;X+=2){let G=Y[X],F=Y[X+1];if(G.global)G.lastIndex=0;if(G.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var E$=new SQ;class jQ{constructor(J){if(this.manager=J!==void 0?J:E$,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let W=this;return new Promise(function(H,$){W.load(J,H,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}jQ.DEFAULT_MATERIAL_NAME="__DEFAULT";class fQ extends Q6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new o0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}var WJ=new X1,sW=new y,iW=new y;class hQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new X1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new V8,this._frameExtents=new Y0(1,1),this._viewportCount=1,this._viewports=[new L1(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;sW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(sW),iW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(iW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,W,H){WJ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(WJ,J.coordinateSystem,J.reversedDepth);let $=this._frameExtents,K=H?H.z/$.x:1,E=H?H.w/$.y:1,Z=H?H.x/$.x:0,Y=H?H.y/$.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Z,0,0.5*E,0,0.5*E+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Z,0,0.5*E,0,0.5*E+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(WJ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var v5=new y,y5=new n6,P6=new y;class X9 extends Q6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X1,this.projectionMatrix=new X1,this.projectionMatrixInverse=new X1,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(v5,y5,P6),P6.x===1&&P6.y===1&&P6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(v5,y5,P6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,W=!1){let H=super.updateWorldMatrix(J,Q,W);if(this.matrixWorld.decompose(v5,y5,P6),P6.x===1&&P6.y===1&&P6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(v5,y5,P6.set(1,1,1)).invert();return H}clone(){return new this.constructor().copy(this)}}var H8=new y,oW=new Y0,aW=new Y0;class n1 extends X9{constructor(J=50,Q=1,W=0.1,H=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=W,this.far=H,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=x5*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(_9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return x5*2*Math.atan(Math.tan(_9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,W){H8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(H8.x,H8.y).multiplyScalar(-J/H8.z),H8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),W.set(H8.x,H8.y).multiplyScalar(-J/H8.z)}getViewSize(J,Q){return this.getViewBounds(J,oW,aW),Q.subVectors(aW,oW)}setViewOffset(J,Q,W,H,$,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=H,this.view.width=$,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(_9*0.5*this.fov)/this.zoom,W=2*Q,H=this.aspect*W,$=-0.5*H,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Z,fullHeight:Y}=K;$+=K.offsetX*H/Z,Q-=K.offsetY*W/Y,H*=K.width/Z,W*=K.height/Y}let E=this.filmOffset;if(E!==0)$+=J*E/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+H,Q,Q-W,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class G9 extends X9{constructor(J=-1,Q=1,W=1,H=-1,$=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=W,this.bottom=H,this.near=$,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,W,H,$,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=H,this.view.width=$,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),W=(this.right+this.left)/2,H=(this.top+this.bottom)/2,$=W-J,K=W+J,E=H+Q,Z=H-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=Y*this.view.offsetX,K=$+Y*this.view.width,E-=U*this.view.offsetY,Z=E-U*this.view.height}this.projectionMatrix.makeOrthographic($,K,E,Z,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class Z$ extends hQ{constructor(){super(new G9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class N9 extends fQ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Q6.DEFAULT_UP),this.updateMatrix(),this.target=new Q6,this.shadow=new Z$}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var e8=-90,J7=1;class o7 extends Q6{constructor(J,Q,W){super();this.type="CubeCamera",this.renderTarget=W,this.coordinateSystem=null,this.activeMipmapLevel=0;let H=new n1(e8,J7,J,Q);H.layers=this.layers,this.add(H);let $=new n1(e8,J7,J,Q);$.layers=this.layers,this.add($);let K=new n1(e8,J7,J,Q);K.layers=this.layers,this.add(K);let E=new n1(e8,J7,J,Q);E.layers=this.layers,this.add(E);let Z=new n1(e8,J7,J,Q);Z.layers=this.layers,this.add(Z);let Y=new n1(e8,J7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[W,H,$,K,E,Z]=Q;for(let Y of Q)this.remove(Y);if(J===2000)W.up.set(0,1,0),W.lookAt(1,0,0),H.up.set(0,1,0),H.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),E.up.set(0,1,0),E.lookAt(0,0,1),Z.up.set(0,1,0),Z.lookAt(0,0,-1);else if(J===2001)W.up.set(0,-1,0),W.lookAt(-1,0,0),H.up.set(0,-1,0),H.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),E.up.set(0,-1,0),E.lookAt(0,0,1),Z.up.set(0,-1,0),Z.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:W,activeMipmapLevel:H}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,K,E,Z,Y,U]=this.children,X=J.getRenderTarget(),N=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let O=W.texture.mipmapsAutoUpdate;W.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget(W,0,H),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,$),J.setRenderTarget(W,1,H),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(W,2,H),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,E),J.setRenderTarget(W,3,H),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget(W,4,H),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),W.texture.mipmapsAutoUpdate=O,J.setRenderTarget(W,5,H),L&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(X,N,G),J.xr.enabled=F,W.texture.needsPMREMUpdate=!0}}class vQ extends n1{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var yQ="\\[\\]\\.:\\/",rE=new RegExp("["+yQ+"]","g"),bQ="[^"+yQ+"]",tE="[^"+yQ.replace("\\.","")+"]",eE=/((?:WC+[\/:])*)/.source.replace("WC",bQ),JZ=/(WCOD+)?/.source.replace("WCOD",tE),QZ=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bQ),WZ=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bQ),HZ=new RegExp("^"+eE+JZ+QZ+WZ+"$"),$Z=["material","materials","bones","map"],b5=["__proto__","constructor","prototype"];class Y${constructor(J,Q,W){let H=W||D1.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,H)}getValue(J,Q){this.bind();let W=this._targetGroup.nCachedObjects_,H=this._bindings[W];if(H!==void 0)H.getValue(J,Q)}setValue(J,Q){let W=this._bindings;for(let H=this._targetGroup.nCachedObjects_,$=W.length;H!==$;++H)W[H].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].unbind()}}class D1{constructor(J,Q,W){this.path=Q,this.parsedPath=W||D1.parseTrackName(Q),this.node=D1.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,W){if(!(J&&J.isAnimationObjectGroup))return new D1(J,Q,W);else return new D1.Composite(J,Q,W)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(rE,"")}static parseTrackName(J){let Q=HZ.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let W={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},H=W.nodeName&&W.nodeName.lastIndexOf(".");if(H!==void 0&&H!==-1){let $=W.nodeName.substring(H+1);if($Z.indexOf($)!==-1)W.nodeName=W.nodeName.substring(0,H),W.objectName=$}if(W.propertyName===null||W.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return W}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let W=J.skeleton.getBoneByName(Q);if(W!==void 0)return W}if(J.children){let W=function($){for(let K=0;K<$.length;K++){let E=$[K];if(E.name===Q||E.uuid===Q)return E;let Z=W(E.children);if(Z)return Z}return null},H=W(J.children);if(H)return H}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let W=this.resolvedProperty;for(let H=0,$=W.length;H!==$;++H)J[Q++]=W[H]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let W=this.resolvedProperty;for(let H=0,$=W.length;H!==$;++H)W[H]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let H=0,$=W.length;H!==$;++H)W[H]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let H=0,$=W.length;H!==$;++H)W[H]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,W=Q.objectName,H=Q.propertyName,$=Q.propertyIndex;if(!J)J=D1.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){l0("PropertyBinding: No target node found for track: "+this.path+".");return}if(b5.includes(W)||b5.includes(Q.objectIndex)||b5.includes(H)||b5.includes($)){x0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(W){let Y=Q.objectIndex;switch(W){case"materials":if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){x0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){x0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===Y){Y=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){x0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[W]===void 0){x0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[W]}if(Y!==void 0){if(J[Y]===void 0){x0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let K=J[H];if(K===void 0){let Y=Q.nodeName;x0("PropertyBinding: Trying to update property for track: "+Y+"."+H+" but it wasn't found.",J);return}let E=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)E=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)E=this.Versioning.MatrixWorldNeedsUpdate;let Z=this.BindingType.Direct;if($!==void 0){if(H==="morphTargetInfluences"){if(!J.geometry){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}if(K[$]===void 0){x0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Z=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=$}else if(K.fromArray!==void 0&&K.toArray!==void 0)Z=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Z=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=H;this.getValue=this.GetterByBindingType[Z],this.setValue=this.SetterByBindingTypeAndVersioning[Z][E]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}D1.Composite=Y$;D1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};D1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};D1.prototype.GetterByBindingType=[D1.prototype._getValue_direct,D1.prototype._getValue_array,D1.prototype._getValue_arrayElement,D1.prototype._getValue_toArray];D1.prototype.SetterByBindingTypeAndVersioning=[[D1.prototype._setValue_direct,D1.prototype._setValue_direct_setNeedsUpdate,D1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[D1.prototype._setValue_array,D1.prototype._setValue_array_setNeedsUpdate,D1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[D1.prototype._setValue_arrayElement,D1.prototype._setValue_arrayElement_setNeedsUpdate,D1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[D1.prototype._setValue_fromArray,D1.prototype._setValue_fromArray_setNeedsUpdate,D1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TN=new Float32Array(1);var rW=new X1;class R9{constructor(J,Q,W=0,H=1/0){this.ray=new r5(J,Q),this.near=W,this.far=H,this.camera=null,this.layers=new l7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else x0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return rW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rW),this}intersectObject(J,Q=!0,W=[]){return KJ(J,this,W,Q),W.sort(tW),W}intersectObjects(J,Q=!0,W=[]){for(let H=0,$=J.length;H<$;H++)KJ(J[H],this,W,Q);return W.sort(tW),W}}function tW(J,Q){return J.distance-Q.distance}function KJ(J,Q,W,H){let $=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,W)===!1)$=!1}if($===!0&&H===!0){let K=J.children;for(let E=0,Z=K.length;E<Z;E++)KJ(K[E],Q,W,!0)}}class U${static{this.prototype.isMatrix2=!0}constructor(J,Q,W,H){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,W,H)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let W=0;W<4;W++)this.elements[W]=J[W+Q];return this}set(J,Q,W,H){let $=this.elements;return $[0]=J,$[2]=Q,$[1]=W,$[3]=H,this}}function xQ(J,Q,W,H){let $=KZ(H);switch(W){case 1021:return J*Q;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${W} format.`)}function KZ(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)l0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function S$(){let J=null,Q=!1,W=null,H=null;function $(K,E){H=J.requestAnimationFrame($),W(K,E)}return{start:function(){if(Q===!0)return;if(W===null)return;if(J===null)return;H=J.requestAnimationFrame($),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(H);Q=!1},setAnimationLoop:function(K){W=K},setContext:function(K){J=K}}}function NZ(J){let Q=new WeakMap;function W(Y,U){let{array:X,usage:N}=Y,G=X.byteLength,F=J.createBuffer();J.bindBuffer(U,F),J.bufferData(U,X,N),Y.onUploadCallback();let O;if(X instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array!=="undefined"&&X instanceof Float16Array)O=J.HALF_FLOAT;else if(X instanceof Uint16Array)O=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)O=J.SHORT;else if(X instanceof Uint32Array)O=J.UNSIGNED_INT;else if(X instanceof Int32Array)O=J.INT;else if(X instanceof Int8Array)O=J.BYTE;else if(X instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:F,type:O,bytesPerElement:X.BYTES_PER_ELEMENT,version:Y.version,size:G}}function H(Y,U,X){let{array:N,updateRanges:G}=U;if(J.bindBuffer(X,Y),G.length===0)J.bufferSubData(X,0,N);else{G.sort($);let F=0;for(let O=1;O<G.length;O++){let L=G[F],D=G[O];if(D.start<=L.start+L.count+1)L.count=Math.max(L.count,D.start+D.count-L.start);else++F,G[F]=D}G.length=F+1;for(let O=0,L=G.length;O<L;O++){let D=G[O];J.bufferSubData(X,D.start*N.BYTES_PER_ELEMENT,N,D.start,D.count)}U.clearUpdateRanges()}U.onUploadCallback()}function $(Y,U){return Y.start-U.start}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function E(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let U=Q.get(Y);if(U)J.deleteBuffer(U.buffer),Q.delete(Y)}function Z(Y,U){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let X=Q.get(Y);if(X===void 0)Q.set(Y,W(Y,U));else if(X.version<Y.version){if(X.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");H(X.buffer,Y,U),X.version=Y.version}}return{get:K,remove:E,update:Z}}var RZ=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FZ=`#ifdef USE_ALPHAHASH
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
#endif`,DZ=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qZ=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OZ=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MZ=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kZ=`#ifdef USE_AOMAP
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
#endif`,LZ=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VZ=`#ifdef USE_BATCHING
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
#endif`,BZ=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wZ=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IZ=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zZ=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PZ=`#ifdef USE_IRIDESCENCE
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
#endif`,CZ=`#ifdef USE_BUMPMAP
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
#endif`,TZ=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AZ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_Z=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SZ=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yZ=`#define PI 3.141592653589793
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
} // validated`,bZ=`vec3 transformedNormal = objectNormal;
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
#endif`,xZ=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gZ=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pZ=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lZ=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mZ="gl_FragColor = linearToOutputTexel( gl_FragColor );",dZ=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uZ=`#ifdef USE_ENVMAP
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
#endif`,cZ=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nZ=`#ifdef USE_ENVMAP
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
#endif`,sZ=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iZ=`#ifdef USE_ENVMAP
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
#endif`,oZ=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aZ=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rZ=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tZ=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eZ=`#ifdef USE_GRADIENTMAP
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
}`,JY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,WY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HY=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$Y=`#ifdef USE_ANISOTROPY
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
#endif`,KY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,UY=`PhysicalMaterial material;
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
#endif`,XY=`uniform sampler2D dfgLUT;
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
}`,GY=`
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
#endif`,NY=`#if defined( RE_IndirectDiffuse )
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
#endif`,RY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FY=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BY=`#if defined( USE_POINTS_UV )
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
#endif`,wY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PY=`#if defined( USE_MORPHCOLORS )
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
#endif`,CY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TY=`#ifdef USE_MORPHTARGETS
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
#endif`,AY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_Y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vY=`#ifdef USE_NORMALMAP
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
#endif`,yY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rY=`float getShadowMask() {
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
}`,tY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eY=`#ifdef USE_SKINNING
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
#endif`,JU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QU=`#ifdef USE_SKINNING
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
#endif`,WU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$U=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EU=`#ifdef USE_TRANSMISSION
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
#endif`,ZU=`#ifdef USE_TRANSMISSION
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
#endif`,YU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,NU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RU=`uniform sampler2D t2D;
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
}`,FU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DU=`uniform float backgroundBlurriness;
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
}`,qU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MU=`#include <common>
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
}`,kU=`#if DEPTH_PACKING == 3200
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
}`,LU=`#define DISTANCE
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
}`,VU=`#define DISTANCE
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
}`,BU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IU=`uniform float scale;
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
}`,zU=`uniform vec3 diffuse;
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
}`,PU=`#include <common>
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
}`,CU=`uniform vec3 diffuse;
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
}`,TU=`#define LAMBERT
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
}`,AU=`#define LAMBERT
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
}`,_U=`#define MATCAP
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
}`,SU=`#define MATCAP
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
}`,jU=`#define NORMAL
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
}`,fU=`#define NORMAL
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
}`,hU=`#define PHONG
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
}`,vU=`#define PHONG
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
}`,yU=`#define STANDARD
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
}`,bU=`#define STANDARD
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
}`,xU=`#define TOON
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
}`,gU=`#define TOON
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
}`,pU=`uniform float size;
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
}`,lU=`uniform vec3 diffuse;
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
}`,mU=`#include <common>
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
}`,dU=`uniform vec3 color;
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
}`,uU=`uniform float rotation;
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
}`,cU=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:RZ,alphahash_pars_fragment:FZ,alphamap_fragment:DZ,alphamap_pars_fragment:qZ,alphatest_fragment:OZ,alphatest_pars_fragment:MZ,aomap_fragment:kZ,aomap_pars_fragment:LZ,batching_pars_vertex:VZ,batching_vertex:BZ,begin_vertex:wZ,beginnormal_vertex:IZ,bsdfs:zZ,iridescence_fragment:PZ,bumpmap_pars_fragment:CZ,clipping_planes_fragment:TZ,clipping_planes_pars_fragment:AZ,clipping_planes_pars_vertex:_Z,clipping_planes_vertex:SZ,color_fragment:jZ,color_pars_fragment:fZ,color_pars_vertex:hZ,color_vertex:vZ,common:yZ,defaultnormal_vertex:bZ,displacementmap_pars_vertex:xZ,displacementmap_vertex:gZ,emissivemap_fragment:pZ,emissivemap_pars_fragment:lZ,colorspace_fragment:mZ,colorspace_pars_fragment:dZ,envmap_fragment:uZ,envmap_common_pars_fragment:cZ,envmap_pars_fragment:nZ,envmap_pars_vertex:sZ,envmap_physical_pars_fragment:$Y,envmap_vertex:iZ,fog_vertex:oZ,fog_pars_vertex:aZ,fog_fragment:rZ,fog_pars_fragment:tZ,gradientmap_pars_fragment:eZ,lightmap_pars_fragment:JY,lights_lambert_fragment:QY,lights_lambert_pars_fragment:WY,lights_pars_begin:HY,lights_toon_fragment:KY,lights_toon_pars_fragment:EY,lights_phong_fragment:ZY,lights_phong_pars_fragment:YY,lights_physical_fragment:UY,lights_physical_pars_fragment:XY,lights_fragment_begin:GY,lights_fragment_maps:NY,lights_fragment_end:RY,lightprobes_pars_fragment:FY,logdepthbuf_fragment:DY,logdepthbuf_pars_fragment:qY,logdepthbuf_pars_vertex:OY,logdepthbuf_vertex:MY,map_fragment:kY,map_pars_fragment:LY,map_particle_fragment:VY,map_particle_pars_fragment:BY,metalnessmap_fragment:wY,metalnessmap_pars_fragment:IY,morphinstance_vertex:zY,morphcolor_vertex:PY,morphnormal_vertex:CY,morphtarget_pars_vertex:TY,morphtarget_vertex:AY,normal_fragment_begin:_Y,normal_fragment_maps:SY,normal_pars_fragment:jY,normal_pars_vertex:fY,normal_vertex:hY,normalmap_pars_fragment:vY,clearcoat_normal_fragment_begin:yY,clearcoat_normal_fragment_maps:bY,clearcoat_pars_fragment:xY,iridescence_pars_fragment:gY,opaque_fragment:pY,packing:lY,premultiplied_alpha_fragment:mY,project_vertex:dY,dithering_fragment:uY,dithering_pars_fragment:cY,roughnessmap_fragment:nY,roughnessmap_pars_fragment:sY,shadowmap_pars_fragment:iY,shadowmap_pars_vertex:oY,shadowmap_vertex:aY,shadowmask_pars_fragment:rY,skinbase_vertex:tY,skinning_pars_vertex:eY,skinning_vertex:JU,skinnormal_vertex:QU,specularmap_fragment:WU,specularmap_pars_fragment:HU,tonemapping_fragment:$U,tonemapping_pars_fragment:KU,transmission_fragment:EU,transmission_pars_fragment:ZU,uv_pars_fragment:YU,uv_pars_vertex:UU,uv_vertex:XU,worldpos_vertex:GU,background_vert:NU,background_frag:RU,backgroundCube_vert:FU,backgroundCube_frag:DU,cube_vert:qU,cube_frag:OU,depth_vert:MU,depth_frag:kU,distance_vert:LU,distance_frag:VU,equirect_vert:BU,equirect_frag:wU,linedashed_vert:IU,linedashed_frag:zU,meshbasic_vert:PU,meshbasic_frag:CU,meshlambert_vert:TU,meshlambert_frag:AU,meshmatcap_vert:_U,meshmatcap_frag:SU,meshnormal_vert:jU,meshnormal_frag:fU,meshphong_vert:hU,meshphong_frag:vU,meshphysical_vert:yU,meshphysical_frag:bU,meshtoon_vert:xU,meshtoon_frag:gU,points_vert:pU,points_frag:lU,shadow_vert:mU,shadow_frag:dU,sprite_vert:uU,sprite_frag:cU};class O9 extends Y6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let W={width:J,height:J,depth:1},H=[W,W,W,W,W,W];this.texture=new Q9(H),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let W={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},H=new U8(5,5,5),$=new s6({name:"CubemapFromEquirect",uniforms:h8(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,side:s1,blending:z8});$.uniforms.tEquirect.value=Q;let K=new h1(H,$),E=Q.minFilter;if(Q.minFilter===Z7)Q.minFilter=E6;return new o7(1,10,this).update(J,K),Q.minFilter=E,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,W=!0,H=!0){let $=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,W,H);J.setRenderTarget($)}}class mQ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new o7(1,10,null),this._boxMesh=new h1(new U8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let W;if(J.mapping===P8||J.mapping===$8){if(this._cubemapMaterial===null)this._cubemapMaterial=G$(this._name);W=this._cubemapMaterial,W.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=X$(this._name);W=this._equirectMaterial}return W.uniforms.envMap.value=J,this.render(Q,0,W),Q}render(J,Q,W){let H=this._boxMesh,$=this._cubeCamera;H.material=W,$.renderTarget=J,$.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),$.update(this._renderer,H),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=G$(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=X$(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function q9(J,Q,W){return new O9(J,{minFilter:Z7,generateMipmaps:Q,type:A6,colorSpace:QQ,depthBuffer:W})}function D7(J,Q,W){return new s6({name:J,uniforms:Q,vertexShader:a0.cube_vert,fragmentShader:W,side:s1,blending:z8,depthTest:!1,depthWrite:!1})}function X$(J){return D7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G$(J){return D7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nU=256,N$=256,sU=512;class j${constructor(J){this._cubeMapGenerator=new mQ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,W=null){let H=Q*9-1,$=(H<0?Math.max(H+1,0):Math.pow(2,H))/64,K=Math.min(Math.max(o5(6/$),16),nU),E=Math.min(2*K,N$),Z=2/E,Y=2/K,U=Math.max(Math.sqrt(Math.max($*$-Y*Y/3-Z*Z/6,0)),0.25*Y);if(W!==null&&W.width!==K)W.dispose(),W=null;if(W===null)W=q9(K,!1,!1),W.texture.minFilter=E6;let X=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=iU();let N=this._blurMaterial.uniforms;return N.envMap.value=X.texture,N.falloff.value=-0.5/(U*U),N.level.value=Math.log2(X.width/E),N.sourceSize.value=E,N.radius.value=K>16?Math.ceil(4*U/Z):0,this._cubeMapGenerator.render(W,0,this._blurMaterial),W}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,H=J.mapping===P8||J.mapping===$8?Q[0].width||Q[0].image.width:Q.width/8,$=Math.min(Math.max(o5(H),N$),sU);if(this._sourceTarget!==null&&this._sourceTarget.width!==$)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=q9($,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function iU(){return D7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var O0={common:{diffuse:{value:new o0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u0}},envmap:{envMap:{value:null},envMapRotation:{value:new u0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u0},normalScale:{value:new Y0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new o0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new o0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0},uvTransform:{value:new u0}},sprite:{diffuse:{value:new o0(16777215)},opacity:{value:1},center:{value:new Y0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}}},j6={basic:{uniforms:m1([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:m1([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new o0(0)},envMapIntensity:{value:1}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:m1([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new o0(0)},specular:{value:new o0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:m1([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new o0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:m1([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new o0(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:m1([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:m1([O0.points,O0.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:m1([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:m1([O0.common,O0.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:m1([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:m1([O0.sprite,O0.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new u0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u0}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distance:{uniforms:m1([O0.common,O0.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:a0.distance_vert,fragmentShader:a0.distance_frag},shadow:{uniforms:m1([O0.lights,O0.fog,{color:{value:new o0(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};j6.physical={uniforms:m1([j6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u0},clearcoatNormalScale:{value:new Y0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new u0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u0},sheen:{value:0},sheenColor:{value:new o0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u0},transmissionSamplerSize:{value:new Y0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u0},attenuationDistance:{value:0},attenuationColor:{value:new o0(0)},specularColor:{value:new o0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u0},anisotropyVector:{value:new Y0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u0}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var F9={r:0,b:0,g:0},oU=new X1,f$=new u0;f$.set(-1,0,0,0,1,0,0,0,1);function aU(J,Q,W,H,$,K){let E=new o0(0),Z=$===!0?0:1,Y,U,X=null,N=0,G=null,F=new WeakMap,O=null;function L(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){let R=I.mapping;if((R===P8||R===$8||R===b7||R===x7)&&w.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=D(w);else I=Q.get(I)}return I}function D(w){let I=w.background,R=F.get(w);if(R===void 0)R={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){R.texture.removeEventListener("dispose",R.onTextureDispose),R.texture=null,R.renderTarget.dispose(),R.renderTarget=null}},F.set(w,R);let V=w.backgroundBlurriness;if(R.texture!==I||R.version!==I.pmremVersion||R.blurriness!==V){let A=I.image;if(!(A&&(I.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(O===null)O=new j$(J);if(R.renderTarget=O.fromTexture(I,V,R.renderTarget),R.texture!==I){if(R.texture!==null)R.texture.removeEventListener("dispose",R.onTextureDispose);I.addEventListener("dispose",R.onTextureDispose),R.texture=I}R.version=I.pmremVersion,R.blurriness=V}return R.renderTarget.texture}function q(w){let I=!1,R=L(w);if(R===null)P(E,Z);else if(R&&R.isColor)P(R,1),I=!0;let V=J.xr.getEnvironmentBlendMode();if(V==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(V==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||I)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(w,I){let R=L(I);if(R&&R.isCubeTexture){if(U===void 0)U=new h1(new U8(1,1,1),new s6({name:"BackgroundCubeMaterial",uniforms:h8(j6.backgroundCube.uniforms),vertexShader:j6.backgroundCube.vertexShader,fragmentShader:j6.backgroundCube.fragmentShader,side:s1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(V,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),H.update(U);if(U.material.uniforms.envMap.value=R,U.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(oU.makeRotationFromEuler(I.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(f$);if(U.material.toneMapped=H1.getTransfer(R.colorSpace)!==M1,X!==R||N!==R.version||G!==J.toneMapping)U.material.needsUpdate=!0,X=R,N=R.version,G=J.toneMapping;U.layers.enableAll(),w.unshift(U,U.geometry,U.material,0,0,null)}else if(R&&R.isTexture){if(Y===void 0)Y=new h1(new _6(2,2),new s6({name:"BackgroundMaterial",uniforms:h8(j6.background.uniforms),vertexShader:j6.background.vertexShader,fragmentShader:j6.background.fragmentShader,side:K7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),H.update(Y);if(Y.material.uniforms.t2D.value=R,Y.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,Y.material.toneMapped=H1.getTransfer(R.colorSpace)!==M1,R.matrixAutoUpdate===!0)R.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(R.matrix),X!==R||N!==R.version||G!==J.toneMapping)Y.material.needsUpdate=!0,X=R,N=R.version,G=J.toneMapping;Y.layers.enableAll(),w.unshift(Y,Y.geometry,Y.material,0,0,null)}}function P(w,I){w.getRGB(F9,MQ(J)),W.buffers.color.setClear(F9.r,F9.g,F9.b,I,K)}function B(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(F=new WeakMap,O!==null)O.dispose(),O=null}return{getClearColor:function(){return E},setClearColor:function(w,I=1){E.set(w),Z=I,P(E,Z)},getClearAlpha:function(){return Z},setClearAlpha:function(w){Z=w,P(E,Z)},render:q,addToRenderList:z,dispose:B}}function rU(J,Q){let W=J.getParameter(J.MAX_VERTEX_ATTRIBS),H={},$=G(null),K=$,E=!1;function Z(_,g,S,h,m){let n=!1,b=N(_,h,S,g);if(K!==b)K=b,U(K.object);if(n=F(_,h,S,m),n)O(_,h,S,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(n||E){if(E=!1,B(_,g,S,h),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function Y(){return J.createVertexArray()}function U(_){return J.bindVertexArray(_)}function X(_){return J.deleteVertexArray(_)}function N(_,g,S,h){let m=h.wireframe===!0,n=H[g.id];if(n===void 0)n={},H[g.id]=n;let b=_.isInstancedMesh===!0?_.id:0,a=n[b];if(a===void 0)a={},n[b]=a;let u=a[S.id];if(u===void 0)u={},a[S.id]=u;let i=u[m];if(i===void 0)i=G(Y()),u[m]=i;return i}function G(_){let g=[],S=[],h=[];for(let m=0;m<W;m++)g[m]=0,S[m]=0,h[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:S,attributeDivisors:h,object:_,attributes:{},index:null}}function F(_,g,S,h){let m=K.attributes,n=g.attributes,b=0,a=S.getAttributes();for(let u in a)if(a[u].location>=0){let L0=m[u],F0=n[u];if(F0===void 0){if(u==="instanceMatrix"&&_.instanceMatrix)F0=_.instanceMatrix;if(u==="instanceColor"&&_.instanceColor)F0=_.instanceColor}if(L0===void 0)return!0;if(L0.attribute!==F0)return!0;if(F0&&L0.data!==F0.data)return!0;b++}if(K.attributesNum!==b)return!0;if(K.index!==h)return!0;return!1}function O(_,g,S,h){let m={},n=g.attributes,b=0,a=S.getAttributes();for(let u in a)if(a[u].location>=0){let L0=n[u];if(L0===void 0){if(u==="instanceMatrix"&&_.instanceMatrix)L0=_.instanceMatrix;if(u==="instanceColor"&&_.instanceColor)L0=_.instanceColor}let F0={};if(F0.attribute=L0,L0&&L0.data)F0.data=L0.data;m[u]=F0,b++}K.attributes=m,K.attributesNum=b,K.index=h}function L(){let _=K.newAttributes;for(let g=0,S=_.length;g<S;g++)_[g]=0}function D(_){q(_,0)}function q(_,g){let{newAttributes:S,enabledAttributes:h,attributeDivisors:m}=K;if(S[_]=1,h[_]===0)J.enableVertexAttribArray(_),h[_]=1;if(m[_]!==g)J.vertexAttribDivisor(_,g),m[_]=g}function z(){let{newAttributes:_,enabledAttributes:g}=K;for(let S=0,h=g.length;S<h;S++)if(g[S]!==_[S])J.disableVertexAttribArray(S),g[S]=0}function P(_,g,S,h,m,n,b){if(b===!0)J.vertexAttribIPointer(_,g,S,m,n);else J.vertexAttribPointer(_,g,S,h,m,n)}function B(_,g,S,h){L();let m=h.attributes,n=S.getAttributes(),b=g.defaultAttributeValues;for(let a in n){let u=n[a];if(u.location>=0){let i=m[a];if(i===void 0){if(a==="instanceMatrix"&&_.instanceMatrix)i=_.instanceMatrix;if(a==="instanceColor"&&_.instanceColor)i=_.instanceColor}if(i!==void 0){let{normalized:L0,itemSize:F0}=i,r=Q.get(i);if(r===void 0)continue;let{buffer:W0,type:w0,bytesPerElement:f0}=r,j0=w0===J.INT||w0===J.UNSIGNED_INT||i.gpuType===MJ;if(i.isInterleavedBufferAttribute){let V0=i.data,K1=V0.isInterleavedBuffer===!0?V0.stride:V0.itemSize,i0=i.offset;if(V0.isInstancedInterleavedBuffer||V0.isInstancedBufferAttribute){for(let b0=0;b0<u.locationSize;b0++)q(u.location+b0,V0.meshPerAttribute);if(_.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=V0.meshPerAttribute*V0.count}else for(let b0=0;b0<u.locationSize;b0++)D(u.location+b0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let b0=0;b0<u.locationSize;b0++)P(u.location+b0,F0/u.locationSize,w0,L0,K1*f0,(i0+F0/u.locationSize*b0)*f0,j0)}else{if(i.isInstancedBufferAttribute){for(let V0=0;V0<u.locationSize;V0++)q(u.location+V0,i.meshPerAttribute);if(_.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=i.meshPerAttribute*i.count}else for(let V0=0;V0<u.locationSize;V0++)D(u.location+V0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let V0=0;V0<u.locationSize;V0++)P(u.location+V0,F0/u.locationSize,w0,L0,F0*f0,F0/u.locationSize*V0*f0,j0)}}else if(b!==void 0){let L0=b[a];if(L0!==void 0)switch(L0.length){case 2:J.vertexAttrib2fv(u.location,L0);break;case 3:J.vertexAttrib3fv(u.location,L0);break;case 4:J.vertexAttrib4fv(u.location,L0);break;default:J.vertexAttrib1fv(u.location,L0)}}}}z()}function w(){A();for(let _ in H){let g=H[_];for(let S in g){let h=g[S];for(let m in h){let n=h[m];for(let b in n)X(n[b].object),delete n[b];delete h[m]}}delete H[_]}}function I(_){if(H[_.id]===void 0)return;let g=H[_.id];for(let S in g){let h=g[S];for(let m in h){let n=h[m];for(let b in n)X(n[b].object),delete n[b];delete h[m]}}delete H[_.id]}function R(_){for(let g in H){let S=H[g];for(let h in S){let m=S[h];if(m[_.id]===void 0)continue;let n=m[_.id];for(let b in n)X(n[b].object),delete n[b];delete m[_.id]}}}function V(_){for(let g in H){let S=H[g],h=_.isInstancedMesh===!0?_.id:0,m=S[h];if(m===void 0)continue;for(let n in m){let b=m[n];for(let a in b)X(b[a].object),delete b[a];delete m[n]}if(delete S[h],Object.keys(S).length===0)delete H[g]}}function A(){if(v(),E=!0,K===$)return;K=$,U(K.object)}function v(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:Z,reset:A,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:I,releaseStatesOfObject:V,releaseStatesOfProgram:R,initAttributes:L,enableAttribute:D,disableUnusedAttributes:z}}function tU(J,Q,W){let H;function $(Y){H=Y}function K(Y,U){J.drawArrays(H,Y,U),W.update(U,H,1)}function E(Y,U,X){if(X===0)return;J.drawArraysInstanced(H,Y,U,X),W.update(U,H,X)}function Z(Y,U,X){if(X===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(H,Y,0,U,0,X);let G=0;for(let F=0;F<X;F++)G+=U[F];W.update(G,H,1)}this.setMode=$,this.render=K,this.renderInstances=E,this.renderMultiDraw=Z}function eU(J,Q,W,H){let $;function K(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let R=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function E(R){if(R!==d6&&H.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Z(R){let V=R===A6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(R!==k6&&R!==Z6&&!V&&H.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(R){if(R==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=W.precision!==void 0?W.precision:"highp",X=Y(U);if(X!==U)l0("WebGLRenderer:",U,"not supported, using",X,"instead."),U=X;let N=W.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=W.logarithmicDepthBuffer===!0&&N===!1;if(W.reversedDepthBuffer===!0&&N===!1)l0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(W.logarithmicDepthBuffer===!0&&N===!0)l0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),P=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),w=J.getParameter(J.MAX_SAMPLES),I=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:Y,textureFormatReadable:E,textureTypeReadable:Z,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:O,maxTextureSize:L,maxCubemapSize:D,maxAttributes:q,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:B,maxSamples:w,samples:I}}function JX(J){let Q=this,W=null,H=0,$=!1,K=!1,E=new C6,Z=new u0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(N,G){let F=N.length!==0||G||H!==0||$;return $=G,H=N.length,F},this.beginShadows=function(){K=!0,X(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,G){W=X(N,G,0)},this.setState=function(N,G,F){let{clippingPlanes:O,clipIntersection:L,clipShadows:D}=N,q=J.get(N);if(!$||O===null||O.length===0||K&&!D)if(K)X(null);else U();else{let z=K?0:H,P=z*4,B=q.clippingState||null;Y.value=B,B=X(O,G,P,F);for(let w=0;w!==P;++w)B[w]=W[w];q.clippingState=B,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=z}};function U(){if(Y.value!==W)Y.value=W,Y.needsUpdate=H>0;Q.numPlanes=H,Q.numIntersection=0}function X(N,G,F,O){let L=N!==null?N.length:0,D=null;if(L!==0){if(D=Y.value,O!==!0||D===null){let q=F+L*4,z=G.matrixWorldInverse;if(Z.getNormalMatrix(z),D===null||D.length<q)D=new Float32Array(q);for(let P=0,B=F;P!==L;++P,B+=4)E.copy(N[P]).applyMatrix4(z,Z),E.normal.toArray(D,B),D[B+3]=E.constant}Y.value=D,Y.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,D}}var R$=256,QX=3,WX=20,h$=256,v$=16,HX=3,$X=new y,KX=new o0;class F7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mQ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,W=0.1,H=100,$={}){let{size:K=256,position:E=$X}=$,Z=this._renderer;this._setSize(K);let Y=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:X,autoClearColor:N,autoClearDepth:G,autoClearStencil:F}=Z,O=J.background;if(Z.autoClear=!0,Z.autoClearColor=!0,Z.autoClearDepth=!0,Z.autoClearStencil=!0,O===null)J.background=Z.getClearColor(KX);let L=new o7(W,H,U);if(L.position.copy(E),L.update(Z,J),Z.autoClear=X,Z.autoClearColor=N,Z.autoClearDepth=G,Z.autoClearStencil=F,J.background=O,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(R$,o5(J))}_fromTexture(J,Q){if(J.mapping===P8||J.mapping===$8)this._setSize(J.image.length===0?R$:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let W=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM(W),W}_allocateTarget(){let J=this._cubeSize,Q=q9(J,!1,!1),W=Math.log2(J)-QX;for(let H=0;H<=W;H++)Q.texture.mipmaps.push({width:J>>H,height:J>>H});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,W=this._sourceTarget;if(W===null||W.width!==Q||J&&W.depthBuffer===!1){if(W!==null)W.dispose();this._sourceTarget=q9(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=EX(),this._integrationMaterial=ZX();let Q=this._cubeSize,W=J.texture.mipmaps.length-1,H=this._ggxMaterial.uniforms;H.envMap.value=this._sourceTarget.texture;let $=this._integrationMaterial.uniforms;$.envMap.value=this._sourceTarget.texture,$.sourceLod.value=Math.log2(Q/v$);for(let K=0;K<=W;K++){let E=F7.lodToRoughness(K,W);if(K>W-HX)$.roughness.value=E,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let Z=E>0?Math.log2(Q)+0.5*Math.log2(6/(h$*Math.pow(E,4)))+0.5:0;H.roughness.value=E,H.lodBias.value=Z,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=YX();let W=this._blurMaterial,H=W.uniforms,$=this._sourceTarget;H.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,H.envMap.value=$.texture,this._cubeMapGenerator.render(J,0,W),H.envMap.value=J.texture,this._cubeMapGenerator.render($,0,W)}}function EX(){return D7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h$}u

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
	`)}function ZX(){return D7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v$}},`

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
	`)}function YX(){return D7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WX}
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
	`)}function UX(J){let Q=new WeakMap,W=new WeakMap,H=null;function $(G,F=!1){if(G===null||G===void 0)return null;if(F)return E(G);return K(G)}function K(G){if(G&&G.isTexture){let F=G.mapping;if(F===b7||F===x7)if(Q.has(G)){let O=Q.get(G).texture;return Z(O,G.mapping)}else{let O=G.image;if(O&&O.height>0){let L=new O9(O.height);return L.fromEquirectangularTexture(J,G),Q.set(G,L),G.addEventListener("dispose",U),Z(L.texture,G.mapping)}else return null}}return G}function E(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let F=G.mapping,O=F===b7||F===x7,L=F===P8||F===$8;if(O||L){let D=W.get(G),q=D!==void 0?D.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==q){if(H===null)H=new F7(J);return D=O?H.fromEquirectangular(G,D):H.fromCubemap(G,D),D.texture.pmremVersion=G.pmremVersion,W.set(G,D),D.texture}else if(D!==void 0)return D.texture;else{let z=G.image;if(O&&z&&z.height>0||L&&z&&Y(z)){if(H===null)H=new F7(J);return D=O?H.fromEquirectangular(G):H.fromCubemap(G),D.texture.pmremVersion=G.pmremVersion,W.set(G,D),G.addEventListener("dispose",X),D.texture}else return null}}}return G}function Z(G,F){if(F===b7)G.mapping=P8;else if(F===x7)G.mapping=$8;return G}function Y(G){let F=0,O=6;for(let L=0;L<O;L++)if(G[L]!==void 0)F++;return F===O}function U(G){let F=G.target;F.removeEventListener("dispose",U);let O=Q.get(F);if(O!==void 0)Q.delete(F),O.dispose()}function X(G){let F=G.target;F.removeEventListener("dispose",X);let O=W.get(F);if(O!==void 0)W.delete(F),O.dispose()}function N(){if(Q=new WeakMap,W=new WeakMap,H!==null)H.dispose(),H=null}return{get:$,dispose:N}}function XX(J){let Q={};function W(H){if(Q[H]!==void 0)return Q[H];let $=J.getExtension(H);return Q[H]=$,$}return{has:function(H){return W(H)!==null},init:function(){W("EXT_color_buffer_float"),W("WEBGL_clip_cull_distance"),W("OES_texture_float_linear"),W("EXT_color_buffer_half_float"),W("WEBGL_multisampled_render_to_texture"),W("WEBGL_render_shared_exponent")},get:function(H){let $=W(H);if($===null)K6("WebGLRenderer: "+H+" extension not supported.");return $}}}function GX(J,Q,W,H){let $={},K=new WeakMap,E=new FinalizationRegistry((O)=>delete $[O]);function Z(O){Y(O.target)}function Y(O){if(O.index!==null)Q.remove(O.index);for(let D in O.attributes)Q.remove(O.attributes[D]);O.removeEventListener("dispose",Z),delete $[O.id],E.unregister(O);let L=K.get(O);if(L)Q.remove(L),K.delete(O);if(H.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;W.memory.geometries--}function U(O,L){if($[L.id]!==void 0)return L;return L.addEventListener("dispose",Z),$[L.id]=new WeakRef(L),E.register(L,L.id,L),W.memory.geometries++,L}function X(O){let L=O.attributes;for(let D in L)Q.update(L[D],J.ARRAY_BUFFER)}function N(O){let L=O.index,D=O.attributes.position,q=0;if(D===void 0)return;let z=L!==null?L.count:D.count-1,B=new(D.count>=65535?u7:d7)(Math.ceil(z/3)*6,1),w=B.array;if(L!==null){let R=L.array;q=L.version;for(let V=0,A=0;V<z;V+=3){let v=R[V+0],_=R[V+1],g=R[V+2];w[A++]=v,w[A++]=_,w[A++]=_,w[A++]=g,w[A++]=g,w[A++]=v}}else{q=D.version;for(let R=0,V=0;R<z;R+=3){let A=R+0,v=R+1,_=R+2;w[V++]=A,w[V++]=v,w[V++]=v,w[V++]=_,w[V++]=_,w[V++]=A}}B.version=q;let I=K.get(O);if(I)Q.remove(I);K.set(O,B)}function G(O){let L=K.get(O);if(L){let D=O.index;if(D!==null){if(L.version<D.version)N(O)}}else N(O);return K.get(O)}function F(){for(let O in $){let L=$[O].deref();if(L!==void 0)Y(L)}}return{get:U,update:X,getWireframeAttribute:G,dispose:F}}function NX(J,Q,W){let H;function $(N){H=N}let K,E;function Z(N){K=N.type,E=N.bytesPerElement}function Y(N,G){J.drawElements(H,G,K,N*E),W.update(G,H,1)}function U(N,G,F){if(F===0)return;J.drawElementsInstanced(H,G,K,N*E,F),W.update(G,H,F)}function X(N,G,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(H,G,0,K,N,0,F);let L=0;for(let D=0;D<F;D++)L+=G[D];W.update(L,H,1)}this.setMode=$,this.setIndex=Z,this.render=Y,this.renderInstances=U,this.renderMultiDraw=X}function RX(J){let Q={geometries:0,textures:0},W={frame:0,calls:0,triangles:0,points:0,lines:0};function H(K,E,Z){switch(W.calls++,E){case J.TRIANGLES:W.triangles+=Z*(K/3);break;case J.LINES:W.lines+=Z*(K/2);break;case J.LINE_STRIP:W.lines+=Z*(K-1);break;case J.LINE_LOOP:W.lines+=Z*K;break;case J.POINTS:W.points+=Z*K;break;default:x0("WebGLInfo: Unknown draw mode:",E);break}}function $(){W.calls=0,W.triangles=0,W.points=0,W.lines=0}return{memory:Q,render:W,programs:null,autoReset:!0,reset:$,update:H}}function FX(J,Q,W){let H=new WeakMap,$=new L1;function K(E,Z,Y){let U=E.morphTargetInfluences,X=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,N=X!==void 0?X.length:0,G=H.get(Z);if(G===void 0||G.count!==N){let A=function(){R.dispose(),H.delete(Z),Z.removeEventListener("dispose",A)};if(G!==void 0)G.texture.dispose();let F=Z.morphAttributes.position!==void 0,O=Z.morphAttributes.normal!==void 0,L=Z.morphAttributes.color!==void 0,D=Z.morphAttributes.position||[],q=Z.morphAttributes.normal||[],z=Z.morphAttributes.color||[],P=0;if(F===!0)P=1;if(O===!0)P=2;if(L===!0)P=3;let B=Z.attributes.position.count*P,w=1;if(B>Q.maxTextureSize)w=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let I=new Float32Array(B*w*4*N),R=new a5(I,B,w,N);R.type=Z6,R.needsUpdate=!0;let V=P*4;for(let v=0;v<N;v++){let _=D[v],g=q[v],S=z[v],h=B*w*4*v;for(let m=0;m<_.count;m++){let n=m*V;if(F===!0)$.fromBufferAttribute(_,m),I[h+n+0]=$.x,I[h+n+1]=$.y,I[h+n+2]=$.z,I[h+n+3]=0;if(O===!0)$.fromBufferAttribute(g,m),I[h+n+4]=$.x,I[h+n+5]=$.y,I[h+n+6]=$.z,I[h+n+7]=0;if(L===!0)$.fromBufferAttribute(S,m),I[h+n+8]=$.x,I[h+n+9]=$.y,I[h+n+10]=$.z,I[h+n+11]=S.itemSize===4?$.w:1}}G={count:N,texture:R,size:new Y0(B,w)},H.set(Z,G),Z.addEventListener("dispose",A)}if(E.isInstancedMesh===!0&&E.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",E.morphTexture,W);else{let F=0;for(let L=0;L<U.length;L++)F+=U[L];let O=Z.morphTargetsRelative?1:1-F;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",O),Y.getUniforms().setValue(J,"morphTargetInfluences",U)}Y.getUniforms().setValue(J,"morphTargetsTexture",G.texture,W),Y.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:K}}function DX(J,Q,W,H,$){let K=new WeakMap;function E(U){let X=$.render.frame,N=U.geometry,G=Q.get(U,N);if(K.get(G)!==X)Q.update(G),K.set(G,X);if(U.isInstancedMesh){if(U.hasEventListener("dispose",Y)===!1)U.addEventListener("dispose",Y);if(K.get(U)!==X){if(W.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)W.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,X)}}if(U.isSkinnedMesh){let F=U.skeleton;if(K.get(F)!==X)F.update(),K.set(F,X)}return G}function Z(){K=new WeakMap}function Y(U){let X=U.target;if(X.removeEventListener("dispose",Y),H.releaseStatesOfObject(X),W.remove(X.instanceMatrix),X.instanceColor!==null)W.remove(X.instanceColor)}return{update:E,dispose:Z}}var qX={[GJ]:"LINEAR_TONE_MAPPING",[NJ]:"REINHARD_TONE_MAPPING",[RJ]:"CINEON_TONE_MAPPING",[FJ]:"ACES_FILMIC_TONE_MAPPING",[qJ]:"AGX_TONE_MAPPING",[y7]:"NEUTRAL_TONE_MAPPING",[DJ]:"CUSTOM_TONE_MAPPING"};function OX(J,Q,W,H,$,K){let E=new Y6(Q,W,{type:J,depthBuffer:$,stencilBuffer:K,samples:H?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Z=null,Y=null,U=null,X=new y1;X.setAttribute("position",new q1([-1,3,0,-1,-1,0,3,-1,0],3)),X.setAttribute("uv",new q1([0,2,0,0,2,0],2));let N=new kQ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new h1(X,N),F=new G9(-1,1,1,-1,0,1),O=null,L=null,D=!1,q,z=null,P=[],B=!1,w=performance.now();this.setSize=function(I,R){if(E.setSize(I,R),Z!==null)Z.setSize(I,R);if(Y!==null)Y.setSize(I,R);for(let V=0;V<P.length;V++){let A=P[V];if(A.setSize)A.setSize(I,R)}},this.setEffects=function(I){P=I,B=P.length>0&&P[0].isRenderPass===!0;let{width:R,height:V}=E;if(P.length>0&&Z===null)Z=new Y6(R,V,{type:A6,depthBuffer:!1,stencilBuffer:!1}),Y=new Y6(R,V,{type:A6,depthBuffer:!1,stencilBuffer:!1});let A=$===!0&&P.some((v)=>v.needsDepthTexture===!0);if(A!==(E.depthTexture!==null)){if(A===!0&&U===null){if(U=new Y8(R,V),K===!0)U.format=u6,U.type=C8}E.dispose(),E.depthTexture=A?U:null,E.resolveDepthBuffer=A,E.storeMultisampledDepthBuffer=A}for(let v=0;v<P.length;v++){let _=P[v];if(_.setSize)_.setSize(R,V);if(A&&_.needsDepthTexture===!0&&_.setDepthTexture)_.setDepthTexture(U)}},this.begin=function(I,R){if(D)return!1;if(I.toneMapping===T6&&P.length===0)return!1;if(z=R,R!==null){let{width:V,height:A}=R;if(E.width!==V||E.height!==A)this.setSize(V,A)}if(B===!1)I.setRenderTarget(E);return q=I.toneMapping,I.toneMapping=T6,!0},this.hasRenderPass=function(){return B},this.end=function(I){I.toneMapping=q,D=!0;let R=performance.now(),V=(R-w)/1000;w=R;let A=E,v=Z;for(let _=0;_<P.length;_++){let g=P[_];if(g.enabled===!1)continue;if(g.render(I,v,A,V),g.needsSwap!==!1)A=v,v=v===Z?Y:Z}if(O!==I.outputColorSpace||L!==I.toneMapping){if(O=I.outputColorSpace,L=I.toneMapping,N.defines={},H1.getTransfer(O)===M1)N.defines.SRGB_TRANSFER="";let _=qX[L];if(_)N.defines[_]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=A.texture,I.setRenderTarget(z),I.render(G,F),z=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(E.dispose(),Z!==null)Z.dispose();if(Y!==null)Y.dispose();if(U!==null)U.dispose();X.dispose(),N.dispose()}}var y$=new v1,b$=new Y8(1,1),x$=new W9(1),g$=new a5,p$=new NQ,l$=new Q9,F$=[],D$=[],q$=new Float32Array(16),O$=new Float32Array(9),M$=new Float32Array(4);function q7(J,Q,W){let H=J[0];if(H<=0||H>0)return J;let $=Q*W,K=F$[$];if(K===void 0)K=new Float32Array($),F$[$]=K;if(Q!==0){H.toArray(K,0);for(let E=1,Z=0;E!==Q;++E)Z+=W,J[E].toArray(K,Z)}return K}function S1(J,Q){if(J.length!==Q.length)return!1;for(let W=0,H=J.length;W<H;W++)if(J[W]!==Q[W])return!1;return!0}function j1(J,Q){for(let W=0,H=Q.length;W<H;W++)J[W]=Q[W]}function M9(J,Q){let W=D$[Q];if(W===void 0)W=new Int32Array(Q),D$[Q]=W;for(let H=0;H!==Q;++H)W[H]=J.allocateTextureUnit();return W}function MX(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1f(this.addr,Q),W[0]=Q}function kX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(S1(W,Q))return;J.uniform2fv(this.addr,Q),j1(W,Q)}}function LX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else if(Q.r!==void 0){if(W[0]!==Q.r||W[1]!==Q.g||W[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),W[0]=Q.r,W[1]=Q.g,W[2]=Q.b}else{if(S1(W,Q))return;J.uniform3fv(this.addr,Q),j1(W,Q)}}function VX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(S1(W,Q))return;J.uniform4fv(this.addr,Q),j1(W,Q)}}function BX(J,Q){let W=this.cache,H=Q.elements;if(H===void 0){if(S1(W,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),j1(W,Q)}else{if(S1(W,H))return;M$.set(H),J.uniformMatrix2fv(this.addr,!1,M$),j1(W,H)}}function wX(J,Q){let W=this.cache,H=Q.elements;if(H===void 0){if(S1(W,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),j1(W,Q)}else{if(S1(W,H))return;O$.set(H),J.uniformMatrix3fv(this.addr,!1,O$),j1(W,H)}}function IX(J,Q){let W=this.cache,H=Q.elements;if(H===void 0){if(S1(W,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),j1(W,Q)}else{if(S1(W,H))return;q$.set(H),J.uniformMatrix4fv(this.addr,!1,q$),j1(W,H)}}function zX(J,Q){let W=this.cache;if(Q=Number(Q),W[0]===Q)return;J.uniform1i(this.addr,Q),W[0]=Q}function PX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(S1(W,Q))return;J.uniform2iv(this.addr,Q),j1(W,Q)}}function CX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(S1(W,Q))return;J.uniform3iv(this.addr,Q),j1(W,Q)}}function TX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(S1(W,Q))return;J.uniform4iv(this.addr,Q),j1(W,Q)}}function AX(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1ui(this.addr,Q),W[0]=Q}function _X(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(S1(W,Q))return;J.uniform2uiv(this.addr,Q),j1(W,Q)}}function SX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(S1(W,Q))return;J.uniform3uiv(this.addr,Q),j1(W,Q)}}function jX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(S1(W,Q))return;J.uniform4uiv(this.addr,Q),j1(W,Q)}}function k9(J){if(J.version===0)J.compareFunction=KQ,J.needsUpdate=!0;return J}function fX(J,Q,W){let H=this.cache,$=W.allocateTextureUnit();if(H[0]!==$)J.uniform1i(this.addr,$),H[0]=$;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=k9(b$);else K=y$;W.setTexture2D(Q||K,$)}function hX(J,Q,W){let H=this.cache,$=W.allocateTextureUnit();if(H[0]!==$)J.uniform1i(this.addr,$),H[0]=$;W.setTexture3D(Q||p$,$)}function vX(J,Q,W){let H=this.cache,$=W.allocateTextureUnit();if(H[0]!==$)J.uniform1i(this.addr,$),H[0]=$;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=k9(x$);else K=l$;W.setTextureCube(Q||K,$)}function yX(J,Q,W){let H=this.cache,$=W.allocateTextureUnit();if(H[0]!==$)J.uniform1i(this.addr,$),H[0]=$;W.setTexture2DArray(Q||g$,$)}function bX(J){switch(J){case 5126:return MX;case 35664:return kX;case 35665:return LX;case 35666:return VX;case 35674:return BX;case 35675:return wX;case 35676:return IX;case 5124:case 35670:return zX;case 35667:case 35671:return PX;case 35668:case 35672:return CX;case 35669:case 35673:return TX;case 5125:return AX;case 36294:return _X;case 36295:return SX;case 36296:return jX;case 35678:case 36198:case 36298:case 36306:case 35682:return fX;case 35679:case 36299:case 36307:return hX;case 35680:case 36300:case 36308:case 36293:return vX;case 36289:case 36303:case 36311:case 36292:return yX}}function xX(J,Q){J.uniform1fv(this.addr,Q)}function gX(J,Q){let W=q7(Q,this.size,2);J.uniform2fv(this.addr,W)}function pX(J,Q){let W=q7(Q,this.size,3);J.uniform3fv(this.addr,W)}function lX(J,Q){let W=q7(Q,this.size,4);J.uniform4fv(this.addr,W)}function mX(J,Q){let W=q7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,W)}function dX(J,Q){let W=q7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,W)}function uX(J,Q){let W=q7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,W)}function cX(J,Q){J.uniform1iv(this.addr,Q)}function nX(J,Q){J.uniform2iv(this.addr,Q)}function sX(J,Q){J.uniform3iv(this.addr,Q)}function iX(J,Q){J.uniform4iv(this.addr,Q)}function oX(J,Q){J.uniform1uiv(this.addr,Q)}function aX(J,Q){J.uniform2uiv(this.addr,Q)}function rX(J,Q){J.uniform3uiv(this.addr,Q)}function tX(J,Q){J.uniform4uiv(this.addr,Q)}function eX(J,Q,W){let H=this.cache,$=Q.length,K=M9(W,$);if(!S1(H,K))J.uniform1iv(this.addr,K),j1(H,K);let E;if(this.type===J.SAMPLER_2D_SHADOW)E=k9(b$);else E=y$;for(let Z=0;Z!==$;++Z)W.setTexture2D(Q[Z]||E,K[Z])}function JG(J,Q,W){let H=this.cache,$=Q.length,K=M9(W,$);if(!S1(H,K))J.uniform1iv(this.addr,K),j1(H,K);for(let E=0;E!==$;++E)W.setTexture3D(Q[E]||p$,K[E])}function QG(J,Q,W){let H=this.cache,$=Q.length,K=M9(W,$);if(!S1(H,K))J.uniform1iv(this.addr,K),j1(H,K);let E;if(this.type===J.SAMPLER_CUBE_SHADOW)E=k9(x$);else E=l$;for(let Z=0;Z!==$;++Z)W.setTextureCube(Q[Z]||E,K[Z])}function WG(J,Q,W){let H=this.cache,$=Q.length,K=M9(W,$);if(!S1(H,K))J.uniform1iv(this.addr,K),j1(H,K);for(let E=0;E!==$;++E)W.setTexture2DArray(Q[E]||g$,K[E])}function HG(J){switch(J){case 5126:return xX;case 35664:return gX;case 35665:return pX;case 35666:return lX;case 35674:return mX;case 35675:return dX;case 35676:return uX;case 5124:case 35670:return cX;case 35667:case 35671:return nX;case 35668:case 35672:return sX;case 35669:case 35673:return iX;case 5125:return oX;case 36294:return aX;case 36295:return rX;case 36296:return tX;case 35678:case 36198:case 36298:case 36306:case 35682:return eX;case 35679:case 36299:case 36307:return JG;case 35680:case 36300:case 36308:case 36293:return QG;case 36289:case 36303:case 36311:case 36292:return WG}}class m${constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.setValue=bX(Q.type)}}class d${constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=HG(Q.type)}}class u${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,W){let H=this.seq;for(let $=0,K=H.length;$!==K;++$){let E=H[$];E.setValue(J,Q[E.id],W)}}}var gQ=/(\w+)(\])?(\[|\.)?/g;function k$(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function $G(J,Q,W){let H=J.name,$=H.length;gQ.lastIndex=0;while(!0){let K=gQ.exec(H),E=gQ.lastIndex,Z=K[1],Y=K[2]==="]",U=K[3];if(Y)Z=Z|0;if(U===void 0||U==="["&&E+2===$){k$(W,U===void 0?new m$(Z,J,Q):new d$(Z,J,Q));break}else{let N=W.map[Z];if(N===void 0)N=new u$(Z),k$(W,N);W=N}}}class t7{constructor(J,Q){this.seq=[],this.map={};let W=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<W;++K){let E=J.getActiveUniform(Q,K),Z=J.getUniformLocation(Q,E.name);$G(E,Z,this)}let H=[],$=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)H.push(K);else $.push(K);if(H.length>0)this.seq=H.concat($)}setValue(J,Q,W,H){let $=this.map[Q];if($!==void 0)$.setValue(J,W,H)}setOptional(J,Q,W){let H=Q[W];if(H!==void 0)this.setValue(J,W,H)}static upload(J,Q,W,H){for(let $=0,K=Q.length;$!==K;++$){let E=Q[$],Z=W[E.id];if(Z.needsUpdate!==!1)E.setValue(J,Z.value,H)}}static seqWithValue(J,Q){let W=[];for(let H=0,$=J.length;H!==$;++H){let K=J[H];if(K.id in Q)W.push(K)}return W}}function L$(J,Q,W){let H=J.createShader(Q);return J.shaderSource(H,W),J.compileShader(H),H}var KG=37297,EG=0;function ZG(J,Q){let W=J.split(`
`),H=[],$=Math.max(Q-6,0),K=Math.min(Q+6,W.length);for(let E=$;E<K;E++){let Z=E+1;H.push(`${Z===Q?">":" "} ${Z}: ${W[E]}`)}return H.join(`
`)}var V$=new u0;function YG(J){H1._getMatrix(V$,H1.workingColorSpace,J);let Q=`mat3( ${V$.elements.map((W)=>W.toFixed(4))} )`;switch(H1.getTransfer(J)){case WQ:return[Q,"LinearTransferOETF"];case M1:return[Q,"sRGBTransferOETF"];default:return l0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function B$(J,Q,W){let H=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(H&&K==="")return"";let E=/ERROR: 0:(\d+)/.exec(K);if(E){let Z=parseInt(E[1]);return W.toUpperCase()+`

`+K+`

`+ZG(J.getShaderSource(Q),Z)}else return K}function UG(J,Q){let W=YG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${W[1]}( vec4( ${W[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XG={[GJ]:"Linear",[NJ]:"Reinhard",[RJ]:"Cineon",[FJ]:"ACESFilmic",[qJ]:"AgX",[y7]:"Neutral",[DJ]:"Custom"};function GG(J,Q){let W=XG[Q];if(W===void 0)return l0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+W+"ToneMapping( color ); }"}var D9=new y;function NG(){H1.getLuminanceCoefficients(D9);let J=D9.x.toFixed(4),Q=D9.y.toFixed(4),W=D9.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${W} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function RG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(r7).join(`
`)}function FG(J){let Q=[];for(let W in J){let H=J[W];if(H===!1)continue;Q.push("#define "+W+" "+H)}return Q.join(`
`)}function DG(J,Q){let W={},H=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<H;$++){let K=J.getActiveAttrib(Q,$),E=K.name,Z=1;if(K.type===J.FLOAT_MAT2)Z=2;if(K.type===J.FLOAT_MAT3)Z=3;if(K.type===J.FLOAT_MAT4)Z=4;W[E]={type:K.type,location:J.getAttribLocation(Q,E),locationSize:Z}}return W}function r7(J){return J!==""}function w$(J,Q){let W=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,W).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function I$(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var qG=/^[ \t]*#include +<([\w\d./]+)>/gm;function lQ(J){return J.replace(qG,OG)}function OG(J,Q){let W=a0[Q];if(W===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return lQ(W)}var MG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z$(J){return J.replace(MG,kG)}function kG(J,Q,W,H){let $="";for(let K=parseInt(Q);K<parseInt(W);K++)$+=H.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return $}function P$(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var LG={[I8]:"SHADOWMAP_TYPE_PCF",[$7]:"SHADOWMAP_TYPE_VSM"};function VG(J){return LG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BG={[$8]:"ENVMAP_MODE_REFRACTION"};function wG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return BG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IG={[_H]:"ENVMAP_BLENDING_MULTIPLY",[SH]:"ENVMAP_BLENDING_MIX",[jH]:"ENVMAP_BLENDING_ADD"};function zG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return IG[J.combine]||"ENVMAP_BLENDING_NONE"}function PG(J,Q,W,H){let $=J.getContext(),K=W.defines,E=W.vertexShader,Z=W.fragmentShader,Y=VG(W),U=W.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",X=wG(W),N=zG(W),G=RG(W),F=FG(K),O=$.createProgram(),L,D,q=W.glslVersion?"#version "+W.glslVersion+`
`:"";if(W.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F].filter(r7).join(`
`),L.length>0)L+=`
`;if(D=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F].filter(r7).join(`
`),D.length>0)D+=`
`}else L=[P$(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F,W.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",W.batching?"#define USE_BATCHING":"",W.batchingColor?"#define USE_BATCHING_COLOR":"",W.instancing?"#define USE_INSTANCING":"",W.instancingColor?"#define USE_INSTANCING_COLOR":"",W.instancingMorph?"#define USE_INSTANCING_MORPH":"",W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.map?"#define USE_MAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+X:"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.displacementMap?"#define USE_DISPLACEMENTMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.mapUv?"#define MAP_UV "+W.mapUv:"",W.alphaMapUv?"#define ALPHAMAP_UV "+W.alphaMapUv:"",W.lightMapUv?"#define LIGHTMAP_UV "+W.lightMapUv:"",W.aoMapUv?"#define AOMAP_UV "+W.aoMapUv:"",W.emissiveMapUv?"#define EMISSIVEMAP_UV "+W.emissiveMapUv:"",W.bumpMapUv?"#define BUMPMAP_UV "+W.bumpMapUv:"",W.normalMapUv?"#define NORMALMAP_UV "+W.normalMapUv:"",W.displacementMapUv?"#define DISPLACEMENTMAP_UV "+W.displacementMapUv:"",W.metalnessMapUv?"#define METALNESSMAP_UV "+W.metalnessMapUv:"",W.roughnessMapUv?"#define ROUGHNESSMAP_UV "+W.roughnessMapUv:"",W.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+W.anisotropyMapUv:"",W.clearcoatMapUv?"#define CLEARCOATMAP_UV "+W.clearcoatMapUv:"",W.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+W.clearcoatNormalMapUv:"",W.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+W.clearcoatRoughnessMapUv:"",W.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+W.diffuseRoughnessMapUv:"",W.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+W.iridescenceMapUv:"",W.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+W.iridescenceThicknessMapUv:"",W.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+W.sheenColorMapUv:"",W.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+W.sheenRoughnessMapUv:"",W.specularMapUv?"#define SPECULARMAP_UV "+W.specularMapUv:"",W.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+W.specularColorMapUv:"",W.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+W.specularIntensityMapUv:"",W.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+W.transmissionMapUv:"",W.thicknessMapUv?"#define THICKNESSMAP_UV "+W.thicknessMapUv:"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexNormals?"#define HAS_NORMAL":"",W.vertexColors?"#define USE_COLOR":"",W.vertexAlphas?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.flatShading?"#define FLAT_SHADED":"",W.skinning?"#define USE_SKINNING":"",W.morphTargets?"#define USE_MORPHTARGETS":"",W.morphNormals&&W.flatShading===!1?"#define USE_MORPHNORMALS":"",W.morphColors?"#define USE_MORPHCOLORS":"",W.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+W.morphTextureStride:"",W.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+W.morphTargetsCount:"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+Y:"",W.sizeAttenuation?"#define USE_SIZEATTENUATION":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(r7).join(`
`),D=[P$(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F,W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",W.map?"#define USE_MAP":"",W.matcap?"#define USE_MATCAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+U:"",W.envMap?"#define "+X:"",W.envMap?"#define "+N:"",W.envMapPMREM?"#define ENVMAP_MAX_LOD "+W.envMapMaxLod+".0":"",W.envMapPMREM?"#define ENVMAP_SIZE "+W.envMapSize+".0":"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoat?"#define USE_CLEARCOAT":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.dispersion?"#define USE_DISPERSION":"",W.retroreflection?"#define USE_RETROREFLECTION":"",W.iridescence?"#define USE_IRIDESCENCE":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaTest?"#define USE_ALPHATEST":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.sheen?"#define USE_SHEEN":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexColors||W.instancingColor?"#define USE_COLOR":"",W.vertexAlphas||W.batchingColor?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.gradientMap?"#define USE_GRADIENTMAP":"",W.flatShading?"#define FLAT_SHADED":"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+Y:"",W.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",W.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",W.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",W.toneMapping!==T6?"#define TONE_MAPPING":"",W.toneMapping!==T6?a0.tonemapping_pars_fragment:"",W.toneMapping!==T6?GG("toneMapping",W.toneMapping):"",W.dithering?"#define DITHERING":"",W.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,UG("linearToOutputTexel",W.outputColorSpace),NG(),W.useDepthPacking?"#define DEPTH_PACKING "+W.depthPacking:"",`
`].filter(r7).join(`
`);if(E=lQ(E),E=w$(E,W),E=I$(E,W),Z=lQ(Z),Z=w$(Z,W),Z=I$(Z,W),E=z$(E),Z=z$(Z),W.isRawShaderMaterial!==!0)q=`#version 300 es
`,L=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,D=["#define varying in",W.glslVersion===EQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",W.glslVersion===EQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let z=q+L+E,P=q+D+Z,B=L$($,$.VERTEX_SHADER,z),w=L$($,$.FRAGMENT_SHADER,P);if($.attachShader(O,B),$.attachShader(O,w),W.index0AttributeName!==void 0)$.bindAttribLocation(O,0,W.index0AttributeName);else if(W.hasPositionAttribute===!0)$.bindAttribLocation(O,0,"position");$.linkProgram(O);function I(v){if(J.debug.checkShaderErrors){let _=$.getProgramInfoLog(O)||"",g=$.getShaderInfoLog(B)||"",S=$.getShaderInfoLog(w)||"",h=_.trim(),m=g.trim(),n=S.trim(),b=!0,a=!0;if($.getProgramParameter(O,$.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,O,B,w);else{let u=B$($,B,"vertex"),i=B$($,w,"fragment");x0("WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(O,$.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+h+`
`+u+`
`+i)}else if(h!=="")l0("WebGLProgram: Program Info Log:",h);else if(m===""||n==="")a=!1;if(a)v.diagnostics={runnable:b,programLog:h,vertexShader:{log:m,prefix:L},fragmentShader:{log:n,prefix:D}}}$.deleteShader(B),$.deleteShader(w),R=new t7($,O),V=DG($,O)}let R;this.getUniforms=function(){if(R===void 0)I(this);return R};let V;this.getAttributes=function(){if(V===void 0)I(this);return V};let A=W.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=$.getProgramParameter(O,KG);return A},this.destroy=function(){H.releaseStatesOfProgram(this),$.deleteProgram(O),this.program=void 0},this.type=W.shaderType,this.name=W.shaderName,this.id=EG++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=B,this.fragmentShader=w,this}var CG=0;class c${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,W){let H=this._getShaderCacheForMaterial(J);if(H.has(Q)===!1)H.add(Q),Q.usedTimes++;if(H.has(W)===!1)H.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let W of Q)if(W.usedTimes--,W.usedTimes===0)this.shaderCache.delete(W.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,W=Q.get(J);if(W===void 0)W=new Set,Q.set(J,W);return W}_getShaderStage(J){let Q=this.shaderCache,W=Q.get(J);if(W===void 0)W=new n$(J),Q.set(J,W);return W}}class n${constructor(J){this.id=CG++,this.code=J,this.usedTimes=0}}function TG(J){return J===A8||J===s5||J===i5}function AG(J,Q,W,H,$,K){let E=new l7,Z=new c$,Y=new Set,U=[],X=new Map,N=H.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(R){if(Y.add(R),R===0)return"uv";return`uv${R}`}function O(R,V,A,v,_,g){let S=v.fog,h=_.geometry,m=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?v.environment:null,n=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,b=Q.get(R.envMap||m,n),a=G[R.type],u=H.precision;if(R.precision!==null){if(u=H.getMaxPrecision(R.precision),u!==R.precision)l0("WebGLProgram.getParameters:",R.precision,"not supported, using",u,"instead.")}let i=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,L0=i!==void 0?i.length:0,F0=0;if(h.morphAttributes.position!==void 0)F0=1;if(h.morphAttributes.normal!==void 0)F0=2;if(h.morphAttributes.color!==void 0)F0=3;let r,W0,w0,f0;if(a){let q0=j6[a];r=q0.vertexShader,W0=q0.fragmentShader}else{r=R.vertexShader,W0=R.fragmentShader;let q0=Z.getVertexShaderStage(R),t0=Z.getFragmentShaderStage(R);Z.update(R,q0,t0),w0=q0.id,f0=t0.id}let j0=J.getRenderTarget(),V0=J.state.buffers.depth.getReversed(),K1=_.isInstancedMesh===!0,i0=_.isBatchedMesh===!0,b0=!!R.map,$1=!!R.matcap,e=!!b,$0=e&&b.isPMREMTexture===!0,E0=!!R.aoMap,B0=!!R.lightMap,I0=!!R.bumpMap&&R.wireframe===!1,h0=!!R.normalMap,_0=!!R.displacementMap,J1=!!R.emissiveMap,r0=!!R.metalnessMap,G1=!!R.roughnessMap,f=R.anisotropy>0,T1=R.clearcoat>0,n0=R.diffuseRoughness>0,I1=R.dispersion>0,X0=R.retroreflectivity>0,F1=R.iridescence>0,g0=R.sheen>0,d0=R.transmission>0,A1=f&&!!R.anisotropyMap,C=T1&&!!R.clearcoatMap,M=T1&&!!R.clearcoatNormalMap,x=T1&&!!R.clearcoatRoughnessMap,Q0=n0&&!!R.diffuseRoughnessMap,t=F1&&!!R.iridescenceMap,K0=F1&&!!R.iridescenceThicknessMap,G0=g0&&!!R.sheenColorMap,c=g0&&!!R.sheenRoughnessMap,o=!!R.specularMap,U0=!!R.specularColorMap,v0=!!R.specularIntensityMap,T=d0&&!!R.transmissionMap,s=d0&&!!R.thicknessMap,J0=!!R.gradientMap,H0=!!R.alphaMap,D0=R.alphaTest>0,M0=!!R.alphaHash,z0=!!R.extensions,Z0=T6;if(R.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)Z0=J.toneMapping}let s0=$0?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,A0={shaderID:a,shaderType:R.type,shaderName:R.name,vertexShader:r,fragmentShader:W0,defines:R.defines,customVertexShaderID:w0,customFragmentShaderID:f0,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:u,batching:i0,batchingColor:i0&&_._colorsTexture!==null,instancing:K1,instancingColor:K1&&_.instanceColor!==null,instancingMorph:K1&&_.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:H1.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:b0,matcap:$1,envMap:e,envMapMode:e&&b.mapping,envMapPMREM:$0,envMapMaxLod:$0?s0.length-1:null,envMapSize:$0?s0[0].width:null,aoMap:E0,lightMap:B0,bumpMap:I0,normalMap:h0,displacementMap:_0,emissiveMap:J1,normalMapObjectSpace:h0&&R.normalMapType===mH,normalMapTangentSpace:h0&&R.normalMapType===JQ,packedNormalMap:h0&&R.normalMapType===JQ&&TG(R.normalMap.format),metalnessMap:r0,roughnessMap:G1,anisotropy:f,anisotropyMap:A1,clearcoat:T1,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:x,diffuseRoughness:n0,diffuseRoughnessMap:Q0,dispersion:I1,retroreflection:X0,iridescence:F1,iridescenceMap:t,iridescenceThicknessMap:K0,sheen:g0,sheenColorMap:G0,sheenRoughnessMap:c,specularMap:o,specularColorMap:U0,specularIntensityMap:v0,transmission:d0,transmissionMap:T,thicknessMap:s,gradientMap:J0,opaque:R.transparent===!1&&R.blending===v7&&R.alphaToCoverage===!1,alphaMap:H0,alphaTest:D0,alphaHash:M0,combine:R.combine,mapUv:b0&&F(R.map.channel),aoMapUv:E0&&F(R.aoMap.channel),lightMapUv:B0&&F(R.lightMap.channel),bumpMapUv:I0&&F(R.bumpMap.channel),normalMapUv:h0&&F(R.normalMap.channel),displacementMapUv:_0&&F(R.displacementMap.channel),emissiveMapUv:J1&&F(R.emissiveMap.channel),metalnessMapUv:r0&&F(R.metalnessMap.channel),roughnessMapUv:G1&&F(R.roughnessMap.channel),anisotropyMapUv:A1&&F(R.anisotropyMap.channel),clearcoatMapUv:C&&F(R.clearcoatMap.channel),clearcoatNormalMapUv:M&&F(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:x&&F(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q0&&F(R.diffuseRoughnessMap.channel),iridescenceMapUv:t&&F(R.iridescenceMap.channel),iridescenceThicknessMapUv:K0&&F(R.iridescenceThicknessMap.channel),sheenColorMapUv:G0&&F(R.sheenColorMap.channel),sheenRoughnessMapUv:c&&F(R.sheenRoughnessMap.channel),specularMapUv:o&&F(R.specularMap.channel),specularColorMapUv:U0&&F(R.specularColorMap.channel),specularIntensityMapUv:v0&&F(R.specularIntensityMap.channel),transmissionMapUv:T&&F(R.transmissionMap.channel),thicknessMapUv:s&&F(R.thicknessMap.channel),alphaMapUv:H0&&F(R.alphaMap.channel),vertexTangents:!!h.attributes.tangent&&(h0||f),vertexNormals:!!h.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!h.attributes.color&&h.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!h.attributes.uv&&(b0||H0),fog:!!S,useFog:R.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||h.attributes.normal===void 0&&h0===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:V0,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:h.attributes.position!==void 0,morphTargets:h.morphAttributes.position!==void 0,morphNormals:h.morphAttributes.normal!==void 0,morphColors:h.morphAttributes.color!==void 0,morphTargetsCount:L0,morphTextureStride:F0,numSunLights:V.sun.length,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numSunLightShadows:V.sunShadowMap.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter((q0)=>q0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:R.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:Z0,decodeVideoTexture:b0&&R.map.isVideoTexture===!0&&H1.getTransfer(R.map.colorSpace)===M1,decodeVideoTextureEmissive:J1&&R.emissiveMap.isVideoTexture===!0&&H1.getTransfer(R.emissiveMap.colorSpace)===M1,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===c1,flipSided:R.side===s1,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:z0&&R.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z0&&R.extensions.multiDraw===!0||i0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return A0.vertexUv1s=Y.has(1),A0.vertexUv2s=Y.has(2),A0.vertexUv3s=Y.has(3),Y.clear(),A0}function L(R){let V=[];if(R.shaderID)V.push(R.shaderID);else V.push(R.customVertexShaderID),V.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let A in R.defines)V.push(A),V.push(R.defines[A]);if(R.isRawShaderMaterial===!1)D(V,R),q(V,R);return V.push(R.customProgramCacheKey),V.join()}function D(R,V){R.push(V.precision),R.push(V.outputColorSpace),R.push(V.envMapMode),R.push(V.envMapPMREM),R.push(V.envMapMaxLod),R.push(V.envMapSize),R.push(V.mapUv),R.push(V.alphaMapUv),R.push(V.lightMapUv),R.push(V.aoMapUv),R.push(V.bumpMapUv),R.push(V.normalMapUv),R.push(V.displacementMapUv),R.push(V.emissiveMapUv),R.push(V.metalnessMapUv),R.push(V.roughnessMapUv),R.push(V.anisotropyMapUv),R.push(V.clearcoatMapUv),R.push(V.clearcoatNormalMapUv),R.push(V.clearcoatRoughnessMapUv),R.push(V.diffuseRoughnessMapUv),R.push(V.iridescenceMapUv),R.push(V.iridescenceThicknessMapUv),R.push(V.sheenColorMapUv),R.push(V.sheenRoughnessMapUv),R.push(V.specularMapUv),R.push(V.specularColorMapUv),R.push(V.specularIntensityMapUv),R.push(V.transmissionMapUv),R.push(V.thicknessMapUv),R.push(V.combine),R.push(V.fogExp2),R.push(V.sizeAttenuation),R.push(V.morphTargetsCount),R.push(V.numSunLights),R.push(V.numDirLights),R.push(V.numPointLights),R.push(V.numSpotLights),R.push(V.numSpotLightMaps),R.push(V.numHemiLights),R.push(V.numRectAreaLights),R.push(V.numSunLightShadows),R.push(V.numDirLightShadows),R.push(V.numPointLightShadows),R.push(V.numSpotLightShadows),R.push(V.numSpotLightShadowsWithMaps),R.push(V.numLightProbeGrids),R.push(V.shadowMapType),R.push(V.toneMapping),R.push(V.numClippingPlanes),R.push(V.numClipIntersection),R.push(V.depthPacking)}function q(R,V){if(E.disableAll(),V.instancing)E.enable(0);if(V.instancingColor)E.enable(1);if(V.instancingMorph)E.enable(2);if(V.matcap)E.enable(3);if(V.envMap)E.enable(4);if(V.normalMapObjectSpace)E.enable(5);if(V.normalMapTangentSpace)E.enable(6);if(V.clearcoat)E.enable(7);if(V.iridescence)E.enable(8);if(V.alphaTest)E.enable(9);if(V.vertexColors)E.enable(10);if(V.vertexAlphas)E.enable(11);if(V.vertexUv1s)E.enable(12);if(V.vertexUv2s)E.enable(13);if(V.vertexUv3s)E.enable(14);if(V.vertexTangents)E.enable(15);if(V.anisotropy)E.enable(16);if(V.alphaHash)E.enable(17);if(V.batching)E.enable(18);if(V.dispersion)E.enable(19);if(V.retroreflection)E.enable(24);if(V.diffuseRoughness)E.enable(25);if(V.batchingColor)E.enable(20);if(V.gradientMap)E.enable(21);if(V.packedNormalMap)E.enable(22);if(V.vertexNormals)E.enable(23);if(R.push(E.mask),E.disableAll(),V.fog)E.enable(0);if(V.useFog)E.enable(1);if(V.flatShading)E.enable(2);if(V.logarithmicDepthBuffer)E.enable(3);if(V.reversedDepthBuffer)E.enable(4);if(V.skinning)E.enable(5);if(V.morphTargets)E.enable(6);if(V.morphNormals)E.enable(7);if(V.morphColors)E.enable(8);if(V.premultipliedAlpha)E.enable(9);if(V.shadowMapEnabled)E.enable(10);if(V.doubleSided)E.enable(11);if(V.flipSided)E.enable(12);if(V.useDepthPacking)E.enable(13);if(V.dithering)E.enable(14);if(V.transmission)E.enable(15);if(V.sheen)E.enable(16);if(V.opaque)E.enable(17);if(V.pointsUvs)E.enable(18);if(V.decodeVideoTexture)E.enable(19);if(V.decodeVideoTextureEmissive)E.enable(20);if(V.alphaToCoverage)E.enable(21);if(V.numLightProbeGrids>0)E.enable(22);if(V.hasPositionAttribute)E.enable(23);R.push(E.mask)}function z(R){let V=G[R.type],A;if(V){let v=j6[V];A=$$.clone(v.uniforms)}else A=R.uniforms;return A}function P(R,V){let A=X.get(V);if(A!==void 0)++A.usedTimes;else A=new PG(J,V,R,$),U.push(A),X.set(V,A);return A}function B(R){if(--R.usedTimes===0){let V=U.indexOf(R);U[V]=U[U.length-1],U.pop(),X.delete(R.cacheKey),R.destroy()}}function w(R){Z.remove(R)}function I(){Z.dispose()}return{getParameters:O,getProgramCacheKey:L,getUniforms:z,acquireProgram:P,releaseProgram:B,releaseShaderCache:w,programs:U,dispose:I}}function _G(){let J=new WeakMap;function Q(E){return J.has(E)}function W(E){let Z=J.get(E);if(Z===void 0)Z={},J.set(E,Z);return Z}function H(E){J.delete(E)}function $(E,Z,Y){J.get(E)[Z]=Y}function K(){J=new WeakMap}return{has:Q,get:W,remove:H,update:$,dispose:K}}function SG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function C$(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function T$(){let J=[],Q=0,W=[],H=[],$=[];function K(){Q=0,W.length=0,H.length=0,$.length=0}function E(G){let F=0;if(G.isInstancedMesh)F+=2;if(G.isSkinnedMesh)F+=1;return F}function Z(G,F,O,L,D,q){let z=J[Q];if(z===void 0)z={id:G.id,object:G,geometry:F,material:O,materialVariant:E(G),groupOrder:L,renderOrder:G.renderOrder,z:D,group:q},J[Q]=z;else z.id=G.id,z.object=G,z.geometry=F,z.material=O,z.materialVariant=E(G),z.groupOrder=L,z.renderOrder=G.renderOrder,z.z=D,z.group=q;return Q++,z}function Y(G,F,O,L,D,q,z){if(z.reversedDepth===!0)D=-D;let P=Z(G,F,O,L,D,q);if(O.transmission>0)H.push(P);else if(O.transparent===!0)$.push(P);else W.push(P)}function U(G,F,O,L,D,q){let z=Z(G,F,O,L,D,q);if(O.transmission>0)H.unshift(z);else if(O.transparent===!0)$.unshift(z);else W.unshift(z)}function X(G,F){if(W.length>1)W.sort(G||SG);if(H.length>1)H.sort(F||C$);if($.length>1)$.sort(F||C$)}function N(){for(let G=Q,F=J.length;G<F;G++){let O=J[G];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:W,transmissive:H,transparent:$,init:K,push:Y,unshift:U,finish:N,sort:X}}function jG(){let J=new WeakMap;function Q(H,$){let K=J.get(H),E;if(K===void 0)E=new T$,J.set(H,[E]);else if($>=K.length)E=new T$,K.push(E);else E=K[$];return E}function W(){J=new WeakMap}return{get:Q,dispose:W}}function fG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={direction:new y,color:new o0};break;case"SpotLight":W={position:new y,direction:new y,color:new o0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":W={position:new y,color:new o0,distance:0,decay:0};break;case"HemisphereLight":W={direction:new y,skyColor:new o0,groundColor:new o0};break;case"RectAreaLight":W={color:new o0,position:new y,halfWidth:new y,halfHeight:new y};break}return J[Q.id]=W,W}}}function hG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y0};break;case"SpotLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y0};break;case"PointLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=W,W}}}var vG=0;function yG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function bG(J){let Q=new fG,W=hG(),H={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},$=new y,K=new X1,E=new X1;function Z(U){let X=0,N=0,G=0,F=0,O=0,L=0,D=0,q=0,z=0,P=0,B=0,w=0,I=0,R=0,V=0,A=0;U.sort(yG);for(let _=0,g=U.length;_<g;_++){let S=U[_],h=S.color,m=S.intensity,n=S.distance,b=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===A8)b=S.shadow.map.texture;else b=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)X+=h.r*m,N+=h.g*m,G+=h.b*m;else if(S.isSunLight){let a=Q.get(S);if(a.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let u=S.shadow,i=W.get(S);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize.copy(u.mapSize).multiply(u.getFrameExtents()),H.sunShadow[O]=i,H.sunShadowMap[O]=b;let L0=u.getViewportCount();for(let F0=0;F0<L0;F0++)H.sunShadowMatrix[L+F0]=u.getMatrix(F0),H.sunShadowCascade[L+F0]=u._cascadeData[F0];L+=L0,O++}H.sun[F]=a,F++}else if(S.isDirectionalLight){let a=Q.get(S);if(a.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let u=S.shadow,i=W.get(S);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize=u.mapSize,H.directionalShadow[D]=i,H.directionalShadowMap[D]=b,H.directionalShadowMatrix[D]=S.shadow.matrix,w++}H.directional[D]=a,D++}else if(S.isSpotLight){let a=Q.get(S);a.position.setFromMatrixPosition(S.matrixWorld),a.color.copy(h).multiplyScalar(m),a.distance=n,a.coneCos=Math.cos(S.angle),a.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),a.decay=S.decay,H.spot[z]=a;let u=S.shadow;if(S.map){if(H.spotLightMap[V]=S.map,V++,u.updateMatrices(S),S.castShadow)A++}if(H.spotLightMatrix[z]=u.matrix,S.castShadow){let i=W.get(S);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize=u.mapSize,H.spotShadow[z]=i,H.spotShadowMap[z]=b,R++}z++}else if(S.isRectAreaLight){let a=Q.get(S);a.color.copy(h).multiplyScalar(m),a.halfWidth.set(S.width*0.5,0,0),a.halfHeight.set(0,S.height*0.5,0),H.rectArea[P]=a,P++}else if(S.isPointLight){let a=Q.get(S);if(a.color.copy(S.color).multiplyScalar(S.intensity),a.distance=S.distance,a.decay=S.decay,S.castShadow){let u=S.shadow,i=W.get(S);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize=u.mapSize,i.shadowCameraNear=u.camera.near,i.shadowCameraFar=u.camera.far,H.pointShadow[q]=i,H.pointShadowMap[q]=b,H.pointShadowMatrix[q]=S.shadow.matrix,I++}H.point[q]=a,q++}else if(S.isHemisphereLight){let a=Q.get(S);a.skyColor.copy(S.color).multiplyScalar(m),a.groundColor.copy(S.groundColor).multiplyScalar(m),H.hemi[B]=a,B++}}if(P>0)if(J.has("OES_texture_float_linear")===!0)H.rectAreaLTC1=O0.LTC_FLOAT_1,H.rectAreaLTC2=O0.LTC_FLOAT_2;else H.rectAreaLTC1=O0.LTC_HALF_1,H.rectAreaLTC2=O0.LTC_HALF_2;H.ambient[0]=X,H.ambient[1]=N,H.ambient[2]=G;let v=H.hash;if(v.sunLength!==F||v.directionalLength!==D||v.pointLength!==q||v.spotLength!==z||v.rectAreaLength!==P||v.hemiLength!==B||v.numSunShadows!==O||v.numDirectionalShadows!==w||v.numPointShadows!==I||v.numSpotShadows!==R||v.numSpotMaps!==V)H.sun.length=F,H.directional.length=D,H.spot.length=z,H.rectArea.length=P,H.point.length=q,H.hemi.length=B,H.sunShadow.length=O,H.sunShadowMap.length=O,H.sunShadowMatrix.length=L,H.sunShadowCascade.length=L,H.directionalShadow.length=w,H.directionalShadowMap.length=w,H.directionalShadowMatrix.length=w,H.pointShadow.length=I,H.pointShadowMap.length=I,H.pointShadowMatrix.length=I,H.spotShadow.length=R,H.spotShadowMap.length=R,H.spotLightMatrix.length=R+V-A,H.spotLightMap.length=V,H.numSpotLightShadowsWithMaps=A,v.sunLength=F,v.directionalLength=D,v.pointLength=q,v.spotLength=z,v.rectAreaLength=P,v.hemiLength=B,v.numSunShadows=O,v.numDirectionalShadows=w,v.numPointShadows=I,v.numSpotShadows=R,v.numSpotMaps=V,H.version=vG++}function Y(U,X){let N=0,G=0,F=0,O=0,L=0,D=0,q=X.matrixWorldInverse;for(let z=0,P=U.length;z<P;z++){let B=U[z];if(B.isSunLight){let w=H.sun[N];w.direction.setFromMatrixPosition(B.matrixWorld),w.direction.transformDirection(q),N++}else if(B.isDirectionalLight){let w=H.directional[G];w.direction.setFromMatrixPosition(B.matrixWorld),$.setFromMatrixPosition(B.target.matrixWorld),w.direction.sub($),w.direction.transformDirection(q),G++}else if(B.isSpotLight){let w=H.spot[O];w.position.setFromMatrixPosition(B.matrixWorld),w.position.applyMatrix4(q),w.direction.setFromMatrixPosition(B.matrixWorld),$.setFromMatrixPosition(B.target.matrixWorld),w.direction.sub($),w.direction.transformDirection(q),O++}else if(B.isRectAreaLight){let w=H.rectArea[L];w.position.setFromMatrixPosition(B.matrixWorld),w.position.applyMatrix4(q),E.identity(),K.copy(B.matrixWorld),K.premultiply(q),E.extractRotation(K),w.halfWidth.set(B.width*0.5,0,0),w.halfHeight.set(0,B.height*0.5,0),w.halfWidth.applyMatrix4(E),w.halfHeight.applyMatrix4(E),L++}else if(B.isPointLight){let w=H.point[F];w.position.setFromMatrixPosition(B.matrixWorld),w.position.applyMatrix4(q),F++}else if(B.isHemisphereLight){let w=H.hemi[D];w.direction.setFromMatrixPosition(B.matrixWorld),w.direction.transformDirection(q),D++}}}return{setup:Z,setupView:Y,state:H}}function A$(J){let Q=new bG(J),W=[],H=[],$=[];function K(N){X.camera=N,W.length=0,H.length=0,$.length=0}function E(N){if(N.isLightProbeGrid)$.push(N);else W.push(N)}function Z(N){H.push(N)}function Y(){Q.setup(W),$.sort((N,G)=>N.priority-G.priority||N.id-G.id)}function U(N){Q.setupView(W,N)}let X={lightsArray:W,shadowsArray:H,lightProbeGridArray:$,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:X,setupLights:Y,setupLightsView:U,pushLight:E,pushShadow:Z}}function xG(J){let Q=new WeakMap;function W($,K=0){let E=Q.get($),Z;if(E===void 0)Z=new A$(J),Q.set($,[Z]);else if(K>=E.length)Z=new A$(J),E.push(Z);else Z=E[K];return Z}function H(){Q=new WeakMap}return{get:W,dispose:H}}var gG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pG=`uniform sampler2D shadow_pass;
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
}`,lG=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],mG=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],_$=new X1,a7=new y,pQ=new y;function dG(J,Q,W){let H=new V8,$=new Y0,K=new Y0,E=new L1,Z=new VQ,Y=new BQ,U={},X=W.maxTextureSize,N={[K7]:s1,[s1]:K7,[c1]:c1},G=new s6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y0},radius:{value:4}},vertexShader:gG,fragmentShader:pG}),F=G.clone();F.defines.HORIZONTAL_PASS=1;let O=new y1;O.setAttribute("position",new J6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new h1(O,G),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I8;let q=this.type;this.render=function(I,R,V){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(I.length===0)return;if(this.type===WH)l0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=I8;let A=J.getRenderTarget(),v=J.getActiveCubeFace(),_=J.getActiveMipmapLevel(),g=J.state;if(g.setBlending(z8),g.buffers.depth.getReversed()===!0)g.buffers.color.setClear(0,0,0,0);else g.buffers.color.setClear(1,1,1,1);g.buffers.depth.setTest(!0),g.setScissorTest(!1);let S=q!==this.type;if(S)R.traverse(function(h){if(h.material)if(Array.isArray(h.material))h.material.forEach((m)=>m.needsUpdate=!0);else h.material.needsUpdate=!0});for(let h=0,m=I.length;h<m;h++){let n=I[h],b=n.shadow;if(b===void 0){l0("WebGLShadowMap:",n,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;$.copy(b.mapSize);let a=b.getFrameExtents();if($.multiply(a),K.copy(b.mapSize),$.x>X||$.y>X){if($.x>X)K.x=Math.floor(X/a.x),$.x=K.x*a.x,b.mapSize.x=K.x;if($.y>X)K.y=Math.floor(X/a.y),$.y=K.y*a.y,b.mapSize.y=K.y}let u=J.state.buffers.depth.getReversed();if(b.camera._reversedDepth=u,b.map===null||S===!0){if(b.map!==null){if(b.map.depthTexture!==null)b.map.depthTexture.dispose(),b.map.depthTexture=null;b.map.dispose()}if(this.type===$7){if(n.isPointLight){l0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Y6($.x,$.y,{format:A8,type:A6,minFilter:E6,magFilter:E6,generateMipmaps:!1}),b.map.texture.name=n.name+".shadowMap",b.map.depthTexture=new Y8($.x,$.y,Z6),b.map.depthTexture.name=n.name+".shadowMapDepth",b.map.depthTexture.format=T8,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=W6,b.map.depthTexture.magFilter=W6}else{if(n.isPointLight)b.map=new O9($.x),b.map.depthTexture=new W9($.x,K8);else b.map=new Y6($.x,$.y),b.map.depthTexture=new Y8($.x,$.y,K8);if(b.map.depthTexture.name=n.name+".shadowMap",b.map.depthTexture.format=T8,this.type===I8)b.map.depthTexture.compareFunction=u?$Q:HQ,b.map.depthTexture.minFilter=E6,b.map.depthTexture.magFilter=E6;else b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=W6,b.map.depthTexture.magFilter=W6}b.camera.updateProjectionMatrix()}if(b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==$.x||b.map.height!==$.y))b.map.setSize($.x,$.y);let i=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();if(n.isPointLight!==!0)b.updateMatrices(n,V);let L0=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:V.layers;for(let F0=0;F0<i;F0++){let r=b.getCamera(F0);if(n.isPointLight){let{camera:W0,matrix:w0}=b,f0=n.distance||W0.far;if(f0!==W0.far)W0.far=f0,W0.updateProjectionMatrix();a7.setFromMatrixPosition(n.matrixWorld),W0.position.copy(a7),pQ.copy(W0.position),pQ.add(lG[F0]),W0.up.copy(mG[F0]),W0.lookAt(pQ),W0.updateMatrixWorld(),w0.makeTranslation(-a7.x,-a7.y,-a7.z),_$.multiplyMatrices(W0.projectionMatrix,W0.matrixWorldInverse),b._frustum.setFromProjectionMatrix(_$,W0.coordinateSystem,W0.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)J.setRenderTarget(b.map,F0),J.clear();else{if(F0===0)J.setRenderTarget(b.map),J.clear();let W0=b.getViewport(F0);E.set(K.x*W0.x,K.y*W0.y,K.x*W0.z,K.y*W0.w),g.viewport(E)}H=b.getFrustum(F0),B(R,V,r,n,L0,this.type)}if(b.isPointLightShadow!==!0&&this.type===$7)z(b,V);b.needsUpdate=!1}q=this.type,D.needsUpdate=!1,J.setRenderTarget(A,v,_)};function z(I,R){let V=Q.update(L);if(G.defines.VSM_SAMPLES!==I.blurSamples)G.defines.VSM_SAMPLES=I.blurSamples,F.defines.VSM_SAMPLES=I.blurSamples,G.needsUpdate=!0,F.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new Y6($.x,$.y,{format:A8,type:A6});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);G.uniforms.shadow_pass.value=I.map.depthTexture,G.uniforms.resolution.value.set(I.map.width,I.map.height),G.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(R,null,V,G,L,null),F.uniforms.shadow_pass.value=I.mapPass.texture,F.uniforms.resolution.value.set(I.map.width,I.map.height),F.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(R,null,V,F,L,null)}function P(I,R,V,A){let v=null,_=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(_!==void 0)v=_;else if(v=V.isPointLight===!0?Y:Z,J.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let g=v.uuid,S=R.uuid,h=U[g];if(h===void 0)h={},U[g]=h;let m=h[S];if(m===void 0)m=v.clone(),h[S]=m,R.addEventListener("dispose",w);v=m}if(v.visible=R.visible,v.wireframe=R.wireframe,A===$7)v.side=R.shadowSide!==null?R.shadowSide:R.side;else v.side=R.shadowSide!==null?R.shadowSide:N[R.side];if(v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,V.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let g=J.properties.get(v);g.light=V}return v}function B(I,R,V,A,v,_){if(I.visible===!1)return;if(I.layers.test(v)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&_===$7)&&(!I.frustumCulled||I.intersectsFrustum(H))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);let h=Q.update(I),m=I.material;if(Array.isArray(m)){let n=h.groups;for(let b=0,a=n.length;b<a;b++){let u=n[b],i=m[u.materialIndex];if(i&&i.visible){let L0=P(I,i,A,_);I.onBeforeShadow(J,I,R,V,h,L0,u),J.renderBufferDirect(V,null,h,L0,I,u),I.onAfterShadow(J,I,R,V,h,L0,u)}}}else if(m.visible){let n=P(I,m,A,_);I.onBeforeShadow(J,I,R,V,h,n,null),J.renderBufferDirect(V,null,h,n,I,null),I.onAfterShadow(J,I,R,V,h,n,null)}}}let S=I.children;for(let h=0,m=S.length;h<m;h++)B(S[h],R,V,A,v,_)}function w(I){I.target.removeEventListener("dispose",w);for(let V in U){let A=U[V],v=I.target.uuid;if(v in A)A[v].dispose(),delete A[v]}}}function uG(J,Q){function W(){let T=!1,s=new L1,J0=null,H0=new L1(0,0,0,0);return{setMask:function(D0){if(J0!==D0&&!T)J.colorMask(D0,D0,D0,D0),J0=D0},setLocked:function(D0){T=D0},setClear:function(D0,M0,z0,Z0,s0){if(s0===!0)D0*=Z0,M0*=Z0,z0*=Z0;if(s.set(D0,M0,z0,Z0),H0.equals(s)===!1)J.clearColor(D0,M0,z0,Z0),H0.copy(s)},reset:function(){T=!1,J0=null,H0.set(-1,0,0,0)}}}function H(){let T=!1,s=!1,J0=null,H0=null,D0=null;return{setReversed:function(M0){if(s!==M0){let z0=Q.get("EXT_clip_control");if(M0)z0.clipControlEXT(z0.LOWER_LEFT_EXT,z0.ZERO_TO_ONE_EXT);else z0.clipControlEXT(z0.LOWER_LEFT_EXT,z0.NEGATIVE_ONE_TO_ONE_EXT);s=M0;let Z0=D0;D0=null,this.setClear(Z0)}},getReversed:function(){return s},setTest:function(M0){if(M0)V0(J.DEPTH_TEST);else K1(J.DEPTH_TEST)},setMask:function(M0){if(J0!==M0&&!T)J.depthMask(M0),J0=M0},setFunc:function(M0){if(s)M0=rH[M0];if(H0!==M0){switch(M0){case wH:J.depthFunc(J.NEVER);break;case IH:J.depthFunc(J.ALWAYS);break;case zH:J.depthFunc(J.LESS);break;case XJ:J.depthFunc(J.LEQUAL);break;case PH:J.depthFunc(J.EQUAL);break;case CH:J.depthFunc(J.GEQUAL);break;case TH:J.depthFunc(J.GREATER);break;case AH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}H0=M0}},setLocked:function(M0){T=M0},setClear:function(M0){if(D0!==M0){if(D0=M0,s)M0=1-M0;J.clearDepth(M0)}},reset:function(){T=!1,J0=null,H0=null,D0=null,s=!1}}}function $(){let T=!1,s=null,J0=null,H0=null,D0=null,M0=null,z0=null,Z0=null,s0=null;return{setTest:function(A0){if(!T)if(A0)V0(J.STENCIL_TEST);else K1(J.STENCIL_TEST)},setMask:function(A0){if(s!==A0&&!T)J.stencilMask(A0),s=A0},setFunc:function(A0,q0,t0){if(J0!==A0||H0!==q0||D0!==t0)J.stencilFunc(A0,q0,t0),J0=A0,H0=q0,D0=t0},setOp:function(A0,q0,t0){if(M0!==A0||z0!==q0||Z0!==t0)J.stencilOp(A0,q0,t0),M0=A0,z0=q0,Z0=t0},setLocked:function(A0){T=A0},setClear:function(A0){if(s0!==A0)J.clearStencil(A0),s0=A0},reset:function(){T=!1,s=null,J0=null,H0=null,D0=null,M0=null,z0=null,Z0=null,s0=null}}}let K=new W,E=new H,Z=new $,Y={},U=new WeakMap,X={},N={},G={},F=new WeakMap,O=[],L=null,D=!1,q=null,z=null,P=null,B=null,w=null,I=null,R=null,V=new o0(0,0,0),A=0,v=!1,_=null,g=null,S=null,h=null,m=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,a=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(u)[1]),b=a>=1;else if(u.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),b=a>=2;let i=null,L0={},F0=J.getParameter(J.SCISSOR_BOX),r=J.getParameter(J.VIEWPORT),W0=new L1().fromArray(F0),w0=new L1().fromArray(r);function f0(T,s,J0,H0){let D0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(T,M0),J.texParameteri(T,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(T,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let z0=0;z0<J0;z0++)if(T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,H0,0,J.RGBA,J.UNSIGNED_BYTE,D0);else J.texImage2D(s+z0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,D0);return M0}let j0={};j0[J.TEXTURE_2D]=f0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=f0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=f0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=f0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),E.setClear(1),Z.setClear(0),V0(J.DEPTH_TEST),E.setFunc(XJ),h0(!1),_0(EJ),V0(J.CULL_FACE),B0(z8);function V0(T){if(X[T]!==!0)J.enable(T),X[T]=!0}function K1(T){if(X[T]!==!1)J.disable(T),X[T]=!1}function i0(T,s){if(T===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===s&&G[J.READ_FRAMEBUFFER]===s)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,s),G[J.DRAW_FRAMEBUFFER]=s,G[J.READ_FRAMEBUFFER]=s,!0}if(G[T]===s)return!1;return J.bindFramebuffer(T,s),G[T]=s,!0}function b0(T){if(T===J.FRAMEBUFFER)T=J.DRAW_FRAMEBUFFER;return G[T]||null}function $1(T,s){let J0=O,H0=!1;if(T){if(J0=F.get(s),J0===void 0)J0=[],F.set(s,J0);let D0=T.textures;if(J0.length!==D0.length||J0[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,z0=D0.length;M0<z0;M0++)J0[M0]=J.COLOR_ATTACHMENT0+M0;J0.length=D0.length,H0=!0}}else if(J0[0]!==J.BACK)J0[0]=J.BACK,H0=!0;if(H0)J.drawBuffers(J0)}function e(T){if(L!==T)return J.useProgram(T),L=T,!0;return!1}let $0={[E7]:J.FUNC_ADD,[$H]:J.FUNC_SUBTRACT,[KH]:J.FUNC_REVERSE_SUBTRACT};$0[EH]=J.MIN,$0[ZH]=J.MAX;let E0={[YH]:J.ZERO,[UH]:J.ONE,[XH]:J.SRC_COLOR,[NH]:J.SRC_ALPHA,[MH]:J.SRC_ALPHA_SATURATE,[qH]:J.DST_COLOR,[FH]:J.DST_ALPHA,[GH]:J.ONE_MINUS_SRC_COLOR,[RH]:J.ONE_MINUS_SRC_ALPHA,[OH]:J.ONE_MINUS_DST_COLOR,[DH]:J.ONE_MINUS_DST_ALPHA,[kH]:J.CONSTANT_COLOR,[LH]:J.ONE_MINUS_CONSTANT_COLOR,[VH]:J.CONSTANT_ALPHA,[BH]:J.ONE_MINUS_CONSTANT_ALPHA};function B0(T,s,J0,H0,D0,M0,z0,Z0,s0,A0){if(T===z8){if(D===!0)K1(J.BLEND),D=!1;return}if(D===!1)V0(J.BLEND),D=!0;if(T!==HH){if(T!==q||A0!==v){if(z!==E7||w!==E7)J.blendEquation(J.FUNC_ADD),z=E7,w=E7;if(A0)switch(T){case v7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case ZJ:J.blendFunc(J.ONE,J.ONE);break;case YJ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case UJ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:x0("WebGLState: Invalid blending: ",T);break}else switch(T){case v7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case ZJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case YJ:x0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case UJ:x0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:x0("WebGLState: Invalid blending: ",T);break}P=null,B=null,I=null,R=null,V.set(0,0,0),A=0,q=T,v=A0}return}if(D0=D0||s,M0=M0||J0,z0=z0||H0,s!==z||D0!==w)J.blendEquationSeparate($0[s],$0[D0]),z=s,w=D0;if(J0!==P||H0!==B||M0!==I||z0!==R)J.blendFuncSeparate(E0[J0],E0[H0],E0[M0],E0[z0]),P=J0,B=H0,I=M0,R=z0;if(Z0.equals(V)===!1||s0!==A)J.blendColor(Z0.r,Z0.g,Z0.b,s0),V.copy(Z0),A=s0;q=T,v=!1}function I0(T,s){T.side===c1?K1(J.CULL_FACE):V0(J.CULL_FACE);let J0=T.side===s1;if(s)J0=!J0;h0(J0),T.blending===v7&&T.transparent===!1?B0(z8):B0(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),E.setFunc(T.depthFunc),E.setTest(T.depthTest),E.setMask(T.depthWrite),K.setMask(T.colorWrite);let H0=T.stencilWrite;if(Z.setTest(H0),H0)Z.setMask(T.stencilWriteMask),Z.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),Z.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass);r0(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?V0(J.SAMPLE_ALPHA_TO_COVERAGE):K1(J.SAMPLE_ALPHA_TO_COVERAGE)}function h0(T){if(_!==T){if(T)J.frontFace(J.CW);else J.frontFace(J.CCW);_=T}}function _0(T){if(T!==JH){if(V0(J.CULL_FACE),T!==g)if(T===EJ)J.cullFace(J.BACK);else if(T===QH)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else K1(J.CULL_FACE);g=T}function J1(T){if(T!==S){if(b)J.lineWidth(T);S=T}}function r0(T,s,J0){if(T){if(V0(J.POLYGON_OFFSET_FILL),h!==s||m!==J0){if(h=s,m=J0,E.getReversed())s=-s,J0=-J0;J.polygonOffset(s,J0)}}else K1(J.POLYGON_OFFSET_FILL)}function G1(T){if(T)V0(J.SCISSOR_TEST);else K1(J.SCISSOR_TEST)}function f(T){if(T===void 0)T=J.TEXTURE0+n-1;if(i!==T)J.activeTexture(T),i=T}function T1(T,s,J0){if(J0===void 0)if(i===null)J0=J.TEXTURE0+n-1;else J0=i;let H0=L0[J0];if(H0===void 0)H0={type:void 0,texture:void 0},L0[J0]=H0;if(H0.type!==T||H0.texture!==s){if(i!==J0)J.activeTexture(J0),i=J0;J.bindTexture(T,s||j0[T]),H0.type=T,H0.texture=s}}function n0(){let T=L0[i];if(T!==void 0&&T.type!==void 0)J.bindTexture(T.type,null),T.type=void 0,T.texture=void 0}function I1(){try{J.compressedTexImage2D(...arguments)}catch(T){x0("WebGLState:",T)}}function X0(){try{J.compressedTexImage3D(...arguments)}catch(T){x0("WebGLState:",T)}}function F1(){try{J.texSubImage2D(...arguments)}catch(T){x0("WebGLState:",T)}}function g0(){try{J.texSubImage3D(...arguments)}catch(T){x0("WebGLState:",T)}}function d0(){try{J.compressedTexSubImage2D(...arguments)}catch(T){x0("WebGLState:",T)}}function A1(){try{J.compressedTexSubImage3D(...arguments)}catch(T){x0("WebGLState:",T)}}function C(){try{J.texStorage2D(...arguments)}catch(T){x0("WebGLState:",T)}}function M(){try{J.texStorage3D(...arguments)}catch(T){x0("WebGLState:",T)}}function x(){try{J.texImage2D(...arguments)}catch(T){x0("WebGLState:",T)}}function Q0(){try{J.texImage3D(...arguments)}catch(T){x0("WebGLState:",T)}}function t(T){if(N[T]!==void 0)return N[T];else return J.getParameter(T)}function K0(T,s){if(N[T]!==s)J.pixelStorei(T,s),N[T]=s}function G0(T){if(W0.equals(T)===!1)J.scissor(T.x,T.y,T.z,T.w),W0.copy(T)}function c(T){if(w0.equals(T)===!1)J.viewport(T.x,T.y,T.z,T.w),w0.copy(T)}function o(T,s){let J0=U.get(s);if(J0===void 0)J0=new WeakMap,U.set(s,J0);let H0=J0.get(T);if(H0===void 0)H0=J.getUniformBlockIndex(s,T.name),J.uniformBlockBinding(s,H0,H0),J0.set(T,H0)}function U0(T,s,J0){let D0=U.get(s).get(T);if(Y[D0]!==J0)J.bindBufferBase(J.UNIFORM_BUFFER,D0,J0),Y[D0]=J0}function v0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),E.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),X={},N={},i=null,L0={},G={},Y={},F=new WeakMap,O=[],L=null,D=!1,q=null,z=null,P=null,B=null,w=null,I=null,R=null,V=new o0(0,0,0),A=0,v=!1,_=null,g=null,S=null,h=null,m=null,W0.set(0,0,J.canvas.width,J.canvas.height),w0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),E.reset(),Z.reset()}return{buffers:{color:K,depth:E,stencil:Z},enable:V0,disable:K1,bindFramebuffer:i0,getBoundFramebuffer:b0,drawBuffers:$1,useProgram:e,setBlending:B0,setMaterial:I0,setFlipSided:h0,setCullFace:_0,setLineWidth:J1,setPolygonOffset:r0,setScissorTest:G1,activeTexture:f,bindTexture:T1,unbindTexture:n0,compressedTexImage2D:I1,compressedTexImage3D:X0,texImage2D:x,texImage3D:Q0,pixelStorei:K0,getParameter:t,updateUBOMapping:o,uniformBlockBinding:U0,texStorage2D:C,texStorage3D:M,texSubImage2D:F1,texSubImage3D:g0,compressedTexSubImage2D:d0,compressedTexSubImage3D:A1,scissor:G0,viewport:c,reset:v0}}function cG(J,Q,W,H,$,K,E){let Z=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new Y0,X=new WeakMap,N=new Set,G,F=new WeakMap,O=new Set,L=new FinalizationRegistry((C)=>O.delete(C)),D=!1;try{D=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function q(C,M){return D?new OffscreenCanvas(C,M):_7("canvas")}function z(C,M,x){let Q0=1,t=A1(C);if(t.width>x||t.height>x)Q0=x/Math.max(t.width,t.height);if(Q0<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let K0=Math.floor(Q0*t.width),G0=Math.floor(Q0*t.height);if(G===void 0)G=q(K0,G0);let c=M?q(K0,G0):G;return c.width=K0,c.height=G0,c.getContext("2d").drawImage(C,0,0,K0,G0),l0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+K0+"x"+G0+")."),c}else{if("data"in C)l0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return C}return C}function P(C){if(C.type===Z6&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function B(C){J.generateMipmap(C)}function w(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function I(C,M,x,Q0,t,K0=!1){if(C!==null){if(J[C]!==void 0)return J[C];l0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let G0;if(Q0){if(G0=Q.get("EXT_texture_norm16"),!G0)l0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let c=M;if(M===J.RED){if(x===J.FLOAT)c=J.R32F;if(x===J.HALF_FLOAT)c=J.R16F;if(x===J.UNSIGNED_BYTE)c=J.R8;if(x===J.UNSIGNED_SHORT&&G0)c=G0.R16_EXT;if(x===J.SHORT&&G0)c=G0.R16_SNORM_EXT}if(M===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.R8UI;if(x===J.UNSIGNED_SHORT)c=J.R16UI;if(x===J.UNSIGNED_INT)c=J.R32UI;if(x===J.BYTE)c=J.R8I;if(x===J.SHORT)c=J.R16I;if(x===J.INT)c=J.R32I}if(M===J.RG){if(x===J.FLOAT)c=J.RG32F;if(x===J.HALF_FLOAT)c=J.RG16F;if(x===J.UNSIGNED_BYTE)c=J.RG8;if(x===J.UNSIGNED_SHORT&&G0)c=G0.RG16_EXT;if(x===J.SHORT&&G0)c=G0.RG16_SNORM_EXT}if(M===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.RG8UI;if(x===J.UNSIGNED_SHORT)c=J.RG16UI;if(x===J.UNSIGNED_INT)c=J.RG32UI;if(x===J.BYTE)c=J.RG8I;if(x===J.SHORT)c=J.RG16I;if(x===J.INT)c=J.RG32I}if(M===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.RGB8UI;if(x===J.UNSIGNED_SHORT)c=J.RGB16UI;if(x===J.UNSIGNED_INT)c=J.RGB32UI;if(x===J.BYTE)c=J.RGB8I;if(x===J.SHORT)c=J.RGB16I;if(x===J.INT)c=J.RGB32I}if(M===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(x===J.UNSIGNED_INT)c=J.RGBA32UI;if(x===J.BYTE)c=J.RGBA8I;if(x===J.SHORT)c=J.RGBA16I;if(x===J.INT)c=J.RGBA32I}if(M===J.RGB){if(x===J.UNSIGNED_SHORT&&G0)c=G0.RGB16_EXT;if(x===J.SHORT&&G0)c=G0.RGB16_SNORM_EXT;if(x===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5;if(x===J.UNSIGNED_INT_10F_11F_11F_REV)c=J.R11F_G11F_B10F}if(M===J.RGBA){let o=K0?WQ:H1.getTransfer(t);if(x===J.FLOAT)c=J.RGBA32F;if(x===J.HALF_FLOAT)c=J.RGBA16F;if(x===J.UNSIGNED_BYTE)c=o===M1?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT&&G0)c=G0.RGBA16_EXT;if(x===J.SHORT&&G0)c=G0.RGBA16_SNORM_EXT;if(x===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function R(C,M){let x;if(C){if(M===null||M===K8||M===C8)x=J.DEPTH24_STENCIL8;else if(M===Z6)x=J.DEPTH32F_STENCIL8;else if(M===g7)x=J.DEPTH24_STENCIL8,l0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===K8||M===C8)x=J.DEPTH_COMPONENT24;else if(M===Z6)x=J.DEPTH_COMPONENT32F;else if(M===g7)x=J.DEPTH_COMPONENT16;return x}function V(C,M){if(P(C)===!0||C.isFramebufferTexture&&C.minFilter!==W6&&C.minFilter!==E6)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function A(C){let M=new WeakRef(C);H.get(C).__ref=M,O.add(M),L.register(C,M,M)}function v(C){let M=H.get(C).__ref;if(M===void 0)return;O.delete(M),L.unregister(M)}function _(C){S(C.target)}function g(C){h(C.target)}function S(C){if(C.removeEventListener("dispose",_),v(C),n(C),C.isVideoTexture)X.delete(C);if(C.isHTMLTexture)N.delete(C)}function h(C){C.removeEventListener("dispose",g),v(C),a(C)}function m(){for(let C of O){let M=C.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)h(M);else S(M)}O.clear(),N.clear()}function n(C){let M=H.get(C);if(M.__webglInit===void 0)return;let x=C.source,Q0=F.get(x);if(Q0){let t=Q0[M.__cacheKey];if(t.usedTimes--,t.usedTimes===0)b(C);if(Object.keys(Q0).length===0)F.delete(x)}H.remove(C)}function b(C){let M=H.get(C);J.deleteTexture(M.__webglTexture);let x=C.source,Q0=F.get(x);delete Q0[M.__cacheKey],E.memory.textures--}function a(C){let M=H.get(C);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let x=C.depthTexture;if(x&&x.renderTarget===C)S(x);if(C.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(M.__webglFramebuffer[t]))for(let K0=0;K0<M.__webglFramebuffer[t].length;K0++)J.deleteFramebuffer(M.__webglFramebuffer[t][K0]);else J.deleteFramebuffer(M.__webglFramebuffer[t]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[t])}else{if(Array.isArray(M.__webglFramebuffer))for(let t=0;t<M.__webglFramebuffer.length;t++)J.deleteFramebuffer(M.__webglFramebuffer[t]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let t=0;t<M.__webglColorRenderbuffer.length;t++)if(M.__webglColorRenderbuffer[t])J.deleteRenderbuffer(M.__webglColorRenderbuffer[t])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q0=C.textures;for(let t=0,K0=Q0.length;t<K0;t++){let G0=H.get(Q0[t]);if(G0.__webglTexture)J.deleteTexture(G0.__webglTexture),E.memory.textures--;H.remove(Q0[t])}H.remove(C)}let u=0;function i(){u=0}function L0(){return u}function F0(C){u=C}function r(){let C=u;if(C>=$.maxTextures)l0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+$.maxTextures);return u+=1,C}function W0(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function w0(C,M){let x=H.get(C);if(C.isVideoTexture)g0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&x.__version!==C.version){let Q0=C.image;if(Q0===null)l0("WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)l0("WebGLRenderer: Texture marked for update but image is incomplete");else{B0(x,C,M);return}}else if(C.isExternalTexture)x.__webglTexture=C.sourceTexture?C.sourceTexture:null;W.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+M)}function f0(C,M){let x=H.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&x.__version!==C.version){B0(x,C,M);return}else if(C.isExternalTexture)x.__webglTexture=C.sourceTexture?C.sourceTexture:null;W.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+M)}function j0(C,M){let x=H.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&x.__version!==C.version){B0(x,C,M);return}W.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+M)}function V0(C,M){let x=H.get(C);if(C.version>0&&x.__version!==C.version){I0(x,C,M);return}W.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+M)}let K1={[p5]:J.REPEAT,[l5]:J.CLAMP_TO_EDGE,[fH]:J.MIRRORED_REPEAT},i0={[W6]:J.NEAREST,[m5]:J.NEAREST_MIPMAP_NEAREST,[OJ]:J.NEAREST_MIPMAP_LINEAR,[E6]:J.LINEAR,[hH]:J.LINEAR_MIPMAP_NEAREST,[Z7]:J.LINEAR_MIPMAP_LINEAR},b0={[dH]:J.NEVER,[KQ]:J.ALWAYS,[uH]:J.LESS,[HQ]:J.LEQUAL,[cH]:J.EQUAL,[$Q]:J.GEQUAL,[nH]:J.GREATER,[sH]:J.NOTEQUAL};function $1(C,M){let{magFilter:x,minFilter:Q0}=M;if(M.type===Z6&&M.format!==T8&&M.format!==u6&&Q.has("OES_texture_float_linear")===!1){if(x!==W6||Q0!==W6&&Q0!==m5)K6("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");x=W6,Q0=Q0!==W6&&Q0!==E6&&M.mipmaps.length>0?m5:W6}if(J.texParameteri(C,J.TEXTURE_WRAP_S,K1[M.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,K1[M.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,K1[M.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,i0[x]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,i0[Q0]),M.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,b0[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===W6)return;if(M.minFilter!==OJ&&M.minFilter!==Z7)return;if(M.type===Z6&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||H.get(M).__currentAnisotropy){let t=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,$.getMaxAnisotropy())),H.get(M).__currentAnisotropy=M.anisotropy}}}function e(C,M){let x=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",_),A(M);let Q0=M.source,t=F.get(Q0);if(t===void 0)t={},F.set(Q0,t);let K0=W0(M);if(K0!==C.__cacheKey){if(t[K0]===void 0)t[K0]={texture:J.createTexture(),usedTimes:0},E.memory.textures++,x=!0;t[K0].usedTimes++;let G0=t[C.__cacheKey];if(G0!==void 0){if(t[C.__cacheKey].usedTimes--,G0.usedTimes===0)b(M)}C.__cacheKey=K0,C.__webglTexture=t[K0].texture}return x}function $0(C,M,x){return Math.floor(Math.floor(C/x)/M)}function E0(C,M,x,Q0){let K0=C.updateRanges;if(K0.length===0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,x,Q0,M.data);else{K0.sort((v0,T)=>v0.start-T.start);let G0=0;for(let v0=1;v0<K0.length;v0++){let T=K0[G0],s=K0[v0],J0=T.start+T.count,H0=$0(s.start,M.width,4),D0=$0(T.start,M.width,4);if(s.start<=J0+1&&H0===D0&&$0(s.start+s.count-1,M.width,4)===H0)T.count=Math.max(T.count,s.start+s.count-T.start);else++G0,K0[G0]=s}K0.length=G0+1;let c=W.getParameter(J.UNPACK_ROW_LENGTH),o=W.getParameter(J.UNPACK_SKIP_PIXELS),U0=W.getParameter(J.UNPACK_SKIP_ROWS);W.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let v0=0,T=K0.length;v0<T;v0++){let s=K0[v0],J0=Math.floor(s.start/4),H0=Math.ceil(s.count/4),D0=J0%M.width,M0=Math.floor(J0/M.width),z0=H0,Z0=1;W.pixelStorei(J.UNPACK_SKIP_PIXELS,D0),W.pixelStorei(J.UNPACK_SKIP_ROWS,M0),W.texSubImage2D(J.TEXTURE_2D,0,D0,M0,z0,1,x,Q0,M.data)}C.clearUpdateRanges(),W.pixelStorei(J.UNPACK_ROW_LENGTH,c),W.pixelStorei(J.UNPACK_SKIP_PIXELS,o),W.pixelStorei(J.UNPACK_SKIP_ROWS,U0)}}function B0(C,M,x){let Q0=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)Q0=J.TEXTURE_3D;let t=e(C,M),K0=M.source;W.bindTexture(Q0,C.__webglTexture,J.TEXTURE0+x);let G0=H.get(K0);if(K0.version!==G0.__version||t===!0){if(W.activeTexture(J.TEXTURE0+x),(typeof ImageBitmap!=="undefined"&&M.image instanceof ImageBitmap)===!1){let Z0=H1.getPrimaries(H1.workingColorSpace),s0=M.colorSpace===_8?null:H1.getPrimaries(M.colorSpace),A0=M.colorSpace===_8||Z0===s0?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,A0)}W.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let o=z(M.image,!1,$.maxTextureSize);o=d0(M,o);let U0=K.convert(M.format,M.colorSpace),v0=K.convert(M.type),T=I(M.internalFormat,U0,v0,M.normalized,M.colorSpace,M.isVideoTexture);$1(Q0,M);let s,J0=M.mipmaps,H0=M.isVideoTexture!==!0,D0=G0.__version===void 0||t===!0,M0=K0.dataReady,z0=V(M,o);if(M.isDepthTexture){if(T=R(M.format===u6,M.type),D0)if(H0)W.texStorage2D(J.TEXTURE_2D,1,T,o.width,o.height);else W.texImage2D(J.TEXTURE_2D,0,T,o.width,o.height,0,U0,v0,null)}else if(M.isDataTexture)if(J0.length>0){if(H0&&D0)W.texStorage2D(J.TEXTURE_2D,z0,T,J0[0].width,J0[0].height);for(let Z0=0,s0=J0.length;Z0<s0;Z0++)if(s=J0[Z0],H0){if(M0)W.texSubImage2D(J.TEXTURE_2D,Z0,0,0,s.width,s.height,U0,v0,s.data)}else W.texImage2D(J.TEXTURE_2D,Z0,T,s.width,s.height,0,U0,v0,s.data);M.generateMipmaps=!1}else if(H0){if(D0)W.texStorage2D(J.TEXTURE_2D,z0,T,o.width,o.height);if(M0)E0(M,o,U0,v0)}else W.texImage2D(J.TEXTURE_2D,0,T,o.width,o.height,0,U0,v0,o.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(H0&&D0)W.texStorage3D(J.TEXTURE_2D_ARRAY,z0,T,J0[0].width,J0[0].height,o.depth);for(let Z0=0,s0=J0.length;Z0<s0;Z0++)if(s=J0[Z0],M.format!==d6)if(U0!==null)if(H0){if(M0)if(M.layerUpdates.size>0){let A0=xQ(s.width,s.height,M.format,M.type);for(let q0 of M.layerUpdates){let t0=s.data.subarray(q0*A0/s.data.BYTES_PER_ELEMENT,(q0+1)*A0/s.data.BYTES_PER_ELEMENT);W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,q0,s.width,s.height,1,U0,t0)}}else W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,0,s.width,s.height,o.depth,U0,s.data)}else W.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Z0,T,s.width,s.height,o.depth,0,s.data,0,0);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(M0)W.texSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,0,s.width,s.height,o.depth,U0,v0,s.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,Z0,T,s.width,s.height,o.depth,0,U0,v0,s.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(H0&&D0)W.texStorage2D(J.TEXTURE_2D,z0,T,J0[0].width,J0[0].height);for(let Z0=0,s0=J0.length;Z0<s0;Z0++)if(s=J0[Z0],M.format!==d6)if(U0!==null)if(H0){if(M0)W.compressedTexSubImage2D(J.TEXTURE_2D,Z0,0,0,s.width,s.height,U0,s.data)}else W.compressedTexImage2D(J.TEXTURE_2D,Z0,T,s.width,s.height,0,s.data);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(M0)W.texSubImage2D(J.TEXTURE_2D,Z0,0,0,s.width,s.height,U0,v0,s.data)}else W.texImage2D(J.TEXTURE_2D,Z0,T,s.width,s.height,0,U0,v0,s.data)}else if(M.isDataArrayTexture)if(H0){if(D0)W.texStorage3D(J.TEXTURE_2D_ARRAY,z0,T,o.width,o.height,o.depth);if(M0)if(M.layerUpdates.size>0){let Z0=xQ(o.width,o.height,M.format,M.type);for(let s0 of M.layerUpdates){let A0=o.data.subarray(s0*Z0/o.data.BYTES_PER_ELEMENT,(s0+1)*Z0/o.data.BYTES_PER_ELEMENT);W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,s0,o.width,o.height,1,U0,v0,A0)}M.clearLayerUpdates()}else W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,U0,v0,o.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,0,T,o.width,o.height,o.depth,0,U0,v0,o.data);else if(M.isData3DTexture)if(H0){if(D0)W.texStorage3D(J.TEXTURE_3D,z0,T,o.width,o.height,o.depth);if(M0)W.texSubImage3D(J.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,U0,v0,o.data)}else W.texImage3D(J.TEXTURE_3D,0,T,o.width,o.height,o.depth,0,U0,v0,o.data);else if(M.isFramebufferTexture){if(D0)if(H0)W.texStorage2D(J.TEXTURE_2D,z0,T,o.width,o.height);else{let{width:Z0,height:s0}=o;for(let A0=0;A0<z0;A0++)W.texImage2D(J.TEXTURE_2D,A0,T,Z0,s0,0,U0,v0,null),Z0>>=1,s0>>=1}}else if(M.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let Z0=J.canvas;if(Z0.getAttribute("content")!=="drawable")Z0.setAttribute("content","drawable");if(!o.hasAttribute("drawable"))o.setAttribute("drawable","");if(o.parentNode!==Z0){Z0.appendChild(o),N.add(M),Z0.onpaint=(t0)=>{let z1=t0.changedElements;for(let H6 of N)if(z1.includes(H6.image))H6.needsUpdate=!0},Z0.requestPaint();return}let s0;try{s0=Z0.getElementImageDefaultSize(o)}catch(t0){if(t0.name!=="InvalidStateError")throw t0;Z0.requestPaint();return}let A0=Math.ceil(s0.width),q0=Math.ceil(s0.height);if(A0===0||q0===0)return;if(D0||C.__width!==A0||C.__height!==q0)W.texImage2D(J.TEXTURE_2D,0,J.RGBA8,A0,q0,0,J.RGBA,J.UNSIGNED_BYTE,null),C.__width=A0,C.__height=q0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,o,{width:A0,height:q0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if(H0&&D0){let Z0=A1(J0[0]);W.texStorage2D(J.TEXTURE_2D,z0,T,Z0.width,Z0.height)}for(let Z0=0,s0=J0.length;Z0<s0;Z0++)if(s=J0[Z0],H0){if(M0)W.texSubImage2D(J.TEXTURE_2D,Z0,0,0,U0,v0,s)}else W.texImage2D(J.TEXTURE_2D,Z0,T,U0,v0,s);M.generateMipmaps=!1}else if(H0){if(D0){let Z0=A1(o);W.texStorage2D(J.TEXTURE_2D,z0,T,Z0.width,Z0.height)}if(M0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,U0,v0,o)}else W.texImage2D(J.TEXTURE_2D,0,T,U0,v0,o);if(P(M)&&M.mipmapsAutoUpdate===!0)B(Q0);if(G0.__version=K0.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function I0(C,M,x){if(M.image.length!==6)return;let Q0=e(C,M),t=M.source;W.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+x);let K0=H.get(t);if(t.version!==K0.__version||Q0===!0){W.activeTexture(J.TEXTURE0+x);let G0=H1.getPrimaries(H1.workingColorSpace),c=M.colorSpace===_8?null:H1.getPrimaries(M.colorSpace),o=M.colorSpace===_8||G0===c?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),W.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,o);let U0=M.isCompressedTexture||M.image[0].isCompressedTexture,v0=M.image[0]&&M.image[0].isDataTexture,T=[];for(let q0=0;q0<6;q0++){if(!U0&&!v0)T[q0]=z(M.image[q0],!0,$.maxCubemapSize);else T[q0]=v0?M.image[q0].image:M.image[q0];T[q0]=d0(M,T[q0])}let s=T[0],J0=K.convert(M.format,M.colorSpace),H0=K.convert(M.type),D0=I(M.internalFormat,J0,H0,M.normalized,M.colorSpace),M0=M.isVideoTexture!==!0,z0=K0.__version===void 0||Q0===!0,Z0=t.dataReady,s0=V(M,s);$1(J.TEXTURE_CUBE_MAP,M);let A0;if(M.isDepthTexture){if(D0=R(M.format===u6,M.type),z0)if(M0)W.texStorage2D(J.TEXTURE_CUBE_MAP,1,D0,s.width,s.height);else for(let q0=0;q0<6;q0++)W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,D0,s.width,s.height,0,J0,H0,null)}else if(U0){if(M0&&z0)W.texStorage2D(J.TEXTURE_CUBE_MAP,s0,D0,s.width,s.height);for(let q0=0;q0<6;q0++){A0=T[q0].mipmaps;for(let t0=0;t0<A0.length;t0++){let z1=A0[t0];if(M.format!==d6)if(J0!==null)if(M0){if(Z0)W.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0,0,0,z1.width,z1.height,J0,z1.data)}else W.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0,D0,z1.width,z1.height,0,z1.data);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(M0){if(Z0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0,0,0,z1.width,z1.height,J0,H0,z1.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0,D0,z1.width,z1.height,0,J0,H0,z1.data)}}}else{if(A0=M.mipmaps,M0&&z0){if(A0.length>0)s0++;let q0=A1(T[0]);W.texStorage2D(J.TEXTURE_CUBE_MAP,s0,D0,q0.width,q0.height)}for(let q0=0;q0<6;q0++)if(v0){if(M0){if(Z0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,T[q0].width,T[q0].height,J0,H0,T[q0].data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,D0,T[q0].width,T[q0].height,0,J0,H0,T[q0].data);for(let t0=0;t0<A0.length;t0++){let H6=A0[t0].image[q0].image;if(M0){if(Z0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0+1,0,0,H6.width,H6.height,J0,H0,H6.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0+1,D0,H6.width,H6.height,0,J0,H0,H6.data)}}else{if(M0){if(Z0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,J0,H0,T[q0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,D0,J0,H0,T[q0]);for(let t0=0;t0<A0.length;t0++){let z1=A0[t0];if(M0){if(Z0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0+1,0,0,J0,H0,z1.image[q0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,t0+1,D0,J0,H0,z1.image[q0])}}}if(P(M)&&M.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(K0.__version=t.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function h0(C,M,x,Q0,t,K0){let G0=K.convert(x.format,x.colorSpace),c=K.convert(x.type),o=I(x.internalFormat,G0,c,x.normalized,x.colorSpace),U0=H.get(M),v0=H.get(x);if(v0.__renderTarget=M,!U0.__hasExternalTextures){let T=Math.max(1,M.width>>K0),s=Math.max(1,M.height>>K0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)W.texImage3D(t,K0,o,T,s,M.depth,0,G0,c,null);else W.texImage2D(t,K0,o,T,s,0,G0,c,null)}if(W.bindFramebuffer(J.FRAMEBUFFER,C),F1(M))Z.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,t,v0.__webglTexture,0,X0(M));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,t,v0.__webglTexture,K0);W.bindFramebuffer(J.FRAMEBUFFER,null)}function _0(C,M,x){if(J.bindRenderbuffer(J.RENDERBUFFER,C),M.depthBuffer){let Q0=M.depthTexture,t=Q0&&Q0.isDepthTexture?Q0.type:null,K0=R(M.stencilBuffer,t),G0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(F1(M))Z.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0(M),K0,M.width,M.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0(M),K0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,K0,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,C)}else{let Q0=M.textures;for(let t=0;t<Q0.length;t++){let K0=Q0[t],G0=K.convert(K0.format,K0.colorSpace),c=K.convert(K0.type),o=I(K0.internalFormat,G0,c,K0.normalized,K0.colorSpace);if(F1(M))Z.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0(M),o,M.width,M.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0(M),o,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,o,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function J1(C,M,x){let Q0=M.isWebGLCubeRenderTarget===!0;if(W.bindFramebuffer(J.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=H.get(M.depthTexture);t.__renderTarget=M;let K0=Q0?M.depthTexture.image[0]:M.depthTexture.image;if(!t.__webglTexture||K0.width!==M.width||K0.height!==M.height)K0.width=M.width,K0.height=M.height,M.depthTexture.needsUpdate=!0;if(Q0)V0(M.depthTexture,0);else w0(M.depthTexture,0);let G0=t.__webglTexture,c=X0(M),o=Q0?J.TEXTURE_CUBE_MAP_POSITIVE_X+x:J.TEXTURE_2D,U0=M.depthTexture.format===u6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M.depthTexture.format===T8)if(F1(M))Z.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,o,G0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,o,G0,0);else if(M.depthTexture.format===u6)if(F1(M))Z.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,o,G0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,o,G0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function r0(C){let M=H.get(C),x=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Q0=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(Q0){let t=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q0.removeEventListener("dispose",t)};Q0.addEventListener("dispose",t),M.__depthDisposeCallback=t}M.__boundDepthTexture=Q0}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(x)for(let Q0=0;Q0<6;Q0++)J1(M.__webglFramebuffer[Q0],C,Q0);else if(C.texture.mipmaps.length>0)J1(M.__webglFramebuffer[0],C,0);else J1(M.__webglFramebuffer,C,0);else if(x){M.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if(W.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[Q0]),M.__webglDepthbuffer[Q0]===void 0)M.__webglDepthbuffer[Q0]=J.createRenderbuffer(),_0(M.__webglDepthbuffer[Q0],C,!1);else{let t=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=M.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,K0)}}else{if(C.texture.mipmaps.length>0)W.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else W.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),_0(M.__webglDepthbuffer,C,!1);else{let t=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,K0)}}W.bindFramebuffer(J.FRAMEBUFFER,null)}function G1(C,M,x){let Q0=H.get(C);if(M!==void 0)h0(Q0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)r0(C)}function f(C){let M=C.texture,x=H.get(C),Q0=H.get(M);C.addEventListener("dispose",g),A(C);let t=C.textures,K0=C.isWebGLCubeRenderTarget===!0,G0=t.length>1;if(!G0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=M.version,E.memory.textures++}if(K0){x.__webglFramebuffer=[];for(let c=0;c<6;c++)if(M.mipmaps.length>0){x.__webglFramebuffer[c]=[];for(let o=0;o<M.mipmaps.length;o++)x.__webglFramebuffer[c][o]=J.createFramebuffer()}else x.__webglFramebuffer[c]=J.createFramebuffer()}else{if(M.mipmaps.length>0){x.__webglFramebuffer=[];for(let c=0;c<M.mipmaps.length;c++)x.__webglFramebuffer[c]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(G0)for(let c=0,o=t.length;c<o;c++){let U0=H.get(t[c]);if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture(),E.memory.textures++}if(C.samples>0&&F1(C)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],W.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let c=0;c<t.length;c++){let o=t[c];x.__webglColorRenderbuffer[c]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[c]);let U0=K.convert(o.format,o.colorSpace),v0=K.convert(o.type),T=I(o.internalFormat,U0,v0,o.normalized,o.colorSpace,C.isXRRenderTarget===!0),s=X0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,s,T,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+c,J.RENDERBUFFER,x.__webglColorRenderbuffer[c])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),_0(x.__webglDepthRenderbuffer,C,!0);W.bindFramebuffer(J.FRAMEBUFFER,null)}}if(K0){W.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),$1(J.TEXTURE_CUBE_MAP,M);for(let c=0;c<6;c++)if(M.mipmaps.length>0)for(let o=0;o<M.mipmaps.length;o++)h0(x.__webglFramebuffer[c][o],C,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,o);else h0(x.__webglFramebuffer[c],C,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,0);if(P(M))B(J.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);W.unbindTexture()}else if(G0){for(let c=0,o=t.length;c<o;c++){let U0=t[c],v0=H.get(U0),T=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)T=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(T,v0.__webglTexture),$1(T,U0),h0(x.__webglFramebuffer,C,U0,J.COLOR_ATTACHMENT0+c,T,0),P(U0))B(T)}W.unbindTexture()}else{let c=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)c=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(c,Q0.__webglTexture),$1(c,M),M.mipmaps.length>0)for(let o=0;o<M.mipmaps.length;o++)h0(x.__webglFramebuffer[o],C,M,J.COLOR_ATTACHMENT0,c,o);else h0(x.__webglFramebuffer,C,M,J.COLOR_ATTACHMENT0,c,0);if(P(M))B(c);else if(M.mipmaps.length>0)J.texParameteri(c,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);W.unbindTexture()}if(C.depthBuffer)r0(C)}function T1(C){let M=C.textures;for(let x=0,Q0=M.length;x<Q0;x++){let t=M[x];if(P(t)&&t.mipmapsAutoUpdate===!0){let K0=w(C),G0=H.get(t).__webglTexture;W.bindTexture(K0,G0),B(K0),W.unbindTexture()}}}let n0=[];function I1(C){if(C.samples>0){if(F1(C)===!1){let{textures:M,width:x,height:Q0}=C,t=J.COLOR_BUFFER_BIT,K0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=H.get(C),c=M.length>1;if(c)for(let U0=0;U0<M.length;U0++)W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,null),W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,null,0);if(W.bindFramebuffer(J.READ_FRAMEBUFFER,G0.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)W.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer[0]);else W.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer);for(let U0=0;U0<M.length;U0++){if(C.resolveDepthBuffer){if(C.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(c){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[U0]);let v0=H.get(M[U0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v0,0)}if(J.blitFramebuffer(0,0,x,Q0,0,0,x,Q0,t,J.NEAREST),Y===!0){if(n0.length=0,n0.push(J.COLOR_ATTACHMENT0+U0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)n0.push(K0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,n0)}}if(W.bindFramebuffer(J.READ_FRAMEBUFFER,null),W.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),c)for(let U0=0;U0<M.length;U0++){W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[U0]);let v0=H.get(M[U0]).__webglTexture;W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,v0,0)}W.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Y){let M=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function X0(C){return Math.min($.maxSamples,C.samples)}function F1(C){let M=H.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function g0(C){let M=E.render.frame;if(X.get(C)!==M)X.set(C,M),C.update()}function d0(C,M){let{colorSpace:x,format:Q0,type:t}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(x!==QQ&&x!==_8)if(H1.getTransfer(x)===M1){if(Q0!==d6||t!==k6)l0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else x0("WebGLTextures: Unsupported texture color space:",x);return M}function A1(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)U.width=C.naturalWidth||C.width,U.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)U.width=C.displayWidth,U.height=C.displayHeight;else U.width=C.width,U.height=C.height;return U}this.allocateTextureUnit=r,this.resetTextureUnits=i,this.getTextureUnits=L0,this.setTextureUnits=F0,this.setTexture2D=w0,this.setTexture2DArray=f0,this.setTexture3D=j0,this.setTextureCube=V0,this.rebindTextures=G1,this.setupRenderTarget=f,this.updateRenderTargetMipmap=T1,this.updateMultisampleRenderTarget=I1,this.setupDepthRenderbuffer=r0,this.setupFrameBufferTexture=h0,this.useMultisampledRTT=F1,this.dispose=m}function nG(J,Q){function W(H,$=_8){let K,E=H1.getTransfer($);if(H===k6)return J.UNSIGNED_BYTE;if(H===kJ)return J.UNSIGNED_SHORT_4_4_4_4;if(H===LJ)return J.UNSIGNED_SHORT_5_5_5_1;if(H===bH)return J.UNSIGNED_INT_5_9_9_9_REV;if(H===xH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(H===vH)return J.BYTE;if(H===yH)return J.SHORT;if(H===g7)return J.UNSIGNED_SHORT;if(H===MJ)return J.INT;if(H===K8)return J.UNSIGNED_INT;if(H===Z6)return J.FLOAT;if(H===A6)return J.HALF_FLOAT;if(H===gH)return J.ALPHA;if(H===pH)return J.RGB;if(H===d6)return J.RGBA;if(H===T8)return J.DEPTH_COMPONENT;if(H===u6)return J.DEPTH_STENCIL;if(H===lH)return J.RED;if(H===VJ)return J.RED_INTEGER;if(H===A8)return J.RG;if(H===BJ)return J.RG_INTEGER;if(H===wJ)return J.RGBA_INTEGER;if(H===d5||H===u5||H===c5||H===n5)if(E===M1)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(H===d5)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(H===u5)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(H===c5)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(H===n5)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(H===d5)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(H===u5)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(H===c5)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(H===n5)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(H===IJ||H===zJ||H===PJ||H===CJ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(H===IJ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(H===zJ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(H===PJ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(H===CJ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(H===TJ||H===AJ||H===_J||H===SJ||H===jJ||H===s5||H===fJ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(H===TJ||H===AJ)return E===M1?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(H===_J)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(H===SJ)return K.COMPRESSED_R11_EAC;if(H===jJ)return K.COMPRESSED_SIGNED_R11_EAC;if(H===s5)return K.COMPRESSED_RG11_EAC;if(H===fJ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(H===hJ||H===vJ||H===yJ||H===bJ||H===xJ||H===gJ||H===pJ||H===lJ||H===mJ||H===dJ||H===uJ||H===cJ||H===nJ||H===sJ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(H===hJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(H===vJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(H===yJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(H===bJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(H===xJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(H===gJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(H===pJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(H===lJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(H===mJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(H===dJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(H===uJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(H===cJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(H===nJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(H===sJ)return E===M1?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(H===iJ||H===oJ||H===aJ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(H===iJ)return E===M1?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(H===oJ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(H===aJ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(H===rJ||H===tJ||H===i5||H===eJ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(H===rJ)return K.COMPRESSED_RED_RGTC1_EXT;if(H===tJ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(H===i5)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(H===eJ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(H===C8)return J.UNSIGNED_INT_24_8;return J[H]!==void 0?J[H]:null}return{convert:W}}var sG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iG=`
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

}`;class s${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let W=new H9(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=W}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,W=new s6({vertexShader:sG,fragmentShader:iG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new h1(new _6(20,20),W)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i$ extends c6{constructor(J,Q){super();let W=this,H=null,$=1,K=null,E="local-floor",Z=1,Y=null,U=null,X=null,N=null,G=null,F=null,O=typeof XRWebGLBinding!=="undefined",L=new s$,D={},q=Q.getContextAttributes(),z=null,P=null,B=[],w=[],I=new Y0,R=null,V=null,A=new n1;A.viewport=new L1;let v=new n1;v.viewport=new L1;let _=[A,v],g=new vQ,S=null,h=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(r){let W0=B[r];if(W0===void 0)W0=new m7,B[r]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(r){let W0=B[r];if(W0===void 0)W0=new m7,B[r]=W0;return W0.getGripSpace()},this.getHand=function(r){let W0=B[r];if(W0===void 0)W0=new m7,B[r]=W0;return W0.getHandSpace()};function m(r){let W0=w.indexOf(r.inputSource);if(W0===-1)return;let w0=B[W0];if(w0!==void 0)w0.update(r.inputSource,r.frame,Y||K),w0.dispatchEvent({type:r.type,data:r.inputSource})}function n(){H.removeEventListener("select",m),H.removeEventListener("selectstart",m),H.removeEventListener("selectend",m),H.removeEventListener("squeeze",m),H.removeEventListener("squeezestart",m),H.removeEventListener("squeezeend",m),H.removeEventListener("end",n),H.removeEventListener("inputsourceschange",b);for(let r=0;r<B.length;r++){let W0=w[r];if(W0===null)continue;w[r]=null,B[r].disconnect(W0)}S=null,h=null,L.reset();for(let r in D)delete D[r];if(J.setRenderTarget(z),G=null,N=null,X=null,H=null,P=null,F0.stop(),W.isPresenting=!1,J.setPixelRatio(R),J.setSize(I.width,I.height,!1),V!==null){let r=V.camera;r.fov=V.fov,r.zoom=V.zoom,r.updateProjectionMatrix(),V=null}W.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(r){if($=r,W.isPresenting===!0)l0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(r){if(E=r,W.isPresenting===!0)l0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||K},this.setReferenceSpace=function(r){Y=r},this.getBaseLayer=function(){return N!==null?N:G},this.getBinding=function(){if(X===null&&O)X=new XRWebGLBinding(H,Q);return X},this.getFrame=function(){return F},this.getSession=function(){return H},this.setSession=async function(r){if(H=r,H!==null){if(z=J.getRenderTarget(),H.addEventListener("select",m),H.addEventListener("selectstart",m),H.addEventListener("selectend",m),H.addEventListener("squeeze",m),H.addEventListener("squeezestart",m),H.addEventListener("squeezeend",m),H.addEventListener("end",n),H.addEventListener("inputsourceschange",b),q.xrCompatible!==!0)await Q.makeXRCompatible();if(R=J.getPixelRatio(),J.getSize(I),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let w0={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:$};G=new XRWebGLLayer(H,Q,w0),H.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),P=new Y6(G.framebufferWidth,G.framebufferHeight,{format:d6,type:k6,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let w0=null,f0=null,j0=null;if(q.depth)j0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,w0=q.stencil?u6:T8,f0=q.stencil?C8:K8;let V0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:$};X=this.getBinding(),N=X.createProjectionLayer(V0),H.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),P=new Y6(N.textureWidth,N.textureHeight,{format:d6,type:k6,depthTexture:new Y8(N.textureWidth,N.textureHeight,f0,void 0,void 0,void 0,void 0,void 0,void 0,w0),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(Z),Y=null,K=await H.requestReferenceSpace(E),F0.setContext(H),F0.start(),W.isPresenting=!0,W.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(H!==null)return H.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function b(r){for(let W0=0;W0<r.removed.length;W0++){let w0=r.removed[W0],f0=w.indexOf(w0);if(f0>=0)w[f0]=null,B[f0].disconnect(w0)}for(let W0=0;W0<r.added.length;W0++){let w0=r.added[W0],f0=w.indexOf(w0);if(f0===-1){for(let V0=0;V0<B.length;V0++)if(V0>=w.length){w.push(w0),f0=V0;break}else if(w[V0]===null){w[V0]=w0,f0=V0;break}if(f0===-1)break}let j0=B[f0];if(j0)j0.connect(w0)}}function a(r,W0){if(W0===null)r.matrixWorld.copy(r.matrix);else r.matrixWorld.multiplyMatrices(W0.matrixWorld,r.matrix);r.matrixWorldInverse.copy(r.matrixWorld).invert()}this.updateCamera=function(r){if(H===null)return;let{near:W0,far:w0}=r;if(L.texture!==null){if(L.depthNear>0)W0=L.depthNear;if(L.depthFar>0)w0=L.depthFar}if(g.near=v.near=A.near=W0,g.far=v.far=A.far=w0,S!==g.near||h!==g.far)H.updateRenderState({depthNear:g.near,depthFar:g.far}),S=g.near,h=g.far;g.layers.mask=r.layers.mask|6,A.layers.mask=g.layers.mask&-5,v.layers.mask=g.layers.mask&-3;let f0=r.parent,j0=g.cameras;a(g,f0);for(let V0=0;V0<j0.length;V0++)a(j0[V0],f0);if(g.projectionMatrix.copy(A.projectionMatrix),g.projectionMatrixInverse.copy(A.projectionMatrixInverse),V===null&&r.isPerspectiveCamera)V={camera:r,fov:r.fov,zoom:r.zoom};u(r,g,f0)};function u(r,W0,w0){if(w0===null)r.matrix.copy(W0.matrixWorld);else r.matrix.copy(w0.matrixWorld),r.matrix.invert(),r.matrix.multiply(W0.matrixWorld);if(r.matrix.decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(!0),r.projectionMatrix.copy(W0.projectionMatrix),r.projectionMatrixInverse.copy(W0.projectionMatrixInverse),r.isPerspectiveCamera)r.fov=x5*2*Math.atan(1/r.projectionMatrix.elements[5]),r.zoom=1}this.getCamera=function(){return g},this.getFoveation=function(){if(N===null&&G===null)return;return Z},this.setFoveation=function(r){if(Z=r,N!==null)N.fixedFoveation=r;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=r},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(g)},this.getCameraTexture=function(r){return D[r]};let i=null;function L0(r,W0){if(U=W0.getViewerPose(Y||K),F=W0,U!==null){let w0=U.views;if(G!==null)J.setRenderTargetFramebuffer(P,G.framebuffer),J.setRenderTarget(P);let f0=!1;if(w0.length!==g.cameras.length)g.cameras.length=0,f0=!0;for(let i0=0;i0<w0.length;i0++){let b0=w0[i0],$1=null;if(G!==null)$1=G.getViewport(b0);else{let $0=X.getViewSubImage(N,b0);if($1=$0.viewport,i0===0)J.setRenderTargetTextures(P,$0.colorTexture,$0.depthStencilTexture),J.setRenderTarget(P)}let e=_[i0];if(e===void 0)e=new n1,e.layers.enable(i0),e.viewport=new L1,_[i0]=e;if(e.matrix.fromArray(b0.transform.matrix),e.matrix.decompose(e.position,e.quaternion,e.scale),e.projectionMatrix.fromArray(b0.projectionMatrix),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.viewport.set($1.x,$1.y,$1.width,$1.height),i0===0)g.matrix.copy(e.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale);if(f0===!0)g.cameras.push(e)}let j0=H.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&H.depthUsage=="gpu-optimized"&&O){X=W.getBinding();let i0=X.getDepthInformation(w0[0]);if(i0&&i0.isValid&&i0.texture)L.init(i0,H.renderState)}if(j0&&j0.includes("camera-access")&&O){J.state.unbindTexture(),X=W.getBinding();for(let i0=0;i0<w0.length;i0++){let b0=w0[i0].camera;if(b0){let $1=D[b0];if(!$1)$1=new H9,D[b0]=$1;let e=X.getCameraImage(b0);$1.sourceTexture=e}}}}for(let w0=0;w0<B.length;w0++){let f0=w[w0],j0=B[w0];if(f0!==null&&j0!==void 0)j0.update(f0,W0,Y||K)}if(i)i(r,W0);if(W0.detectedPlanes)W.dispatchEvent({type:"planesdetected",data:W0});F=null}let F0=new S$;F0.setAnimationLoop(L0),this.setAnimationLoop=function(r){i=r},this.dispose=function(){}}}var oG=new X1,o$=new u0;o$.set(-1,0,0,0,1,0,0,0,1);function aG(J,Q){function W(D,q){if(D.matrixAutoUpdate===!0)D.updateMatrix();q.value.copy(D.matrix)}function H(D,q){if(q.color.getRGB(D.fogColor.value,MQ(J)),q.isFog)D.fogNear.value=q.near,D.fogFar.value=q.far;else if(q.isFogExp2)D.fogDensity.value=q.density}function $(D,q,z,P,B){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)K(D,q);else if(q.isMeshLambertMaterial){if(K(D,q),q.envMap)D.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)K(D,q),N(D,q);else if(q.isMeshPhongMaterial){if(K(D,q),X(D,q),q.envMap)D.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if(K(D,q),G(D,q),q.isMeshPhysicalMaterial)F(D,q,B)}else if(q.isMeshMatcapMaterial)K(D,q),O(D,q);else if(q.isMeshDepthMaterial)K(D,q);else if(q.isMeshDistanceMaterial)K(D,q),L(D,q);else if(q.isMeshNormalMaterial)K(D,q);else if(q.isLineBasicMaterial){if(E(D,q),q.isLineDashedMaterial)Z(D,q)}else if(q.isPointsMaterial)Y(D,q,z,P);else if(q.isSpriteMaterial)U(D,q);else if(q.isShadowMaterial)D.color.value.copy(q.color),D.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function K(D,q){if(D.opacity.value=q.opacity,q.color)D.diffuse.value.copy(q.color);if(q.emissive)D.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)D.map.value=q.map,W(q.map,D.mapTransform);if(q.alphaMap)D.alphaMap.value=q.alphaMap,W(q.alphaMap,D.alphaMapTransform);if(q.bumpMap){if(D.bumpMap.value=q.bumpMap,W(q.bumpMap,D.bumpMapTransform),D.bumpScale.value=q.bumpScale,q.side===s1)D.bumpScale.value*=-1}if(q.normalMap){if(D.normalMap.value=q.normalMap,W(q.normalMap,D.normalMapTransform),D.normalScale.value.copy(q.normalScale),q.side===s1)D.normalScale.value.negate()}if(q.displacementMap)D.displacementMap.value=q.displacementMap,W(q.displacementMap,D.displacementMapTransform),D.displacementScale.value=q.displacementScale,D.displacementBias.value=q.displacementBias;if(q.emissiveMap)D.emissiveMap.value=q.emissiveMap,W(q.emissiveMap,D.emissiveMapTransform);if(q.specularMap)D.specularMap.value=q.specularMap,W(q.specularMap,D.specularMapTransform);if(q.alphaTest>0)D.alphaTest.value=q.alphaTest;let z=Q.get(q),P=z.envMap,B=z.envMapRotation;if(P){if(D.envMap.value=P,D.envMapRotation.value.setFromMatrix4(oG.makeRotationFromEuler(B)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(o$);D.reflectivity.value=q.reflectivity,D.ior.value=q.ior,D.refractionRatio.value=q.refractionRatio}if(q.lightMap)D.lightMap.value=q.lightMap,D.lightMapIntensity.value=q.lightMapIntensity,W(q.lightMap,D.lightMapTransform);if(q.aoMap)D.aoMap.value=q.aoMap,D.aoMapIntensity.value=q.aoMapIntensity,W(q.aoMap,D.aoMapTransform)}function E(D,q){if(D.diffuse.value.copy(q.color),D.opacity.value=q.opacity,q.map)D.map.value=q.map,W(q.map,D.mapTransform)}function Z(D,q){D.dashSize.value=q.dashSize,D.totalSize.value=q.dashSize+q.gapSize,D.scale.value=q.scale}function Y(D,q,z,P){if(D.diffuse.value.copy(q.color),D.opacity.value=q.opacity,D.size.value=q.size*z,D.scale.value=P*0.5,q.map)D.map.value=q.map,W(q.map,D.uvTransform);if(q.alphaMap)D.alphaMap.value=q.alphaMap,W(q.alphaMap,D.alphaMapTransform);if(q.alphaTest>0)D.alphaTest.value=q.alphaTest}function U(D,q){if(D.diffuse.value.copy(q.color),D.opacity.value=q.opacity,D.rotation.value=q.rotation,q.map)D.map.value=q.map,W(q.map,D.mapTransform);if(q.alphaMap)D.alphaMap.value=q.alphaMap,W(q.alphaMap,D.alphaMapTransform);if(q.alphaTest>0)D.alphaTest.value=q.alphaTest}function X(D,q){D.specular.value.copy(q.specular),D.shininess.value=Math.max(q.shininess,0.0001)}function N(D,q){if(q.gradientMap)D.gradientMap.value=q.gradientMap}function G(D,q){if(D.metalness.value=q.metalness,q.metalnessMap)D.metalnessMap.value=q.metalnessMap,W(q.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=q.roughness,q.roughnessMap)D.roughnessMap.value=q.roughnessMap,W(q.roughnessMap,D.roughnessMapTransform);if(q.envMap)D.envMapIntensity.value=q.envMapIntensity}function F(D,q,z){if(D.ior.value=q.ior,q.diffuseRoughness>0){if(D.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)D.diffuseRoughnessMap.value=q.diffuseRoughnessMap,W(q.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(q.sheen>0){if(D.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),D.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)D.sheenColorMap.value=q.sheenColorMap,W(q.sheenColorMap,D.sheenColorMapTransform);if(q.sheenRoughnessMap)D.sheenRoughnessMap.value=q.sheenRoughnessMap,W(q.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(D.clearcoat.value=q.clearcoat,D.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)D.clearcoatMap.value=q.clearcoatMap,W(q.clearcoatMap,D.clearcoatMapTransform);if(q.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,W(q.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(D.clearcoatNormalMap.value=q.clearcoatNormalMap,W(q.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===s1)D.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)D.dispersion.value=q.dispersion;if(q.retroreflectivity>0)D.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(D.iridescence.value=q.iridescence,D.iridescenceIOR.value=q.iridescenceIOR,D.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)D.iridescenceMap.value=q.iridescenceMap,W(q.iridescenceMap,D.iridescenceMapTransform);if(q.iridescenceThicknessMap)D.iridescenceThicknessMap.value=q.iridescenceThicknessMap,W(q.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(q.transmission>0){if(D.transmission.value=q.transmission,D.transmissionSamplerMap.value=z.texture,D.transmissionSamplerSize.value.set(z.width,z.height),q.transmissionMap)D.transmissionMap.value=q.transmissionMap,W(q.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=q.thickness,q.thicknessMap)D.thicknessMap.value=q.thicknessMap,W(q.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=q.attenuationDistance,D.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(D.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)D.anisotropyMap.value=q.anisotropyMap,W(q.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=q.specularIntensity,D.specularColor.value.copy(q.specularColor),q.specularColorMap)D.specularColorMap.value=q.specularColorMap,W(q.specularColorMap,D.specularColorMapTransform);if(q.specularIntensityMap)D.specularIntensityMap.value=q.specularIntensityMap,W(q.specularIntensityMap,D.specularIntensityMapTransform)}function O(D,q){if(q.matcap)D.matcap.value=q.matcap}function L(D,q){let z=Q.get(q).light;D.referencePosition.value.setFromMatrixPosition(z.matrixWorld),D.nearDistance.value=z.shadow.camera.near,D.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:H,refreshMaterialUniforms:$}}function rG(J,Q,W,H){let $={},K={};function E(z,P){let B=P.program;H.uniformBlockBinding(z,B,$[z.id])}function Z(z,P){let B=$[z.id];if(B===void 0)O(z),B=Y(z),$[z.id]=B,z.addEventListener("dispose",D);let w=P.program;H.updateUBOMapping(z,w);let I=Q.render.frame;if(K[z.id]!==I)U(z),K[z.id]=I}function Y(z){let P=J.createBuffer(),B=z.__size,w=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,P),J.bufferData(J.UNIFORM_BUFFER,B,w),J.bindBuffer(J.UNIFORM_BUFFER,null),P}function U(z){let P=$[z.id],B=z.uniforms,w=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,P);for(let I=0,R=B.length;I<R;I++){let V=B[I];if(Array.isArray(V))for(let A=0,v=V.length;A<v;A++)X(V[A],I,A,w);else X(V,I,0,w)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function X(z,P,B,w){if(G(z,P,B,w)===!0){let{__offset:I,value:R}=z;if(Array.isArray(R)){let V=0;for(let A=0;A<R.length;A++){let v=R[A],_=L(v,!0);N(v,z.__data,V),V+=_.storage/Float32Array.BYTES_PER_ELEMENT}}else N(R,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,I,z.__data)}}function N(z,P,B){if(typeof z==="number"||typeof z==="boolean")P[B]=z;else if(z.isMatrix3)P[B]=z.elements[0],P[B+1]=z.elements[1],P[B+2]=z.elements[2],P[B+3]=0,P[B+4]=z.elements[3],P[B+5]=z.elements[4],P[B+6]=z.elements[5],P[B+7]=0,P[B+8]=z.elements[6],P[B+9]=z.elements[7],P[B+10]=z.elements[8],P[B+11]=0;else if(ArrayBuffer.isView(z))P.set(z.subarray(0,P.length-B),B);else z.toArray(P,B)}function G(z,P,B,w){let I=z.value,R=P+"_"+B;if(Array.isArray(I)){if(w[R]===void 0)w[R]=[];let V=w[R],A=!1;for(let v=0;v<I.length;v++)if(F(I[v],V,v)===!0)A=!0;return A}return F(I,w,R)}function F(z,P,B){if(P[B]===void 0){if(typeof z==="number"||typeof z==="boolean")P[B]=z;else if(ArrayBuffer.isView(z))P[B]=z.slice();else P[B]=z.clone();return!0}else{let w=P[B];if(typeof z==="number"||typeof z==="boolean"){if(w!==z)return P[B]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(w.equals(z)===!1)return w.copy(z),!0}return!1}function O(z){let P=z.uniforms,B=0,w=16;for(let R=0,V=P.length;R<V;R++){let A=Array.isArray(P[R])?P[R]:[P[R]];for(let v=0,_=A.length;v<_;v++){let g=A[v],S=Array.isArray(g.value)?g.value:[g.value],h=Array.isArray(P[R])||Array.isArray(g.value),m=B;for(let b=0,a=S.length;b<a;b++){let u=S[b],i=L(u,h),L0=B%w,F0=L0%i.boundary,r=L0+F0;if(B+=F0,r!==0&&w-r<i.storage)B+=w-r;if(b===0)m=B;B+=i.storage}let n=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new n((B-m)/Float32Array.BYTES_PER_ELEMENT),g.__offset=m}}let I=B%w;if(I>0)B+=w-I;return z.__size=B,z.__cache={},this}function L(z,P){let B={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")B.boundary=4,B.storage=4;else if(z.isVector2)B.boundary=8,B.storage=8;else if(z.isVector3||z.isColor)B.boundary=16,B.storage=12;else if(z.isVector4)B.boundary=16,B.storage=16;else if(z.isMatrix3)B.boundary=16,B.storage=48;else if(z.isMatrix4)B.boundary=16,B.storage=64;else if(z.isTexture)l0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))B.boundary=16,B.storage=z.byteLength;else l0("WebGLRenderer: Unsupported uniform value type.",z);if(P===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function D(z){let P=z.target;P.removeEventListener("dispose",D),J.deleteBuffer($[P.id]),delete $[P.id],delete K[P.id]}function q(){for(let z in $)J.deleteBuffer($[z]);$={},K={}}return{bind:E,update:Z,dispose:q}}var tG=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S6=null;function eG(){if(S6===null)S6=new t5(tG,16,16,A8,A6),S6.name="DFG_LUT",S6.minFilter=E6,S6.magFilter=E6,S6.wrapS=l5,S6.wrapT=l5,S6.generateMipmaps=!1,S6.needsUpdate=!0;return S6}class dQ{constructor(J={}){let{canvas:Q=iH(),context:W=null,depth:H=!0,stencil:$=!1,alpha:K=!1,antialias:E=!1,premultipliedAlpha:Z=!0,preserveDrawingBuffer:Y=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:X=!1,reversedDepthBuffer:N=!1,outputBufferType:G=k6}=J;this.isWebGLRenderer=!0;let F;if(W!==null){if(typeof WebGLRenderingContext!=="undefined"&&W instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=W.getContextAttributes().alpha}else F=K;let O=G,L=new Set([wJ,BJ,VJ]),D=new Set([k6,K8,g7,C8,kJ,LJ]),q=new Uint32Array(4),z=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,w=null,I=[],R=[],V=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=T6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,v=!1,_=null,g=null,S=null,h=null;this._outputColorSpace=E8;let m=0,n=0,b=null,a=-1,u=null,i=new L1,L0=new L1,F0=null,r=new o0(0),W0=0,w0=Q.width,f0=Q.height,j0=1,V0=null,K1=null,i0=new L1(0,0,w0,f0),b0=new L1(0,0,w0,f0),$1=!1,e=new V8,$0=new J9,E0=!1,B0=!1,I0=new X1,h0=new y,_0=new L1,J1={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r0=!1;function G1(){return b===null?j0:1}let f=W;function T1(k,j){return Q.getContext(k,j)}let n0,I1,X0,F1,g0,d0,A1,C,M,x,Q0,t,K0,G0,c,o,U0,v0,T,s,J0,H0,D0;try{let k={alpha:!0,depth:H,stencil:$,antialias:E,premultipliedAlpha:Z,preserveDrawingBuffer:Y,powerPreference:U,failIfMajorPerformanceCaveat:X};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${eW}`);if(Q.addEventListener("webglcontextlost",Z0,!1),Q.addEventListener("webglcontextrestored",s0,!1),Q.addEventListener("webglcontextcreationerror",A0,!1),f===null){if(f=T1("webgl2",k),f===null)if(T1("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}M0()}catch(k){throw Q.removeEventListener("webglcontextlost",Z0,!1),Q.removeEventListener("webglcontextrestored",s0,!1),Q.removeEventListener("webglcontextcreationerror",A0,!1),x0("WebGLRenderer: "+k.message),k}function M0(){if(n0=new XX(f),n0.init(),J0=new nG(f,n0),I1=new eU(f,n0,J,J0),X0=new uG(f,n0),I1.reversedDepthBuffer&&N)X0.buffers.depth.setReversed(!0);g=f.createFramebuffer(),S=f.createFramebuffer(),h=f.createFramebuffer(),F1=new RX(f),g0=new _G,d0=new cG(f,n0,X0,g0,I1,J0,F1),A1=new UX(A),C=new NZ(f),H0=new rU(f,C),M=new GX(f,C,F1,H0),x=new DX(f,M,C,H0,F1),v0=new FX(f,I1,d0),c=new JX(g0),Q0=new AG(A,A1,n0,I1,H0,c),t=new aG(A,g0),K0=new jG,G0=new xG(n0),U0=new aU(A,A1,X0,x,F,Z),o=new dG(A,x,I1),D0=new rG(f,F1,I1,X0),T=new tU(f,n0,F1),s=new NX(f,n0,F1),F1.programs=Q0.programs,A.capabilities=I1,A.extensions=n0,A.properties=g0,A.renderLists=K0,A.shadowMap=o,A.state=X0,A.info=F1}if(O!==k6)V=new OX(O,Q.width,Q.height,E,H,$);let z0=new i$(A,f);this.xr=z0,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let k=n0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=n0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(k){if(k===void 0||k===j0)return;j0=k,this.setSize(w0,f0,!1)},this.getSize=function(k){return k.set(w0,f0)},this.setSize=function(k,j,d=!0){if(z0.isPresenting){l0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(w0=k,f0=j,Q.width=Math.floor(k*j0),Q.height=Math.floor(j*j0),d===!0)Q.style.width=k+"px",Q.style.height=j+"px";if(V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,k,j)},this.getDrawingBufferSize=function(k){return k.set(w0*j0,f0*j0).floor()},this.setDrawingBufferSize=function(k,j,d){if(w0=k,f0=j,j0=d,Q.width=Math.floor(k*d),Q.height=Math.floor(j*d),V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,k,j)},this.setEffects=function(k){if(O===k6){x0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let j=0;j<k.length;j++)if(k[j].isOutputPass===!0){l0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(i)},this.getViewport=function(k){return k.copy(i0)},this.setViewport=function(k,j,d,p){if(k.isVector4)i0.set(k.x,k.y,k.z,k.w);else i0.set(k,j,d,p);X0.viewport(i.copy(i0).multiplyScalar(G1()).round())},this.getScissor=function(k){return k.copy(b0)},this.setScissor=function(k,j,d,p){if(k.isVector4)b0.set(k.x,k.y,k.z,k.w);else b0.set(k,j,d,p);X0.scissor(L0.copy(b0).multiplyScalar(G1()).round())},this.getScissorTest=function(){return $1},this.setScissorTest=function(k){X0.setScissorTest($1=k)},this.setOpaqueSort=function(k){V0=k},this.setTransparentSort=function(k){K1=k},this.getClearColor=function(k){return k.copy(U0.getClearColor())},this.setClearColor=function(){U0.setClearColor(...arguments)},this.getClearAlpha=function(){return U0.getClearAlpha()},this.setClearAlpha=function(){U0.setClearAlpha(...arguments)},this.clear=function(k=!0,j=!0,d=!0){let p=0;if(k){let l=!1;if(b!==null){let N0=b.texture.format;l=L.has(N0)}if(l){let N0=b.texture.type,P0=D.has(N0),R0=U0.getClearColor(),k0=U0.getClearAlpha(),y0=R0.r,m0=R0.g,W1=R0.b;if(P0)q[0]=y0,q[1]=m0,q[2]=W1,q[3]=k0,f.clearBufferuiv(f.COLOR,0,q);else z[0]=y0,z[1]=m0,z[2]=W1,z[3]=k0,f.clearBufferiv(f.COLOR,0,z)}else p|=f.COLOR_BUFFER_BIT}if(j)p|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(d)p|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)f.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),_=k},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",Z0,!1),Q.removeEventListener("webglcontextrestored",s0,!1),Q.removeEventListener("webglcontextcreationerror",A0,!1),V!==null)V.dispose();U0.dispose(),K0.dispose(),G0.dispose(),d0.dispose(),g0.dispose(),A1.dispose(),x.dispose(),M.dispose(),H0.dispose(),D0.dispose(),Q0.dispose(),z0.dispose(),z0.removeEventListener("sessionstart",ZW),z0.removeEventListener("sessionend",YW),N8.stop()};function Z0(k){k.preventDefault(),YQ("WebGLRenderer: Context Lost."),v=!0}function s0(){YQ("WebGLRenderer: Context Restored."),v=!1;let k=F1.autoReset,j=o.enabled,d=o.autoUpdate,p=o.needsUpdate,l=o.type;M0(),F1.autoReset=k,o.enabled=j,o.autoUpdate=d,o.needsUpdate=p,o.type=l}function A0(k){x0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function q0(k){let j=k.target;j.removeEventListener("dispose",q0),t0(j)}function t0(k){z1(k),g0.remove(k)}function z1(k){let j=g0.get(k).programs;if(j!==void 0){if(j.forEach(function(d){Q0.releaseProgram(d)}),k.isShaderMaterial||k.isNodeMaterial)Q0.releaseShaderCache(k)}}this.renderBufferDirect=function(k,j,d,p,l,N0){if(j===null)j=J1;let P0=l.isMesh&&l.matrixWorld.determinantAffine()<0,R0=cK(k,j,d,p,l);X0.setMaterial(p,P0);let k0=d.index,y0=1;if(p.wireframe===!0){if(k0=M.getWireframeAttribute(d),k0===void 0)return;y0=2}let m0=d.drawRange,W1=d.attributes.position,T0=m0.start*y0,Q1=(m0.start+m0.count)*y0;if(N0!==null)T0=Math.max(T0,N0.start*y0),Q1=Math.min(Q1,(N0.start+N0.count)*y0);if(k0!==null)T0=Math.max(T0,0),Q1=Math.min(Q1,k0.count);else if(W1!==void 0&&W1!==null)T0=Math.max(T0,0),Q1=Math.min(Q1,W1.count);let w1=Q1-T0;if(w1<0||w1===1/0)return;H0.setup(l,p,R0,d,k0);let k1,O1=T;if(k0!==null)k1=C.get(k0),O1=s,O1.setIndex(k1);if(l.isMesh)if(p.wireframe===!0)X0.setLineWidth(p.wireframeLinewidth*G1()),O1.setMode(f.LINES);else O1.setMode(f.TRIANGLES);else if(l.isLine){let x1=p.linewidth;if(x1===void 0)x1=1;if(X0.setLineWidth(x1*G1()),l.isLineSegments)O1.setMode(f.LINES);else if(l.isLineLoop)O1.setMode(f.LINE_LOOP);else O1.setMode(f.LINE_STRIP)}else if(l.isPoints)O1.setMode(f.POINTS);else if(l.isSprite)O1.setMode(f.TRIANGLES);if(l.isBatchedMesh)if(!n0.get("WEBGL_multi_draw")){let{_multiDrawStarts:x1,_multiDrawCounts:C0,_multiDrawCount:u1}=l,N1=k0?C.get(k0).bytesPerElement:1,R8=g0.get(p).currentProgram.getUniforms();for(let g1=0;g1<u1;g1++)R8.setValue(f,"_gl_DrawID",g1),O1.render(x1[g1]/N1,C0[g1])}else O1.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)O1.renderInstances(T0,w1,l.count);else if(d.isInstancedBufferGeometry){let x1=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,C0=Math.min(d.instanceCount,x1);O1.renderInstances(T0,w1,C0)}else O1.render(T0,w1)};function H6(k,j,d,p){if(_!==null&&k.isNodeMaterial)_.setObject(p,k);if(E0===!0)c.setState(k,d,!1);if(k.transparent===!0&&k.side===c1&&k.forceSinglePass===!1)k.side=s1,k.needsUpdate=!0,L7(k,j,p),k.side=K7,k.needsUpdate=!0,L7(k,j,p),k.side=c1;else L7(k,j,p)}this.compile=function(k,j,d=null){if(d===null)d=k;if(_!==null)_.renderStart(k,j,d);if(w=G0.get(d),w.init(j),R.push(w),d.traverseVisible(function(l){if(l.isLight&&l.layers.test(j.layers)){if(w.pushLight(l),l.castShadow)w.pushShadow(l)}}),k!==d)k.traverseVisible(function(l){if(l.isLight&&l.layers.test(j.layers)){if(w.pushLight(l),l.castShadow)w.pushShadow(l)}});if(w.setupLights(),_!==null)_.updateLights(w.state.lightsArray);if(B0=this.localClippingEnabled,E0=c.init(this.clippingPlanes,B0),E0===!0)c.setGlobalState(this.clippingPlanes,j);if(_!==null)o.render(w.state.shadowsArray,d,j);let p=new Set;if(k.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let N0=l.material;if(N0)if(Array.isArray(N0))for(let P0=0;P0<N0.length;P0++){let R0=N0[P0];H6(R0,d,j,l),p.add(R0)}else H6(N0,d,j,l),p.add(N0)}),w=R.pop(),_!==null)_.renderEnd();return p},this.compileAsync=function(k,j,d=null){let p=this.compile(k,j,d);return new Promise((l)=>{function N0(){if(p.forEach(function(P0){let k0=g0.get(P0).currentProgram;if(k0===void 0||k0.isReady())p.delete(P0)}),p.size===0){l(k);return}setTimeout(N0,10)}if(n0.get("KHR_parallel_shader_compile")!==null)N0();else setTimeout(N0,10)})};let T9=null;function dK(k){if(T9)T9(k)}function ZW(){N8.stop()}function YW(){N8.start()}let N8=new S$;if(N8.setAnimationLoop(dK),typeof self!=="undefined")N8.setContext(self);this.setAnimationLoop=function(k){T9=k,z0.setAnimationLoop(k),k===null?N8.stop():N8.start()},z0.addEventListener("sessionstart",ZW),z0.addEventListener("sessionend",YW),this.render=function(k,j){if(j!==void 0&&j.isCamera!==!0){x0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(_!==null)_.renderStart(k,j);let d=z0.enabled===!0&&z0.isPresenting===!0,p=V!==null&&(b===null||d)&&V.begin(A,b);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(z0.enabled===!0&&z0.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(z0.cameraAutoUpdate===!0)z0.updateCamera(j);j=z0.getCamera()}if(k.isScene===!0)k.onBeforeRender(A,k,j,b);if(w=G0.get(k,R.length),w.init(j),w.state.textureUnits=d0.getTextureUnits(),R.push(w),I0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)$0.setFromArrayCamera(j);else e.setFromProjectionMatrix(I0,ZQ,j.reversedDepth);if(B0=this.localClippingEnabled,E0=c.init(this.clippingPlanes,B0),B=K0.get(k,I.length),B.init(),I.push(B),this.info.render.frame++,z0.enabled===!0&&z0.isPresenting===!0){let P0=A.xr.getDepthSensingMesh();if(P0!==null)A9(P0,j,-1/0,A.sortObjects)}if(A9(k,j,0,A.sortObjects),B.finish(),_!==null)_.updateLights(w.state.lightsArray);if(A.sortObjects===!0)B.sort(V0,K1);if(r0=z0.enabled===!1||z0.isPresenting===!1||z0.hasDepthSensing()===!1,r0)U0.addToRenderList(B,k);if(this.info.autoReset===!0)this.info.reset();if(E0===!0)c.beginShadows();let l=w.state.shadowsArray;if(o.render(l,k,j),E0===!0)c.endShadows();if((p&&V.hasRenderPass())===!1){let{opaque:P0,transmissive:R0}=B;if(w.setupLights(),j.isArrayCamera){let k0=j.cameras;if(R0.length>0)for(let y0=0,m0=k0.length;y0<m0;y0++){let W1=k0[y0];XW(P0,R0,k,W1)}if(r0)U0.render(k);for(let y0=0,m0=k0.length;y0<m0;y0++){let W1=k0[y0];UW(B,k,W1,W1.viewport)}}else{if(R0.length>0)XW(P0,R0,k,j);if(r0)U0.render(k);UW(B,k,j)}}if(b!==null&&n===0)d0.updateMultisampleRenderTarget(b),d0.updateRenderTargetMipmap(b);if(p)V.end(A);if(k.isScene===!0)k.onAfterRender(A,k,j);if(H0.resetDefaultState(),a=-1,u=null,R.pop(),R.length>0){if(w=R[R.length-1],d0.setTextureUnits(w.state.textureUnits),E0===!0)c.setGlobalState(A.clippingPlanes,w.state.camera)}else w=null;if(I.pop(),I.length>0)B=I[I.length-1];else B=null;if(_!==null)_.renderEnd()};function A9(k,j,d,p){if(k.visible===!1)return;if(k.layers.test(j.layers)){if(k.isGroup)d=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(j)}else if(k.isLight){if(w.pushLight(k),k.castShadow)w.pushShadow(k)}else if(k.isSprite){let P0=j.isArrayCamera?$0:e;if(!k.frustumCulled||k.intersectsFrustum(P0)){if(p)_0.setFromMatrixPosition(k.matrixWorld).applyMatrix4(I0);let R0=x.update(k),k0=k.material;if(k0.visible)B.push(k,R0,k0,d,_0.z,null,j)}}else if(k.isMesh||k.isLine||k.isPoints){let P0=j.isArrayCamera?$0:e;if(!k.frustumCulled||k.intersectsFrustum(P0)){let R0=x.update(k),k0=k.material;if(p){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();_0.copy(k.boundingSphere.center)}else{if(R0.boundingSphere===null)R0.computeBoundingSphere();_0.copy(R0.boundingSphere.center)}_0.applyMatrix4(k.matrixWorld).applyMatrix4(I0)}if(Array.isArray(k0)){let y0=R0.groups;for(let m0=0,W1=y0.length;m0<W1;m0++){let T0=y0[m0],Q1=k0[T0.materialIndex];if(Q1&&Q1.visible)B.push(k,R0,Q1,d,_0.z,T0,j)}}else if(k0.visible)B.push(k,R0,k0,d,_0.z,null,j)}}}let N0=k.children;for(let P0=0,R0=N0.length;P0<R0;P0++)A9(N0[P0],j,d,p)}function UW(k,j,d,p){let{opaque:l,transmissive:N0,transparent:P0}=k;if(w.setupLightsView(d),E0===!0)c.setGlobalState(A.clippingPlanes,d);if(p)X0.viewport(i.copy(p));if(l.length>0)Y5(l,j,d);if(N0.length>0)Y5(N0,j,d);if(P0.length>0)Y5(P0,j,d);X0.buffers.depth.setTest(!0),X0.buffers.depth.setMask(!0),X0.buffers.color.setMask(!0),X0.setPolygonOffset(!1)}function XW(k,j,d,p){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[p.id]===void 0){let T0=n0.has("EXT_color_buffer_half_float")||n0.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[p.id]=new Y6(1,1,{generateMipmaps:!0,type:T0?A6:k6,minFilter:Z7,samples:Math.max(4,I1.samples),stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:H1.workingColorSpace})}let N0=w.state.transmissionRenderTarget[p.id],P0=p.viewport||i;N0.setSize(P0.z*A.transmissionResolutionScale,P0.w*A.transmissionResolutionScale);let R0=A.getRenderTarget(),k0=A.getActiveCubeFace(),y0=A.getActiveMipmapLevel();if(A.setRenderTarget(N0),A.getClearColor(r),W0=A.getClearAlpha(),W0<1)A.setClearColor(16777215,0.5);if(A.clear(),r0)U0.render(d);let m0=A.toneMapping;A.toneMapping=T6;let W1=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(w.setupLightsView(p),E0===!0)c.setGlobalState(A.clippingPlanes,p);if(Y5(k,d,p),d0.updateMultisampleRenderTarget(N0),d0.updateRenderTargetMipmap(N0),n0.has("WEBGL_multisampled_render_to_texture")===!1){let T0=!1;for(let Q1=0,w1=j.length;Q1<w1;Q1++){let k1=j[Q1],{object:O1,geometry:x1,material:C0,group:u1}=k1;if(C0.side===c1&&O1.layers.test(p.layers)){let N1=C0.side;C0.side=s1,C0.needsUpdate=!0,GW(O1,d,p,x1,C0,u1),C0.side=N1,C0.needsUpdate=!0,T0=!0}}if(T0===!0)d0.updateMultisampleRenderTarget(N0),d0.updateRenderTargetMipmap(N0)}if(A.setRenderTarget(R0,k0,y0),A.setClearColor(r,W0),W1!==void 0)p.viewport=W1;A.toneMapping=m0}function Y5(k,j,d){let p=j.isScene===!0?j.overrideMaterial:null;for(let l=0,N0=k.length;l<N0;l++){let P0=k[l],{object:R0,geometry:k0,group:y0}=P0,m0=P0.material;if(m0.allowOverride===!0&&p!==null)m0=p;if(R0.layers.test(d.layers))GW(R0,j,d,k0,m0,y0)}}function GW(k,j,d,p,l,N0){if(_!==null&&l.isNodeMaterial)_.setObject(k,l);if(k.onBeforeRender(A,j,d,p,l,N0),k.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),l.onBeforeRender(A,j,d,p,k,N0),l.transparent===!0&&l.side===c1&&l.forceSinglePass===!1)l.side=s1,l.needsUpdate=!0,A.renderBufferDirect(d,j,p,l,k,N0),l.side=K7,l.needsUpdate=!0,A.renderBufferDirect(d,j,p,l,k,N0),l.side=c1;else A.renderBufferDirect(d,j,p,l,k,N0);k.onAfterRender(A,j,d,p,l,N0)}function NW(k){let j=0;for(let d of k)if(d.texture!==null)j++;return j}function L7(k,j,d){if(j.isScene!==!0)j=J1;let p=g0.get(k),l=w.state.lights,N0=w.state.shadowsArray,P0=l.state.version,R0=Q0.getParameters(k,l.state,N0,j,d,w.state.lightProbeGridArray),k0=Q0.getProgramCacheKey(R0),y0=p.programs;p.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?j.environment:null,p.fog=j.fog;let m0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(p.envMap=A1.get(k.envMap||p.environment,m0),p.envMapRotation=p.environment!==null&&k.envMap===null?j.environmentRotation:k.envMapRotation,y0===void 0)k.addEventListener("dispose",q0),y0=new Map,p.programs=y0,p.programVariants=new Map;let W1=y0.get(k0);if(W1!==void 0){if(p.currentProgram===W1&&p.lightsStateVersion===P0)return FW(k,R0),W1}else{if(R0.uniforms=Q0.getUniforms(k),_!==null&&k.isNodeMaterial)_.build(k,d,R0);k.onBeforeCompile(R0,A),W1=Q0.acquireProgram(R0,k0),y0.set(k0,W1),p.uniforms=R0.uniforms}let T0=p.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)T0.clippingPlanes=c.uniform;if(FW(k,R0),p.needsLights=sK(k),p.lightsStateVersion=P0,p.needsLights)T0.ambientLightColor.value=l.state.ambient,T0.sunLights.value=l.state.sun,T0.sunLightShadows.value=l.state.sunShadow,T0.directionalLights.value=l.state.directional,T0.directionalLightShadows.value=l.state.directionalShadow,T0.spotLights.value=l.state.spot,T0.spotLightShadows.value=l.state.spotShadow,T0.rectAreaLights.value=l.state.rectArea,T0.ltc_1.value=l.state.rectAreaLTC1,T0.ltc_2.value=l.state.rectAreaLTC2,T0.pointLights.value=l.state.point,T0.pointLightShadows.value=l.state.pointShadow,T0.hemisphereLights.value=l.state.hemi,T0.sunShadowMatrix.value=l.state.sunShadowMatrix,T0.sunShadowCascade.value=l.state.sunShadowCascade,T0.directionalShadowMatrix.value=l.state.directionalShadowMatrix,T0.spotLightMatrix.value=l.state.spotLightMatrix,T0.spotLightMap.value=l.state.spotLightMap,T0.pointShadowMatrix.value=l.state.pointShadowMatrix;return p.numLightProbeGrids=NW(w.state.lightProbeGridArray),p.currentProgram=W1,p.uniformsList=null,W1}function uK(k,j,d,p,l){let N0=g0.get(k),P0=N0.currentProgram.id+","+p+","+l,R0=N0.programVariants.get(P0);if(R0===void 0)R0=L7(k,j,d),N0.programVariants.set(P0,R0);else N0.currentProgram=R0,N0.uniformsList=null,N0.outputColorSpace=p,N0.toneMapping=l;return R0}function RW(k){if(k.uniformsList===null){let j=k.currentProgram.getUniforms();k.uniformsList=t7.seqWithValue(j.seq,k.uniforms)}return k.uniformsList}function FW(k,j){let d=g0.get(k);d.outputColorSpace=j.outputColorSpace,d.batching=j.batching,d.batchingColor=j.batchingColor,d.instancing=j.instancing,d.instancingColor=j.instancingColor,d.instancingMorph=j.instancingMorph,d.skinning=j.skinning,d.morphTargets=j.morphTargets,d.morphNormals=j.morphNormals,d.morphColors=j.morphColors,d.morphTargetsCount=j.morphTargetsCount,d.numClippingPlanes=j.numClippingPlanes,d.numIntersection=j.numClipIntersection,d.vertexAlphas=j.vertexAlphas,d.vertexTangents=j.vertexTangents,d.toneMapping=j.toneMapping}function cK(k,j,d,p,l){if(j.isScene!==!0)j=J1;d0.resetTextureUnits();let N0=j.fog,P0=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?j.environment:null,R0=b===null?A.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:H1.workingColorSpace,k0=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,y0=A1.get(p.envMap||P0,k0),m0=p.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,W1=!!d.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),T0=!!d.morphAttributes.position,Q1=!!d.morphAttributes.normal,w1=!!d.morphAttributes.color,k1=T6;if(p.toneMapped){if(b===null||b.isXRRenderTarget===!0)k1=A.toneMapping}let O1=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x1=O1!==void 0?O1.length:0,C0=g0.get(p),u1=w.state.lights;if(E0===!0){if(B0===!0||k!==u){let V1=k===u&&p.id===a;c.setState(p,k,V1)}}let N1=!1,R8=!1;if(p.version===C0.__version){if(C0.needsLights&&C0.lightsStateVersion!==u1.state.version)N1=!0;else if(l.isBatchedMesh&&C0.batching===!1)N1=!0;else if(!l.isBatchedMesh&&C0.batching===!0)N1=!0;else if(l.isBatchedMesh&&C0.batchingColor===!0&&l._colorsTexture===null)N1=!0;else if(l.isBatchedMesh&&C0.batchingColor===!1&&l._colorsTexture!==null)N1=!0;else if(l.isInstancedMesh&&C0.instancing===!1)N1=!0;else if(!l.isInstancedMesh&&C0.instancing===!0)N1=!0;else if(l.isSkinnedMesh&&C0.skinning===!1)N1=!0;else if(!l.isSkinnedMesh&&C0.skinning===!0)N1=!0;else if(l.isInstancedMesh&&C0.instancingColor===!0&&l.instanceColor===null)N1=!0;else if(l.isInstancedMesh&&C0.instancingColor===!1&&l.instanceColor!==null)N1=!0;else if(l.isInstancedMesh&&C0.instancingMorph===!0&&l.morphTexture===null)N1=!0;else if(l.isInstancedMesh&&C0.instancingMorph===!1&&l.morphTexture!==null)N1=!0;else if(C0.envMap!==y0)N1=!0;else if(p.fog===!0&&C0.fog!==N0)N1=!0;else if(C0.numClippingPlanes!==void 0&&(C0.numClippingPlanes!==c.numPlanes||C0.numIntersection!==c.numIntersection))N1=!0;else if(C0.vertexAlphas!==m0)N1=!0;else if(C0.vertexTangents!==W1)N1=!0;else if(C0.morphTargets!==T0)N1=!0;else if(C0.morphNormals!==Q1)N1=!0;else if(C0.morphColors!==w1)N1=!0;else if(C0.morphTargetsCount!==x1)N1=!0;else if(C0.numLightProbeGrids!==NW(w.state.lightProbeGridArray))N1=!0;else if(C0.outputColorSpace!==R0||C0.toneMapping!==k1)R8=!0}else N1=!0,C0.__version=p.version;let g1=C0.currentProgram;if(N1===!0||R8===!0){if(g1=R8===!0?uK(p,j,l,R0,k1):L7(p,j,l),_&&p.isNodeMaterial)_.onUpdateProgram(p,g1,C0)}let U5=!1,e6=!1,F8=!1,U1=g1.getUniforms(),f1=C0.uniforms;if(X0.useProgram(g1.program))U5=!0,e6=!0,F8=!0;if(p.id!==a)a=p.id,e6=!0;if(U5||u!==k){if(X0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();U1.setValue(f,"projectionMatrix",k.projectionMatrix),U1.setValue(f,"viewMatrix",k.matrixWorldInverse);let _1=U1.map.cameraPosition;if(_1!==void 0)_1.setValue(f,h0.setFromMatrixPosition(k.matrixWorld));if(I1.logarithmicDepthBuffer)U1.setValue(f,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)U1.setValue(f,"isOrthographic",k.isOrthographicCamera===!0);if(u!==k)u=k,e6=!0,F8=!0}if(C0.needsLights){if(u1.state.sunShadowMap.length>0)U1.setValue(f,"sunShadowMap",u1.state.sunShadowMap,d0);if(u1.state.directionalShadowMap.length>0)U1.setValue(f,"directionalShadowMap",u1.state.directionalShadowMap,d0);if(u1.state.spotShadowMap.length>0)U1.setValue(f,"spotShadowMap",u1.state.spotShadowMap,d0);if(u1.state.pointShadowMap.length>0)U1.setValue(f,"pointShadowMap",u1.state.pointShadowMap,d0)}if(l.isSkinnedMesh){U1.setOptional(f,l,"bindMatrix"),U1.setOptional(f,l,"bindMatrixInverse");let V1=l.skeleton;if(V1){if(V1.boneTexture===null)V1.computeBoneTexture();U1.setValue(f,"boneTexture",V1.boneTexture,d0)}}if(l.isBatchedMesh){if(U1.setOptional(f,l,"batchingTexture"),U1.setValue(f,"batchingTexture",l._matricesTexture,d0),U1.setOptional(f,l,"batchingIdTexture"),U1.setValue(f,"batchingIdTexture",l._indirectTexture,d0),U1.setOptional(f,l,"batchingColorTexture"),l._colorsTexture!==null)U1.setValue(f,"batchingColorTexture",l._colorsTexture,d0)}let R6=d.morphAttributes;if(R6.position!==void 0||R6.normal!==void 0||R6.color!==void 0)v0.update(l,d,g1);if(e6||C0.receiveShadow!==l.receiveShadow)C0.receiveShadow=l.receiveShadow,U1.setValue(f,"receiveShadow",l.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&j.environment!==null)f1.envMapIntensity.value=j.environmentIntensity;if(f1.dfgLUT!==void 0)f1.dfgLUT.value=eG();if(e6){if(U1.setValue(f,"toneMappingExposure",A.toneMappingExposure),C0.needsLights)nK(f1,F8);if(N0&&p.fog===!0)t.refreshFogUniforms(f1,N0);if(t.refreshMaterialUniforms(f1,p,j0,f0,w.state.transmissionRenderTarget[k.id]),C0.needsLights&&C0.numLightProbeGrids>0){let V1=P,_1=0;for(let I6 of w.state.lightProbeGridArray){if(I6.texture===null)continue;V1.textures[_1]=I6.texture,V1.min[_1]=I6.boundingBox.min,V1.max[_1]=I6.boundingBox.max,V1.resolution[_1]=I6.resolution,V1.intensity[_1]=I6.intensity,_1++}for(let I6 in V1)V1[I6].length=_1;f1.probesSH.value=V1.textures,f1.probesMin.value=V1.min,f1.probesMax.value=V1.max,f1.probesResolution.value=V1.resolution,f1.probesIntensity.value=V1.intensity}t7.upload(f,RW(C0),f1,d0)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)t7.upload(f,RW(C0),f1,d0),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)U1.setValue(f,"center",l.center);if(U1.setValue(f,"modelViewMatrix",l.modelViewMatrix),U1.setValue(f,"normalMatrix",l.normalMatrix),U1.setValue(f,"modelMatrix",l.matrixWorld),p.uniformsGroups!==void 0){let V1=p.uniformsGroups;for(let _1=0,I6=V1.length;_1<I6;_1++){let qW=V1[_1];D0.update(qW,g1),D0.bind(qW,g1)}}return g1}function nK(k,j){k.ambientLightColor.needsUpdate=j,k.sunLights.needsUpdate=j,k.sunLightShadows.needsUpdate=j,k.directionalLights.needsUpdate=j,k.directionalLightShadows.needsUpdate=j,k.pointLights.needsUpdate=j,k.pointLightShadows.needsUpdate=j,k.spotLights.needsUpdate=j,k.spotLightShadows.needsUpdate=j,k.rectAreaLights.needsUpdate=j,k.hemisphereLights.needsUpdate=j}function sK(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return m},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(k,j,d){let p=g0.get(k);if(p.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;g0.get(k.texture).__webglTexture=j,g0.get(k.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:d,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,j){let d=g0.get(k);d.__webglFramebuffer=j,d.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(k,j=0,d=0){b=k,m=j,n=d;let p=null,l=!1,N0=!1;if(k){let R0=g0.get(k);if(R0.__useDefaultFramebuffer!==void 0){X0.bindFramebuffer(f.FRAMEBUFFER,R0.__webglFramebuffer),i.copy(k.viewport),L0.copy(k.scissor),F0=k.scissorTest,X0.viewport(i),X0.scissor(L0),X0.setScissorTest(F0),a=-1;return}else if(R0.__webglFramebuffer===void 0)d0.setupRenderTarget(k);else if(R0.__hasExternalTextures)d0.rebindTextures(k,g0.get(k.texture).__webglTexture,g0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let m0=k.depthTexture;if(R0.__boundDepthTexture!==m0){if(m0!==null&&g0.has(m0)&&(k.width!==m0.image.width||k.height!==m0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");d0.setupDepthRenderbuffer(k)}}let k0=k.texture;if(k0.isData3DTexture||k0.isDataArrayTexture||k0.isCompressedArrayTexture)N0=!0;let y0=g0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(y0[j]))p=y0[j][d];else p=y0[j];l=!0}else if(k.samples>0&&d0.useMultisampledRTT(k)===!1)p=g0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(y0))p=y0[d];else p=y0;i.copy(k.viewport),L0.copy(k.scissor),F0=k.scissorTest}else i.copy(i0).multiplyScalar(j0).round(),L0.copy(b0).multiplyScalar(j0).round(),F0=$1;if(d!==0)p=g;if(X0.bindFramebuffer(f.FRAMEBUFFER,p))X0.drawBuffers(k,p);if(X0.viewport(i),X0.scissor(L0),X0.setScissorTest(F0),l){let R0=g0.get(k.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+j,R0.__webglTexture,d)}else if(N0){let R0=j;for(let k0=0;k0<k.textures.length;k0++){let y0=g0.get(k.textures[k0]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+k0,y0.__webglTexture,d,R0)}}else if(k!==null&&d!==0){let R0=g0.get(k.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,R0.__webglTexture,d)}a=-1};function DW(k){let j=g0.get(k);if(j.__readFormat!==k.format||j.__readType!==k.type)j.__readFormat=k.format,j.__readType=k.type,j.__formatReadable=I1.textureFormatReadable(k.format),j.__typeReadable=I1.textureTypeReadable(k.type);return j}if(this.readRenderTargetPixels=function(k,j,d,p,l,N0,P0,R0=0){if(!(k&&k.isWebGLRenderTarget)){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k0=g0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&P0!==void 0)k0=k0[P0];if(Array.isArray(k0))k0=k0[0];if(k0){let y0=X0.getBoundFramebuffer(f.READ_FRAMEBUFFER);X0.bindFramebuffer(f.READ_FRAMEBUFFER,k0);try{let m0=k.textures[R0],W1=m0.format,T0=m0.type;if(k.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+R0);let Q1=DW(m0);if(Q1.__formatReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Q1.__typeReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=k.width-p&&(d>=0&&d<=k.height-l))f.readPixels(j,d,p,l,J0.convert(W1),J0.convert(T0),N0)}finally{X0.bindFramebuffer(f.READ_FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(k,j,d,p,l,N0,P0,R0=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k0=g0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&P0!==void 0)k0=k0[P0];if(Array.isArray(k0))k0=k0[0];if(k0)if(j>=0&&j<=k.width-p&&(d>=0&&d<=k.height-l)){let y0=X0.getBoundFramebuffer(f.READ_FRAMEBUFFER);X0.bindFramebuffer(f.READ_FRAMEBUFFER,k0);let m0=k.textures[R0],W1=m0.format,T0=m0.type;if(k.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+R0);let Q1=DW(m0);if(Q1.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Q1.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let w1=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,w1),f.bufferData(f.PIXEL_PACK_BUFFER,N0.byteLength,f.STREAM_READ),f.readPixels(j,d,p,l,J0.convert(W1),J0.convert(T0),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),X0.bindFramebuffer(f.READ_FRAMEBUFFER,y0);let k1=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await aH(f,k1,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,w1),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,N0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(w1),f.deleteSync(k1),N0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,j=null,d=0){let p=Math.pow(2,-d),l=Math.floor(k.image.width*p),N0=Math.floor(k.image.height*p),P0=j!==null?j.x:0,R0=j!==null?j.y:0;d0.setTexture2D(k,0),X0.activeTexture(f.TEXTURE0),f.copyTexSubImage2D(f.TEXTURE_2D,d,0,0,P0,R0,l,N0),X0.unbindTexture()},this.copyTextureToTexture=function(k,j,d=null,p=null,l=0,N0=0){let P0,R0,k0,y0,m0,W1,T0,Q1,w1,k1=k.isCompressedTexture?k.mipmaps[N0]:k.image;if(d!==null)P0=d.max.x-d.min.x,R0=d.max.y-d.min.y,k0=d.isBox3?d.max.z-d.min.z:1,y0=d.min.x,m0=d.min.y,W1=d.isBox3?d.min.z:0;else{let U1=Math.pow(2,-l);if(P0=Math.floor(k.width*U1),R0=Math.floor(k.height*U1),k.isDataArrayTexture)k0=k1.depth;else if(k.isData3DTexture)k0=Math.floor(k1.depth*U1);else k0=1;y0=0,m0=0,W1=0}if(p!==null)T0=p.x,Q1=p.y,w1=p.z;else T0=0,Q1=0,w1=0;let O1=J0.convert(j.format),x1=J0.convert(j.type),C0;if(j.isData3DTexture)d0.setTexture3D(j,0),C0=f.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)d0.setTexture2DArray(j,0),C0=f.TEXTURE_2D_ARRAY;else d0.setTexture2D(j,0),C0=f.TEXTURE_2D;X0.activeTexture(f.TEXTURE0),X0.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,j.flipY),X0.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),X0.pixelStorei(f.UNPACK_ALIGNMENT,j.unpackAlignment);let u1=X0.getParameter(f.UNPACK_ROW_LENGTH),N1=X0.getParameter(f.UNPACK_IMAGE_HEIGHT),R8=X0.getParameter(f.UNPACK_SKIP_PIXELS),g1=X0.getParameter(f.UNPACK_SKIP_ROWS),U5=X0.getParameter(f.UNPACK_SKIP_IMAGES);X0.pixelStorei(f.UNPACK_ROW_LENGTH,k1.width),X0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,k1.height),X0.pixelStorei(f.UNPACK_SKIP_PIXELS,y0),X0.pixelStorei(f.UNPACK_SKIP_ROWS,m0),X0.pixelStorei(f.UNPACK_SKIP_IMAGES,W1);let e6=k.isDataArrayTexture||k.isData3DTexture,F8=j.isDataArrayTexture||j.isData3DTexture;if(k.isDepthTexture){let U1=g0.get(k),f1=g0.get(j),R6=g0.get(U1.__renderTarget),V1=g0.get(f1.__renderTarget);X0.bindFramebuffer(f.READ_FRAMEBUFFER,R6.__webglFramebuffer),X0.bindFramebuffer(f.DRAW_FRAMEBUFFER,V1.__webglFramebuffer);for(let _1=0;_1<k0;_1++){if(e6)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,g0.get(k).__webglTexture,l,W1+_1),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,g0.get(j).__webglTexture,N0,w1+_1);f.blitFramebuffer(y0,m0,y0+P0,m0+R0,T0,Q1,T0+P0,Q1+R0,f.DEPTH_BUFFER_BIT,f.NEAREST)}X0.bindFramebuffer(f.READ_FRAMEBUFFER,null),X0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(l!==0||k.isRenderTargetTexture||g0.has(k)){let U1=g0.get(k),f1=g0.get(j);X0.bindFramebuffer(f.READ_FRAMEBUFFER,S),X0.bindFramebuffer(f.DRAW_FRAMEBUFFER,h);for(let R6=0;R6<k0;R6++){if(e6)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,U1.__webglTexture,l,W1+R6);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,U1.__webglTexture,l);if(F8)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f1.__webglTexture,N0,w1+R6);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,f1.__webglTexture,N0);if(l!==0)f.blitFramebuffer(y0,m0,y0+P0,m0+R0,T0,Q1,T0+P0,Q1+R0,f.COLOR_BUFFER_BIT,f.NEAREST);else if(F8)f.copyTexSubImage3D(C0,N0,T0,Q1,w1+R6,y0,m0,P0,R0);else f.copyTexSubImage2D(C0,N0,T0,Q1,y0,m0,P0,R0)}X0.bindFramebuffer(f.READ_FRAMEBUFFER,null),X0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(F8)if(k.isDataTexture||k.isData3DTexture)f.texSubImage3D(C0,N0,T0,Q1,w1,P0,R0,k0,O1,x1,k1.data);else if(j.isCompressedArrayTexture)f.compressedTexSubImage3D(C0,N0,T0,Q1,w1,k1.width,k1.height,k0,O1,k1.data);else f.texSubImage3D(C0,N0,T0,Q1,w1,P0,R0,k0,O1,x1,k1);else if(k.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,N0,T0,Q1,P0,R0,O1,x1,k1.data);else if(k.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,N0,T0,Q1,k1.width,k1.height,O1,k1.data);else f.texSubImage2D(f.TEXTURE_2D,N0,T0,Q1,P0,R0,O1,x1,k1);if(X0.pixelStorei(f.UNPACK_ROW_LENGTH,u1),X0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,N1),X0.pixelStorei(f.UNPACK_SKIP_PIXELS,R8),X0.pixelStorei(f.UNPACK_SKIP_ROWS,g1),X0.pixelStorei(f.UNPACK_SKIP_IMAGES,U5),N0===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)f.generateMipmap(C0);X0.unbindTexture()},this.initRenderTarget=function(k){if(g0.get(k).__webglFramebuffer===void 0)d0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)d0.setTextureCube(k,0);else if(k.isData3DTexture)d0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)d0.setTexture2DArray(k,0);else d0.setTexture2D(k,0);X0.unbindTexture()},this.resetState=function(){m=0,n=0,b=null,X0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ZQ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=H1._getDrawingBufferColorSpace(J),Q.unpackColorSpace=H1._getUnpackColorSpace()}}var x8=(J)=>[...J].map((Q)=>[`Key${Q}`,1]),cQ=[..."1234567890"].map((J)=>[`Digit${J}`,1]),O7=(J,Q)=>Array.from({length:Q-J+1},(W,H)=>[`F${J+H}`,1]),JN=[["Backquote",1],...cQ,["Minus",1],["Equal",1],["Backspace",2]],QN=[["Tab",1.5],...x8("QWERTYUIOP"),["BracketLeft",1],["BracketRight",1],["Backslash",1.5]],WN=[["CapsLock",1.75],...x8("ASDFGHJKL"),["Semicolon",1],["Quote",1],["Enter",2.25]],L9=[...x8("ZXCVBNM"),["Comma",1],["Period",1],["Slash",1]],a$=[["ControlLeft",1.25],["MetaLeft",1.25],["AltLeft",1.25],["Space",6.25]],R1=(J,Q,W=0,H=1)=>{let $=W;return J.map(([K,E])=>{let Z={code:K,x:$,z:Q,w:E,d:H};return $+=E,Z}).filter((K)=>K.code)},uQ=(J)=>[null,J],J5=(J)=>[...R1(JN,J),...R1(QN,J+1),...R1(WN,J+2)],nQ=(J)=>[...R1([["ShiftLeft",2.25],...L9,["ShiftRight",1.75],["ArrowUp",1]],J),...R1([...a$,["AltRight",1],["Fn",1],["ControlRight",1],["ArrowLeft",1],["ArrowDown",1],["ArrowRight",1]],J+1)],r$=(J)=>[...R1([["ShiftLeft",2.25],...L9,["ShiftRight",2.75]],J),...R1([...a$,["AltRight",1.25],["MetaRight",1.25],["Fn",1.25],["ControlRight",1.25]],J+1)],HN=R1([["Escape",1],uQ(1),...O7(1,4),uQ(0.5),...O7(5,8),uQ(0.5),...O7(9,12)],0),t$=(J,Q)=>[...R1([["NumLock",1],["NumpadDivide",1],["NumpadMultiply",1],["NumpadSubtract",1]],Q,J),...R1([["Numpad7",1],["Numpad8",1],["Numpad9",1]],Q+1,J),{code:"NumpadAdd",x:J+3,z:Q+1,w:1,d:2},...R1([["Numpad4",1],["Numpad5",1],["Numpad6",1]],Q+2,J),...R1([["Numpad1",1],["Numpad2",1],["Numpad3",1]],Q+3,J),{code:"NumpadEnter",x:J+3,z:Q+3,w:1,d:2}],$N=()=>[...J5(0),...r$(3)],KN=()=>[...J5(0),...["Home","PageUp","PageDown"].map((J,Q)=>({code:J,x:15,z:Q,w:1,d:1})),...nQ(3),{code:"End",x:15,z:3,w:1,d:1}],EN=()=>[...R1([["Escape",1],...O7(1,12),["PrintScreen",1],["Delete",1],["Insert",1]],0),...J5(1.15),...["Home","PageUp","PageDown","End"].map((J,Q)=>({code:J,x:15,z:Q+1.15,w:1,d:1})),...nQ(4.15)],ZN=(J,Q)=>[...R1([["PrintScreen",1],["ScrollLock",1],["Pause",1]],0,J),...R1([["Insert",1],["Home",1],["PageUp",1]],Q,J),...R1([["Delete",1],["End",1],["PageDown",1]],Q+1,J),{code:"ArrowUp",x:J+1,z:Q+3,w:1,d:1},...R1([["ArrowLeft",1],["ArrowDown",1],["ArrowRight",1]],Q+4,J)],e$=()=>[...HN,...J5(1.25),...r$(4.25),...ZN(15.25,1.25)],YN=()=>[...e$(),...t$(18.5,1.25),...R1([["Numpad0",2],["NumpadDecimal",1]],5.25,18.5)],UN=()=>[...R1([["Escape",1],...O7(1,12),["PrintScreen",1],["Delete",1],["Home",1],["End",1],["PageUp",1],["PageDown",1]],0),...J5(1.15),...nQ(4.15).filter((J)=>J.code!=="ArrowUp"),{code:"ArrowUp",x:14,z:4.15,w:1,d:1},...t$(15,1.15),...R1([["Numpad0",1],["NumpadDecimal",1]],5.15,16)],XN=()=>[...R1([["Escape",1],...cQ,["Minus",1],["Equal",1],["Backslash",1],["Backquote",1]],0),...R1([["Tab",1.5],...x8("QWERTYUIOP"),["BracketLeft",1],["BracketRight",1],["Backspace",1.5]],1),...R1([["ControlLeft",1.75],...x8("ASDFGHJKL"),["Semicolon",1],["Quote",1],["Enter",2.25]],2),...R1([["ShiftLeft",2.25],...L9,["ShiftRight",1.75],["Fn",1]],3),...R1([["AltLeft",1],["MetaLeft",1.5],["Space",6],["MetaRight",1.5],["AltRight",1]],4,1.5)],GN=()=>[...R1([["Escape",1.5],...O7(1,12),["TouchId",1]],0),...R1([["Backquote",1],...cQ,["Minus",1],["Equal",1],["Backspace",1.5]],1),...R1([["Tab",1.5],...x8("QWERTYUIOP"),["BracketLeft",1],["BracketRight",1],["Backslash",1]],2),...R1([["CapsLock",1.75],...x8("ASDFGHJKL"),["Semicolon",1],["Quote",1],["Enter",1.75]],3),...R1([["ShiftLeft",2.25],...L9,["ShiftRight",2.25]],4),...R1([["Fn",1],["ControlLeft",1],["AltLeft",1],["MetaLeft",1.25],["Space",5],["MetaRight",1.25],["AltRight",1],["ArrowLeft",1]],5),{code:"ArrowUp",x:12.5,z:5,w:1,d:0.5},{code:"ArrowDown",x:12.5,z:5.5,w:1,d:0.5},{code:"ArrowRight",x:13.5,z:5,w:1,d:1}],JK={60:$N,65:KN,75:EN,tkl:e$,96:UN,100:YN,hhkb:XN,magic:GN},NN={Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backspace:"Backspace",Tab:"Tab",CapsLock:"Caps",Enter:"Enter",ShiftLeft:"Shift",ShiftRight:"Shift",ControlLeft:"Ctrl",ControlRight:"Ctrl",MetaLeft:"Win",MetaRight:"Win",AltLeft:"Alt",AltRight:"Alt",Fn:"Fn",Space:"",Escape:"Esc",Delete:"Del",Insert:"Ins",Home:"Home",End:"End",PageUp:"PgUp",PageDown:"PgDn",PrintScreen:"Prt",ScrollLock:"Scr",Pause:"Pse",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",NumLock:"Num",NumpadDivide:"/",NumpadMultiply:"*",NumpadSubtract:"-",NumpadAdd:"+",NumpadEnter:"Ent",NumpadDecimal:".",TouchId:""},QK=(J)=>NN[J]??J.replace(/^(Key|Digit|Numpad)/,""),WK=(J)=>/^(Key|Digit|Space$|Minus|Equal|Bracket|Semicolon|Quote|Comma|Period|Slash|Backquote|Backslash)/.test(J);function $K(J,Q=!1){let W=J[0].index!==null,H=new Set(Object.keys(J[0].attributes)),$=new Set(Object.keys(J[0].morphAttributes)),K={},E={},Z=J[0].morphTargetsRelative,Y=new y1;Y.morphTargetsRelative=Z;let U=0;for(let X=0;X<J.length;++X){let N=J[X],G=0,F=0;if(W!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in N.attributes){if(!H.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(K[O]===void 0)K[O]=[];K[O].push(N.attributes[O]),G++}if(G!==H.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". Make sure all geometries have the same number of attributes."),null;if(Z!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in N.morphAttributes){if(!$.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[O].length!==J[0].morphAttributes[O].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+'. All geometries must have the same number of morph targets for the "'+O+'" morph attribute.'),null;if(E[O]===void 0)E[O]=[];E[O].push(N.morphAttributes[O]),F++}if(F!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let O;if(W)O=N.index.count;else if(N.attributes.position!==void 0)O=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". The geometry must have either an index or a position attribute"),null;Y.addGroup(U,O,X),U+=O}}if(W){let X=0,N=[];for(let G=0;G<J.length;++G){let F=J[G].index;for(let O=0;O<F.count;++O)N.push(F.getX(O)+X);X+=J[G].attributes.position.count}Y.setIndex(N)}for(let X in K){let N=HK(K[X]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" attribute."),null;Y.setAttribute(X,N)}for(let X in E){let N=E[X][0].length;if(N===0)continue;Y.morphAttributes=Y.morphAttributes||{},Y.morphAttributes[X]=[];for(let G=0;G<N;++G){let F=[];for(let L=0;L<E[X].length;++L)F.push(E[X][L][G]);let O=HK(F);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" morphAttribute."),null;Y.morphAttributes[X].push(O)}}return Y}function HK(J){let Q,W,H,$=-1,K=0;for(let U=0;U<J.length;++U){let X=J[U];if(Q===void 0)Q=X.array.constructor;if(Q!==X.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(W===void 0)W=X.itemSize;if(W!==X.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(H===void 0)H=X.normalized;if(H!==X.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let N=X.isInterleavedBufferAttribute?Z6:X.gpuType;if($===-1)$=N;if($!==N)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=X.count*W}let E=new Q(K),Z=new J6(E,W,H),Y=0;for(let U=0;U<J.length;++U){let X=J[U];if(X.isInterleavedBufferAttribute){let N=Y/W;for(let G=0,F=X.count;G<F;G++)for(let O=0;O<W;O++){let L=X.getComponent(G,O);Z.setComponent(G+N,O,L)}}else E.set(X.array,Y);Y+=X.count*W}if($!==void 0)Z.gpuType=$;return Z}var RN=new Float64Array(1),tD=new Int32Array(RN.buffer);function KK(J,Q=Math.PI/3,W=0.0001){W=Math.max(W,Number.EPSILON);let H=J.index?J.toNonIndexed():J,$=H.attributes.position,K=$.count,E;if($.isBufferAttribute===!0&&$.itemSize===3&&$.normalized===!1)E=$.array;else{E=new Float64Array(K*3);for(let w=0;w<K;w++)E[3*w+0]=$.getX(w),E[3*w+1]=$.getY(w),E[3*w+2]=$.getZ(w)}let Z=Math.cos(Q),Y=1.0000000001/W,U=K/3,X=new Float64Array(U*3);for(let w=0;w<U;w++){let I=9*w,R=E[I+0],V=E[I+1],A=E[I+2],v=E[I+3],_=E[I+4],g=E[I+5],S=E[I+6],h=E[I+7],m=E[I+8],n=S-v,b=h-_,a=m-g,u=R-v,i=V-_,L0=A-g,F0=b*L0-a*i,r=a*u-n*L0,W0=n*i-b*u,w0=1/(Math.sqrt(F0*F0+r*r+W0*W0)||1);X[3*w+0]=F0*w0,X[3*w+1]=r*w0,X[3*w+2]=W0*w0}let N=new Int32Array(K),G=new Float64Array(K*3),F=1;while(F<K*2)F<<=1;let O=F-1,L=new Int32Array(F),D=0;for(let w=0;w<K;w++){let I=3*w,R=Math.trunc(E[I+0]*Y),V=Math.trunc(E[I+1]*Y),A=Math.trunc(E[I+2]*Y),v=(Math.imul(R,73856093)^Math.imul(V,19349663)^Math.imul(A,83492791))&O;while(!0){let _=L[v];if(_===0){let S=3*D;G[S+0]=R,G[S+1]=V,G[S+2]=A,L[v]=D+1,N[w]=D++;break}let g=3*(_-1);if(G[g+0]===R&&G[g+1]===V&&G[g+2]===A){N[w]=_-1;break}v=v+1&O}}let q=new Int32Array(D+1);for(let w=0;w<K;w++)q[N[w]+1]++;for(let w=0;w<D;w++)q[w+1]+=q[w];let z=new Int32Array(K),P=q.slice(0,D);for(let w=0;w<U;w++){let I=3*w;z[P[N[I+0]]++]=w,z[P[N[I+1]]++]=w,z[P[N[I+2]]++]=w}let B=new Float32Array(K*3);for(let w=0;w<U;w++){let I=3*w,R=X[I+0],V=X[I+1],A=X[I+2];for(let v=0;v<3;v++){let _=I+v,g=N[_],S=0,h=0,m=0;for(let b=q[g],a=q[g+1];b<a;b++){let u=3*z[b],i=X[u+0],L0=X[u+1],F0=X[u+2];if(R*i+V*L0+A*F0>Z)S+=i,h+=L0,m+=F0}let n=1/(Math.sqrt(S*S+h*h+m*m)||1);B[3*_+0]=S*n,B[3*_+1]=h*n,B[3*_+2]=m*n}}return H.setAttribute("normal",new J6(B,3,!1)),H}var E1=19.05,YK=(J,{x0:Q,z0:W,x1:H,z1:$},K)=>{let E=Q,Z=H,Y=-$,U=-W;return J.moveTo(E+K,Y),J.lineTo(Z-K,Y),J.absarc(Z-K,Y+K,K,-Math.PI/2,0,!1),J.lineTo(Z,U-K),J.absarc(Z-K,U-K,K,0,Math.PI/2,!1),J.lineTo(E+K,U),J.absarc(E+K,U-K,K,Math.PI/2,Math.PI,!1),J.lineTo(E,Y+K),J.absarc(E+K,Y+K,K,Math.PI,Math.PI*1.5,!1),J},V6=(J,Q=0.5)=>YK(new X7,J,Q),Q5=(J,Q=0.3)=>YK(new B8,J,Q),o1=(J,Q)=>({x0:J.x0-Q,z0:J.z0-Q,x1:J.x1+Q,z1:J.z1+Q}),S0=(J,Q,W,H=W)=>({x0:J-W/2,z0:Q-H/2,x1:J+W/2,z1:Q+H/2}),G6=(J,Q,W,{bevel:H=0,curves:$=6,steps:K=1}={})=>{let E=new i7(J,{depth:Math.max(0.01,W-Q-H*2),curveSegments:$,bevelEnabled:H>0,bevelThickness:H,bevelSize:H,bevelOffset:-H,bevelSegments:K});return E.rotateX(-Math.PI/2),E.translate(0,Q+H,0),KK(E,0.6)},c0=(J,Q,W,H=0.4,$=0)=>G6(V6(J,H),Q,W,{bevel:$,curves:2}),a1=(J,Q,W,H,$,K=20)=>new U6(W,W,$-H,K).translate(J,(H+$)/2,Q).toNonIndexed(),Z1=(J)=>{let Q=J.map((W)=>{let H=W.index?W.toNonIndexed():W;return Object.keys(H.attributes).filter(($)=>!["position","normal","uv"].includes($)).forEach(($)=>H.deleteAttribute($)),H});return $K(Q)},EK=4,ZK=3,f6=(J,Q,W)=>{let H=Math.min(W,J,Q),K=[[J-H,Q-H,0],[-J+H,Q-H,1],[-J+H,-Q+H,2],[J-H,-Q+H,3]].map(([E,Z,Y])=>Array.from({length:EK+1},(U,X)=>{let N=(Y+X/EK)*Math.PI/2;return[E+Math.cos(N)*H,Z+Math.sin(N)*H]}));return K.flatMap((E,Z)=>{let[Y,U]=E.at(-1),[X,N]=K[(Z+1)%4][0],G=Array.from({length:ZK},(F,O)=>{let L=(O+1)/(ZK+1);return[Y+(X-Y)*L,U+(N-U)*L]});return[...E,...G]})},sQ=(J,{flip:Q=!1,uv:W})=>{let H=J[0].length,$=[],K=[],E=[];J.flat().forEach(([G,F,O])=>{$.push(G,F,O),K.push(...W(G,O))});let Z=(G,F,O)=>Q?E.push(G,O,F):E.push(G,F,O);for(let G=0;G<J.length-1;G++)for(let F=0;F<H;F++){let O=G*H+F,L=G*H+(F+1)%H;Z(O,O+H,L),Z(L,O+H,L+H)}let Y=J.at(-1),U=[0,1,2].map((G)=>Y.reduce((F,O)=>F+O[G],0)/H);$.push(...U),K.push(...W(U[0],U[2]));let X=(J.length-1)*H;for(let G=0;G<H;G++)Z(X+G,J.length*H,X+(G+1)%H);let N=new y1;return N.setAttribute("position",new q1($,3)),N.setAttribute("uv",new q1(K,2)),N.setIndex(E),N.computeVertexNormals(),N.toNonIndexed()},iQ=(J,Q,W,H,$=0.8)=>sQ([f6(J[0]/2,J[1]/2,$).map(([K,E])=>[K,W,E]),f6(Q[0]/2,Q[1]/2,$).map(([K,E])=>[K,H-0.35,E]),f6(Q[0]/2-0.12,Q[1]/2-0.12,$).map(([K,E])=>[K,H-0.1,E]),f6(Q[0]/2-0.4,Q[1]/2-0.4,$).map(([K,E])=>[K,H,E])],{uv:()=>[0,0]}),M7=(J,Q)=>({heights:J,tilts:Q}),oQ={Cherry:{...M7([9.6,8.2,7.8,8.5],[-0.13,-0.08,0.02,0.11]),side:2.9,back:1.9,front:3.6,dish:0.75,r:1.5},Oem:{...M7([11.9,9.8,9.3,10],[-0.17,-0.11,0,0.12]),side:3,back:1.6,front:4.2,dish:0.8,r:1.4},Sa:{...M7([14.8,13.1,12.7,13.4],[-0.21,-0.11,0,0.13]),side:3,back:2.3,front:3.6,dish:1.35,r:2.2,round:!0},Xda:{...M7([9.1,9.1,9.1,9.1],[0,0,0,0]),side:1.9,back:1.9,front:1.9,dish:0.7,r:2.6,round:!0},Dsa:{...M7([7.6,7.6,7.6,7.6],[0,0,0,0]),side:3,back:3,front:3,dish:0.9,r:2.4,round:!0},Low:{...M7([5.5,5.5,5.5,5.5],[0,0,0,0]),side:1.1,back:1.1,front:1.3,dish:0.35,r:1.9}},W5=(J)=>{if(J<2)return 0;if(J<3)return 11.9;return J>=6?50:38.1},FN=(J,Q,W)=>{let H=new X7().absarc(J,0,2.75,0,Math.PI*2),$=new B8,[K,E]=[2.05,0.62];return[[E,-K],[E,-E],[K,-E],[K,E],[E,E],[E,K],[-E,K],[-E,E],[-K,E],[-K,-E],[-E,-E],[-E,-K]].forEach(([Z,Y],U)=>U?$.lineTo(J+Z,Y):$.moveTo(J+Z,Y)),$.closePath(),H.holes.push($),G6(H,0.4,Q-W,{curves:10})},UK=({width:J,depth:Q,row:W,profileName:H,wall:$,isSpace:K,toUv:E,plainUv:Z})=>{let Y=oQ[H],U=K?Y.heights[3]-1:Y.heights[W],X=K?0.04:Y.tilts[W],N=(J*E1-0.95)/2,G=(Q*E1-0.95)/2,F=Math.min(1,Q),O=N-Y.side*F,L=G-(Y.back+Y.front)/2*F,D=(Y.back-Y.front)/2*F,q=(S,h)=>{let m=Math.min(1,Math.abs(S)/O),n=Math.min(1,Math.abs(h-D)/L);if(K)return U+X*h+Y.dish*0.7*(1-n*n);let b=Y.round?Math.max(0,1-m*m*0.75-n*n*0.75):1-m*m;return U+X*h-Y.dish*b},z=(S)=>{let h=0.35*Math.sin(Math.PI*S)*(Y.round?2:1),m=N+(O-N)*S+h,n=G+(L-G)*S+h;return f6(m,n,0.9+(Y.r-0.9)*S).map(([b,a])=>[b,a+D*S]).map(([b,a])=>[b,S*(q(b,a)-0.55),a])},P=(S,h)=>f6(O-S,L-S,Math.max(0.3,Y.r-S*0.5)).map(([m,n])=>[m,q(m,n+D)-h,n+D]),B=[0,0.25,0.5,0.75,1].map(z),w=[P(0.08,0.3),P(0.26,0.1),P(0.6,0)],I=Math.min(O,L),R=[0.25,0.5,0.75,0.92].map((S)=>P(0.6+(I-0.6)*S,0)),V=sQ([...B,...w,...R],{uv:E}),A=()=>Z,v=sQ([f6(N-$,G-$,0.6).map(([S,h])=>[S,0,h]),f6(O-$*0.6,L-$*0.6,1).map(([S,h])=>[S,U-Y.dish-$,h+D])],{uv:A,flip:!0}),_=W5(J),g=[0,..._?[-_,_]:[]].map((S)=>{let h=FN(S,U-Y.dish,$),m=h.attributes.uv;for(let n=0;n<m.count;n++)m.setXY(n,...Z);return h});return{geometry:Z1([V,DN(N,G,$,Z),v,...g]),height:U}},DN=(J,Q,W,H)=>{let $=f6(J-W,Q-W,0.6),K=f6(J,Q,0.9),E=[];$.forEach((Y,U)=>{let X=(U+1)%$.length,N=$[X],G=K[U],F=K[X];[Y,G,N,N,G,F].forEach(([O,L])=>E.push(O,0,L))});let Z=new y1;return Z.setAttribute("position",new q1(E,3)),Z.setAttribute("normal",new q1(E.map((Y,U)=>U%3===1?-1:0),3)),Z.setAttribute("uv",new q1(Array.from({length:E.length/3},()=>H).flat(),2)),Z},V9=(J,Q,W,H,$)=>{class K extends i1{getPoint(E,Z=new y){let Y=E*$*Math.PI*2;return Z.set(Math.cos(Y)*J,W+(H-W)*E,Math.sin(Y)*J)}}return new N7(new K,$*14,Q,5).toNonIndexed()},B9=(J,Q)=>new N7(new s7(J.map((W)=>new y(...W)),!1,"catmullrom",0.05),J.length*12,Q,6).toNonIndexed();var rQ=(J)=>()=>{return J=J*16807%2147483647,J/2147483647},w9=(J,Q,W,{repeat:H,isColor:$=!1}={})=>{let K=document.createElement("canvas");K.width=J,K.height=Q,W(K.getContext("2d"),rQ(77));let E=new Z8(K);if(E.wrapS=E.wrapT=p5,H)E.repeat.set(H,H);if($)E.colorSpace=E8;return E.anisotropy=4,E},I9=(J)=>{let Q;return()=>Q??=J()},qN=I9(()=>w9(256,256,(J,Q)=>{let W=J.createImageData(256,256);for(let H=0;H<W.data.length;H+=4)W.data.fill(150+Q()*105,H,H+3),W.data[H+3]=255;J.putImageData(W,0,0)},{repeat:0.041666666666666664})),ON=I9(()=>w9(512,512,(J,Q)=>{J.fillStyle="#b4b4b4",J.fillRect(0,0,512,512);for(let W=0;W<2600;W++){let H=120+Q()*135;J.fillStyle=`rgba(${H},${H},${H},0.35)`,J.fillRect(Q()*512-120,Q()*512,120+Q()*300,1)}},{repeat:0.011111111111111112})),tQ=(J,Q,W,H,$=rQ(5))=>{J.fillStyle="#8a5a35",J.fillRect(0,0,Q,W);for(let K=0;K<W/H*1.6;K++){let E=$()*W,Z=($()-0.5)*14*H;J.strokeStyle=$()>0.5?"rgba(58,32,14,0.28)":"rgba(206,150,98,0.22)",J.lineWidth=(0.4+$()*1.8)*H,J.beginPath(),J.moveTo(0,E),J.bezierCurveTo(Q*0.3,E+Z,Q*0.7,E-Z,Q,E),J.stroke()}},MN=I9(()=>w9(1024,512,(J,Q)=>tQ(J,1024,512,4,Q),{repeat:0.006666666666666667,isColor:!0})),kN=I9(()=>w9(64,64,(J)=>{for(let Q=0;Q<4;Q++)for(let W=0;W<4;W++){let H=(Q+W)%4<2,$=J.createLinearGradient(Q*16,W*16,Q*16+(H?16:0),W*16+(H?0:16));$.addColorStop(0,H?"#15171a":"#24272c"),$.addColorStop(0.5,H?"#3a3e45":"#4a4f57"),$.addColorStop(1,H?"#15171a":"#24272c"),J.fillStyle=$,J.fillRect(Q*16,W*16,16,16)}},{repeat:0.125,isColor:!0})),H5=(J,Q)=>({color:J,metalness:1,roughness:Q,roughnessMap:ON()}),aQ=(J,Q)=>({color:J,roughness:Q,metalness:0,bumpMap:qN(),bumpScale:Q>0.5?0.5:0.12}),XK=(J,Q)=>({color:J,opacity:Q,transparent:!0,roughness:0.12,metalness:0,clearcoat:1,side:c1}),GK={Abs:()=>aQ("#3b3f46",0.42),Pbt:()=>aQ("#dcdde0",0.72),Polycarbonate:()=>XK("#dfe8f0",0.42),Acrylic:()=>XK("#bfe2f7",0.34),Pom:()=>aQ("#efeee8",0.34),Fr4:()=>({color:"#1f5b3d",roughness:0.42,metalness:0,clearcoat:0.5}),CarbonFiber:()=>({color:"#ffffff",map:kN(),roughness:0.34,metalness:0.2,clearcoat:1,clearcoatRoughness:0.12}),Wood:()=>({color:"#ffffff",map:MN(),roughness:0.58,metalness:0}),Aluminium:()=>H5("#c3c8cf",0.42),Steel:()=>H5("#a3a9b1",0.3),Brass:()=>H5("#dcb26a",0.26),Ceramic:()=>({color:"#f7f8fb",roughness:0.1,metalness:0,clearcoat:1}),Copper:()=>H5("#d07a4e",0.26),Titanium:()=>H5("#8f8b88",0.44)},LN=(J)=>["Aluminium","Steel","Brass","Copper","Titanium"].includes(J),B6=(J,Q)=>{let W=GK[J]();if(Q){if(W.color=Q,LN(J))W.roughness=0.5,W.metalness=0.72}return new R7({envMapIntensity:1,...W})},NK=(J,Q)=>{let{color:W,bumpMap:H,bumpScale:$,roughnessMap:K,...E}=GK[J]();return new R7({...E,map:Q,metalness:J==="Aluminium"?0.75:0,...J==="Polycarbonate"?{opacity:0.68}:{},...J==="Abs"?{roughness:0.36,clearcoat:0.25}:{}})},Y1=(J,Q={})=>new R7({color:J,roughness:0.5,metalness:0,...Q}),RK=(J,Q,W,H,$)=>{let K=document.createElement("canvas");K.width=Math.round(J*W),K.height=Math.round(Q*W);let E=K.getContext("2d"),Z=rQ($?21:9);E.scale(W,W),E.fillStyle="#10151c",E.fillRect(0,0,J,Q),E.strokeStyle="rgba(66,92,112,0.55)",E.lineWidth=0.35,H.forEach(({x:U,z:X},N)=>{let G=H[(N+1+Math.floor(Z()*3))%H.length],F=X+7+Z()*4;if(E.beginPath(),E.moveTo(U+3,X+4),E.lineTo(U+6,F),Math.abs(G.x-U)<70)E.lineTo(G.x-6,F),E.lineTo(G.x-3,G.z+4);else E.lineTo(U+6+Z()*24,F);E.stroke()}),H.forEach(({x:U,z:X,name:N})=>{if(E.strokeStyle="rgba(225,230,236,0.75)",E.lineWidth=0.25,!$)E.strokeRect(U-7,X-7,14,14);[[0,0,2,0],[-3.81,-2.54,0.75,1.3],[2.54,-5.08,0.75,1.3],[-5.08,0,0.85,0],[5.08,0,0.85,0]].forEach(([G,F,O,L])=>{let D=U+($?-G:G);if(L)E.fillStyle="#d9ae55",E.beginPath(),E.arc(D,X+F,L,0,7),E.fill();E.fillStyle="#05070a",E.beginPath(),E.arc(D,X+F,O,0,7),E.fill()}),E.fillStyle="rgba(225,230,236,0.8)",E.font="1.7px sans-serif",E.fillText(N,U+3,X+8.6)}),E.fillStyle="#e7ebf0",E.font="700 5px sans-serif",E.fillText("KEYTONE  REV 2",J*0.42,Q-1.6);let Y=new Z8(K);return Y.colorSpace=E8,Y.anisotropy=4,Y},FK=(J,Q,W)=>{let H=document.createElement("canvas");H.width=J,H.height=Q,W(H.getContext("2d"));let $=new Z8(H);return $.colorSpace=E8,$.anisotropy=8,$.userData.isOwn=!0,$},DK=()=>FK(1024,256,(J)=>{J.fillStyle="#1c150a",J.textAlign="center",J.textBaseline="middle",J.font="700 118px sans-serif",J.letterSpacing="26px",J.fillText("KEYTONE",524,104),J.font="500 34px sans-serif",J.letterSpacing="14px",J.fillText("CUSTOM MECHANICAL",519,204)}),qK=(J)=>FK(512,256,(Q)=>{Q.shadowColor=J,Q.fillStyle=J,Q.shadowBlur=44;for(let W=0;W<3;W++)Q.fillRect(64,60,384,136)}),OK=(J)=>{let Q=new U7,W=(K,E,Z,Y)=>{let U=new h1(new U8(...Z),new f8({color:new o0(K).multiplyScalar(E),side:c1}));U.position.set(...Y),Q.add(U)};W("#8d949f",1.15,[40,40,40],[0,0,0]),W("#ffffff",9,[14,0.2,7],[-3,12,-5]),W("#eaf2ff",6,[0.2,9,16],[-15,5,2]),W("#fff1de",5,[0.2,6,12],[15,4,4]),W("#ffffff",3.5,[22,3,0.2],[0,6,16]),W("#5d636d",1,[30,0.2,30],[0,-12,0]),W("#ffffff",3,[16,0.2,5],[4,-11,6]),W("#e8f0ff",2,[12,0.2,4],[-7,-11,-7]),W("#ffffff",2.2,[26,1.6,0.2],[0,0.5,17]);let H=new F7(J),{texture:$}=H.fromScene(Q,0.03);return H.dispose(),$};var h6=(J,Q,W,H={})=>({kind:"mx",bottom:J,top:Q,stem:W,...H}),MK={"kbs-cream":h6("#e9dfc6","#eee5cf","#efe6d2"),"kbs-holypanda":h6("#f4f4f1","#f7f7f5","#e0713f"),"kbs-alpaca":h6("#f3f1ea","#f7f5ef","#f0a3b9"),"kbs-turquoise":h6("#2f3338","#e8f3f4","#2fb9b1",{isClear:!0}),"kbs-blackink":h6("#2c2b33","#34323d","#1b1b1f",{isClear:!0}),"kbs-redink":h6("#7c1f22","#a5292c","#1f1a1b",{isClear:!0}),"kbs-mxblack":h6("#1d1e21","#232428","#17181a"),"kbs-mxbrown":h6("#1d1e21","#232428","#7d5033"),"kbs-mxblue":h6("#1d1e21","#232428","#2f78c4"),"kbs-boxnavy":h6("#24262b","#2b2e34","#24406f",{isBox:!0}),"kbs-buckling":{kind:"buckling",bottom:"#1f2023",top:"#26272b",stem:"#d9d7cf"},"kbs-bluealps":{kind:"alps",bottom:"#202226",top:"#2a2c31",stem:"#3f78b8"},"kbs-topre":{kind:"topre",bottom:"#8f9298",top:"#4b4e55",stem:"#6d5f8d"}},z9=(J,Q)=>Z1([c0(S0(0,0,4,1.28),J,Q,0.15),c0(S0(0,0,1.12,4),J,Q,0.15)]),i6=(J,Q,W,H,$=0.25)=>{let K=V6(J,1);return K.holes.push(Q5(Q,0.5)),G6(K,W,H,{bevel:$,curves:2})},kK=()=>[a1(0,0,1.95,-8.2,-5,16),a1(-5.08,0,0.8,-7.6,-5,10),a1(5.08,0,0.8,-7.6,-5,10)],LK=()=>Z1([c0(S0(-3.81,-2.54,1.3,0.5),-8.4,-4.8,0.1),c0(S0(2.54,-5.08,1.3,0.5),-8.4,-4.8,0.1),c0(S0(5.2,-3,0.35,3),-4.6,1.6,0.1)]),VN={mx:({isBox:J})=>({bottom:Z1([iQ([12.6,12.6],[13.9,13.9],-5,0,0.8),c0(S0(0,0,15.6),0,1.1,0.8,0.2),c0(S0(-7,0,0.6,4),-1.9,-1.4,0.1),c0(S0(7,0,0.6,4),-1.9,-1.4,0.1),...kK()]),top:Z1([i6(S0(0,0,14.6),S0(0,0,11.6,9.4),1.15,3.2),i6(S0(0,0.2,13),S0(0,0,J?7.6:7.4,J?7.6:5.6),3,5.4,0.35),i6(S0(0,0.3,11),S0(0,0,J?7.4:7.2,J?7.4:5.4),5.2,6.2,0.3),c0(S0(0,5.4,5.4,0.9),5.6,6.3,0.2)]),stem:Z1([c0(S0(0,0,7,5.2),0.6,5.6,0.5,0.15),c0(S0(-3.7,0,0.9,2.2),0.6,3.6,0.2),c0(S0(3.7,0,0.9,2.2),0.6,3.6,0.2),...J?[i6(S0(0,0,6.7),S0(0,0,5.4),5.4,9.1,0.15)]:[],z9(5.4,9.3),a1(0,0,1,-3,0.8,12)]),spring:V9(2.05,0.2,-4,1.2,8),contacts:LK()}),alps:()=>({bottom:Z1([iQ([12,11],[13.6,13.4],-5,0,0.6),c0(S0(0,0,15.4,14.2),0,1.2,0.5,0.2),...kK().slice(0,1)]),top:Z1([i6(S0(0,0,14.4,13),S0(0,0,8.4,6.4),1.2,4.2,0.3),i6(S0(0,0,11.6,9.6),S0(0,0,7.8,5.4),4,5.6,0.3)]),stem:Z1([c0(S0(0,0,7.4,5),0.6,5.8,0.4,0.15),i6(S0(0,0,6.2,3.9),S0(0,0,4.5,2.2),5.6,9.1,0.12),z9(5.6,9.2)]),spring:V9(1.9,0.2,-4,1,7),contacts:LK()}),topre:()=>({bottom:Z1([a1(0,0,6.2,-4.9,-3.9,28),new U6(2.6,5.6,3.4,28,1,!0).translate(0,-2.2,0).toNonIndexed(),a1(0,0,2.6,-0.7,-0.4,20)]),top:Z1([i6(S0(0,0,14.8),S0(0,0,8.4),-0.2,1.6,0.3),new U6(5.1,5.7,4,28,1,!0).translate(0,3.4,0).toNonIndexed(),new G7(4.1,5.1,28).rotateX(-Math.PI/2).translate(0,5.4,0).toNonIndexed()]),stem:Z1([new U6(3.9,3.9,6,24).translate(0,3,0).toNonIndexed(),z9(5.8,9.3)]),spring:new c7(3.4,3,20,5,!0).translate(0,-3,0).toNonIndexed(),contacts:a1(0,0,4.4,-5,-4.95,24)}),buckling:()=>({bottom:Z1([c0(S0(0,0,13.8),-5,0,0.8),c0(S0(0,0,15.4),0,1,0.8,0.2)]),top:Z1([new U6(5.4,6.2,5,28,1,!0).translate(0,3.4,0).toNonIndexed(),new G7(4.3,5.4,28).rotateX(-Math.PI/2).translate(0,5.9,0).toNonIndexed(),new U6(4.3,4.3,5,28,1,!0).scale(-1,1,1).translate(0,3.4,0).toNonIndexed()]),stem:Z1([i6(S0(0,0,5.8),S0(0,0,4.7),5.4,7.2,0.15),z9(5.6,9.3)]),spring:V9(1.7,0.24,-4,6.6,13),contacts:c0(S0(0,0,4,6),-4.95,-4.4,0.3)})},VK=(J)=>{let Q=MK[J]??MK["kbs-cream"];return{...Q,parts:VN[Q.kind](Q)}};var BN=7.5,g8=-5,BK=6.6,$5=-2.4,IK={body:0,foam:17,board:19,plateFoam:17,plate:15,frame:17,switches:20,caps:38},wK=3.6,r1=Object.keys(IK),wN=new Set(["Escape","Enter","NumpadEnter","Space"]),IN={Digit1:"!",Digit2:"@",Digit3:"#",Digit4:"$",Digit5:"%",Digit6:"^",Digit7:"&",Digit8:"*",Digit9:"(",Digit0:")",Minus:"_",Equal:"+",BracketLeft:"{",BracketRight:"}",Backslash:"|",Semicolon:":",Quote:'"',Comma:"<",Period:">",Slash:"?",Backquote:"~"},K5=(J,Q,W)=>{return Q.forEach((H)=>J.holes.push(Q5(H,W))),J};class eQ{constructor(){this.root=new M6,this.groups=Object.fromEntries(r1.map((J)=>[J,new M6])),this.root.add(...Object.values(this.groups)),this.lifts=Object.fromEntries(r1.map((J)=>[J,0])),this.keys=[],this.caps=new Map,this.build={}}set(J){let Q=this.build;this.build=J;let W=(...Z)=>Z.some((Y)=>JSON.stringify(Q[Y])!==JSON.stringify(J[Y]));if(W("layout"))this.placeKeys();let H=W("layout"),$=H||W("caseMaterial","caseWall","caseColor","weight","mount","pcbThickness","angle"),K=[],E=(Z,Y,U)=>{if(!Y)return;this.clear(this.groups[Z]),U.call(this,this.groups[Z]),K.push(Z)};return E("body",$,this.makeBody),E("frame",$,this.makeFrame),E("foam",H||W("foam","pcbThickness"),this.makeFoam),E("board",H||W("pcbThickness","tape","switchSheet","flexCuts"),this.makeBoard),E("plateFoam",H||W("plateFoam","plateThickness"),this.makePlateFoam),E("plate",H||W("plate","plateThickness","flexCuts","mount","light"),this.makePlate),E("switches",H||W("switchId","film","light"),this.makeSwitches),E("caps",H||W("profile","capMaterial","capWall","colors","blankCaps"),this.makeCaps),this.root.rotation.x=J.angle*Math.PI/180,this.place(),Q.layout?K:[]}placeKeys(){let J=JK[this.build.layout](),Q=Math.max(...J.map(($)=>$.x+$.w)),W=Math.max(...J.map(($)=>$.z+$.d)),H=[...new Set(J.map(($)=>$.z))].sort(($,K)=>$-K);this.width=Q*E1,this.depth=W*E1,this.keys=J.map(($)=>{let K=H.length-1-H.indexOf($.z);return{...$,name:`S${$.code.slice(0,5)}`,row:[3,3,2,1][K]??0,cx:($.x+$.w/2)*E1-this.width/2,cz:($.z+$.d/2)*E1-this.depth/2}}),this.area={x0:-this.width/2,z0:-this.depth/2,x1:this.width/2,z1:this.depth/2},this.outer=o1(this.area,BN),this.inner=o1(this.area,0.7)}get floor(){return g8-this.build.pcbThickness/10-4}clear(J){J.children.forEach((Q)=>{Q.geometry.dispose(),Q.material.map?.userData.isOwn&&Q.material.map.dispose(),Q.material.dispose(),Q.dispose?.()}),J.clear()}add(J,Q,W,{shadow:H=!0}={}){let $=new h1(Q,W);return $.castShadow=H&&!W.transparent,$.receiveShadow=!0,J.add($),$}slope(J,Q){let{position:W}=J.attributes,H=Math.tan(this.build.angle*Math.PI/180);for(let $=0;$<W.count;$++){let K=W.getY($);if(K<Q)W.setY($,K-(this.outer.z1-W.getZ($))*H)}return J.computeVertexNormals(),J}makeBody(J){let{caseMaterial:Q,caseColor:W,caseWall:H,weight:$,mount:K}=this.build,{outer:E,inner:Z,floor:Y}=this,U=B6(Q,W),X=Y-Math.min(H,9),N=K5(V6(E,7),[Z],2);if(this.add(J,G6(N,Y,$5,{curves:12}),U),this.add(J,this.slope(G6(V6(E,7),X,Y,{bevel:1,curves:12,steps:3}),Y-0.5),U),$!=="None"){let I=o1(S0(0,0,this.width*0.62,this.depth*0.46),0);this.add(J,this.slope(c0(I,X-0.5,X+1,5,0.3),Y),B6($)),this.add(J,this.slope(c0(o1(I,-4),X-0.8,X,3,0.25),Y),B6($));let R=new _6(80,20).rotateX(Math.PI/2).translate(0,X-0.83,0);this.add(J,this.slope(R,Y),Y1("#ffffff",{map:DK(),transparent:!0,roughness:0.8}),{shadow:!1})}let{x0:G,x1:F,z0:O,z1:L}=E,D=[[G+24,O+12],[F-24,O+12],[G+24,L-12],[F-24,L-12]].map(([I,R])=>c0(S0(I,R,26,8),X-1.8,X+0.6,3.9,0.5));this.add(J,this.slope(Z1(D),Y),Y1("#17181b",{roughness:0.92}));let q=[0.12,0.5,0.88].flatMap((I)=>[O+4.2,L-4.2].map((R)=>[G+(F-G)*I,R])),z=()=>Y1("#50555d",{metalness:1,roughness:0.32});this.add(J,this.slope(Z1(q.flatMap(([I,R])=>[a1(I,R,2.5,X-0.25,X+0.5,24)])),Y),z()),this.add(J,this.slope(Z1(q.map(([I,R])=>a1(I,R,1.25,X-0.32,X,6))),Y),Y1("#0b0c0e"));let P=G+this.width*0.16,B=(Y+$5)/2,w=(I,R,V)=>{let A=V6(S0(0,0,I,R),R/2-0.05);return G6(A,0,V,{curves:8}).rotateX(-Math.PI/2).translate(P,B,O+V-0.25)};if(this.add(J,w(12,5.4,0.35),Y1("#1a1b1e")),this.add(J,w(9.2,3.4,0.45),Y1("#b9bec5",{metalness:1,roughness:0.25})),this.add(J,w(8.2,2.4,0.55),Y1("#08090a")),K==="Tray"){let I=this.standoffs().map(([R,V])=>a1(R,V,2.2,Y,Y+3.8,16));this.add(J,Z1(I),B6("Brass"))}if(K==="Sandwich"||K==="Top"){let I=this.edgeSpots().map(([R,V])=>a1(R,V,1.7,Y,$5+0.3,14));this.add(J,Z1(I),B6("Brass"))}}standoffs(){let{x0:J,x1:Q,z0:W,z1:H}=this.area;return[0.17,0.5,0.83].flatMap(($)=>[W+E1,H-E1].map((K)=>[J+(Q-J)*$,K]))}edgeSpots(){let{x0:J,x1:Q,z0:W,z1:H}=this.inner;return[0.1,0.36,0.64,0.9].flatMap(($)=>[W-3,H+3].map((K)=>[J+(Q-J)*$,K]))}makeFrame(J){let{caseMaterial:Q,caseColor:W}=this.build,H=B6(Q,W),$=K5(V6(this.outer,7),[this.inner],1.6);this.add(J,G6($,$5+0.15,BK,{bevel:1.1,curves:12,steps:4}),H);let K=this.blanks().map((E)=>c0(E,$5+0.15,BK,1.4,0.7));if(K.length)this.add(J,Z1(K),H)}blanks(){let Q=Math.round(this.width/E1/0.25),W=Math.round(this.depth/E1/0.25),H=Array.from({length:W},()=>new Array(Q).fill(!1));this.keys.forEach(({x:K,z:E,w:Z,d:Y})=>{for(let U=Math.floor(E/0.25+0.01);U<(E+Y)/0.25-0.01;U++)for(let X=Math.floor(K/0.25+0.01);X<(K+Z)/0.25-0.01;X++)if(H[U])H[U][X]=!0});let $=[];for(let K=0;K<W;K++)for(let E=0;E<Q;E++){if(H[K][E])continue;let Z=E;while(Z<Q&&!H[K][Z])Z++;let Y=K;while(Y<W&&H[Y].slice(E,Z).every((N)=>!N))Y++;for(let N=K;N<Y;N++)H[N].fill(!0,E,Z);let U=(N)=>N?1.6:-0.7,X={x0:E*0.25*E1-this.width/2-U(E===0),x1:Z*0.25*E1-this.width/2+U(Z===Q),z0:K*0.25*E1-this.depth/2-U(K===0),z1:Y*0.25*E1-this.depth/2+U(Y===W)};if(X.x1-X.x0>2.2&&X.z1-X.z0>2.2)$.push(X)}return $}makeFoam(J){let{foam:Q}=this.build;if(!Q)return;let W=c0(o1(this.area,-1),this.floor+0.1,this.floor+0.3+Q*0.33,3,0.15);this.add(J,W,Y1("#2a2d33",{roughness:1}))}boardRect(){return o1(this.area,-0.6)}makeBoard(J){let{pcbThickness:Q,tape:W,switchSheet:H}=this.build,$=this.boardRect(),K=g8-Q/10,E=$.x1-$.x0,Z=$.z1-$.z0;this.add(J,c0($,K,g8,2),Y1("#1a2a24",{roughness:0.6}));let Y=(G)=>{let F=this.keys.map(({cx:D,cz:q,name:z})=>({x:(G?-D:D)-(G?-$.x1:$.x0),z:q-$.z0,name:z})),O=RK(E,Z,4,F,G);O.userData.isOwn=!0;let L=new _6(E-0.8,Z-0.8);if(G)L.rotateZ(Math.PI).rotateX(Math.PI/2);else L.rotateX(-Math.PI/2);L.translate(0,G?K-0.03:g8+0.03,0),this.add(J,L,Y1("#ffffff",{map:O,roughness:0.38,clearcoat:0.4}),{shadow:!1})};Y(!1),Y(!0),this.instances(J,Z1([c0(S0(-3.2,-3.8,10.5,4.6),K-1.85,K-0.05,0.8,0.15)]),Y1("#24262b",{roughness:0.6})),this.instances(J,Z1([c0(S0(-9.2,-2.6,2.2,2),K-1.2,K-0.05,0.2),c0(S0(3.2,-5,2.2,2),K-1.2,K-0.05,0.2)]),Y1("#c8ccd2",{metalness:1,roughness:0.3})),this.instances(J,c0(S0(6.6,4.4,1.6,3.4),K-1.1,K-0.05,0.2),Y1("#101113"));let U=$.x0+E*0.52,X=$.z0+Z*0.5+E1/2;this.add(J,c0(S0(U,X,7,7),K-1.1,K,0.2,0.1),Y1("#0c0d0f",{roughness:0.4}));let N=Array.from({length:12},(G,F)=>U-3.2+F*0.58).flatMap((G)=>[X-4,X+4].map((F)=>c0(S0(G,F,0.24,1.1),K-0.25,K,0.05)));this.add(J,Z1(N),Y1("#d5d9de",{metalness:1,roughness:0.25}),{shadow:!1});for(let G=0;G<W;G++){let F=[0,1].map((O)=>{let L=o1($,-3-G*1.5),D=(L.z0+L.z1)/2;return c0({...L,z0:O?D-1:L.z0,z1:O?L.z1:D+1},K-2.1-G*0.16,K-1.98-G*0.16,0.4)});this.add(J,Z1(F),Y1(["#4f86c6","#5c93d2","#6aa0dc"][G],{roughness:0.8}),{shadow:!1})}if(H)this.add(J,c0(o1($,-1),g8+0.1,g8+0.35,1),Y1("#f4f6f8",{transparent:!0,opacity:0.4,roughness:0.4}))}instances(J,Q,W,H=this.keys){let $=new e5(Q,W,H.length),K=new X1;return H.forEach(({cx:E,cz:Z},Y)=>$.setMatrixAt(Y,K.makeTranslation(E,0,Z))),$.castShadow=!W.transparent,$.receiveShadow=!0,$.frustumCulled=!1,J.add($),$}cutouts(J){let Q=this.keys.map(({cx:W,cz:H})=>S0(W,H,J));return this.keys.forEach(({cx:W,cz:H,w:$})=>{let K=W5($);if(K)[-K,K].forEach((E)=>Q.push(S0(W+E,H+0.6,J/2,J-0.6)))}),Q}makePlateFoam(J){let{plateFoam:Q,plateThickness:W}=this.build;if(!Q)return;let H=-W/10-0.05,$=H-g8-0.4,K=K5(V6(this.boardRect(),2),this.cutouts(14.3),0.2);this.add(J,G6(K,H-$*(0.25+Q*0.075),H,{curves:2}),Y1("#3b3f47",{roughness:1}))}makePlate(J){let{plate:Q,plateThickness:W,flexCuts:H,mount:$,light:K}=this.build,E=W/10,Z=$==="Sandwich"?o1(this.outer,-0.6):this.boardRect(),Y=K5(V6(Z,$==="Sandwich"?6.6:2),this.cutouts(14),0.3);if(H)this.flexSlots().forEach((L)=>Y.holes.push(Q5(L,0.65)));let U=B6(Q);if(K)U.emissive.set(K),U.emissiveIntensity=0.9;this.add(J,G6(Y,-E,0,{curves:3}),U);let{x0:X,x1:N,z0:G,z1:F}=Z,O=[0.1,0.3,0.5,0.7,0.9].map((L)=>X+(N-X)*L);if($==="Gasket"){let L=O.flatMap((q)=>[G-1.6,F+1.6].map((z)=>S0(q,z,17,4)));this.add(J,Z1(L.map((q)=>c0(q,-E,0,1))),U);let D=L.flatMap((q)=>[c0(o1(q,-0.5),0,1.6,0.8,0.2),c0(o1(q,-0.5),-E-1.6,-E,0.8,0.2)]);this.add(J,Z1(D),Y1("#4b4f57",{roughness:0.95}))}if($==="ORing"){let L=-E/2,D=[[X,G],[N,G],[N,F],[X,F],[X,G]].flatMap(([q,z],P,B)=>{let[w,I]=B[P+1]??[q,z];return[0,0.1,0.5,0.9].map((R)=>[q+(w-q)*R,L,z+(I-z)*R])}).slice(0,-3);this.add(J,B9(D,1.5),Y1("#1d1e21",{roughness:0.85}))}if($==="LeafSpring"){let L=O.flatMap((D)=>[G,F].map((q)=>B9([[D-13,-E-2.6,q],[D-6,-E-0.8,q],[D,-E-0.4,q],[D+6,-E-0.8,q],[D+13,-E-2.6,q]],0.7)));this.add(J,Z1(L),B6("Steel"))}if($==="Top"||$==="Sandwich"||$==="Tray"){let L=$==="Tray"?this.standoffs():this.edgeSpots().map(([D,q])=>[D,q]);if($==="Top")this.add(J,Z1(L.map(([D,q])=>c0(S0(D,q*0.985,9,6),-E,0,2.6))),U);this.add(J,Z1(L.map(([D,q])=>a1(D,q,1.9,0,1,20))),Y1("#6c727b",{metalness:1,roughness:0.3}))}this.makeStabilizers(J)}flexSlots(){let J=[...new Set(this.keys.filter(({d:H})=>H===1).map(({z:H})=>H))].sort((H,$)=>H-$).slice(1),Q=Math.round(this.width/E1/3),W=this.width/Q;return J.flatMap((H)=>Array.from({length:Q},($,K)=>S0(-this.width/2+W*(K+0.5),H*E1-this.depth/2,W-9,1.4)))}makeStabilizers(J){let Q=this.keys.filter(({w:$})=>W5($));if(!Q.length)return;let W=[],H=[];Q.forEach(({cx:$,cz:K,w:E})=>{let Z=W5(E);[-Z,Z].forEach((Y)=>{W.push(c0(S0($+Y,K+0.6,6.4,12.6),-4.8,3.2,0.6,0.3)),W.push(c0(S0($+Y,K,3.8,1.2),3,6.4,0.1)),W.push(c0(S0($+Y,K,1.1,3.8),3,6.4,0.1))}),H.push(B9([[$-Z,0.8,K-2],[$-Z,0.8,K-7.2],[$-Z*0.5,0.8,K-7.6],[$+Z*0.5,0.8,K-7.6],[$+Z,0.8,K-7.2],[$+Z,0.8,K-2]],0.75))}),this.add(J,Z1(W),Y1("#e8e4da",{roughness:0.45})),this.add(J,Z1(H),Y1("#e0b862",{metalness:1,roughness:0.22}))}makeSwitches(J){let{switchId:Q,film:W,light:H}=this.build,{parts:$,bottom:K,top:E,stem:Z,isClear:Y}=VK(Q),U=(N)=>Y1(N,Y?{transparent:!0,opacity:0.62,roughness:0.12,clearcoat:1}:{roughness:0.38});if(this.instances(J,$.bottom,Y1(K,{roughness:0.42,side:c1})).userData={float:0,isInner:!0},this.instances(J,$.contacts,Y1("#dcaa58",{metalness:1,roughness:0.25})).userData={float:0,isInner:!0},this.instances(J,$.spring,Y1("#d4d8de",{metalness:1,roughness:0.2})).userData={float:5,isInner:!0},this.stems=this.instances(J,$.stem,Y1(Z,{roughness:0.34})),this.stems.userData.float=11,this.instances(J,$.top,U(E)).userData.float=19,W){let N=K5(V6(S0(0,0,14.8),0.8),[S0(0,0,12.4)],0.5);this.instances(J,G6(N,1.05,1.18,{curves:2}),Y1("#e2574c",{transparent:!0,opacity:0.8})).userData.float=15}let X=Y1(H??"#eef1f4",H?{emissive:H,emissiveIntensity:2.4}:{roughness:0.2});this.instances(J,c0(S0(0,4.9,3,1.6),1.2,H?6.5:4.6,0.3),X).userData.float=0}makeCaps(J){let{profile:Q,capMaterial:W,capWall:H,colors:$,blankCaps:K}=this.build;this.caps.clear();let E=Math.min(6.4,2880/this.width),Z=document.createElement("canvas");Z.width=Math.round(this.width*E),Z.height=Math.round(this.depth*E);let Y=Z.getContext("2d");if(Y.scale(E,E),W==="Wood")tQ(Y,this.width,this.depth,0.8);let U=new Z8(Z);U.colorSpace=E8,U.anisotropy=8,U.userData.isOwn=!0;let X=NK(W,U);this.keys.forEach((N)=>{let G=wN.has(N.code)?"accent":WK(N.code)?"base":"modifier";if(W!=="Wood")Y.fillStyle=$[G],Y.fillRect(N.x*E1,N.z*E1,N.w*E1,N.d*E1);let{back:F,front:O}=oQ[Q];if(!K)this.paintLegend(Y,N,$[`${G}Legend`],(F-O)/2);let{geometry:L,height:D}=UK({width:N.w,depth:N.d,row:N.row,profileName:Q,wall:H/10,isSpace:N.code==="Space",toUv:(z,P)=>[(N.cx+z+this.width/2)/this.width,1-(N.cz+P+this.depth/2)/this.depth],plainUv:[(N.x*E1+1.2)/this.width,1-(N.z*E1+1.2)/this.depth]}),q=this.add(J,L,X);q.userData={code:N.code,seat:Q==="Low"?6.7:5.7,height:D},q.position.set(N.cx,q.userData.seat,N.cz),this.caps.set(N.code,q)}),U.needsUpdate=!0}paintLegend(J,{code:Q,x:W,z:H,w:$,d:K},E,Z){let Y=QK(Q);if(!Y)return;let U=W*E1,X=H*E1+Z;J.fillStyle=E,J.textBaseline="middle";let N=IN[Q];if(N){J.textAlign="center",J.font="600 4.1px sans-serif",J.fillText(N,U+$*E1/2-2.4,X+K*E1/2-2.7),J.fillText(Y,U+$*E1/2-2.4,X+K*E1/2+2.6);return}if(Y.length===1){J.textAlign="center",J.font="600 5.6px sans-serif",J.fillText(Y,U+$*E1/2-1.6,X+K*E1/2-1.2);return}J.textAlign=$>1.2?"left":"center",J.font="600 3px sans-serif",J.fillText(Y,$>1.2?U+5:U+$*E1/2,X+K*E1/2)}place(){let J=0;r1.forEach(($)=>{J+=IK[$]*this.lifts[$],this.groups[$].position.y=J});let Q=this.lifts.switches,W=Object.values(this.lifts).some(($)=>Math.abs($)>0.01),H=W||["Polycarbonate","Acrylic"].includes(this.build.caseMaterial);["foam","board","plateFoam"].forEach(($)=>{this.groups[$].visible=H}),this.groups.switches.children.forEach(($)=>{$.position.y=$.userData.float*Q,$.visible=W||!$.userData.isInner})}press(J,Q){let W=this.caps.get(J);if(!W)return;W.position.y=W.userData.seat-Q*wK;let H=this.keys.findIndex((E)=>E.code===J),{cx:$,cz:K}=this.keys[H];this.stems.setMatrixAt(H,new X1().makeTranslation($,-Q*wK,K)),this.stems.instanceMatrix.needsUpdate=!0}}var o6={yaw:0.42,pitch:0.62},zK=1.45,KW=9,PK=7,zN=240,PN=80,CK={min:0.55,max:2.6},d1=document.querySelector("canvas"),b1=new dQ({canvas:d1,alpha:!0,antialias:!0,powerPreference:"high-performance"});b1.setPixelRatio(Math.min(window.devicePixelRatio,2));b1.toneMapping=y7;b1.toneMappingExposure=1.02;b1.shadowMap.enabled=!0;b1.shadowMap.type=I8;b1.shadowMap.autoUpdate=!1;var p8=new U7;p8.environment=OK(b1);p8.environmentIntensity=0.62;var w6=new n1(24,1,60,4000),G8=new N9("#fff6ea",2.1);G8.position.set(-170,330,150);G8.castShadow=!0;G8.shadow.mapSize.set(2048,2048);Object.assign(G8.shadow.camera,{left:-270,right:270,top:230,bottom:-230,near:40,far:800});G8.shadow.normalBias=0.5;G8.shadow.bias=-0.0006;G8.shadow.radius=3;p8.add(G8);var C1=new eQ;p8.add(C1.root);var k7=new M6;p8.add(k7);var p0={...o6,zoom:1,yawSpeed:0,pitchSpeed:0,goal:null},E5=Object.fromEntries(r1.map((J)=>[J,{value:0,speed:0,target:0}])),r6=new Map,JW=!1;var WW=[],a6=null,TK="",C9=0,P9=0,t6=()=>{if(C9||!a6||document.hidden)return;P9=0,C9=requestAnimationFrame(xK)},yK=(J=d1.clientWidth||1,Q=d1.clientHeight||1)=>{w6.aspect=J/Q;let W=C1.groups.caps.position.y,H=C1.width/2+24,$=C1.depth/2+20,K=Math.abs(Math.cos(o6.yaw))*H+Math.abs(Math.sin(o6.yaw))*$,E=(Math.abs(Math.sin(o6.yaw))*H+$)*Math.sin(o6.pitch)+W*0.44+20,Z=Math.tan(w6.fov*Math.PI/360),U=(Math.max(K/(Z*w6.aspect),E/Z)*1.02+$*0.5)/p0.zoom,X=W*0.46-19;w6.position.set(Math.sin(p0.yaw)*Math.cos(p0.pitch)*U,X+Math.sin(p0.pitch)*U,Math.cos(p0.yaw)*Math.cos(p0.pitch)*U),w6.near=Math.max(5,U-500),w6.far=U+700,w6.lookAt(0,X,0),w6.updateProjectionMatrix(),k7.visible=p0.pitch>0.04},bK=()=>{b1.setSize(d1.clientWidth,d1.clientHeight,!1),t6()},AK=(J,Q,W,H)=>{if(J.speed+=(Q*(J.target-J.value)-W*J.speed)*H,J.value+=J.speed*H,Math.abs(J.target-J.value)>0.0005||Math.abs(J.speed)>0.004)return!0;return J.value=J.target,J.speed=0,!1};function xK(J){C9=0;let Q=P9?Math.min(0.05,(J-P9)/1000):0.016666666666666666;P9=J;let W=!1,H=!1,$=Math.ceil(Q/0.004);for(let K=0;K<$;K++){let E=Q/$;r1.forEach((Z)=>{if(AK(E5[Z],190,21,E))H=!0}),r6.forEach((Z,Y)=>{let U=AK(Z,Z.target?3200:1100,Z.target?95:42,E);if(H=!0,!U&&!Z.target)r6.delete(Y)})}if(H)r1.forEach((K)=>{C1.lifts[K]=E5[K].value}),C1.place(),r6.forEach((K,E)=>C1.press(E,K.value)),b1.shadowMap.needsUpdate=!0;if(p0.goal){let K=1-Math.exp(-Q*5);if(["yaw","pitch","zoom"].forEach((E)=>{p0[E]+=(p0.goal[E]-p0[E])*K}),["yaw","pitch","zoom"].every((E)=>Math.abs(p0.goal[E]-p0[E])<0.001))p0.goal=null;W=!0}else if(!N6.size&&Math.hypot(p0.yawSpeed,p0.pitchSpeed)>0.02){p0.yaw+=p0.yawSpeed*Q,p0.pitch=gK(p0.pitch+p0.pitchSpeed*Q);let K=Math.exp(-Q*2.6);p0.yawSpeed*=K,p0.pitchSpeed*=K,W=!0}if(yK(),b1.render(p8,w6),W||H||N6.size)C9=requestAnimationFrame(xK)}var gK=(J)=>Math.min(zK,Math.max(-zK,J)),_K=(J)=>{let Q=[J,a6.layout,a6.light].join();if(Q===TK)return;TK=Q,C1.clear(k7);let W=o1(C1.outer,14),H={Mat:()=>[Y1("#2c3038",{roughness:1}),2.4],Wood:()=>[B6("Wood"),9],Glass:()=>[Y1("#a9c9cf",{transparent:!0,opacity:0.38,roughness:0.05,clearcoat:1}),6]},[$,K]=H[J](),E=new h1(c0(W,-K,0,12,0.7),$);if(E.receiveShadow=!0,k7.add(E),!a6.light)return;let Z=new h1(new _6((C1.width+15)*1.33,(C1.depth+15)*1.88).rotateX(-Math.PI/2).translate(0,0.15,0),new f8({map:qK(a6.light),transparent:!0,opacity:0.85,depthWrite:!1}));k7.add(Z)},SK=()=>{let J=new L6().setFromObject(C1.groups.body);k7.position.y=J.min.y-C1.groups.body.position.y},QW=(J,Q,W=0)=>{let H=()=>{J.forEach(($)=>{E5[$].target=Q}),t6()};if(W)WW.push(setTimeout(H,W));else H()},jK=()=>{WW.forEach(clearTimeout),WW=[]},pK=(J)=>{if(!C1.caps.has(J))return;let Q=r6.get(J)??{value:0,speed:0};r6.set(J,Object.assign(Q,{target:1,time:performance.now()})),t6()},HW=(J)=>{let Q=r6.get(J);if(!Q)return;setTimeout(()=>{Q.target=0,t6()},Math.max(0,PN-(performance.now()-Q.time)))};window.builder3d={photo(J,Q,W,H){a6=Q,C1.set(Q),_K(Q.desk),SK(),r1.forEach(($)=>{C1.lifts[$]=0}),C1.place(),Object.assign(p0,o6,{zoom:1}),b1.setPixelRatio(1),b1.setSize(W,H,!1),yK(W,H),b1.shadowMap.needsUpdate=!0,b1.render(p8,w6),window.host?.onPhoto(J,d1.toDataURL("image/webp",0.92))},stats:()=>({...b1.info.render,yaw:p0.yaw,pitch:p0.pitch,zoom:p0.zoom}),set(J){let Q=!a6;a6=J,r6.forEach((H,$)=>C1.press($,0)),r6.clear();let W=C1.set(J);if(_K(J.desk),SK(),b1.shadowMap.needsUpdate=!0,W.length&&!JW){jK();let H=Math.min(...W.map((K)=>r1.indexOf(K)).filter((K)=>K>0),r1.length),$=r1.slice(W.length>6?1:H);if($.length)$.filter((E)=>E!=="frame"||H<=r1.indexOf("frame")).slice(0,1).forEach((E)=>{E5[E].value=Math.max(E5[E].value,0.55)}),QW($,0)}if(bK(),Q)b1.shadowMap.needsUpdate=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>window.host?.onShown()))},apart(J,Q=!0){if(J===JW)return;if(JW=J,jK(),J||!Q)QW(r1,J?1:0);else r1.slice(1).forEach((W,H)=>QW([W],0,zN*(H+1)))},press:pK,release:HW,releaseAll(){[...r6.keys()].forEach(HW)},home(){let J=Math.round((p0.yaw-o6.yaw)/(Math.PI*2));p0.goal={yaw:o6.yaw+J*Math.PI*2,pitch:o6.pitch,zoom:1},p0.yawSpeed=p0.pitchSpeed=0,t6()},look(J,Q,W=1){Object.assign(p0,{yaw:J,pitch:Q,zoom:W,goal:null}),t6()}};var N6=new Map,fK=new R9,Z5=0,$W=0,X8=null,hK=0,CN=({clientX:J,clientY:Q})=>{let W=new Y0(J/d1.clientWidth*2-1,1-Q/d1.clientHeight*2);return fK.setFromCamera(W,w6),fK.intersectObjects(C1.groups.caps.children,!1)[0]?.object.userData.code},lK=()=>{let[J,Q]=[...N6.values()];return Math.hypot(J.x-Q.x,J.y-Q.y)},EW=()=>{if(!X8)return;HW(X8),X8=null};d1.addEventListener("pointerdown",(J)=>{if(!a6)return;if(d1.setPointerCapture(J.pointerId),N6.set(J.pointerId,{x:J.clientX,y:J.clientY,time:J.timeStamp}),p0.goal=null,p0.yawSpeed=p0.pitchSpeed=0,N6.size===1){if(Z5=0,X8=CN(J)??null,X8)pK(X8)}else if(N6.size===2)Z5=KW+1,EW(),$W=lK();t6()});d1.addEventListener("pointermove",(J)=>{let Q=N6.get(J.pointerId);if(!Q)return;let W=J.clientX-Q.x,H=J.clientY-Q.y,$=Math.max(0.004,(J.timeStamp-Q.time)/1000);if(N6.set(J.pointerId,{x:J.clientX,y:J.clientY,time:J.timeStamp}),N6.size===2){let E=lK();p0.zoom=Math.min(CK.max,Math.max(CK.min,p0.zoom*E/Math.max(1,$W))),$W=E;return}if(Z5+=Math.hypot(W,H),Z5<KW)return;EW();let K=Math.PI*2/Math.max(260,d1.clientWidth);p0.yaw-=W*K,p0.pitch=gK(p0.pitch+H*K),p0.yawSpeed=p0.yawSpeed*0.6-W*K/$*0.4,p0.pitchSpeed=p0.pitchSpeed*0.6+H*K/$*0.4,N6.get(J.pointerId).moved=J.timeStamp});var vK=(J)=>Math.min(PK,Math.max(-PK,J)),mK=(J)=>{let Q=N6.get(J.pointerId);if(!Q)return;if(N6.delete(J.pointerId),p0.yawSpeed=vK(p0.yawSpeed),p0.pitchSpeed=vK(p0.pitchSpeed),J.timeStamp-Q.time>80)p0.yawSpeed=p0.pitchSpeed=0;if(J.type==="pointerup"&&Z5<KW){if(X8)window.host?.onTap(X8);else if(J.timeStamp-hK<320)window.builder3d.home();hK=J.timeStamp}EW(),t6()};d1.addEventListener("pointerup",mK);d1.addEventListener("pointercancel",mK);d1.addEventListener("webglcontextlost",()=>window.host?.onLost());new ResizeObserver(bK).observe(d1);document.addEventListener("visibilitychange",t6);window.host?.onReady();})();
