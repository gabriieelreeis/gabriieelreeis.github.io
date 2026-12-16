(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,37756,a=>{"use strict";let b,c,d,e;var f="srgb",g="srgb-linear",h="linear",i="srgb",j="300 es";function k(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var l={};function m(...a){console.log("THREE."+a.shift(),...a)}function n(a){let b=a[0];if("string"==typeof b&&b.startsWith("TSL:")){let b=a[1];b&&b.isStackTrace?a[0]+=" "+b.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function o(...a){let b="THREE."+(a=n(a)).shift();{let c=a[0];c&&c.isStackTrace?console.warn(c.getError(b)):console.warn(b,...a)}}function p(...a){let b="THREE."+(a=n(a)).shift();{let c=a[0];c&&c.isStackTrace?console.error(c.getError(b)):console.error(b,...a)}}function q(...a){let b=a.join(" ");b in l||(l[b]=!0,o(...a))}var r={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},s=class{addEventListener(a,b){void 0===this._listeners&&(this._listeners={});let c=this._listeners;void 0===c[a]&&(c[a]=[]),-1===c[a].indexOf(b)&&c[a].push(b)}hasEventListener(a,b){let c=this._listeners;return void 0!==c&&void 0!==c[a]&&-1!==c[a].indexOf(b)}removeEventListener(a,b){let c=this._listeners;if(void 0===c)return;let d=c[a];if(void 0!==d){let a=d.indexOf(b);-1!==a&&d.splice(a,1)}}dispatchEvent(a){let b=this._listeners;if(void 0===b)return;let c=b[a.type];if(void 0!==c){a.target=this;let b=c.slice(0);for(let c=0,d=b.length;c<d;c++)b[c].call(this,a);a.target=null}}},t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u=1234567,v=Math.PI/180,w=180/Math.PI;function x(){let a=0xffffffff*Math.random()|0,b=0xffffffff*Math.random()|0,c=0xffffffff*Math.random()|0,d=0xffffffff*Math.random()|0;return(t[255&a]+t[a>>8&255]+t[a>>16&255]+t[a>>24&255]+"-"+t[255&b]+t[b>>8&255]+"-"+t[b>>16&15|64]+t[b>>24&255]+"-"+t[63&c|128]+t[c>>8&255]+"-"+t[c>>16&255]+t[c>>24&255]+t[255&d]+t[d>>8&255]+t[d>>16&255]+t[d>>24&255]).toLowerCase()}function y(a,b,c){return Math.max(b,Math.min(c,a))}function z(a,b){return(a%b+b)%b}function A(a,b,c){return(1-c)*a+c*b}function B(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function C(a){switch(a.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function D(a,b){if(b.constructor===Float32Array)return a;let c=C(b);if(void 0===c)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(a/c,-1)}function E(a,b){if(b.constructor===Float32Array)return a;let c=C(b);if(void 0===c)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(a*c)}var F=class{static{this.prototype.isVector2=!0}constructor(a=0,b=0){this.x=a,this.y=b}get width(){return this.x}set width(a){this.x=a}get height(){return this.y}set height(a){this.y=a}set(a,b){return this.x=a,this.y=b,this}setScalar(a){return this.x=a,this.y=a,this}setX(a){return this.x=a,this}setY(a){return this.y=a,this}setComponent(a,b){switch(a){case 0:this.x=b;break;case 1:this.y=b;break;default:throw Error("THREE.Vector2: index is out of range: "+a)}return this}getComponent(a){switch(a){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+a)}}clone(){return new this.constructor(this.x,this.y)}copy(a){return this.x=a.x,this.y=a.y,this}add(a){return this.x+=a.x,this.y+=a.y,this}addScalar(a){return this.x+=a,this.y+=a,this}addVectors(a,b){return this.x=a.x+b.x,this.y=a.y+b.y,this}addScaledVector(a,b){return this.x+=a.x*b,this.y+=a.y*b,this}sub(a){return this.x-=a.x,this.y-=a.y,this}subScalar(a){return this.x-=a,this.y-=a,this}subVectors(a,b){return this.x=a.x-b.x,this.y=a.y-b.y,this}multiply(a){return this.x*=a.x,this.y*=a.y,this}multiplyScalar(a){return this.x*=a,this.y*=a,this}divide(a){return this.x/=a.x,this.y/=a.y,this}divideScalar(a){return this.multiplyScalar(1/a)}applyMatrix3(a){let b=this.x,c=this.y,d=a.elements;return this.x=d[0]*b+d[3]*c+d[6],this.y=d[1]*b+d[4]*c+d[7],this}min(a){return this.x=Math.min(this.x,a.x),this.y=Math.min(this.y,a.y),this}max(a){return this.x=Math.max(this.x,a.x),this.y=Math.max(this.y,a.y),this}clamp(a,b){return this.x=y(this.x,a.x,b.x),this.y=y(this.y,a.y,b.y),this}clampScalar(a,b){return this.x=y(this.x,a,b),this.y=y(this.y,a,b),this}clampLength(a,b){let c=this.length();return this.divideScalar(c||1).multiplyScalar(y(c,a,b))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(a){return this.x*a.x+this.y*a.y}cross(a){return this.x*a.y-this.y*a.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(a){let b=Math.sqrt(this.lengthSq()*a.lengthSq());return 0===b?Math.PI/2:Math.acos(y(this.dot(a)/b,-1,1))}distanceTo(a){return Math.sqrt(this.distanceToSquared(a))}distanceToSquared(a){let b=this.x-a.x,c=this.y-a.y;return b*b+c*c}manhattanDistanceTo(a){return Math.abs(this.x-a.x)+Math.abs(this.y-a.y)}setLength(a){return this.normalize().multiplyScalar(a)}lerp(a,b){return this.x+=(a.x-this.x)*b,this.y+=(a.y-this.y)*b,this}lerpVectors(a,b,c){return this.x=a.x+(b.x-a.x)*c,this.y=a.y+(b.y-a.y)*c,this}equals(a){return a.x===this.x&&a.y===this.y}fromArray(a,b=0){return this.x=a[b],this.y=a[b+1],this}toArray(a=[],b=0){return a[b]=this.x,a[b+1]=this.y,a}fromBufferAttribute(a,b){return this.x=a.getX(b),this.y=a.getY(b),this}rotateAround(a,b){let c=Math.cos(b),d=Math.sin(b),e=this.x-a.x,f=this.y-a.y;return this.x=e*c-f*d+a.x,this.y=e*d+f*c+a.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},G=class{constructor(a=0,b=0,c=0,d=1){this.isQuaternion=!0,this._x=a,this._y=b,this._z=c,this._w=d}static slerpFlat(a,b,c,d,e,f,g){let h=c[d+0],i=c[d+1],j=c[d+2],k=c[d+3],l=e[f+0],m=e[f+1],n=e[f+2],o=e[f+3];if(k!==o||h!==l||i!==m||j!==n){let a=h*l+i*m+j*n+k*o;a<0&&(l=-l,m=-m,n=-n,o=-o,a=-a);let b=1-g;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);h=h*(b=Math.sin(b*c)/d)+l*(g=Math.sin(g*c)/d),i=i*b+m*g,j=j*b+n*g,k=k*b+o*g}else{h=h*b+l*g,i=i*b+m*g;let a=1/Math.sqrt(h*h+i*i+(j=j*b+n*g)*j+(k=k*b+o*g)*k);h*=a,i*=a,j*=a,k*=a}}a[b]=h,a[b+1]=i,a[b+2]=j,a[b+3]=k}static multiplyQuaternionsFlat(a,b,c,d,e,f){let g=c[d],h=c[d+1],i=c[d+2],j=c[d+3],k=e[f],l=e[f+1],m=e[f+2],n=e[f+3];return a[b]=g*n+j*k+h*m-i*l,a[b+1]=h*n+j*l+i*k-g*m,a[b+2]=i*n+j*m+g*l-h*k,a[b+3]=j*n-g*k-h*l-i*m,a}get x(){return this._x}set x(a){this._x=a,this._onChangeCallback()}get y(){return this._y}set y(a){this._y=a,this._onChangeCallback()}get z(){return this._z}set z(a){this._z=a,this._onChangeCallback()}get w(){return this._w}set w(a){this._w=a,this._onChangeCallback()}set(a,b,c,d){return this._x=a,this._y=b,this._z=c,this._w=d,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(a){return this._x=a.x,this._y=a.y,this._z=a.z,this._w=a.w,this._onChangeCallback(),this}setFromEuler(a,b=!0){let c=a._x,d=a._y,e=a._z,f=a._order,g=Math.cos,h=Math.sin,i=g(c/2),j=g(d/2),k=g(e/2),l=h(c/2),m=h(d/2),n=h(e/2);switch(f){case"XYZ":this._x=l*j*k+i*m*n,this._y=i*m*k-l*j*n,this._z=i*j*n+l*m*k,this._w=i*j*k-l*m*n;break;case"YXZ":this._x=l*j*k+i*m*n,this._y=i*m*k-l*j*n,this._z=i*j*n-l*m*k,this._w=i*j*k+l*m*n;break;case"ZXY":this._x=l*j*k-i*m*n,this._y=i*m*k+l*j*n,this._z=i*j*n+l*m*k,this._w=i*j*k-l*m*n;break;case"ZYX":this._x=l*j*k-i*m*n,this._y=i*m*k+l*j*n,this._z=i*j*n-l*m*k,this._w=i*j*k+l*m*n;break;case"YZX":this._x=l*j*k+i*m*n,this._y=i*m*k+l*j*n,this._z=i*j*n-l*m*k,this._w=i*j*k-l*m*n;break;case"XZY":this._x=l*j*k-i*m*n,this._y=i*m*k-l*j*n,this._z=i*j*n+l*m*k,this._w=i*j*k+l*m*n;break;default:o("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return!0===b&&this._onChangeCallback(),this}setFromAxisAngle(a,b){let c=b/2,d=Math.sin(c);return this._x=a.x*d,this._y=a.y*d,this._z=a.z*d,this._w=Math.cos(c),this._onChangeCallback(),this}setFromRotationMatrix(a){let b=a.elements,c=b[0],d=b[4],e=b[8],f=b[1],g=b[5],h=b[9],i=b[2],j=b[6],k=b[10],l=c+g+k;if(l>0){let a=.5/Math.sqrt(l+1);this._w=.25/a,this._x=(j-h)*a,this._y=(e-i)*a,this._z=(f-d)*a}else if(c>g&&c>k){let a=2*Math.sqrt(1+c-g-k);this._w=(j-h)/a,this._x=.25*a,this._y=(d+f)/a,this._z=(e+i)/a}else if(g>k){let a=2*Math.sqrt(1+g-c-k);this._w=(e-i)/a,this._x=(d+f)/a,this._y=.25*a,this._z=(h+j)/a}else{let a=2*Math.sqrt(1+k-c-g);this._w=(f-d)/a,this._x=(e+i)/a,this._y=(h+j)/a,this._z=.25*a}return this._onChangeCallback(),this}setFromUnitVectors(a,b){let c=a.dot(b)+1;return c<1e-8?(c=0,Math.abs(a.x)>Math.abs(a.z)?(this._x=-a.y,this._y=a.x,this._z=0):(this._x=0,this._y=-a.z,this._z=a.y)):(this._x=a.y*b.z-a.z*b.y,this._y=a.z*b.x-a.x*b.z,this._z=a.x*b.y-a.y*b.x),this._w=c,this.normalize()}angleTo(a){return 2*Math.acos(Math.abs(y(this.dot(a),-1,1)))}rotateTowards(a,b){let c=this.angleTo(a);if(0===c)return this;let d=Math.min(1,b/c);return this.slerp(a,d),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(a){return this._x*a._x+this._y*a._y+this._z*a._z+this._w*a._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let a=this.length();return 0===a?(this._x=0,this._y=0,this._z=0,this._w=1):(a=1/a,this._x=this._x*a,this._y=this._y*a,this._z=this._z*a,this._w=this._w*a),this._onChangeCallback(),this}multiply(a){return this.multiplyQuaternions(this,a)}premultiply(a){return this.multiplyQuaternions(a,this)}multiplyQuaternions(a,b){let c=a._x,d=a._y,e=a._z,f=a._w,g=b._x,h=b._y,i=b._z,j=b._w;return this._x=c*j+f*g+d*i-e*h,this._y=d*j+f*h+e*g-c*i,this._z=e*j+f*i+c*h-d*g,this._w=f*j-c*g-d*h-e*i,this._onChangeCallback(),this}slerp(a,b){let c=a._x,d=a._y,e=a._z,f=a._w,g=this.dot(a);g<0&&(c=-c,d=-d,e=-e,f=-f,g=-g);let h=1-b;if(g<.9995){let a=Math.acos(g),i=Math.sin(a);h=Math.sin(h*a)/i,b=Math.sin(b*a)/i,this._x=this._x*h+c*b,this._y=this._y*h+d*b,this._z=this._z*h+e*b,this._w=this._w*h+f*b,this._onChangeCallback()}else this._x=this._x*h+c*b,this._y=this._y*h+d*b,this._z=this._z*h+e*b,this._w=this._w*h+f*b,this.normalize();return this}slerpQuaternions(a,b,c){return this.copy(a).slerp(b,c)}random(){let a=2*Math.PI*Math.random(),b=2*Math.PI*Math.random(),c=Math.random(),d=Math.sqrt(1-c),e=Math.sqrt(c);return this.set(d*Math.sin(a),d*Math.cos(a),e*Math.sin(b),e*Math.cos(b))}equals(a){return a._x===this._x&&a._y===this._y&&a._z===this._z&&a._w===this._w}fromArray(a,b=0){return this._x=a[b],this._y=a[b+1],this._z=a[b+2],this._w=a[b+3],this._onChangeCallback(),this}toArray(a=[],b=0){return a[b]=this._x,a[b+1]=this._y,a[b+2]=this._z,a[b+3]=this._w,a}fromBufferAttribute(a,b){return this._x=a.getX(b),this._y=a.getY(b),this._z=a.getZ(b),this._w=a.getW(b),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(a){return this._onChangeCallback=a,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(a=0,b=0,c=0){this.x=a,this.y=b,this.z=c}set(a,b,c){return void 0===c&&(c=this.z),this.x=a,this.y=b,this.z=c,this}setScalar(a){return this.x=a,this.y=a,this.z=a,this}setX(a){return this.x=a,this}setY(a){return this.y=a,this}setZ(a){return this.z=a,this}setComponent(a,b){switch(a){case 0:this.x=b;break;case 1:this.y=b;break;case 2:this.z=b;break;default:throw Error("THREE.Vector3: index is out of range: "+a)}return this}getComponent(a){switch(a){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+a)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(a){return this.x=a.x,this.y=a.y,this.z=a.z,this}add(a){return this.x+=a.x,this.y+=a.y,this.z+=a.z,this}addScalar(a){return this.x+=a,this.y+=a,this.z+=a,this}addVectors(a,b){return this.x=a.x+b.x,this.y=a.y+b.y,this.z=a.z+b.z,this}addScaledVector(a,b){return this.x+=a.x*b,this.y+=a.y*b,this.z+=a.z*b,this}sub(a){return this.x-=a.x,this.y-=a.y,this.z-=a.z,this}subScalar(a){return this.x-=a,this.y-=a,this.z-=a,this}subVectors(a,b){return this.x=a.x-b.x,this.y=a.y-b.y,this.z=a.z-b.z,this}multiply(a){return this.x*=a.x,this.y*=a.y,this.z*=a.z,this}multiplyScalar(a){return this.x*=a,this.y*=a,this.z*=a,this}multiplyVectors(a,b){return this.x=a.x*b.x,this.y=a.y*b.y,this.z=a.z*b.z,this}applyEuler(a){return this.applyQuaternion(J.setFromEuler(a))}applyAxisAngle(a,b){return this.applyQuaternion(J.setFromAxisAngle(a,b))}applyMatrix3(a){let b=this.x,c=this.y,d=this.z,e=a.elements;return this.x=e[0]*b+e[3]*c+e[6]*d,this.y=e[1]*b+e[4]*c+e[7]*d,this.z=e[2]*b+e[5]*c+e[8]*d,this}applyNormalMatrix(a){return this.applyMatrix3(a).normalize()}applyMatrix4(a){let b=this.x,c=this.y,d=this.z,e=a.elements,f=1/(e[3]*b+e[7]*c+e[11]*d+e[15]);return this.x=(e[0]*b+e[4]*c+e[8]*d+e[12])*f,this.y=(e[1]*b+e[5]*c+e[9]*d+e[13])*f,this.z=(e[2]*b+e[6]*c+e[10]*d+e[14])*f,this}applyQuaternion(a){let b=this.x,c=this.y,d=this.z,e=a.x,f=a.y,g=a.z,h=a.w,i=2*(f*d-g*c),j=2*(g*b-e*d),k=2*(e*c-f*b);return this.x=b+h*i+f*k-g*j,this.y=c+h*j+g*i-e*k,this.z=d+h*k+e*j-f*i,this}project(a){return this.applyMatrix4(a.matrixWorldInverse).applyMatrix4(a.projectionMatrix)}unproject(a){return this.applyMatrix4(a.projectionMatrixInverse).applyMatrix4(a.matrixWorld)}transformDirection(a){let b=this.x,c=this.y,d=this.z,e=a.elements;return this.x=e[0]*b+e[4]*c+e[8]*d,this.y=e[1]*b+e[5]*c+e[9]*d,this.z=e[2]*b+e[6]*c+e[10]*d,this.normalize()}divide(a){return this.x/=a.x,this.y/=a.y,this.z/=a.z,this}divideScalar(a){return this.multiplyScalar(1/a)}min(a){return this.x=Math.min(this.x,a.x),this.y=Math.min(this.y,a.y),this.z=Math.min(this.z,a.z),this}max(a){return this.x=Math.max(this.x,a.x),this.y=Math.max(this.y,a.y),this.z=Math.max(this.z,a.z),this}clamp(a,b){return this.x=y(this.x,a.x,b.x),this.y=y(this.y,a.y,b.y),this.z=y(this.z,a.z,b.z),this}clampScalar(a,b){return this.x=y(this.x,a,b),this.y=y(this.y,a,b),this.z=y(this.z,a,b),this}clampLength(a,b){let c=this.length();return this.divideScalar(c||1).multiplyScalar(y(c,a,b))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(a){return this.x*a.x+this.y*a.y+this.z*a.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(a){return this.normalize().multiplyScalar(a)}lerp(a,b){return this.x+=(a.x-this.x)*b,this.y+=(a.y-this.y)*b,this.z+=(a.z-this.z)*b,this}lerpVectors(a,b,c){return this.x=a.x+(b.x-a.x)*c,this.y=a.y+(b.y-a.y)*c,this.z=a.z+(b.z-a.z)*c,this}cross(a){return this.crossVectors(this,a)}crossVectors(a,b){let c=a.x,d=a.y,e=a.z,f=b.x,g=b.y,h=b.z;return this.x=d*h-e*g,this.y=e*f-c*h,this.z=c*g-d*f,this}projectOnVector(a){let b=a.lengthSq();if(0===b)return this.set(0,0,0);let c=a.dot(this)/b;return this.copy(a).multiplyScalar(c)}projectOnPlane(a){return I.copy(this).projectOnVector(a),this.sub(I)}reflect(a){return this.sub(I.copy(a).multiplyScalar(2*this.dot(a)))}angleTo(a){let b=Math.sqrt(this.lengthSq()*a.lengthSq());return 0===b?Math.PI/2:Math.acos(y(this.dot(a)/b,-1,1))}distanceTo(a){return Math.sqrt(this.distanceToSquared(a))}distanceToSquared(a){let b=this.x-a.x,c=this.y-a.y,d=this.z-a.z;return b*b+c*c+d*d}manhattanDistanceTo(a){return Math.abs(this.x-a.x)+Math.abs(this.y-a.y)+Math.abs(this.z-a.z)}setFromSpherical(a){return this.setFromSphericalCoords(a.radius,a.phi,a.theta)}setFromSphericalCoords(a,b,c){let d=Math.sin(b)*a;return this.x=d*Math.sin(c),this.y=Math.cos(b)*a,this.z=d*Math.cos(c),this}setFromCylindrical(a){return this.setFromCylindricalCoords(a.radius,a.theta,a.y)}setFromCylindricalCoords(a,b,c){return this.x=a*Math.sin(b),this.y=c,this.z=a*Math.cos(b),this}setFromMatrixPosition(a){let b=a.elements;return this.x=b[12],this.y=b[13],this.z=b[14],this}setFromMatrixScale(a){let b=this.setFromMatrixColumn(a,0).length(),c=this.setFromMatrixColumn(a,1).length(),d=this.setFromMatrixColumn(a,2).length();return this.x=b,this.y=c,this.z=d,this}setFromMatrixColumn(a,b){return this.fromArray(a.elements,4*b)}setFromMatrix3Column(a,b){return this.fromArray(a.elements,3*b)}setFromEuler(a){return this.x=a._x,this.y=a._y,this.z=a._z,this}setFromColor(a){return this.x=a.r,this.y=a.g,this.z=a.b,this}equals(a){return a.x===this.x&&a.y===this.y&&a.z===this.z}fromArray(a,b=0){return this.x=a[b],this.y=a[b+1],this.z=a[b+2],this}toArray(a=[],b=0){return a[b]=this.x,a[b+1]=this.y,a[b+2]=this.z,a}fromBufferAttribute(a,b){return this.x=a.getX(b),this.y=a.getY(b),this.z=a.getZ(b),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let a=Math.random()*Math.PI*2,b=2*Math.random()-1,c=Math.sqrt(1-b*b);return this.x=c*Math.cos(a),this.y=b,this.z=c*Math.sin(a),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},I=new H,J=new G,K=class{static{this.prototype.isMatrix3=!0}constructor(a,b,c,d,e,f,g,h,i){this.elements=[1,0,0,0,1,0,0,0,1],void 0!==a&&this.set(a,b,c,d,e,f,g,h,i)}set(a,b,c,d,e,f,g,h,i){let j=this.elements;return j[0]=a,j[1]=d,j[2]=g,j[3]=b,j[4]=e,j[5]=h,j[6]=c,j[7]=f,j[8]=i,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(a){let b=this.elements,c=a.elements;return b[0]=c[0],b[1]=c[1],b[2]=c[2],b[3]=c[3],b[4]=c[4],b[5]=c[5],b[6]=c[6],b[7]=c[7],b[8]=c[8],this}extractBasis(a,b,c){return a.setFromMatrix3Column(this,0),b.setFromMatrix3Column(this,1),c.setFromMatrix3Column(this,2),this}setFromMatrix4(a){let b=a.elements;return this.set(b[0],b[4],b[8],b[1],b[5],b[9],b[2],b[6],b[10]),this}multiply(a){return this.multiplyMatrices(this,a)}premultiply(a){return this.multiplyMatrices(a,this)}multiplyMatrices(a,b){let c=a.elements,d=b.elements,e=this.elements,f=c[0],g=c[3],h=c[6],i=c[1],j=c[4],k=c[7],l=c[2],m=c[5],n=c[8],o=d[0],p=d[3],q=d[6],r=d[1],s=d[4],t=d[7],u=d[2],v=d[5],w=d[8];return e[0]=f*o+g*r+h*u,e[3]=f*p+g*s+h*v,e[6]=f*q+g*t+h*w,e[1]=i*o+j*r+k*u,e[4]=i*p+j*s+k*v,e[7]=i*q+j*t+k*w,e[2]=l*o+m*r+n*u,e[5]=l*p+m*s+n*v,e[8]=l*q+m*t+n*w,this}multiplyScalar(a){let b=this.elements;return b[0]*=a,b[3]*=a,b[6]*=a,b[1]*=a,b[4]*=a,b[7]*=a,b[2]*=a,b[5]*=a,b[8]*=a,this}determinant(){let a=this.elements,b=a[0],c=a[1],d=a[2],e=a[3],f=a[4],g=a[5],h=a[6],i=a[7],j=a[8];return b*f*j-b*g*i-c*e*j+c*g*h+d*e*i-d*f*h}invert(){let a=this.elements,b=a[0],c=a[1],d=a[2],e=a[3],f=a[4],g=a[5],h=a[6],i=a[7],j=a[8],k=j*f-g*i,l=g*h-j*e,m=i*e-f*h,n=b*k+c*l+d*m;if(0===n)return this.set(0,0,0,0,0,0,0,0,0);let o=1/n;return a[0]=k*o,a[1]=(d*i-j*c)*o,a[2]=(g*c-d*f)*o,a[3]=l*o,a[4]=(j*b-d*h)*o,a[5]=(d*e-g*b)*o,a[6]=m*o,a[7]=(c*h-i*b)*o,a[8]=(f*b-c*e)*o,this}transpose(){let a,b=this.elements;return a=b[1],b[1]=b[3],b[3]=a,a=b[2],b[2]=b[6],b[6]=a,a=b[5],b[5]=b[7],b[7]=a,this}getNormalMatrix(a){return this.setFromMatrix4(a).invert().transpose()}transposeIntoArray(a){let b=this.elements;return a[0]=b[0],a[1]=b[3],a[2]=b[6],a[3]=b[1],a[4]=b[4],a[5]=b[7],a[6]=b[2],a[7]=b[5],a[8]=b[8],this}setUvTransform(a,b,c,d,e,f,g){let h=Math.cos(e),i=Math.sin(e);return this.set(c*h,c*i,-c*(h*f+i*g)+f+a,-d*i,d*h,-d*(-i*f+h*g)+g+b,0,0,1),this}scale(a,b){return q("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(L.makeScale(a,b)),this}rotate(a){return q("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(L.makeRotation(-a)),this}translate(a,b){return q("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(L.makeTranslation(a,b)),this}makeTranslation(a,b){return a.isVector2?this.set(1,0,a.x,0,1,a.y,0,0,1):this.set(1,0,a,0,1,b,0,0,1),this}makeRotation(a){let b=Math.cos(a),c=Math.sin(a);return this.set(b,-c,0,c,b,0,0,0,1),this}makeScale(a,b){return this.set(a,0,0,0,b,0,0,0,1),this}equals(a){let b=this.elements,c=a.elements;for(let a=0;a<9;a++)if(b[a]!==c[a])return!1;return!0}fromArray(a,b=0){for(let c=0;c<9;c++)this.elements[c]=a[c+b];return this}toArray(a=[],b=0){let c=this.elements;return a[b]=c[0],a[b+1]=c[1],a[b+2]=c[2],a[b+3]=c[3],a[b+4]=c[4],a[b+5]=c[5],a[b+6]=c[6],a[b+7]=c[7],a[b+8]=c[8],a}clone(){return new this.constructor().fromArray(this.elements)}},L=new K,M=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),O=(c=[.64,.33,.3,.6,.15,.06],d=[.2126,.7152,.0722],e=[.3127,.329],(b={enabled:!0,workingColorSpace:g,spaces:{},convert:function(a,b,c){return!1!==this.enabled&&b!==c&&b&&c&&(this.spaces[b].transfer===i&&(a.r=P(a.r),a.g=P(a.g),a.b=P(a.b)),this.spaces[b].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[b].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===i&&(a.r=Q(a.r),a.g=Q(a.g),a.b=Q(a.b))),a},workingToColorSpace:function(a,b){return this.convert(a,this.workingColorSpace,b)},colorSpaceToWorking:function(a,b){return this.convert(a,b,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return""===a?h:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,b=this.workingColorSpace){return a.fromArray(this.spaces[b].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,b,c){return a.copy(this.spaces[c].fromXYZ).multiply(this.spaces[b].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}}).define({[g]:{primaries:c,whitePoint:e,transfer:h,toXYZ:M,fromXYZ:N,luminanceCoefficients:d,workingColorSpaceConfig:{unpackColorSpace:f},outputColorSpaceConfig:{drawingBufferColorSpace:f}},[f]:{primaries:c,whitePoint:e,transfer:i,toXYZ:M,fromXYZ:N,luminanceCoefficients:d,outputColorSpaceConfig:{drawingBufferColorSpace:f}}}),b);function P(a){return a<.04045?.0773993808*a:Math.pow(.9478672986*a+.0521327014,2.4)}function Q(a){return a<.0031308?12.92*a:1.055*Math.pow(a,.41666)-.055}var R,S=class{static getDataURL(a,b="image/png"){let c;if(/^data:/i.test(a.src)||typeof HTMLCanvasElement>"u")return a.src;if(a instanceof HTMLCanvasElement)c=a;else{void 0===R&&(R=k("canvas")),R.width=a.width,R.height=a.height;let b=R.getContext("2d");a instanceof ImageData?b.putImageData(a,0,0):b.drawImage(a,0,0,a.width,a.height),c=R}return c.toDataURL(b)}static sRGBToLinear(a){if("u">typeof HTMLImageElement&&a instanceof HTMLImageElement||"u">typeof HTMLCanvasElement&&a instanceof HTMLCanvasElement||"u">typeof ImageBitmap&&a instanceof ImageBitmap){let b=k("canvas");b.width=a.width,b.height=a.height;let c=b.getContext("2d");c.drawImage(a,0,0,a.width,a.height);let d=c.getImageData(0,0,a.width,a.height),e=d.data;for(let a=0;a<e.length;a++)e[a]=255*P(e[a]/255);return c.putImageData(d,0,0),b}if(!a.data)return o("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),a;{let b=a.data.slice(0);for(let a=0;a<b.length;a++)b instanceof Uint8Array||b instanceof Uint8ClampedArray?b[a]=Math.floor(255*P(b[a]/255)):b[a]=P(b[a]);return{data:b,width:a.width,height:a.height}}}},T=0,U=class{constructor(a=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T++}),this.uuid=x(),this.data=a,this.dataReady=!0,this.version=0}getSize(a){let b=this.data;return"u">typeof HTMLVideoElement&&b instanceof HTMLVideoElement?a.set(b.videoWidth,b.videoHeight,0):"u">typeof VideoFrame&&b instanceof VideoFrame?a.set(b.displayWidth,b.displayHeight,0):null!==b?a.set(b.width||0,b.height||0,b.depth||0):a.set(0,0,0),a}set needsUpdate(a){!0===a&&this.version++}toJSON(a){let b=void 0===a||"string"==typeof a;if(!b&&void 0!==a.images[this.uuid])return a.images[this.uuid];let c={uuid:this.uuid,url:""},d=this.data;if(null!==d){let a;if(Array.isArray(d)){a=[];for(let b=0,c=d.length;b<c;b++)d[b].isDataTexture?a.push(V(d[b].image)):a.push(V(d[b]))}else a=V(d);c.url=a}return b||(a.images[this.uuid]=c),c}};function V(a){return"u">typeof HTMLImageElement&&a instanceof HTMLImageElement||"u">typeof HTMLCanvasElement&&a instanceof HTMLCanvasElement||"u">typeof ImageBitmap&&a instanceof ImageBitmap?S.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(o("Texture: Unable to serialize Texture."),{})}var W=0,X=new H,Y=class a extends s{constructor(b=a.DEFAULT_IMAGE,c=a.DEFAULT_MAPPING,d=1001,e=1001,f=1006,g=1008,h=1023,i=1009,j=a.DEFAULT_ANISOTROPY,k=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W++}),this.uuid=x(),this.name="",this.source=new U(b),this.mipmaps=[],this.mapping=c,this.channel=0,this.wrapS=d,this.wrapT=e,this.magFilter=f,this.minFilter=g,this.anisotropy=j,this.format=h,this.internalFormat=null,this.type=i,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=k,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(b&&b.depth&&b.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(X).x}get height(){return this.source.getSize(X).y}get depth(){return this.source.getSize(X).z}get image(){return this.source.data}set image(a){this.source.data=a}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(a,b){this.updateRanges.push({start:a,count:b})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(a){return this.name=a.name,this.source=a.source,this.mipmaps=a.mipmaps.slice(0),this.mapping=a.mapping,this.channel=a.channel,this.wrapS=a.wrapS,this.wrapT=a.wrapT,this.magFilter=a.magFilter,this.minFilter=a.minFilter,this.anisotropy=a.anisotropy,this.format=a.format,this.internalFormat=a.internalFormat,this.type=a.type,this.normalized=a.normalized,this.offset.copy(a.offset),this.repeat.copy(a.repeat),this.center.copy(a.center),this.rotation=a.rotation,this.matrixAutoUpdate=a.matrixAutoUpdate,this.matrix.copy(a.matrix),this.generateMipmaps=a.generateMipmaps,this.mipmapsAutoUpdate=a.mipmapsAutoUpdate,this.premultiplyAlpha=a.premultiplyAlpha,this.flipY=a.flipY,this.unpackAlignment=a.unpackAlignment,this.colorSpace=a.colorSpace,this.renderTarget=a.renderTarget,this.isRenderTargetTexture=a.isRenderTargetTexture,this.isPMREMTexture=a.isPMREMTexture,this.isArrayTexture=a.isArrayTexture,this.userData=JSON.parse(JSON.stringify(a.userData)),this.needsUpdate=!0,this}setValues(a){for(let b in a){let c=a[b];if(void 0===c){o(`Texture.setValues(): parameter '${b}' has value of undefined.`);continue}let d=this[b];if(void 0===d){o(`Texture.setValues(): property '${b}' does not exist.`);continue}d&&c&&d.isVector2&&c.isVector2||d&&c&&d.isVector3&&c.isVector3||d&&c&&d.isMatrix3&&c.isMatrix3?d.copy(c):this[b]=c}}toJSON(a){let b=void 0===a||"string"==typeof a;if(!b&&void 0!==a.textures[this.uuid])return a.textures[this.uuid];let c={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(a).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(c.userData=this.userData),b||(a.textures[this.uuid]=c),c}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(a){if(300!==this.mapping)return a;if(a.applyMatrix3(this.matrix),a.x<0||a.x>1)switch(this.wrapS){case 1e3:a.x=a.x-Math.floor(a.x);break;case 1001:a.x=a.x<0?0:1;break;case 1002:1===Math.abs(Math.floor(a.x)%2)?a.x=Math.ceil(a.x)-a.x:a.x=a.x-Math.floor(a.x)}if(a.y<0||a.y>1)switch(this.wrapT){case 1e3:a.y=a.y-Math.floor(a.y);break;case 1001:a.y=a.y<0?0:1;break;case 1002:1===Math.abs(Math.floor(a.y)%2)?a.y=Math.ceil(a.y)-a.y:a.y=a.y-Math.floor(a.y)}return this.flipY&&(a.y=1-a.y),a}set needsUpdate(a){!0===a&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(a){!0===a&&this.pmremVersion++}};Y.DEFAULT_IMAGE=null,Y.DEFAULT_MAPPING=300,Y.DEFAULT_ANISOTROPY=1;var Z=class{static{this.prototype.isVector4=!0}constructor(a=0,b=0,c=0,d=1){this.x=a,this.y=b,this.z=c,this.w=d}get width(){return this.z}set width(a){this.z=a}get height(){return this.w}set height(a){this.w=a}set(a,b,c,d){return this.x=a,this.y=b,this.z=c,this.w=d,this}setScalar(a){return this.x=a,this.y=a,this.z=a,this.w=a,this}setX(a){return this.x=a,this}setY(a){return this.y=a,this}setZ(a){return this.z=a,this}setW(a){return this.w=a,this}setComponent(a,b){switch(a){case 0:this.x=b;break;case 1:this.y=b;break;case 2:this.z=b;break;case 3:this.w=b;break;default:throw Error("THREE.Vector4: index is out of range: "+a)}return this}getComponent(a){switch(a){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+a)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(a){return this.x=a.x,this.y=a.y,this.z=a.z,this.w=void 0!==a.w?a.w:1,this}add(a){return this.x+=a.x,this.y+=a.y,this.z+=a.z,this.w+=a.w,this}addScalar(a){return this.x+=a,this.y+=a,this.z+=a,this.w+=a,this}addVectors(a,b){return this.x=a.x+b.x,this.y=a.y+b.y,this.z=a.z+b.z,this.w=a.w+b.w,this}addScaledVector(a,b){return this.x+=a.x*b,this.y+=a.y*b,this.z+=a.z*b,this.w+=a.w*b,this}sub(a){return this.x-=a.x,this.y-=a.y,this.z-=a.z,this.w-=a.w,this}subScalar(a){return this.x-=a,this.y-=a,this.z-=a,this.w-=a,this}subVectors(a,b){return this.x=a.x-b.x,this.y=a.y-b.y,this.z=a.z-b.z,this.w=a.w-b.w,this}multiply(a){return this.x*=a.x,this.y*=a.y,this.z*=a.z,this.w*=a.w,this}multiplyScalar(a){return this.x*=a,this.y*=a,this.z*=a,this.w*=a,this}applyMatrix4(a){let b=this.x,c=this.y,d=this.z,e=this.w,f=a.elements;return this.x=f[0]*b+f[4]*c+f[8]*d+f[12]*e,this.y=f[1]*b+f[5]*c+f[9]*d+f[13]*e,this.z=f[2]*b+f[6]*c+f[10]*d+f[14]*e,this.w=f[3]*b+f[7]*c+f[11]*d+f[15]*e,this}divide(a){return this.x/=a.x,this.y/=a.y,this.z/=a.z,this.w/=a.w,this}divideScalar(a){return this.multiplyScalar(1/a)}setAxisAngleFromQuaternion(a){this.w=2*Math.acos(a.w);let b=Math.sqrt(1-a.w*a.w);return b<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=a.x/b,this.y=a.y/b,this.z=a.z/b),this}setAxisAngleFromRotationMatrix(a){let b,c,d,e,f=a.elements,g=f[0],h=f[4],i=f[8],j=f[1],k=f[5],l=f[9],m=f[2],n=f[6],o=f[10];if(.01>Math.abs(h-j)&&.01>Math.abs(i-m)&&.01>Math.abs(l-n)){if(.1>Math.abs(h+j)&&.1>Math.abs(i+m)&&.1>Math.abs(l+n)&&.1>Math.abs(g+k+o-3))return this.set(1,0,0,0),this;b=Math.PI;let a=(g+1)/2,f=(k+1)/2,p=(o+1)/2,q=(h+j)/4,r=(i+m)/4,s=(l+n)/4;return a>f&&a>p?a<.01?(c=0,d=.707106781,e=.707106781):(d=q/(c=Math.sqrt(a)),e=r/c):f>p?f<.01?(c=.707106781,d=0,e=.707106781):(c=q/(d=Math.sqrt(f)),e=s/d):p<.01?(c=.707106781,d=.707106781,e=0):(c=r/(e=Math.sqrt(p)),d=s/e),this.set(c,d,e,b),this}let p=Math.sqrt((n-l)*(n-l)+(i-m)*(i-m)+(j-h)*(j-h));return .001>Math.abs(p)&&(p=1),this.x=(n-l)/p,this.y=(i-m)/p,this.z=(j-h)/p,this.w=Math.acos((g+k+o-1)/2),this}setFromMatrixPosition(a){let b=a.elements;return this.x=b[12],this.y=b[13],this.z=b[14],this.w=b[15],this}min(a){return this.x=Math.min(this.x,a.x),this.y=Math.min(this.y,a.y),this.z=Math.min(this.z,a.z),this.w=Math.min(this.w,a.w),this}max(a){return this.x=Math.max(this.x,a.x),this.y=Math.max(this.y,a.y),this.z=Math.max(this.z,a.z),this.w=Math.max(this.w,a.w),this}clamp(a,b){return this.x=y(this.x,a.x,b.x),this.y=y(this.y,a.y,b.y),this.z=y(this.z,a.z,b.z),this.w=y(this.w,a.w,b.w),this}clampScalar(a,b){return this.x=y(this.x,a,b),this.y=y(this.y,a,b),this.z=y(this.z,a,b),this.w=y(this.w,a,b),this}clampLength(a,b){let c=this.length();return this.divideScalar(c||1).multiplyScalar(y(c,a,b))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(a){return this.x*a.x+this.y*a.y+this.z*a.z+this.w*a.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(a){return this.normalize().multiplyScalar(a)}lerp(a,b){return this.x+=(a.x-this.x)*b,this.y+=(a.y-this.y)*b,this.z+=(a.z-this.z)*b,this.w+=(a.w-this.w)*b,this}lerpVectors(a,b,c){return this.x=a.x+(b.x-a.x)*c,this.y=a.y+(b.y-a.y)*c,this.z=a.z+(b.z-a.z)*c,this.w=a.w+(b.w-a.w)*c,this}equals(a){return a.x===this.x&&a.y===this.y&&a.z===this.z&&a.w===this.w}fromArray(a,b=0){return this.x=a[b],this.y=a[b+1],this.z=a[b+2],this.w=a[b+3],this}toArray(a=[],b=0){return a[b]=this.x,a[b+1]=this.y,a[b+2]=this.z,a[b+3]=this.w,a}fromBufferAttribute(a,b){return this.x=a.getX(b),this.y=a.getY(b),this.z=a.getZ(b),this.w=a.getW(b),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$=class extends s{constructor(a=1,b=1,c={}){super(),c=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},c),this.isRenderTarget=!0,this.width=a,this.height=b,this.depth=c.depth,this.scissor=new Z(0,0,a,b),this.scissorTest=!1,this.viewport=new Z(0,0,a,b),this.textures=[];let d=c.count;for(let e=0;e<d;e++)this.textures[e]=new Y({width:a,height:b,depth:c.depth}),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(c),this.depthBuffer=c.depthBuffer,this.stencilBuffer=c.stencilBuffer,this.resolveColorBuffer=c.resolveColorBuffer,this.resolveDepthBuffer=c.resolveDepthBuffer,this.resolveStencilBuffer=c.resolveStencilBuffer,this.storeMultisampledColorBuffer=c.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=c.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=c.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=c.depthTexture,this.samples=c.samples,this.multiview=c.multiview,this.useArrayDepthTexture=c.useArrayDepthTexture}_setTextureOptions(a={}){let b={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};void 0!==a.mapping&&(b.mapping=a.mapping),void 0!==a.wrapS&&(b.wrapS=a.wrapS),void 0!==a.wrapT&&(b.wrapT=a.wrapT),void 0!==a.wrapR&&(b.wrapR=a.wrapR),void 0!==a.magFilter&&(b.magFilter=a.magFilter),void 0!==a.minFilter&&(b.minFilter=a.minFilter),void 0!==a.format&&(b.format=a.format),void 0!==a.type&&(b.type=a.type),void 0!==a.anisotropy&&(b.anisotropy=a.anisotropy),void 0!==a.colorSpace&&(b.colorSpace=a.colorSpace),void 0!==a.flipY&&(b.flipY=a.flipY),void 0!==a.generateMipmaps&&(b.generateMipmaps=a.generateMipmaps),void 0!==a.mipmapsAutoUpdate&&(b.mipmapsAutoUpdate=a.mipmapsAutoUpdate),void 0!==a.internalFormat&&(b.internalFormat=a.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(b)}get texture(){return this.textures[0]}set texture(a){this.textures[0]=a}set depthTexture(a){null!==this._depthTexture&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),null!==a&&null===a.renderTarget&&(a.renderTarget=this),this._depthTexture=a}get depthTexture(){return this._depthTexture}setSize(a,b,c=1){if(this.width!==a||this.height!==b||this.depth!==c){this.width=a,this.height=b,this.depth=c;for(let d=0,e=this.textures.length;d<e;d++)this.textures[d].image.width=a,this.textures[d].image.height=b,this.textures[d].image.depth=c,!0!==this.textures[d].isData3DTexture&&(this.textures[d].isArrayTexture=this.textures[d].image.depth>1);this.dispose()}this.viewport.set(0,0,a,b),this.scissor.set(0,0,a,b)}clone(){return new this.constructor().copy(this)}copy(a){this.width=a.width,this.height=a.height,this.depth=a.depth,this.scissor.copy(a.scissor),this.scissorTest=a.scissorTest,this.viewport.copy(a.viewport),this.textures.length=0;for(let b=0,c=a.textures.length;b<c;b++){this.textures[b]=a.textures[b].clone(),this.textures[b].isRenderTargetTexture=!0,this.textures[b].renderTarget=this;let c=Object.assign({},a.textures[b].image);this.textures[b].source=new U(c)}if(this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,null!==a.depthTexture)if(a.depthTexture.renderTarget===a){let b=a.depthTexture.clone();b.renderTarget=null,this.depthTexture=b}else this.depthTexture=a.depthTexture;else this.depthTexture=null;return this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_=class extends ${constructor(a=1,b=1,c={}){super(a,b,c),this.isWebGLRenderTarget=!0}},aa=class extends Y{constructor(a=null,b=1,c=1,d=1){super(null),this.isDataArrayTexture=!0,this.image={data:a,width:b,height:c,depth:d},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(a){return super.copy(a),this.wrapR=a.wrapR,this}addLayerUpdate(a){this.layerUpdates.add(a)}clearLayerUpdates(){this.layerUpdates.clear()}},ab=class extends Y{constructor(a=null,b=1,c=1,d=1){super(null),this.isData3DTexture=!0,this.image={data:a,width:b,height:c,depth:d},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(a){return super.copy(a),this.wrapR=a.wrapR,this}},ac=class a{static{this.prototype.isMatrix4=!0}constructor(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==a&&this.set(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p)}set(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){let q=this.elements;return q[0]=a,q[4]=b,q[8]=c,q[12]=d,q[1]=e,q[5]=f,q[9]=g,q[13]=h,q[2]=i,q[6]=j,q[10]=k,q[14]=l,q[3]=m,q[7]=n,q[11]=o,q[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(a){let b=this.elements,c=a.elements;return b[0]=c[0],b[1]=c[1],b[2]=c[2],b[3]=c[3],b[4]=c[4],b[5]=c[5],b[6]=c[6],b[7]=c[7],b[8]=c[8],b[9]=c[9],b[10]=c[10],b[11]=c[11],b[12]=c[12],b[13]=c[13],b[14]=c[14],b[15]=c[15],this}copyPosition(a){let b=this.elements,c=a.elements;return b[12]=c[12],b[13]=c[13],b[14]=c[14],this}setFromMatrix3(a){let b=a.elements;return this.set(b[0],b[3],b[6],0,b[1],b[4],b[7],0,b[2],b[5],b[8],0,0,0,0,1),this}extractBasis(a,b,c){return 0===this.determinantAffine()?(a.set(1,0,0),b.set(0,1,0),c.set(0,0,1)):(a.setFromMatrixColumn(this,0),b.setFromMatrixColumn(this,1),c.setFromMatrixColumn(this,2)),this}makeBasis(a,b,c){return this.set(a.x,b.x,c.x,0,a.y,b.y,c.y,0,a.z,b.z,c.z,0,0,0,0,1),this}extractRotation(a){if(0===a.determinantAffine())return this.identity();let b=this.elements,c=a.elements,d=1/ad.setFromMatrixColumn(a,0).length(),e=1/ad.setFromMatrixColumn(a,1).length(),f=1/ad.setFromMatrixColumn(a,2).length();return b[0]=c[0]*d,b[1]=c[1]*d,b[2]=c[2]*d,b[3]=0,b[4]=c[4]*e,b[5]=c[5]*e,b[6]=c[6]*e,b[7]=0,b[8]=c[8]*f,b[9]=c[9]*f,b[10]=c[10]*f,b[11]=0,b[12]=0,b[13]=0,b[14]=0,b[15]=1,this}makeRotationFromEuler(a){let b=this.elements,c=a.x,d=a.y,e=a.z,f=Math.cos(c),g=Math.sin(c),h=Math.cos(d),i=Math.sin(d),j=Math.cos(e),k=Math.sin(e);if("XYZ"===a.order){let a=f*j,c=f*k,d=g*j,e=g*k;b[0]=h*j,b[4]=-h*k,b[8]=i,b[1]=c+d*i,b[5]=a-e*i,b[9]=-g*h,b[2]=e-a*i,b[6]=d+c*i,b[10]=f*h}else if("YXZ"===a.order){let a=h*j,c=h*k,d=i*j,e=i*k;b[0]=a+e*g,b[4]=d*g-c,b[8]=f*i,b[1]=f*k,b[5]=f*j,b[9]=-g,b[2]=c*g-d,b[6]=e+a*g,b[10]=f*h}else if("ZXY"===a.order){let a=h*j,c=h*k,d=i*j,e=i*k;b[0]=a-e*g,b[4]=-f*k,b[8]=d+c*g,b[1]=c+d*g,b[5]=f*j,b[9]=e-a*g,b[2]=-f*i,b[6]=g,b[10]=f*h}else if("ZYX"===a.order){let a=f*j,c=f*k,d=g*j,e=g*k;b[0]=h*j,b[4]=d*i-c,b[8]=a*i+e,b[1]=h*k,b[5]=e*i+a,b[9]=c*i-d,b[2]=-i,b[6]=g*h,b[10]=f*h}else if("YZX"===a.order){let a=f*h,c=f*i,d=g*h,e=g*i;b[0]=h*j,b[4]=e-a*k,b[8]=d*k+c,b[1]=k,b[5]=f*j,b[9]=-g*j,b[2]=-i*j,b[6]=c*k+d,b[10]=a-e*k}else if("XZY"===a.order){let a=f*h,c=f*i,d=g*h,e=g*i;b[0]=h*j,b[4]=-k,b[8]=i*j,b[1]=a*k+e,b[5]=f*j,b[9]=c*k-d,b[2]=d*k-c,b[6]=g*j,b[10]=e*k+a}return b[3]=0,b[7]=0,b[11]=0,b[12]=0,b[13]=0,b[14]=0,b[15]=1,this}makeRotationFromQuaternion(a){return this.compose(af,a,ag)}lookAt(a,b,c){let d=this.elements;return aj.subVectors(a,b),0===aj.lengthSq()&&(aj.z=1),aj.normalize(),ah.crossVectors(c,aj),0===ah.lengthSq()&&(1===Math.abs(c.z)?aj.x+=1e-4:aj.z+=1e-4,aj.normalize(),ah.crossVectors(c,aj)),ah.normalize(),ai.crossVectors(aj,ah),d[0]=ah.x,d[4]=ai.x,d[8]=aj.x,d[1]=ah.y,d[5]=ai.y,d[9]=aj.y,d[2]=ah.z,d[6]=ai.z,d[10]=aj.z,this}multiply(a){return this.multiplyMatrices(this,a)}premultiply(a){return this.multiplyMatrices(a,this)}multiplyMatrices(a,b){let c=a.elements,d=b.elements,e=this.elements,f=c[0],g=c[4],h=c[8],i=c[12],j=c[1],k=c[5],l=c[9],m=c[13],n=c[2],o=c[6],p=c[10],q=c[14],r=c[3],s=c[7],t=c[11],u=c[15],v=d[0],w=d[4],x=d[8],y=d[12],z=d[1],A=d[5],B=d[9],C=d[13],D=d[2],E=d[6],F=d[10],G=d[14],H=d[3],I=d[7],J=d[11],K=d[15];return e[0]=f*v+g*z+h*D+i*H,e[4]=f*w+g*A+h*E+i*I,e[8]=f*x+g*B+h*F+i*J,e[12]=f*y+g*C+h*G+i*K,e[1]=j*v+k*z+l*D+m*H,e[5]=j*w+k*A+l*E+m*I,e[9]=j*x+k*B+l*F+m*J,e[13]=j*y+k*C+l*G+m*K,e[2]=n*v+o*z+p*D+q*H,e[6]=n*w+o*A+p*E+q*I,e[10]=n*x+o*B+p*F+q*J,e[14]=n*y+o*C+p*G+q*K,e[3]=r*v+s*z+t*D+u*H,e[7]=r*w+s*A+t*E+u*I,e[11]=r*x+s*B+t*F+u*J,e[15]=r*y+s*C+t*G+u*K,this}multiplyScalar(a){let b=this.elements;return b[0]*=a,b[4]*=a,b[8]*=a,b[12]*=a,b[1]*=a,b[5]*=a,b[9]*=a,b[13]*=a,b[2]*=a,b[6]*=a,b[10]*=a,b[14]*=a,b[3]*=a,b[7]*=a,b[11]*=a,b[15]*=a,this}determinant(){let a=this.elements,b=a[0],c=a[4],d=a[8],e=a[12],f=a[1],g=a[5],h=a[9],i=a[13],j=a[2],k=a[6],l=a[10],m=a[14],n=a[3],o=a[7],p=a[11],q=a[15],r=h*m-i*l,s=g*m-i*k,t=g*l-h*k,u=f*m-i*j,v=f*l-h*j,w=f*k-g*j;return b*(o*r-p*s+q*t)-c*(n*r-p*u+q*v)+d*(n*s-o*u+q*w)-e*(n*t-o*v+p*w)}determinantAffine(){let a=this.elements,b=a[0],c=a[4],d=a[8],e=a[1],f=a[5],g=a[9],h=a[2],i=a[6],j=a[10];return b*(f*j-g*i)-c*(e*j-g*h)+d*(e*i-f*h)}transpose(){let a=this.elements,b;return b=a[1],a[1]=a[4],a[4]=b,b=a[2],a[2]=a[8],a[8]=b,b=a[6],a[6]=a[9],a[9]=b,b=a[3],a[3]=a[12],a[12]=b,b=a[7],a[7]=a[13],a[13]=b,b=a[11],a[11]=a[14],a[14]=b,this}setPosition(a,b,c){let d=this.elements;return a.isVector3?(d[12]=a.x,d[13]=a.y,d[14]=a.z):(d[12]=a,d[13]=b,d[14]=c),this}invert(){let a=this.elements,b=a[0],c=a[1],d=a[2],e=a[3],f=a[4],g=a[5],h=a[6],i=a[7],j=a[8],k=a[9],l=a[10],m=a[11],n=a[12],o=a[13],p=a[14],q=a[15],r=b*g-c*f,s=b*h-d*f,t=b*i-e*f,u=c*h-d*g,v=c*i-e*g,w=d*i-e*h,x=j*o-k*n,y=j*p-l*n,z=j*q-m*n,A=k*p-l*o,B=k*q-m*o,C=l*q-m*p,D=r*C-s*B+t*A+u*z-v*y+w*x;if(0===D)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/D;return a[0]=(g*C-h*B+i*A)*E,a[1]=(d*B-c*C-e*A)*E,a[2]=(o*w-p*v+q*u)*E,a[3]=(l*v-k*w-m*u)*E,a[4]=(h*z-f*C-i*y)*E,a[5]=(b*C-d*z+e*y)*E,a[6]=(p*t-n*w-q*s)*E,a[7]=(j*w-l*t+m*s)*E,a[8]=(f*B-g*z+i*x)*E,a[9]=(c*z-b*B-e*x)*E,a[10]=(n*v-o*t+q*r)*E,a[11]=(k*t-j*v-m*r)*E,a[12]=(g*y-f*A-h*x)*E,a[13]=(b*A-c*y+d*x)*E,a[14]=(o*s-n*u-p*r)*E,a[15]=(j*u-k*s+l*r)*E,this}scale(a){let b=this.elements,c=a.x,d=a.y,e=a.z;return b[0]*=c,b[4]*=d,b[8]*=e,b[1]*=c,b[5]*=d,b[9]*=e,b[2]*=c,b[6]*=d,b[10]*=e,b[3]*=c,b[7]*=d,b[11]*=e,this}getMaxScaleOnAxis(){let a=this.elements;return Math.sqrt(Math.max(a[0]*a[0]+a[1]*a[1]+a[2]*a[2],a[4]*a[4]+a[5]*a[5]+a[6]*a[6],a[8]*a[8]+a[9]*a[9]+a[10]*a[10]))}makeTranslation(a,b,c){return a.isVector3?this.set(1,0,0,a.x,0,1,0,a.y,0,0,1,a.z,0,0,0,1):this.set(1,0,0,a,0,1,0,b,0,0,1,c,0,0,0,1),this}makeRotationX(a){let b=Math.cos(a),c=Math.sin(a);return this.set(1,0,0,0,0,b,-c,0,0,c,b,0,0,0,0,1),this}makeRotationY(a){let b=Math.cos(a),c=Math.sin(a);return this.set(b,0,c,0,0,1,0,0,-c,0,b,0,0,0,0,1),this}makeRotationZ(a){let b=Math.cos(a),c=Math.sin(a);return this.set(b,-c,0,0,c,b,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(a,b){let c=Math.cos(b),d=Math.sin(b),e=1-c,f=a.x,g=a.y,h=a.z,i=e*f,j=e*g;return this.set(i*f+c,i*g-d*h,i*h+d*g,0,i*g+d*h,j*g+c,j*h-d*f,0,i*h-d*g,j*h+d*f,e*h*h+c,0,0,0,0,1),this}makeScale(a,b,c){return this.set(a,0,0,0,0,b,0,0,0,0,c,0,0,0,0,1),this}makeShear(a,b,c,d,e,f){return this.set(1,c,e,0,a,1,f,0,b,d,1,0,0,0,0,1),this}compose(a,b,c){let d=this.elements,e=b._x,f=b._y,g=b._z,h=b._w,i=e+e,j=f+f,k=g+g,l=e*i,m=e*j,n=e*k,o=f*j,p=f*k,q=g*k,r=h*i,s=h*j,t=h*k,u=c.x,v=c.y,w=c.z;return d[0]=(1-(o+q))*u,d[1]=(m+t)*u,d[2]=(n-s)*u,d[3]=0,d[4]=(m-t)*v,d[5]=(1-(l+q))*v,d[6]=(p+r)*v,d[7]=0,d[8]=(n+s)*w,d[9]=(p-r)*w,d[10]=(1-(l+o))*w,d[11]=0,d[12]=a.x,d[13]=a.y,d[14]=a.z,d[15]=1,this}decompose(a,b,c){let d=this.elements;a.x=d[12],a.y=d[13],a.z=d[14];let e=this.determinantAffine();if(0===e)return c.set(1,1,1),b.identity(),this;let f=ad.set(d[0],d[1],d[2]).length(),g=ad.set(d[4],d[5],d[6]).length(),h=ad.set(d[8],d[9],d[10]).length();e<0&&(f=-f),ae.copy(this);let i=1/f,j=1/g,k=1/h;return ae.elements[0]*=i,ae.elements[1]*=i,ae.elements[2]*=i,ae.elements[4]*=j,ae.elements[5]*=j,ae.elements[6]*=j,ae.elements[8]*=k,ae.elements[9]*=k,ae.elements[10]*=k,b.setFromRotationMatrix(ae),c.x=f,c.y=g,c.z=h,this}makePerspective(a,b,c,d,e,f,g=2e3,h=!1){let i=this.elements,j,k;if(h)j=e/(f-e),k=f*e/(f-e);else if(2e3===g)j=-(f+e)/(f-e),k=-2*f*e/(f-e);else if(2001===g)j=-f/(f-e),k=-f*e/(f-e);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+g);return i[0]=2*e/(b-a),i[4]=0,i[8]=(b+a)/(b-a),i[12]=0,i[1]=0,i[5]=2*e/(c-d),i[9]=(c+d)/(c-d),i[13]=0,i[2]=0,i[6]=0,i[10]=j,i[14]=k,i[3]=0,i[7]=0,i[11]=-1,i[15]=0,this}makeOrthographic(a,b,c,d,e,f,g=2e3,h=!1){let i=this.elements,j,k;if(h)j=1/(f-e),k=f/(f-e);else if(2e3===g)j=-2/(f-e),k=-(f+e)/(f-e);else if(2001===g)j=-1/(f-e),k=-e/(f-e);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+g);return i[0]=2/(b-a),i[4]=0,i[8]=0,i[12]=-(b+a)/(b-a),i[1]=0,i[5]=2/(c-d),i[9]=0,i[13]=-(c+d)/(c-d),i[2]=0,i[6]=0,i[10]=j,i[14]=k,i[3]=0,i[7]=0,i[11]=0,i[15]=1,this}equals(a){let b=this.elements,c=a.elements;for(let a=0;a<16;a++)if(b[a]!==c[a])return!1;return!0}fromArray(a,b=0){for(let c=0;c<16;c++)this.elements[c]=a[c+b];return this}toArray(a=[],b=0){let c=this.elements;return a[b]=c[0],a[b+1]=c[1],a[b+2]=c[2],a[b+3]=c[3],a[b+4]=c[4],a[b+5]=c[5],a[b+6]=c[6],a[b+7]=c[7],a[b+8]=c[8],a[b+9]=c[9],a[b+10]=c[10],a[b+11]=c[11],a[b+12]=c[12],a[b+13]=c[13],a[b+14]=c[14],a[b+15]=c[15],a}},ad=new H,ae=new ac,af=new H(0,0,0),ag=new H(1,1,1),ah=new H,ai=new H,aj=new H,ak=new ac,al=new G,am=class a{constructor(b=0,c=0,d=0,e=a.DEFAULT_ORDER){this.isEuler=!0,this._x=b,this._y=c,this._z=d,this._order=e}get x(){return this._x}set x(a){this._x=a,this._onChangeCallback()}get y(){return this._y}set y(a){this._y=a,this._onChangeCallback()}get z(){return this._z}set z(a){this._z=a,this._onChangeCallback()}get order(){return this._order}set order(a){this._order=a,this._onChangeCallback()}set(a,b,c,d=this._order){return this._x=a,this._y=b,this._z=c,this._order=d,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(a){return this._x=a._x,this._y=a._y,this._z=a._z,this._order=a._order,this._onChangeCallback(),this}setFromRotationMatrix(a,b=this._order,c=!0){let d=a.elements,e=d[0],f=d[4],g=d[8],h=d[1],i=d[5],j=d[9],k=d[2],l=d[6],m=d[10];switch(b){case"XYZ":this._y=Math.asin(y(g,-1,1)),.9999999>Math.abs(g)?(this._x=Math.atan2(-j,m),this._z=Math.atan2(-f,e)):(this._x=Math.atan2(l,i),this._z=0);break;case"YXZ":this._x=Math.asin(-y(j,-1,1)),.9999999>Math.abs(j)?(this._y=Math.atan2(g,m),this._z=Math.atan2(h,i)):(this._y=Math.atan2(-k,e),this._z=0);break;case"ZXY":this._x=Math.asin(y(l,-1,1)),.9999999>Math.abs(l)?(this._y=Math.atan2(-k,m),this._z=Math.atan2(-f,i)):(this._y=0,this._z=Math.atan2(h,e));break;case"ZYX":this._y=Math.asin(-y(k,-1,1)),.9999999>Math.abs(k)?(this._x=Math.atan2(l,m),this._z=Math.atan2(h,e)):(this._x=0,this._z=Math.atan2(-f,i));break;case"YZX":this._z=Math.asin(y(h,-1,1)),.9999999>Math.abs(h)?(this._x=Math.atan2(-j,i),this._y=Math.atan2(-k,e)):(this._x=0,this._y=Math.atan2(g,m));break;case"XZY":this._z=Math.asin(-y(f,-1,1)),.9999999>Math.abs(f)?(this._x=Math.atan2(l,i),this._y=Math.atan2(g,e)):(this._x=Math.atan2(-j,m),this._y=0);break;default:o("Euler: .setFromRotationMatrix() encountered an unknown order: "+b)}return this._order=b,!0===c&&this._onChangeCallback(),this}setFromQuaternion(a,b,c){return ak.makeRotationFromQuaternion(a),this.setFromRotationMatrix(ak,b,c)}setFromVector3(a,b=this._order){return this.set(a.x,a.y,a.z,b)}reorder(a){return al.setFromEuler(this),this.setFromQuaternion(al,a)}equals(a){return a._x===this._x&&a._y===this._y&&a._z===this._z&&a._order===this._order}fromArray(a){return this._x=a[0],this._y=a[1],this._z=a[2],void 0!==a[3]&&(this._order=a[3]),this._onChangeCallback(),this}toArray(a=[],b=0){return a[b]=this._x,a[b+1]=this._y,a[b+2]=this._z,a[b+3]=this._order,a}_onChange(a){return this._onChangeCallback=a,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};am.DEFAULT_ORDER="XYZ";var an=class{constructor(){this.mask=1}set(a){this.mask=1<<a>>>0}enable(a){this.mask|=1<<a}enableAll(){this.mask=-1}toggle(a){this.mask^=1<<a}disable(a){this.mask&=~(1<<a)}disableAll(){this.mask=0}test(a){return(this.mask&a.mask)!=0}isEnabled(a){return(this.mask&1<<a)!=0}},ao=0,ap=new H,aq=new G,ar=new ac,as=new H,at=new H,au=new H,av=new G,aw=new H(1,0,0),ax=new H(0,1,0),ay=new H(0,0,1),az={type:"added"},aA={type:"removed"},aB={type:"childadded",child:null},aC={type:"childremoved",child:null},aD=class a extends s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=x(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let b=new H,c=new am,d=new G,e=new H(1,1,1);c._onChange(function(){d.setFromEuler(c,!1)}),d._onChange(function(){c.setFromQuaternion(d,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:b},rotation:{configurable:!0,enumerable:!0,value:c},quaternion:{configurable:!0,enumerable:!0,value:d},scale:{configurable:!0,enumerable:!0,value:e},modelViewMatrix:{value:new ac},normalMatrix:{value:new K}}),this.matrix=new ac,this.matrixWorld=new ac,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new an,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(a){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(a),this.matrix.decompose(this.position,this.quaternion,this.scale),null!==this.pivot&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(a){return this.quaternion.premultiply(a),this}setRotationFromAxisAngle(a,b){this.quaternion.setFromAxisAngle(a,b)}setRotationFromEuler(a){this.quaternion.setFromEuler(a,!0)}setRotationFromMatrix(a){this.quaternion.setFromRotationMatrix(a)}setRotationFromQuaternion(a){this.quaternion.copy(a)}rotateOnAxis(a,b){return aq.setFromAxisAngle(a,b),this.quaternion.multiply(aq),this}rotateOnWorldAxis(a,b){return aq.setFromAxisAngle(a,b),this.quaternion.premultiply(aq),this}rotateX(a){return this.rotateOnAxis(aw,a)}rotateY(a){return this.rotateOnAxis(ax,a)}rotateZ(a){return this.rotateOnAxis(ay,a)}translateOnAxis(a,b){return ap.copy(a).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(b)),this}translateX(a){return this.translateOnAxis(aw,a)}translateY(a){return this.translateOnAxis(ax,a)}translateZ(a){return this.translateOnAxis(ay,a)}localToWorld(a){return this.updateWorldMatrix(!0,!1),a.applyMatrix4(this.matrixWorld)}worldToLocal(a){return this.updateWorldMatrix(!0,!1),a.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(a,b,c){a.isVector3?as.copy(a):as.set(a,b,c);let d=this.parent;this.updateWorldMatrix(!0,!1),at.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(at,as,this.up):ar.lookAt(as,at,this.up),this.quaternion.setFromRotationMatrix(ar),d&&(ar.extractRotation(d.matrixWorld),aq.setFromRotationMatrix(ar),this.quaternion.premultiply(aq.invert()))}add(a){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return a===this?p("Object3D.add: object can't be added as a child of itself.",a):a&&a.isObject3D?(a.removeFromParent(),a.parent=this,this.children.push(a),a.dispatchEvent(az),aB.child=a,this.dispatchEvent(aB),aB.child=null):p("Object3D.add: object not an instance of THREE.Object3D.",a),this}remove(a){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let b=this.children.indexOf(a);return -1!==b&&(a.parent=null,this.children.splice(b,1),a.dispatchEvent(aA),aC.child=a,this.dispatchEvent(aC),aC.child=null),this}removeFromParent(){let a=this.parent;return null!==a&&a.remove(this),this}clear(){return this.remove(...this.children)}attach(a){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),null!==a.parent&&(a.parent.updateWorldMatrix(!0,!1),ar.multiply(a.parent.matrixWorld)),a.applyMatrix4(ar),a.removeFromParent(),a.parent=this,this.children.push(a),a.updateWorldMatrix(!1,!0),a.dispatchEvent(az),aB.child=a,this.dispatchEvent(aB),aB.child=null,this}getObjectById(a){return this.getObjectByProperty("id",a)}getObjectByName(a){return this.getObjectByProperty("name",a)}getObjectByProperty(a,b){if(this[a]===b)return this;for(let c=0,d=this.children.length;c<d;c++){let d=this.children[c].getObjectByProperty(a,b);if(void 0!==d)return d}}getObjectsByProperty(a,b,c=[]){this[a]===b&&c.push(this);let d=this.children;for(let e=0,f=d.length;e<f;e++)d[e].getObjectsByProperty(a,b,c);return c}getWorldPosition(a){return this.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(a){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(at,a,au),a}getWorldScale(a){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(at,av,a),a}getWorldDirection(a){this.updateWorldMatrix(!0,!1);let b=this.matrixWorld.elements;return a.set(b[8],b[9],b[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(a){a(this);let b=this.children;for(let c=0,d=b.length;c<d;c++)b[c].traverse(a)}traverseVisible(a){if(!1===this.visible)return;a(this);let b=this.children;for(let c=0,d=b.length;c<d;c++)b[c].traverseVisible(a)}traverseAncestors(a){let b=this.parent;null!==b&&(a(b),b.traverseAncestors(a))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let a=this.pivot;if(null!==a){let b=a.x,c=a.y,d=a.z,e=this.matrix.elements;e[12]+=b-e[0]*b-e[4]*c-e[8]*d,e[13]+=c-e[1]*b-e[5]*c-e[9]*d,e[14]+=d-e[2]*b-e[6]*c-e[10]*d}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(a){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(!0===this.matrixWorldAutoUpdate&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0);let b=this.children;for(let c=0,d=b.length;c<d;c++)b[c].updateMatrixWorld(a)}updateWorldMatrix(a,b,c=!1){let d=this.parent;if(!0===a&&null!==d&&d.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||c)&&(!0===this.matrixWorldAutoUpdate&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,c=!0),!0===b){let a=this.children;for(let b=0,d=a.length;b<d;b++)a[b].updateWorldMatrix(!1,!0,c)}}toJSON(a){let b=void 0===a||"string"==typeof a,c={};b&&(a={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},c.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let d={};function e(b,c){return void 0===b[c.uuid]&&(b[c.uuid]=c.toJSON(a)),c.uuid}if(d.uuid=this.uuid,d.type=this.type,d.name=this.name,d.castShadow=this.castShadow,d.receiveShadow=this.receiveShadow,d.visible=this.visible,d.frustumCulled=this.frustumCulled,d.renderOrder=this.renderOrder,d.static=this.static,d.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(d.userData=this.userData),d.layers=this.layers.mask,d.matrix=this.matrix.toArray(),d.up=this.up.toArray(),null!==this.pivot&&(d.pivot=this.pivot.toArray()),void 0!==this.morphTargetDictionary&&(d.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),void 0!==this.morphTargetInfluences&&(d.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(d.type="InstancedMesh",d.count=this.count,d.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(d.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(d.type="BatchedMesh",d.perObjectFrustumCulled=this.perObjectFrustumCulled,d.sortObjects=this.sortObjects,d.drawRanges=this._drawRanges,d.reservedRanges=this._reservedRanges,d.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),d.instanceInfo=this._instanceInfo.map(a=>({...a})),d.availableInstanceIds=this._availableInstanceIds.slice(),d.availableGeometryIds=this._availableGeometryIds.slice(),d.nextIndexStart=this._nextIndexStart,d.nextVertexStart=this._nextVertexStart,d.geometryCount=this._geometryCount,d.maxInstanceCount=this._maxInstanceCount,d.maxVertexCount=this._maxVertexCount,d.maxIndexCount=this._maxIndexCount,d.geometryInitialized=this._geometryInitialized,d.matricesTexture=this._matricesTexture.toJSON(a),d.indirectTexture=this._indirectTexture.toJSON(a),null!==this._colorsTexture&&(d.colorsTexture=this._colorsTexture.toJSON(a)),null!==this.boundingSphere&&(d.boundingSphere=this.boundingSphere.toJSON()),null!==this.boundingBox&&(d.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?d.background=this.background.toJSON():this.background.isTexture&&(d.background=this.background.toJSON(a).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(d.environment=this.environment.toJSON(a).uuid);else if(this.isMesh||this.isLine||this.isPoints){d.geometry=e(a.geometries,this.geometry);let b=this.geometry.parameters;if(void 0!==b&&void 0!==b.shapes){let c=b.shapes;if(Array.isArray(c))for(let b=0,d=c.length;b<d;b++){let d=c[b];e(a.shapes,d)}else e(a.shapes,c)}}if(this.isSkinnedMesh&&(d.bindMode=this.bindMode,d.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(e(a.skeletons,this.skeleton),d.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){let b=[];for(let c=0,d=this.material.length;c<d;c++)b.push(e(a.materials,this.material[c]));d.material=b}else d.material=e(a.materials,this.material);if(this.children.length>0){d.children=[];for(let b=0;b<this.children.length;b++)d.children.push(this.children[b].toJSON(a).object)}if(this.animations.length>0){d.animations=[];for(let b=0;b<this.animations.length;b++){let c=this.animations[b];d.animations.push(e(a.animations,c))}}if(b){let b=f(a.geometries),d=f(a.materials),e=f(a.textures),g=f(a.images),h=f(a.shapes),i=f(a.skeletons),j=f(a.animations),k=f(a.nodes);b.length>0&&(c.geometries=b),d.length>0&&(c.materials=d),e.length>0&&(c.textures=e),g.length>0&&(c.images=g),h.length>0&&(c.shapes=h),i.length>0&&(c.skeletons=i),j.length>0&&(c.animations=j),k.length>0&&(c.nodes=k)}return c.object=d,c;function f(a){let b=[];for(let c in a){let d=a[c];delete d.metadata,b.push(d)}return b}}clone(a){return new this.constructor().copy(this,a)}copy(a,b=!0){if(this.name=a.name,this.up.copy(a.up),this.position.copy(a.position),this.rotation.order=a.rotation.order,this.quaternion.copy(a.quaternion),this.scale.copy(a.scale),this.pivot=null!==a.pivot?a.pivot.clone():null,this.matrix.copy(a.matrix),this.matrixWorld.copy(a.matrixWorld),this.matrixAutoUpdate=a.matrixAutoUpdate,this.matrixWorldAutoUpdate=a.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=a.matrixWorldNeedsUpdate,this.layers.mask=a.layers.mask,this.visible=a.visible,this.castShadow=a.castShadow,this.receiveShadow=a.receiveShadow,this.frustumCulled=a.frustumCulled,this.renderOrder=a.renderOrder,this.static=a.static,this.animations=a.animations.slice(),this.userData=JSON.parse(JSON.stringify(a.userData)),!0===b)for(let b=0;b<a.children.length;b++){let c=a.children[b];this.add(c.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};aD.DEFAULT_UP=new H(0,1,0),aD.DEFAULT_MATRIX_AUTO_UPDATE=!0,aD.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var aE=class extends aD{constructor(){super(),this.isGroup=!0,this.type="Group"}},aF={type:"move"},aG=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new aE,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new aE,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new aE,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(a){return null!==this._targetRay&&this._targetRay.dispatchEvent(a),null!==this._grip&&this._grip.dispatchEvent(a),null!==this._hand&&this._hand.dispatchEvent(a),this}connect(a){if(a&&a.hand){let b=this._hand;if(b)for(let c of a.hand.values())this._getHandJoint(b,c)}return this.dispatchEvent({type:"connected",data:a}),this}disconnect(a){return this.dispatchEvent({type:"disconnected",data:a}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(a,b,c){let d=null,e=null,f=null,g=this._targetRay,h=this._grip,i=this._hand;if(a&&"visible-blurred"!==b.session.visibilityState){if(i&&a.hand){for(let d of(f=!0,a.hand.values())){let a=b.getJointPose(d,c),e=this._getHandJoint(i,d);null!==a&&(e.matrix.fromArray(a.transform.matrix),e.matrix.decompose(e.position,e.quaternion,e.scale),e.matrixWorldNeedsUpdate=!0,e.jointRadius=a.radius),e.visible=null!==a}let d=i.joints["index-finger-tip"],e=i.joints["thumb-tip"],g=d.position.distanceTo(e.position);i.inputState.pinching&&g>.025?(i.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:a.handedness,target:this})):!i.inputState.pinching&&g<=.015&&(i.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:a.handedness,target:this}))}else null!==h&&a.gripSpace&&null!==(e=b.getPose(a.gripSpace,c))&&(h.matrix.fromArray(e.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,e.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(e.linearVelocity)):h.hasLinearVelocity=!1,e.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(e.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:a,target:this}));null!==g&&(null===(d=b.getPose(a.targetRaySpace,c))&&null!==e&&(d=e),null!==d&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,d.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(d.linearVelocity)):g.hasLinearVelocity=!1,d.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(d.angularVelocity)):g.hasAngularVelocity=!1,this.dispatchEvent(aF)))}return null!==g&&(g.visible=null!==d),null!==h&&(h.visible=null!==e),null!==i&&(i.visible=null!==f),this}_getHandJoint(a,b){if(void 0===a.joints[b.jointName]){let c=new aE;c.matrixAutoUpdate=!1,c.visible=!1,a.joints[b.jointName]=c,a.add(c)}return a.joints[b.jointName]}},aH={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},aI={h:0,s:0,l:0},aJ={h:0,s:0,l:0};function aK(a,b,c){return c<0&&(c+=1),c>1&&(c-=1),c<1/6?a+(b-a)*6*c:c<.5?b:c<2/3?a+(b-a)*6*(2/3-c):a}var aL=class{constructor(a,b,c){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(a,b,c)}set(a,b,c){return void 0===b&&void 0===c?a&&a.isColor?this.copy(a):"number"==typeof a?this.setHex(a):"string"==typeof a&&this.setStyle(a):this.setRGB(a,b,c),this}setScalar(a){return this.r=a,this.g=a,this.b=a,this}setHex(a,b=f){return a=Math.floor(a),this.r=(a>>16&255)/255,this.g=(a>>8&255)/255,this.b=(255&a)/255,O.colorSpaceToWorking(this,b),this}setRGB(a,b,c,d=O.workingColorSpace){return this.r=a,this.g=b,this.b=c,O.colorSpaceToWorking(this,d),this}setHSL(a,b,c,d=O.workingColorSpace){if(a=z(a,1),b=y(b,0,1),c=y(c,0,1),0===b)this.r=this.g=this.b=c;else{let d=c<=.5?c*(1+b):c+b-c*b,e=2*c-d;this.r=aK(e,d,a+1/3),this.g=aK(e,d,a),this.b=aK(e,d,a-1/3)}return O.colorSpaceToWorking(this,d),this}setStyle(a,b=f){let c;function d(b){void 0!==b&&1>parseFloat(b)&&o("Color: Alpha component of "+a+" will be ignored.")}if(c=/^(\w+)\(([^\)]*)\)/.exec(a)){let e,f=c[1],g=c[2];switch(f){case"rgb":case"rgba":if(e=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(g))return d(e[4]),this.setRGB(Math.min(255,parseInt(e[1],10))/255,Math.min(255,parseInt(e[2],10))/255,Math.min(255,parseInt(e[3],10))/255,b);if(e=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(g))return d(e[4]),this.setRGB(Math.min(100,parseFloat(e[1]))/100,Math.min(100,parseFloat(e[2]))/100,Math.min(100,parseFloat(e[3]))/100,b);break;case"hsl":case"hsla":if(e=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(g))return d(e[4]),this.setHSL(parseFloat(e[1])/360,parseFloat(e[2])/100,parseFloat(e[3])/100,b);break;default:o("Color: Unknown color model "+a)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(a)){let d=c[1],e=d.length;if(3===e)return this.setRGB(parseInt(d.charAt(0),16)/15,parseInt(d.charAt(1),16)/15,parseInt(d.charAt(2),16)/15,b);if(6===e)return this.setHex(parseInt(d,16),b);o("Color: Invalid hex color "+a)}else if(a&&a.length>0)return this.setColorName(a,b);return this}setColorName(a,b=f){let c=aH[a.toLowerCase()];return void 0!==c?this.setHex(c,b):o("Color: Unknown color "+a),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(a){return this.r=a.r,this.g=a.g,this.b=a.b,this}copySRGBToLinear(a){return this.r=P(a.r),this.g=P(a.g),this.b=P(a.b),this}copyLinearToSRGB(a){return this.r=Q(a.r),this.g=Q(a.g),this.b=Q(a.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(a=f){return O.workingToColorSpace(aM.copy(this),a),65536*Math.round(y(255*aM.r,0,255))+256*Math.round(y(255*aM.g,0,255))+Math.round(y(255*aM.b,0,255))}getHexString(a=f){return("000000"+this.getHex(a).toString(16)).slice(-6)}getHSL(a,b=O.workingColorSpace){O.workingToColorSpace(aM.copy(this),b);let c=aM.r,d=aM.g,e=aM.b,f=Math.max(c,d,e),g=Math.min(c,d,e),h,i,j=(g+f)/2;if(g===f)h=0,i=0;else{let a=f-g;switch(i=j<=.5?a/(f+g):a/(2-f-g),f){case c:h=(d-e)/a+6*(d<e);break;case d:h=(e-c)/a+2;break;case e:h=(c-d)/a+4}h/=6}return a.h=h,a.s=i,a.l=j,a}getRGB(a,b=O.workingColorSpace){return O.workingToColorSpace(aM.copy(this),b),a.r=aM.r,a.g=aM.g,a.b=aM.b,a}getStyle(a=f){O.workingToColorSpace(aM.copy(this),a);let b=aM.r,c=aM.g,d=aM.b;return a!==f?`color(${a} ${b.toFixed(3)} ${c.toFixed(3)} ${d.toFixed(3)})`:`rgb(${Math.round(255*b)},${Math.round(255*c)},${Math.round(255*d)})`}offsetHSL(a,b,c){return this.getHSL(aI),this.setHSL(aI.h+a,aI.s+b,aI.l+c)}add(a){return this.r+=a.r,this.g+=a.g,this.b+=a.b,this}addColors(a,b){return this.r=a.r+b.r,this.g=a.g+b.g,this.b=a.b+b.b,this}addScalar(a){return this.r+=a,this.g+=a,this.b+=a,this}sub(a){return this.r=Math.max(0,this.r-a.r),this.g=Math.max(0,this.g-a.g),this.b=Math.max(0,this.b-a.b),this}multiply(a){return this.r*=a.r,this.g*=a.g,this.b*=a.b,this}multiplyScalar(a){return this.r*=a,this.g*=a,this.b*=a,this}lerp(a,b){return this.r+=(a.r-this.r)*b,this.g+=(a.g-this.g)*b,this.b+=(a.b-this.b)*b,this}lerpColors(a,b,c){return this.r=a.r+(b.r-a.r)*c,this.g=a.g+(b.g-a.g)*c,this.b=a.b+(b.b-a.b)*c,this}lerpHSL(a,b){this.getHSL(aI),a.getHSL(aJ);let c=A(aI.h,aJ.h,b),d=A(aI.s,aJ.s,b),e=A(aI.l,aJ.l,b);return this.setHSL(c,d,e),this}setFromVector3(a){return this.r=a.x,this.g=a.y,this.b=a.z,this}applyMatrix3(a){let b=this.r,c=this.g,d=this.b,e=a.elements;return this.r=e[0]*b+e[3]*c+e[6]*d,this.g=e[1]*b+e[4]*c+e[7]*d,this.b=e[2]*b+e[5]*c+e[8]*d,this}equals(a){return a.r===this.r&&a.g===this.g&&a.b===this.b}fromArray(a,b=0){return this.r=a[b],this.g=a[b+1],this.b=a[b+2],this}toArray(a=[],b=0){return a[b]=this.r,a[b+1]=this.g,a[b+2]=this.b,a}fromBufferAttribute(a,b){return this.r=a.getX(b),this.g=a.getY(b),this.b=a.getZ(b),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},aM=new aL;aL.NAMES=aH;var aN=class extends aD{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new am,this.environmentIntensity=1,this.environmentRotation=new am,this.overrideMaterial=null,"u">typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(a,b){return super.copy(a,b),this.background=null!==a.background?a.background.clone():null,this.environment=null!==a.environment?a.environment.clone():null,this.fog=null!==a.fog?a.fog.clone():null,this.backgroundBlurriness=a.backgroundBlurriness,this.backgroundIntensity=a.backgroundIntensity,this.backgroundRotation.copy(a.backgroundRotation),this.environmentIntensity=a.environmentIntensity,this.environmentRotation.copy(a.environmentRotation),this.overrideMaterial=null!==a.overrideMaterial?a.overrideMaterial.clone():null,this.matrixAutoUpdate=a.matrixAutoUpdate,this}toJSON(a){let b=super.toJSON(a);return null!==this.fog&&(b.object.fog=this.fog.toJSON()),b.object.backgroundBlurriness=this.backgroundBlurriness,b.object.backgroundIntensity=this.backgroundIntensity,b.object.backgroundRotation=this.backgroundRotation.toArray(),b.object.environmentIntensity=this.environmentIntensity,b.object.environmentRotation=this.environmentRotation.toArray(),b}},aO=new H,aP=new H,aQ=new H,aR=new H,aS=new H,aT=new H,aU=new H,aV=new H,aW=new H,aX=new H,aY=new Z,aZ=new Z,a$=new Z,a_=class a{constructor(a=new H,b=new H,c=new H){this.a=a,this.b=b,this.c=c}static getNormal(a,b,c,d){d.subVectors(c,b),aO.subVectors(a,b),d.cross(aO);let e=d.lengthSq();return e>0?d.multiplyScalar(1/Math.sqrt(e)):d.set(0,0,0)}static getBarycoord(a,b,c,d,e){aO.subVectors(d,b),aP.subVectors(c,b),aQ.subVectors(a,b);let f=aO.dot(aO),g=aO.dot(aP),h=aO.dot(aQ),i=aP.dot(aP),j=aP.dot(aQ),k=f*i-g*g;if(0===k)return e.set(0,0,0),null;let l=1/k,m=(i*h-g*j)*l,n=(f*j-g*h)*l;return e.set(1-m-n,n,m)}static containsPoint(a,b,c,d){return null!==this.getBarycoord(a,b,c,d,aR)&&aR.x>=0&&aR.y>=0&&aR.x+aR.y<=1}static getInterpolation(a,b,c,d,e,f,g,h){return null===this.getBarycoord(a,b,c,d,aR)?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(e,aR.x),h.addScaledVector(f,aR.y),h.addScaledVector(g,aR.z),h)}static getInterpolatedAttribute(a,b,c,d,e,f){return aY.setScalar(0),aZ.setScalar(0),a$.setScalar(0),aY.fromBufferAttribute(a,b),aZ.fromBufferAttribute(a,c),a$.fromBufferAttribute(a,d),f.setScalar(0),f.addScaledVector(aY,e.x),f.addScaledVector(aZ,e.y),f.addScaledVector(a$,e.z),f}static isFrontFacing(a,b,c,d){return aO.subVectors(c,b),aP.subVectors(a,b),0>aO.cross(aP).dot(d)}set(a,b,c){return this.a.copy(a),this.b.copy(b),this.c.copy(c),this}setFromPointsAndIndices(a,b,c,d){return this.a.copy(a[b]),this.b.copy(a[c]),this.c.copy(a[d]),this}setFromAttributeAndIndices(a,b,c,d){return this.a.fromBufferAttribute(a,b),this.b.fromBufferAttribute(a,c),this.c.fromBufferAttribute(a,d),this}clone(){return new this.constructor().copy(this)}copy(a){return this.a.copy(a.a),this.b.copy(a.b),this.c.copy(a.c),this}getArea(){return aO.subVectors(this.c,this.b),aP.subVectors(this.a,this.b),.5*aO.cross(aP).length()}getMidpoint(a){return a.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(b){return a.getNormal(this.a,this.b,this.c,b)}getPlane(a){return a.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(b,c){return a.getBarycoord(b,this.a,this.b,this.c,c)}getInterpolation(b,c,d,e,f){return a.getInterpolation(b,this.a,this.b,this.c,c,d,e,f)}containsPoint(b){return a.containsPoint(b,this.a,this.b,this.c)}isFrontFacing(b){return a.isFrontFacing(this.a,this.b,this.c,b)}intersectsBox(a){return a.intersectsTriangle(this)}closestPointToPoint(a,b){let c=this.a,d=this.b,e=this.c,f,g;aS.subVectors(d,c),aT.subVectors(e,c),aV.subVectors(a,c);let h=aS.dot(aV),i=aT.dot(aV);if(h<=0&&i<=0)return b.copy(c);aW.subVectors(a,d);let j=aS.dot(aW),k=aT.dot(aW);if(j>=0&&k<=j)return b.copy(d);let l=h*k-j*i;if(l<=0&&h>=0&&j<=0&&h-j>0)return f=h/(h-j),b.copy(c).addScaledVector(aS,f);aX.subVectors(a,e);let m=aS.dot(aX),n=aT.dot(aX);if(n>=0&&m<=n)return b.copy(e);let o=m*i-h*n;if(o<=0&&i>=0&&n<=0)return g=i/(i-n),b.copy(c).addScaledVector(aT,g);let p=j*n-m*k;if(p<=0&&k-j>=0&&m-n>=0)return aU.subVectors(e,d),g=(k-j)/(k-j+(m-n)),b.copy(d).addScaledVector(aU,g);let q=1/(p+o+l);return f=o*q,g=l*q,b.copy(c).addScaledVector(aS,f).addScaledVector(aT,g)}equals(a){return a.a.equals(this.a)&&a.b.equals(this.b)&&a.c.equals(this.c)}},a0=class{constructor(a=new H(1/0,1/0,1/0),b=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=a,this.max=b}set(a,b){return this.min.copy(a),this.max.copy(b),this}setFromArray(a){this.makeEmpty();for(let b=0,c=a.length;b<c;b+=3)this.expandByPoint(a2.fromArray(a,b));return this}setFromBufferAttribute(a){this.makeEmpty();for(let b=0,c=a.count;b<c;b++)this.expandByPoint(a2.fromBufferAttribute(a,b));return this}setFromPoints(a){this.makeEmpty();for(let b=0,c=a.length;b<c;b++)this.expandByPoint(a[b]);return this}setFromCenterAndSize(a,b){let c=a2.copy(b).multiplyScalar(.5);return this.min.copy(a).sub(c),this.max.copy(a).add(c),this}setFromObject(a,b=!1){return this.makeEmpty(),this.expandByObject(a,b)}clone(){return new this.constructor().copy(this)}copy(a){return this.min.copy(a.min),this.max.copy(a.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(a){return this.isEmpty()?a.set(0,0,0):a.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(a){return this.isEmpty()?a.set(0,0,0):a.subVectors(this.max,this.min)}expandByPoint(a){return this.min.min(a),this.max.max(a),this}expandByVector(a){return this.min.sub(a),this.max.add(a),this}expandByScalar(a){return this.min.addScalar(-a),this.max.addScalar(a),this}expandByObject(a,b=!1){a.updateWorldMatrix(!1,!1);let c=a.geometry;if(void 0!==c){let d=c.getAttribute("position");if(!0===b&&void 0!==d&&!0!==a.isInstancedMesh&&!0!==a.isBatchedMesh)for(let b=0,c=d.count;b<c;b++)!0===a.isMesh?a.getVertexPosition(b,a2):a2.fromBufferAttribute(d,b),a2.applyMatrix4(a.matrixWorld),this.expandByPoint(a2);else void 0!==a.boundingBox?(null===a.boundingBox&&a.computeBoundingBox(),a3.copy(a.boundingBox)):(null===c.boundingBox&&c.computeBoundingBox(),a3.copy(c.boundingBox)),a3.applyMatrix4(a.matrixWorld),this.union(a3)}let d=a.children;for(let a=0,c=d.length;a<c;a++)this.expandByObject(d[a],b);return this}containsPoint(a){return a.x>=this.min.x&&a.x<=this.max.x&&a.y>=this.min.y&&a.y<=this.max.y&&a.z>=this.min.z&&a.z<=this.max.z}containsBox(a){return this.min.x<=a.min.x&&a.max.x<=this.max.x&&this.min.y<=a.min.y&&a.max.y<=this.max.y&&this.min.z<=a.min.z&&a.max.z<=this.max.z}getParameter(a,b){return b.set((a.x-this.min.x)/(this.max.x-this.min.x),(a.y-this.min.y)/(this.max.y-this.min.y),(a.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(a){return a.max.x>=this.min.x&&a.min.x<=this.max.x&&a.max.y>=this.min.y&&a.min.y<=this.max.y&&a.max.z>=this.min.z&&a.min.z<=this.max.z}intersectsSphere(a){return this.clampPoint(a.center,a2),a2.distanceToSquared(a.center)<=a.radius*a.radius}intersectsPlane(a){let b,c;return a.normal.x>0?(b=a.normal.x*this.min.x,c=a.normal.x*this.max.x):(b=a.normal.x*this.max.x,c=a.normal.x*this.min.x),a.normal.y>0?(b+=a.normal.y*this.min.y,c+=a.normal.y*this.max.y):(b+=a.normal.y*this.max.y,c+=a.normal.y*this.min.y),a.normal.z>0?(b+=a.normal.z*this.min.z,c+=a.normal.z*this.max.z):(b+=a.normal.z*this.max.z,c+=a.normal.z*this.min.z),b<=-a.constant&&c>=-a.constant}intersectsTriangle(a){if(this.isEmpty())return!1;this.getCenter(ba),bb.subVectors(this.max,ba),a4.subVectors(a.a,ba),a5.subVectors(a.b,ba),a6.subVectors(a.c,ba),a7.subVectors(a5,a4),a8.subVectors(a6,a5),a9.subVectors(a4,a6);let b=[0,-a7.z,a7.y,0,-a8.z,a8.y,0,-a9.z,a9.y,a7.z,0,-a7.x,a8.z,0,-a8.x,a9.z,0,-a9.x,-a7.y,a7.x,0,-a8.y,a8.x,0,-a9.y,a9.x,0];return!!be(b,a4,a5,a6,bb)&&!!be(b=[1,0,0,0,1,0,0,0,1],a4,a5,a6,bb)&&(bc.crossVectors(a7,a8),be(b=[bc.x,bc.y,bc.z],a4,a5,a6,bb))}clampPoint(a,b){return b.copy(a).clamp(this.min,this.max)}distanceToPoint(a){return this.clampPoint(a,a2).distanceTo(a)}getBoundingSphere(a){return this.isEmpty()?a.makeEmpty():(this.getCenter(a.center),a.radius=.5*this.getSize(a2).length()),a}intersect(a){return this.min.max(a.min),this.max.min(a.max),this.isEmpty()&&this.makeEmpty(),this}union(a){return this.min.min(a.min),this.max.max(a.max),this}applyMatrix4(a){return this.isEmpty()||(a1[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(a),a1[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(a),a1[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(a),a1[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(a),a1[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(a),a1[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(a),a1[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(a),a1[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(a),this.setFromPoints(a1)),this}translate(a){return this.min.add(a),this.max.add(a),this}equals(a){return a.min.equals(this.min)&&a.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(a){return this.min.fromArray(a.min),this.max.fromArray(a.max),this}},a1=[new H,new H,new H,new H,new H,new H,new H,new H],a2=new H,a3=new a0,a4=new H,a5=new H,a6=new H,a7=new H,a8=new H,a9=new H,ba=new H,bb=new H,bc=new H,bd=new H;function be(a,b,c,d,e){for(let f=0,g=a.length-3;f<=g;f+=3){bd.fromArray(a,f);let g=e.x*Math.abs(bd.x)+e.y*Math.abs(bd.y)+e.z*Math.abs(bd.z),h=b.dot(bd),i=c.dot(bd),j=d.dot(bd);if(Math.max(-Math.max(h,i,j),Math.min(h,i,j))>g)return!1}return!0}var bf=new H,bg=new F,bh=0,bi=class extends s{constructor(a,b,c=!1){if(super(),Array.isArray(a))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bh++}),this.name="",this.array=a,this.itemSize=b,this.count=void 0!==a?a.length/b:0,this.normalized=c,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=void 0!==a?C(a):void 0}onUploadCallback(){}set needsUpdate(a){!0===a&&this.version++}setUsage(a){return this.usage=a,this}addUpdateRange(a,b){this.updateRanges.push({start:a,count:b})}clearUpdateRanges(){this.updateRanges.length=0}copy(a){return this.name=a.name,this.array=new a.array.constructor(a.array),this.itemSize=a.itemSize,this.count=a.count,this.normalized=a.normalized,this.usage=a.usage,this.gpuType=a.gpuType,this._normalizationScale=a._normalizationScale,this}copyAt(a,b,c){a*=this.itemSize,c*=b.itemSize;for(let d=0,e=this.itemSize;d<e;d++)this.array[a+d]=b.array[c+d];return this}copyArray(a){return this.array.set(a),this}applyMatrix3(a){if(2===this.itemSize)for(let b=0,c=this.count;b<c;b++)bg.fromBufferAttribute(this,b),bg.applyMatrix3(a),this.setXY(b,bg.x,bg.y);else if(3===this.itemSize)for(let b=0,c=this.count;b<c;b++)bf.fromBufferAttribute(this,b),bf.applyMatrix3(a),this.setXYZ(b,bf.x,bf.y,bf.z);return this}applyMatrix4(a){for(let b=0,c=this.count;b<c;b++)bf.fromBufferAttribute(this,b),bf.applyMatrix4(a),this.setXYZ(b,bf.x,bf.y,bf.z);return this}applyNormalMatrix(a){for(let b=0,c=this.count;b<c;b++)bf.fromBufferAttribute(this,b),bf.applyNormalMatrix(a),this.setXYZ(b,bf.x,bf.y,bf.z);return this}transformDirection(a){for(let b=0,c=this.count;b<c;b++)bf.fromBufferAttribute(this,b),bf.transformDirection(a),this.setXYZ(b,bf.x,bf.y,bf.z);return this}set(a,b=0){return this.array.set(a,b),this}getComponent(a,b){let c=this.array[a*this.itemSize+b];return this.normalized&&(c=this._denormalize(c)),c}setComponent(a,b,c){return this.normalized&&(c=this._normalize(c)),this.array[a*this.itemSize+b]=c,this}getX(a){let b=this.array[a*this.itemSize];return this.normalized&&(b=this._denormalize(b)),b}setX(a,b){return this.normalized&&(b=this._normalize(b)),this.array[a*this.itemSize]=b,this}getY(a){let b=this.array[a*this.itemSize+1];return this.normalized&&(b=this._denormalize(b)),b}setY(a,b){return this.normalized&&(b=this._normalize(b)),this.array[a*this.itemSize+1]=b,this}getZ(a){let b=this.array[a*this.itemSize+2];return this.normalized&&(b=this._denormalize(b)),b}setZ(a,b){return this.normalized&&(b=this._normalize(b)),this.array[a*this.itemSize+2]=b,this}getW(a){let b=this.array[a*this.itemSize+3];return this.normalized&&(b=this._denormalize(b)),b}setW(a,b){return this.normalized&&(b=this._normalize(b)),this.array[a*this.itemSize+3]=b,this}setXY(a,b,c){return a*=this.itemSize,this.normalized&&(b=this._normalize(b),c=this._normalize(c)),this.array[a+0]=b,this.array[a+1]=c,this}setXYZ(a,b,c,d){return a*=this.itemSize,this.normalized&&(b=this._normalize(b),c=this._normalize(c),d=this._normalize(d)),this.array[a+0]=b,this.array[a+1]=c,this.array[a+2]=d,this}setXYZW(a,b,c,d,e){return a*=this.itemSize,this.normalized&&(b=this._normalize(b),c=this._normalize(c),d=this._normalize(d),e=this._normalize(e)),this.array[a+0]=b,this.array[a+1]=c,this.array[a+2]=d,this.array[a+3]=e,this}onUpload(a){return this.onUploadCallback=a,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let a={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return a.name=this.name,a.usage=this.usage,a.gpuType=this.gpuType,a}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(a){let b=this._normalizationScale;return void 0!==b?Math.max(a/b,-1):D(a,this.array)}_normalize(a){let b=this._normalizationScale;return void 0!==b?Math.round(a*b):E(a,this.array)}},bj=class extends bi{constructor(a,b,c){super(new Uint16Array(a),b,c)}},bk=class extends bi{constructor(a,b,c){super(new Uint32Array(a),b,c)}},bl=class extends bi{constructor(a,b,c){super(new Float32Array(a),b,c)}},bm=new a0,bn=new H,bo=new H,bp=class{constructor(a=new H,b=-1){this.isSphere=!0,this.center=a,this.radius=b}set(a,b){return this.center.copy(a),this.radius=b,this}setFromPoints(a,b){let c=this.center;void 0!==b?c.copy(b):bm.setFromPoints(a).getCenter(c);let d=0;for(let b=0,e=a.length;b<e;b++)d=Math.max(d,c.distanceToSquared(a[b]));return this.radius=Math.sqrt(d),this}copy(a){return this.center.copy(a.center),this.radius=a.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(a){return a.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(a){return a.distanceTo(this.center)-this.radius}intersectsSphere(a){let b=this.radius+a.radius;return a.center.distanceToSquared(this.center)<=b*b}intersectsBox(a){return a.intersectsSphere(this)}intersectsPlane(a){return Math.abs(a.distanceToPoint(this.center))<=this.radius}clampPoint(a,b){let c=this.center.distanceToSquared(a);return b.copy(a),c>this.radius*this.radius&&(b.sub(this.center).normalize(),b.multiplyScalar(this.radius).add(this.center)),b}getBoundingBox(a){return this.isEmpty()?a.makeEmpty():(a.set(this.center,this.center),a.expandByScalar(this.radius)),a}applyMatrix4(a){return this.center.applyMatrix4(a),this.radius=this.radius*a.getMaxScaleOnAxis(),this}translate(a){return this.center.add(a),this}expandByPoint(a){if(this.isEmpty())return this.center.copy(a),this.radius=0,this;bn.subVectors(a,this.center);let b=bn.lengthSq();if(b>this.radius*this.radius){let a=Math.sqrt(b),c=(a-this.radius)*.5;this.center.addScaledVector(bn,c/a),this.radius+=c}return this}union(a){return a.isEmpty()||(this.isEmpty()?this.copy(a):!0===this.center.equals(a.center)?this.radius=Math.max(this.radius,a.radius):(bo.subVectors(a.center,this.center).setLength(a.radius),this.expandByPoint(bn.copy(a.center).add(bo)),this.expandByPoint(bn.copy(a.center).sub(bo)))),this}equals(a){return a.center.equals(this.center)&&a.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(a){return this.radius=a.radius,this.center.fromArray(a.center),this}},bq=0,br=new ac,bs=new aD,bt=new H,bu=new a0,bv=new a0,bw=new H,bx=class a extends s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bq++}),this.uuid=x(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(a){return Array.isArray(a)?this.index=new(!function(a){for(let b=a.length-1;b>=0;--b)if(a[b]>=65535)return!0;return!1}(a)?bj:bk)(a,1):this.index=a,this}setIndirect(a,b=0){return this.indirect=a,this.indirectOffset=b,this}getIndirect(){return this.indirect}getAttribute(a){return this.attributes[a]}setAttribute(a,b){return this.attributes[a]=b,this}deleteAttribute(a){return delete this.attributes[a],this}hasAttribute(a){return void 0!==this.attributes[a]}addGroup(a,b,c=0){this.groups.push({start:a,count:b,materialIndex:c})}clearGroups(){this.groups=[]}setDrawRange(a,b){this.drawRange.start=a,this.drawRange.count=b}applyMatrix4(a){let b=this.attributes.position;void 0!==b&&(b.applyMatrix4(a),b.needsUpdate=!0);let c=this.attributes.normal;if(void 0!==c){let b=new K().getNormalMatrix(a);c.applyNormalMatrix(b),c.needsUpdate=!0}let d=this.attributes.tangent;return void 0!==d&&(d.transformDirection(a),d.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(a){return br.makeRotationFromQuaternion(a),this.applyMatrix4(br),this}rotateX(a){return br.makeRotationX(a),this.applyMatrix4(br),this}rotateY(a){return br.makeRotationY(a),this.applyMatrix4(br),this}rotateZ(a){return br.makeRotationZ(a),this.applyMatrix4(br),this}translate(a,b,c){return br.makeTranslation(a,b,c),this.applyMatrix4(br),this}scale(a,b,c){return br.makeScale(a,b,c),this.applyMatrix4(br),this}lookAt(a){return bs.lookAt(a),bs.updateMatrix(),this.applyMatrix4(bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bt).negate(),this.translate(bt.x,bt.y,bt.z),this}setFromPoints(a){let b=this.getAttribute("position");if(void 0===b){let b=[];for(let c=0,d=a.length;c<d;c++){let d=a[c];b.push(d.x,d.y,d.z||0)}this.setAttribute("position",new bl(b,3))}else{let c=Math.min(a.length,b.count);for(let d=0;d<c;d++){let c=a[d];b.setXYZ(d,c.x,c.y,c.z||0)}a.length>b.count&&o("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),b.needsUpdate=!0}return this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new a0);let a=this.attributes.position,b=this.morphAttributes.position;if(a&&a.isGLBufferAttribute){p("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(void 0!==a){if(this.boundingBox.setFromBufferAttribute(a),b)for(let a=0,c=b.length;a<c;a++){let c=b[a];bu.setFromBufferAttribute(c),this.morphTargetsRelative?(bw.addVectors(this.boundingBox.min,bu.min),this.boundingBox.expandByPoint(bw),bw.addVectors(this.boundingBox.max,bu.max),this.boundingBox.expandByPoint(bw)):(this.boundingBox.expandByPoint(bu.min),this.boundingBox.expandByPoint(bu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&p('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new bp);let a=this.attributes.position,b=this.morphAttributes.position;if(a&&a.isGLBufferAttribute){p("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(a){let c=this.boundingSphere.center;if(bu.setFromBufferAttribute(a),b)for(let a=0,c=b.length;a<c;a++){let c=b[a];bv.setFromBufferAttribute(c),this.morphTargetsRelative?(bw.addVectors(bu.min,bv.min),bu.expandByPoint(bw),bw.addVectors(bu.max,bv.max),bu.expandByPoint(bw)):(bu.expandByPoint(bv.min),bu.expandByPoint(bv.max))}bu.getCenter(c);let d=0;for(let b=0,e=a.count;b<e;b++)bw.fromBufferAttribute(a,b),d=Math.max(d,c.distanceToSquared(bw));if(b)for(let e=0,f=b.length;e<f;e++){let f=b[e],g=this.morphTargetsRelative;for(let b=0,e=f.count;b<e;b++)bw.fromBufferAttribute(f,b),g&&(bt.fromBufferAttribute(a,b),bw.add(bt)),d=Math.max(d,c.distanceToSquared(bw))}this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&p('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let a=this.index,b=this.attributes;if(null===a||void 0===b.position||void 0===b.normal||void 0===b.uv)return void p("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let c=b.position,d=b.normal,e=b.uv,f=this.getAttribute("tangent");(void 0===f||f.count!==c.count)&&(f=new bi(new Float32Array(4*c.count),4),this.setAttribute("tangent",f));let g=[],h=[],i=new Uint8Array(c.count);for(let a=0;a<c.count;a++)g[a]=new H,h[a]=new H;let j=new H,k=new H,l=new H,m=new F,n=new F,o=new F,q=new H,r=new H,s=this.groups;0===s.length&&(s=[{start:0,count:a.count}]);for(let b=0,d=s.length;b<d;++b){let d=s[b],f=d.start,p=d.count;for(let b=f,d=f+p;b<d;b+=3)!function(a,b,d){i[a]=i[b]=i[d]=1,j.fromBufferAttribute(c,a),k.fromBufferAttribute(c,b),l.fromBufferAttribute(c,d),m.fromBufferAttribute(e,a),n.fromBufferAttribute(e,b),o.fromBufferAttribute(e,d),k.sub(j),l.sub(j),n.sub(m),o.sub(m);let f=1/(n.x*o.y-o.x*n.y);isFinite(f)&&(q.copy(k).multiplyScalar(o.y).addScaledVector(l,-n.y).multiplyScalar(f),r.copy(l).multiplyScalar(n.x).addScaledVector(k,-o.x).multiplyScalar(f),g[a].add(q),g[b].add(q),g[d].add(q),h[a].add(r),h[b].add(r),h[d].add(r))}(a.getX(b+0),a.getX(b+1),a.getX(b+2))}let t=new H,u=new H,v=new H,w=new H;for(let a=0,b=c.count;a<b;++a)i[a]&&function(a){v.fromBufferAttribute(d,a),w.copy(v);let b=g[a];t.copy(b),t.sub(v.multiplyScalar(v.dot(b))).normalize(),u.crossVectors(w,b);let c=0>u.dot(h[a])?-1:1;f.setXYZW(a,t.x,t.y,t.z,c)}(a);this._transformed=!0}computeVertexNormals(){let a=this.index,b=this.getAttribute("position");if(void 0!==b){let c=this.getAttribute("normal");if(void 0===c||c.count!==b.count)c=new bi(new Float32Array(3*b.count),3),this.setAttribute("normal",c);else for(let a=0,b=c.count;a<b;a++)c.setXYZ(a,0,0,0);let d=new H,e=new H,f=new H,g=new H,h=new H,i=new H,j=new H,k=new H;if(a)for(let l=0,m=a.count;l<m;l+=3){let m=a.getX(l+0),n=a.getX(l+1),o=a.getX(l+2);d.fromBufferAttribute(b,m),e.fromBufferAttribute(b,n),f.fromBufferAttribute(b,o),j.subVectors(f,e),k.subVectors(d,e),j.cross(k),g.fromBufferAttribute(c,m),h.fromBufferAttribute(c,n),i.fromBufferAttribute(c,o),g.add(j),h.add(j),i.add(j),c.setXYZ(m,g.x,g.y,g.z),c.setXYZ(n,h.x,h.y,h.z),c.setXYZ(o,i.x,i.y,i.z)}else for(let a=0,g=b.count;a<g;a+=3)d.fromBufferAttribute(b,a+0),e.fromBufferAttribute(b,a+1),f.fromBufferAttribute(b,a+2),j.subVectors(f,e),k.subVectors(d,e),j.cross(k),c.setXYZ(a+0,j.x,j.y,j.z),c.setXYZ(a+1,j.x,j.y,j.z),c.setXYZ(a+2,j.x,j.y,j.z);this.normalizeNormals(),c.needsUpdate=!0}}normalizeNormals(){let a=this.attributes.normal;for(let b=0,c=a.count;b<c;b++)bw.fromBufferAttribute(a,b),bw.normalize(),a.setXYZ(b,bw.x,bw.y,bw.z)}toNonIndexed(){function b(a,b){let c=a.array,d=a.itemSize,e=a.normalized,f=new c.constructor(b.length*d),g=0,h=0;for(let e=0,i=b.length;e<i;e++){g=a.isInterleavedBufferAttribute?b[e]*a.data.stride+a.offset:b[e]*d;for(let a=0;a<d;a++)f[h++]=c[g++]}return new bi(f,d,e)}if(null===this.index)return o("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let c=new a,d=this.index.array,e=this.attributes;for(let a in e){let f=b(e[a],d);c.setAttribute(a,f)}let f=this.morphAttributes;for(let a in f){let e=[],g=f[a];for(let a=0,c=g.length;a<c;a++){let c=b(g[a],d);e.push(c)}c.morphAttributes[a]=e}c.morphTargetsRelative=this.morphTargetsRelative;let g=this.groups;for(let a=0,b=g.length;a<b;a++){let b=g[a];c.addGroup(b.start,b.count,b.materialIndex)}return c}toJSON(){let a={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(a.uuid=this.uuid,a.type=void 0!==this.parameters&&!0===this._transformed?"BufferGeometry":this.type,a.name=this.name,Object.keys(this.userData).length>0&&(a.userData=this.userData),void 0!==this.parameters&&!0!==this._transformed){let b=this.parameters;for(let c in b)void 0!==b[c]&&(a[c]=b[c]);return a}a.data={attributes:{}};let b=this.index;null!==b&&(a.data.index={type:b.array.constructor.name,array:Array.prototype.slice.call(b.array)});let c=this.attributes;for(let b in c){let d=c[b];a.data.attributes[b]=d.toJSON(a.data)}let d={},e=!1;for(let b in this.morphAttributes){let c=this.morphAttributes[b],f=[];for(let b=0,d=c.length;b<d;b++){let d=c[b];f.push(d.toJSON(a.data))}f.length>0&&(d[b]=f,e=!0)}e&&(a.data.morphAttributes=d,a.data.morphTargetsRelative=this.morphTargetsRelative);let f=this.groups;f.length>0&&(a.data.groups=JSON.parse(JSON.stringify(f)));let g=this.boundingSphere;return null!==g&&(a.data.boundingSphere=g.toJSON()),a}clone(){return new this.constructor().copy(this)}copy(a){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let b={};this.name=a.name;let c=a.index;null!==c&&this.setIndex(c.clone());let d=a.attributes;for(let a in d){let c=d[a];this.setAttribute(a,c.clone(b))}let e=a.morphAttributes;for(let a in e){let c=[],d=e[a];for(let a=0,e=d.length;a<e;a++)c.push(d[a].clone(b));this.morphAttributes[a]=c}this.morphTargetsRelative=a.morphTargetsRelative;let f=a.groups;for(let a=0,b=f.length;a<b;a++){let b=f[a];this.addGroup(b.start,b.count,b.materialIndex)}let g=a.boundingBox;null!==g&&(this.boundingBox=g.clone());let h=a.boundingSphere;return null!==h&&(this.boundingSphere=h.clone()),this.drawRange.start=a.drawRange.start,this.drawRange.count=a.drawRange.count,this.userData=a.userData,this._transformed=a._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},by=new H,bz=new H,bA=new K,bB=class{constructor(a=new H(1,0,0),b=0){this.isPlane=!0,this.normal=a,this.constant=b}set(a,b){return this.normal.copy(a),this.constant=b,this}setComponents(a,b,c,d){return this.normal.set(a,b,c),this.constant=d,this}setFromNormalAndCoplanarPoint(a,b){return this.normal.copy(a),this.constant=-b.dot(this.normal),this}setFromCoplanarPoints(a,b,c){let d=by.subVectors(c,b).cross(bz.subVectors(a,b)).normalize();return this.setFromNormalAndCoplanarPoint(d,a),this}copy(a){return this.normal.copy(a.normal),this.constant=a.constant,this}normalize(){let a=1/this.normal.length();return this.normal.multiplyScalar(a),this.constant*=a,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(a){return this.normal.dot(a)+this.constant}distanceToSphere(a){return this.distanceToPoint(a.center)-a.radius}projectPoint(a,b){return b.copy(a).addScaledVector(this.normal,-this.distanceToPoint(a))}intersectLine(a,b,c=!0){let d=a.delta(by),e=this.normal.dot(d);if(0===e)return 0===this.distanceToPoint(a.start)?b.copy(a.start):null;let f=-(a.start.dot(this.normal)+this.constant)/e;return!0===c&&(f<0||f>1)?null:b.copy(a.start).addScaledVector(d,f)}intersectsLine(a){let b=this.distanceToPoint(a.start),c=this.distanceToPoint(a.end);return b<0&&c>0||c<0&&b>0}intersectsBox(a){return a.intersectsPlane(this)}intersectsSphere(a){return a.intersectsPlane(this)}coplanarPoint(a){return a.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(a,b){let c=b||bA.getNormalMatrix(a),d=this.coplanarPoint(by).applyMatrix4(a),e=this.normal.applyMatrix3(c).normalize();return this.constant=-d.dot(e),this}translate(a){return this.constant-=a.dot(this.normal),this}equals(a){return a.normal.equals(this.normal)&&a.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(a){return this.normal.fromArray(a.normal),this.constant=a.constant,this}},bC=0,bD=class extends s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bC++}),this.uuid=x(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new aL(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(a){this._alphaTest>0!=a>0&&this.version++,this._alphaTest=a}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(a){if(void 0!==a)for(let b in a){let c=a[b];if(void 0===c){o(`Material: parameter '${b}' has value of undefined.`);continue}let d=this[b];if(void 0===d){o(`Material: '${b}' is not a property of THREE.${this.type}.`);continue}d&&d.isColor?d.set(c):d&&d.isVector2&&c&&c.isVector2||d&&d.isEuler&&c&&c.isEuler||d&&d.isVector3&&c&&c.isVector3?d.copy(c):this[b]=c}}toJSON(a){let b=void 0===a||"string"==typeof a;b&&(a={textures:{},images:{}});let c={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function d(a){let b=[];for(let c in a){let d=a[c];delete d.metadata,b.push(d)}return b}if(c.uuid=this.uuid,c.type=this.type,c.blending=this.blending,c.side=this.side,c.shadowSide=this.shadowSide,c.vertexColors=this.vertexColors,c.opacity=this.opacity,c.transparent=this.transparent,c.blendSrc=this.blendSrc,c.blendDst=this.blendDst,c.blendEquation=this.blendEquation,c.blendSrcAlpha=this.blendSrcAlpha,c.blendDstAlpha=this.blendDstAlpha,c.blendEquationAlpha=this.blendEquationAlpha,c.blendColor=this.blendColor.getHex(),c.blendAlpha=this.blendAlpha,c.depthFunc=this.depthFunc,c.depthTest=this.depthTest,c.depthWrite=this.depthWrite,c.colorWrite=this.colorWrite,c.clipIntersection=this.clipIntersection,c.clipShadows=this.clipShadows,c.stencilWriteMask=this.stencilWriteMask,c.stencilFunc=this.stencilFunc,c.stencilRef=this.stencilRef,c.stencilFuncMask=this.stencilFuncMask,c.stencilFail=this.stencilFail,c.stencilZFail=this.stencilZFail,c.stencilZPass=this.stencilZPass,c.stencilWrite=this.stencilWrite,c.polygonOffset=this.polygonOffset,c.polygonOffsetFactor=this.polygonOffsetFactor,c.polygonOffsetUnits=this.polygonOffsetUnits,c.dithering=this.dithering,c.alphaTest=this.alphaTest,c.alphaHash=this.alphaHash,c.alphaToCoverage=this.alphaToCoverage,c.premultipliedAlpha=this.premultipliedAlpha,c.forceSinglePass=this.forceSinglePass,c.allowOverride=this.allowOverride,c.visible=this.visible,c.toneMapped=this.toneMapped,c.name=this.name,this.color&&this.color.isColor&&(c.color=this.color.getHex()),void 0!==this.roughness&&(c.roughness=this.roughness),void 0!==this.metalness&&(c.metalness=this.metalness),void 0!==this.sheen&&(c.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(c.sheenColor=this.sheenColor.getHex()),void 0!==this.sheenRoughness&&(c.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(c.emissive=this.emissive.getHex()),void 0!==this.emissiveIntensity&&(c.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(c.specular=this.specular.getHex()),void 0!==this.specularIntensity&&(c.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(c.specularColor=this.specularColor.getHex()),void 0!==this.shininess&&(c.shininess=this.shininess),void 0!==this.clearcoat&&(c.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(c.clearcoatRoughness=this.clearcoatRoughness),void 0!==this.diffuseRoughness&&(c.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(c.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(a).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(c.clearcoatMap=this.clearcoatMap.toJSON(a).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(c.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(a).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(c.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(a).uuid,c.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(c.sheenColorMap=this.sheenColorMap.toJSON(a).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(c.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(a).uuid),void 0!==this.dispersion&&(c.dispersion=this.dispersion),void 0!==this.retroreflectivity&&(c.retroreflectivity=this.retroreflectivity),void 0!==this.iridescence&&(c.iridescence=this.iridescence),void 0!==this.iridescenceIOR&&(c.iridescenceIOR=this.iridescenceIOR),void 0!==this.iridescenceThicknessMinimum&&(c.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),void 0!==this.iridescenceThicknessMaximum&&(c.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(c.iridescenceMap=this.iridescenceMap.toJSON(a).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(c.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(a).uuid),void 0!==this.anisotropy&&(c.anisotropy=this.anisotropy),void 0!==this.anisotropyRotation&&(c.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(c.anisotropyMap=this.anisotropyMap.toJSON(a).uuid),this.map&&this.map.isTexture&&(c.map=this.map.toJSON(a).uuid),this.matcap&&this.matcap.isTexture&&(c.matcap=this.matcap.toJSON(a).uuid),this.alphaMap&&this.alphaMap.isTexture&&(c.alphaMap=this.alphaMap.toJSON(a).uuid),this.lightMap&&this.lightMap.isTexture&&(c.lightMap=this.lightMap.toJSON(a).uuid,c.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(c.aoMap=this.aoMap.toJSON(a).uuid,c.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(c.bumpMap=this.bumpMap.toJSON(a).uuid,c.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(c.normalMap=this.normalMap.toJSON(a).uuid,c.normalMapType=this.normalMapType,c.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(c.displacementMap=this.displacementMap.toJSON(a).uuid,c.displacementScale=this.displacementScale,c.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(c.roughnessMap=this.roughnessMap.toJSON(a).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(c.metalnessMap=this.metalnessMap.toJSON(a).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(c.emissiveMap=this.emissiveMap.toJSON(a).uuid),this.specularMap&&this.specularMap.isTexture&&(c.specularMap=this.specularMap.toJSON(a).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(c.specularIntensityMap=this.specularIntensityMap.toJSON(a).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(c.specularColorMap=this.specularColorMap.toJSON(a).uuid),this.envMap&&this.envMap.isTexture&&(c.envMap=this.envMap.toJSON(a).uuid,void 0!==this.combine&&(c.combine=this.combine)),void 0!==this.envMapRotation&&(c.envMapRotation=this.envMapRotation.toArray()),void 0!==this.envMapIntensity&&(c.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(c.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(c.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(c.gradientMap=this.gradientMap.toJSON(a).uuid),void 0!==this.transmission&&(c.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(c.transmissionMap=this.transmissionMap.toJSON(a).uuid),void 0!==this.thickness&&(c.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(c.thicknessMap=this.thicknessMap.toJSON(a).uuid),void 0!==this.attenuationDistance&&(c.attenuationDistance=this.attenuationDistance),void 0!==this.attenuationColor&&(c.attenuationColor=this.attenuationColor.getHex()),void 0!==this.size&&(c.size=this.size),void 0!==this.sizeAttenuation&&(c.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(c.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),void 0!==this.rotation&&(c.rotation=this.rotation),void 0!==this.depthPacking&&(c.depthPacking=this.depthPacking),void 0!==this.linewidth&&(c.linewidth=this.linewidth),void 0!==this.linecap&&(c.linecap=this.linecap),void 0!==this.linejoin&&(c.linejoin=this.linejoin),void 0!==this.dashSize&&(c.dashSize=this.dashSize),void 0!==this.gapSize&&(c.gapSize=this.gapSize),void 0!==this.scale&&(c.scale=this.scale),void 0!==this.wireframe&&(c.wireframe=this.wireframe),void 0!==this.wireframeLinewidth&&(c.wireframeLinewidth=this.wireframeLinewidth),void 0!==this.wireframeLinecap&&(c.wireframeLinecap=this.wireframeLinecap),void 0!==this.wireframeLinejoin&&(c.wireframeLinejoin=this.wireframeLinejoin),void 0!==this.flatShading&&(c.flatShading=this.flatShading),void 0!==this.fog&&(c.fog=this.fog),Object.keys(this.userData).length>0&&(c.userData=this.userData),b){let b=d(a.textures),e=d(a.images);b.length>0&&(c.textures=b),e.length>0&&(c.images=e)}return c}fromJSON(a,b){if(void 0!==a.uuid&&(this.uuid=a.uuid),void 0!==a.name&&(this.name=a.name),void 0!==a.color&&void 0!==this.color&&this.color.setHex(a.color),void 0!==a.roughness&&(this.roughness=a.roughness),void 0!==a.metalness&&(this.metalness=a.metalness),void 0!==a.sheen&&(this.sheen=a.sheen),void 0!==a.sheenColor&&(this.sheenColor=new aL().setHex(a.sheenColor)),void 0!==a.sheenRoughness&&(this.sheenRoughness=a.sheenRoughness),void 0!==a.emissive&&void 0!==this.emissive&&this.emissive.setHex(a.emissive),void 0!==a.specular&&void 0!==this.specular&&this.specular.setHex(a.specular),void 0!==a.specularIntensity&&(this.specularIntensity=a.specularIntensity),void 0!==a.specularColor&&void 0!==this.specularColor&&this.specularColor.setHex(a.specularColor),void 0!==a.shininess&&(this.shininess=a.shininess),void 0!==a.clearcoat&&(this.clearcoat=a.clearcoat),void 0!==a.clearcoatRoughness&&(this.clearcoatRoughness=a.clearcoatRoughness),void 0!==a.diffuseRoughness&&(this.diffuseRoughness=a.diffuseRoughness),void 0!==a.dispersion&&(this.dispersion=a.dispersion),void 0!==a.retroreflectivity&&(this.retroreflectivity=a.retroreflectivity),void 0!==a.iridescence&&(this.iridescence=a.iridescence),void 0!==a.iridescenceIOR&&(this.iridescenceIOR=a.iridescenceIOR),void 0!==a.iridescenceThicknessMinimum&&(this.iridescenceThicknessMinimum=a.iridescenceThicknessMinimum),void 0!==a.iridescenceThicknessMaximum&&(this.iridescenceThicknessMaximum=a.iridescenceThicknessMaximum),void 0!==a.iridescenceThicknessRange&&(this.iridescenceThicknessMinimum=a.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=a.iridescenceThicknessRange[1]),void 0!==a.transmission&&(this.transmission=a.transmission),void 0!==a.thickness&&(this.thickness=a.thickness),void 0!==a.attenuationDistance&&(this.attenuationDistance=a.attenuationDistance),void 0!==a.attenuationColor&&void 0!==this.attenuationColor&&this.attenuationColor.setHex(a.attenuationColor),void 0!==a.anisotropy&&(this.anisotropy=a.anisotropy),void 0!==a.anisotropyRotation&&(this.anisotropyRotation=a.anisotropyRotation),void 0!==a.fog&&(this.fog=a.fog),void 0!==a.flatShading&&(this.flatShading=a.flatShading),void 0!==a.blending&&(this.blending=a.blending),void 0!==a.combine&&(this.combine=a.combine),void 0!==a.side&&(this.side=a.side),void 0!==a.shadowSide&&(this.shadowSide=a.shadowSide),void 0!==a.opacity&&(this.opacity=a.opacity),void 0!==a.transparent&&(this.transparent=a.transparent),void 0!==a.alphaTest&&(this.alphaTest=a.alphaTest),void 0!==a.alphaHash&&(this.alphaHash=a.alphaHash),void 0!==a.depthFunc&&(this.depthFunc=a.depthFunc),void 0!==a.depthTest&&(this.depthTest=a.depthTest),void 0!==a.depthWrite&&(this.depthWrite=a.depthWrite),void 0!==a.colorWrite&&(this.colorWrite=a.colorWrite),void 0!==a.clippingPlanes&&(this.clippingPlanes=a.clippingPlanes.map(a=>new bB().fromJSON(a))),void 0!==a.clipIntersection&&(this.clipIntersection=a.clipIntersection),void 0!==a.clipShadows&&(this.clipShadows=a.clipShadows),void 0!==a.depthPacking&&(this.depthPacking=a.depthPacking),void 0!==a.blendSrc&&(this.blendSrc=a.blendSrc),void 0!==a.blendDst&&(this.blendDst=a.blendDst),void 0!==a.blendEquation&&(this.blendEquation=a.blendEquation),void 0!==a.blendSrcAlpha&&(this.blendSrcAlpha=a.blendSrcAlpha),void 0!==a.blendDstAlpha&&(this.blendDstAlpha=a.blendDstAlpha),void 0!==a.blendEquationAlpha&&(this.blendEquationAlpha=a.blendEquationAlpha),void 0!==a.blendColor&&void 0!==this.blendColor&&this.blendColor.setHex(a.blendColor),void 0!==a.blendAlpha&&(this.blendAlpha=a.blendAlpha),void 0!==a.stencilWriteMask&&(this.stencilWriteMask=a.stencilWriteMask),void 0!==a.stencilFunc&&(this.stencilFunc=a.stencilFunc),void 0!==a.stencilRef&&(this.stencilRef=a.stencilRef),void 0!==a.stencilFuncMask&&(this.stencilFuncMask=a.stencilFuncMask),void 0!==a.stencilFail&&(this.stencilFail=a.stencilFail),void 0!==a.stencilZFail&&(this.stencilZFail=a.stencilZFail),void 0!==a.stencilZPass&&(this.stencilZPass=a.stencilZPass),void 0!==a.stencilWrite&&(this.stencilWrite=a.stencilWrite),void 0!==a.wireframe&&(this.wireframe=a.wireframe),void 0!==a.wireframeLinewidth&&(this.wireframeLinewidth=a.wireframeLinewidth),void 0!==a.wireframeLinecap&&(this.wireframeLinecap=a.wireframeLinecap),void 0!==a.wireframeLinejoin&&(this.wireframeLinejoin=a.wireframeLinejoin),void 0!==a.rotation&&(this.rotation=a.rotation),void 0!==a.linewidth&&(this.linewidth=a.linewidth),void 0!==a.linecap&&(this.linecap=a.linecap),void 0!==a.linejoin&&(this.linejoin=a.linejoin),void 0!==a.dashSize&&(this.dashSize=a.dashSize),void 0!==a.gapSize&&(this.gapSize=a.gapSize),void 0!==a.scale&&(this.scale=a.scale),void 0!==a.polygonOffset&&(this.polygonOffset=a.polygonOffset),void 0!==a.polygonOffsetFactor&&(this.polygonOffsetFactor=a.polygonOffsetFactor),void 0!==a.polygonOffsetUnits&&(this.polygonOffsetUnits=a.polygonOffsetUnits),void 0!==a.dithering&&(this.dithering=a.dithering),void 0!==a.alphaToCoverage&&(this.alphaToCoverage=a.alphaToCoverage),void 0!==a.premultipliedAlpha&&(this.premultipliedAlpha=a.premultipliedAlpha),void 0!==a.forceSinglePass&&(this.forceSinglePass=a.forceSinglePass),void 0!==a.allowOverride&&(this.allowOverride=a.allowOverride),void 0!==a.visible&&(this.visible=a.visible),void 0!==a.toneMapped&&(this.toneMapped=a.toneMapped),void 0!==a.userData&&(this.userData=a.userData),void 0!==a.vertexColors&&("number"==typeof a.vertexColors?this.vertexColors=a.vertexColors>0:this.vertexColors=a.vertexColors),void 0!==a.size&&(this.size=a.size),void 0!==a.sizeAttenuation&&(this.sizeAttenuation=a.sizeAttenuation),void 0!==a.map&&(this.map=b[a.map]||null),void 0!==a.matcap&&(this.matcap=b[a.matcap]||null),void 0!==a.alphaMap&&(this.alphaMap=b[a.alphaMap]||null),void 0!==a.bumpMap&&(this.bumpMap=b[a.bumpMap]||null),void 0!==a.bumpScale&&(this.bumpScale=a.bumpScale),void 0!==a.normalMap&&(this.normalMap=b[a.normalMap]||null),void 0!==a.normalMapType&&(this.normalMapType=a.normalMapType),void 0!==a.normalScale){let b=a.normalScale;!1===Array.isArray(b)&&(b=[b,b]),this.normalScale=new F().fromArray(b)}return void 0!==a.displacementMap&&(this.displacementMap=b[a.displacementMap]||null),void 0!==a.displacementScale&&(this.displacementScale=a.displacementScale),void 0!==a.displacementBias&&(this.displacementBias=a.displacementBias),void 0!==a.roughnessMap&&(this.roughnessMap=b[a.roughnessMap]||null),void 0!==a.metalnessMap&&(this.metalnessMap=b[a.metalnessMap]||null),void 0!==a.emissiveMap&&(this.emissiveMap=b[a.emissiveMap]||null),void 0!==a.emissiveIntensity&&(this.emissiveIntensity=a.emissiveIntensity),void 0!==a.specularMap&&(this.specularMap=b[a.specularMap]||null),void 0!==a.specularIntensityMap&&(this.specularIntensityMap=b[a.specularIntensityMap]||null),void 0!==a.specularColorMap&&(this.specularColorMap=b[a.specularColorMap]||null),void 0!==a.envMap&&(this.envMap=b[a.envMap]||null),void 0!==a.envMapRotation&&this.envMapRotation.fromArray(a.envMapRotation),void 0!==a.envMapIntensity&&(this.envMapIntensity=a.envMapIntensity),void 0!==a.reflectivity&&(this.reflectivity=a.reflectivity),void 0!==a.refractionRatio&&(this.refractionRatio=a.refractionRatio),void 0!==a.lightMap&&(this.lightMap=b[a.lightMap]||null),void 0!==a.lightMapIntensity&&(this.lightMapIntensity=a.lightMapIntensity),void 0!==a.aoMap&&(this.aoMap=b[a.aoMap]||null),void 0!==a.aoMapIntensity&&(this.aoMapIntensity=a.aoMapIntensity),void 0!==a.gradientMap&&(this.gradientMap=b[a.gradientMap]||null),void 0!==a.clearcoatMap&&(this.clearcoatMap=b[a.clearcoatMap]||null),void 0!==a.clearcoatRoughnessMap&&(this.clearcoatRoughnessMap=b[a.clearcoatRoughnessMap]||null),void 0!==a.clearcoatNormalMap&&(this.clearcoatNormalMap=b[a.clearcoatNormalMap]||null),void 0!==a.clearcoatNormalScale&&(this.clearcoatNormalScale=new F().fromArray(a.clearcoatNormalScale)),void 0!==a.diffuseRoughnessMap&&(this.diffuseRoughnessMap=b[a.diffuseRoughnessMap]||null),void 0!==a.iridescenceMap&&(this.iridescenceMap=b[a.iridescenceMap]||null),void 0!==a.iridescenceThicknessMap&&(this.iridescenceThicknessMap=b[a.iridescenceThicknessMap]||null),void 0!==a.transmissionMap&&(this.transmissionMap=b[a.transmissionMap]||null),void 0!==a.thicknessMap&&(this.thicknessMap=b[a.thicknessMap]||null),void 0!==a.anisotropyMap&&(this.anisotropyMap=b[a.anisotropyMap]||null),void 0!==a.sheenColorMap&&(this.sheenColorMap=b[a.sheenColorMap]||null),void 0!==a.sheenRoughnessMap&&(this.sheenRoughnessMap=b[a.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(a){this.name=a.name,this.blending=a.blending,this.side=a.side,this.vertexColors=a.vertexColors,this.opacity=a.opacity,this.transparent=a.transparent,this.blendSrc=a.blendSrc,this.blendDst=a.blendDst,this.blendEquation=a.blendEquation,this.blendSrcAlpha=a.blendSrcAlpha,this.blendDstAlpha=a.blendDstAlpha,this.blendEquationAlpha=a.blendEquationAlpha,this.blendColor.copy(a.blendColor),this.blendAlpha=a.blendAlpha,this.depthFunc=a.depthFunc,this.depthTest=a.depthTest,this.depthWrite=a.depthWrite,this.stencilWriteMask=a.stencilWriteMask,this.stencilFunc=a.stencilFunc,this.stencilRef=a.stencilRef,this.stencilFuncMask=a.stencilFuncMask,this.stencilFail=a.stencilFail,this.stencilZFail=a.stencilZFail,this.stencilZPass=a.stencilZPass,this.stencilWrite=a.stencilWrite;let b=a.clippingPlanes,c=null;if(null!==b){let a=b.length;c=Array(a);for(let d=0;d!==a;++d)c[d]=b[d].clone()}return this.clippingPlanes=c,this.clipIntersection=a.clipIntersection,this.clipShadows=a.clipShadows,this.shadowSide=a.shadowSide,this.colorWrite=a.colorWrite,this.precision=a.precision,this.polygonOffset=a.polygonOffset,this.polygonOffsetFactor=a.polygonOffsetFactor,this.polygonOffsetUnits=a.polygonOffsetUnits,this.dithering=a.dithering,this.alphaTest=a.alphaTest,this.alphaHash=a.alphaHash,this.alphaToCoverage=a.alphaToCoverage,this.premultipliedAlpha=a.premultipliedAlpha,this.forceSinglePass=a.forceSinglePass,this.allowOverride=a.allowOverride,this.visible=a.visible,this.toneMapped=a.toneMapped,this.userData=JSON.parse(JSON.stringify(a.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(a){!0===a&&this.version++}},bE=new H,bF=new H,bG=new H,bH=new H,bI=class{constructor(a=new H,b=new H(0,0,-1)){this.origin=a,this.direction=b}set(a,b){return this.origin.copy(a),this.direction.copy(b),this}copy(a){return this.origin.copy(a.origin),this.direction.copy(a.direction),this}at(a,b){return b.copy(this.origin).addScaledVector(this.direction,a)}lookAt(a){return this.direction.copy(a).sub(this.origin).normalize(),this}recast(a){return this.origin.copy(this.at(a,bE)),this}closestPointToPoint(a,b){b.subVectors(a,this.origin);let c=b.dot(this.direction);return c<0?b.copy(this.origin):b.copy(this.origin).addScaledVector(this.direction,c)}distanceToPoint(a){return Math.sqrt(this.distanceSqToPoint(a))}distanceSqToPoint(a){let b=bE.subVectors(a,this.origin).dot(this.direction);return b<0?this.origin.distanceToSquared(a):(bE.copy(this.origin).addScaledVector(this.direction,b),bE.distanceToSquared(a))}distanceSqToSegment(a,b,c,d){bF.copy(a).add(b).multiplyScalar(.5),bG.copy(b).sub(a).normalize(),bH.copy(this.origin).sub(bF);let e=.5*a.distanceTo(b),f=-this.direction.dot(bG),g=bH.dot(this.direction),h=-bH.dot(bG),i=bH.lengthSq(),j=Math.abs(1-f*f),k,l,m,n;if(j>0)if(k=f*h-g,l=f*g-h,n=e*j,k>=0)if(l>=-n)if(l<=n){let a=1/j;k*=a,l*=a,m=k*(k+f*l+2*g)+l*(f*k+l+2*h)+i}else m=-(k=Math.max(0,-(f*(l=e)+g)))*k+l*(l+2*h)+i;else m=-(k=Math.max(0,-(f*(l=-e)+g)))*k+l*(l+2*h)+i;else l<=-n?(l=(k=Math.max(0,-(-f*e+g)))>0?-e:Math.min(Math.max(-e,-h),e),m=-k*k+l*(l+2*h)+i):l<=n?(k=0,m=(l=Math.min(Math.max(-e,-h),e))*(l+2*h)+i):(l=(k=Math.max(0,-(f*e+g)))>0?e:Math.min(Math.max(-e,-h),e),m=-k*k+l*(l+2*h)+i);else l=f>0?-e:e,m=-(k=Math.max(0,-(f*l+g)))*k+l*(l+2*h)+i;return c&&c.copy(this.origin).addScaledVector(this.direction,k),d&&d.copy(bF).addScaledVector(bG,l),m}intersectSphere(a,b){if(a.radius<0)return null;bE.subVectors(a.center,this.origin);let c=bE.dot(this.direction),d=bE.dot(bE)-c*c,e=a.radius*a.radius;if(d>e)return null;let f=Math.sqrt(e-d),g=c-f,h=c+f;return h<0?null:g<0?this.at(h,b):this.at(g,b)}intersectsSphere(a){return!(a.radius<0)&&this.distanceSqToPoint(a.center)<=a.radius*a.radius}distanceToPlane(a){let b=a.normal.dot(this.direction);if(0===b)return 0===a.distanceToPoint(this.origin)?0:null;let c=-(this.origin.dot(a.normal)+a.constant)/b;return c>=0?c:null}intersectPlane(a,b){let c=this.distanceToPlane(a);return null===c?null:this.at(c,b)}intersectsPlane(a){let b=a.distanceToPoint(this.origin);return 0===b||a.normal.dot(this.direction)*b<0}intersectBox(a,b){let c,d,e,f,g,h,i=1/this.direction.x,j=1/this.direction.y,k=1/this.direction.z,l=this.origin;return i>=0?(c=(a.min.x-l.x)*i,d=(a.max.x-l.x)*i):(c=(a.max.x-l.x)*i,d=(a.min.x-l.x)*i),j>=0?(e=(a.min.y-l.y)*j,f=(a.max.y-l.y)*j):(e=(a.max.y-l.y)*j,f=(a.min.y-l.y)*j),c>f||e>d||((e>c||isNaN(c))&&(c=e),(f<d||isNaN(d))&&(d=f),k>=0?(g=(a.min.z-l.z)*k,h=(a.max.z-l.z)*k):(g=(a.max.z-l.z)*k,h=(a.min.z-l.z)*k),c>h||g>d)||((g>c||c!=c)&&(c=g),(h<d||d!=d)&&(d=h),d<0)?null:this.at(c>=0?c:d,b)}intersectsBox(a){return null!==this.intersectBox(a,bE)}intersectTriangle(a,b,c,d,e){let f=this.origin,g=this.direction,h=g.x,i=g.y,j=g.z,k=a.x-f.x,l=a.y-f.y,m=a.z-f.z,n=b.x-f.x,o=b.y-f.y,p=b.z-f.z,q=c.x-f.x,r=c.y-f.y,s=c.z-f.z,t=Math.abs(h),u=Math.abs(i),v=Math.abs(j),w,x,y,z,A,B,C,D,E,F,G,H;if(t>=u&&t>=v?(y=h,B=k,E=n,H=q,h>=0?(w=i,x=j,z=l,A=m,C=o,D=p,F=r,G=s):(w=j,x=i,z=m,A=l,C=p,D=o,F=s,G=r)):u>=v?(y=i,B=l,E=o,H=r,i>=0?(w=j,x=h,z=m,A=k,C=p,D=n,F=s,G=q):(w=h,x=j,z=k,A=m,C=n,D=p,F=q,G=s)):(y=j,B=m,E=p,H=s,j>=0?(w=h,x=i,z=k,A=l,C=n,D=o,F=q,G=r):(w=i,x=h,z=l,A=k,C=o,D=n,F=r,G=q)),0===y)return null;let I=w/y,J=x/y,K=1/y,L=z-I*B,M=A-J*B,N=C-I*E,O=D-J*E,P=F-I*H,Q=G-J*H,R=P*O-Q*N,S=L*Q-M*P,T=N*M-O*L;if(d){if(R<0||S<0||T<0)return null}else if((R<0||S<0||T<0)&&(R>0||S>0||T>0))return null;let U=R+S+T;if(0===U)return null;let V=K*(R*B+S*E+T*H);return(U>0?V<0:V>0)?null:this.at(V/U,e)}applyMatrix4(a){return this.origin.applyMatrix4(a),this.direction.transformDirection(a),this}equals(a){return a.origin.equals(this.origin)&&a.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bJ=class extends bD{constructor(a){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new aL(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new am,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.color.copy(a.color),this.map=a.map,this.lightMap=a.lightMap,this.lightMapIntensity=a.lightMapIntensity,this.aoMap=a.aoMap,this.aoMapIntensity=a.aoMapIntensity,this.specularMap=a.specularMap,this.alphaMap=a.alphaMap,this.envMap=a.envMap,this.envMapRotation.copy(a.envMapRotation),this.combine=a.combine,this.reflectivity=a.reflectivity,this.refractionRatio=a.refractionRatio,this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this.wireframeLinecap=a.wireframeLinecap,this.wireframeLinejoin=a.wireframeLinejoin,this.fog=a.fog,this}},bK=new ac,bL=new bI,bM=new bp,bN=new H,bO=new H,bP=new H,bQ=new H,bR=new H,bS=new H,bT=new H,bU=new H,bV=class extends aD{constructor(a=new bx,b=new bJ){super(),this.isMesh=!0,this.type="Mesh",this.geometry=a,this.material=b,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(a,b){return super.copy(a,b),void 0!==a.morphTargetInfluences?this.morphTargetInfluences=a.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,void 0!==a.morphTargetDictionary?this.morphTargetDictionary=Object.assign({},a.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(a.material)?a.material.slice():a.material,this.geometry=a.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,b=Object.keys(a);if(b.length>0){let c=a[b[0]];if(void 0!==c){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,b=c.length;a<b;a++){let b=c[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=a}}}}getVertexPosition(a,b){let c=this.geometry,d=c.attributes.position,e=c.morphAttributes.position,f=c.morphTargetsRelative;b.fromBufferAttribute(d,a);let g=this.morphTargetInfluences;if(e&&g){bS.set(0,0,0);for(let c=0,d=e.length;c<d;c++){let d=g[c],h=e[c];0!==d&&(bR.fromBufferAttribute(h,a),f?bS.addScaledVector(bR,d):bS.addScaledVector(bR.sub(b),d))}b.add(bS)}return b}intersectsFrustum(a){return a.intersectsObject(this)}raycast(a,b){let c=this.geometry,d=this.material,e=this.matrixWorld;void 0!==d&&(null===c.boundingSphere&&c.computeBoundingSphere(),bM.copy(c.boundingSphere),bM.applyMatrix4(e),bL.copy(a.ray).recast(a.near),!1===bM.containsPoint(bL.origin)&&(null===bL.intersectSphere(bM,bN)||bL.origin.distanceToSquared(bN)>(a.far-a.near)**2)||(bK.copy(e).invert(),bL.copy(a.ray).applyMatrix4(bK),(null===c.boundingBox||!1!==bL.intersectsBox(c.boundingBox))&&this._computeIntersections(a,b,bL)))}_computeIntersections(a,b,c){let d,e=this.geometry,f=this.material,g=e.index,h=e.attributes.position,i=e.attributes.uv,j=e.attributes.uv1,k=e.attributes.normal,l=e.groups,m=e.drawRange;if(null!==g)if(Array.isArray(f))for(let e=0,h=l.length;e<h;e++){let h=l[e],n=f[h.materialIndex],o=Math.max(h.start,m.start),p=Math.min(g.count,Math.min(h.start+h.count,m.start+m.count));for(let e=o;e<p;e+=3)(d=bW(this,n,a,c,i,j,k,g.getX(e),g.getX(e+1),g.getX(e+2)))&&(d.faceIndex=Math.floor(e/3),d.face.materialIndex=h.materialIndex,b.push(d))}else{let e=Math.max(0,m.start),h=Math.min(g.count,m.start+m.count);for(let l=e;l<h;l+=3)(d=bW(this,f,a,c,i,j,k,g.getX(l),g.getX(l+1),g.getX(l+2)))&&(d.faceIndex=Math.floor(l/3),b.push(d))}else if(void 0!==h)if(Array.isArray(f))for(let e=0,g=l.length;e<g;e++){let g=l[e],n=f[g.materialIndex],o=Math.max(g.start,m.start),p=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let e=o;e<p;e+=3)(d=bW(this,n,a,c,i,j,k,e,e+1,e+2))&&(d.faceIndex=Math.floor(e/3),d.face.materialIndex=g.materialIndex,b.push(d))}else{let e=Math.max(0,m.start),g=Math.min(h.count,m.start+m.count);for(let h=e;h<g;h+=3)(d=bW(this,f,a,c,i,j,k,h,h+1,h+2))&&(d.faceIndex=Math.floor(h/3),b.push(d))}}};function bW(a,b,c,d,e,f,g,h,i,j){a.getVertexPosition(h,bO),a.getVertexPosition(i,bP),a.getVertexPosition(j,bQ);let k=function(a,b,c,d,e,f,g,h){if(null===(1===b.side?d.intersectTriangle(g,f,e,!0,h):d.intersectTriangle(e,f,g,0===b.side,h)))return null;bU.copy(h),bU.applyMatrix4(a.matrixWorld);let i=c.ray.origin.distanceTo(bU);return i<c.near||i>c.far?null:{distance:i,point:bU.clone(),object:a}}(a,b,c,d,bO,bP,bQ,bT);if(k){let a=new H;a_.getBarycoord(bT,bO,bP,bQ,a),e&&(k.uv=a_.getInterpolatedAttribute(e,h,i,j,a,new F)),f&&(k.uv1=a_.getInterpolatedAttribute(f,h,i,j,a,new F)),g&&(k.normal=a_.getInterpolatedAttribute(g,h,i,j,a,new H),k.normal.dot(d.direction)>0&&k.normal.multiplyScalar(-1));let b={a:h,b:i,c:j,normal:new H,materialIndex:0};a_.getNormal(bO,bP,bQ,b.normal),k.face=b,k.barycoord=a}return k}var bX=class extends Y{constructor(a=null,b=1,c=1,d,e,f,g,h,i=1003,j=1003,k,l){super(null,f,g,h,i,j,d,e,k,l),this.isDataTexture=!0,this.image={data:a,width:b,height:c},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bY=class extends bi{constructor(a,b,c,d=1){super(a,b,c),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=d}copy(a){return super.copy(a),this.meshPerAttribute=a.meshPerAttribute,this}toJSON(){let a=super.toJSON();return a.meshPerAttribute=this.meshPerAttribute,a.isInstancedBufferAttribute=!0,a}},bZ=new ac,b$=new ac,b_=[],b0=new a0,b1=new ac,b2=new bV,b3=new bp,b4=class extends bV{constructor(a,b,c){super(a,b),this.isInstancedMesh=!0,this.instanceMatrix=new bY(new Float32Array(16*c),16),this.instanceColor=null,this.morphTexture=null,this.count=c,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<c;a++)this.setMatrixAt(a,b1)}computeBoundingBox(){let a=this.geometry,b=this.count;null===this.boundingBox&&(this.boundingBox=new a0),null===a.boundingBox&&a.computeBoundingBox(),this.boundingBox.makeEmpty();for(let c=0;c<b;c++)this.getMatrixAt(c,bZ),b0.copy(a.boundingBox).applyMatrix4(bZ),this.boundingBox.union(b0)}computeBoundingSphere(){let a=this.geometry,b=this.count;null===this.boundingSphere&&(this.boundingSphere=new bp),null===a.boundingSphere&&a.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let c=0;c<b;c++)this.getMatrixAt(c,bZ),b3.copy(a.boundingSphere).applyMatrix4(bZ),this.boundingSphere.union(b3)}copy(a,b){return super.copy(a,b),this.instanceMatrix.copy(a.instanceMatrix),this.morphTexture=null!==a.morphTexture?a.morphTexture.clone():null,this.instanceColor=null!==a.instanceColor?a.instanceColor.clone():null,this.count=a.count,this.boundingBox=null!==a.boundingBox?a.boundingBox.clone():null,this.boundingSphere=null!==a.boundingSphere?a.boundingSphere.clone():null,this}getColorAt(a,b){return null===this.instanceColor?b.setRGB(1,1,1):b.fromArray(this.instanceColor.array,3*a)}getMatrixAt(a,b){return b.fromArray(this.instanceMatrix.array,16*a)}getMorphAt(a,b){let c=b.morphTargetInfluences,d=this.morphTexture.source.data.data,e=a*(c.length+1)+1;for(let a=0;a<c.length;a++)c[a]=d[e+a]}raycast(a,b){let c=this.matrixWorld,d=this.count;if(b2.geometry=this.geometry,b2.material=this.material,void 0!==b2.material&&(null===this.boundingSphere&&this.computeBoundingSphere(),b3.copy(this.boundingSphere),b3.applyMatrix4(c),!1!==a.ray.intersectsSphere(b3)))for(let e=0;e<d;e++){this.getMatrixAt(e,bZ),b$.multiplyMatrices(c,bZ),b2.matrixWorld=b$,b2.raycast(a,b_);for(let a=0,c=b_.length;a<c;a++){let c=b_[a];c.instanceId=e,c.object=this,b.push(c)}b_.length=0}}setColorAt(a,b){return null===this.instanceColor&&(this.instanceColor=new bY(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),b.toArray(this.instanceColor.array,3*a),this}setMatrixAt(a,b){return b.toArray(this.instanceMatrix.array,16*a),this}setMorphAt(a,b){let c=b.morphTargetInfluences,d=c.length+1;null===this.morphTexture&&(this.morphTexture=new bX(new Float32Array(d*this.count),d,this.count,1028,1015));let e=this.morphTexture.source.data.data,f=0;for(let a=0;a<c.length;a++)f+=c[a];let g=this.geometry.morphTargetsRelative?1:1-f,h=d*a;return e[h]=g,e.set(c,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),null!==this.instanceColor&&this.instanceColor.dispose(),null!==this.morphTexture&&(this.morphTexture.dispose(),this.morphTexture=null)}},b5=new bp,b6=new F(.5,.5),b7=new H,b8=class{constructor(a=new bB,b=new bB,c=new bB,d=new bB,e=new bB,f=new bB){this.planes=[a,b,c,d,e,f]}set(a,b,c,d,e,f){let g=this.planes;return g[0].copy(a),g[1].copy(b),g[2].copy(c),g[3].copy(d),g[4].copy(e),g[5].copy(f),this}copy(a){let b=this.planes;for(let c=0;c<6;c++)b[c].copy(a.planes[c]);return this}setFromProjectionMatrix(a,b=2e3,c=!1){let d=this.planes,e=a.elements,f=e[0],g=e[1],h=e[2],i=e[3],j=e[4],k=e[5],l=e[6],m=e[7],n=e[8],o=e[9],p=e[10],q=e[11],r=e[12],s=e[13],t=e[14],u=e[15];if(d[0].setComponents(i-f,m-j,q-n,u-r).normalize(),d[1].setComponents(i+f,m+j,q+n,u+r).normalize(),d[2].setComponents(i+g,m+k,q+o,u+s).normalize(),d[3].setComponents(i-g,m-k,q-o,u-s).normalize(),c)d[4].setComponents(h,l,p,t).normalize(),d[5].setComponents(i-h,m-l,q-p,u-t).normalize();else if(d[4].setComponents(i-h,m-l,q-p,u-t).normalize(),2e3===b)d[5].setComponents(i+h,m+l,q+p,u+t).normalize();else if(2001===b)d[5].setComponents(h,l,p,t).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+b);return this}intersectsObject(a){if(void 0!==a.boundingSphere)null===a.boundingSphere&&a.computeBoundingSphere(),b5.copy(a.boundingSphere).applyMatrix4(a.matrixWorld);else{let b=a.geometry;null===b.boundingSphere&&b.computeBoundingSphere(),b5.copy(b.boundingSphere).applyMatrix4(a.matrixWorld)}return this.intersectsSphere(b5)}intersectsSprite(a){return b5.center.set(0,0,0),b5.radius=.7071067811865476+b6.distanceTo(a.center),b5.applyMatrix4(a.matrixWorld),this.intersectsSphere(b5)}intersectsSphere(a){let b=this.planes,c=a.center,d=-a.radius;for(let a=0;a<6;a++)if(b[a].distanceToPoint(c)<d)return!1;return!0}intersectsBox(a){let b=this.planes;for(let c=0;c<6;c++){let d=b[c];if(b7.x=d.normal.x>0?a.max.x:a.min.x,b7.y=d.normal.y>0?a.max.y:a.min.y,b7.z=d.normal.z>0?a.max.z:a.min.z,0>d.distanceToPoint(b7))return!1}return!0}containsPoint(a){let b=this.planes;for(let c=0;c<6;c++)if(0>b[c].distanceToPoint(a))return!1;return!0}clone(){return new this.constructor().copy(this)}},b9=new ac,ca=class a{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(a){let b=a.cameras,c=this._frustums;for(let a=0;a<b.length;a++){let d=b[a];b9.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),void 0===c[a]&&(c[a]=new b8),c[a].setFromProjectionMatrix(b9,d.coordinateSystem,d.reversedDepth)}return this._count=b.length,this}getFrustum(a){return this._frustums[a]}intersectsObject(a){let b=this._frustums;for(let c=0;c<this._count;c++)if(b[c].intersectsObject(a))return!0;return!1}intersectsSprite(a){let b=this._frustums;for(let c=0;c<this._count;c++)if(b[c].intersectsSprite(a))return!0;return!1}intersectsSphere(a){let b=this._frustums;for(let c=0;c<this._count;c++)if(b[c].intersectsSphere(a))return!0;return!1}intersectsBox(a){let b=this._frustums;for(let c=0;c<this._count;c++)if(b[c].intersectsBox(a))return!0;return!1}containsPoint(a){let b=this._frustums;for(let c=0;c<this._count;c++)if(b[c].containsPoint(a))return!0;return!1}copy(a){this.coordinateSystem=a.coordinateSystem;let b=this._frustums,c=a._frustums;for(let d=0;d<a._count;d++)void 0===b[d]&&(b[d]=new b8),b[d].copy(c[d]);return this._count=a._count,this}clone(){return new a().copy(this)}},cb=class extends Y{constructor(a=[],b=301,c,d,e,f,g,h,i,j){super(a,b,c,d,e,f,g,h,i,j),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(a){this.image=a}},cc=class extends Y{constructor(a,b,c,d,e,f,g,h,i){super(a,b,c,d,e,f,g,h,i),this.isCanvasTexture=!0,this.needsUpdate=!0}},cd=class extends Y{constructor(a,b,c=1014,d,e,f,g=1003,h=1003,i,j=1026,k=1){if(1026!==j&&1027!==j)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:a,height:b,depth:k},d,e,f,g,h,j,c,i),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(a){return super.copy(a),this.source=new U(Object.assign({},a.image)),this.compareFunction=a.compareFunction,this}toJSON(a){let b=super.toJSON(a);return b.compareFunction=this.compareFunction,b}},ce=class extends cd{constructor(a,b=1014,c=301,d,e,f=1003,g=1003,h,i=1026){let j={width:a,height:a,depth:1};super(a,a,b,c,d,e,f,g,h,i),this.image=[j,j,j,j,j,j],this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(a){this.image=a}},cf=class extends Y{constructor(a=null){super(),this.sourceTexture=a,this.isExternalTexture=!0}copy(a){return super.copy(a),this.sourceTexture=a.sourceTexture,this}},cg=class a extends bx{constructor(a=1,b=1,c=1,d=1,e=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:a,height:b,depth:c,widthSegments:d,heightSegments:e,depthSegments:f};let g=this;d=Math.floor(d),e=Math.floor(e);let h=[],i=[],j=[],k=[],l=0,m=0;function n(a,b,c,d,e,f,n,o,p,q,r){let s=f/p,t=n/q,u=f/2,v=n/2,w=o/2,x=p+1,y=q+1,z=0,A=0,B=new H;for(let f=0;f<y;f++){let g=f*t-v;for(let h=0;h<x;h++){let l=h*s-u;B[a]=l*d,B[b]=g*e,B[c]=w,i.push(B.x,B.y,B.z),B[a]=0,B[b]=0,B[c]=o>0?1:-1,j.push(B.x,B.y,B.z),k.push(h/p),k.push(1-f/q),z+=1}}for(let a=0;a<q;a++)for(let b=0;b<p;b++){let c=l+b+x*a,d=l+b+x*(a+1),e=l+(b+1)+x*(a+1),f=l+(b+1)+x*a;h.push(c,d,f),h.push(d,e,f),A+=6}g.addGroup(m,A,r),m+=A,l+=z}n("z","y","x",-1,-1,c,b,a,f=Math.floor(f),e,0),n("z","y","x",1,-1,c,b,-a,f,e,1),n("x","z","y",1,1,a,c,b,d,f,2),n("x","z","y",1,-1,a,c,-b,d,f,3),n("x","y","z",1,-1,a,b,c,d,e,4),n("x","y","z",-1,-1,a,b,-c,d,e,5),this.setIndex(h),this.setAttribute("position",new bl(i,3)),this.setAttribute("normal",new bl(j,3)),this.setAttribute("uv",new bl(k,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(b){return new a(b.width,b.height,b.depth,b.widthSegments,b.heightSegments,b.depthSegments)}},ch=class a extends bx{constructor(a=1,b=1,c=1,d=32,e=1,f=!1,g=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:a,radiusBottom:b,height:c,radialSegments:d,heightSegments:e,openEnded:f,thetaStart:g,thetaLength:h};let i=this;d=Math.floor(d),e=Math.floor(e);let j=[],k=[],l=[],m=[],n=0,o=[],p=c/2,q=0;function r(c){let e=n,f=new F,o=new H,r=0,s=!0===c?a:b,t=!0===c?1:-1;for(let a=1;a<=d;a++)k.push(0,p*t,0),l.push(0,t,0),m.push(.5,.5),n++;let u=n;for(let a=0;a<=d;a++){let b=a/d*h+g,c=Math.cos(b),e=Math.sin(b);o.x=s*e,o.y=p*t,o.z=s*c,k.push(o.x,o.y,o.z),l.push(0,t,0),f.x=.5*c+.5,f.y=.5*e*t+.5,m.push(f.x,f.y),n++}for(let a=0;a<d;a++){let b=e+a,d=u+a;!0===c?j.push(d,d+1,b):j.push(d+1,d,b),r+=3}i.addGroup(q,r,!0===c?1:2),q+=r}(function(){let f=new H,r=new H,s=0,t=(b-a)/c;for(let i=0;i<=e;i++){let j=[],q=i/e,s=q*(b-a)+a;for(let a=0;a<=d;a++){let b=a/d,e=b*h+g,i=Math.sin(e),o=Math.cos(e);r.x=s*i,r.y=-q*c+p,r.z=s*o,k.push(r.x,r.y,r.z),f.set(i,t,o).normalize(),l.push(f.x,f.y,f.z),m.push(b,1-q),j.push(n++)}o.push(j)}for(let c=0;c<d;c++)for(let d=0;d<e;d++){let f=o[d][c],g=o[d+1][c],h=o[d+1][c+1],i=o[d][c+1];(a>0||0!==d)&&(j.push(f,g,i),s+=3),(b>0||d!==e-1)&&(j.push(g,h,i),s+=3)}i.addGroup(q,s,0),q+=s})(),!1===f&&(a>0&&r(!0),b>0&&r(!1)),this.setIndex(j),this.setAttribute("position",new bl(k,3)),this.setAttribute("normal",new bl(l,3)),this.setAttribute("uv",new bl(m,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(b){return new a(b.radiusTop,b.radiusBottom,b.height,b.radialSegments,b.heightSegments,b.openEnded,b.thetaStart,b.thetaLength)}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){o("Curve: .getPoint() not implemented.")}getPointAt(a,b){let c=this.getUtoTmapping(a);return this.getPoint(c,b)}getPoints(a=5){let b=[];for(let c=0;c<=a;c++)b.push(this.getPoint(c/a));return b}getSpacedPoints(a=5){let b=[];for(let c=0;c<=a;c++)b.push(this.getPointAt(c/a));return b}getLength(){let a=this.getLengths();return a[a.length-1]}getLengths(a=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===a+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let b=[],c,d=this.getPoint(0),e=0;b.push(0);for(let f=1;f<=a;f++)b.push(e+=(c=this.getPoint(f/a)).distanceTo(d)),d=c;return this.cacheArcLengths=b,b}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(a,b=null){let c=this.getLengths(),d=0,e=c.length,f;f=b||a*c[e-1];let g=0,h=e-1,i;for(;g<=h;)if((i=c[d=Math.floor(g+(h-g)/2)]-f)<0)g=d+1;else if(i>0)h=d-1;else{h=d;break}if(c[d=h]===f)return d/(e-1);let j=c[d],k=c[d+1]-j;return(d+(f-j)/k)/(e-1)}getTangent(a,b){let c=a-1e-4,d=a+1e-4;c<0&&(c=0),d>1&&(d=1);let e=this.getPoint(c),f=this.getPoint(d),g=b||(e.isVector2?new F:new H);return g.copy(f).sub(e).normalize(),g}getTangentAt(a,b){let c=this.getUtoTmapping(a);return this.getTangent(c,b)}computeFrenetFrames(a,b=!1){let c=new H,d=[],e=[],f=[],g=new H,h=new ac;for(let b=0;b<=a;b++){let c=b/a;d[b]=this.getTangentAt(c,new H)}e[0]=new H,f[0]=new H;let i=Number.MAX_VALUE,j=Math.abs(d[0].x),k=Math.abs(d[0].y),l=Math.abs(d[0].z);j<=i&&(i=j,c.set(1,0,0)),k<=i&&(i=k,c.set(0,1,0)),l<=i&&c.set(0,0,1),g.crossVectors(d[0],c).normalize(),e[0].crossVectors(d[0],g),f[0].crossVectors(d[0],e[0]);for(let b=1;b<=a;b++){if(e[b]=e[b-1].clone(),f[b]=f[b-1].clone(),g.crossVectors(d[b-1],d[b]),g.length()>Number.EPSILON){g.normalize();let a=Math.acos(y(d[b-1].dot(d[b]),-1,1));e[b].applyMatrix4(h.makeRotationAxis(g,a))}f[b].crossVectors(d[b],e[b])}if(!0===b){let b=Math.acos(y(e[0].dot(e[a]),-1,1));b/=a,d[0].dot(g.crossVectors(e[0],e[a]))>0&&(b=-b);for(let c=1;c<=a;c++)e[c].applyMatrix4(h.makeRotationAxis(d[c],b*c)),f[c].crossVectors(d[c],e[c])}return{tangents:d,normals:e,binormals:f}}clone(){return new this.constructor().copy(this)}copy(a){return this.arcLengthDivisions=a.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let a={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return a.arcLengthDivisions=this.arcLengthDivisions,a.type=this.type,a}fromJSON(a){return this.arcLengthDivisions=a.arcLengthDivisions,this.cacheArcLengths=null,this}},cj=class extends ci{constructor(a=0,b=0,c=1,d=1,e=0,f=2*Math.PI,g=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=a,this.aY=b,this.xRadius=c,this.yRadius=d,this.aStartAngle=e,this.aEndAngle=f,this.aClockwise=g,this.aRotation=h}getPoint(a,b=new F){let c=2*Math.PI,d=this.aEndAngle-this.aStartAngle,e=Math.abs(d)<Number.EPSILON;for(;d<0;)d+=c;for(;d>c;)d-=c;d<Number.EPSILON&&(d=e?0:c),!0!==this.aClockwise||e||(d===c?d=-c:d-=c);let f=this.aStartAngle+a*d,g=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(0!==this.aRotation){let a=Math.cos(this.aRotation),b=Math.sin(this.aRotation),c=g-this.aX,d=h-this.aY;g=c*a-d*b+this.aX,h=c*b+d*a+this.aY}return b.set(g,h)}copy(a){return super.copy(a),this.aX=a.aX,this.aY=a.aY,this.xRadius=a.xRadius,this.yRadius=a.yRadius,this.aStartAngle=a.aStartAngle,this.aEndAngle=a.aEndAngle,this.aClockwise=a.aClockwise,this.aRotation=a.aRotation,this}toJSON(){let a=super.toJSON();return a.aX=this.aX,a.aY=this.aY,a.xRadius=this.xRadius,a.yRadius=this.yRadius,a.aStartAngle=this.aStartAngle,a.aEndAngle=this.aEndAngle,a.aClockwise=this.aClockwise,a.aRotation=this.aRotation,a}fromJSON(a){return super.fromJSON(a),this.aX=a.aX,this.aY=a.aY,this.xRadius=a.xRadius,this.yRadius=a.yRadius,this.aStartAngle=a.aStartAngle,this.aEndAngle=a.aEndAngle,this.aClockwise=a.aClockwise,this.aRotation=a.aRotation,this}},ck=class extends cj{constructor(a,b,c,d,e,f){super(a,b,c,c,d,e,f),this.isArcCurve=!0,this.type="ArcCurve"}};function cl(){let a=0,b=0,c=0,d=0;function e(e,f,g,h){a=e,b=g,c=-3*e+3*f-2*g-h,d=2*e-2*f+g+h}return{initCatmullRom:function(a,b,c,d,f){e(b,c,f*(c-a),f*(d-b))},initNonuniformCatmullRom:function(a,b,c,d,f,g,h){let i=(b-a)/f-(c-a)/(f+g)+(c-b)/g,j=(c-b)/g-(d-b)/(g+h)+(d-c)/h;e(b,c,i*=g,j*=g)},calc:function(e){let f=e*e;return a+b*e+c*f+f*e*d}}}var cm=new H,cn=new H,co=new cl,cp=new cl,cq=new cl,cr=class extends ci{constructor(a=[],b=!1,c="centripetal",d=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=a,this.closed=b,this.curveType=c,this.tension=d}getPoint(a,b=new H){let c,d,e=this.points,f=e.length,g=(f-!this.closed)*a,h=Math.floor(g),i=g-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/f)+1)*f:0===i&&h===f-1&&(h=f-2,i=1),this.closed||h>0?c=e[(h-1)%f]:(cn.subVectors(e[0],e[1]).add(e[0]),c=cn);let j=e[h%f],k=e[(h+1)%f];if(this.closed||h+2<f?d=e[(h+2)%f]:(cm.subVectors(e[f-1],e[f-2]).add(e[f-1]),d=cm),"centripetal"===this.curveType||"chordal"===this.curveType){let a="chordal"===this.curveType?.5:.25,b=Math.pow(c.distanceToSquared(j),a),e=Math.pow(j.distanceToSquared(k),a),f=Math.pow(k.distanceToSquared(d),a);e<1e-4&&(e=1),b<1e-4&&(b=e),f<1e-4&&(f=e),co.initNonuniformCatmullRom(c.x,j.x,k.x,d.x,b,e,f),cp.initNonuniformCatmullRom(c.y,j.y,k.y,d.y,b,e,f),cq.initNonuniformCatmullRom(c.z,j.z,k.z,d.z,b,e,f)}else"catmullrom"===this.curveType&&(co.initCatmullRom(c.x,j.x,k.x,d.x,this.tension),cp.initCatmullRom(c.y,j.y,k.y,d.y,this.tension),cq.initCatmullRom(c.z,j.z,k.z,d.z,this.tension));return b.set(co.calc(i),cp.calc(i),cq.calc(i)),b}copy(a){super.copy(a),this.points=[];for(let b=0,c=a.points.length;b<c;b++){let c=a.points[b];this.points.push(c.clone())}return this.closed=a.closed,this.curveType=a.curveType,this.tension=a.tension,this}toJSON(){let a=super.toJSON();a.points=[];for(let b=0,c=this.points.length;b<c;b++){let c=this.points[b];a.points.push(c.toArray())}return a.closed=this.closed,a.curveType=this.curveType,a.tension=this.tension,a}fromJSON(a){super.fromJSON(a),this.points=[];for(let b=0,c=a.points.length;b<c;b++){let c=a.points[b];this.points.push(new H().fromArray(c))}return this.closed=a.closed,this.curveType=a.curveType,this.tension=a.tension,this}};function cs(a,b,c,d,e){let f=(d-b)*.5,g=(e-c)*.5,h=a*a;return a*h*(2*c-2*d+f+g)+(-3*c+3*d-2*f-g)*h+f*a+c}function ct(a,b,c,d){let e;return(e=1-a)*e*b+2*(1-a)*a*c+a*a*d}function cu(a,b,c,d,e){let f,g;return(f=1-a)*f*f*b+3*(g=1-a)*g*a*c+3*(1-a)*a*a*d+a*a*a*e}var cv=class extends ci{constructor(a=new F,b=new F,c=new F,d=new F){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=a,this.v1=b,this.v2=c,this.v3=d}getPoint(a,b=new F){let c=this.v0,d=this.v1,e=this.v2,f=this.v3;return b.set(cu(a,c.x,d.x,e.x,f.x),cu(a,c.y,d.y,e.y,f.y)),b}copy(a){return super.copy(a),this.v0.copy(a.v0),this.v1.copy(a.v1),this.v2.copy(a.v2),this.v3.copy(a.v3),this}toJSON(){let a=super.toJSON();return a.v0=this.v0.toArray(),a.v1=this.v1.toArray(),a.v2=this.v2.toArray(),a.v3=this.v3.toArray(),a}fromJSON(a){return super.fromJSON(a),this.v0.fromArray(a.v0),this.v1.fromArray(a.v1),this.v2.fromArray(a.v2),this.v3.fromArray(a.v3),this}},cw=class extends ci{constructor(a=new H,b=new H,c=new H,d=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=a,this.v1=b,this.v2=c,this.v3=d}getPoint(a,b=new H){let c=this.v0,d=this.v1,e=this.v2,f=this.v3;return b.set(cu(a,c.x,d.x,e.x,f.x),cu(a,c.y,d.y,e.y,f.y),cu(a,c.z,d.z,e.z,f.z)),b}copy(a){return super.copy(a),this.v0.copy(a.v0),this.v1.copy(a.v1),this.v2.copy(a.v2),this.v3.copy(a.v3),this}toJSON(){let a=super.toJSON();return a.v0=this.v0.toArray(),a.v1=this.v1.toArray(),a.v2=this.v2.toArray(),a.v3=this.v3.toArray(),a}fromJSON(a){return super.fromJSON(a),this.v0.fromArray(a.v0),this.v1.fromArray(a.v1),this.v2.fromArray(a.v2),this.v3.fromArray(a.v3),this}},cx=class extends ci{constructor(a=new F,b=new F){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=a,this.v2=b}getPoint(a,b=new F){return 1===a?b.copy(this.v2):(b.copy(this.v2).sub(this.v1),b.multiplyScalar(a).add(this.v1)),b}getPointAt(a,b){return this.getPoint(a,b)}getTangent(a,b=new F){return b.subVectors(this.v2,this.v1).normalize()}getTangentAt(a,b){return this.getTangent(a,b)}copy(a){return super.copy(a),this.v1.copy(a.v1),this.v2.copy(a.v2),this}toJSON(){let a=super.toJSON();return a.v1=this.v1.toArray(),a.v2=this.v2.toArray(),a}fromJSON(a){return super.fromJSON(a),this.v1.fromArray(a.v1),this.v2.fromArray(a.v2),this}},cy=class extends ci{constructor(a=new F,b=new F,c=new F){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=a,this.v1=b,this.v2=c}getPoint(a,b=new F){let c=this.v0,d=this.v1,e=this.v2;return b.set(ct(a,c.x,d.x,e.x),ct(a,c.y,d.y,e.y)),b}copy(a){return super.copy(a),this.v0.copy(a.v0),this.v1.copy(a.v1),this.v2.copy(a.v2),this}toJSON(){let a=super.toJSON();return a.v0=this.v0.toArray(),a.v1=this.v1.toArray(),a.v2=this.v2.toArray(),a}fromJSON(a){return super.fromJSON(a),this.v0.fromArray(a.v0),this.v1.fromArray(a.v1),this.v2.fromArray(a.v2),this}},cz=class extends ci{constructor(a=new H,b=new H,c=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=a,this.v1=b,this.v2=c}getPoint(a,b=new H){let c=this.v0,d=this.v1,e=this.v2;return b.set(ct(a,c.x,d.x,e.x),ct(a,c.y,d.y,e.y),ct(a,c.z,d.z,e.z)),b}copy(a){return super.copy(a),this.v0.copy(a.v0),this.v1.copy(a.v1),this.v2.copy(a.v2),this}toJSON(){let a=super.toJSON();return a.v0=this.v0.toArray(),a.v1=this.v1.toArray(),a.v2=this.v2.toArray(),a}fromJSON(a){return super.fromJSON(a),this.v0.fromArray(a.v0),this.v1.fromArray(a.v1),this.v2.fromArray(a.v2),this}},cA=class extends ci{constructor(a=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=a}getPoint(a,b=new F){let c=this.points,d=(c.length-1)*a,e=Math.floor(d),f=d-e,g=c[0===e?e:e-1],h=c[e],i=c[e>c.length-2?c.length-1:e+1],j=c[e>c.length-3?c.length-1:e+2];return b.set(cs(f,g.x,h.x,i.x,j.x),cs(f,g.y,h.y,i.y,j.y)),b}copy(a){super.copy(a),this.points=[];for(let b=0,c=a.points.length;b<c;b++){let c=a.points[b];this.points.push(c.clone())}return this}toJSON(){let a=super.toJSON();a.points=[];for(let b=0,c=this.points.length;b<c;b++){let c=this.points[b];a.points.push(c.toArray())}return a}fromJSON(a){super.fromJSON(a),this.points=[];for(let b=0,c=a.points.length;b<c;b++){let c=a.points[b];this.points.push(new F().fromArray(c))}return this}},cB=Object.freeze({__proto__:null,ArcCurve:ck,CatmullRomCurve3:cr,CubicBezierCurve:cv,CubicBezierCurve3:cw,EllipseCurve:cj,LineCurve:cx,LineCurve3:class extends ci{constructor(a=new H,b=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=a,this.v2=b}getPoint(a,b=new H){return 1===a?b.copy(this.v2):(b.copy(this.v2).sub(this.v1),b.multiplyScalar(a).add(this.v1)),b}getPointAt(a,b){return this.getPoint(a,b)}getTangent(a,b=new H){return b.subVectors(this.v2,this.v1).normalize()}getTangentAt(a,b){return this.getTangent(a,b)}copy(a){return super.copy(a),this.v1.copy(a.v1),this.v2.copy(a.v2),this}toJSON(){let a=super.toJSON();return a.v1=this.v1.toArray(),a.v2=this.v2.toArray(),a}fromJSON(a){return super.fromJSON(a),this.v1.fromArray(a.v1),this.v2.fromArray(a.v2),this}},QuadraticBezierCurve:cy,QuadraticBezierCurve3:cz,SplineCurve:cA}),cC=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(a){this.curves.push(a)}closePath(){let a=this.curves[0].getPoint(0),b=this.curves[this.curves.length-1].getPoint(1);if(!a.equals(b)){let c=!0===a.isVector2?"LineCurve":"LineCurve3";this.curves.push(new cB[c](b,a))}return this}getPoint(a,b){let c=a*this.getLength(),d=this.getCurveLengths(),e=0;for(;e<d.length;){if(d[e]>=c){let a=d[e]-c,f=this.curves[e],g=f.getLength(),h=0===g?0:1-a/g;return f.getPointAt(h,b)}e++}return null}getLength(){let a=this.getCurveLengths();return a[a.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let a=[],b=0;for(let c=0,d=this.curves.length;c<d;c++)a.push(b+=this.curves[c].getLength());return this.cacheLengths=a,a}getSpacedPoints(a=40){let b=[];for(let c=0;c<=a;c++)b.push(this.getPoint(c/a));return this.autoClose&&b.push(b[0]),b}getPoints(a=12){let b=[],c;for(let d=0,e=this.curves;d<e.length;d++){let f=e[d],g=f.isEllipseCurve?2*a:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?a*f.points.length:a,h=f.getPoints(g);for(let a=0;a<h.length;a++){let d=h[a];c&&c.equals(d)||(b.push(d),c=d)}}return this.autoClose&&b.length>1&&!b[b.length-1].equals(b[0])&&b.push(b[0]),b}copy(a){super.copy(a),this.curves=[];for(let b=0,c=a.curves.length;b<c;b++){let c=a.curves[b];this.curves.push(c.clone())}return this.autoClose=a.autoClose,this.cacheLengths=null,this}toJSON(){let a=super.toJSON();a.autoClose=this.autoClose,a.curves=[];for(let b=0,c=this.curves.length;b<c;b++){let c=this.curves[b];a.curves.push(c.toJSON())}return a}fromJSON(a){super.fromJSON(a),this.autoClose=a.autoClose,this.curves=[];for(let b=0,c=a.curves.length;b<c;b++){let c=a.curves[b];this.curves.push(new cB[c.type]().fromJSON(c))}return this.cacheLengths=null,this}},cD=class extends cC{constructor(a){super(),this.type="Path",this.currentPoint=new F,a&&this.setFromPoints(a)}setFromPoints(a){this.moveTo(a[0].x,a[0].y);for(let b=1,c=a.length;b<c;b++)this.lineTo(a[b].x,a[b].y);return this}moveTo(a,b){return this.currentPoint.set(a,b),this}lineTo(a,b){let c=new cx(this.currentPoint.clone(),new F(a,b));return this.curves.push(c),this.currentPoint.set(a,b),this}quadraticCurveTo(a,b,c,d){let e=new cy(this.currentPoint.clone(),new F(a,b),new F(c,d));return this.curves.push(e),this.currentPoint.set(c,d),this}bezierCurveTo(a,b,c,d,e,f){let g=new cv(this.currentPoint.clone(),new F(a,b),new F(c,d),new F(e,f));return this.curves.push(g),this.currentPoint.set(e,f),this}splineThru(a){let b=new cA([this.currentPoint.clone()].concat(a));return this.curves.push(b),this.currentPoint.copy(a[a.length-1]),this}arc(a,b,c,d,e,f){let g=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(a+g,b+h,c,d,e,f),this}absarc(a,b,c,d,e,f){return this.absellipse(a,b,c,c,d,e,f),this}ellipse(a,b,c,d,e,f,g,h){let i=this.currentPoint.x,j=this.currentPoint.y;return this.absellipse(a+i,b+j,c,d,e,f,g,h),this}absellipse(a,b,c,d,e,f,g,h){let i=new cj(a,b,c,d,e,f,g,h);if(this.curves.length>0){let a=i.getPoint(0);a.equals(this.currentPoint)||this.lineTo(a.x,a.y)}this.curves.push(i);let j=i.getPoint(1);return this.currentPoint.copy(j),this}copy(a){return super.copy(a),this.currentPoint.copy(a.currentPoint),this}toJSON(){let a=super.toJSON();return a.currentPoint=this.currentPoint.toArray(),a}fromJSON(a){return super.fromJSON(a),this.currentPoint.fromArray(a.currentPoint),this}},cE=class extends cD{constructor(a){super(a),this.uuid=x(),this.type="Shape",this.holes=[]}getPointsHoles(a){let b=[];for(let c=0,d=this.holes.length;c<d;c++)b[c]=this.holes[c].getPoints(a);return b}extractPoints(a){return{shape:this.getPoints(a),holes:this.getPointsHoles(a)}}copy(a){super.copy(a),this.holes=[];for(let b=0,c=a.holes.length;b<c;b++){let c=a.holes[b];this.holes.push(c.clone())}return this}toJSON(){let a=super.toJSON();a.uuid=this.uuid,a.holes=[];for(let b=0,c=this.holes.length;b<c;b++){let c=this.holes[b];a.holes.push(c.toJSON())}return a}fromJSON(a){super.fromJSON(a),this.uuid=a.uuid,this.holes=[];for(let b=0,c=a.holes.length;b<c;b++){let c=a.holes[b];this.holes.push(new cD().fromJSON(c))}return this}};function cF(a,b,c,d,e){let f;if(e===function(a,b,c,d){let e=0;for(let f=b,g=c-d;f<c;f+=d)e+=(a[g]-a[f])*(a[f+1]+a[g+1]),g=f;return e}(a,b,c,d)>0)for(let e=b;e<c;e+=d)f=cS(e/d|0,a[e],a[e+1],f);else for(let e=c-d;e>=b;e-=d)f=cS(e/d|0,a[e],a[e+1],f);return f&&cM(f,f.next)&&(cT(f),f=f.next),f}function cG(a,b){if(!a)return a;b||(b=a);let c=a,d;do if(d=!1,!c.steiner&&(cM(c,c.next)||0===cL(c.prev,c,c.next))){if(cT(c),(c=b=c.prev)===c.next)break;d=!0}else c=c.next;while(d||c!==b)return b}function cH(a,b){let c=a.x-b.x;return 0===c&&0==(c=a.y-b.y)&&(c=(a.next.y-a.y)/(a.next.x-a.x)-(b.next.y-b.y)/(b.next.x-b.x)),c}function cI(a,b,c,d,e){return(a=((a=((a=((a=((a=(a-c)*e|0)|a<<8)&0xff00ff)|a<<4)&0xf0f0f0f)|a<<2)&0x33333333)|a<<1)&0x55555555)|(b=((b=((b=((b=((b=(b-d)*e|0)|b<<8)&0xff00ff)|b<<4)&0xf0f0f0f)|b<<2)&0x33333333)|b<<1)&0x55555555)<<1}function cJ(a,b,c,d,e,f,g,h){return(e-g)*(b-h)>=(a-g)*(f-h)&&(a-g)*(d-h)>=(c-g)*(b-h)&&(c-g)*(f-h)>=(e-g)*(d-h)}function cK(a,b,c,d,e,f,g,h){return(a!==g||b!==h)&&cJ(a,b,c,d,e,f,g,h)}function cL(a,b,c){return(b.y-a.y)*(c.x-b.x)-(b.x-a.x)*(c.y-b.y)}function cM(a,b){return a.x===b.x&&a.y===b.y}function cN(a,b,c,d){let e=cP(cL(a,b,c)),f=cP(cL(a,b,d)),g=cP(cL(c,d,a)),h=cP(cL(c,d,b));return!!(e!==f&&g!==h||0===e&&cO(a,c,b)||0===f&&cO(a,d,b)||0===g&&cO(c,a,d)||0===h&&cO(c,b,d))}function cO(a,b,c){return b.x<=Math.max(a.x,c.x)&&b.x>=Math.min(a.x,c.x)&&b.y<=Math.max(a.y,c.y)&&b.y>=Math.min(a.y,c.y)}function cP(a){return a>0?1:a<0?-1:0}function cQ(a,b){return 0>cL(a.prev,a,a.next)?cL(a,b,a.next)>=0&&cL(a,a.prev,b)>=0:0>cL(a,b,a.prev)||0>cL(a,a.next,b)}function cR(a,b){let c=cU(a.i,a.x,a.y),d=cU(b.i,b.x,b.y),e=a.next,f=b.prev;return a.next=b,b.prev=a,c.next=e,e.prev=c,d.next=c,c.prev=d,f.next=d,d.prev=f,d}function cS(a,b,c,d){let e=cU(a,b,c);return d?(e.next=d.next,e.prev=d,d.next.prev=e,d.next=e):(e.prev=e,e.next=e),e}function cT(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function cU(a,b,c){return{i:a,x:b,y:c,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var cV=class{static triangulate(a,b,c=2){return function(a,b,c=2){let d,e,f,g=b&&b.length,h=g?b[0]*c:a.length,i=cF(a,0,h,c,!0),j=[];if(!i||i.next===i.prev)return j;if(g&&(i=function(a,b,c,d){let e=[];for(let c=0,f=b.length;c<f;c++){let g=b[c]*d,h=c<f-1?b[c+1]*d:a.length,i=cF(a,g,h,d,!1);i===i.next&&(i.steiner=!0),e.push(function(a){let b=a,c=a;do(b.x<c.x||b.x===c.x&&b.y<c.y)&&(c=b),b=b.next;while(b!==a)return c}(i))}e.sort(cH);for(let a=0;a<e.length;a++)c=function(a,b){let c=function(a,b){let c=b,d=a.x,e=a.y,f=-1/0,g;if(cM(a,c))return c;do{if(cM(a,c.next))return c.next;if(e<=c.y&&e>=c.next.y&&c.next.y!==c.y){let a=c.x+(e-c.y)*(c.next.x-c.x)/(c.next.y-c.y);if(a<=d&&a>f&&(f=a,g=c.x<c.next.x?c:c.next,a===d))return g}c=c.next}while(c!==b)if(!g)return null;let h=g,i=g.x,j=g.y,k=1/0;c=g;do{if(d>=c.x&&c.x>=i&&d!==c.x&&cJ(e<j?d:f,e,i,j,e<j?f:d,e,c.x,c.y)){var l,m;let b=Math.abs(e-c.y)/(d-c.x);cQ(c,a)&&(b<k||b===k&&(c.x>g.x||c.x===g.x&&(l=g,m=c,0>cL(l.prev,l,m.prev)&&0>cL(m.next,l,l.next))))&&(g=c,k=b)}c=c.next}while(c!==h)return g}(a,b);if(!c)return b;let d=cR(c,a);return cG(d,d.next),cG(c,c.next)}(e[a],c);return c}(a,b,i,c)),a.length>80*c){d=a[0],e=a[1];let b=d,g=e;for(let f=c;f<h;f+=c){let c=a[f],h=a[f+1];c<d&&(d=c),h<e&&(e=h),c>b&&(b=c),h>g&&(g=h)}f=0!==(f=Math.max(b-d,g-e))?32767/f:0}return function a(b,c,d,e,f,g,h){if(!b)return;!h&&g&&function(a,b,c,d){let e=a;do 0===e.z&&(e.z=cI(e.x,e.y,b,c,d)),e.prevZ=e.prev,e.nextZ=e.next,e=e.next;while(e!==a)e.prevZ.nextZ=null,e.prevZ=null,function(a){let b,c=1;do{let d=a,e;a=null;let f=null;for(b=0;d;){b++;let g=d,h=0;for(let a=0;a<c&&(h++,g=g.nextZ);a++);let i=c;for(;h>0||i>0&&g;)0!==h&&(0===i||!g||d.z<=g.z)?(e=d,d=d.nextZ,h--):(e=g,g=g.nextZ,i--),f?f.nextZ=e:a=e,e.prevZ=f,f=e;d=g}f.nextZ=null,c*=2}while(b>1)}(e)}(b,e,f,g);let i=b;for(;b.prev!==b.next;){let j=b.prev,k=b.next;if(g?function(a,b,c,d){let e=a.prev,f=a.next;if(cL(e,a,f)>=0)return!1;let g=e.x,h=a.x,i=f.x,j=e.y,k=a.y,l=f.y,m=Math.min(g,h,i),n=Math.min(j,k,l),o=Math.max(g,h,i),p=Math.max(j,k,l),q=cI(m,n,b,c,d),r=cI(o,p,b,c,d),s=a.prevZ,t=a.nextZ;for(;s&&s.z>=q&&t&&t.z<=r;){if(s.x>=m&&s.x<=o&&s.y>=n&&s.y<=p&&s!==e&&s!==f&&cK(g,j,h,k,i,l,s.x,s.y)&&cL(s.prev,s,s.next)>=0||(s=s.prevZ,t.x>=m&&t.x<=o&&t.y>=n&&t.y<=p&&t!==e&&t!==f&&cK(g,j,h,k,i,l,t.x,t.y)&&cL(t.prev,t,t.next)>=0))return!1;t=t.nextZ}for(;s&&s.z>=q;){if(s.x>=m&&s.x<=o&&s.y>=n&&s.y<=p&&s!==e&&s!==f&&cK(g,j,h,k,i,l,s.x,s.y)&&cL(s.prev,s,s.next)>=0)return!1;s=s.prevZ}for(;t&&t.z<=r;){if(t.x>=m&&t.x<=o&&t.y>=n&&t.y<=p&&t!==e&&t!==f&&cK(g,j,h,k,i,l,t.x,t.y)&&cL(t.prev,t,t.next)>=0)return!1;t=t.nextZ}return!0}(b,e,f,g):function(a){let b=a.prev,c=a.next;if(cL(b,a,c)>=0)return!1;let d=b.x,e=a.x,f=c.x,g=b.y,h=a.y,i=c.y,j=Math.min(d,e,f),k=Math.min(g,h,i),l=Math.max(d,e,f),m=Math.max(g,h,i),n=c.next;for(;n!==b;){if(n.x>=j&&n.x<=l&&n.y>=k&&n.y<=m&&cK(d,g,e,h,f,i,n.x,n.y)&&cL(n.prev,n,n.next)>=0)return!1;n=n.next}return!0}(b)){c.push(j.i,b.i,k.i),cT(b),b=k.next,i=k.next;continue}if((b=k)===i){h?1===h?a(b=function(a,b){let c=a;do{let d=c.prev,e=c.next.next;!cM(d,e)&&cN(d,c,c.next,e)&&cQ(d,e)&&cQ(e,d)&&(b.push(d.i,c.i,e.i),cT(c),cT(c.next),c=a=e),c=c.next}while(c!==a)return cG(c)}(cG(b),c),c,d,e,f,g,2):2===h&&function(b,c,d,e,f,g){let h=b;do{let b=h.next.next;for(;b!==h.prev;){var i,j;if(h.i!==b.i&&(i=h,j=b,i.next.i!==j.i&&i.prev.i!==j.i&&!function(a,b){let c=a;do{if(c.i!==a.i&&c.next.i!==a.i&&c.i!==b.i&&c.next.i!==b.i&&cN(c,c.next,a,b))return!0;c=c.next}while(c!==a)return!1}(i,j)&&(cQ(i,j)&&cQ(j,i)&&function(a,b){let c=a,d=!1,e=(a.x+b.x)/2,f=(a.y+b.y)/2;do c.y>f!=c.next.y>f&&c.next.y!==c.y&&e<(c.next.x-c.x)*(f-c.y)/(c.next.y-c.y)+c.x&&(d=!d),c=c.next;while(c!==a)return d}(i,j)&&(cL(i.prev,i,j.prev)||cL(i,j.prev,j))||cM(i,j)&&cL(i.prev,i,i.next)>0&&cL(j.prev,j,j.next)>0))){let i=cR(h,b);h=cG(h,h.next),i=cG(i,i.next),a(h,c,d,e,f,g,0),a(i,c,d,e,f,g,0);return}b=b.next}h=h.next}while(h!==b)}(b,c,d,e,f,g):a(cG(b),c,d,e,f,g,1);break}}}(i,j,c,d,e,f,0),j}(a,b,c)}},cW=class a{static area(a){let b=a.length,c=0;for(let d=b-1,e=0;e<b;d=e++)c+=a[d].x*a[e].y-a[e].x*a[d].y;return .5*c}static isClockWise(b){return 0>a.area(b)}static triangulateShape(a,b){let c=[],d=[],e=[];cX(a),cY(c,a);let f=a.length;b.forEach(cX);for(let a=0;a<b.length;a++)d.push(f),f+=b[a].length,cY(c,b[a]);let g=cV.triangulate(c,d);for(let a=0;a<g.length;a+=3)e.push(g.slice(a,a+3));return e}};function cX(a){let b=a.length;b>2&&a[b-1].equals(a[0])&&a.pop()}function cY(a,b){for(let c=0;c<b.length;c++)a.push(b[c].x),a.push(b[c].y)}var cZ=class a extends bx{constructor(a=new cE([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),b={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:a,options:b},a=Array.isArray(a)?a:[a];let c=this,d=[],e=[];for(let f=0,g=a.length;f<g;f++)!function(a){let f,g=[],h=void 0!==b.curveSegments?b.curveSegments:12,i=void 0!==b.steps?b.steps:1,j=void 0!==b.depth?b.depth:1,k=void 0===b.bevelEnabled||b.bevelEnabled,l=void 0!==b.bevelThickness?b.bevelThickness:.2,m=void 0!==b.bevelSize?b.bevelSize:l-.1,n=void 0!==b.bevelOffset?b.bevelOffset:0,o=void 0!==b.bevelSegments?b.bevelSegments:3,q=b.extrudePath,r=void 0!==b.UVGenerator?b.UVGenerator:c$,s,t=!1,u,v,w,x;if(q){s=q.getSpacedPoints(i),t=!0,k=!1;let a=!!q.isCatmullRomCurve3&&q.closed;u=q.computeFrenetFrames(i,a),v=new H,w=new H,x=new H}k||(o=0,l=0,m=0,n=0);let y=a.extractPoints(h),z=y.shape,A=y.holes;if(!cW.isClockWise(z)){z=z.reverse();for(let a=0,b=A.length;a<b;a++){let b=A[a];cW.isClockWise(b)&&(A[a]=b.reverse())}}function B(a){let b=a[0];for(let c=1;c<=a.length;c++){let d=c%a.length,e=a[d],f=e.x-b.x,g=e.y-b.y,h=f*f+g*g,i=Math.max(Math.abs(e.x),Math.abs(e.y),Math.abs(b.x),Math.abs(b.y));if(h<=10000000000000001e-36*i*i){a.splice(d,1),c--;continue}b=e}}B(z),A.forEach(B);let C=A.length,D=z;for(let a=0;a<C;a++){let b=A[a];z=z.concat(b)}function E(a,b,c){return b||p("ExtrudeGeometry: vec does not exist"),a.clone().addScaledVector(b,c)}let G=z.length;function I(a,b,c){let d,e,f,g=a.x-b.x,h=a.y-b.y,i=c.x-a.x,j=c.y-a.y,k=g*g+h*h;if(Math.abs(g*j-h*i)>Number.EPSILON){let l=Math.sqrt(k),m=Math.sqrt(i*i+j*j),n=b.x-h/l,o=b.y+g/l,p=((c.x-j/m-n)*j-(c.y+i/m-o)*i)/(g*j-h*i),q=(d=n+g*p-a.x)*d+(e=o+h*p-a.y)*e;if(q<=2)return new F(d,e);f=Math.sqrt(q/2)}else{let a=!1;g>Number.EPSILON?i>Number.EPSILON&&(a=!0):g<-Number.EPSILON?i<-Number.EPSILON&&(a=!0):Math.sign(h)===Math.sign(j)&&(a=!0),a?(d=-h,e=g,f=Math.sqrt(k)):(d=g,e=h,f=Math.sqrt(k/2))}return new F(d/f,e/f)}let J=[];for(let a=0,b=D.length,c=b-1,d=a+1;a<b;a++,c++,d++)c===b&&(c=0),d===b&&(d=0),J[a]=I(D[a],D[c],D[d]);let K=[],L,M=J.concat();for(let a=0;a<C;a++){let b=A[a];L=[];for(let a=0,c=b.length,d=c-1,e=a+1;a<c;a++,d++,e++)d===c&&(d=0),e===c&&(e=0),L[a]=I(b[a],b[d],b[e]);K.push(L),M=M.concat(L)}if(0===o)f=cW.triangulateShape(D,A);else{let a=[],b=[];for(let c=0;c<o;c++){let d=c/o,e=l*Math.cos(d*Math.PI/2),f=m*Math.sin(d*Math.PI/2)+n;for(let b=0,c=D.length;b<c;b++){let c=E(D[b],J[b],f);Q(c.x,c.y,-e),0===d&&a.push(c)}for(let a=0;a<C;a++){let c=A[a];L=K[a];let g=[];for(let a=0,b=c.length;a<b;a++){let b=E(c[a],L[a],f);Q(b.x,b.y,-e),0===d&&g.push(b)}0===d&&b.push(g)}}f=cW.triangulateShape(a,b)}let N=f.length,O=m+n;for(let a=0;a<G;a++){let b=k?E(z[a],M[a],O):z[a];t?(w.copy(u.normals[0]).multiplyScalar(b.x),v.copy(u.binormals[0]).multiplyScalar(b.y),x.copy(s[0]).add(w).add(v),Q(x.x,x.y,x.z)):Q(b.x,b.y,0)}for(let a=1;a<=i;a++)for(let b=0;b<G;b++){let c=k?E(z[b],M[b],O):z[b];t?(w.copy(u.normals[a]).multiplyScalar(c.x),v.copy(u.binormals[a]).multiplyScalar(c.y),x.copy(s[a]).add(w).add(v),Q(x.x,x.y,x.z)):Q(c.x,c.y,j/i*a)}for(let a=o-1;a>=0;a--){let b=a/o,c=l*Math.cos(b*Math.PI/2),d=m*Math.sin(b*Math.PI/2)+n;for(let a=0,b=D.length;a<b;a++){let b=E(D[a],J[a],d);Q(b.x,b.y,j+c)}for(let a=0,b=A.length;a<b;a++){let b=A[a];L=K[a];for(let a=0,e=b.length;a<e;a++){let e=E(b[a],L[a],d);t?Q(e.x,e.y+s[i-1].y,s[i-1].x+c):Q(e.x,e.y,j+c)}}}function P(a,b){let e=a.length;for(;--e>=0;){let f=e,g=e-1;g<0&&(g=a.length-1);for(let a=0,e=i+2*o;a<e;a++){let e=G*a,h=G*(a+1);!function(a,b,e,f){S(a),S(b),S(f),S(b),S(e),S(f);let g=d.length/3,h=r.generateSideWallUV(c,d,g-6,g-3,g-2,g-1);T(h[0]),T(h[1]),T(h[3]),T(h[1]),T(h[2]),T(h[3])}(b+f+e,b+g+e,b+g+h,b+f+h)}}}function Q(a,b,c){g.push(a),g.push(b),g.push(c)}function R(a,b,e){S(a),S(b),S(e);let f=d.length/3,g=r.generateTopUV(c,d,f-3,f-2,f-1);T(g[0]),T(g[1]),T(g[2])}function S(a){d.push(g[3*a+0]),d.push(g[3*a+1]),d.push(g[3*a+2])}function T(a){e.push(a.x),e.push(a.y)}(function(){let a=d.length/3;if(k){let a=0*G;for(let b=0;b<N;b++){let c=f[b];R(c[2]+a,c[1]+a,c[0]+a)}a=G*(i+2*o);for(let b=0;b<N;b++){let c=f[b];R(c[0]+a,c[1]+a,c[2]+a)}}else{for(let a=0;a<N;a++){let b=f[a];R(b[2],b[1],b[0])}for(let a=0;a<N;a++){let b=f[a];R(b[0]+G*i,b[1]+G*i,b[2]+G*i)}}c.addGroup(a,d.length/3-a,0)})(),function(){let a=d.length/3,b=0;P(D,0),b+=D.length;for(let a=0,c=A.length;a<c;a++){let c=A[a];P(c,b),b+=c.length}c.addGroup(a,d.length/3-a,1)}()}(a[f]);this.setAttribute("position",new bl(d,3)),this.setAttribute("uv",new bl(e,2)),this.computeVertexNormals()}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}toJSON(){let a=super.toJSON();return function(a,b,c){if(c.shapes=[],Array.isArray(a))for(let b=0,d=a.length;b<d;b++){let d=a[b];c.shapes.push(d.uuid)}else c.shapes.push(a.uuid);return c.options=Object.assign({},b),void 0!==b.extrudePath&&(c.options.extrudePath=b.extrudePath.toJSON()),c}(this.parameters.shapes,this.parameters.options,a)}static fromJSON(b,c){let d=[];for(let a=0,e=b.shapes.length;a<e;a++){let e=c[b.shapes[a]];d.push(e)}let e=b.options.extrudePath;return void 0!==e&&(b.options.extrudePath=new cB[e.type]().fromJSON(e)),new a(d,b.options)}},c$={generateTopUV:function(a,b,c,d,e){let f=b[3*c],g=b[3*c+1],h=b[3*d],i=b[3*d+1],j=b[3*e],k=b[3*e+1];return[new F(f,g),new F(h,i),new F(j,k)]},generateSideWallUV:function(a,b,c,d,e,f){let g=b[3*c],h=b[3*c+1],i=b[3*c+2],j=b[3*d],k=b[3*d+1],l=b[3*d+2],m=b[3*e],n=b[3*e+1],o=b[3*e+2],p=b[3*f],q=b[3*f+1],r=b[3*f+2];return Math.abs(h-k)<Math.abs(g-j)?[new F(g,1-i),new F(j,1-l),new F(m,1-o),new F(p,1-r)]:[new F(h,1-i),new F(k,1-l),new F(n,1-o),new F(q,1-r)]}},c_=class a extends bx{constructor(a=[new F(0,-.5),new F(.5,0),new F(0,.5)],b=12,c=0,d=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:a,segments:b,phiStart:c,phiLength:d},b=Math.floor(b),d=y(d,0,2*Math.PI);let e=[],f=[],g=[],h=[],i=[],j=1/b,k=new H,l=new F,m=new H,n=new H,o=new H,p=0,q=0;for(let b=0;b<=a.length-1;b++)switch(b){case 0:p=a[b+1].x-a[b].x,m.x=+(q=a[b+1].y-a[b].y),m.y=-p,m.z=0*q,o.copy(m),m.normalize(),h.push(m.x,m.y,m.z);break;case a.length-1:o.normalize(),h.push(o.x,o.y,o.z);break;default:p=a[b+1].x-a[b].x,m.x=+(q=a[b+1].y-a[b].y),m.y=-p,m.z=0*q,n.copy(m),m.x+=o.x,m.y+=o.y,m.z+=o.z,m.normalize(),h.push(m.x,m.y,m.z),o.copy(n)}for(let e=0;e<=b;e++){let m=c+e*j*d,n=Math.sin(m),o=Math.cos(m);for(let c=0;c<=a.length-1;c++){k.x=a[c].x*n,k.y=a[c].y,k.z=a[c].x*o,f.push(k.x,k.y,k.z),l.x=e/b,l.y=c/(a.length-1),g.push(l.x,l.y);let d=h[3*c+0]*n,j=h[3*c+1],m=h[3*c+0]*o;i.push(d,j,m)}}for(let c=0;c<b;c++)for(let b=0;b<a.length-1;b++){let d=b+c*a.length,f=d+a.length,g=d+a.length+1,h=d+1;e.push(d,f,h),e.push(g,h,f)}this.setIndex(e),this.setAttribute("position",new bl(f,3)),this.setAttribute("uv",new bl(g,2)),this.setAttribute("normal",new bl(i,3))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(b){return new a(b.points,b.segments,b.phiStart,b.phiLength)}},c0=class a extends bx{constructor(a=1,b=1,c=1,d=1){super(),this.type="PlaneGeometry",this.parameters={width:a,height:b,widthSegments:c,heightSegments:d};let e=a/2,f=b/2,g=Math.floor(c),h=Math.floor(d),i=g+1,j=h+1,k=a/g,l=b/h,m=[],n=[],o=[],p=[];for(let a=0;a<j;a++){let b=a*l-f;for(let c=0;c<i;c++){let d=c*k-e;n.push(d,-b,0),o.push(0,0,1),p.push(c/g),p.push(1-a/h)}}for(let a=0;a<h;a++)for(let b=0;b<g;b++){let c=b+i*a,d=b+i*(a+1),e=b+1+i*(a+1),f=b+1+i*a;m.push(c,d,f),m.push(d,e,f)}this.setIndex(m),this.setAttribute("position",new bl(n,3)),this.setAttribute("normal",new bl(o,3)),this.setAttribute("uv",new bl(p,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(b){return new a(b.width,b.height,b.widthSegments,b.heightSegments)}},c1=class a extends bx{constructor(a=1,b=.4,c=12,d=48,e=2*Math.PI,f=0,g=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:a,tube:b,radialSegments:c,tubularSegments:d,arc:e,thetaStart:f,thetaLength:g},c=Math.floor(c),d=Math.floor(d);let h=[],i=[],j=[],k=[],l=new H,m=new H,n=new H;for(let h=0;h<=c;h++){let o=f+h/c*g;for(let f=0;f<=d;f++){let g=f/d*e;m.x=(a+b*Math.cos(o))*Math.cos(g),m.y=(a+b*Math.cos(o))*Math.sin(g),m.z=b*Math.sin(o),i.push(m.x,m.y,m.z),l.x=a*Math.cos(g),l.y=a*Math.sin(g),n.subVectors(m,l).normalize(),j.push(n.x,n.y,n.z),k.push(f/d),k.push(h/c)}}for(let a=1;a<=c;a++)for(let b=1;b<=d;b++){let c=(d+1)*a+b-1,e=(d+1)*(a-1)+b-1,f=(d+1)*(a-1)+b,g=(d+1)*a+b;h.push(c,e,g),h.push(e,f,g)}this.setIndex(h),this.setAttribute("position",new bl(i,3)),this.setAttribute("normal",new bl(j,3)),this.setAttribute("uv",new bl(k,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(b){return new a(b.radius,b.tube,b.radialSegments,b.tubularSegments,b.arc,b.thetaStart,b.thetaLength)}},c2=class a extends bx{constructor(a=new cz(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),b=64,c=1,d=8,e=!1){super(),this.type="TubeGeometry",this.parameters={path:a,tubularSegments:b,radius:c,radialSegments:d,closed:e};let f=a.computeFrenetFrames(b,e);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;let g=new H,h=new H,i=new F,j=new H,k=[],l=[],m=[],n=[];function o(e){j=a.getPointAt(e/b,j);let i=f.normals[e],m=f.binormals[e];for(let a=0;a<=d;a++){let b=a/d*Math.PI*2,e=Math.sin(b),f=-Math.cos(b);h.x=f*i.x+e*m.x,h.y=f*i.y+e*m.y,h.z=f*i.z+e*m.z,h.normalize(),l.push(h.x,h.y,h.z),g.x=j.x+c*h.x,g.y=j.y+c*h.y,g.z=j.z+c*h.z,k.push(g.x,g.y,g.z)}}(function(){for(let a=0;a<b;a++)o(a);o(!1===e?b:0),function(){for(let a=0;a<=b;a++)for(let c=0;c<=d;c++)i.x=a/b,i.y=c/d,m.push(i.x,i.y)}(),function(){for(let a=1;a<=b;a++)for(let b=1;b<=d;b++){let c=(d+1)*(a-1)+(b-1),e=(d+1)*a+(b-1),f=(d+1)*a+b,g=(d+1)*(a-1)+b;n.push(c,e,g),n.push(e,f,g)}}()})(),this.setIndex(n),this.setAttribute("position",new bl(k,3)),this.setAttribute("normal",new bl(l,3)),this.setAttribute("uv",new bl(m,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}toJSON(){let a=super.toJSON();return a.path=this.parameters.path.toJSON(),a}static fromJSON(b){return new a(new cB[b.path.type]().fromJSON(b.path),b.tubularSegments,b.radius,b.radialSegments,b.closed)}},c3=class extends bD{constructor(a){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new aL(0),this.transparent=!0,this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.color.copy(a.color),this.fog=a.fog,this}};function c4(a){let b={};for(let c in a)for(let d in b[c]={},a[c]){let e=a[c][d];if(c6(e))e.isRenderTargetTexture?(o("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),b[c][d]=null):b[c][d]=e.clone();else if(Array.isArray(e))if(c6(e[0])){let a=[];for(let b=0,c=e.length;b<c;b++)a[b]=e[b].clone();b[c][d]=a}else b[c][d]=e.slice();else b[c][d]=e}return b}function c5(a){let b={};for(let c=0;c<a.length;c++){let d=c4(a[c]);for(let a in d)b[a]=d[a]}return b}function c6(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function c7(a){let b=a.getRenderTarget();return null===b?a.outputColorSpace:!0===b.isXRRenderTarget?b.texture.colorSpace:O.workingColorSpace}var c8=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,da=class extends bD{constructor(a){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c8,this.fragmentShader=c9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==a&&this.setValues(a)}copy(a){return super.copy(a),this.fragmentShader=a.fragmentShader,this.vertexShader=a.vertexShader,this.uniforms=c4(a.uniforms),this.uniformsGroups=function(a){let b=[];for(let c=0;c<a.length;c++)b.push(a[c].clone());return b}(a.uniformsGroups),this.defines=Object.assign({},a.defines),this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this.fog=a.fog,this.lights=a.lights,this.clipping=a.clipping,this.extensions=Object.assign({},a.extensions),this.glslVersion=a.glslVersion,this.defaultAttributeValues=Object.assign({},a.defaultAttributeValues),this.index0AttributeName=a.index0AttributeName,this.uniformsNeedUpdate=a.uniformsNeedUpdate,this}toJSON(a){let b=super.toJSON(a);for(let c in b.glslVersion=this.glslVersion,b.uniforms={},this.uniforms){let d=this.uniforms[c].value;d&&d.isTexture?b.uniforms[c]={type:"t",value:d.toJSON(a).uuid}:d&&d.isColor?b.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?b.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?b.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?b.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?b.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?b.uniforms[c]={type:"m4",value:d.toArray()}:b.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(b.defines=this.defines),b.vertexShader=this.vertexShader,b.fragmentShader=this.fragmentShader,b.lights=this.lights,b.clipping=this.clipping;let c={};for(let a in this.extensions)!0===this.extensions[a]&&(c[a]=!0);return Object.keys(c).length>0&&(b.extensions=c),b}fromJSON(a,b){if(super.fromJSON(a,b),void 0!==a.uniforms)for(let c in a.uniforms){let d=a.uniforms[c];switch(this.uniforms[c]={},d.type){case"t":this.uniforms[c].value=b[d.value]||null;break;case"c":this.uniforms[c].value=new aL().setHex(d.value);break;case"v2":this.uniforms[c].value=new F().fromArray(d.value);break;case"v3":this.uniforms[c].value=new H().fromArray(d.value);break;case"v4":this.uniforms[c].value=new Z().fromArray(d.value);break;case"m3":this.uniforms[c].value=new K().fromArray(d.value);break;case"m4":this.uniforms[c].value=new ac().fromArray(d.value);break;default:this.uniforms[c].value=d.value}}if(void 0!==a.defines&&(this.defines=a.defines),void 0!==a.vertexShader&&(this.vertexShader=a.vertexShader),void 0!==a.fragmentShader&&(this.fragmentShader=a.fragmentShader),void 0!==a.glslVersion&&(this.glslVersion=a.glslVersion),void 0!==a.extensions)for(let b in a.extensions)this.extensions[b]=a.extensions[b];return void 0!==a.lights&&(this.lights=a.lights),void 0!==a.clipping&&(this.clipping=a.clipping),this}},db=class extends da{constructor(a){super(a),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dc=class extends bD{constructor(a){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new aL(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new aL(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new am,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.defines={STANDARD:""},this.color.copy(a.color),this.roughness=a.roughness,this.metalness=a.metalness,this.map=a.map,this.lightMap=a.lightMap,this.lightMapIntensity=a.lightMapIntensity,this.aoMap=a.aoMap,this.aoMapIntensity=a.aoMapIntensity,this.emissive.copy(a.emissive),this.emissiveMap=a.emissiveMap,this.emissiveIntensity=a.emissiveIntensity,this.bumpMap=a.bumpMap,this.bumpScale=a.bumpScale,this.normalMap=a.normalMap,this.normalMapType=a.normalMapType,this.normalScale.copy(a.normalScale),this.displacementMap=a.displacementMap,this.displacementScale=a.displacementScale,this.displacementBias=a.displacementBias,this.roughnessMap=a.roughnessMap,this.metalnessMap=a.metalnessMap,this.alphaMap=a.alphaMap,this.envMap=a.envMap,this.envMapRotation.copy(a.envMapRotation),this.envMapIntensity=a.envMapIntensity,this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this.wireframeLinecap=a.wireframeLinecap,this.wireframeLinejoin=a.wireframeLinejoin,this.flatShading=a.flatShading,this.fog=a.fog,this}},dd=class extends dc{constructor(a){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new F(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return y(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new aL(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new aL(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new aL(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(a)}get anisotropy(){return this._anisotropy}set anisotropy(a){this._anisotropy>0!=a>0&&this.version++,this._anisotropy=a}get clearcoat(){return this._clearcoat}set clearcoat(a){this._clearcoat>0!=a>0&&this.version++,this._clearcoat=a}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(a){this._diffuseRoughness>0!=a>0&&this.version++,this._diffuseRoughness=a}get iridescence(){return this._iridescence}set iridescence(a){this._iridescence>0!=a>0&&this.version++,this._iridescence=a}get dispersion(){return this._dispersion}set dispersion(a){this._dispersion>0!=a>0&&this.version++,this._dispersion=a}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(a){this._retroreflectivity>0!=a>0&&this.version++,this._retroreflectivity=a}get sheen(){return this._sheen}set sheen(a){this._sheen>0!=a>0&&this.version++,this._sheen=a}get transmission(){return this._transmission}set transmission(a){this._transmission>0!=a>0&&this.version++,this._transmission=a}get iridescenceThicknessRange(){return q('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(a){q('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=a[0],this.iridescenceThicknessMaximum=a[1]}copy(a){return super.copy(a),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=a.anisotropy,this.anisotropyRotation=a.anisotropyRotation,this.anisotropyMap=a.anisotropyMap,this.clearcoat=a.clearcoat,this.clearcoatMap=a.clearcoatMap,this.clearcoatRoughness=a.clearcoatRoughness,this.clearcoatRoughnessMap=a.clearcoatRoughnessMap,this.clearcoatNormalMap=a.clearcoatNormalMap,this.clearcoatNormalScale.copy(a.clearcoatNormalScale),this.diffuseRoughness=a.diffuseRoughness,this.diffuseRoughnessMap=a.diffuseRoughnessMap,this.dispersion=a.dispersion,this.ior=a.ior,this.iridescence=a.iridescence,this.iridescenceMap=a.iridescenceMap,this.iridescenceIOR=a.iridescenceIOR,this.iridescenceThicknessMinimum=a.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=a.iridescenceThicknessMaximum,this.iridescenceThicknessMap=a.iridescenceThicknessMap,this.retroreflectivity=a.retroreflectivity,this.sheen=a.sheen,this.sheenColor.copy(a.sheenColor),this.sheenColorMap=a.sheenColorMap,this.sheenRoughness=a.sheenRoughness,this.sheenRoughnessMap=a.sheenRoughnessMap,this.transmission=a.transmission,this.transmissionMap=a.transmissionMap,this.thickness=a.thickness,this.thicknessMap=a.thicknessMap,this.attenuationDistance=a.attenuationDistance,this.attenuationColor.copy(a.attenuationColor),this.specularIntensity=a.specularIntensity,this.specularIntensityMap=a.specularIntensityMap,this.specularColor.copy(a.specularColor),this.specularColorMap=a.specularColorMap,this}},de=class extends bD{constructor(a){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(a)}copy(a){return super.copy(a),this.depthPacking=a.depthPacking,this.map=a.map,this.alphaMap=a.alphaMap,this.displacementMap=a.displacementMap,this.displacementScale=a.displacementScale,this.displacementBias=a.displacementBias,this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this}},df=class extends bD{constructor(a){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(a)}copy(a){return super.copy(a),this.map=a.map,this.alphaMap=a.alphaMap,this.displacementMap=a.displacementMap,this.displacementScale=a.displacementScale,this.displacementBias=a.displacementBias,this}};function dg(a,b){return a&&a.constructor!==b?"number"==typeof b.BYTES_PER_ELEMENT?new b(a):Array.prototype.slice.call(a):a}function dh(a){return void 0!==a&&void 0!==a.inTangents&&void 0!==a.outTangents}var di=class{constructor(a,b,c,d){this.parameterPositions=a,this._cachedIndex=0,this.resultBuffer=void 0!==d?d:new b.constructor(c),this.sampleValues=b,this.valueSize=c,this.settings=null,this.DefaultSettings_={}}evaluate(a){let b=this.parameterPositions,c=this._cachedIndex,d=b[c],e=b[c-1];a:{b:{let f;c:{d:if(!(a<d)){for(let f=c+2;;){if(void 0===d){if(a<e)break d;return c=b.length,this._cachedIndex=c,this.copySampleValue_(c-1)}if(c===f)break;if(e=d,a<(d=b[++c]))break b}f=b.length;break c}if(!(a>=e)){let g=b[1];a<g&&(c=2,e=g);for(let f=c-2;;){if(void 0===e)return this._cachedIndex=0,this.copySampleValue_(0);if(c===f)break;if(d=e,a>=(e=b[--c-1]))break b}f=c,c=0;break c}break a}for(;c<f;){let d=c+f>>>1;a<b[d]?f=d:c=d+1}if(d=b[c],void 0===(e=b[c-1]))return this._cachedIndex=0,this.copySampleValue_(0);if(void 0===d)return c=b.length,this._cachedIndex=c,this.copySampleValue_(c-1)}this._cachedIndex=c,this.intervalChanged_(c,e,d)}return this.interpolate_(c,e,a,d)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(a){let b=this.resultBuffer,c=this.sampleValues,d=this.valueSize,e=a*d;for(let a=0;a!==d;++a)b[a]=c[e+a];return b}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dj=class extends di{constructor(a,b,c,d){super(a,b,c,d),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(a,b,c){let d=this.parameterPositions,e=a-2,f=a+1,g=d[e],h=d[f];if(void 0===g)switch(this.getSettings_().endingStart){case 2401:e=a,g=2*b-c;break;case 2402:e=d.length-2,g=b+d[e]-d[e+1];break;default:e=a,g=c}if(void 0===h)switch(this.getSettings_().endingEnd){case 2401:f=a,h=2*c-b;break;case 2402:f=1,h=c+d[1]-d[0];break;default:f=a-1,h=b}let i=(c-b)*.5,j=this.valueSize;this._weightPrev=i/(b-g),this._weightNext=i/(h-c),this._offsetPrev=e*j,this._offsetNext=f*j}interpolate_(a,b,c,d){let e=this.resultBuffer,f=this.sampleValues,g=this.valueSize,h=a*g,i=h-g,j=this._offsetPrev,k=this._offsetNext,l=this._weightPrev,m=this._weightNext,n=(c-b)/(d-b),o=n*n,p=o*n,q=-l*p+2*l*o-l*n,r=(1+l)*p+(-1.5-2*l)*o+(-.5+l)*n+1,s=(-1-m)*p+(1.5+m)*o+.5*n,t=m*p-m*o;for(let a=0;a!==g;++a)e[a]=q*f[j+a]+r*f[i+a]+s*f[h+a]+t*f[k+a];return e}},dk=class extends di{constructor(a,b,c,d){super(a,b,c,d)}interpolate_(a,b,c,d){let e=this.resultBuffer,f=this.sampleValues,g=this.valueSize,h=a*g,i=h-g,j=(c-b)/(d-b),k=1-j;for(let a=0;a!==g;++a)e[a]=f[i+a]*k+f[h+a]*j;return e}},dl=class extends di{constructor(a,b,c,d){super(a,b,c,d)}interpolate_(a){return this.copySampleValue_(a-1)}},dm=class extends di{interpolate_(a,b,c,d){let e=this.resultBuffer,f=this.sampleValues,g=this.valueSize,h=a*g,i=h-g,j=this.inTangents,k=this.outTangents;if(!j||!k){let a=(c-b)/(d-b),j=1-a;for(let b=0;b!==g;++b)e[b]=f[i+b]*j+f[h+b]*a;return e}let l=2*g,m=a-1;for(let n=0;n!==g;++n){let g=f[i+n],o=f[h+n],p=m*l+2*n,q=k[p],r=k[p+1],s=a*l+2*n,t=j[s],u=j[s+1],v=function(a,b,c,d,e){let f=(a-b)/(e-b);for(let g=0;g<8;g++){let g=dn(f,b,c,d,e)-a;if(1e-10>Math.abs(g))break;let h=function(a,b,c,d,e){let f=1-a;return 3*f*f*(c-b)+6*f*a*(d-c)+3*a*a*(e-d)}(f,b,c,d,e);if(1e-10>Math.abs(h))break;f=Math.max(0,Math.min(1,f-g/h))}return f}(c,b,q,t,d);e[n]=dn(v,g,r,u,o)}return e}};function dn(a,b,c,d,e){let f=1-a;return f*f*f*b+3*f*f*a*c+3*f*a*a*d+a*a*a*e}var dp=class{constructor(a,b,c,d){if(void 0===a)throw Error("THREE.KeyframeTrack: track name is undefined");if(void 0===b||0===b.length)throw Error("THREE.KeyframeTrack: no keyframes in track named "+a);this.name=a,this.times=dg(b,this.TimeBufferType),this.values=dg(c,this.ValueBufferType),this.setInterpolation(d||this.DefaultInterpolation)}static toJSON(a){let b=a.constructor,c;if(b.toJSON!==this.toJSON)c=b.toJSON(a);else{c={name:a.name,times:dg(a.times,Array),values:dg(a.values,Array)};let b=a.getInterpolation();b!==a.DefaultInterpolation&&(c.interpolation=b),dh(a.settings)&&(c.settings={inTangents:dg(a.settings.inTangents,Array),outTangents:dg(a.settings.outTangents,Array)})}return c.type=a.ValueTypeName,c}InterpolantFactoryMethodDiscrete(a){return new dl(this.times,this.values,this.getValueSize(),a)}InterpolantFactoryMethodLinear(a){return new dk(this.times,this.values,this.getValueSize(),a)}InterpolantFactoryMethodSmooth(a){return new dj(this.times,this.values,this.getValueSize(),a)}InterpolantFactoryMethodBezier(a){let b=new dm(this.times,this.values,this.getValueSize(),a);return this.settings&&(b.inTangents=this.settings.inTangents,b.outTangents=this.settings.outTangents),b}setInterpolation(a){let b;switch(a){case 2300:b=this.InterpolantFactoryMethodDiscrete;break;case 2301:b=this.InterpolantFactoryMethodLinear;break;case 2302:b=this.InterpolantFactoryMethodSmooth;break;case 2303:b=this.InterpolantFactoryMethodBezier}if(void 0===b){let b="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant)if(a!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(b);return o("KeyframeTrack:",b),this}return this.createInterpolant=b,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(a){if(0!==a){let b=this.times;for(let c=0,d=b.length;c!==d;++c)b[c]+=a;dh(this.settings)&&(dq(this.settings.inTangents,a),dq(this.settings.outTangents,a))}return this}scale(a){if(1!==a){let b=this.times;for(let c=0,d=b.length;c!==d;++c)b[c]*=a;dh(this.settings)&&(dr(this.settings.inTangents,a),dr(this.settings.outTangents,a))}return this}trim(a,b){let c=this.times,d=c.length,e=0,f=d-1;for(;e!==d&&c[e]<a;)++e;for(;-1!==f&&c[f]>b;)--f;if(++f,0!==e||f!==d){e>=f&&(e=(f=Math.max(f,1))-1);let a=this.getValueSize();this.times=c.slice(e,f),this.values=this.values.slice(e*a,f*a)}return this}validate(){var a;let b=!0,c=this.getValueSize();c-Math.floor(c)!=0&&(p("KeyframeTrack: Invalid value size in track.",this),b=!1);let d=this.times,e=this.values,f=d.length;0===f&&(p("KeyframeTrack: Track is empty.",this),b=!1);let g=null;for(let a=0;a!==f;a++){let c=d[a];if("number"==typeof c&&isNaN(c)){p("KeyframeTrack: Time is not a valid number.",this,a,c),b=!1;break}if(null!==g&&g>c){p("KeyframeTrack: Out of order keys.",this,a,c,g),b=!1;break}g=c}if(void 0!==e&&ArrayBuffer.isView(a=e)&&!(a instanceof DataView))for(let a=0,c=e.length;a!==c;++a){let c=e[a];if(isNaN(c)){p("KeyframeTrack: Value is not a valid number.",this,a,c),b=!1;break}}return b}optimize(){let a=this.times.slice(),b=this.values.slice(),c=this.getValueSize(),d=2302===this.getInterpolation(),e=a.length-1,f=1;for(let g=1;g<e;++g){let e=!1,h=a[g];if(h!==a[g+1]&&(1!==g||h!==a[0]))if(d)e=!0;else{let a=g*c,d=a-c,f=a+c;for(let g=0;g!==c;++g){let c=b[a+g];if(c!==b[d+g]||c!==b[f+g]){e=!0;break}}}if(e){if(g!==f){a[f]=a[g];let d=g*c,e=f*c;for(let a=0;a!==c;++a)b[e+a]=b[d+a]}++f}}if(e>0){a[f]=a[e];for(let a=e*c,d=f*c,g=0;g!==c;++g)b[d+g]=b[a+g];++f}return f!==a.length?(this.times=a.slice(0,f),this.values=b.slice(0,f*c)):(this.times=a,this.values=b),this}clone(){let a=this.times.slice(),b=this.values.slice(),c=new this.constructor(this.name,a,b);return c.createInterpolant=this.createInterpolant,dh(this.settings)&&(c.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),c}};function dq(a,b){for(let c=0,d=a.length;c!==d;c+=2)a[c]+=b}function dr(a,b){for(let c=0,d=a.length;c!==d;c+=2)a[c]*=b}dp.prototype.ValueTypeName="",dp.prototype.TimeBufferType=Float32Array,dp.prototype.ValueBufferType=Float32Array,dp.prototype.DefaultInterpolation=2301;var ds=class extends dp{constructor(a,b,c){super(a,b,c)}};ds.prototype.ValueTypeName="bool",ds.prototype.ValueBufferType=Array,ds.prototype.DefaultInterpolation=2300,ds.prototype.InterpolantFactoryMethodLinear=void 0,ds.prototype.InterpolantFactoryMethodSmooth=void 0,(class extends dp{constructor(a,b,c,d){super(a,b,c,d)}}).prototype.ValueTypeName="color",(class extends dp{constructor(a,b,c,d){super(a,b,c,d)}}).prototype.ValueTypeName="number";var dt=class extends di{constructor(a,b,c,d){super(a,b,c,d)}interpolate_(a,b,c,d){let e=this.resultBuffer,f=this.sampleValues,g=this.valueSize,h=(c-b)/(d-b),i=a*g;for(let a=i+g;i!==a;i+=4)G.slerpFlat(e,0,f,i-g,f,i,h);return e}},du=class extends dp{constructor(a,b,c,d){super(a,b,c,d)}InterpolantFactoryMethodLinear(a){return new dt(this.times,this.values,this.getValueSize(),a)}};du.prototype.ValueTypeName="quaternion",du.prototype.InterpolantFactoryMethodSmooth=void 0;var dv=class extends dp{constructor(a,b,c){super(a,b,c)}};dv.prototype.ValueTypeName="string",dv.prototype.ValueBufferType=Array,dv.prototype.DefaultInterpolation=2300,dv.prototype.InterpolantFactoryMethodLinear=void 0,dv.prototype.InterpolantFactoryMethodSmooth=void 0,(class extends dp{constructor(a,b,c,d){super(a,b,c,d)}}).prototype.ValueTypeName="vector";new class{constructor(a,b,c){let d=this,e=!1,f=0,g=0,h,i=[];this.onStart=void 0,this.onLoad=a,this.onProgress=b,this.onError=c,this._abortController=null,this.itemStart=function(a){g++,!1===e&&void 0!==d.onStart&&d.onStart(a,f,g),e=!0},this.itemEnd=function(a){f++,void 0!==d.onProgress&&d.onProgress(a,f,g),f===g&&(e=!1,void 0!==d.onLoad&&d.onLoad())},this.itemError=function(a){void 0!==d.onError&&d.onError(a)},this.resolveURL=function(a){return a=a.normalize("NFC"),h?h(a):a},this.setURLModifier=function(a){return h=a,this},this.addHandler=function(a,b){return i.push(a,b),this},this.removeHandler=function(a){let b=i.indexOf(a);return -1!==b&&i.splice(b,2),this},this.getHandler=function(a){for(let b=0,c=i.length;b<c;b+=2){let c=i[b],d=i[b+1];if(c.global&&(c.lastIndex=0),c.test(a))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}};var dw=class extends aD{static registerNode(a){this.prototype._lightNode=a}constructor(a,b=1){super(),this.isLight=!0,this.type="Light",this.color=new aL(a),this.intensity=b}copy(a,b){return super.copy(a,b),this.color.copy(a.color),this.intensity=a.intensity,this}toJSON(a){let b=super.toJSON(a);return b.object.color=this.color.getHex(),b.object.intensity=this.intensity,b}},dx=class extends dw{constructor(a,b,c){super(a,c),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(aD.DEFAULT_UP),this.updateMatrix(),this.groundColor=new aL(b)}copy(a,b){return super.copy(a,b),this.groundColor.copy(a.groundColor),this}toJSON(a){let b=super.toJSON(a);return b.object.groundColor=this.groundColor.getHex(),b}},dy=new ac,dz=new H,dA=new H,dB=class{constructor(a){this.camera=a,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ac,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new b8,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new Z(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(a){let b=this.camera;dz.setFromMatrixPosition(a.matrixWorld),b.position.copy(dz),dA.setFromMatrixPosition(a.target.matrixWorld),b.lookAt(dA),b.updateMatrixWorld(),this._updateMatrix(b,this.matrix,this._frustum)}_updateMatrix(a,b,c,d){dy.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),c.setFromProjectionMatrix(dy,a.coordinateSystem,a.reversedDepth);let e=this._frameExtents,f=d?d.z/e.x:1,g=d?d.w/e.y:1,h=d?d.x/e.x:0,i=d?d.y/e.y:0;2001===a.coordinateSystem||a.reversedDepth?b.set(.5*f,0,0,.5*f+h,0,.5*g,0,.5*g+i,0,0,1,0,0,0,0,1):b.set(.5*f,0,0,.5*f+h,0,.5*g,0,.5*g+i,0,0,.5,.5,0,0,0,1),b.multiply(dy)}getViewport(a){return this._viewports[a]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(a){return this.camera=a.camera.clone(),this.intensity=a.intensity,this.bias=a.bias,this.radius=a.radius,this.autoUpdate=a.autoUpdate,this.needsUpdate=a.needsUpdate,this.normalBias=a.normalBias,this.blurSamples=a.blurSamples,this.mapSize.copy(a.mapSize),this.mapType=a.mapType,this.biasNode=a.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let a={};return a.intensity=this.intensity,a.bias=this.bias,a.normalBias=this.normalBias,a.radius=this.radius,a.blurSamples=this.blurSamples,a.mapSize=this.mapSize.toArray(),a.mapType=this.mapType,a.camera=this.camera.toJSON(!1).object,delete a.camera.matrix,a}},dC=new H,dD=new G,dE=new H,dF=class extends aD{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ac,this.projectionMatrix=new ac,this.projectionMatrixInverse=new ac,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(a,b){return super.copy(a,b),this.matrixWorldInverse.copy(a.matrixWorldInverse),this.projectionMatrix.copy(a.projectionMatrix),this.projectionMatrixInverse.copy(a.projectionMatrixInverse),this.coordinateSystem=a.coordinateSystem,this}getWorldDirection(a){return super.getWorldDirection(a).negate()}updateMatrixWorld(a){super.updateMatrixWorld(a),this.matrixWorld.decompose(dC,dD,dE),1===dE.x&&1===dE.y&&1===dE.z?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dC,dD,dE.set(1,1,1)).invert()}updateWorldMatrix(a,b,c=!1){super.updateWorldMatrix(a,b,c),this.matrixWorld.decompose(dC,dD,dE),1===dE.x&&1===dE.y&&1===dE.z?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dC,dD,dE.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dG=new H,dH=new F,dI=new F,dJ=class extends dF{constructor(a=50,b=1,c=.1,d=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=a,this.zoom=1,this.near=c,this.far=d,this.focus=10,this.aspect=b,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(a,b){return super.copy(a,b),this.fov=a.fov,this.zoom=a.zoom,this.near=a.near,this.far=a.far,this.focus=a.focus,this.aspect=a.aspect,this.view=null===a.view?null:Object.assign({},a.view),this.filmGauge=a.filmGauge,this.filmOffset=a.filmOffset,this}setFocalLength(a){let b=.5*this.getFilmHeight()/a;this.fov=2*w*Math.atan(b),this.updateProjectionMatrix()}getFocalLength(){let a=Math.tan(.5*v*this.fov);return .5*this.getFilmHeight()/a}getEffectiveFOV(){return 2*w*Math.atan(Math.tan(.5*v*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(a,b,c){dG.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),b.set(dG.x,dG.y).multiplyScalar(-a/dG.z),dG.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),c.set(dG.x,dG.y).multiplyScalar(-a/dG.z)}getViewSize(a,b){return this.getViewBounds(a,dH,dI),b.subVectors(dI,dH)}setViewOffset(a,b,c,d,e,f){this.aspect=a/b,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=a,this.view.fullHeight=b,this.view.offsetX=c,this.view.offsetY=d,this.view.width=e,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let a=this.near,b=a*Math.tan(.5*v*this.fov)/this.zoom,c=2*b,d=this.aspect*c,e=-.5*d,f=this.view;if(null!==this.view&&this.view.enabled){let a=f.fullWidth,g=f.fullHeight;e+=f.offsetX*d/a,b-=f.offsetY*c/g,d*=f.width/a,c*=f.height/g}let g=this.filmOffset;0!==g&&(e+=a*g/this.getFilmWidth()),this.projectionMatrix.makePerspective(e,e+d,b,b-c,a,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(a){let b=super.toJSON(a);return b.object.fov=this.fov,b.object.zoom=this.zoom,b.object.near=this.near,b.object.far=this.far,b.object.focus=this.focus,b.object.aspect=this.aspect,null!==this.view&&(b.object.view=Object.assign({},this.view)),b.object.filmGauge=this.filmGauge,b.object.filmOffset=this.filmOffset,b}},dK=class extends dF{constructor(a=-1,b=1,c=1,d=-1,e=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=a,this.right=b,this.top=c,this.bottom=d,this.near=e,this.far=f,this.updateProjectionMatrix()}copy(a,b){return super.copy(a,b),this.left=a.left,this.right=a.right,this.top=a.top,this.bottom=a.bottom,this.near=a.near,this.far=a.far,this.zoom=a.zoom,this.view=null===a.view?null:Object.assign({},a.view),this}setViewOffset(a,b,c,d,e,f){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=a,this.view.fullHeight=b,this.view.offsetX=c,this.view.offsetY=d,this.view.width=e,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let a=(this.right-this.left)/(2*this.zoom),b=(this.top-this.bottom)/(2*this.zoom),c=(this.right+this.left)/2,d=(this.top+this.bottom)/2,e=c-a,f=c+a,g=d+b,h=d-b;if(null!==this.view&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,b=(this.top-this.bottom)/this.view.fullHeight/this.zoom;e+=a*this.view.offsetX,f=e+a*this.view.width,g-=b*this.view.offsetY,h=g-b*this.view.height}this.projectionMatrix.makeOrthographic(e,f,g,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(a){let b=super.toJSON(a);return b.object.zoom=this.zoom,b.object.left=this.left,b.object.right=this.right,b.object.top=this.top,b.object.bottom=this.bottom,b.object.near=this.near,b.object.far=this.far,null!==this.view&&(b.object.view=Object.assign({},this.view)),b}},dL=class extends dB{constructor(){super(new dK(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dM=class extends dw{constructor(a,b){super(a,b),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(aD.DEFAULT_UP),this.updateMatrix(),this.target=new aD,this.shadow=new dL}dispose(){super.dispose(),this.shadow.dispose()}copy(a){return super.copy(a),this.target=a.target.clone(),this.shadow=a.shadow.clone(),this}toJSON(a){let b=super.toJSON(a);return b.object.shadow=this.shadow.toJSON(),b.object.target=this.target.uuid,b}},dN=class extends aD{constructor(a,b,c){super(),this.type="CubeCamera",this.renderTarget=c,this.coordinateSystem=null,this.activeMipmapLevel=0;let d=new dJ(-90,1,a,b);d.layers=this.layers,this.add(d);let e=new dJ(-90,1,a,b);e.layers=this.layers,this.add(e);let f=new dJ(-90,1,a,b);f.layers=this.layers,this.add(f);let g=new dJ(-90,1,a,b);g.layers=this.layers,this.add(g);let h=new dJ(-90,1,a,b);h.layers=this.layers,this.add(h);let i=new dJ(-90,1,a,b);i.layers=this.layers,this.add(i)}updateCoordinateSystem(){let a=this.coordinateSystem,b=this.children.concat(),[c,d,e,f,g,h]=b;for(let a of b)this.remove(a);if(2e3===a)c.up.set(0,1,0),c.lookAt(1,0,0),d.up.set(0,1,0),d.lookAt(-1,0,0),e.up.set(0,0,-1),e.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),g.up.set(0,1,0),g.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(2001===a)c.up.set(0,-1,0),c.lookAt(-1,0,0),d.up.set(0,-1,0),d.lookAt(1,0,0),e.up.set(0,0,1),e.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),g.up.set(0,-1,0),g.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+a);for(let a of b)this.add(a),a.updateMatrixWorld()}update(a,b){null===this.parent&&this.updateMatrixWorld();let{renderTarget:c,activeMipmapLevel:d}=this;this.coordinateSystem!==a.coordinateSystem&&(this.coordinateSystem=a.coordinateSystem,this.updateCoordinateSystem());let[e,f,g,h,i,j]=this.children,k=a.getRenderTarget(),l=a.getActiveCubeFace(),m=a.getActiveMipmapLevel(),n=a.xr.enabled;a.xr.enabled=!1;let o=c.texture.mipmapsAutoUpdate;c.texture.mipmapsAutoUpdate=!1;let p=!1;p=!0===a.isWebGLRenderer?a.state.buffers.depth.getReversed():a.reversedDepthBuffer,a.setRenderTarget(c,0,d),p&&!1===a.autoClear&&a.clearDepth(),a.render(b,e),a.setRenderTarget(c,1,d),p&&!1===a.autoClear&&a.clearDepth(),a.render(b,f),a.setRenderTarget(c,2,d),p&&!1===a.autoClear&&a.clearDepth(),a.render(b,g),a.setRenderTarget(c,3,d),p&&!1===a.autoClear&&a.clearDepth(),a.render(b,h),a.setRenderTarget(c,4,d),p&&!1===a.autoClear&&a.clearDepth(),a.render(b,i),c.texture.mipmapsAutoUpdate=o,a.setRenderTarget(c,5,d),p&&!1===a.autoClear&&a.clearDepth(),a.render(b,j),a.setRenderTarget(k,l,m),a.xr.enabled=n,c.texture.needsPMREMUpdate=!0}},dO=class extends dJ{constructor(a=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=a,this.perCameraFrustumCulled=!1}},dP="\\[\\]\\.:\\/",dQ=RegExp("["+dP+"]","g"),dR="[^"+dP+"]",dS="[^"+dP.replace("\\.","")+"]",dT=RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",dR)+/(WCOD+)?/.source.replace("WCOD",dS)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dR)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dR)+"$"),dU=["material","materials","bones","map"],dV=class{constructor(a,b,c){let d=c||dW.parseTrackName(b);this._targetGroup=a,this._bindings=a.subscribe_(b,d)}getValue(a,b){this.bind();let c=this._targetGroup.nCachedObjects_,d=this._bindings[c];void 0!==d&&d.getValue(a,b)}setValue(a,b){let c=this._bindings;for(let d=this._targetGroup.nCachedObjects_,e=c.length;d!==e;++d)c[d].setValue(a,b)}bind(){let a=this._bindings;for(let b=this._targetGroup.nCachedObjects_,c=a.length;b!==c;++b)a[b].bind()}unbind(){let a=this._bindings;for(let b=this._targetGroup.nCachedObjects_,c=a.length;b!==c;++b)a[b].unbind()}},dW=class a{constructor(b,c,d){this.path=c,this.parsedPath=d||a.parseTrackName(c),this.node=a.findNode(b,this.parsedPath.nodeName),this.rootNode=b,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(b,c,d){return b&&b.isAnimationObjectGroup?new a.Composite(b,c,d):new a(b,c,d)}static sanitizeNodeName(a){return a.replace(/\s/g,"_").replace(dQ,"")}static parseTrackName(a){let b=dT.exec(a);if(null===b)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+a);let c={nodeName:b[2],objectName:b[3],objectIndex:b[4],propertyName:b[5],propertyIndex:b[6]},d=c.nodeName&&c.nodeName.lastIndexOf(".");if(void 0!==d&&-1!==d){let a=c.nodeName.substring(d+1);-1!==dU.indexOf(a)&&(c.nodeName=c.nodeName.substring(0,d),c.objectName=a)}if(null===c.propertyName||0===c.propertyName.length)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+a);return c}static findNode(a,b){if(void 0===b||""===b||"."===b||-1===b||b===a.name||b===a.uuid)return a;if(a.skeleton){let c=a.skeleton.getBoneByName(b);if(void 0!==c)return c}if(a.children){let c=function(a){for(let d=0;d<a.length;d++){let e=a[d];if(e.name===b||e.uuid===b)return e;let f=c(e.children);if(f)return f}return null},d=c(a.children);if(d)return d}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(a,b){a[b]=this.targetObject[this.propertyName]}_getValue_array(a,b){let c=this.resolvedProperty;for(let d=0,e=c.length;d!==e;++d)a[b++]=c[d]}_getValue_arrayElement(a,b){a[b]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(a,b){this.resolvedProperty.toArray(a,b)}_setValue_direct(a,b){this.targetObject[this.propertyName]=a[b]}_setValue_direct_setNeedsUpdate(a,b){this.targetObject[this.propertyName]=a[b],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(a,b){this.targetObject[this.propertyName]=a[b],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(a,b){let c=this.resolvedProperty;for(let d=0,e=c.length;d!==e;++d)c[d]=a[b++]}_setValue_array_setNeedsUpdate(a,b){let c=this.resolvedProperty;for(let d=0,e=c.length;d!==e;++d)c[d]=a[b++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(a,b){let c=this.resolvedProperty;for(let d=0,e=c.length;d!==e;++d)c[d]=a[b++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(a,b){this.resolvedProperty[this.propertyIndex]=a[b]}_setValue_arrayElement_setNeedsUpdate(a,b){this.resolvedProperty[this.propertyIndex]=a[b],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(a,b){this.resolvedProperty[this.propertyIndex]=a[b],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(a,b){this.resolvedProperty.fromArray(a,b)}_setValue_fromArray_setNeedsUpdate(a,b){this.resolvedProperty.fromArray(a,b),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(a,b){this.resolvedProperty.fromArray(a,b),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(a,b){this.bind(),this.getValue(a,b)}_setValue_unbound(a,b){this.bind(),this.setValue(a,b)}bind(){let b=this.node,c=this.parsedPath,d=c.objectName,e=c.propertyName,f=c.propertyIndex;if(b||(b=a.findNode(this.rootNode,c.nodeName),this.node=b),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!b)return void o("PropertyBinding: No target node found for track: "+this.path+".");if(d){let a=c.objectIndex;switch(d){case"materials":if(!b.material)return void p("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!b.material.materials)return void p("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);b=b.material.materials;break;case"bones":if(!b.skeleton)return void p("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);b=b.skeleton.bones;for(let c=0;c<b.length;c++)if(b[c].name===a){a=c;break}break;case"map":if("map"in b){b=b.map;break}if(!b.material)return void p("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!b.material.map)return void p("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);b=b.material.map;break;default:if(void 0===b[d])return void p("PropertyBinding: Can not bind to objectName of node undefined.",this);b=b[d]}if(void 0!==a){if(void 0===b[a])return void p("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,b);b=b[a]}}let g=b[e];if(void 0===g)return void p("PropertyBinding: Trying to update property for track: "+c.nodeName+"."+e+" but it wasn't found.",b);let h=this.Versioning.None;this.targetObject=b,!0===b.isMaterial?h=this.Versioning.NeedsUpdate:!0===b.isObject3D&&(h=this.Versioning.MatrixWorldNeedsUpdate);let i=this.BindingType.Direct;if(void 0!==f){if("morphTargetInfluences"===e){if(!b.geometry)return void p("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!b.geometry.morphAttributes)return void p("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==b.morphTargetDictionary[f]&&(f=b.morphTargetDictionary[f])}i=this.BindingType.ArrayElement,this.resolvedProperty=g,this.propertyIndex=f}else void 0!==g.fromArray&&void 0!==g.toArray?(i=this.BindingType.HasFromToArray,this.resolvedProperty=g):Array.isArray(g)?(i=this.BindingType.EntireArray,this.resolvedProperty=g):this.propertyName=e;this.getValue=this.GetterByBindingType[i],this.setValue=this.SetterByBindingTypeAndVersioning[i][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function dX(a,b,c,d){let e=function(a){switch(a){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}(d);switch(c){case 1021:return a*b;case 1028:case 1029:return a*b/e.components*e.byteLength;case 1030:case 1031:return a*b*2/e.components*e.byteLength;case 1022:return a*b*3/e.components*e.byteLength;case 1023:case 1033:return a*b*4/e.components*e.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((a+3)/4)*Math.floor((b+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((a+3)/4)*Math.floor((b+3)/4)*16;case 35841:case 35843:return Math.max(a,16)*Math.max(b,8)/4;case 35840:case 35842:return Math.max(a,8)*Math.max(b,8)/2;case 37809:return Math.floor((a+4)/5)*Math.floor((b+3)/4)*16;case 37810:return Math.floor((a+4)/5)*Math.floor((b+4)/5)*16;case 37811:return Math.floor((a+5)/6)*Math.floor((b+4)/5)*16;case 37812:return Math.floor((a+5)/6)*Math.floor((b+5)/6)*16;case 37813:return Math.floor((a+7)/8)*Math.floor((b+4)/5)*16;case 37814:return Math.floor((a+7)/8)*Math.floor((b+5)/6)*16;case 37815:return Math.floor((a+7)/8)*Math.floor((b+7)/8)*16;case 37816:return Math.floor((a+9)/10)*Math.floor((b+4)/5)*16;case 37817:return Math.floor((a+9)/10)*Math.floor((b+5)/6)*16;case 37818:return Math.floor((a+9)/10)*Math.floor((b+7)/8)*16;case 37819:return Math.floor((a+9)/10)*Math.floor((b+9)/10)*16;case 37820:return Math.floor((a+11)/12)*Math.floor((b+9)/10)*16;case 37821:return Math.floor((a+11)/12)*Math.floor((b+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(a/4)*Math.ceil(b/4)*16;case 36283:case 36284:return Math.ceil(a/4)*Math.ceil(b/4)*8}throw Error(`Unable to determine texture byte length for ${c} format.`)}function dY(){let a=null,b=!1,c=null,d=null;function e(b,f){d=a.requestAnimationFrame(e),c(b,f)}return{start:function(){!0!==b&&null!==c&&null!==a&&(d=a.requestAnimationFrame(e),b=!0)},stop:function(){null!==a&&a.cancelAnimationFrame(d),b=!1},setAnimationLoop:function(a){c=a},setContext:function(b){a=b}}}function dZ(a){let b=new WeakMap;return{get:function(a){return a.isInterleavedBufferAttribute&&(a=a.data),b.get(a)},remove:function(c){c.isInterleavedBufferAttribute&&(c=c.data);let d=b.get(c);d&&(a.deleteBuffer(d.buffer),b.delete(c))},update:function(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let a=b.get(c);(!a||a.version<c.version)&&b.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let e=b.get(c);if(void 0===e)b.set(c,function(b,c){let d,e=b.array,f=b.usage,g=e.byteLength,h=a.createBuffer();if(a.bindBuffer(c,h),a.bufferData(c,e,f),b.onUploadCallback(),e instanceof Float32Array)d=a.FLOAT;else if("u">typeof Float16Array&&e instanceof Float16Array)d=a.HALF_FLOAT;else if(e instanceof Uint16Array)d=b.isFloat16BufferAttribute?a.HALF_FLOAT:a.UNSIGNED_SHORT;else if(e instanceof Int16Array)d=a.SHORT;else if(e instanceof Uint32Array)d=a.UNSIGNED_INT;else if(e instanceof Int32Array)d=a.INT;else if(e instanceof Int8Array)d=a.BYTE;else if(e instanceof Uint8Array)d=a.UNSIGNED_BYTE;else if(e instanceof Uint8ClampedArray)d=a.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+e);return{buffer:h,type:d,bytesPerElement:e.BYTES_PER_ELEMENT,version:b.version,size:g}}(c,d));else if(e.version<c.version){if(e.size!==c.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(b,c,d){let e=c.array,f=c.updateRanges;if(a.bindBuffer(d,b),0===f.length)a.bufferSubData(d,0,e);else{f.sort((a,b)=>a.start-b.start);let b=0;for(let a=1;a<f.length;a++){let c=f[b],d=f[a];d.start<=c.start+c.count+1?c.count=Math.max(c.count,d.start+d.count-c.start):f[++b]=d}f.length=b+1;for(let b=0,c=f.length;b<c;b++){let c=f[b];a.bufferSubData(d,c.start*e.BYTES_PER_ELEMENT,e,c.start,c.count)}c.clearUpdateRanges()}c.onUploadCallback()})(e.buffer,c,d),e.version=c.version}}}}dW.Composite=dV,dW.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dW.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dW.prototype.GetterByBindingType=[dW.prototype._getValue_direct,dW.prototype._getValue_array,dW.prototype._getValue_arrayElement,dW.prototype._getValue_toArray],dW.prototype.SetterByBindingTypeAndVersioning=[[dW.prototype._setValue_direct,dW.prototype._setValue_direct_setNeedsUpdate,dW.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dW.prototype._setValue_array,dW.prototype._setValue_array_setNeedsUpdate,dW.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dW.prototype._setValue_arrayElement,dW.prototype._setValue_arrayElement_setNeedsUpdate,dW.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dW.prototype._setValue_fromArray,dW.prototype._setValue_fromArray_setNeedsUpdate,dW.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],(class{static{this.prototype.isMatrix2=!0}constructor(a,b,c,d){this.elements=[1,0,0,1],void 0!==a&&this.set(a,b,c,d)}identity(){return this.set(1,0,0,1),this}fromArray(a,b=0){for(let c=0;c<4;c++)this.elements[c]=a[c+b];return this}set(a,b,c,d){let e=this.elements;return e[0]=a,e[2]=b,e[1]=c,e[3]=d,this}}),"u">typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),window.__THREE__?o("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187";var d$={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},d_={common:{diffuse:{value:new aL(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new aL(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new aL(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new aL(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},d0={basic:{uniforms:c5([d_.common,d_.specularmap,d_.envmap,d_.aomap,d_.lightmap,d_.fog]),vertexShader:d$.meshbasic_vert,fragmentShader:d$.meshbasic_frag},lambert:{uniforms:c5([d_.common,d_.specularmap,d_.envmap,d_.aomap,d_.lightmap,d_.emissivemap,d_.bumpmap,d_.normalmap,d_.displacementmap,d_.fog,d_.lights,{emissive:{value:new aL(0)},envMapIntensity:{value:1}}]),vertexShader:d$.meshlambert_vert,fragmentShader:d$.meshlambert_frag},phong:{uniforms:c5([d_.common,d_.specularmap,d_.envmap,d_.aomap,d_.lightmap,d_.emissivemap,d_.bumpmap,d_.normalmap,d_.displacementmap,d_.fog,d_.lights,{emissive:{value:new aL(0)},specular:{value:new aL(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d$.meshphong_vert,fragmentShader:d$.meshphong_frag},standard:{uniforms:c5([d_.common,d_.envmap,d_.aomap,d_.lightmap,d_.emissivemap,d_.bumpmap,d_.normalmap,d_.displacementmap,d_.roughnessmap,d_.metalnessmap,d_.fog,d_.lights,{emissive:{value:new aL(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d$.meshphysical_vert,fragmentShader:d$.meshphysical_frag},toon:{uniforms:c5([d_.common,d_.aomap,d_.lightmap,d_.emissivemap,d_.bumpmap,d_.normalmap,d_.displacementmap,d_.gradientmap,d_.fog,d_.lights,{emissive:{value:new aL(0)}}]),vertexShader:d$.meshtoon_vert,fragmentShader:d$.meshtoon_frag},matcap:{uniforms:c5([d_.common,d_.bumpmap,d_.normalmap,d_.displacementmap,d_.fog,{matcap:{value:null}}]),vertexShader:d$.meshmatcap_vert,fragmentShader:d$.meshmatcap_frag},points:{uniforms:c5([d_.points,d_.fog]),vertexShader:d$.points_vert,fragmentShader:d$.points_frag},dashed:{uniforms:c5([d_.common,d_.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d$.linedashed_vert,fragmentShader:d$.linedashed_frag},depth:{uniforms:c5([d_.common,d_.displacementmap]),vertexShader:d$.depth_vert,fragmentShader:d$.depth_frag},normal:{uniforms:c5([d_.common,d_.bumpmap,d_.normalmap,d_.displacementmap,{opacity:{value:1}}]),vertexShader:d$.meshnormal_vert,fragmentShader:d$.meshnormal_frag},sprite:{uniforms:c5([d_.sprite,d_.fog]),vertexShader:d$.sprite_vert,fragmentShader:d$.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d$.background_vert,fragmentShader:d$.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:d$.backgroundCube_vert,fragmentShader:d$.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d$.cube_vert,fragmentShader:d$.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d$.equirect_vert,fragmentShader:d$.equirect_frag},distance:{uniforms:c5([d_.common,d_.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:d$.distance_vert,fragmentShader:d$.distance_frag},shadow:{uniforms:c5([d_.lights,d_.fog,{color:{value:new aL(0)},opacity:{value:1}}]),vertexShader:d$.shadow_vert,fragmentShader:d$.shadow_frag}};d0.physical={uniforms:c5([d0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new aL(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new aL(0)},specularColor:{value:new aL(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:d$.meshphysical_vert,fragmentShader:d$.meshphysical_frag};var d1={r:0,b:0,g:0},d2=new ac,d3=new K;function d4(a,b,c,d,e,f){let g=new aL(0),h=+(!0!==e),j,k,l=null,m=0,n=null;function o(a){let c=!0===a.isScene?a.background:null;if(c&&c.isTexture){let d=a.backgroundBlurriness>0;c=b.get(c,d)}return c}function p(b,d){b.getRGB(d1,c7(a)),c.buffers.color.setClear(d1.r,d1.g,d1.b,d,f)}return{getClearColor:function(){return g},setClearColor:function(a,b=1){g.set(a),p(g,h=b)},getClearAlpha:function(){return h},setClearAlpha:function(a){p(g,h=a)},render:function(b){let d=!1,e=o(b);null===e?p(g,h):e&&e.isColor&&(p(e,1),d=!0);let i=a.xr.getEnvironmentBlendMode();"additive"===i?c.buffers.color.setClear(0,0,0,1,f):"alpha-blend"===i&&c.buffers.color.setClear(0,0,0,0,f),(a.autoClear||d)&&(c.buffers.depth.setTest(!0),c.buffers.depth.setMask(!0),c.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))},addToRenderList:function(b,c){let e=o(c);e&&e.isCubeTexture?(void 0===k&&((k=new bV(new cg(1,1,1),new da({name:"BackgroundCubeMaterial",uniforms:c4(d0.backgroundCube.uniforms),vertexShader:d0.backgroundCube.vertexShader,fragmentShader:d0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1}))).geometry.deleteAttribute("normal"),k.geometry.deleteAttribute("uv"),k.onBeforeRender=function(a,b,c){this.matrixWorld.copyPosition(c.matrixWorld)},Object.defineProperty(k.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),d.update(k)),k.material.uniforms.envMap.value=e,k.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,k.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,k.material.uniforms.backgroundRotation.value.setFromMatrix4(d2.makeRotationFromEuler(c.backgroundRotation)).transpose(),!1===e.isRenderTargetTexture&&k.material.uniforms.backgroundRotation.value.premultiply(d3),k.material.toneMapped=O.getTransfer(e.colorSpace)!==i,(l!==e||m!==e.version||n!==a.toneMapping)&&(k.material.needsUpdate=!0,l=e,m=e.version,n=a.toneMapping),k.layers.enableAll(),b.unshift(k,k.geometry,k.material,0,0,null)):e&&e.isTexture&&(void 0===j&&((j=new bV(new c0(2,2),new da({name:"BackgroundMaterial",uniforms:c4(d0.background.uniforms),vertexShader:d0.background.vertexShader,fragmentShader:d0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1}))).geometry.deleteAttribute("normal"),Object.defineProperty(j.material,"map",{get:function(){return this.uniforms.t2D.value}}),d.update(j)),j.material.uniforms.t2D.value=e,j.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,j.material.toneMapped=O.getTransfer(e.colorSpace)!==i,!0===e.matrixAutoUpdate&&e.updateMatrix(),j.material.uniforms.uvTransform.value.copy(e.matrix),(l!==e||m!==e.version||n!==a.toneMapping)&&(j.material.needsUpdate=!0,l=e,m=e.version,n=a.toneMapping),j.layers.enableAll(),b.unshift(j,j.geometry,j.material,0,0,null))},dispose:function(){void 0!==k&&(k.geometry.dispose(),k.material.dispose(),k=void 0),void 0!==j&&(j.geometry.dispose(),j.material.dispose(),j=void 0)}}}function d5(a,b){let c=a.getParameter(a.MAX_VERTEX_ATTRIBS),d={},e=j(null),f=e,g=!1;function h(b){return a.bindVertexArray(b)}function i(b){return a.deleteVertexArray(b)}function j(a){let b=[],d=[],e=[];for(let a=0;a<c;a++)b[a]=0,d[a]=0,e[a]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:d,attributeDivisors:e,object:a,attributes:{},index:null}}function k(){let a=f.newAttributes;for(let b=0,c=a.length;b<c;b++)a[b]=0}function l(a){m(a,0)}function m(b,c){let d=f.newAttributes,e=f.enabledAttributes,g=f.attributeDivisors;d[b]=1,0===e[b]&&(a.enableVertexAttribArray(b),e[b]=1),g[b]!==c&&(a.vertexAttribDivisor(b,c),g[b]=c)}function n(){let b=f.newAttributes,c=f.enabledAttributes;for(let d=0,e=c.length;d<e;d++)c[d]!==b[d]&&(a.disableVertexAttribArray(d),c[d]=0)}function o(b,c,d,e,f,g,h){!0===h?a.vertexAttribIPointer(b,c,d,f,g):a.vertexAttribPointer(b,c,d,e,f,g)}function p(){q(),g=!0,f!==e&&h((f=e).object)}function q(){e.geometry=null,e.program=null,e.wireframe=!1}return{setup:function(c,e,i,p,q){var r,s,t;let u,v,w,x,y,z,A=!1,B=(r=c,s=p,t=i,u=!0===e.wireframe,void 0===(v=d[s.id])&&(v={},d[s.id]=v),void 0===(x=v[w=!0===r.isInstancedMesh?r.id:0])&&(x={},v[w]=x),void 0===(y=x[t.id])&&(y={},x[t.id]=y),void 0===(z=y[u])&&(z=j(a.createVertexArray()),y[u]=z),z);f!==B&&h((f=B).object),(A=function(a,b,c,d){let e=f.attributes,g=b.attributes,h=0,i=c.getAttributes();for(let b in i)if(i[b].location>=0){let c=e[b],d=g[b];if(void 0===d&&("instanceMatrix"===b&&a.instanceMatrix&&(d=a.instanceMatrix),"instanceColor"===b&&a.instanceColor&&(d=a.instanceColor)),void 0===c||c.attribute!==d||d&&c.data!==d.data)return!0;h++}return f.attributesNum!==h||f.index!==d}(c,p,i,q))&&function(a,b,c,d){let e={},g=b.attributes,h=0,i=c.getAttributes();for(let b in i)if(i[b].location>=0){let c=g[b];void 0===c&&("instanceMatrix"===b&&a.instanceMatrix&&(c=a.instanceMatrix),"instanceColor"===b&&a.instanceColor&&(c=a.instanceColor));let d={};d.attribute=c,c&&c.data&&(d.data=c.data),e[b]=d,h++}f.attributes=e,f.attributesNum=h,f.index=d}(c,p,i,q),null!==q&&b.update(q,a.ELEMENT_ARRAY_BUFFER),(A||g)&&(g=!1,function(c,d,e,f){k();let g=f.attributes,h=e.getAttributes(),i=d.defaultAttributeValues;for(let d in h){let e=h[d];if(e.location>=0){let h=g[d];if(void 0===h&&("instanceMatrix"===d&&c.instanceMatrix&&(h=c.instanceMatrix),"instanceColor"===d&&c.instanceColor&&(h=c.instanceColor)),void 0!==h){let d=h.normalized,g=h.itemSize,i=b.get(h);if(void 0===i)continue;let j=i.buffer,k=i.type,n=i.bytesPerElement,p=k===a.INT||k===a.UNSIGNED_INT||1013===h.gpuType;if(h.isInterleavedBufferAttribute){let b=h.data,i=!0===b.isInterleavedBuffer?b.stride:b.itemSize,q=h.offset;if(b.isInstancedInterleavedBuffer||b.isInstancedBufferAttribute){for(let a=0;a<e.locationSize;a++)m(e.location+a,b.meshPerAttribute);!0!==c.isInstancedMesh&&void 0===f._maxInstanceCount&&(f._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let a=0;a<e.locationSize;a++)l(e.location+a);a.bindBuffer(a.ARRAY_BUFFER,j);for(let a=0;a<e.locationSize;a++)o(e.location+a,g/e.locationSize,k,d,i*n,(q+g/e.locationSize*a)*n,p)}else{if(h.isInstancedBufferAttribute){for(let a=0;a<e.locationSize;a++)m(e.location+a,h.meshPerAttribute);!0!==c.isInstancedMesh&&void 0===f._maxInstanceCount&&(f._maxInstanceCount=h.meshPerAttribute*h.count)}else for(let a=0;a<e.locationSize;a++)l(e.location+a);a.bindBuffer(a.ARRAY_BUFFER,j);for(let a=0;a<e.locationSize;a++)o(e.location+a,g/e.locationSize,k,d,g*n,g/e.locationSize*a*n,p)}}else if(void 0!==i){let b=i[d];if(void 0!==b)switch(b.length){case 2:a.vertexAttrib2fv(e.location,b);break;case 3:a.vertexAttrib3fv(e.location,b);break;case 4:a.vertexAttrib4fv(e.location,b);break;default:a.vertexAttrib1fv(e.location,b)}}}}n()}(c,e,i,p),null!==q&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,b.get(q).buffer))},reset:p,resetDefaultState:q,dispose:function(){for(let a in p(),d){let b=d[a];for(let a in b){let c=b[a];for(let a in c){let b=c[a];for(let a in b)i(b[a].object),delete b[a];delete c[a]}}delete d[a]}},releaseStatesOfGeometry:function(a){if(void 0===d[a.id])return;let b=d[a.id];for(let a in b){let c=b[a];for(let a in c){let b=c[a];for(let a in b)i(b[a].object),delete b[a];delete c[a]}}delete d[a.id]},releaseStatesOfObject:function(a){for(let b in d){let c=d[b],e=!0===a.isInstancedMesh?a.id:0,f=c[e];if(void 0!==f){for(let a in f){let b=f[a];for(let a in b)i(b[a].object),delete b[a];delete f[a]}delete c[e],0===Object.keys(c).length&&delete d[b]}}},releaseStatesOfProgram:function(a){for(let b in d){let c=d[b];for(let b in c){let d=c[b];if(void 0===d[a.id])continue;let e=d[a.id];for(let a in e)i(e[a].object),delete e[a];delete d[a.id]}}},initAttributes:k,enableAttribute:l,disableUnusedAttributes:n}}function d6(a,b,c){let d;this.setMode=function(a){d=a},this.render=function(b,e){a.drawArrays(d,b,e),c.update(e,d,1)},this.renderInstances=function(b,e,f){0!==f&&(a.drawArraysInstanced(d,b,e,f),c.update(e,d,f))},this.renderMultiDraw=function(a,e,f){if(0===f)return;b.get("WEBGL_multi_draw").multiDrawArraysWEBGL(d,a,0,e,0,f);let g=0;for(let a=0;a<f;a++)g+=e[a];c.update(g,d,1)}}function d7(a,b,c,d){let e;function f(b){if("highp"===b){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return"mediump"===b&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=void 0!==c.precision?c.precision:"highp",h=f(g);h!==g&&(o("WebGLRenderer:",g,"not supported, using",h,"instead."),g=h);let i=!0===c.reversedDepthBuffer&&b.has("EXT_clip_control"),j=!0===c.logarithmicDepthBuffer&&!1===i;return!0===c.reversedDepthBuffer&&!1===i&&o("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),!0===c.logarithmicDepthBuffer&&!0===i&&o("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(void 0!==e)return e;if(!0===b.has("EXT_texture_filter_anisotropic")){let c=b.get("EXT_texture_filter_anisotropic");e=a.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else e=0;return e},getMaxPrecision:f,textureFormatReadable:function(b){return 1023===b||d.convert(b)===a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(c){let e=1016===c&&(b.has("EXT_color_buffer_half_float")||b.has("EXT_color_buffer_float"));return!(1009!==c&&1015!==c&&!e&&d.convert(c)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))},precision:g,logarithmicDepthBuffer:j,reversedDepthBuffer:i,maxTextures:a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:a.getParameter(a.MAX_TEXTURE_SIZE),maxCubemapSize:a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:a.getParameter(a.MAX_VERTEX_ATTRIBS),maxVertexUniforms:a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:a.getParameter(a.MAX_VARYING_VECTORS),maxFragmentUniforms:a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:a.getParameter(a.MAX_SAMPLES),samples:a.getParameter(a.SAMPLES)}}function d8(a){let b=this,c=null,d=0,e=!1,f=!1,g=new bB,h=new K,i={value:null,needsUpdate:!1};function j(a,c,d,e){let f=null!==a?a.length:0,j=null;if(0!==f){if(j=i.value,!0!==e||null===j){let b=d+4*f,e=c.matrixWorldInverse;h.getNormalMatrix(e),(null===j||j.length<b)&&(j=new Float32Array(b));for(let b=0,c=d;b!==f;++b,c+=4)g.copy(a[b]).applyMatrix4(e,h),g.normal.toArray(j,c),j[c+3]=g.constant}i.value=j,i.needsUpdate=!0}return b.numPlanes=f,b.numIntersection=0,j}this.uniform=i,this.numPlanes=0,this.numIntersection=0,this.init=function(a,b){let c=0!==a.length||b||0!==d||e;return e=b,d=a.length,c},this.beginShadows=function(){f=!0,j(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(a,b){c=j(a,b,0)},this.setState=function(g,h,k){let l=g.clippingPlanes,m=g.clipIntersection,n=g.clipShadows,o=a.get(g);if(e&&null!==l&&0!==l.length&&(!f||n)){let a=f?0:d,b=4*a,e=o.clippingState||null;i.value=e,e=j(l,h,b,k);for(let a=0;a!==b;++a)e[a]=c[a];o.clippingState=e,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=a}else f?j(null):(i.value!==c&&(i.value=c,i.needsUpdate=d>0),b.numPlanes=d,b.numIntersection=0)}}d3.set(-1,0,0,0,1,0,0,0,1);var d9=class extends _{constructor(a=1,b={}){super(a,a,b),this.isWebGLCubeRenderTarget=!0;let c={width:a,height:a,depth:1};this.texture=new cb([c,c,c,c,c,c]),this._setTextureOptions(b),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(a,b){this.texture.type=b.type,this.texture.colorSpace=b.colorSpace,this.texture.generateMipmaps=b.generateMipmaps,this.texture.minFilter=b.minFilter,this.texture.magFilter=b.magFilter;let c={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},d=new cg(5,5,5),e=new da({name:"CubemapFromEquirect",uniforms:c4(c.uniforms),vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,side:1,blending:0});e.uniforms.tEquirect.value=b;let f=new bV(d,e),g=b.minFilter;return 1008===b.minFilter&&(b.minFilter=1006),new dN(1,10,this).update(a,f),b.minFilter=g,f.geometry.dispose(),f.material.dispose(),this}clear(a,b=!0,c=!0,d=!0){let e=a.getRenderTarget();for(let e=0;e<6;e++)a.setRenderTarget(this,e),a.clear(b,c,d);a.setRenderTarget(e)}},ea=new H,eb=new aL,ec=class a{constructor(a){this._renderer=a,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dN(1,10,null),this._boxMesh=new bV(new cg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(a,b=0,c=.1,d=100,e={}){let{size:f=256,position:g=ea}=e,h=this._renderer;this._setSize(f);let i=this._allocateTarget(),j=this._getSourceTarget(!0);b>0&&(j.texture.mipmapsAutoUpdate=!1);let k=h.autoClear,l=h.autoClearColor,m=h.autoClearDepth,n=h.autoClearStencil,o=a.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,null===o&&(a.background=h.getClearColor(eb));let p=new dN(c,d,j);return p.position.copy(g),p.update(h,a),h.autoClear=k,h.autoClearColor=l,h.autoClearDepth=m,h.autoClearStencil=n,a.background=o,b>0&&(j.texture.mipmapsAutoUpdate=!0,this._blur(i,b)),this._applyPMREM(i),i}fromEquirectangular(a,b=null){return this._fromTexture(a,b)}fromCubemap(a,b=null){return this._fromTexture(a,b)}compileCubemapShader(){null===this._cubemapMaterial&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){null===this._equirectMaterial&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){null!==this._sourceTarget&&this._sourceTarget.dispose(),null!==this._cubemapMaterial&&this._cubemapMaterial.dispose(),null!==this._equirectMaterial&&this._equirectMaterial.dispose(),null!==this._blurMaterial&&this._blurMaterial.dispose(),null!==this._ggxMaterial&&this._ggxMaterial.dispose(),null!==this._integrationMaterial&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(a,b){return b>0?1-Math.sqrt(1-a/b):0}_setSize(a){this._cubeSize=Math.max(256,B(a))}_fromTexture(a,b){301===a.mapping||302===a.mapping?this._setSize(0===a.image.length?256:a.image[0].width||a.image[0].image.width):this._setSize(a.image.width/4);let c=b||this._allocateTarget();return this._textureToCubemap(a),this._applyPMREM(c),c}_allocateTarget(){let a=this._cubeSize,b=ed(a,!1,!1),c=Math.log2(a)-3;for(let d=0;d<=c;d++)b.texture.mipmaps.push({width:a>>d,height:a>>d});return b.texture.name="PMREM",b.texture.isPMREMTexture=!0,b}_getSourceTarget(a=!1){let b=this._cubeSize,c=this._sourceTarget;return(null===c||c.width!==b||a&&!1===c.depthBuffer)&&(null!==c&&c.dispose(),this._sourceTarget=ed(b,!0,a)),this._sourceTarget}_compileMaterial(a){this._boxMesh.material=a,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(a,b,c){let d=this._boxMesh,e=this._cubeCamera;d.material=c,e.renderTarget=a,e.activeMipmapLevel=b;let f=a.width>>b;a.viewport.set(0,0,f,f),e.update(this._renderer,d),a.viewport.set(0,0,a.width,a.height)}_textureToCubemap(a){let b;301===a.mapping||302===a.mapping?(null===this._cubemapMaterial&&(this._cubemapMaterial=eg()),(b=this._cubemapMaterial).uniforms.flipEnvMap.value=!1===a.isRenderTargetTexture?-1:1):(null===this._equirectMaterial&&(this._equirectMaterial=ef()),b=this._equirectMaterial),b.uniforms.envMap.value=a,this._renderCube(this._getSourceTarget(),0,b)}_applyPMREM(b){null===this._ggxMaterial&&(this._ggxMaterial=ee("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`),this._integrationMaterial=ee("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`));let c=this._cubeSize,d=b.texture.mipmaps.length-1,e=this._ggxMaterial.uniforms;e.envMap.value=this._sourceTarget.texture;let f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(c/16);for(let g=0;g<=d;g++){let h=a.lodToRoughness(g,d);if(g>d-3)f.roughness.value=h,this._renderCube(b,g,this._integrationMaterial);else{let a=h>0?Math.log2(c)+.5*Math.log2(6/(256*Math.pow(h,4)))+.5:0;e.roughness.value=h,e.lodBias.value=a,this._renderCube(b,g,this._ggxMaterial)}}}_blur(a,b){null===this._blurMaterial&&(this._blurMaterial=ee("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`));let c=this._blurMaterial,d=c.uniforms,e=this._sourceTarget;d.sigma.value=Math.min(b,Math.PI)/Math.SQRT2,d.envMap.value=e.texture,this._renderCube(a,0,c),d.envMap.value=a.texture,this._renderCube(e,0,c)}};function ed(a,b,c){return new d9(a,{minFilter:1008,generateMipmaps:b,type:1016,colorSpace:g,depthBuffer:c})}function ee(a,b,c){return new da({name:a,uniforms:b,vertexShader:d$.cube_vert,fragmentShader:c,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ef(){return ee("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eg(){return ee("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eh(a){let b=new WeakMap,c=new WeakMap,d=null;function e(a,b){return 303===b?a.mapping=301:304===b&&(a.mapping=302),a}function f(a){let c=a.target;c.removeEventListener("dispose",f);let d=b.get(c);void 0!==d&&(b.delete(c),d.dispose())}function g(a){let b=a.target;b.removeEventListener("dispose",g);let d=c.get(b);void 0!==d&&(c.delete(b),d.dispose())}return{get:function(h,i=!1){return null==h?null:i?function(b){if(b&&b.isTexture&&!0!==b.isPMREMTexture){let e=b.mapping,f=303===e||304===e,h=301===e||302===e;if(f||h){let e=c.get(b),i=void 0!==e?e.texture.pmremVersion:0;if(b.isRenderTargetTexture&&b.pmremVersion!==i)return null===d&&(d=new ec(a)),(e=f?d.fromEquirectangular(b,e):d.fromCubemap(b,e)).texture.pmremVersion=b.pmremVersion,c.set(b,e),e.texture;if(void 0!==e)return e.texture;{let i=b.image;return f&&i&&i.height>0||h&&i&&function(a){let b=0;for(let c=0;c<6;c++)void 0!==a[c]&&b++;return 6===b}(i)?(null===d&&(d=new ec(a)),(e=f?d.fromEquirectangular(b):d.fromCubemap(b)).texture.pmremVersion=b.pmremVersion,c.set(b,e),b.addEventListener("dispose",g),e.texture):null}}}return b}(h):function(c){if(c&&c.isTexture){let d=c.mapping;if(303===d||304===d)if(b.has(c))return e(b.get(c).texture,c.mapping);else{let d=c.image;if(!d||!(d.height>0))return null;{let g=new d9(d.height);return g.fromEquirectangularTexture(a,c),b.set(c,g),c.addEventListener("dispose",f),e(g.texture,c.mapping)}}}return c}(h)},dispose:function(){b=new WeakMap,c=new WeakMap,null!==d&&(d.dispose(),d=null)}}}function ei(a){let b={};function c(c){if(void 0!==b[c])return b[c];let d=a.getExtension(c);return b[c]=d,d}return{has:function(a){return null!==c(a)},init:function(){c("EXT_color_buffer_float"),c("WEBGL_clip_cull_distance"),c("OES_texture_float_linear"),c("EXT_color_buffer_half_float"),c("WEBGL_multisampled_render_to_texture"),c("WEBGL_render_shared_exponent")},get:function(a){let b=c(a);return null===b&&q("WebGLRenderer: "+a+" extension not supported."),b}}}function ej(a,b,c,d){let e={},f=new WeakMap,g=new FinalizationRegistry(a=>delete e[a]);function h(a){i(a.target)}function i(a){for(let c in null!==a.index&&b.remove(a.index),a.attributes)b.remove(a.attributes[c]);a.removeEventListener("dispose",h),delete e[a.id],g.unregister(a);let i=f.get(a);i&&(b.remove(i),f.delete(a)),d.releaseStatesOfGeometry(a),!0===a.isInstancedBufferGeometry&&delete a._maxInstanceCount,c.memory.geometries--}function j(a){let c=a.index,d=a.attributes.position,e=0;if(void 0===d)return;let g=null!==c?c.array.length:d.array.length/3-1,h=new(d.count>=65535?bk:bj)(6*Math.ceil(g/3),1),i=h.array;if(null!==c){let a=c.array;e=c.version;for(let b=0,c=0;b<g;b+=3){let d=a[b+0],e=a[b+1],f=a[b+2];i[c++]=d,i[c++]=e,i[c++]=e,i[c++]=f,i[c++]=f,i[c++]=d}}else{e=d.version;for(let a=0,b=0;a<g;a+=3){let c=a+0,d=a+1,e=a+2;i[b++]=c,i[b++]=d,i[b++]=d,i[b++]=e,i[b++]=e,i[b++]=c}}h.version=e;let j=f.get(a);j&&b.remove(j),f.set(a,h)}return{get:function(a,b){return void 0!==e[b.id]||(b.addEventListener("dispose",h),e[b.id]=new WeakRef(b),g.register(b,b.id,b),c.memory.geometries++),b},update:function(c){let d=c.attributes;for(let c in d)b.update(d[c],a.ARRAY_BUFFER)},getWireframeAttribute:function(a){let b=f.get(a);if(b){let c=a.index;null!==c&&b.version<c.version&&j(a)}else j(a);return f.get(a)},dispose:function(){for(let a in e){let b=e[a].deref();void 0!==b&&i(b)}}}}function ek(a,b,c){let d,e,f;this.setMode=function(a){d=a},this.setIndex=function(a){e=a.type,f=a.bytesPerElement},this.render=function(b,g){a.drawElements(d,g,e,b*f),c.update(g,d,1)},this.renderInstances=function(b,g,h){0!==h&&(a.drawElementsInstanced(d,g,e,b*f,h),c.update(g,d,h))},this.renderMultiDraw=function(a,f,g){if(0===g)return;b.get("WEBGL_multi_draw").multiDrawElementsWEBGL(d,f,0,e,a,0,g);let h=0;for(let a=0;a<g;a++)h+=f[a];c.update(h,d,1)}}function el(a){let b={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:b,programs:null,autoReset:!0,reset:function(){b.calls=0,b.triangles=0,b.points=0,b.lines=0},update:function(c,d,e){switch(b.calls++,d){case a.TRIANGLES:b.triangles+=c/3*e;break;case a.LINES:b.lines+=c/2*e;break;case a.LINE_STRIP:b.lines+=e*(c-1);break;case a.LINE_LOOP:b.lines+=e*c;break;case a.POINTS:b.points+=e*c;break;default:p("WebGLInfo: Unknown draw mode:",d)}}}}function em(a,b,c){let d=new WeakMap,e=new Z;return{update:function(f,g,h){let i=f.morphTargetInfluences,j=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,k=void 0!==j?j.length:0,l=d.get(g);if(void 0===l||l.count!==k){let a=function(){r.dispose(),d.delete(g),g.removeEventListener("dispose",a)};void 0!==l&&l.texture.dispose();let c=void 0!==g.morphAttributes.position,f=void 0!==g.morphAttributes.normal,h=void 0!==g.morphAttributes.color,i=g.morphAttributes.position||[],j=g.morphAttributes.normal||[],m=g.morphAttributes.color||[],n=0;!0===c&&(n=1),!0===f&&(n=2),!0===h&&(n=3);let o=g.attributes.position.count*n,p=1;o>b.maxTextureSize&&(p=Math.ceil(o/b.maxTextureSize),o=b.maxTextureSize);let q=new Float32Array(o*p*4*k),r=new aa(q,o,p,k);r.type=1015,r.needsUpdate=!0;let s=4*n;for(let a=0;a<k;a++){let b=i[a],d=j[a],g=m[a],k=o*p*4*a;for(let a=0;a<b.count;a++){let i=a*s;!0===c&&(e.fromBufferAttribute(b,a),q[k+i+0]=e.x,q[k+i+1]=e.y,q[k+i+2]=e.z,q[k+i+3]=0),!0===f&&(e.fromBufferAttribute(d,a),q[k+i+4]=e.x,q[k+i+5]=e.y,q[k+i+6]=e.z,q[k+i+7]=0),!0===h&&(e.fromBufferAttribute(g,a),q[k+i+8]=e.x,q[k+i+9]=e.y,q[k+i+10]=e.z,q[k+i+11]=4===g.itemSize?e.w:1)}}l={count:k,texture:r,size:new F(o,p)},d.set(g,l),g.addEventListener("dispose",a)}if(!0===f.isInstancedMesh&&null!==f.morphTexture)h.getUniforms().setValue(a,"morphTexture",f.morphTexture,c);else{let b=0;for(let a=0;a<i.length;a++)b+=i[a];let c=g.morphTargetsRelative?1:1-b;h.getUniforms().setValue(a,"morphTargetBaseInfluence",c),h.getUniforms().setValue(a,"morphTargetInfluences",i)}h.getUniforms().setValue(a,"morphTargetsTexture",l.texture,c),h.getUniforms().setValue(a,"morphTargetsTextureSize",l.size)}}}function en(a,b,c,d,e){let f=new WeakMap;function g(a){let b=a.target;b.removeEventListener("dispose",g),d.releaseStatesOfObject(b),c.remove(b.instanceMatrix),null!==b.instanceColor&&c.remove(b.instanceColor)}return{update:function(d){let h=e.render.frame,i=d.geometry,j=b.get(d,i);if(f.get(j)!==h&&(b.update(j),f.set(j,h)),d.isInstancedMesh&&(!1===d.hasEventListener("dispose",g)&&d.addEventListener("dispose",g),f.get(d)!==h&&(c.update(d.instanceMatrix,a.ARRAY_BUFFER),null!==d.instanceColor&&c.update(d.instanceColor,a.ARRAY_BUFFER),f.set(d,h))),d.isSkinnedMesh){let a=d.skeleton;f.get(a)!==h&&(a.update(),f.set(a,h))}return j},dispose:function(){f=new WeakMap}}}var eo={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function ep(a,b,c,d,e,f){let g=new _(b,c,{type:a,depthBuffer:e,stencilBuffer:f,samples:4*!!d,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,j=null,k=null,l=new bx;l.setAttribute("position",new bl([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new bl([0,2,0,0,2,0],2));let m=new db({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),n=new bV(l,m),o=new dK(-1,1,1,-1,0,1),p=null,q=null,r=!1,s,t=null,u=[],v=!1;this.setSize=function(a,b){g.setSize(a,b),null!==h&&h.setSize(a,b),null!==j&&j.setSize(a,b);for(let c=0;c<u.length;c++){let d=u[c];d.setSize&&d.setSize(a,b)}},this.setEffects=function(a){v=(u=a).length>0&&!0===u[0].isRenderPass;let b=g.width,c=g.height;u.length>0&&null===h&&(h=new _(b,c,{type:1016,depthBuffer:!1,stencilBuffer:!1}),j=new _(b,c,{type:1016,depthBuffer:!1,stencilBuffer:!1}));let d=!0===e&&u.some(a=>!0===a.needsDepthTexture);d!==(null!==g.depthTexture)&&(!0===d&&null===k&&(k=new cd(b,c),!0===f&&(k.format=1027,k.type=1020)),g.dispose(),g.depthTexture=d?k:null,g.resolveDepthBuffer=d,g.storeMultisampledDepthBuffer=d);for(let a=0;a<u.length;a++){let e=u[a];e.setSize&&e.setSize(b,c),d&&!0===e.needsDepthTexture&&e.setDepthTexture&&e.setDepthTexture(k)}},this.begin=function(a,b){if(r||0===a.toneMapping&&0===u.length)return!1;if(t=b,null!==b){let a=b.width,c=b.height;(g.width!==a||g.height!==c)&&this.setSize(a,c)}return!1===v&&a.setRenderTarget(g),s=a.toneMapping,a.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(a,b){a.toneMapping=s,r=!0;let c=g,d=h;for(let e=0;e<u.length;e++){let f=u[e];!1!==f.enabled&&(f.render(a,d,c,b),!1!==f.needsSwap&&(c=d,d=d===h?j:h))}if(p!==a.outputColorSpace||q!==a.toneMapping){p=a.outputColorSpace,q=a.toneMapping,m.defines={},O.getTransfer(p)===i&&(m.defines.SRGB_TRANSFER="");let b=eo[q];b&&(m.defines[b]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=c.texture,a.setRenderTarget(t),a.render(n,o),t=null,r=!1},this.isCompositing=function(){return r},this.dispose=function(){g.dispose(),null!==h&&h.dispose(),null!==j&&j.dispose(),l.dispose(),m.dispose()}}var eq=new Y,er=new cd(1,1),es=new ce(1),et=new aa,eu=new ab,ev=new cb,ew=[],ex=[],ey=new Float32Array(16),ez=new Float32Array(9),eA=new Float32Array(4);function eB(a,b,c){let d=a[0];if(d<=0||d>0)return a;let e=b*c,f=ew[e];if(void 0===f&&(f=new Float32Array(e),ew[e]=f),0!==b){d.toArray(f,0);for(let d=1,e=0;d!==b;++d)e+=c,a[d].toArray(f,e)}return f}function eC(a,b){if(a.length!==b.length)return!1;for(let c=0,d=a.length;c<d;c++)if(a[c]!==b[c])return!1;return!0}function eD(a,b){for(let c=0,d=b.length;c<d;c++)a[c]=b[c]}function eE(a,b){let c=ex[b];void 0===c&&(c=new Int32Array(b),ex[b]=c);for(let d=0;d!==b;++d)c[d]=a.allocateTextureUnit();return c}function eF(a,b){let c=this.cache;c[0]!==b&&(a.uniform1f(this.addr,b),c[0]=b)}function eG(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y)&&(a.uniform2f(this.addr,b.x,b.y),c[0]=b.x,c[1]=b.y);else{if(eC(c,b))return;a.uniform2fv(this.addr,b),eD(c,b)}}function eH(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y||c[2]!==b.z)&&(a.uniform3f(this.addr,b.x,b.y,b.z),c[0]=b.x,c[1]=b.y,c[2]=b.z);else if(void 0!==b.r)(c[0]!==b.r||c[1]!==b.g||c[2]!==b.b)&&(a.uniform3f(this.addr,b.r,b.g,b.b),c[0]=b.r,c[1]=b.g,c[2]=b.b);else{if(eC(c,b))return;a.uniform3fv(this.addr,b),eD(c,b)}}function eI(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y||c[2]!==b.z||c[3]!==b.w)&&(a.uniform4f(this.addr,b.x,b.y,b.z,b.w),c[0]=b.x,c[1]=b.y,c[2]=b.z,c[3]=b.w);else{if(eC(c,b))return;a.uniform4fv(this.addr,b),eD(c,b)}}function eJ(a,b){let c=this.cache,d=b.elements;if(void 0===d){if(eC(c,b))return;a.uniformMatrix2fv(this.addr,!1,b),eD(c,b)}else{if(eC(c,d))return;eA.set(d),a.uniformMatrix2fv(this.addr,!1,eA),eD(c,d)}}function eK(a,b){let c=this.cache,d=b.elements;if(void 0===d){if(eC(c,b))return;a.uniformMatrix3fv(this.addr,!1,b),eD(c,b)}else{if(eC(c,d))return;ez.set(d),a.uniformMatrix3fv(this.addr,!1,ez),eD(c,d)}}function eL(a,b){let c=this.cache,d=b.elements;if(void 0===d){if(eC(c,b))return;a.uniformMatrix4fv(this.addr,!1,b),eD(c,b)}else{if(eC(c,d))return;ey.set(d),a.uniformMatrix4fv(this.addr,!1,ey),eD(c,d)}}function eM(a,b){let c=this.cache;c[0]!==b&&(a.uniform1i(this.addr,b),c[0]=b)}function eN(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y)&&(a.uniform2i(this.addr,b.x,b.y),c[0]=b.x,c[1]=b.y);else{if(eC(c,b))return;a.uniform2iv(this.addr,b),eD(c,b)}}function eO(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y||c[2]!==b.z)&&(a.uniform3i(this.addr,b.x,b.y,b.z),c[0]=b.x,c[1]=b.y,c[2]=b.z);else{if(eC(c,b))return;a.uniform3iv(this.addr,b),eD(c,b)}}function eP(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y||c[2]!==b.z||c[3]!==b.w)&&(a.uniform4i(this.addr,b.x,b.y,b.z,b.w),c[0]=b.x,c[1]=b.y,c[2]=b.z,c[3]=b.w);else{if(eC(c,b))return;a.uniform4iv(this.addr,b),eD(c,b)}}function eQ(a,b){let c=this.cache;c[0]!==b&&(a.uniform1ui(this.addr,b),c[0]=b)}function eR(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y)&&(a.uniform2ui(this.addr,b.x,b.y),c[0]=b.x,c[1]=b.y);else{if(eC(c,b))return;a.uniform2uiv(this.addr,b),eD(c,b)}}function eS(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y||c[2]!==b.z)&&(a.uniform3ui(this.addr,b.x,b.y,b.z),c[0]=b.x,c[1]=b.y,c[2]=b.z);else{if(eC(c,b))return;a.uniform3uiv(this.addr,b),eD(c,b)}}function eT(a,b){let c=this.cache;if(void 0!==b.x)(c[0]!==b.x||c[1]!==b.y||c[2]!==b.z||c[3]!==b.w)&&(a.uniform4ui(this.addr,b.x,b.y,b.z,b.w),c[0]=b.x,c[1]=b.y,c[2]=b.z,c[3]=b.w);else{if(eC(c,b))return;a.uniform4uiv(this.addr,b),eD(c,b)}}function eU(a){return 0===a.version&&(a.compareFunction=519,a.needsUpdate=!0),a}function eV(a,b,c){let d,e=this.cache,f=c.allocateTextureUnit();e[0]!==f&&(a.uniform1i(this.addr,f),e[0]=f),d=this.type===a.SAMPLER_2D_SHADOW?eU(er):eq,c.setTexture2D(b||d,f)}function eW(a,b,c){let d=this.cache,e=c.allocateTextureUnit();d[0]!==e&&(a.uniform1i(this.addr,e),d[0]=e),c.setTexture3D(b||eu,e)}function eX(a,b,c){let d,e=this.cache,f=c.allocateTextureUnit();e[0]!==f&&(a.uniform1i(this.addr,f),e[0]=f),d=this.type===a.SAMPLER_CUBE_SHADOW?eU(es):ev,c.setTextureCube(b||d,f)}function eY(a,b,c){let d=this.cache,e=c.allocateTextureUnit();d[0]!==e&&(a.uniform1i(this.addr,e),d[0]=e),c.setTexture2DArray(b||et,e)}function eZ(a,b){a.uniform1fv(this.addr,b)}function e$(a,b){let c=eB(b,this.size,2);a.uniform2fv(this.addr,c)}function e_(a,b){let c=eB(b,this.size,3);a.uniform3fv(this.addr,c)}function e0(a,b){let c=eB(b,this.size,4);a.uniform4fv(this.addr,c)}function e1(a,b){let c=eB(b,this.size,4);a.uniformMatrix2fv(this.addr,!1,c)}function e2(a,b){let c=eB(b,this.size,9);a.uniformMatrix3fv(this.addr,!1,c)}function e3(a,b){let c=eB(b,this.size,16);a.uniformMatrix4fv(this.addr,!1,c)}function e4(a,b){a.uniform1iv(this.addr,b)}function e5(a,b){a.uniform2iv(this.addr,b)}function e6(a,b){a.uniform3iv(this.addr,b)}function e7(a,b){a.uniform4iv(this.addr,b)}function e8(a,b){a.uniform1uiv(this.addr,b)}function e9(a,b){a.uniform2uiv(this.addr,b)}function fa(a,b){a.uniform3uiv(this.addr,b)}function fb(a,b){a.uniform4uiv(this.addr,b)}function fc(a,b,c){let d,e=this.cache,f=b.length,g=eE(c,f);eC(e,g)||(a.uniform1iv(this.addr,g),eD(e,g)),d=this.type===a.SAMPLER_2D_SHADOW?eU(er):eq;for(let a=0;a!==f;++a)c.setTexture2D(b[a]||d,g[a])}function fd(a,b,c){let d=this.cache,e=b.length,f=eE(c,e);eC(d,f)||(a.uniform1iv(this.addr,f),eD(d,f));for(let a=0;a!==e;++a)c.setTexture3D(b[a]||eu,f[a])}function fe(a,b,c){let d,e=this.cache,f=b.length,g=eE(c,f);eC(e,g)||(a.uniform1iv(this.addr,g),eD(e,g)),d=this.type===a.SAMPLER_CUBE_SHADOW?eU(es):ev;for(let a=0;a!==f;++a)c.setTextureCube(b[a]||d,g[a])}function ff(a,b,c){let d=this.cache,e=b.length,f=eE(c,e);eC(d,f)||(a.uniform1iv(this.addr,f),eD(d,f));for(let a=0;a!==e;++a)c.setTexture2DArray(b[a]||et,f[a])}var fg=class{constructor(a,b,c){this.id=a,this.addr=c,this.cache=[],this.type=b.type,this.setValue=function(a){switch(a){case 5126:return eF;case 35664:return eG;case 35665:return eH;case 35666:return eI;case 35674:return eJ;case 35675:return eK;case 35676:return eL;case 5124:case 35670:return eM;case 35667:case 35671:return eN;case 35668:case 35672:return eO;case 35669:case 35673:return eP;case 5125:return eQ;case 36294:return eR;case 36295:return eS;case 36296:return eT;case 35678:case 36198:case 36298:case 36306:case 35682:return eV;case 35679:case 36299:case 36307:return eW;case 35680:case 36300:case 36308:case 36293:return eX;case 36289:case 36303:case 36311:case 36292:return eY}}(b.type)}},fh=class{constructor(a,b,c){this.id=a,this.addr=c,this.cache=[],this.type=b.type,this.size=b.size,this.setValue=function(a){switch(a){case 5126:return eZ;case 35664:return e$;case 35665:return e_;case 35666:return e0;case 35674:return e1;case 35675:return e2;case 35676:return e3;case 5124:case 35670:return e4;case 35667:case 35671:return e5;case 35668:case 35672:return e6;case 35669:case 35673:return e7;case 5125:return e8;case 36294:return e9;case 36295:return fa;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return fc;case 35679:case 36299:case 36307:return fd;case 35680:case 36300:case 36308:case 36293:return fe;case 36289:case 36303:case 36311:case 36292:return ff}}(b.type)}},fi=class{constructor(a){this.id=a,this.seq=[],this.map={}}setValue(a,b,c){let d=this.seq;for(let e=0,f=d.length;e!==f;++e){let f=d[e];f.setValue(a,b[f.id],c)}}},fj=/(\w+)(\])?(\[|\.)?/g;function fk(a,b){a.seq.push(b),a.map[b.id]=b}var fl=class{constructor(a,b){this.seq=[],this.map={};let c=a.getProgramParameter(b,a.ACTIVE_UNIFORMS);for(let d=0;d<c;++d){let c=a.getActiveUniform(b,d),e=a.getUniformLocation(b,c.name);!function(a,b,c){let d=a.name,e=d.length;for(fj.lastIndex=0;;){let f=fj.exec(d),g=fj.lastIndex,h=f[1],i="]"===f[2],j=f[3];if(i&&(h|=0),void 0===j||"["===j&&g+2===e){fk(c,void 0===j?new fg(h,a,b):new fh(h,a,b));break}{let a=c.map[h];void 0===a&&fk(c,a=new fi(h)),c=a}}}(c,e,this)}let d=[],e=[];for(let b of this.seq)b.type===a.SAMPLER_2D_SHADOW||b.type===a.SAMPLER_CUBE_SHADOW||b.type===a.SAMPLER_2D_ARRAY_SHADOW?d.push(b):e.push(b);d.length>0&&(this.seq=d.concat(e))}setValue(a,b,c,d){let e=this.map[b];void 0!==e&&e.setValue(a,c,d)}setOptional(a,b,c){let d=b[c];void 0!==d&&this.setValue(a,c,d)}static upload(a,b,c,d){for(let e=0,f=b.length;e!==f;++e){let f=b[e],g=c[f.id];!1!==g.needsUpdate&&f.setValue(a,g.value,d)}}static seqWithValue(a,b){let c=[];for(let d=0,e=a.length;d!==e;++d){let e=a[d];e.id in b&&c.push(e)}return c}};function fm(a,b,c){let d=a.createShader(b);return a.shaderSource(d,c),a.compileShader(d),d}var fn=0,fo=new K;function fp(a,b,c){let d=a.getShaderParameter(b,a.COMPILE_STATUS),e=(a.getShaderInfoLog(b)||"").trim();if(d&&""===e)return"";let f=/ERROR: 0:(\d+)/.exec(e);if(!f)return e;{let d=parseInt(f[1]);return c.toUpperCase()+`

`+e+`

`+function(a,b){let c=a.split(`
`),d=[],e=Math.max(b-6,0),f=Math.min(b+6,c.length);for(let a=e;a<f;a++){let e=a+1;d.push(`${e===b?">":" "} ${e}: ${c[a]}`)}return d.join(`
`)}(a.getShaderSource(b),d)}}var fq={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"},fr=new H;function fs(a){return""!==a}function ft(a,b){let c=b.numSpotLightShadows+b.numSpotLightMaps-b.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,b.numSunLights).replace(/NUM_DIR_LIGHTS/g,b.numDirLights).replace(/NUM_SPOT_LIGHTS/g,b.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,b.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,c).replace(/NUM_RECT_AREA_LIGHTS/g,b.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,b.numPointLights).replace(/NUM_HEMI_LIGHTS/g,b.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,b.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,b.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,b.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,b.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,b.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,b.numLightProbeGrids)}function fu(a,b){return a.replace(/NUM_CLIPPING_PLANES/g,b.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,b.numClippingPlanes-b.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fw(a){return a.replace(fv,fx)}function fx(a,b){let c=d$[b];if(void 0===c)throw Error("THREE.WebGLProgram: Can not resolve #include <"+b+">");return fw(c)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fz(a){return a.replace(fy,fA)}function fA(a,b,c,d){let e="";for(let a=parseInt(b);a<parseInt(c);a++)e+=d.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return e}function fB(a){let b=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return"highp"===a.precision?b+=`
#define HIGH_PRECISION`:"mediump"===a.precision?b+=`
#define MEDIUM_PRECISION`:"lowp"===a.precision&&(b+=`
#define LOW_PRECISION`),b}var fC={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"},fD={302:"ENVMAP_MODE_REFRACTION"},fE={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function fF(a,b,c,d){var e,f;let g,k,l,m,n,q,r,s=a.getContext(),t=c.defines,u=c.vertexShader,v=c.fragmentShader,w=fC[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC",x=!0===c.envMapPMREM?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=!1===c.envMap?"ENVMAP_MODE_REFLECTION":fD[c.envMapMode]||"ENVMAP_MODE_REFLECTION",z=!1===c.envMap?"ENVMAP_BLENDING_NONE":fE[c.combine]||"ENVMAP_BLENDING_NONE",A=[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`),B=function(a){let b=[];for(let c in a){let d=a[c];!1!==d&&b.push("#define "+c+" "+d)}return b.join(`
`)}(t),C=s.createProgram(),D,E,F=c.glslVersion?"#version "+c.glslVersion+`
`:"";c.isRawShaderMaterial?((D=["#define SHADER_TYPE "+c.shaderType,"#define SHADER_NAME "+c.shaderName,B].filter(fs).join(`
`)).length>0&&(D+=`
`),(E=["#define SHADER_TYPE "+c.shaderType,"#define SHADER_NAME "+c.shaderName,B].filter(fs).join(`
`)).length>0&&(E+=`
`)):(D=[fB(c),"#define SHADER_TYPE "+c.shaderType,"#define SHADER_NAME "+c.shaderName,B,c.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",c.batching?"#define USE_BATCHING":"",c.batchingColor?"#define USE_BATCHING_COLOR":"",c.instancing?"#define USE_INSTANCING":"",c.instancingColor?"#define USE_INSTANCING_COLOR":"",c.instancingMorph?"#define USE_INSTANCING_MORPH":"",c.useFog&&c.fog?"#define USE_FOG":"",c.useFog&&c.fogExp2?"#define FOG_EXP2":"",c.map?"#define USE_MAP":"",c.envMap?"#define USE_ENVMAP":"",c.envMap?"#define "+y:"",c.lightMap?"#define USE_LIGHTMAP":"",c.aoMap?"#define USE_AOMAP":"",c.bumpMap?"#define USE_BUMPMAP":"",c.normalMap?"#define USE_NORMALMAP":"",c.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",c.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",c.displacementMap?"#define USE_DISPLACEMENTMAP":"",c.emissiveMap?"#define USE_EMISSIVEMAP":"",c.anisotropy?"#define USE_ANISOTROPY":"",c.anisotropyMap?"#define USE_ANISOTROPYMAP":"",c.clearcoatMap?"#define USE_CLEARCOATMAP":"",c.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",c.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",c.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",c.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",c.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",c.specularMap?"#define USE_SPECULARMAP":"",c.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",c.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",c.roughnessMap?"#define USE_ROUGHNESSMAP":"",c.metalnessMap?"#define USE_METALNESSMAP":"",c.alphaMap?"#define USE_ALPHAMAP":"",c.alphaHash?"#define USE_ALPHAHASH":"",c.transmission?"#define USE_TRANSMISSION":"",c.transmissionMap?"#define USE_TRANSMISSIONMAP":"",c.thicknessMap?"#define USE_THICKNESSMAP":"",c.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",c.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",c.mapUv?"#define MAP_UV "+c.mapUv:"",c.alphaMapUv?"#define ALPHAMAP_UV "+c.alphaMapUv:"",c.lightMapUv?"#define LIGHTMAP_UV "+c.lightMapUv:"",c.aoMapUv?"#define AOMAP_UV "+c.aoMapUv:"",c.emissiveMapUv?"#define EMISSIVEMAP_UV "+c.emissiveMapUv:"",c.bumpMapUv?"#define BUMPMAP_UV "+c.bumpMapUv:"",c.normalMapUv?"#define NORMALMAP_UV "+c.normalMapUv:"",c.displacementMapUv?"#define DISPLACEMENTMAP_UV "+c.displacementMapUv:"",c.metalnessMapUv?"#define METALNESSMAP_UV "+c.metalnessMapUv:"",c.roughnessMapUv?"#define ROUGHNESSMAP_UV "+c.roughnessMapUv:"",c.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+c.anisotropyMapUv:"",c.clearcoatMapUv?"#define CLEARCOATMAP_UV "+c.clearcoatMapUv:"",c.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+c.clearcoatNormalMapUv:"",c.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+c.clearcoatRoughnessMapUv:"",c.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+c.diffuseRoughnessMapUv:"",c.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+c.iridescenceMapUv:"",c.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+c.iridescenceThicknessMapUv:"",c.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+c.sheenColorMapUv:"",c.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+c.sheenRoughnessMapUv:"",c.specularMapUv?"#define SPECULARMAP_UV "+c.specularMapUv:"",c.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+c.specularColorMapUv:"",c.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+c.specularIntensityMapUv:"",c.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+c.transmissionMapUv:"",c.thicknessMapUv?"#define THICKNESSMAP_UV "+c.thicknessMapUv:"",c.vertexTangents&&!1===c.flatShading?"#define USE_TANGENT":"",c.vertexNormals?"#define HAS_NORMAL":"",c.vertexColors?"#define USE_COLOR":"",c.vertexAlphas?"#define USE_COLOR_ALPHA":"",c.vertexUv1s?"#define USE_UV1":"",c.vertexUv2s?"#define USE_UV2":"",c.vertexUv3s?"#define USE_UV3":"",c.pointsUvs?"#define USE_POINTS_UV":"",c.flatShading?"#define FLAT_SHADED":"",c.skinning?"#define USE_SKINNING":"",c.morphTargets?"#define USE_MORPHTARGETS":"",c.morphNormals&&!1===c.flatShading?"#define USE_MORPHNORMALS":"",c.morphColors?"#define USE_MORPHCOLORS":"",c.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+c.morphTextureStride:"",c.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+c.morphTargetsCount:"",c.doubleSided?"#define DOUBLE_SIDED":"",c.flipSided?"#define FLIP_SIDED":"",c.shadowMapEnabled?"#define USE_SHADOWMAP":"",c.shadowMapEnabled?"#define "+w:"",c.sizeAttenuation?"#define USE_SIZEATTENUATION":"",c.numLightProbes>0?"#define USE_LIGHT_PROBES":"",c.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",c.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),E=[fB(c),"#define SHADER_TYPE "+c.shaderType,"#define SHADER_NAME "+c.shaderName,B,c.useFog&&c.fog?"#define USE_FOG":"",c.useFog&&c.fogExp2?"#define FOG_EXP2":"",c.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",c.map?"#define USE_MAP":"",c.matcap?"#define USE_MATCAP":"",c.envMap?"#define USE_ENVMAP":"",c.envMap?"#define "+x:"",c.envMap?"#define "+y:"",c.envMap?"#define "+z:"",c.envMapPMREM?"#define ENVMAP_MAX_LOD "+c.envMapMaxLod+".0":"",c.envMapPMREM?"#define ENVMAP_SIZE "+c.envMapSize+".0":"",c.lightMap?"#define USE_LIGHTMAP":"",c.aoMap?"#define USE_AOMAP":"",c.bumpMap?"#define USE_BUMPMAP":"",c.normalMap?"#define USE_NORMALMAP":"",c.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",c.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",c.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",c.emissiveMap?"#define USE_EMISSIVEMAP":"",c.anisotropy?"#define USE_ANISOTROPY":"",c.anisotropyMap?"#define USE_ANISOTROPYMAP":"",c.clearcoat?"#define USE_CLEARCOAT":"",c.clearcoatMap?"#define USE_CLEARCOATMAP":"",c.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",c.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",c.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",c.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",c.dispersion?"#define USE_DISPERSION":"",c.retroreflection?"#define USE_RETROREFLECTION":"",c.iridescence?"#define USE_IRIDESCENCE":"",c.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",c.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",c.specularMap?"#define USE_SPECULARMAP":"",c.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",c.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",c.roughnessMap?"#define USE_ROUGHNESSMAP":"",c.metalnessMap?"#define USE_METALNESSMAP":"",c.alphaMap?"#define USE_ALPHAMAP":"",c.alphaTest?"#define USE_ALPHATEST":"",c.alphaHash?"#define USE_ALPHAHASH":"",c.sheen?"#define USE_SHEEN":"",c.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",c.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",c.transmission?"#define USE_TRANSMISSION":"",c.transmissionMap?"#define USE_TRANSMISSIONMAP":"",c.thicknessMap?"#define USE_THICKNESSMAP":"",c.vertexTangents&&!1===c.flatShading?"#define USE_TANGENT":"",c.vertexColors||c.instancingColor?"#define USE_COLOR":"",c.vertexAlphas||c.batchingColor?"#define USE_COLOR_ALPHA":"",c.vertexUv1s?"#define USE_UV1":"",c.vertexUv2s?"#define USE_UV2":"",c.vertexUv3s?"#define USE_UV3":"",c.pointsUvs?"#define USE_POINTS_UV":"",c.gradientMap?"#define USE_GRADIENTMAP":"",c.flatShading?"#define FLAT_SHADED":"",c.doubleSided?"#define DOUBLE_SIDED":"",c.flipSided?"#define FLIP_SIDED":"",c.shadowMapEnabled?"#define USE_SHADOWMAP":"",c.shadowMapEnabled?"#define "+w:"",c.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",c.numLightProbes>0?"#define USE_LIGHT_PROBES":"",c.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",c.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",c.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",c.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",0!==c.toneMapping?"#define TONE_MAPPING":"",0!==c.toneMapping?d$.tonemapping_pars_fragment:"",0!==c.toneMapping?(e="toneMapping",void 0===(g=fq[f=c.toneMapping])?(o("WebGLProgram: Unsupported toneMapping:",f),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+g+"ToneMapping( color ); }"):"",c.dithering?"#define DITHERING":"",c.opaque?"#define OPAQUE":"",d$.colorspace_pars_fragment,(k=function(a){O._getMatrix(fo,O.workingColorSpace,a);let b=`mat3( ${fo.elements.map(a=>a.toFixed(4))} )`;switch(O.getTransfer(a)){case h:return[b,"LinearTransferOETF"];case i:return[b,"sRGBTransferOETF"];default:return o("WebGLProgram: Unsupported color space: ",a),[b,"LinearTransferOETF"]}}(c.outputColorSpace),["vec4 linearToOutputTexel( vec4 value ) {",`	return ${k[1]}( vec4( ${k[0]} * value.rgb, value.a ) );`,"}"].join(`
`)),(O.getLuminanceCoefficients(fr),l=fr.x.toFixed(4),m=fr.y.toFixed(4),n=fr.z.toFixed(4),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${m}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)),c.useDepthPacking?"#define DEPTH_PACKING "+c.depthPacking:"",`
`].filter(fs).join(`
`)),u=fu(u=ft(u=fw(u),c),c),v=fu(v=ft(v=fw(v),c),c),u=fz(u),v=fz(v),!0!==c.isRawShaderMaterial&&(F=`#version 300 es
`,D=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,E=["#define varying in",c.glslVersion===j?"":"layout(location = 0) out highp vec4 pc_fragColor;",c.glslVersion===j?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let G=F+D+u,H=F+E+v,I=fm(s,s.VERTEX_SHADER,G),J=fm(s,s.FRAGMENT_SHADER,H);function K(b){if(a.debug.checkShaderErrors){let c=s.getProgramInfoLog(C)||"",d=s.getShaderInfoLog(I)||"",e=s.getShaderInfoLog(J)||"",f=c.trim(),g=d.trim(),h=e.trim(),i=!0,j=!0;if(!1===s.getProgramParameter(C,s.LINK_STATUS))if(i=!1,"function"==typeof a.debug.onShaderError)a.debug.onShaderError(s,C,I,J);else{let a=fp(s,I,"vertex"),c=fp(s,J,"fragment");p("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+f+`
`+a+`
`+c)}else""!==f?o("WebGLProgram: Program Info Log:",f):(""===g||""===h)&&(j=!1);j&&(b.diagnostics={runnable:i,programLog:f,vertexShader:{log:g,prefix:D},fragmentShader:{log:h,prefix:E}})}s.deleteShader(I),s.deleteShader(J),q=new fl(s,C),r=function(a,b){let c={},d=a.getProgramParameter(b,a.ACTIVE_ATTRIBUTES);for(let e=0;e<d;e++){let d=a.getActiveAttrib(b,e),f=d.name,g=1;d.type===a.FLOAT_MAT2&&(g=2),d.type===a.FLOAT_MAT3&&(g=3),d.type===a.FLOAT_MAT4&&(g=4),c[f]={type:d.type,location:a.getAttribLocation(b,f),locationSize:g}}return c}(s,C)}s.attachShader(C,I),s.attachShader(C,J),void 0!==c.index0AttributeName?s.bindAttribLocation(C,0,c.index0AttributeName):!0===c.hasPositionAttribute&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C),this.getUniforms=function(){return void 0===q&&K(this),q},this.getAttributes=function(){return void 0===r&&K(this),r};let L=!1===c.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===L&&(L=s.getProgramParameter(C,37297)),L},this.destroy=function(){d.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=c.shaderType,this.name=c.shaderName,this.id=fn++,this.cacheKey=b,this.usedTimes=1,this.program=C,this.vertexShader=I,this.fragmentShader=J,this}var fG=0,fH=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(a,b,c){let d=this._getShaderCacheForMaterial(a);return!1===d.has(b)&&(d.add(b),b.usedTimes++),!1===d.has(c)&&(d.add(c),c.usedTimes++),this}remove(a){for(let b of this.materialCache.get(a))b.usedTimes--,0===b.usedTimes&&this.shaderCache.delete(b.code);return this.materialCache.delete(a),this}getVertexShaderStage(a){return this._getShaderStage(a.vertexShader)}getFragmentShaderStage(a){return this._getShaderStage(a.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(a){let b=this.materialCache,c=b.get(a);return void 0===c&&(c=new Set,b.set(a,c)),c}_getShaderStage(a){let b=this.shaderCache,c=b.get(a);return void 0===c&&(c=new fI(a),b.set(a,c)),c}},fI=class{constructor(a){this.id=fG++,this.code=a,this.usedTimes=0}};function fJ(a,b,c,d,e,f){let g=new an,h=new fH,j=new Set,k=[],l=new Map,m=d.logarithmicDepthBuffer,n={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(a){return j.add(a),0===a?"uv":`uv${a}`}return{getParameters:function(e,g,k,l,q,r){var s;let t,u,v,w,x=l.fog,y=q.geometry,z=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?l.environment:null,A=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap,B=b.get(e.envMap||z,A),C=n[e.type],D=d.precision;null!==e.precision&&(D=d.getMaxPrecision(e.precision))!==e.precision&&o("WebGLProgram.getParameters:",e.precision,"not supported, using",D,"instead.");let E=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,F=void 0!==E?E.length:0,G=0;if(void 0!==y.morphAttributes.position&&(G=1),void 0!==y.morphAttributes.normal&&(G=2),void 0!==y.morphAttributes.color&&(G=3),C){let a=d0[C];t=a.vertexShader,u=a.fragmentShader}else{t=e.vertexShader,u=e.fragmentShader;let a=h.getVertexShaderStage(e),b=h.getFragmentShaderStage(e);h.update(e,a,b),v=a.id,w=b.id}let H=a.getRenderTarget(),I=a.state.buffers.depth.getReversed(),J=!0===q.isInstancedMesh,K=!0===q.isBatchedMesh,L=!!e.map,M=!!e.matcap,N=!!B,P=N&&!0===B.isPMREMTexture,Q=!!e.aoMap,R=!!e.lightMap,S=!!e.bumpMap&&!1===e.wireframe,T=!!e.normalMap,U=!!e.displacementMap,V=!!e.emissiveMap,W=!!e.metalnessMap,X=!!e.roughnessMap,Y=e.anisotropy>0,Z=e.clearcoat>0,$=e.diffuseRoughness>0,_=e.dispersion>0,aa=e.retroreflectivity>0,ab=e.iridescence>0,ac=e.sheen>0,ad=e.transmission>0,ae=Y&&!!e.anisotropyMap,af=Z&&!!e.clearcoatMap,ag=Z&&!!e.clearcoatNormalMap,ah=Z&&!!e.clearcoatRoughnessMap,ai=$&&!!e.diffuseRoughnessMap,aj=ab&&!!e.iridescenceMap,ak=ab&&!!e.iridescenceThicknessMap,al=ac&&!!e.sheenColorMap,am=ac&&!!e.sheenRoughnessMap,an=!!e.specularMap,ao=!!e.specularColorMap,ap=!!e.specularIntensityMap,aq=ad&&!!e.transmissionMap,ar=ad&&!!e.thicknessMap,as=!!e.gradientMap,at=!!e.alphaMap,au=e.alphaTest>0,av=!!e.alphaHash,aw=!!e.extensions,ax=0;e.toneMapped&&(null===H||!0===H.isXRRenderTarget)&&(ax=a.toneMapping);let ay=P?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,az={shaderID:C,shaderType:e.type,shaderName:e.name,vertexShader:t,fragmentShader:u,defines:e.defines,customVertexShaderID:v,customFragmentShaderID:w,isRawShaderMaterial:!0===e.isRawShaderMaterial,glslVersion:e.glslVersion,precision:D,batching:K,batchingColor:K&&null!==q._colorsTexture,instancing:J,instancingColor:J&&null!==q.instanceColor,instancingMorph:J&&null!==q.morphTexture,outputColorSpace:null===H?a.outputColorSpace:!0===H.isXRRenderTarget?H.texture.colorSpace:O.workingColorSpace,alphaToCoverage:!!e.alphaToCoverage,map:L,matcap:M,envMap:N,envMapMode:N&&B.mapping,envMapPMREM:P,envMapMaxLod:P?ay.length-1:null,envMapSize:P?ay[0].width:null,aoMap:Q,lightMap:R,bumpMap:S,normalMap:T,displacementMap:U,emissiveMap:V,normalMapObjectSpace:T&&1===e.normalMapType,normalMapTangentSpace:T&&0===e.normalMapType,packedNormalMap:T&&0===e.normalMapType&&(1030===(s=e.normalMap.format)||37490===s||36285===s),metalnessMap:W,roughnessMap:X,anisotropy:Y,anisotropyMap:ae,clearcoat:Z,clearcoatMap:af,clearcoatNormalMap:ag,clearcoatRoughnessMap:ah,diffuseRoughness:$,diffuseRoughnessMap:ai,dispersion:_,retroreflection:aa,iridescence:ab,iridescenceMap:aj,iridescenceThicknessMap:ak,sheen:ac,sheenColorMap:al,sheenRoughnessMap:am,specularMap:an,specularColorMap:ao,specularIntensityMap:ap,transmission:ad,transmissionMap:aq,thicknessMap:ar,gradientMap:as,opaque:!1===e.transparent&&1===e.blending&&!1===e.alphaToCoverage,alphaMap:at,alphaTest:au,alphaHash:av,combine:e.combine,mapUv:L&&p(e.map.channel),aoMapUv:Q&&p(e.aoMap.channel),lightMapUv:R&&p(e.lightMap.channel),bumpMapUv:S&&p(e.bumpMap.channel),normalMapUv:T&&p(e.normalMap.channel),displacementMapUv:U&&p(e.displacementMap.channel),emissiveMapUv:V&&p(e.emissiveMap.channel),metalnessMapUv:W&&p(e.metalnessMap.channel),roughnessMapUv:X&&p(e.roughnessMap.channel),anisotropyMapUv:ae&&p(e.anisotropyMap.channel),clearcoatMapUv:af&&p(e.clearcoatMap.channel),clearcoatNormalMapUv:ag&&p(e.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ah&&p(e.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ai&&p(e.diffuseRoughnessMap.channel),iridescenceMapUv:aj&&p(e.iridescenceMap.channel),iridescenceThicknessMapUv:ak&&p(e.iridescenceThicknessMap.channel),sheenColorMapUv:al&&p(e.sheenColorMap.channel),sheenRoughnessMapUv:am&&p(e.sheenRoughnessMap.channel),specularMapUv:an&&p(e.specularMap.channel),specularColorMapUv:ao&&p(e.specularColorMap.channel),specularIntensityMapUv:ap&&p(e.specularIntensityMap.channel),transmissionMapUv:aq&&p(e.transmissionMap.channel),thicknessMapUv:ar&&p(e.thicknessMap.channel),alphaMapUv:at&&p(e.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(T||Y),vertexNormals:!!y.attributes.normal,vertexColors:e.vertexColors,vertexAlphas:!0===e.vertexColors&&!!y.attributes.color&&4===y.attributes.color.itemSize,pointsUvs:!0===q.isPoints&&!!y.attributes.uv&&(L||at),fog:!!x,useFog:!0===e.fog,fogExp2:!!x&&x.isFogExp2,flatShading:!1===e.wireframe&&(!0===e.flatShading||void 0===y.attributes.normal&&!1===T&&(e.isMeshLambertMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isMeshPhysicalMaterial)),sizeAttenuation:!0===e.sizeAttenuation,logarithmicDepthBuffer:m,reversedDepthBuffer:I,skinning:!0===q.isSkinnedMesh,hasPositionAttribute:void 0!==y.attributes.position,morphTargets:void 0!==y.morphAttributes.position,morphNormals:void 0!==y.morphAttributes.normal,morphColors:void 0!==y.morphAttributes.color,morphTargetsCount:F,morphTextureStride:G,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:r.filter(a=>null!==a.texture).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:e.dithering,shadowMapEnabled:a.shadowMap.enabled&&k.length>0,shadowMapType:a.shadowMap.type,toneMapping:ax,decodeVideoTexture:L&&!0===e.map.isVideoTexture&&O.getTransfer(e.map.colorSpace)===i,decodeVideoTextureEmissive:V&&!0===e.emissiveMap.isVideoTexture&&O.getTransfer(e.emissiveMap.colorSpace)===i,premultipliedAlpha:e.premultipliedAlpha,doubleSided:2===e.side,flipSided:1===e.side,useDepthPacking:e.depthPacking>=0,depthPacking:e.depthPacking||0,index0AttributeName:e.index0AttributeName,extensionClipCullDistance:aw&&!0===e.extensions.clipCullDistance&&c.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(aw&&!0===e.extensions.multiDraw||K)&&c.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:c.has("KHR_parallel_shader_compile"),customProgramCacheKey:e.customProgramCacheKey()};return az.vertexUv1s=j.has(1),az.vertexUv2s=j.has(2),az.vertexUv3s=j.has(3),j.clear(),az},getProgramCacheKey:function(b){var c,d,e,f;let h=[];if(b.shaderID?h.push(b.shaderID):(h.push(b.customVertexShaderID),h.push(b.customFragmentShaderID)),void 0!==b.defines)for(let a in b.defines)h.push(a),h.push(b.defines[a]);return!1===b.isRawShaderMaterial&&(c=h,d=b,c.push(d.precision),c.push(d.outputColorSpace),c.push(d.envMapMode),c.push(d.envMapPMREM),c.push(d.envMapMaxLod),c.push(d.envMapSize),c.push(d.mapUv),c.push(d.alphaMapUv),c.push(d.lightMapUv),c.push(d.aoMapUv),c.push(d.bumpMapUv),c.push(d.normalMapUv),c.push(d.displacementMapUv),c.push(d.emissiveMapUv),c.push(d.metalnessMapUv),c.push(d.roughnessMapUv),c.push(d.anisotropyMapUv),c.push(d.clearcoatMapUv),c.push(d.clearcoatNormalMapUv),c.push(d.clearcoatRoughnessMapUv),c.push(d.diffuseRoughnessMapUv),c.push(d.iridescenceMapUv),c.push(d.iridescenceThicknessMapUv),c.push(d.sheenColorMapUv),c.push(d.sheenRoughnessMapUv),c.push(d.specularMapUv),c.push(d.specularColorMapUv),c.push(d.specularIntensityMapUv),c.push(d.transmissionMapUv),c.push(d.thicknessMapUv),c.push(d.combine),c.push(d.fogExp2),c.push(d.sizeAttenuation),c.push(d.morphTargetsCount),c.push(d.numSunLights),c.push(d.numDirLights),c.push(d.numPointLights),c.push(d.numSpotLights),c.push(d.numSpotLightMaps),c.push(d.numHemiLights),c.push(d.numRectAreaLights),c.push(d.numSunLightShadows),c.push(d.numDirLightShadows),c.push(d.numPointLightShadows),c.push(d.numSpotLightShadows),c.push(d.numSpotLightShadowsWithMaps),c.push(d.numLightProbes),c.push(d.numLightProbeGrids),c.push(d.shadowMapType),c.push(d.toneMapping),c.push(d.numClippingPlanes),c.push(d.numClipIntersection),c.push(d.depthPacking),e=h,f=b,g.disableAll(),f.instancing&&g.enable(0),f.instancingColor&&g.enable(1),f.instancingMorph&&g.enable(2),f.matcap&&g.enable(3),f.envMap&&g.enable(4),f.normalMapObjectSpace&&g.enable(5),f.normalMapTangentSpace&&g.enable(6),f.clearcoat&&g.enable(7),f.iridescence&&g.enable(8),f.alphaTest&&g.enable(9),f.vertexColors&&g.enable(10),f.vertexAlphas&&g.enable(11),f.vertexUv1s&&g.enable(12),f.vertexUv2s&&g.enable(13),f.vertexUv3s&&g.enable(14),f.vertexTangents&&g.enable(15),f.anisotropy&&g.enable(16),f.alphaHash&&g.enable(17),f.batching&&g.enable(18),f.dispersion&&g.enable(19),f.retroreflection&&g.enable(24),f.diffuseRoughness&&g.enable(25),f.batchingColor&&g.enable(20),f.gradientMap&&g.enable(21),f.packedNormalMap&&g.enable(22),f.vertexNormals&&g.enable(23),e.push(g.mask),g.disableAll(),f.fog&&g.enable(0),f.useFog&&g.enable(1),f.flatShading&&g.enable(2),f.logarithmicDepthBuffer&&g.enable(3),f.reversedDepthBuffer&&g.enable(4),f.skinning&&g.enable(5),f.morphTargets&&g.enable(6),f.morphNormals&&g.enable(7),f.morphColors&&g.enable(8),f.premultipliedAlpha&&g.enable(9),f.shadowMapEnabled&&g.enable(10),f.doubleSided&&g.enable(11),f.flipSided&&g.enable(12),f.useDepthPacking&&g.enable(13),f.dithering&&g.enable(14),f.transmission&&g.enable(15),f.sheen&&g.enable(16),f.opaque&&g.enable(17),f.pointsUvs&&g.enable(18),f.decodeVideoTexture&&g.enable(19),f.decodeVideoTextureEmissive&&g.enable(20),f.alphaToCoverage&&g.enable(21),f.numLightProbeGrids>0&&g.enable(22),f.hasPositionAttribute&&g.enable(23),e.push(g.mask),h.push(a.outputColorSpace)),h.push(b.customProgramCacheKey),h.join()},getUniforms:function(a){let b=n[a.type],c;return c=b?c4(d0[b].uniforms):a.uniforms},acquireProgram:function(b,c){let d=l.get(c);return void 0!==d?++d.usedTimes:(d=new fF(a,c,b,e),k.push(d),l.set(c,d)),d},releaseProgram:function(a){if(0==--a.usedTimes){let b=k.indexOf(a);k[b]=k[k.length-1],k.pop(),l.delete(a.cacheKey),a.destroy()}},releaseShaderCache:function(a){h.remove(a)},programs:k,dispose:function(){h.dispose()}}}function fK(){let a=new WeakMap;return{has:function(b){return a.has(b)},get:function(b){let c=a.get(b);return void 0===c&&(c={},a.set(b,c)),c},remove:function(b){a.delete(b)},update:function(b,c,d){a.get(b)[c]=d},dispose:function(){a=new WeakMap}}}function fL(a,b){return a.groupOrder!==b.groupOrder?a.groupOrder-b.groupOrder:a.renderOrder!==b.renderOrder?a.renderOrder-b.renderOrder:a.material.id!==b.material.id?a.material.id-b.material.id:a.materialVariant!==b.materialVariant?a.materialVariant-b.materialVariant:a.z!==b.z?a.z-b.z:a.id-b.id}function fM(a,b){return a.groupOrder!==b.groupOrder?a.groupOrder-b.groupOrder:a.renderOrder!==b.renderOrder?a.renderOrder-b.renderOrder:a.z!==b.z?b.z-a.z:a.id-b.id}function fN(){let a=[],b=0,c=[],d=[],e=[];function f(a){let b=0;return a.isInstancedMesh&&(b+=2),a.isSkinnedMesh&&(b+=1),b}function g(c,d,e,g,h,i){let j=a[b];return void 0===j?(j={id:c.id,object:c,geometry:d,material:e,materialVariant:f(c),groupOrder:g,renderOrder:c.renderOrder,z:h,group:i},a[b]=j):(j.id=c.id,j.object=c,j.geometry=d,j.material=e,j.materialVariant=f(c),j.groupOrder=g,j.renderOrder=c.renderOrder,j.z=h,j.group=i),b++,j}return{opaque:c,transmissive:d,transparent:e,init:function(){b=0,c.length=0,d.length=0,e.length=0},push:function(a,b,f,h,i,j,k){!0===k.reversedDepth&&(i=-i);let l=g(a,b,f,h,i,j);f.transmission>0?d.push(l):!0===f.transparent?e.push(l):c.push(l)},unshift:function(a,b,f,h,i,j){let k=g(a,b,f,h,i,j);f.transmission>0?d.unshift(k):!0===f.transparent?e.unshift(k):c.unshift(k)},finish:function(){for(let c=b,d=a.length;c<d;c++){let b=a[c];if(null===b.id)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}},sort:function(a,b){c.length>1&&c.sort(a||fL),d.length>1&&d.sort(b||fM),e.length>1&&e.sort(b||fM)}}}function fO(){let a=new WeakMap;return{get:function(b,c){let d=a.get(b),e;return void 0===d?(e=new fN,a.set(b,[e])):c>=d.length?(e=new fN,d.push(e)):e=d[c],e},dispose:function(){a=new WeakMap}}}function fP(){let a={};return{get:function(b){let c;if(void 0!==a[b.id])return a[b.id];switch(b.type){case"SunLight":case"DirectionalLight":c={direction:new H,color:new aL};break;case"SpotLight":c={position:new H,direction:new H,color:new aL,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":c={position:new H,color:new aL,distance:0,decay:0};break;case"HemisphereLight":c={direction:new H,skyColor:new aL,groundColor:new aL};break;case"RectAreaLight":c={color:new aL,position:new H,halfWidth:new H,halfHeight:new H}}return a[b.id]=c,c}}}var fQ=0;function fR(a,b){return 2*!!b.castShadow-2*!!a.castShadow+ +!!b.map-!!a.map}function fS(a){let b,c=new fP,d=(b={},{get:function(a){let c;if(void 0!==b[a.id])return b[a.id];switch(a.type){case"SunLight":case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return b[a.id]=c,c}}),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)e.probe.push(new H);let f=new H,g=new ac,h=new ac;return{setup:function(b){let f=0,g=0,h=0;for(let a=0;a<9;a++)e.probe[a].set(0,0,0);let i=0,j=0,k=0,l=0,m=0,n=0,o=0,p=0,q=0,r=0,s=0,t=0,u=0,v=0;b.sort(fR);for(let a=0,w=b.length;a<w;a++){let w=b[a],x=w.color,y=w.intensity,z=w.distance,A=null;if(w.shadow&&w.shadow.map&&(A=1030===w.shadow.map.texture.format?w.shadow.map.texture:w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=x.r*y,g+=x.g*y,h+=x.b*y;else if(w.isLightProbe){for(let a=0;a<9;a++)e.probe[a].addScaledVector(w.sh.coefficients[a],y);v++}else if(w.isSunLight){let a=c.get(w);if(a.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let a=w.shadow,b=d.get(w);b.shadowIntensity=a.intensity,b.shadowBias=a.bias,b.shadowNormalBias=a.normalBias,b.shadowRadius=a.radius,b.shadowMapSize.copy(a.mapSize).multiply(a.getFrameExtents()),e.sunShadow[j]=b,e.sunShadowMap[j]=A;let c=a.getViewportCount();for(let b=0;b<c;b++)e.sunShadowMatrix[k+b]=a.getMatrix(b),e.sunShadowCascade[k+b]=a._cascadeData[b];k+=c,j++}e.sun[i]=a,i++}else if(w.isDirectionalLight){let a=c.get(w);if(a.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let a=w.shadow,b=d.get(w);b.shadowIntensity=a.intensity,b.shadowBias=a.bias,b.shadowNormalBias=a.normalBias,b.shadowRadius=a.radius,b.shadowMapSize=a.mapSize,e.directionalShadow[l]=b,e.directionalShadowMap[l]=A,e.directionalShadowMatrix[l]=w.shadow.matrix,q++}e.directional[l]=a,l++}else if(w.isSpotLight){let a=c.get(w);a.position.setFromMatrixPosition(w.matrixWorld),a.color.copy(x).multiplyScalar(y),a.distance=z,a.coneCos=Math.cos(w.angle),a.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),a.decay=w.decay,e.spot[n]=a;let b=w.shadow;if(w.map&&(e.spotLightMap[t]=w.map,t++,b.updateMatrices(w),w.castShadow&&u++),e.spotLightMatrix[n]=b.matrix,w.castShadow){let a=d.get(w);a.shadowIntensity=b.intensity,a.shadowBias=b.bias,a.shadowNormalBias=b.normalBias,a.shadowRadius=b.radius,a.shadowMapSize=b.mapSize,e.spotShadow[n]=a,e.spotShadowMap[n]=A,s++}n++}else if(w.isRectAreaLight){let a=c.get(w);a.color.copy(x).multiplyScalar(y),a.halfWidth.set(.5*w.width,0,0),a.halfHeight.set(0,.5*w.height,0),e.rectArea[o]=a,o++}else if(w.isPointLight){let a=c.get(w);if(a.color.copy(w.color).multiplyScalar(w.intensity),a.distance=w.distance,a.decay=w.decay,w.castShadow){let a=w.shadow,b=d.get(w);b.shadowIntensity=a.intensity,b.shadowBias=a.bias,b.shadowNormalBias=a.normalBias,b.shadowRadius=a.radius,b.shadowMapSize=a.mapSize,b.shadowCameraNear=a.camera.near,b.shadowCameraFar=a.camera.far,e.pointShadow[m]=b,e.pointShadowMap[m]=A,e.pointShadowMatrix[m]=w.shadow.matrix,r++}e.point[m]=a,m++}else if(w.isHemisphereLight){let a=c.get(w);a.skyColor.copy(w.color).multiplyScalar(y),a.groundColor.copy(w.groundColor).multiplyScalar(y),e.hemi[p]=a,p++}}o>0&&(!0===a.has("OES_texture_float_linear")?(e.rectAreaLTC1=d_.LTC_FLOAT_1,e.rectAreaLTC2=d_.LTC_FLOAT_2):(e.rectAreaLTC1=d_.LTC_HALF_1,e.rectAreaLTC2=d_.LTC_HALF_2)),e.ambient[0]=f,e.ambient[1]=g,e.ambient[2]=h;let w=e.hash;(w.sunLength!==i||w.directionalLength!==l||w.pointLength!==m||w.spotLength!==n||w.rectAreaLength!==o||w.hemiLength!==p||w.numSunShadows!==j||w.numDirectionalShadows!==q||w.numPointShadows!==r||w.numSpotShadows!==s||w.numSpotMaps!==t||w.numLightProbes!==v)&&(e.sun.length=i,e.directional.length=l,e.spot.length=n,e.rectArea.length=o,e.point.length=m,e.hemi.length=p,e.sunShadow.length=j,e.sunShadowMap.length=j,e.sunShadowMatrix.length=k,e.sunShadowCascade.length=k,e.directionalShadow.length=q,e.directionalShadowMap.length=q,e.directionalShadowMatrix.length=q,e.pointShadow.length=r,e.pointShadowMap.length=r,e.pointShadowMatrix.length=r,e.spotShadow.length=s,e.spotShadowMap.length=s,e.spotLightMatrix.length=s+t-u,e.spotLightMap.length=t,e.numSpotLightShadowsWithMaps=u,e.numLightProbes=v,w.sunLength=i,w.directionalLength=l,w.pointLength=m,w.spotLength=n,w.rectAreaLength=o,w.hemiLength=p,w.numSunShadows=j,w.numDirectionalShadows=q,w.numPointShadows=r,w.numSpotShadows=s,w.numSpotMaps=t,w.numLightProbes=v,e.version=fQ++)},setupView:function(a,b){let c=0,d=0,i=0,j=0,k=0,l=0,m=b.matrixWorldInverse;for(let b=0,n=a.length;b<n;b++){let n=a[b];if(n.isSunLight){let a=e.sun[c];a.direction.setFromMatrixPosition(n.matrixWorld),a.direction.transformDirection(m),c++}else if(n.isDirectionalLight){let a=e.directional[d];a.direction.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(n.target.matrixWorld),a.direction.sub(f),a.direction.transformDirection(m),d++}else if(n.isSpotLight){let a=e.spot[j];a.position.setFromMatrixPosition(n.matrixWorld),a.position.applyMatrix4(m),a.direction.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(n.target.matrixWorld),a.direction.sub(f),a.direction.transformDirection(m),j++}else if(n.isRectAreaLight){let a=e.rectArea[k];a.position.setFromMatrixPosition(n.matrixWorld),a.position.applyMatrix4(m),h.identity(),g.copy(n.matrixWorld),g.premultiply(m),h.extractRotation(g),a.halfWidth.set(.5*n.width,0,0),a.halfHeight.set(0,.5*n.height,0),a.halfWidth.applyMatrix4(h),a.halfHeight.applyMatrix4(h),k++}else if(n.isPointLight){let a=e.point[i];a.position.setFromMatrixPosition(n.matrixWorld),a.position.applyMatrix4(m),i++}else if(n.isHemisphereLight){let a=e.hemi[l];a.direction.setFromMatrixPosition(n.matrixWorld),a.direction.transformDirection(m),l++}}},state:e}}function fT(a){let b=new fS(a),c=[],d=[],e=[],f={lightsArray:c,shadowsArray:d,lightProbeGridArray:e,camera:null,lights:b,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){f.camera=a,c.length=0,d.length=0,e.length=0},state:f,setupLights:function(){b.setup(c),e.sort((a,b)=>a.priority-b.priority||a.id-b.id)},setupLightsView:function(a){b.setupView(c,a)},pushLight:function(a){a.isLightProbeGrid?e.push(a):c.push(a)},pushShadow:function(a){d.push(a)}}}function fU(a){let b=new WeakMap;return{get:function(c,d=0){let e=b.get(c),f;return void 0===e?(f=new fT(a),b.set(c,[f])):d>=e.length?(f=new fT(a),e.push(f)):f=e[d],f},dispose:function(){b=new WeakMap}}}var fV=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fW=`uniform sampler2D shadow_pass;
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
}`,fX=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],fY=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],fZ=new ac,f$=new H,f_=new H;function f0(a,b,c){let d=new b8,e=new F,f=new F,g=new Z,h=new de,i=new df,j={},k=c.maxTextureSize,l={0:1,1:0,2:2},m=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:fV,fragmentShader:fW}),n=m.clone();n.defines.HORIZONTAL_PASS=1;let p=new bx;p.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let q=new bV(p,m),r=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let s=this.type;function t(b,c,d,e){let f=null,g=!0===d.isPointLight?b.customDistanceMaterial:b.customDepthMaterial;if(void 0!==g)f=g;else if(f=!0===d.isPointLight?i:h,a.localClippingEnabled&&!0===c.clipShadows&&Array.isArray(c.clippingPlanes)&&0!==c.clippingPlanes.length||c.displacementMap&&0!==c.displacementScale||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||!0===c.alphaToCoverage){let a=f.uuid,b=c.uuid,d=j[a];void 0===d&&(d={},j[a]=d);let e=d[b];void 0===e&&(e=f.clone(),d[b]=e,c.addEventListener("dispose",u)),f=e}return f.visible=c.visible,f.wireframe=c.wireframe,3===e?f.side=null!==c.shadowSide?c.shadowSide:c.side:f.side=null!==c.shadowSide?c.shadowSide:l[c.side],f.alphaMap=c.alphaMap,f.alphaTest=!0===c.alphaToCoverage?.5:c.alphaTest,f.map=c.map,f.clipShadows=c.clipShadows,f.clippingPlanes=c.clippingPlanes,f.clipIntersection=c.clipIntersection,f.displacementMap=c.displacementMap,f.displacementScale=c.displacementScale,f.displacementBias=c.displacementBias,f.wireframeLinewidth=c.wireframeLinewidth,f.linewidth=c.linewidth,!0===d.isPointLight&&!0===f.isMeshDistanceMaterial&&(a.properties.get(f).light=d),f}function u(a){for(let b in a.target.removeEventListener("dispose",u),j){let c=j[b],d=a.target.uuid;d in c&&(c[d].dispose(),delete c[d])}}this.render=function(c,h,i){if(!1===r.enabled||!1===r.autoUpdate&&!1===r.needsUpdate||0===c.length)return;2===this.type&&(o("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let j=a.getRenderTarget(),l=a.getActiveCubeFace(),p=a.getActiveMipmapLevel(),u=a.state;u.setBlending(0),!0===u.buffers.depth.getReversed()?u.buffers.color.setClear(0,0,0,0):u.buffers.color.setClear(1,1,1,1),u.buffers.depth.setTest(!0),u.setScissorTest(!1);let v=s!==this.type;v&&h.traverse(function(a){a.material&&(Array.isArray(a.material)?a.material.forEach(a=>a.needsUpdate=!0):a.material.needsUpdate=!0)});for(let j=0,l=c.length;j<l;j++){let l=c[j],p=l.shadow;if(void 0===p){o("WebGLShadowMap:",l,"has no shadow.");continue}if(!1===p.autoUpdate&&!1===p.needsUpdate)continue;e.copy(p.mapSize);let r=p.getFrameExtents();e.multiply(r),f.copy(p.mapSize),(e.x>k||e.y>k)&&(e.x>k&&(f.x=Math.floor(k/r.x),e.x=f.x*r.x,p.mapSize.x=f.x),e.y>k&&(f.y=Math.floor(k/r.y),e.y=f.y*r.y,p.mapSize.y=f.y));let s=a.state.buffers.depth.getReversed();if(p.camera._reversedDepth=s,null===p.map||!0===v){if(null!==p.map&&(null!==p.map.depthTexture&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),3===this.type){if(l.isPointLight){o("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}p.map=new _(e.x,e.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),p.map.texture.name=l.name+".shadowMap",p.map.depthTexture=new cd(e.x,e.y,1015),p.map.depthTexture.name=l.name+".shadowMapDepth",p.map.depthTexture.format=1026,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=1003,p.map.depthTexture.magFilter=1003}else l.isPointLight?(p.map=new d9(e.x),p.map.depthTexture=new ce(e.x,1014)):(p.map=new _(e.x,e.y),p.map.depthTexture=new cd(e.x,e.y,1014)),p.map.depthTexture.name=l.name+".shadowMap",p.map.depthTexture.format=1026,1===this.type?(p.map.depthTexture.compareFunction=s?518:515,p.map.depthTexture.minFilter=1006,p.map.depthTexture.magFilter=1006):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=1003,p.map.depthTexture.magFilter=1003);p.camera.updateProjectionMatrix()}!0!==p.map.isWebGLCubeRenderTarget&&(p.map.width!==e.x||p.map.height!==e.y)&&p.map.setSize(e.x,e.y);let w=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();!0!==l.isPointLight&&p.updateMatrices(l,i);let x=(0xfffffffe&p.camera.layers.mask)!=0?p.camera.layers:i.layers;for(let c=0;c<w;c++){let e=p.getCamera(c);if(l.isPointLight){let a=p.camera,b=p.matrix,d=l.distance||a.far;d!==a.far&&(a.far=d,a.updateProjectionMatrix()),f$.setFromMatrixPosition(l.matrixWorld),a.position.copy(f$),f_.copy(a.position),f_.add(fX[c]),a.up.copy(fY[c]),a.lookAt(f_),a.updateMatrixWorld(),b.makeTranslation(-f$.x,-f$.y,-f$.z),fZ.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),p._frustum.setFromProjectionMatrix(fZ,a.coordinateSystem,a.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)a.setRenderTarget(p.map,c),a.clear();else{0===c&&(a.setRenderTarget(p.map),a.clear());let b=p.getViewport(c);g.set(f.x*b.x,f.y*b.y,f.x*b.z,f.y*b.w),u.viewport(g)}d=p.getFrustum(c),function c(e,f,g,h,i,j){if(!1===e.visible)return;if(e.layers.test(i)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&3===j)&&(!e.frustumCulled||e.intersectsFrustum(d))){e.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,e.matrixWorld);let c=b.update(e),d=e.material;if(Array.isArray(d)){let b=c.groups;for(let i=0,k=b.length;i<k;i++){let k=b[i],l=d[k.materialIndex];if(l&&l.visible){let b=t(e,l,h,j);e.onBeforeShadow(a,e,f,g,c,b,k),a.renderBufferDirect(g,null,c,b,e,k),e.onAfterShadow(a,e,f,g,c,b,k)}}}else if(d.visible){let b=t(e,d,h,j);e.onBeforeShadow(a,e,f,g,c,b,null),a.renderBufferDirect(g,null,c,b,e,null),e.onAfterShadow(a,e,f,g,c,b,null)}}let k=e.children;for(let a=0,b=k.length;a<b;a++)c(k[a],f,g,h,i,j)}(h,i,e,l,x,this.type)}!0!==p.isPointLightShadow&&3===this.type&&function(c,d){let f=b.update(q);m.defines.VSM_SAMPLES!==c.blurSamples&&(m.defines.VSM_SAMPLES=c.blurSamples,n.defines.VSM_SAMPLES=c.blurSamples,m.needsUpdate=!0,n.needsUpdate=!0),null===c.mapPass?c.mapPass=new _(e.x,e.y,{format:1030,type:1016}):(c.mapPass.width!==c.map.width||c.mapPass.height!==c.map.height)&&c.mapPass.setSize(c.map.width,c.map.height),m.uniforms.shadow_pass.value=c.map.depthTexture,m.uniforms.resolution.value.set(c.map.width,c.map.height),m.uniforms.radius.value=c.radius,a.setRenderTarget(c.mapPass),a.clear(),a.renderBufferDirect(d,null,f,m,q,null),n.uniforms.shadow_pass.value=c.mapPass.texture,n.uniforms.resolution.value.set(c.map.width,c.map.height),n.uniforms.radius.value=c.radius,a.setRenderTarget(c.map),a.clear(),a.renderBufferDirect(d,null,f,n,q,null)}(p,i),p.needsUpdate=!1}s=this.type,r.needsUpdate=!1,a.setRenderTarget(j,l,p)}}function f1(a,b){let c=new function(){let b=!1,c=new Z,d=null,e=new Z(0,0,0,0);return{setMask:function(c){d===c||b||(a.colorMask(c,c,c,c),d=c)},setLocked:function(a){b=a},setClear:function(b,d,f,g,h){!0===h&&(b*=g,d*=g,f*=g),c.set(b,d,f,g),!1===e.equals(c)&&(a.clearColor(b,d,f,g),e.copy(c))},reset:function(){b=!1,d=null,e.set(-1,0,0,0)}}},d=new function(){let c=!1,d=!1,e=null,f=null,g=null;return{setReversed:function(a){if(d!==a){let c=b.get("EXT_clip_control");a?c.clipControlEXT(c.LOWER_LEFT_EXT,c.ZERO_TO_ONE_EXT):c.clipControlEXT(c.LOWER_LEFT_EXT,c.NEGATIVE_ONE_TO_ONE_EXT),d=a;let e=g;g=null,this.setClear(e)}},getReversed:function(){return d},setTest:function(b){b?Q(a.DEPTH_TEST):R(a.DEPTH_TEST)},setMask:function(b){e===b||c||(a.depthMask(b),e=b)},setFunc:function(b){if(d&&(b=r[b]),f!==b){switch(b){case 0:a.depthFunc(a.NEVER);break;case 1:a.depthFunc(a.ALWAYS);break;case 2:a.depthFunc(a.LESS);break;case 3:default:a.depthFunc(a.LEQUAL);break;case 4:a.depthFunc(a.EQUAL);break;case 5:a.depthFunc(a.GEQUAL);break;case 6:a.depthFunc(a.GREATER);break;case 7:a.depthFunc(a.NOTEQUAL)}f=b}},setLocked:function(a){c=a},setClear:function(b){g!==b&&(g=b,d&&(b=1-b),a.clearDepth(b))},reset:function(){c=!1,e=null,f=null,g=null,d=!1}}},e=new function(){let b=!1,c=null,d=null,e=null,f=null,g=null,h=null,i=null,j=null;return{setTest:function(c){b||(c?Q(a.STENCIL_TEST):R(a.STENCIL_TEST))},setMask:function(d){c===d||b||(a.stencilMask(d),c=d)},setFunc:function(b,c,g){(d!==b||e!==c||f!==g)&&(a.stencilFunc(b,c,g),d=b,e=c,f=g)},setOp:function(b,c,d){(g!==b||h!==c||i!==d)&&(a.stencilOp(b,c,d),g=b,h=c,i=d)},setLocked:function(a){b=a},setClear:function(b){j!==b&&(a.clearStencil(b),j=b)},reset:function(){b=!1,c=null,d=null,e=null,f=null,g=null,h=null,i=null,j=null}}},f={},g=new WeakMap,h={},i={},j={},k=new WeakMap,l=[],m=null,n=!1,o=null,q=null,s=null,t=null,u=null,v=null,w=null,x=new aL(0,0,0),y=0,z=!1,A=null,B=null,C=null,D=null,E=null,F=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=a.getParameter(a.VERSION);-1!==H.indexOf("WebGL")?G=parseFloat(/^WebGL (\d)/.exec(H)[1])>=1:-1!==H.indexOf("OpenGL ES")&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1])>=2);let I=null,J={},K=a.getParameter(a.SCISSOR_BOX),L=a.getParameter(a.VIEWPORT),M=new Z().fromArray(K),N=new Z().fromArray(L);function O(b,c,d,e){let f=new Uint8Array(4),g=a.createTexture();a.bindTexture(b,g),a.texParameteri(b,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(b,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let g=0;g<d;g++)b===a.TEXTURE_3D||b===a.TEXTURE_2D_ARRAY?a.texImage3D(c,0,a.RGBA,1,1,e,0,a.RGBA,a.UNSIGNED_BYTE,f):a.texImage2D(c+g,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,f);return g}let P={};function Q(b){!0!==h[b]&&(a.enable(b),h[b]=!0)}function R(b){!1!==h[b]&&(a.disable(b),h[b]=!1)}P[a.TEXTURE_2D]=O(a.TEXTURE_2D,a.TEXTURE_2D,1),P[a.TEXTURE_CUBE_MAP]=O(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[a.TEXTURE_2D_ARRAY]=O(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),P[a.TEXTURE_3D]=O(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),e.setClear(0),Q(a.DEPTH_TEST),d.setFunc(3),V(!1),W(1),Q(a.CULL_FACE),U(0);let S={100:a.FUNC_ADD,101:a.FUNC_SUBTRACT,102:a.FUNC_REVERSE_SUBTRACT};S[103]=a.MIN,S[104]=a.MAX;let T={200:a.ZERO,201:a.ONE,202:a.SRC_COLOR,204:a.SRC_ALPHA,210:a.SRC_ALPHA_SATURATE,208:a.DST_COLOR,206:a.DST_ALPHA,203:a.ONE_MINUS_SRC_COLOR,205:a.ONE_MINUS_SRC_ALPHA,209:a.ONE_MINUS_DST_COLOR,207:a.ONE_MINUS_DST_ALPHA,211:a.CONSTANT_COLOR,212:a.ONE_MINUS_CONSTANT_COLOR,213:a.CONSTANT_ALPHA,214:a.ONE_MINUS_CONSTANT_ALPHA};function U(b,c,d,e,f,g,h,i,j,k){if(0===b){!0===n&&(R(a.BLEND),n=!1);return}if(!1===n&&(Q(a.BLEND),n=!0),5!==b){if(b!==o||k!==z){if((100!==q||100!==u)&&(a.blendEquation(a.FUNC_ADD),q=100,u=100),k)switch(b){case 1:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case 2:a.blendFunc(a.ONE,a.ONE);break;case 3:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case 4:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:p("WebGLState: Invalid blending: ",b)}else switch(b){case 1:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case 2:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case 3:p("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:p("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:p("WebGLState: Invalid blending: ",b)}s=null,t=null,v=null,w=null,x.set(0,0,0),y=0,o=b,z=k}return}f=f||c,g=g||d,h=h||e,(c!==q||f!==u)&&(a.blendEquationSeparate(S[c],S[f]),q=c,u=f),(d!==s||e!==t||g!==v||h!==w)&&(a.blendFuncSeparate(T[d],T[e],T[g],T[h]),s=d,t=e,v=g,w=h),(!1===i.equals(x)||j!==y)&&(a.blendColor(i.r,i.g,i.b,j),x.copy(i),y=j),o=b,z=!1}function V(b){A!==b&&(b?a.frontFace(a.CW):a.frontFace(a.CCW),A=b)}function W(b){0!==b?(Q(a.CULL_FACE),b!==B&&(1===b?a.cullFace(a.BACK):2===b?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):R(a.CULL_FACE),B=b}function X(b,c,e){b?(Q(a.POLYGON_OFFSET_FILL),(D!==c||E!==e)&&(D=c,E=e,d.getReversed()&&(c=-c,e=-e),a.polygonOffset(c,e))):R(a.POLYGON_OFFSET_FILL)}return{buffers:{color:c,depth:d,stencil:e},enable:Q,disable:R,bindFramebuffer:function(b,c){return j[b]!==c&&(a.bindFramebuffer(b,c),j[b]=c,b===a.DRAW_FRAMEBUFFER&&(j[a.FRAMEBUFFER]=c),b===a.FRAMEBUFFER&&(j[a.DRAW_FRAMEBUFFER]=c),!0)},drawBuffers:function(b,c){let d=l,e=!1;if(b){void 0===(d=k.get(c))&&(d=[],k.set(c,d));let f=b.textures;if(d.length!==f.length||d[0]!==a.COLOR_ATTACHMENT0){for(let b=0,c=f.length;b<c;b++)d[b]=a.COLOR_ATTACHMENT0+b;d.length=f.length,e=!0}}else d[0]!==a.BACK&&(d[0]=a.BACK,e=!0);e&&a.drawBuffers(d)},useProgram:function(b){return m!==b&&(a.useProgram(b),m=b,!0)},setBlending:U,setMaterial:function(b,f){2===b.side?R(a.CULL_FACE):Q(a.CULL_FACE);let g=1===b.side;f&&(g=!g),V(g),1===b.blending&&!1===b.transparent?U(0):U(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),d.setFunc(b.depthFunc),d.setTest(b.depthTest),d.setMask(b.depthWrite),c.setMask(b.colorWrite);let h=b.stencilWrite;e.setTest(h),h&&(e.setMask(b.stencilWriteMask),e.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),e.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),X(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),!0===b.alphaToCoverage?Q(a.SAMPLE_ALPHA_TO_COVERAGE):R(a.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:W,setLineWidth:function(b){b!==C&&(G&&a.lineWidth(b),C=b)},setPolygonOffset:X,setScissorTest:function(b){b?Q(a.SCISSOR_TEST):R(a.SCISSOR_TEST)},activeTexture:function(b){void 0===b&&(b=a.TEXTURE0+F-1),I!==b&&(a.activeTexture(b),I=b)},bindTexture:function(b,c,d){void 0===d&&(d=null===I?a.TEXTURE0+F-1:I);let e=J[d];void 0===e&&(e={type:void 0,texture:void 0},J[d]=e),(e.type!==b||e.texture!==c)&&(I!==d&&(a.activeTexture(d),I=d),a.bindTexture(b,c||P[b]),e.type=b,e.texture=c)},unbindTexture:function(){let b=J[I];void 0!==b&&void 0!==b.type&&(a.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{a.compressedTexImage2D(...arguments)}catch(a){p("WebGLState:",a)}},compressedTexImage3D:function(){try{a.compressedTexImage3D(...arguments)}catch(a){p("WebGLState:",a)}},texImage2D:function(){try{a.texImage2D(...arguments)}catch(a){p("WebGLState:",a)}},texImage3D:function(){try{a.texImage3D(...arguments)}catch(a){p("WebGLState:",a)}},pixelStorei:function(b,c){i[b]!==c&&(a.pixelStorei(b,c),i[b]=c)},getParameter:function(b){return void 0!==i[b]?i[b]:a.getParameter(b)},updateUBOMapping:function(b,c){let d=g.get(c);void 0===d&&(d=new WeakMap,g.set(c,d));let e=d.get(b);void 0===e&&(e=a.getUniformBlockIndex(c,b.name),a.uniformBlockBinding(c,e,e),d.set(b,e))},uniformBlockBinding:function(b,c,d){let e=g.get(c).get(b);f[e]!==d&&(a.bindBufferBase(a.UNIFORM_BUFFER,e,d),f[e]=d)},texStorage2D:function(){try{a.texStorage2D(...arguments)}catch(a){p("WebGLState:",a)}},texStorage3D:function(){try{a.texStorage3D(...arguments)}catch(a){p("WebGLState:",a)}},texSubImage2D:function(){try{a.texSubImage2D(...arguments)}catch(a){p("WebGLState:",a)}},texSubImage3D:function(){try{a.texSubImage3D(...arguments)}catch(a){p("WebGLState:",a)}},compressedTexSubImage2D:function(){try{a.compressedTexSubImage2D(...arguments)}catch(a){p("WebGLState:",a)}},compressedTexSubImage3D:function(){try{a.compressedTexSubImage3D(...arguments)}catch(a){p("WebGLState:",a)}},scissor:function(b){!1===M.equals(b)&&(a.scissor(b.x,b.y,b.z,b.w),M.copy(b))},viewport:function(b){!1===N.equals(b)&&(a.viewport(b.x,b.y,b.z,b.w),N.copy(b))},reset:function(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),d.setReversed(!1),a.clearDepth(1),a.stencilMask(0xffffffff),a.stencilFunc(a.ALWAYS,0,0xffffffff),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},i={},I=null,J={},j={},f={},k=new WeakMap,l=[],m=null,n=!1,o=null,q=null,s=null,t=null,u=null,v=null,w=null,x=new aL(0,0,0),y=0,z=!1,A=null,B=null,C=null,D=null,E=null,M.set(0,0,a.canvas.width,a.canvas.height),N.set(0,0,a.canvas.width,a.canvas.height),c.reset(),d.reset(),e.reset()}}}function f2(a,b,c,d,e,f,j){let l=b.has("WEBGL_multisampled_render_to_texture")?b.get("WEBGL_multisampled_render_to_texture"):null,m=!(typeof navigator>"u")&&/OculusBrowser/g.test(navigator.userAgent),n=new F,q=new WeakMap,r=new Set,s,t=new WeakMap,u=new Set,v=new FinalizationRegistry(a=>u.delete(a)),w=!1;try{w="u">typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch{}function x(a,b){return w?new OffscreenCanvas(a,b):k("canvas")}function y(a,b,c){let d=1,e=ad(a);if((e.width>c||e.height>c)&&(d=c/Math.max(e.width,e.height)),d<1)if(!("u">typeof HTMLImageElement&&a instanceof HTMLImageElement||"u">typeof HTMLCanvasElement&&a instanceof HTMLCanvasElement||"u">typeof ImageBitmap&&a instanceof ImageBitmap||"u">typeof VideoFrame&&a instanceof VideoFrame))return"data"in a&&o("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+")."),a;else{let c=Math.floor(d*e.width),f=Math.floor(d*e.height);void 0===s&&(s=x(c,f));let g=b?x(c,f):s;return g.width=c,g.height=f,g.getContext("2d").drawImage(a,0,0,c,f),o("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+c+"x"+f+")."),g}return a}function z(a){return a.generateMipmaps}function A(b){a.generateMipmap(b)}function B(c,d,e,f,g,j=!1){let k;if(null!==c){if(void 0!==a[c])return a[c];o("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+c+"'")}f&&((k=b.get("EXT_texture_norm16"))||o("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let l=d;if(d===a.RED&&(e===a.FLOAT&&(l=a.R32F),e===a.HALF_FLOAT&&(l=a.R16F),e===a.UNSIGNED_BYTE&&(l=a.R8),e===a.UNSIGNED_SHORT&&k&&(l=k.R16_EXT),e===a.SHORT&&k&&(l=k.R16_SNORM_EXT)),d===a.RED_INTEGER&&(e===a.UNSIGNED_BYTE&&(l=a.R8UI),e===a.UNSIGNED_SHORT&&(l=a.R16UI),e===a.UNSIGNED_INT&&(l=a.R32UI),e===a.BYTE&&(l=a.R8I),e===a.SHORT&&(l=a.R16I),e===a.INT&&(l=a.R32I)),d===a.RG&&(e===a.FLOAT&&(l=a.RG32F),e===a.HALF_FLOAT&&(l=a.RG16F),e===a.UNSIGNED_BYTE&&(l=a.RG8),e===a.UNSIGNED_SHORT&&k&&(l=k.RG16_EXT),e===a.SHORT&&k&&(l=k.RG16_SNORM_EXT)),d===a.RG_INTEGER&&(e===a.UNSIGNED_BYTE&&(l=a.RG8UI),e===a.UNSIGNED_SHORT&&(l=a.RG16UI),e===a.UNSIGNED_INT&&(l=a.RG32UI),e===a.BYTE&&(l=a.RG8I),e===a.SHORT&&(l=a.RG16I),e===a.INT&&(l=a.RG32I)),d===a.RGB_INTEGER&&(e===a.UNSIGNED_BYTE&&(l=a.RGB8UI),e===a.UNSIGNED_SHORT&&(l=a.RGB16UI),e===a.UNSIGNED_INT&&(l=a.RGB32UI),e===a.BYTE&&(l=a.RGB8I),e===a.SHORT&&(l=a.RGB16I),e===a.INT&&(l=a.RGB32I)),d===a.RGBA_INTEGER&&(e===a.UNSIGNED_BYTE&&(l=a.RGBA8UI),e===a.UNSIGNED_SHORT&&(l=a.RGBA16UI),e===a.UNSIGNED_INT&&(l=a.RGBA32UI),e===a.BYTE&&(l=a.RGBA8I),e===a.SHORT&&(l=a.RGBA16I),e===a.INT&&(l=a.RGBA32I)),d===a.RGB&&(e===a.UNSIGNED_SHORT&&k&&(l=k.RGB16_EXT),e===a.SHORT&&k&&(l=k.RGB16_SNORM_EXT),e===a.UNSIGNED_INT_5_9_9_9_REV&&(l=a.RGB9_E5),e===a.UNSIGNED_INT_10F_11F_11F_REV&&(l=a.R11F_G11F_B10F)),d===a.RGBA){let b=j?h:O.getTransfer(g);e===a.FLOAT&&(l=a.RGBA32F),e===a.HALF_FLOAT&&(l=a.RGBA16F),e===a.UNSIGNED_BYTE&&(l=b===i?a.SRGB8_ALPHA8:a.RGBA8),e===a.UNSIGNED_SHORT&&k&&(l=k.RGBA16_EXT),e===a.SHORT&&k&&(l=k.RGBA16_SNORM_EXT),e===a.UNSIGNED_SHORT_4_4_4_4&&(l=a.RGBA4),e===a.UNSIGNED_SHORT_5_5_5_1&&(l=a.RGB5_A1)}return(l===a.R16F||l===a.R32F||l===a.RG16F||l===a.RG32F||l===a.RGBA16F||l===a.RGBA32F)&&b.get("EXT_color_buffer_float"),l}function C(b,c){let d;return b?null===c||1014===c||1020===c?d=a.DEPTH24_STENCIL8:1015===c?d=a.DEPTH32F_STENCIL8:1012===c&&(d=a.DEPTH24_STENCIL8,o("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):null===c||1014===c||1020===c?d=a.DEPTH_COMPONENT24:1015===c?d=a.DEPTH_COMPONENT32F:1012===c&&(d=a.DEPTH_COMPONENT16),d}function D(a,b){return!0===z(a)||a.isFramebufferTexture&&1003!==a.minFilter&&1006!==a.minFilter?Math.log2(Math.max(b.width,b.height))+1:a.mipmaps.length>0?a.mipmaps.length:a.isCompressedTexture&&Array.isArray(a.image)?b.mipmaps.length:1}function E(a){let b=new WeakRef(a);d.get(a).__ref=b,u.add(b),v.register(a,b,b)}function G(a){let b=d.get(a).__ref;void 0!==b&&(u.delete(b),v.unregister(b))}function H(a){J(a.target)}function I(a){K(a.target)}function J(a){a.removeEventListener("dispose",H),G(a),function(a){let b=d.get(a);if(void 0===b.__webglInit)return;let c=a.source,e=t.get(c);if(e){let d=e[b.__cacheKey];d.usedTimes--,0===d.usedTimes&&L(a),0===Object.keys(e).length&&t.delete(c)}d.remove(a)}(a),a.isVideoTexture&&q.delete(a),a.isHTMLTexture&&r.delete(a)}function K(b){b.removeEventListener("dispose",I),G(b),function(b){let c=d.get(b);c.__depthDisposeCallback&&c.__depthDisposeCallback();let e=b.depthTexture;if(e&&e.renderTarget===b&&J(e),b.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(c.__webglFramebuffer[b]))for(let d=0;d<c.__webglFramebuffer[b].length;d++)a.deleteFramebuffer(c.__webglFramebuffer[b][d]);else a.deleteFramebuffer(c.__webglFramebuffer[b]);c.__webglDepthbuffer&&a.deleteRenderbuffer(c.__webglDepthbuffer[b])}else{if(Array.isArray(c.__webglFramebuffer))for(let b=0;b<c.__webglFramebuffer.length;b++)a.deleteFramebuffer(c.__webglFramebuffer[b]);else a.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&a.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&a.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let b=0;b<c.__webglColorRenderbuffer.length;b++)c.__webglColorRenderbuffer[b]&&a.deleteRenderbuffer(c.__webglColorRenderbuffer[b]);c.__webglDepthRenderbuffer&&a.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let f=b.textures;for(let b=0,c=f.length;b<c;b++){let c=d.get(f[b]);c.__webglTexture&&(a.deleteTexture(c.__webglTexture),j.memory.textures--),d.remove(f[b])}d.remove(b)}(b)}function L(b){let c=d.get(b);a.deleteTexture(c.__webglTexture);let e=b.source,f=t.get(e);delete f[c.__cacheKey],j.memory.textures--}let M=0;function N(b,e){var f;let g,h=d.get(b);if(b.isVideoTexture&&(f=b,g=j.render.frame,q.get(f)!==g&&(q.set(f,g),f.update())),!1===b.isRenderTargetTexture&&!0!==b.isExternalTexture&&b.version>0&&h.__version!==b.version){let a=b.image;if(null===a)o("WebGLRenderer: Texture marked for update but no image data found.");else{if(!1!==a.complete)return void W(h,b,e);o("WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(h.__webglTexture=b.sourceTexture?b.sourceTexture:null);c.bindTexture(a.TEXTURE_2D,h.__webglTexture,a.TEXTURE0+e)}function P(b,g){let h=d.get(b);b.version>0&&h.__version!==b.version?function(b,g,h){if(6!==g.image.length)return;let i=U(b,g),j=g.source;c.bindTexture(a.TEXTURE_CUBE_MAP,b.__webglTexture,a.TEXTURE0+h);let k=d.get(j);if(j.version!==k.__version||!0===i){let b;c.activeTexture(a.TEXTURE0+h);let d=O.getPrimaries(O.workingColorSpace),l=""===g.colorSpace?null:O.getPrimaries(g.colorSpace),m=""===g.colorSpace||d===l?a.NONE:a.BROWSER_DEFAULT_WEBGL;c.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,g.flipY),c.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),c.pixelStorei(a.UNPACK_ALIGNMENT,g.unpackAlignment),c.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,m);let n=g.isCompressedTexture||g.image[0].isCompressedTexture,p=g.image[0]&&g.image[0].isDataTexture,q=[];for(let a=0;a<6;a++)n||p?q[a]=p?g.image[a].image:g.image[a]:q[a]=y(g.image[a],!0,e.maxCubemapSize),q[a]=ac(g,q[a]);let r=q[0],s=f.convert(g.format,g.colorSpace),t=f.convert(g.type),u=B(g.internalFormat,s,t,g.normalized,g.colorSpace),v=!0!==g.isVideoTexture,w=void 0===k.__version||!0===i,x=j.dataReady,E=D(g,r);if(T(a.TEXTURE_CUBE_MAP,g),g.isDepthTexture){if(u=C(1027===g.format,g.type),w)if(v)c.texStorage2D(a.TEXTURE_CUBE_MAP,1,u,r.width,r.height);else for(let b=0;b<6;b++)c.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,u,r.width,r.height,0,s,t,null)}else if(n){v&&w&&c.texStorage2D(a.TEXTURE_CUBE_MAP,E,u,r.width,r.height);for(let d=0;d<6;d++){b=q[d].mipmaps;for(let e=0;e<b.length;e++){let f=b[e];1023!==g.format?null!==s?v?x&&c.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e,0,0,f.width,f.height,s,f.data):c.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e,u,f.width,f.height,0,f.data):o("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?x&&c.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e,0,0,f.width,f.height,s,t,f.data):c.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e,u,f.width,f.height,0,s,t,f.data)}}}else{if(b=g.mipmaps,v&&w){b.length>0&&E++;let d=ad(q[0]);c.texStorage2D(a.TEXTURE_CUBE_MAP,E,u,d.width,d.height)}for(let d=0;d<6;d++)if(p){v?x&&c.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,0,0,0,q[d].width,q[d].height,s,t,q[d].data):c.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,0,u,q[d].width,q[d].height,0,s,t,q[d].data);for(let e=0;e<b.length;e++){let f=b[e].image[d].image;v?x&&c.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e+1,0,0,f.width,f.height,s,t,f.data):c.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e+1,u,f.width,f.height,0,s,t,f.data)}}else{v?x&&c.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,0,0,0,s,t,q[d]):c.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,0,u,s,t,q[d]);for(let e=0;e<b.length;e++){let f=b[e];v?x&&c.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e+1,0,0,s,t,f.image[d]):c.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,e+1,u,s,t,f.image[d])}}}z(g)&&!0===g.mipmapsAutoUpdate&&A(a.TEXTURE_CUBE_MAP),k.__version=j.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}(h,b,g):c.bindTexture(a.TEXTURE_CUBE_MAP,h.__webglTexture,a.TEXTURE0+g)}let Q={1e3:a.REPEAT,1001:a.CLAMP_TO_EDGE,1002:a.MIRRORED_REPEAT},R={1003:a.NEAREST,1004:a.NEAREST_MIPMAP_NEAREST,1005:a.NEAREST_MIPMAP_LINEAR,1006:a.LINEAR,1007:a.LINEAR_MIPMAP_NEAREST,1008:a.LINEAR_MIPMAP_LINEAR},S={512:a.NEVER,519:a.ALWAYS,513:a.LESS,515:a.LEQUAL,514:a.EQUAL,518:a.GEQUAL,516:a.GREATER,517:a.NOTEQUAL};function T(c,f){if(1015===f.type&&!1===b.has("OES_texture_float_linear")&&(1006===f.magFilter||1007===f.magFilter||1005===f.magFilter||1008===f.magFilter||1006===f.minFilter||1007===f.minFilter||1005===f.minFilter||1008===f.minFilter)&&o("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(c,a.TEXTURE_WRAP_S,Q[f.wrapS]),a.texParameteri(c,a.TEXTURE_WRAP_T,Q[f.wrapT]),(c===a.TEXTURE_3D||c===a.TEXTURE_2D_ARRAY)&&a.texParameteri(c,a.TEXTURE_WRAP_R,Q[f.wrapR]),a.texParameteri(c,a.TEXTURE_MAG_FILTER,R[f.magFilter]),a.texParameteri(c,a.TEXTURE_MIN_FILTER,R[f.minFilter]),f.compareFunction&&(a.texParameteri(c,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(c,a.TEXTURE_COMPARE_FUNC,S[f.compareFunction])),!0===b.has("EXT_texture_filter_anisotropic")&&1003!==f.magFilter&&(1005===f.minFilter||1008===f.minFilter)&&(1015!==f.type||!1!==b.has("OES_texture_float_linear"))&&(f.anisotropy>1||d.get(f).__currentAnisotropy)){let g=b.get("EXT_texture_filter_anisotropic");a.texParameterf(c,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,e.getMaxAnisotropy())),d.get(f).__currentAnisotropy=f.anisotropy}}function U(b,c){let d,e=!1;void 0===b.__webglInit&&(b.__webglInit=!0,c.addEventListener("dispose",H),E(c));let f=c.source,g=t.get(f);void 0===g&&(g={},t.set(f,g));let h=((d=[]).push(c.wrapS),d.push(c.wrapT),d.push(c.wrapR||0),d.push(c.magFilter),d.push(c.minFilter),d.push(c.anisotropy),d.push(c.internalFormat),d.push(c.format),d.push(c.type),d.push(c.generateMipmaps),d.push(c.mipmapsAutoUpdate),d.push(c.premultiplyAlpha),d.push(c.flipY),d.push(c.unpackAlignment),d.push(c.colorSpace),d.join());if(h!==b.__cacheKey){void 0===g[h]&&(g[h]={texture:a.createTexture(),usedTimes:0},j.memory.textures++,e=!0),g[h].usedTimes++;let d=g[b.__cacheKey];void 0!==d&&(g[b.__cacheKey].usedTimes--,0===d.usedTimes&&L(c)),b.__cacheKey=h,b.__webglTexture=g[h].texture}return e}function V(a,b,c){return Math.floor(Math.floor(a/c)/b)}function W(b,g,h){let i=a.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(i=a.TEXTURE_2D_ARRAY),g.isData3DTexture&&(i=a.TEXTURE_3D);let j=U(b,g),k=g.source;c.bindTexture(i,b.__webglTexture,a.TEXTURE0+h);let l=d.get(k);if(k.version!==l.__version||!0===j){if(c.activeTexture(a.TEXTURE0+h),("u">typeof ImageBitmap&&g.image instanceof ImageBitmap)==!1){let b=O.getPrimaries(O.workingColorSpace),d=""===g.colorSpace?null:O.getPrimaries(g.colorSpace),e=""===g.colorSpace||b===d?a.NONE:a.BROWSER_DEFAULT_WEBGL;c.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,g.flipY),c.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),c.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,e)}c.pixelStorei(a.UNPACK_ALIGNMENT,g.unpackAlignment);let b=y(g.image,!1,e.maxTextureSize);b=ac(g,b);let d=f.convert(g.format,g.colorSpace),m=f.convert(g.type),n=B(g.internalFormat,d,m,g.normalized,g.colorSpace,g.isVideoTexture);T(i,g);let p,q=g.mipmaps,s=!0!==g.isVideoTexture,t=void 0===l.__version||!0===j,u=k.dataReady,v=D(g,b);if(g.isDepthTexture)n=C(1027===g.format,g.type),t&&(s?c.texStorage2D(a.TEXTURE_2D,1,n,b.width,b.height):c.texImage2D(a.TEXTURE_2D,0,n,b.width,b.height,0,d,m,null));else if(g.isDataTexture)if(q.length>0){s&&t&&c.texStorage2D(a.TEXTURE_2D,v,n,q[0].width,q[0].height);for(let b=0,e=q.length;b<e;b++)p=q[b],s?u&&c.texSubImage2D(a.TEXTURE_2D,b,0,0,p.width,p.height,d,m,p.data):c.texImage2D(a.TEXTURE_2D,b,n,p.width,p.height,0,d,m,p.data);g.generateMipmaps=!1}else s?(t&&c.texStorage2D(a.TEXTURE_2D,v,n,b.width,b.height),u&&function(b,d,e,f){let g=b.updateRanges;if(0===g.length)c.texSubImage2D(a.TEXTURE_2D,0,0,0,d.width,d.height,e,f,d.data);else{g.sort((a,b)=>a.start-b.start);let h=0;for(let a=1;a<g.length;a++){let b=g[h],c=g[a],e=b.start+b.count,f=V(c.start,d.width,4),i=V(b.start,d.width,4);c.start<=e+1&&f===i&&V(c.start+c.count-1,d.width,4)===f?b.count=Math.max(b.count,c.start+c.count-b.start):g[++h]=c}g.length=h+1;let i=c.getParameter(a.UNPACK_ROW_LENGTH),j=c.getParameter(a.UNPACK_SKIP_PIXELS),k=c.getParameter(a.UNPACK_SKIP_ROWS);c.pixelStorei(a.UNPACK_ROW_LENGTH,d.width);for(let b=0,h=g.length;b<h;b++){let h=g[b],i=Math.floor(h.start/4),j=Math.ceil(h.count/4),k=i%d.width,l=Math.floor(i/d.width);c.pixelStorei(a.UNPACK_SKIP_PIXELS,k),c.pixelStorei(a.UNPACK_SKIP_ROWS,l),c.texSubImage2D(a.TEXTURE_2D,0,k,l,j,1,e,f,d.data)}b.clearUpdateRanges(),c.pixelStorei(a.UNPACK_ROW_LENGTH,i),c.pixelStorei(a.UNPACK_SKIP_PIXELS,j),c.pixelStorei(a.UNPACK_SKIP_ROWS,k)}}(g,b,d,m)):c.texImage2D(a.TEXTURE_2D,0,n,b.width,b.height,0,d,m,b.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){s&&t&&c.texStorage3D(a.TEXTURE_2D_ARRAY,v,n,q[0].width,q[0].height,b.depth);for(let e=0,f=q.length;e<f;e++)if(p=q[e],1023!==g.format)if(null!==d)if(s){if(u)if(g.layerUpdates.size>0){let b=dX(p.width,p.height,g.format,g.type);for(let f of g.layerUpdates){let g=p.data.subarray(f*b/p.data.BYTES_PER_ELEMENT,(f+1)*b/p.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,e,0,0,f,p.width,p.height,1,d,g)}}else c.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,e,0,0,0,p.width,p.height,b.depth,d,p.data)}else c.compressedTexImage3D(a.TEXTURE_2D_ARRAY,e,n,p.width,p.height,b.depth,0,p.data,0,0);else o("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else s?u&&c.texSubImage3D(a.TEXTURE_2D_ARRAY,e,0,0,0,p.width,p.height,b.depth,d,m,p.data):c.texImage3D(a.TEXTURE_2D_ARRAY,e,n,p.width,p.height,b.depth,0,d,m,p.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{s&&t&&c.texStorage2D(a.TEXTURE_2D,v,n,q[0].width,q[0].height);for(let b=0,e=q.length;b<e;b++)p=q[b],1023!==g.format?null!==d?s?u&&c.compressedTexSubImage2D(a.TEXTURE_2D,b,0,0,p.width,p.height,d,p.data):c.compressedTexImage2D(a.TEXTURE_2D,b,n,p.width,p.height,0,p.data):o("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):s?u&&c.texSubImage2D(a.TEXTURE_2D,b,0,0,p.width,p.height,d,m,p.data):c.texImage2D(a.TEXTURE_2D,b,n,p.width,p.height,0,d,m,p.data)}else if(g.isDataArrayTexture)if(s){if(t&&c.texStorage3D(a.TEXTURE_2D_ARRAY,v,n,b.width,b.height,b.depth),u)if(g.layerUpdates.size>0){let e=dX(b.width,b.height,g.format,g.type);for(let f of g.layerUpdates){let g=b.data.subarray(f*e/b.data.BYTES_PER_ELEMENT,(f+1)*e/b.data.BYTES_PER_ELEMENT);c.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,f,b.width,b.height,1,d,m,g)}g.clearLayerUpdates()}else c.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,b.width,b.height,b.depth,d,m,b.data)}else c.texImage3D(a.TEXTURE_2D_ARRAY,0,n,b.width,b.height,b.depth,0,d,m,b.data);else if(g.isData3DTexture)s?(t&&c.texStorage3D(a.TEXTURE_3D,v,n,b.width,b.height,b.depth),u&&c.texSubImage3D(a.TEXTURE_3D,0,0,0,0,b.width,b.height,b.depth,d,m,b.data)):c.texImage3D(a.TEXTURE_3D,0,n,b.width,b.height,b.depth,0,d,m,b.data);else if(g.isFramebufferTexture){if(t)if(s)c.texStorage2D(a.TEXTURE_2D,v,n,b.width,b.height);else{let e=b.width,f=b.height;for(let b=0;b<v;b++)c.texImage2D(a.TEXTURE_2D,b,n,e,f,0,d,m,null),e>>=1,f>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in a){let c=a.canvas;if(c.hasAttribute("layoutsubtree")||c.setAttribute("layoutsubtree","true"),b.parentNode!==c){c.appendChild(b),r.add(g),c.onpaint=a=>{let b=a.changedElements;for(let a of r)b.includes(a.image)&&(a.needsUpdate=!0)},c.requestPaint();return}if(3===a.texElementImage2D.length)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,b);else{let c=a.RGBA,d=a.RGBA,e=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,c,d,e,b)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(q.length>0){if(s&&t){let b=ad(q[0]);c.texStorage2D(a.TEXTURE_2D,v,n,b.width,b.height)}for(let b=0,e=q.length;b<e;b++)p=q[b],s?u&&c.texSubImage2D(a.TEXTURE_2D,b,0,0,d,m,p):c.texImage2D(a.TEXTURE_2D,b,n,d,m,p);g.generateMipmaps=!1}else if(s){if(t){let d=ad(b);c.texStorage2D(a.TEXTURE_2D,v,n,d.width,d.height)}u&&c.texSubImage2D(a.TEXTURE_2D,0,0,0,d,m,b)}else c.texImage2D(a.TEXTURE_2D,0,n,d,m,b);z(g)&&!0===g.mipmapsAutoUpdate&&A(i),l.__version=k.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function X(b,e,g,h,i,j){let k=f.convert(g.format,g.colorSpace),m=f.convert(g.type),n=B(g.internalFormat,k,m,g.normalized,g.colorSpace),o=d.get(e),p=d.get(g);if(p.__renderTarget=e,!o.__hasExternalTextures){let b=Math.max(1,e.width>>j),d=Math.max(1,e.height>>j);i===a.TEXTURE_3D||i===a.TEXTURE_2D_ARRAY?c.texImage3D(i,j,n,b,d,e.depth,0,k,m,null):c.texImage2D(i,j,n,b,d,0,k,m,null)}c.bindFramebuffer(a.FRAMEBUFFER,b),ab(e)?l.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,h,i,p.__webglTexture,0,aa(e)):(i===a.TEXTURE_2D||i>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,h,i,p.__webglTexture,j),c.bindFramebuffer(a.FRAMEBUFFER,null)}function Y(b,c,d){if(a.bindRenderbuffer(a.RENDERBUFFER,b),c.depthBuffer){let e=c.depthTexture,f=e&&e.isDepthTexture?e.type:null,g=C(c.stencilBuffer,f),h=c.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ab(c)?l.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,aa(c),g,c.width,c.height):d?a.renderbufferStorageMultisample(a.RENDERBUFFER,aa(c),g,c.width,c.height):a.renderbufferStorage(a.RENDERBUFFER,g,c.width,c.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,h,a.RENDERBUFFER,b)}else{let b=c.textures;for(let e=0;e<b.length;e++){let g=b[e],h=f.convert(g.format,g.colorSpace),i=f.convert(g.type),j=B(g.internalFormat,h,i,g.normalized,g.colorSpace);ab(c)?l.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,aa(c),j,c.width,c.height):d?a.renderbufferStorageMultisample(a.RENDERBUFFER,aa(c),j,c.width,c.height):a.renderbufferStorage(a.RENDERBUFFER,j,c.width,c.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Z(b,e,f){let g=!0===e.isWebGLCubeRenderTarget;if(c.bindFramebuffer(a.FRAMEBUFFER,b),!(e.depthTexture&&e.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let h=d.get(e.depthTexture);h.__renderTarget=e;let i=g?e.depthTexture.image[0]:e.depthTexture.image;h.__webglTexture&&i.width===e.width&&i.height===e.height||(i.width=e.width,i.height=e.height,e.depthTexture.needsUpdate=!0),g?P(e.depthTexture,0):N(e.depthTexture,0);let j=h.__webglTexture,k=aa(e),m=g?a.TEXTURE_CUBE_MAP_POSITIVE_X+f:a.TEXTURE_2D,n=1027===e.depthTexture.format?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(1026===e.depthTexture.format)ab(e)?l.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,n,m,j,0,k):a.framebufferTexture2D(a.FRAMEBUFFER,n,m,j,0);else if(1027===e.depthTexture.format)ab(e)?l.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,n,m,j,0,k):a.framebufferTexture2D(a.FRAMEBUFFER,n,m,j,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(b){let e=d.get(b),f=!0===b.isWebGLCubeRenderTarget;if(e.__boundDepthTexture!==b.depthTexture){let a=b.depthTexture;if(e.__depthDisposeCallback&&e.__depthDisposeCallback(),a){let b=()=>{delete e.__boundDepthTexture,delete e.__depthDisposeCallback,a.removeEventListener("dispose",b)};a.addEventListener("dispose",b),e.__depthDisposeCallback=b}e.__boundDepthTexture=a}if(b.depthTexture&&!e.__autoAllocateDepthBuffer)if(f)for(let a=0;a<6;a++)Z(e.__webglFramebuffer[a],b,a);else b.texture.mipmaps.length>0?Z(e.__webglFramebuffer[0],b,0):Z(e.__webglFramebuffer,b,0);else if(f){e.__webglDepthbuffer=[];for(let d=0;d<6;d++)if(c.bindFramebuffer(a.FRAMEBUFFER,e.__webglFramebuffer[d]),void 0===e.__webglDepthbuffer[d])e.__webglDepthbuffer[d]=a.createRenderbuffer(),Y(e.__webglDepthbuffer[d],b,!1);else{let c=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,f=e.__webglDepthbuffer[d];a.bindRenderbuffer(a.RENDERBUFFER,f),a.framebufferRenderbuffer(a.FRAMEBUFFER,c,a.RENDERBUFFER,f)}}else if(b.texture.mipmaps.length>0?c.bindFramebuffer(a.FRAMEBUFFER,e.__webglFramebuffer[0]):c.bindFramebuffer(a.FRAMEBUFFER,e.__webglFramebuffer),void 0===e.__webglDepthbuffer)e.__webglDepthbuffer=a.createRenderbuffer(),Y(e.__webglDepthbuffer,b,!1);else{let c=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,d=e.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,d),a.framebufferRenderbuffer(a.FRAMEBUFFER,c,a.RENDERBUFFER,d)}c.bindFramebuffer(a.FRAMEBUFFER,null)}let _=[];function aa(a){return Math.min(e.maxSamples,a.samples)}function ab(a){let c=d.get(a);return a.samples>0&&!0===b.has("WEBGL_multisampled_render_to_texture")&&!1!==c.__useRenderToTexture}function ac(a,b){let c=a.colorSpace,d=a.format,e=a.type;return!0===a.isCompressedTexture||!0===a.isVideoTexture||c!==g&&""!==c&&(O.getTransfer(c)===i?(1023!==d||1009!==e)&&o("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):p("WebGLTextures: Unsupported texture color space:",c)),b}function ad(a){return"u">typeof HTMLImageElement&&a instanceof HTMLImageElement?(n.width=a.naturalWidth||a.width,n.height=a.naturalHeight||a.height):"u">typeof VideoFrame&&a instanceof VideoFrame?(n.width=a.displayWidth,n.height=a.displayHeight):(n.width=a.width,n.height=a.height),n}this.allocateTextureUnit=function(){let a=M;return a>=e.maxTextures&&o("WebGLTextures: Trying to use "+(a+1)+" texture units while this GPU supports only "+e.maxTextures),M+=1,a},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(a){M=a},this.setTexture2D=N,this.setTexture2DArray=function(b,e){let f=d.get(b);!1===b.isRenderTargetTexture&&b.version>0&&f.__version!==b.version?W(f,b,e):(b.isExternalTexture&&(f.__webglTexture=b.sourceTexture?b.sourceTexture:null),c.bindTexture(a.TEXTURE_2D_ARRAY,f.__webglTexture,a.TEXTURE0+e))},this.setTexture3D=function(b,e){let f=d.get(b);!1===b.isRenderTargetTexture&&b.version>0&&f.__version!==b.version?W(f,b,e):c.bindTexture(a.TEXTURE_3D,f.__webglTexture,a.TEXTURE0+e)},this.setTextureCube=P,this.rebindTextures=function(b,c,e){let f=d.get(b);void 0!==c&&X(f.__webglFramebuffer,b,b.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),void 0!==e&&$(b)},this.setupRenderTarget=function(b){let e=b.texture,g=d.get(b),h=d.get(e);b.addEventListener("dispose",I),E(b);let i=b.textures,k=!0===b.isWebGLCubeRenderTarget,l=i.length>1;if(l||(void 0===h.__webglTexture&&(h.__webglTexture=a.createTexture()),h.__version=e.version,j.memory.textures++),k){g.__webglFramebuffer=[];for(let b=0;b<6;b++)if(e.mipmaps.length>0){g.__webglFramebuffer[b]=[];for(let c=0;c<e.mipmaps.length;c++)g.__webglFramebuffer[b][c]=a.createFramebuffer()}else g.__webglFramebuffer[b]=a.createFramebuffer()}else{if(e.mipmaps.length>0){g.__webglFramebuffer=[];for(let b=0;b<e.mipmaps.length;b++)g.__webglFramebuffer[b]=a.createFramebuffer()}else g.__webglFramebuffer=a.createFramebuffer();if(l)for(let b=0,c=i.length;b<c;b++){let c=d.get(i[b]);void 0===c.__webglTexture&&(c.__webglTexture=a.createTexture(),j.memory.textures++)}if(b.samples>0&&!1===ab(b)){g.__webglMultisampledFramebuffer=a.createFramebuffer(),g.__webglColorRenderbuffer=[],c.bindFramebuffer(a.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let c=0;c<i.length;c++){let d=i[c];g.__webglColorRenderbuffer[c]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,g.__webglColorRenderbuffer[c]);let e=f.convert(d.format,d.colorSpace),h=f.convert(d.type),j=B(d.internalFormat,e,h,d.normalized,d.colorSpace,!0===b.isXRRenderTarget),k=aa(b);a.renderbufferStorageMultisample(a.RENDERBUFFER,k,j,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+c,a.RENDERBUFFER,g.__webglColorRenderbuffer[c])}a.bindRenderbuffer(a.RENDERBUFFER,null),b.depthBuffer&&(g.__webglDepthRenderbuffer=a.createRenderbuffer(),Y(g.__webglDepthRenderbuffer,b,!0)),c.bindFramebuffer(a.FRAMEBUFFER,null)}}if(k){c.bindTexture(a.TEXTURE_CUBE_MAP,h.__webglTexture),T(a.TEXTURE_CUBE_MAP,e);for(let c=0;c<6;c++)if(e.mipmaps.length>0)for(let d=0;d<e.mipmaps.length;d++)X(g.__webglFramebuffer[c][d],b,e,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+c,d);else X(g.__webglFramebuffer[c],b,e,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+c,0);z(e)?A(a.TEXTURE_CUBE_MAP):e.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,e.mipmaps.length-1),c.unbindTexture()}else if(l){for(let e=0,f=i.length;e<f;e++){let f=i[e],h=d.get(f),j=a.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(j=b.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),c.bindTexture(j,h.__webglTexture),T(j,f),X(g.__webglFramebuffer,b,f,a.COLOR_ATTACHMENT0+e,j,0),z(f)&&A(j)}c.unbindTexture()}else{let d=a.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(d=b.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),c.bindTexture(d,h.__webglTexture),T(d,e),e.mipmaps.length>0)for(let c=0;c<e.mipmaps.length;c++)X(g.__webglFramebuffer[c],b,e,a.COLOR_ATTACHMENT0,d,c);else X(g.__webglFramebuffer,b,e,a.COLOR_ATTACHMENT0,d,0);z(e)?A(d):e.mipmaps.length>0&&a.texParameteri(d,a.TEXTURE_MAX_LEVEL,e.mipmaps.length-1),c.unbindTexture()}b.depthBuffer&&$(b)},this.updateRenderTargetMipmap=function(b){let e=b.textures;for(let f=0,g=e.length;f<g;f++){let g=e[f];if(z(g)&&!0===g.mipmapsAutoUpdate){let e=b.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?a.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D,f=d.get(g).__webglTexture;c.bindTexture(e,f),A(e),c.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(!1===ab(b)){let e=b.textures,f=b.width,g=b.height,h=a.COLOR_BUFFER_BIT,i=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=d.get(b),k=e.length>1;if(k)for(let b=0;b<e.length;b++)c.bindFramebuffer(a.FRAMEBUFFER,j.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+b,a.RENDERBUFFER,null),c.bindFramebuffer(a.FRAMEBUFFER,j.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+b,a.TEXTURE_2D,null,0);c.bindFramebuffer(a.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?c.bindFramebuffer(a.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):c.bindFramebuffer(a.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let c=0;c<e.length;c++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(h|=a.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(h|=a.STENCIL_BUFFER_BIT)),k){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,j.__webglColorRenderbuffer[c]);let b=d.get(e[c]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,b,0)}a.blitFramebuffer(0,0,f,g,0,0,f,g,h,a.NEAREST),!0===m&&(_.length=0,_.push(a.COLOR_ATTACHMENT0+c),b.depthBuffer&&!1===b.storeMultisampledDepthBuffer&&_.push(i),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,_))}if(c.bindFramebuffer(a.READ_FRAMEBUFFER,null),c.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),k)for(let b=0;b<e.length;b++){c.bindFramebuffer(a.FRAMEBUFFER,j.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+b,a.RENDERBUFFER,j.__webglColorRenderbuffer[b]);let f=d.get(e[b]).__webglTexture;c.bindFramebuffer(a.FRAMEBUFFER,j.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+b,a.TEXTURE_2D,f,0)}c.bindFramebuffer(a.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&!1===b.storeMultisampledDepthBuffer&&m){let c=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[c])}}},this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ab,this.dispose=function(){for(let a of u){let b=a.deref();void 0!==b&&(!0===b.isRenderTarget?K(b):J(b))}u.clear(),r.clear()}}function f3(a,b){return{convert:function(c,d=""){let e,f=O.getTransfer(d);if(1009===c)return a.UNSIGNED_BYTE;if(1017===c)return a.UNSIGNED_SHORT_4_4_4_4;if(1018===c)return a.UNSIGNED_SHORT_5_5_5_1;if(35902===c)return a.UNSIGNED_INT_5_9_9_9_REV;if(35899===c)return a.UNSIGNED_INT_10F_11F_11F_REV;if(1010===c)return a.BYTE;if(1011===c)return a.SHORT;if(1012===c)return a.UNSIGNED_SHORT;if(1013===c)return a.INT;if(1014===c)return a.UNSIGNED_INT;if(1015===c)return a.FLOAT;if(1016===c)return a.HALF_FLOAT;if(1021===c)return a.ALPHA;if(1022===c)return a.RGB;if(1023===c)return a.RGBA;if(1026===c)return a.DEPTH_COMPONENT;if(1027===c)return a.DEPTH_STENCIL;if(1028===c)return a.RED;if(1029===c)return a.RED_INTEGER;if(1030===c)return a.RG;if(1031===c)return a.RG_INTEGER;if(1033===c)return a.RGBA_INTEGER;if(33776===c||33777===c||33778===c||33779===c)if(f===i)if(null===(e=b.get("WEBGL_compressed_texture_s3tc_srgb")))return null;else{if(33776===c)return e.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(33777===c)return e.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(33778===c)return e.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(33779===c)return e.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(null===(e=b.get("WEBGL_compressed_texture_s3tc")))return null;if(33776===c)return e.COMPRESSED_RGB_S3TC_DXT1_EXT;if(33777===c)return e.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(33778===c)return e.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(33779===c)return e.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(35840===c||35841===c||35842===c||35843===c)if(null===(e=b.get("WEBGL_compressed_texture_pvrtc")))return null;else{if(35840===c)return e.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(35841===c)return e.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(35842===c)return e.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(35843===c)return e.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(36196===c||37492===c||37496===c||37488===c||37489===c||37490===c||37491===c)if(null===(e=b.get("WEBGL_compressed_texture_etc")))return null;else{if(36196===c||37492===c)return f===i?e.COMPRESSED_SRGB8_ETC2:e.COMPRESSED_RGB8_ETC2;if(37496===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:e.COMPRESSED_RGBA8_ETC2_EAC;if(37488===c)return e.COMPRESSED_R11_EAC;if(37489===c)return e.COMPRESSED_SIGNED_R11_EAC;if(37490===c)return e.COMPRESSED_RG11_EAC;if(37491===c)return e.COMPRESSED_SIGNED_RG11_EAC}if(37808===c||37809===c||37810===c||37811===c||37812===c||37813===c||37814===c||37815===c||37816===c||37817===c||37818===c||37819===c||37820===c||37821===c)if(null===(e=b.get("WEBGL_compressed_texture_astc")))return null;else{if(37808===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:e.COMPRESSED_RGBA_ASTC_4x4_KHR;if(37809===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:e.COMPRESSED_RGBA_ASTC_5x4_KHR;if(37810===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:e.COMPRESSED_RGBA_ASTC_5x5_KHR;if(37811===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:e.COMPRESSED_RGBA_ASTC_6x5_KHR;if(37812===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:e.COMPRESSED_RGBA_ASTC_6x6_KHR;if(37813===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:e.COMPRESSED_RGBA_ASTC_8x5_KHR;if(37814===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:e.COMPRESSED_RGBA_ASTC_8x6_KHR;if(37815===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:e.COMPRESSED_RGBA_ASTC_8x8_KHR;if(37816===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:e.COMPRESSED_RGBA_ASTC_10x5_KHR;if(37817===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:e.COMPRESSED_RGBA_ASTC_10x6_KHR;if(37818===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:e.COMPRESSED_RGBA_ASTC_10x8_KHR;if(37819===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:e.COMPRESSED_RGBA_ASTC_10x10_KHR;if(37820===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:e.COMPRESSED_RGBA_ASTC_12x10_KHR;if(37821===c)return f===i?e.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:e.COMPRESSED_RGBA_ASTC_12x12_KHR}if(36492===c||36494===c||36495===c)if(null===(e=b.get("EXT_texture_compression_bptc")))return null;else{if(36492===c)return f===i?e.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:e.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(36494===c)return e.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(36495===c)return e.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(36283===c||36284===c||36285===c||36286===c)if(null===(e=b.get("EXT_texture_compression_rgtc")))return null;else{if(36283===c)return e.COMPRESSED_RED_RGTC1_EXT;if(36284===c)return e.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(36285===c)return e.COMPRESSED_RED_GREEN_RGTC2_EXT;if(36286===c)return e.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return 1020===c?a.UNSIGNED_INT_24_8:void 0!==a[c]?a[c]:null}}}var f4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f5=`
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

}`,f6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(a,b){if(null===this.texture){let c=new cf(a.texture);(a.depthNear!==b.depthNear||a.depthFar!==b.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=c}}getMesh(a){if(null!==this.texture&&null===this.mesh){let b=a.cameras[0].viewport,c=new da({vertexShader:f4,fragmentShader:f5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:b.z},depthHeight:{value:b.w}}});this.mesh=new bV(new c0(20,20),c)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f7=class extends s{constructor(a,b){super();let c=this,d=null,e=1,f=null,g="local-floor",h=1,i=null,j=null,k=null,l=null,m=null,n=null,p="u">typeof XRWebGLBinding,q=new f6,r={},s=b.getContextAttributes(),t=null,u=null,v=[],x=[],y=new F,z=null,A=null,B=new dJ;B.viewport=new Z;let C=new dJ;C.viewport=new Z;let D=[B,C],E=new dO,G=null,H=null;function I(a){let b=x.indexOf(a.inputSource);if(-1===b)return;let c=v[b];void 0!==c&&(c.update(a.inputSource,a.frame,i||f),c.dispatchEvent({type:a.type,data:a.inputSource}))}function J(){d.removeEventListener("select",I),d.removeEventListener("selectstart",I),d.removeEventListener("selectend",I),d.removeEventListener("squeeze",I),d.removeEventListener("squeezestart",I),d.removeEventListener("squeezeend",I),d.removeEventListener("end",J),d.removeEventListener("inputsourceschange",K);for(let a=0;a<v.length;a++){let b=x[a];null!==b&&(x[a]=null,v[a].disconnect(b))}for(let a in G=null,H=null,q.reset(),r)delete r[a];if(a.setRenderTarget(t),m=null,l=null,k=null,d=null,u=null,N.stop(),c.isPresenting=!1,a.setPixelRatio(z),a.setSize(y.width,y.height,!1),null!==A){let a=A.camera;a.fov=A.fov,a.zoom=A.zoom,a.updateProjectionMatrix(),A=null}c.dispatchEvent({type:"sessionend"})}function K(a){for(let b=0;b<a.removed.length;b++){let c=a.removed[b],d=x.indexOf(c);d>=0&&(x[d]=null,v[d].disconnect(c))}for(let b=0;b<a.added.length;b++){let c=a.added[b],d=x.indexOf(c);if(-1===d){for(let a=0;a<v.length;a++)if(a>=x.length){x.push(c),d=a;break}else if(null===x[a]){x[a]=c,d=a;break}if(-1===d)break}let e=v[d];e&&e.connect(c)}}function L(a,b){null===b?a.matrixWorld.copy(a.matrix):a.matrixWorld.multiplyMatrices(b.matrixWorld,a.matrix),a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let b=v[a];return void 0===b&&(b=new aG,v[a]=b),b.getTargetRaySpace()},this.getControllerGrip=function(a){let b=v[a];return void 0===b&&(b=new aG,v[a]=b),b.getGripSpace()},this.getHand=function(a){let b=v[a];return void 0===b&&(b=new aG,v[a]=b),b.getHandSpace()},this.setFramebufferScaleFactor=function(a){e=a,!0===c.isPresenting&&o("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){g=a,!0===c.isPresenting&&o("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return i||f},this.setReferenceSpace=function(a){i=a},this.getBaseLayer=function(){return null!==l?l:m},this.getBinding=function(){return null===k&&p&&(k=new XRWebGLBinding(d,b)),k},this.getFrame=function(){return n},this.getSession=function(){return d},this.setSession=async function(j){if(null!==(d=j)){if(t=a.getRenderTarget(),d.addEventListener("select",I),d.addEventListener("selectstart",I),d.addEventListener("selectend",I),d.addEventListener("squeeze",I),d.addEventListener("squeezestart",I),d.addEventListener("squeezeend",I),d.addEventListener("end",J),d.addEventListener("inputsourceschange",K),!0!==s.xrCompatible&&await b.makeXRCompatible(),z=a.getPixelRatio(),a.getSize(y),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let c=null,f=null,g=null;s.depth&&(g=s.stencil?b.DEPTH24_STENCIL8:b.DEPTH_COMPONENT24,c=s.stencil?1027:1026,f=s.stencil?1020:1014);let h={colorFormat:b.RGBA8,depthFormat:g,scaleFactor:e};l=(k=this.getBinding()).createProjectionLayer(h),d.updateRenderState({layers:[l]}),a.setPixelRatio(1),a.setSize(l.textureWidth,l.textureHeight,!1),u=new _(l.textureWidth,l.textureHeight,{format:1023,type:1009,depthTexture:new cd(l.textureWidth,l.textureHeight,f,void 0,void 0,void 0,void 0,void 0,void 0,c),stencilBuffer:s.stencil,colorSpace:a.outputColorSpace,samples:4*!!s.antialias,resolveDepthBuffer:!1===l.ignoreDepthValues,resolveStencilBuffer:!1===l.ignoreDepthValues,storeMultisampledDepthBuffer:!1===l.ignoreDepthValues,storeMultisampledStencilBuffer:!1===l.ignoreDepthValues})}else{let c={antialias:s.antialias,alpha:!0,depth:s.depth,stencil:s.stencil,framebufferScaleFactor:e};m=new XRWebGLLayer(d,b,c),d.updateRenderState({baseLayer:m}),a.setPixelRatio(1),a.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new _(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:a.outputColorSpace,stencilBuffer:s.stencil,resolveDepthBuffer:!1===m.ignoreDepthValues,resolveStencilBuffer:!1===m.ignoreDepthValues,storeMultisampledDepthBuffer:!1===m.ignoreDepthValues,storeMultisampledStencilBuffer:!1===m.ignoreDepthValues})}u.isXRRenderTarget=!0,this.setFoveation(h),i=null,f=await d.requestReferenceSpace(g),N.setContext(d),N.start(),c.isPresenting=!0,c.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(null!==d)return d.environmentBlendMode},this.getDepthTexture=function(){return q.getDepthTexture()},this.updateCamera=function(a){var b,c,e;if(null===d)return;let f=a.near,g=a.far;null!==q.texture&&(q.depthNear>0&&(f=q.depthNear),q.depthFar>0&&(g=q.depthFar)),E.near=C.near=B.near=f,E.far=C.far=B.far=g,(G!==E.near||H!==E.far)&&(d.updateRenderState({depthNear:E.near,depthFar:E.far}),G=E.near,H=E.far),E.layers.mask=6|a.layers.mask,B.layers.mask=-5&E.layers.mask,C.layers.mask=-3&E.layers.mask;let h=a.parent,i=E.cameras;L(E,h);for(let a=0;a<i.length;a++)L(i[a],h);E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrixInverse.copy(B.projectionMatrixInverse),null===A&&a.isPerspectiveCamera&&(A={camera:a,fov:a.fov,zoom:a.zoom}),b=a,c=E,null===(e=h)?b.matrix.copy(c.matrixWorld):(b.matrix.copy(e.matrixWorld),b.matrix.invert(),b.matrix.multiply(c.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(c.projectionMatrix),b.projectionMatrixInverse.copy(c.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*w*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)},this.getCamera=function(){return E},this.getFoveation=function(){if(null!==l||null!==m)return h},this.setFoveation=function(a){h=a,null!==l&&(l.fixedFoveation=a),null!==m&&void 0!==m.fixedFoveation&&(m.fixedFoveation=a)},this.hasDepthSensing=function(){return null!==q.texture},this.getDepthSensingMesh=function(){return q.getMesh(E)},this.getCameraTexture=function(a){return r[a]};let M=null,N=new dY;N.setAnimationLoop(function(b,e){if(j=e.getViewerPose(i||f),n=e,null!==j){let b=j.views;null!==m&&(a.setRenderTargetFramebuffer(u,m.framebuffer),a.setRenderTarget(u));let e=!1;b.length!==E.cameras.length&&(E.cameras.length=0,e=!0);for(let c=0;c<b.length;c++){let d=b[c],f=null;if(null!==m)f=m.getViewport(d);else{let b=k.getViewSubImage(l,d);f=b.viewport,0===c&&(a.setRenderTargetTextures(u,b.colorTexture,b.depthStencilTexture),a.setRenderTarget(u))}let g=D[c];void 0===g&&((g=new dJ).layers.enable(c),g.viewport=new Z,D[c]=g),g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.projectionMatrix.fromArray(d.projectionMatrix),g.projectionMatrixInverse.copy(g.projectionMatrix).invert(),g.viewport.set(f.x,f.y,f.width,f.height),0===c&&(E.matrix.copy(g.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),!0===e&&E.cameras.push(g)}let f=d.enabledFeatures;if(f&&f.includes("depth-sensing")&&"gpu-optimized"==d.depthUsage&&p){let a=(k=c.getBinding()).getDepthInformation(b[0]);a&&a.isValid&&a.texture&&q.init(a,d.renderState)}if(f&&f.includes("camera-access")&&p){a.state.unbindTexture(),k=c.getBinding();for(let a=0;a<b.length;a++){let c=b[a].camera;if(c){let a=r[c];a||(a=new cf,r[c]=a);let b=k.getCameraImage(c);a.sourceTexture=b}}}}for(let a=0;a<v.length;a++){let b=x[a],c=v[a];null!==b&&void 0!==c&&c.update(b,e,i||f)}M&&M(b,e),e.detectedPlanes&&c.dispatchEvent({type:"planesdetected",data:e}),n=null}),this.setAnimationLoop=function(a){M=a},this.dispose=function(){}}},f8=new ac,f9=new K;function ga(a,b){function c(a,b){!0===a.matrixAutoUpdate&&a.updateMatrix(),b.value.copy(a.matrix)}function d(a,d){a.opacity.value=d.opacity,d.color&&a.diffuse.value.copy(d.color),d.emissive&&a.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(a.map.value=d.map,c(d.map,a.mapTransform)),d.alphaMap&&(a.alphaMap.value=d.alphaMap,c(d.alphaMap,a.alphaMapTransform)),d.bumpMap&&(a.bumpMap.value=d.bumpMap,c(d.bumpMap,a.bumpMapTransform),a.bumpScale.value=d.bumpScale,1===d.side&&(a.bumpScale.value*=-1)),d.normalMap&&(a.normalMap.value=d.normalMap,c(d.normalMap,a.normalMapTransform),a.normalScale.value.copy(d.normalScale),1===d.side&&a.normalScale.value.negate()),d.displacementMap&&(a.displacementMap.value=d.displacementMap,c(d.displacementMap,a.displacementMapTransform),a.displacementScale.value=d.displacementScale,a.displacementBias.value=d.displacementBias),d.emissiveMap&&(a.emissiveMap.value=d.emissiveMap,c(d.emissiveMap,a.emissiveMapTransform)),d.specularMap&&(a.specularMap.value=d.specularMap,c(d.specularMap,a.specularMapTransform)),d.alphaTest>0&&(a.alphaTest.value=d.alphaTest);let e=b.get(d),f=e.envMap,g=e.envMapRotation;f&&(a.envMap.value=f,a.envMapRotation.value.setFromMatrix4(f8.makeRotationFromEuler(g)).transpose(),f.isCubeTexture&&!1===f.isRenderTargetTexture&&a.envMapRotation.value.premultiply(f9),a.reflectivity.value=d.reflectivity,a.ior.value=d.ior,a.refractionRatio.value=d.refractionRatio),d.lightMap&&(a.lightMap.value=d.lightMap,a.lightMapIntensity.value=d.lightMapIntensity,c(d.lightMap,a.lightMapTransform)),d.aoMap&&(a.aoMap.value=d.aoMap,a.aoMapIntensity.value=d.aoMapIntensity,c(d.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(b,c){c.color.getRGB(b.fogColor.value,c7(a)),c.isFog?(b.fogNear.value=c.near,b.fogFar.value=c.far):c.isFogExp2&&(b.fogDensity.value=c.density)},refreshMaterialUniforms:function(a,e,f,g,h){var i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E;let F;e.isNodeMaterial?e.uniformsNeedUpdate=!1:e.isMeshBasicMaterial?d(a,e):e.isMeshLambertMaterial?(d(a,e),e.envMap&&(a.envMapIntensity.value=e.envMapIntensity)):e.isMeshToonMaterial?(d(a,e),i=a,(j=e).gradientMap&&(i.gradientMap.value=j.gradientMap)):e.isMeshPhongMaterial?(d(a,e),k=a,l=e,k.specular.value.copy(l.specular),k.shininess.value=Math.max(l.shininess,1e-4),e.envMap&&(a.envMapIntensity.value=e.envMapIntensity)):e.isMeshStandardMaterial?(d(a,e),m=a,n=e,m.metalness.value=n.metalness,n.metalnessMap&&(m.metalnessMap.value=n.metalnessMap,c(n.metalnessMap,m.metalnessMapTransform)),m.roughness.value=n.roughness,n.roughnessMap&&(m.roughnessMap.value=n.roughnessMap,c(n.roughnessMap,m.roughnessMapTransform)),n.envMap&&(m.envMapIntensity.value=n.envMapIntensity),e.isMeshPhysicalMaterial&&(o=a,p=e,q=h,o.ior.value=p.ior,p.diffuseRoughness>0&&(o.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(o.diffuseRoughnessMap.value=p.diffuseRoughnessMap,c(p.diffuseRoughnessMap,o.diffuseRoughnessMapTransform))),p.sheen>0&&(o.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),o.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(o.sheenColorMap.value=p.sheenColorMap,c(p.sheenColorMap,o.sheenColorMapTransform)),p.sheenRoughnessMap&&(o.sheenRoughnessMap.value=p.sheenRoughnessMap,c(p.sheenRoughnessMap,o.sheenRoughnessMapTransform))),p.clearcoat>0&&(o.clearcoat.value=p.clearcoat,o.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(o.clearcoatMap.value=p.clearcoatMap,c(p.clearcoatMap,o.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(o.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,c(p.clearcoatRoughnessMap,o.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(o.clearcoatNormalMap.value=p.clearcoatNormalMap,c(p.clearcoatNormalMap,o.clearcoatNormalMapTransform),o.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),1===p.side&&o.clearcoatNormalScale.value.negate())),p.dispersion>0&&(o.dispersion.value=p.dispersion),p.retroreflectivity>0&&(o.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(o.iridescence.value=p.iridescence,o.iridescenceIOR.value=p.iridescenceIOR,o.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,o.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(o.iridescenceMap.value=p.iridescenceMap,c(p.iridescenceMap,o.iridescenceMapTransform)),p.iridescenceThicknessMap&&(o.iridescenceThicknessMap.value=p.iridescenceThicknessMap,c(p.iridescenceThicknessMap,o.iridescenceThicknessMapTransform))),p.transmission>0&&(o.transmission.value=p.transmission,o.transmissionSamplerMap.value=q.texture,o.transmissionSamplerSize.value.set(q.width,q.height),p.transmissionMap&&(o.transmissionMap.value=p.transmissionMap,c(p.transmissionMap,o.transmissionMapTransform)),o.thickness.value=p.thickness,p.thicknessMap&&(o.thicknessMap.value=p.thicknessMap,c(p.thicknessMap,o.thicknessMapTransform)),o.attenuationDistance.value=p.attenuationDistance,o.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(o.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(o.anisotropyMap.value=p.anisotropyMap,c(p.anisotropyMap,o.anisotropyMapTransform))),o.specularIntensity.value=p.specularIntensity,o.specularColor.value.copy(p.specularColor),p.specularColorMap&&(o.specularColorMap.value=p.specularColorMap,c(p.specularColorMap,o.specularColorMapTransform)),p.specularIntensityMap&&(o.specularIntensityMap.value=p.specularIntensityMap,c(p.specularIntensityMap,o.specularIntensityMapTransform)))):e.isMeshMatcapMaterial?(d(a,e),r=a,(s=e).matcap&&(r.matcap.value=s.matcap)):e.isMeshDepthMaterial?d(a,e):e.isMeshDistanceMaterial?(d(a,e),t=a,u=e,F=b.get(u).light,t.referencePosition.value.setFromMatrixPosition(F.matrixWorld),t.nearDistance.value=F.shadow.camera.near,t.farDistance.value=F.shadow.camera.far):e.isMeshNormalMaterial?d(a,e):e.isLineBasicMaterial?(v=a,w=e,v.diffuse.value.copy(w.color),v.opacity.value=w.opacity,w.map&&(v.map.value=w.map,c(w.map,v.mapTransform)),e.isLineDashedMaterial&&(x=a,y=e,x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale)):e.isPointsMaterial?(z=a,A=e,B=f,C=g,z.diffuse.value.copy(A.color),z.opacity.value=A.opacity,z.size.value=A.size*B,z.scale.value=.5*C,A.map&&(z.map.value=A.map,c(A.map,z.uvTransform)),A.alphaMap&&(z.alphaMap.value=A.alphaMap,c(A.alphaMap,z.alphaMapTransform)),A.alphaTest>0&&(z.alphaTest.value=A.alphaTest)):e.isSpriteMaterial?(D=a,E=e,D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.rotation.value=E.rotation,E.map&&(D.map.value=E.map,c(E.map,D.mapTransform)),E.alphaMap&&(D.alphaMap.value=E.alphaMap,c(E.alphaMap,D.alphaMapTransform)),E.alphaTest>0&&(D.alphaTest.value=E.alphaTest)):e.isShadowMaterial?(a.color.value.copy(e.color),a.opacity.value=e.opacity):e.isShaderMaterial&&(e.uniformsNeedUpdate=!1)}}}function gb(a,b,c,d){let e={},f={};function g(b,c,d,e){if(!0===function(a,b,c,d){let e=a.value,f=b+"_"+c;if(Array.isArray(e)){void 0===d[f]&&(d[f]=[]);let a=d[f],b=!1;for(let c=0;c<e.length;c++)!0===i(e[c],a,c)&&(b=!0);return b}return i(e,d,f)}(b,c,d,e)){let c=b.__offset,d=b.value;if(Array.isArray(d)){let a=0;for(let c=0;c<d.length;c++){let e=d[c],f=j(e,!0);h(e,b.__data,a),a+=f.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,b.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,c,b.__data)}}function h(a,b,c){"number"==typeof a||"boolean"==typeof a?b[c]=a:a.isMatrix3?(b[c]=a.elements[0],b[c+1]=a.elements[1],b[c+2]=a.elements[2],b[c+3]=0,b[c+4]=a.elements[3],b[c+5]=a.elements[4],b[c+6]=a.elements[5],b[c+7]=0,b[c+8]=a.elements[6],b[c+9]=a.elements[7],b[c+10]=a.elements[8],b[c+11]=0):ArrayBuffer.isView(a)?b.set(a.subarray(0,b.length-c),c):a.toArray(b,c)}function i(a,b,c){if(void 0===b[c])return"number"==typeof a||"boolean"==typeof a?b[c]=a:ArrayBuffer.isView(a)?b[c]=a.slice():b[c]=a.clone(),!0;{let d=b[c];if("number"==typeof a||"boolean"==typeof a){if(d!==a)return b[c]=a,!0}else{if(ArrayBuffer.isView(a))return!0;if(!1===d.equals(a))return d.copy(a),!0}}return!1}function j(a,b){let c={boundary:0,storage:0};return"number"==typeof a||"boolean"==typeof a?(c.boundary=4,c.storage=4):a.isVector2?(c.boundary=8,c.storage=8):a.isVector3||a.isColor?(c.boundary=16,c.storage=12):a.isVector4?(c.boundary=16,c.storage=16):a.isMatrix3?(c.boundary=16,c.storage=48):a.isMatrix4?(c.boundary=16,c.storage=64):a.isTexture?o("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(a)?(c.boundary=16,c.storage=a.byteLength):o("WebGLRenderer: Unsupported uniform value type.",a),!0===b&&(c.boundary=16,c.storage=16*Math.ceil(c.storage/16)),c}function k(b){let c=b.target;c.removeEventListener("dispose",k),a.deleteBuffer(e[c.id]),delete e[c.id],delete f[c.id]}return{bind:function(a,b){let c=b.program;d.uniformBlockBinding(a,c,e[a.id])},update:function(c,h){var i;let l,m,n,o=e[c.id];void 0===o&&(function(a){let b=a.uniforms,c=0;for(let a=0,d=b.length;a<d;a++){let d=Array.isArray(b[a])?b[a]:[b[a]];for(let e=0,f=d.length;e<f;e++){let f=d[e],g=Array.isArray(f.value)?f.value:[f.value],h=Array.isArray(b[a])||Array.isArray(f.value),i=c;for(let a=0,b=g.length;a<b;a++){let b=j(g[a],h),d=c%16,e=d%b.boundary,f=d+e;c+=e,0!==f&&16-f<b.storage&&(c+=16-f),0===a&&(i=c),c+=b.storage}let k="int"===f.type?Int32Array:"uint"===f.type?Uint32Array:Float32Array;f.__data=new k((c-i)/Float32Array.BYTES_PER_ELEMENT),f.__offset=i}}let d=c%16;d>0&&(c+=16-d),a.__size=c,a.__cache={}}(c),i=c,l=a.createBuffer(),m=i.__size,n=i.usage,a.bindBuffer(a.UNIFORM_BUFFER,l),a.bufferData(a.UNIFORM_BUFFER,m,n),a.bindBuffer(a.UNIFORM_BUFFER,null),o=l,e[c.id]=o,c.addEventListener("dispose",k));let p=h.program;d.updateUBOMapping(c,p);let q=b.render.frame;f[c.id]!==q&&(function(b){let c=e[b.id],d=b.uniforms,f=b.__cache;a.bindBuffer(a.UNIFORM_BUFFER,c);for(let a=0,b=d.length;a<b;a++){let b=d[a];if(Array.isArray(b))for(let c=0,d=b.length;c<d;c++)g(b[c],a,c,f);else g(b,a,0,f)}a.bindBuffer(a.UNIFORM_BUFFER,null)}(c),f[c.id]=q)},dispose:function(){for(let b in e)a.deleteBuffer(e[b]);e={},f={}}}}f9.set(-1,0,0,0,1,0,0,0,1);var gc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gd=null,ge=class{constructor(a={}){let b,c,d,e,g,h,i,j,l,n,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,{canvas:F=((b=k("canvas")).style.display="block",b),context:G=null,depth:I=!0,stencil:J=!1,alpha:K=!1,antialias:L=!1,premultipliedAlpha:M=!0,preserveDrawingBuffer:N=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:Q=!1,reversedDepthBuffer:R=!1,outputBufferType:S=1009}=a;if(this.isWebGLRenderer=!0,null!==G){if("u">typeof WebGLRenderingContext&&G instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=G.getContextAttributes().alpha}else c=K;let T=new Set([1033,1031,1029]),U=new Set([1009,1014,1012,1020,1017,1018]),V=new Uint32Array(4),W=new Int32Array(4),X={textures:[],min:[],max:[],resolution:[]},Y=null,$=null,aa=[],ab=[],ad=null;this.domElement=F,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let ae=this,af=!1,ag=null,ah=null,ai=null,aj=null;this._outputColorSpace=f;let ak=0,al=0,am=null,an=-1,ao=null,ap=new Z,aq=new Z,ar=null,as=new aL(0),at=0,au=F.width,av=F.height,aw=1,ax=null,ay=null,az=new Z(0,0,au,av),aA=new Z(0,0,au,av),aB=!1,aC=new b8,aD=new ca,aE=!1,aF=!1,aG=new ac,aH=new H,aI=new Z,aJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},aK=!1;function aM(){return null===am?aw:1}let aN=G;function aO(a,b){return F.getContext(a,b)}try{if("setAttribute"in F&&F.setAttribute("data-engine","three.js r187"),F.addEventListener("webglcontextlost",aR,!1),F.addEventListener("webglcontextrestored",aS,!1),F.addEventListener("webglcontextcreationerror",aT,!1),null===aN){let a="webgl2";if(aN=aO(a,{alpha:!0,depth:I,stencil:J,antialias:L,premultipliedAlpha:M,preserveDrawingBuffer:N,powerPreference:P,failIfMajorPerformanceCaveat:Q}),null===aN)throw aO(a)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}aP()}catch(a){throw F.removeEventListener("webglcontextlost",aR,!1),F.removeEventListener("webglcontextrestored",aS,!1),F.removeEventListener("webglcontextcreationerror",aT,!1),p("WebGLRenderer: "+a.message),a}function aP(){(d=new ei(aN)).init(),C=new f3(aN,d),e=new d7(aN,d,a,C),g=new f1(aN,d),e.reversedDepthBuffer&&R&&g.buffers.depth.setReversed(!0),ah=aN.createFramebuffer(),ai=aN.createFramebuffer(),aj=aN.createFramebuffer(),h=new el(aN),i=new fK,j=new f2(aN,d,g,i,e,C,h),l=new eh(ae),n=new dZ(aN),D=new d5(aN,n),q=new ej(aN,n,h,D),r=new en(aN,q,n,D,h),z=new em(aN,e,j),w=new d8(i),s=new fJ(ae,l,d,e,D,w),t=new ga(ae,i),u=new fO,v=new fU(d),y=new d4(ae,l,g,r,c,M),x=new f0(ae,r,e),E=new gb(aN,h,e,g),A=new d6(aN,d,h),B=new ek(aN,d,h),h.programs=s.programs,ae.capabilities=e,ae.extensions=d,ae.properties=i,ae.renderLists=u,ae.shadowMap=x,ae.state=g,ae.info=h}1009!==S&&(ad=new ep(S,F.width,F.height,L,I,J));let aQ=new f7(ae,aN);function aR(a){a.preventDefault(),m("WebGLRenderer: Context Lost."),af=!0}function aS(){m("WebGLRenderer: Context Restored."),af=!1;let a=h.autoReset,b=x.enabled,c=x.autoUpdate,d=x.needsUpdate,e=x.type;aP(),h.autoReset=a,x.enabled=b,x.autoUpdate=c,x.needsUpdate=d,x.type=e}function aT(a){p("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function aU(a){var b,c;let d,e=a.target;e.removeEventListener("dispose",aU),c=b=e,void 0!==(d=i.get(c).programs)&&(d.forEach(function(a){s.releaseProgram(a)}),c.isShaderMaterial&&s.releaseShaderCache(c)),i.remove(b)}function aV(a,b,c,d){null!==ag&&a.isNodeMaterial&&ag.setObject(d,a),!0===aE&&w.setState(a,c,!1),!0===a.transparent&&2===a.side&&!1===a.forceSinglePass?(a.side=1,a.needsUpdate=!0,a4(a,b,d),a.side=0,a.needsUpdate=!0,a4(a,b,d),a.side=2):a4(a,b,d)}this.xr=aQ,this.getContext=function(){return aN},this.getContextAttributes=function(){return aN.getContextAttributes()},this.forceContextLoss=function(){let a=d.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){let a=d.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return aw},this.setPixelRatio=function(a){void 0!==a&&(aw=a,this.setSize(au,av,!1))},this.getSize=function(a){return a.set(au,av)},this.setSize=function(a,b,c=!0){aQ.isPresenting?o("WebGLRenderer: Can't change size while VR device is presenting."):(au=a,av=b,F.width=Math.floor(a*aw),F.height=Math.floor(b*aw),!0===c&&(F.style.width=a+"px",F.style.height=b+"px"),null!==ad&&ad.setSize(F.width,F.height),this.setViewport(0,0,a,b))},this.getDrawingBufferSize=function(a){return a.set(au*aw,av*aw).floor()},this.setDrawingBufferSize=function(a,b,c){au=a,av=b,aw=c,F.width=Math.floor(a*c),F.height=Math.floor(b*c),this.setViewport(0,0,a,b)},this.setEffects=function(a){if(1009===S)return void p("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");if(a){for(let b=0;b<a.length;b++)if(!0===a[b].isOutputPass){o("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ad.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(ap)},this.getViewport=function(a){return a.copy(az)},this.setViewport=function(a,b,c,d){a.isVector4?az.set(a.x,a.y,a.z,a.w):az.set(a,b,c,d),g.viewport(ap.copy(az).multiplyScalar(aM()).round())},this.getScissor=function(a){return a.copy(aA)},this.setScissor=function(a,b,c,d){a.isVector4?aA.set(a.x,a.y,a.z,a.w):aA.set(a,b,c,d),g.scissor(aq.copy(aA).multiplyScalar(aM()).round())},this.getScissorTest=function(){return aB},this.setScissorTest=function(a){g.setScissorTest(aB=a)},this.setOpaqueSort=function(a){ax=a},this.setTransparentSort=function(a){ay=a},this.getClearColor=function(a){return a.copy(y.getClearColor())},this.setClearColor=function(){y.setClearColor(...arguments)},this.getClearAlpha=function(){return y.getClearAlpha()},this.setClearAlpha=function(){y.setClearAlpha(...arguments)},this.clear=function(a=!0,b=!0,c=!0){let d=0;if(a){let a=!1;if(null!==am){let b=am.texture.format;a=T.has(b)}if(a){let a=am.texture.type,b=U.has(a),c=y.getClearColor(),d=y.getClearAlpha(),e=c.r,f=c.g,g=c.b;b?(V[0]=e,V[1]=f,V[2]=g,V[3]=d,aN.clearBufferuiv(aN.COLOR,0,V)):(W[0]=e,W[1]=f,W[2]=g,W[3]=d,aN.clearBufferiv(aN.COLOR,0,W))}else d|=aN.COLOR_BUFFER_BIT}b&&(d|=aN.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),c&&(d|=aN.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),0!==d&&aN.clear(d)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(a){a.setRenderer(this),ag=a},this.dispose=function(){F.removeEventListener("webglcontextlost",aR,!1),F.removeEventListener("webglcontextrestored",aS,!1),F.removeEventListener("webglcontextcreationerror",aT,!1),y.dispose(),u.dispose(),v.dispose(),j.dispose(),i.dispose(),l.dispose(),r.dispose(),q.dispose(),D.dispose(),E.dispose(),s.dispose(),aQ.dispose(),aQ.removeEventListener("sessionstart",aX),aQ.removeEventListener("sessionend",aY),aZ.stop()},this.renderBufferDirect=function(a,b,c,f,h,k){null===b&&(b=aJ);let m=h.isMesh&&0>h.matrixWorld.determinantAffine(),o=function(a,b,c,d,f){var h,k,m,n;let o,p,q;!0!==b.isScene&&(b=aJ),j.resetTextureUnits();let r=b.fog,s=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,u=null===am?ae.outputColorSpace:!0===am.isXRRenderTarget?am.texture.colorSpace:O.workingColorSpace,v=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,x=l.get(d.envMap||s,v),y=!0===d.vertexColors&&!!c.attributes.color&&4===c.attributes.color.itemSize,A=!!c.attributes.tangent&&(!!d.normalMap||d.anisotropy>0),B=!!c.morphAttributes.position,C=!!c.morphAttributes.normal,D=!!c.morphAttributes.color,F=0;d.toneMapped&&(null===am||!0===am.isXRRenderTarget)&&(F=ae.toneMapping);let G=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,H=void 0!==G?G.length:0,I=i.get(d),J=$.state.lights;if(!0===aE&&(!0===aF||a!==ao)){let b=a===ao&&d.id===an;w.setState(d,a,b)}let K=!1,L=!1;d.version===I.__version?I.needsLights&&I.lightsStateVersion!==J.state.version||f.isBatchedMesh&&!1===I.batching||!f.isBatchedMesh&&!0===I.batching||f.isBatchedMesh&&!0===I.batchingColor&&null===f._colorsTexture||f.isBatchedMesh&&!1===I.batchingColor&&null!==f._colorsTexture||f.isInstancedMesh&&!1===I.instancing||!f.isInstancedMesh&&!0===I.instancing||f.isSkinnedMesh&&!1===I.skinning||!f.isSkinnedMesh&&!0===I.skinning||f.isInstancedMesh&&!0===I.instancingColor&&null===f.instanceColor||f.isInstancedMesh&&!1===I.instancingColor&&null!==f.instanceColor||f.isInstancedMesh&&!0===I.instancingMorph&&null===f.morphTexture||f.isInstancedMesh&&!1===I.instancingMorph&&null!==f.morphTexture||I.envMap!==x||!0===d.fog&&I.fog!==r||void 0!==I.numClippingPlanes&&(I.numClippingPlanes!==w.numPlanes||I.numIntersection!==w.numIntersection)||I.vertexAlphas!==y||I.vertexTangents!==A||I.morphTargets!==B||I.morphNormals!==C||I.morphColors!==D||I.morphTargetsCount!==H||I.numLightProbeGrids!==a3($.state.lightProbeGridArray)?K=!0:(I.outputColorSpace!==u||I.toneMapping!==F)&&(L=!0):(K=!0,I.__version=d.version);let M=I.currentProgram;(!0===K||!0===L)&&(M=!0===L?(h=b,k=F,p=(o=i.get(d)).currentProgram.id+","+u+","+k,void 0===(q=o.programVariants.get(p))?(q=a4(d,h,f),o.programVariants.set(p,q)):(o.currentProgram=q,o.uniformsList=null,o.outputColorSpace=u,o.toneMapping=k),q):a4(d,b,f),ag&&d.isNodeMaterial&&ag.onUpdateProgram(d,M,I));let N=!1,P=!1,Q=!1,R=M.getUniforms(),S=I.uniforms;if(g.useProgram(M.program)&&(N=!0,P=!0,Q=!0),d.id!==an&&(an=d.id,P=!0),N||ao!==a){g.buffers.depth.getReversed()&&!0!==a.reversedDepth&&(a._reversedDepth=!0,a.updateProjectionMatrix()),R.setValue(aN,"projectionMatrix",a.projectionMatrix),R.setValue(aN,"viewMatrix",a.matrixWorldInverse);let b=R.map.cameraPosition;void 0!==b&&b.setValue(aN,aH.setFromMatrixPosition(a.matrixWorld)),e.logarithmicDepthBuffer&&R.setValue(aN,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(d.isMeshPhongMaterial||d.isMeshToonMaterial||d.isMeshLambertMaterial||d.isMeshBasicMaterial||d.isMeshStandardMaterial||d.isShaderMaterial)&&R.setValue(aN,"isOrthographic",!0===a.isOrthographicCamera),ao!==a&&(ao=a,P=!0,Q=!0)}if(I.needsLights&&(J.state.sunShadowMap.length>0&&R.setValue(aN,"sunShadowMap",J.state.sunShadowMap,j),J.state.directionalShadowMap.length>0&&R.setValue(aN,"directionalShadowMap",J.state.directionalShadowMap,j),J.state.spotShadowMap.length>0&&R.setValue(aN,"spotShadowMap",J.state.spotShadowMap,j),J.state.pointShadowMap.length>0&&R.setValue(aN,"pointShadowMap",J.state.pointShadowMap,j)),f.isSkinnedMesh){R.setOptional(aN,f,"bindMatrix"),R.setOptional(aN,f,"bindMatrixInverse");let a=f.skeleton;a&&(null===a.boneTexture&&a.computeBoneTexture(),R.setValue(aN,"boneTexture",a.boneTexture,j))}f.isBatchedMesh&&(R.setOptional(aN,f,"batchingTexture"),R.setValue(aN,"batchingTexture",f._matricesTexture,j),R.setOptional(aN,f,"batchingIdTexture"),R.setValue(aN,"batchingIdTexture",f._indirectTexture,j),R.setOptional(aN,f,"batchingColorTexture"),null!==f._colorsTexture&&R.setValue(aN,"batchingColorTexture",f._colorsTexture,j));let T=c.morphAttributes;if((void 0!==T.position||void 0!==T.normal||void 0!==T.color)&&z.update(f,c,M),(P||I.receiveShadow!==f.receiveShadow)&&(I.receiveShadow=f.receiveShadow,R.setValue(aN,"receiveShadow",f.receiveShadow)),(d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial)&&null===d.envMap&&null!==b.environment&&(S.envMapIntensity.value=b.environmentIntensity),void 0!==S.dfgLUT&&(S.dfgLUT.value=(null===gd&&((gd=new bX(gc,16,16,1030,1016)).name="DFG_LUT",gd.minFilter=1006,gd.magFilter=1006,gd.wrapS=1001,gd.wrapT=1001,gd.generateMipmaps=!1,gd.needsUpdate=!0),gd)),P){if(R.setValue(aN,"toneMappingExposure",ae.toneMappingExposure),I.needsLights&&(m=S,n=Q,m.ambientLightColor.needsUpdate=n,m.lightProbe.needsUpdate=n,m.sunLights.needsUpdate=n,m.sunLightShadows.needsUpdate=n,m.directionalLights.needsUpdate=n,m.directionalLightShadows.needsUpdate=n,m.pointLights.needsUpdate=n,m.pointLightShadows.needsUpdate=n,m.spotLights.needsUpdate=n,m.spotLightShadows.needsUpdate=n,m.rectAreaLights.needsUpdate=n,m.hemisphereLights.needsUpdate=n),r&&!0===d.fog&&t.refreshFogUniforms(S,r),t.refreshMaterialUniforms(S,d,aw,av,$.state.transmissionRenderTarget[a.id]),I.needsLights&&I.numLightProbeGrids>0){let a=0;for(let b of $.state.lightProbeGridArray)null!==b.texture&&(X.textures[a]=b.texture,X.min[a]=b.boundingBox.min,X.max[a]=b.boundingBox.max,X.resolution[a]=b.resolution,a++);for(let b in X)X[b].length=a;S.probesSH.value=X.textures,S.probesMin.value=X.min,S.probesMax.value=X.max,S.probesResolution.value=X.resolution}fl.upload(aN,a5(I),S,j)}if(d.isShaderMaterial&&!0===d.uniformsNeedUpdate&&(fl.upload(aN,a5(I),S,j),d.uniformsNeedUpdate=!1),d.isSpriteMaterial&&R.setValue(aN,"center",f.center),R.setValue(aN,"modelViewMatrix",f.modelViewMatrix),R.setValue(aN,"normalMatrix",f.normalMatrix),R.setValue(aN,"modelMatrix",f.matrixWorld),void 0!==d.uniformsGroups){let a=d.uniformsGroups;for(let b=0,c=a.length;b<c;b++){let c=a[b];E.update(c,M),E.bind(c,M)}}return M}(a,b,c,f,h);g.setMaterial(f,m);let p=c.index,r=1;if(!0===f.wireframe){if(void 0===(p=q.getWireframeAttribute(c)))return;r=2}let s=c.drawRange,u=c.attributes.position,v=s.start*r,x=(s.start+s.count)*r;null!==k&&(v=Math.max(v,k.start*r),x=Math.min(x,(k.start+k.count)*r)),null!==p?(v=Math.max(v,0),x=Math.min(x,p.count)):null!=u&&(v=Math.max(v,0),x=Math.min(x,u.count));let y=x-v;if(y<0||1/0===y)return;D.setup(h,f,o,c,p);let C,F=A;if(null!==p&&(C=n.get(p),(F=B).setIndex(C)),h.isMesh)!0===f.wireframe?(g.setLineWidth(f.wireframeLinewidth*aM()),F.setMode(aN.LINES)):F.setMode(aN.TRIANGLES);else if(h.isLine){let a=f.linewidth;void 0===a&&(a=1),g.setLineWidth(a*aM()),h.isLineSegments?F.setMode(aN.LINES):h.isLineLoop?F.setMode(aN.LINE_LOOP):F.setMode(aN.LINE_STRIP)}else h.isPoints?F.setMode(aN.POINTS):h.isSprite&&F.setMode(aN.TRIANGLES);if(h.isBatchedMesh)if(d.get("WEBGL_multi_draw"))F.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else{let a=h._multiDrawStarts,b=h._multiDrawCounts,c=h._multiDrawCount,d=p?n.get(p).bytesPerElement:1,e=i.get(f).currentProgram.getUniforms();for(let f=0;f<c;f++)e.setValue(aN,"_gl_DrawID",f),F.render(a[f]/d,b[f])}else if(h.isInstancedMesh)F.renderInstances(v,y,h.count);else if(c.isInstancedBufferGeometry){let a=void 0!==c._maxInstanceCount?c._maxInstanceCount:1/0,b=Math.min(c.instanceCount,a);F.renderInstances(v,y,b)}else F.render(v,y)},this.compile=function(a,b,c=null){null===c&&(c=a),null!==ag&&ag.renderStart(a,b,c),($=v.get(c)).init(b),ab.push($),c.traverseVisible(function(a){a.isLight&&a.layers.test(b.layers)&&($.pushLight(a),a.castShadow&&$.pushShadow(a))}),a!==c&&a.traverseVisible(function(a){a.isLight&&a.layers.test(b.layers)&&($.pushLight(a),a.castShadow&&$.pushShadow(a))}),$.setupLights(),null!==ag&&ag.updateLights($.state.lightsArray),aF=this.localClippingEnabled,!0===(aE=w.init(this.clippingPlanes,aF))&&w.setGlobalState(this.clippingPlanes,b),null!==ag&&x.render($.state.shadowsArray,c,b);let d=new Set;return a.traverse(function(a){if(!(a.isMesh||a.isPoints||a.isLine||a.isSprite))return;let e=a.material;if(e)if(Array.isArray(e))for(let f=0;f<e.length;f++){let g=e[f];aV(g,c,b,a),d.add(g)}else aV(e,c,b,a),d.add(e)}),$=ab.pop(),null!==ag&&ag.renderEnd(),d},this.compileAsync=function(a,b,c=null){let e=this.compile(a,b,c);return new Promise(b=>{function c(){(e.forEach(function(a){let b=i.get(a).currentProgram;(void 0===b||b.isReady())&&e.delete(a)}),0===e.size)?b(a):setTimeout(c,10)}null!==d.get("KHR_parallel_shader_compile")?c():setTimeout(c,10)})};let aW=null;function aX(){aZ.stop()}function aY(){aZ.start()}let aZ=new dY;function a$(a,b,c,d){if(!1===a.visible)return;if(a.layers.test(b.layers)){if(a.isGroup)c=a.renderOrder;else if(a.isLOD)!0===a.autoUpdate&&a.update(b);else if(a.isLight)$.pushLight(a),a.castShadow&&$.pushShadow(a);else if(a.isSprite){let e=b.isArrayCamera?aD:aC;if(!a.frustumCulled||a.intersectsFrustum(e)){d&&aI.setFromMatrixPosition(a.matrixWorld).applyMatrix4(aG);let e=r.update(a),f=a.material;f.visible&&Y.push(a,e,f,c,aI.z,null,b)}}else if(a.isMesh||a.isLine||a.isPoints){let e=b.isArrayCamera?aD:aC;if(!a.frustumCulled||a.intersectsFrustum(e)){let e=r.update(a),f=a.material;if(d&&(void 0!==a.boundingSphere?(null===a.boundingSphere&&a.computeBoundingSphere(),aI.copy(a.boundingSphere.center)):(null===e.boundingSphere&&e.computeBoundingSphere(),aI.copy(e.boundingSphere.center)),aI.applyMatrix4(a.matrixWorld).applyMatrix4(aG)),Array.isArray(f)){let d=e.groups;for(let g=0,h=d.length;g<h;g++){let h=d[g],i=f[h.materialIndex];i&&i.visible&&Y.push(a,e,i,c,aI.z,h,b)}}else f.visible&&Y.push(a,e,f,c,aI.z,null,b)}}}let e=a.children;for(let a=0,f=e.length;a<f;a++)a$(e[a],b,c,d)}function a_(a,b,c,d){let{opaque:e,transmissive:f,transparent:h}=a;$.setupLightsView(c),!0===aE&&w.setGlobalState(ae.clippingPlanes,c),d&&g.viewport(ap.copy(d)),e.length>0&&a1(e,b,c),f.length>0&&a1(f,b,c),h.length>0&&a1(h,b,c),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function a0(a,b,c,f){if((!0===c.isScene?c.overrideMaterial:null)!==null)return;if(void 0===$.state.transmissionRenderTarget[f.id]){let a=d.has("EXT_color_buffer_half_float")||d.has("EXT_color_buffer_float");$.state.transmissionRenderTarget[f.id]=new _(1,1,{generateMipmaps:!0,type:a?1016:1009,minFilter:1008,samples:Math.max(4,e.samples),stencilBuffer:J,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:O.workingColorSpace})}let g=$.state.transmissionRenderTarget[f.id],h=f.viewport||ap;g.setSize(h.z*ae.transmissionResolutionScale,h.w*ae.transmissionResolutionScale);let i=ae.getRenderTarget(),k=ae.getActiveCubeFace(),l=ae.getActiveMipmapLevel();ae.setRenderTarget(g),ae.getClearColor(as),(at=ae.getClearAlpha())<1&&ae.setClearColor(0xffffff,.5),ae.clear(),aK&&y.render(c);let m=ae.toneMapping;ae.toneMapping=0;let n=f.viewport;if(void 0!==f.viewport&&(f.viewport=void 0),$.setupLightsView(f),!0===aE&&w.setGlobalState(ae.clippingPlanes,f),a1(a,c,f),j.updateMultisampleRenderTarget(g),j.updateRenderTargetMipmap(g),!1===d.has("WEBGL_multisampled_render_to_texture")){let a=!1;for(let d=0,e=b.length;d<e;d++){let{object:e,geometry:g,material:h,group:i}=b[d];if(2===h.side&&e.layers.test(f.layers)){let b=h.side;h.side=1,h.needsUpdate=!0,a2(e,c,f,g,h,i),h.side=b,h.needsUpdate=!0,a=!0}}!0===a&&(j.updateMultisampleRenderTarget(g),j.updateRenderTargetMipmap(g))}ae.setRenderTarget(i,k,l),ae.setClearColor(as,at),void 0!==n&&(f.viewport=n),ae.toneMapping=m}function a1(a,b,c){let d=!0===b.isScene?b.overrideMaterial:null;for(let e=0,f=a.length;e<f;e++){let f=a[e],{object:g,geometry:h,group:i}=f,j=f.material;!0===j.allowOverride&&null!==d&&(j=d),g.layers.test(c.layers)&&a2(g,b,c,h,j,i)}}function a2(a,b,c,d,e,f){null!==ag&&e.isNodeMaterial&&ag.setObject(a,e),a.onBeforeRender(ae,b,c,d,e,f),a.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),e.onBeforeRender(ae,b,c,d,a,f),!0===e.transparent&&2===e.side&&!1===e.forceSinglePass?(e.side=1,e.needsUpdate=!0,ae.renderBufferDirect(c,b,d,e,a,f),e.side=0,e.needsUpdate=!0,ae.renderBufferDirect(c,b,d,e,a,f),e.side=2):ae.renderBufferDirect(c,b,d,e,a,f),a.onAfterRender(ae,b,c,d,e,f)}function a3(a){let b=0;for(let c of a)null!==c.texture&&b++;return b}function a4(a,b,c){var d;!0!==b.isScene&&(b=aJ);let e=i.get(a),f=$.state.lights,g=$.state.shadowsArray,h=f.state.version,j=s.getParameters(a,f.state,g,b,c,$.state.lightProbeGridArray),k=s.getProgramCacheKey(j),m=e.programs;e.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?b.environment:null,e.fog=b.fog;let n=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;e.envMap=l.get(a.envMap||e.environment,n),e.envMapRotation=null!==e.environment&&null===a.envMap?b.environmentRotation:a.envMapRotation,void 0===m&&(a.addEventListener("dispose",aU),e.programs=m=new Map,e.programVariants=new Map);let o=m.get(k);if(void 0!==o){if(e.currentProgram===o&&e.lightsStateVersion===h)return a6(a,j),o}else j.uniforms=s.getUniforms(a),null!==ag&&a.isNodeMaterial&&ag.build(a,c,j),a.onBeforeCompile(j,ae),o=s.acquireProgram(j,k),m.set(k,o),e.uniforms=j.uniforms;let p=e.uniforms;return(a.isShaderMaterial||a.isRawShaderMaterial)&&!0!==a.clipping||(p.clippingPlanes=w.uniform),a6(a,j),e.needsLights=(d=a).isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&!0===d.lights,e.lightsStateVersion=h,e.needsLights&&(p.ambientLightColor.value=f.state.ambient,p.lightProbe.value=f.state.probe,p.sunLights.value=f.state.sun,p.sunLightShadows.value=f.state.sunShadow,p.directionalLights.value=f.state.directional,p.directionalLightShadows.value=f.state.directionalShadow,p.spotLights.value=f.state.spot,p.spotLightShadows.value=f.state.spotShadow,p.rectAreaLights.value=f.state.rectArea,p.ltc_1.value=f.state.rectAreaLTC1,p.ltc_2.value=f.state.rectAreaLTC2,p.pointLights.value=f.state.point,p.pointLightShadows.value=f.state.pointShadow,p.hemisphereLights.value=f.state.hemi,p.sunShadowMatrix.value=f.state.sunShadowMatrix,p.sunShadowCascade.value=f.state.sunShadowCascade,p.directionalShadowMatrix.value=f.state.directionalShadowMatrix,p.spotLightMatrix.value=f.state.spotLightMatrix,p.spotLightMap.value=f.state.spotLightMap,p.pointShadowMatrix.value=f.state.pointShadowMatrix),e.numLightProbeGrids=a3($.state.lightProbeGridArray),e.currentProgram=o,e.uniformsList=null,o}function a5(a){if(null===a.uniformsList){let b=a.currentProgram.getUniforms();a.uniformsList=fl.seqWithValue(b.seq,a.uniforms)}return a.uniformsList}function a6(a,b){let c=i.get(a);c.outputColorSpace=b.outputColorSpace,c.batching=b.batching,c.batchingColor=b.batchingColor,c.instancing=b.instancing,c.instancingColor=b.instancingColor,c.instancingMorph=b.instancingMorph,c.skinning=b.skinning,c.morphTargets=b.morphTargets,c.morphNormals=b.morphNormals,c.morphColors=b.morphColors,c.morphTargetsCount=b.morphTargetsCount,c.numClippingPlanes=b.numClippingPlanes,c.numIntersection=b.numClipIntersection,c.vertexAlphas=b.vertexAlphas,c.vertexTangents=b.vertexTangents,c.toneMapping=b.toneMapping}function a7(a){let b=i.get(a);return(b.__readFormat!==a.format||b.__readType!==a.type)&&(b.__readFormat=a.format,b.__readType=a.type,b.__formatReadable=e.textureFormatReadable(a.format),b.__typeReadable=e.textureTypeReadable(a.type)),b}aZ.setAnimationLoop(function(a){aW&&aW(a)}),"u">typeof self&&aZ.setContext(self),this.setAnimationLoop=function(a){aW=a,aQ.setAnimationLoop(a),null===a?aZ.stop():aZ.start()},aQ.addEventListener("sessionstart",aX),aQ.addEventListener("sessionend",aY),this.render=function(a,b){if(void 0!==b&&!0!==b.isCamera)return void p("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===af)return;null!==ag&&ag.renderStart(a,b);let c=!0===aQ.enabled&&!0===aQ.isPresenting,d=null!==ad&&(null===am||c)&&ad.begin(ae,am);if(!0===a.matrixWorldAutoUpdate&&a.updateMatrixWorld(),null===b.parent&&!0===b.matrixWorldAutoUpdate&&b.updateMatrixWorld(),!0===aQ.enabled&&!0===aQ.isPresenting&&(null===ad||!1===ad.isCompositing())&&(!0===aQ.cameraAutoUpdate&&aQ.updateCamera(b),b=aQ.getCamera()),!0===a.isScene&&a.onBeforeRender(ae,a,b,am),($=v.get(a,ab.length)).init(b),$.state.textureUnits=j.getTextureUnits(),ab.push($),aG.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?aD.setFromArrayCamera(b):aC.setFromProjectionMatrix(aG,2e3,b.reversedDepth),aF=this.localClippingEnabled,aE=w.init(this.clippingPlanes,aF),(Y=u.get(a,aa.length)).init(),aa.push(Y),this.info.render.frame++,!0===aQ.enabled&&!0===aQ.isPresenting){let a=ae.xr.getDepthSensingMesh();null!==a&&a$(a,b,-1/0,ae.sortObjects)}a$(a,b,0,ae.sortObjects),Y.finish(),null!==ag&&ag.updateLights($.state.lightsArray),!0===ae.sortObjects&&Y.sort(ax,ay),(aK=!1===aQ.enabled||!1===aQ.isPresenting||!1===aQ.hasDepthSensing())&&y.addToRenderList(Y,a),!0===this.info.autoReset&&this.info.reset(),!0===aE&&w.beginShadows();let e=$.state.shadowsArray;if(x.render(e,a,b),!0===aE&&w.endShadows(),(d&&ad.hasRenderPass())===!1){let c=Y.opaque,d=Y.transmissive;if($.setupLights(),b.isArrayCamera){let e=b.cameras;if(d.length>0)for(let b=0,f=e.length;b<f;b++)a0(c,d,a,e[b]);aK&&y.render(a);for(let b=0,c=e.length;b<c;b++){let c=e[b];a_(Y,a,c,c.viewport)}}else d.length>0&&a0(c,d,a,b),aK&&y.render(a),a_(Y,a,b)}null!==am&&0===al&&(j.updateMultisampleRenderTarget(am),j.updateRenderTargetMipmap(am)),d&&ad.end(ae),!0===a.isScene&&a.onAfterRender(ae,a,b),D.resetDefaultState(),an=-1,ao=null,ab.pop(),ab.length>0?($=ab[ab.length-1],j.setTextureUnits($.state.textureUnits),!0===aE&&w.setGlobalState(ae.clippingPlanes,$.state.camera)):$=null,aa.pop(),Y=aa.length>0?aa[aa.length-1]:null,null!==ag&&ag.renderEnd()},this.getActiveCubeFace=function(){return ak},this.getActiveMipmapLevel=function(){return al},this.getRenderTarget=function(){return am},this.setRenderTargetTextures=function(a,b,c){let d=i.get(a);d.__autoAllocateDepthBuffer=!1===a.resolveDepthBuffer,!1===d.__autoAllocateDepthBuffer&&(d.__useRenderToTexture=!1),i.get(a.texture).__webglTexture=b,i.get(a.depthTexture).__webglTexture=d.__autoAllocateDepthBuffer?void 0:c,d.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,b){let c=i.get(a);c.__webglFramebuffer=b,c.__useDefaultFramebuffer=void 0===b},this.setRenderTarget=function(a,b=0,c=0){am=a,ak=b,al=c;let d=null,e=!1,f=!1;if(a){let h=i.get(a);if(void 0!==h.__useDefaultFramebuffer){g.bindFramebuffer(aN.FRAMEBUFFER,h.__webglFramebuffer),ap.copy(a.viewport),aq.copy(a.scissor),ar=a.scissorTest,g.viewport(ap),g.scissor(aq),g.setScissorTest(ar),an=-1;return}if(void 0===h.__webglFramebuffer)j.setupRenderTarget(a);else if(h.__hasExternalTextures)j.rebindTextures(a,i.get(a.texture).__webglTexture,i.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){let b=a.depthTexture;if(h.__boundDepthTexture!==b){if(null!==b&&i.has(b)&&(a.width!==b.image.width||a.height!==b.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(a)}}let k=a.texture;(k.isData3DTexture||k.isDataArrayTexture||k.isCompressedArrayTexture)&&(f=!0);let l=i.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(d=Array.isArray(l[b])?l[b][c]:l[b],e=!0):d=a.samples>0&&!1===j.useMultisampledRTT(a)?i.get(a).__webglMultisampledFramebuffer:Array.isArray(l)?l[c]:l,ap.copy(a.viewport),aq.copy(a.scissor),ar=a.scissorTest}else ap.copy(az).multiplyScalar(aw).floor(),aq.copy(aA).multiplyScalar(aw).floor(),ar=aB;if(0!==c&&(d=ah),g.bindFramebuffer(aN.FRAMEBUFFER,d)&&g.drawBuffers(a,d),g.viewport(ap),g.scissor(aq),g.setScissorTest(ar),e){let d=i.get(a.texture);aN.framebufferTexture2D(aN.FRAMEBUFFER,aN.COLOR_ATTACHMENT0,aN.TEXTURE_CUBE_MAP_POSITIVE_X+b,d.__webglTexture,c)}else if(f)for(let d=0;d<a.textures.length;d++){let e=i.get(a.textures[d]);aN.framebufferTextureLayer(aN.FRAMEBUFFER,aN.COLOR_ATTACHMENT0+d,e.__webglTexture,c,b)}else if(null!==a&&0!==c){let b=i.get(a.texture);aN.framebufferTexture2D(aN.FRAMEBUFFER,aN.COLOR_ATTACHMENT0,aN.TEXTURE_2D,b.__webglTexture,c)}an=-1},this.readRenderTargetPixels=function(a,b,c,d,e,f,h,j=0){if(!(a&&a.isWebGLRenderTarget))return void p("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k=i.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&void 0!==h&&Array.isArray(k=k[h])&&(k=k[0]),k){g.bindFramebuffer(aN.FRAMEBUFFER,k);try{let g=a.textures[j],h=g.format,i=g.type;a.textures.length>1&&aN.readBuffer(aN.COLOR_ATTACHMENT0+j);let k=a7(g);if(!1===k.__formatReadable)return void p("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!1===k.__typeReadable)return void p("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");b>=0&&b<=a.width-d&&c>=0&&c<=a.height-e&&aN.readPixels(b,c,d,e,C.convert(h),C.convert(i),f)}finally{let a=null!==am?i.get(am).__webglFramebuffer:null;g.bindFramebuffer(aN.FRAMEBUFFER,a)}}},this.readRenderTargetPixelsAsync=async function(a,b,c,d,e,f,h,j=0){if(!(a&&a.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k=i.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&void 0!==h&&Array.isArray(k=k[h])&&(k=k[0]),k)if(b>=0&&b<=a.width-d&&c>=0&&c<=a.height-e){var l;g.bindFramebuffer(aN.FRAMEBUFFER,k);let h=a.textures[j],m=h.format,n=h.type;a.textures.length>1&&aN.readBuffer(aN.COLOR_ATTACHMENT0+j);let o=a7(h);if(!1===o.__formatReadable)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!1===o.__typeReadable)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let p=aN.createBuffer();aN.bindBuffer(aN.PIXEL_PACK_BUFFER,p),aN.bufferData(aN.PIXEL_PACK_BUFFER,f.byteLength,aN.STREAM_READ),aN.readPixels(b,c,d,e,C.convert(m),C.convert(n),0),aN.bindBuffer(aN.PIXEL_PACK_BUFFER,null);let q=null!==am?i.get(am).__webglFramebuffer:null;g.bindFramebuffer(aN.FRAMEBUFFER,q);let r=aN.fenceSync(aN.SYNC_GPU_COMMANDS_COMPLETE,0);return aN.flush(),await (l=aN,new Promise(function(a,b){setTimeout(function c(){switch(l.clientWaitSync(r,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:b();break;case l.TIMEOUT_EXPIRED:setTimeout(c,4);break;default:a()}},4)})),aN.bindBuffer(aN.PIXEL_PACK_BUFFER,p),aN.getBufferSubData(aN.PIXEL_PACK_BUFFER,0,f),aN.bindBuffer(aN.PIXEL_PACK_BUFFER,null),aN.deleteBuffer(p),aN.deleteSync(r),f}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,b=null,c=0){let d=Math.pow(2,-c),e=Math.floor(a.image.width*d),f=Math.floor(a.image.height*d),h=null!==b?b.x:0,i=null!==b?b.y:0;j.setTexture2D(a,0),aN.copyTexSubImage2D(aN.TEXTURE_2D,c,0,0,h,i,e,f),g.unbindTexture()},this.copyTextureToTexture=function(a,b,c=null,d=null,e=0,f=0){let h,k,l,m,n,o,p,q,r,s=a.isCompressedTexture?a.mipmaps[f]:a.image;if(null!==c)h=c.max.x-c.min.x,k=c.max.y-c.min.y,l=c.isBox3?c.max.z-c.min.z:1,m=c.min.x,n=c.min.y,o=c.isBox3?c.min.z:0;else{let b=Math.pow(2,-e);h=Math.floor(s.width*b),k=Math.floor(s.height*b),l=a.isDataArrayTexture?s.depth:a.isData3DTexture?Math.floor(s.depth*b):1,m=0,n=0,o=0}null!==d?(p=d.x,q=d.y,r=d.z):(p=0,q=0,r=0);let t=C.convert(b.format),u=C.convert(b.type),v;b.isData3DTexture?(j.setTexture3D(b,0),v=aN.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(j.setTexture2DArray(b,0),v=aN.TEXTURE_2D_ARRAY):(j.setTexture2D(b,0),v=aN.TEXTURE_2D),g.activeTexture(aN.TEXTURE0),g.pixelStorei(aN.UNPACK_FLIP_Y_WEBGL,b.flipY),g.pixelStorei(aN.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),g.pixelStorei(aN.UNPACK_ALIGNMENT,b.unpackAlignment);let w=g.getParameter(aN.UNPACK_ROW_LENGTH),x=g.getParameter(aN.UNPACK_IMAGE_HEIGHT),y=g.getParameter(aN.UNPACK_SKIP_PIXELS),z=g.getParameter(aN.UNPACK_SKIP_ROWS),A=g.getParameter(aN.UNPACK_SKIP_IMAGES);g.pixelStorei(aN.UNPACK_ROW_LENGTH,s.width),g.pixelStorei(aN.UNPACK_IMAGE_HEIGHT,s.height),g.pixelStorei(aN.UNPACK_SKIP_PIXELS,m),g.pixelStorei(aN.UNPACK_SKIP_ROWS,n),g.pixelStorei(aN.UNPACK_SKIP_IMAGES,o);let B=a.isDataArrayTexture||a.isData3DTexture,D=b.isDataArrayTexture||b.isData3DTexture;if(a.isDepthTexture){let c=i.get(a),d=i.get(b),j=i.get(c.__renderTarget),s=i.get(d.__renderTarget);g.bindFramebuffer(aN.READ_FRAMEBUFFER,j.__webglFramebuffer),g.bindFramebuffer(aN.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<l;c++)B&&(aN.framebufferTextureLayer(aN.READ_FRAMEBUFFER,aN.COLOR_ATTACHMENT0,i.get(a).__webglTexture,e,o+c),aN.framebufferTextureLayer(aN.DRAW_FRAMEBUFFER,aN.COLOR_ATTACHMENT0,i.get(b).__webglTexture,f,r+c)),aN.blitFramebuffer(m,n,m+h,n+k,p,q,p+h,q+k,aN.DEPTH_BUFFER_BIT,aN.NEAREST);g.bindFramebuffer(aN.READ_FRAMEBUFFER,null),g.bindFramebuffer(aN.DRAW_FRAMEBUFFER,null)}else if(0!==e||a.isRenderTargetTexture||i.has(a)){let c=i.get(a),d=i.get(b);g.bindFramebuffer(aN.READ_FRAMEBUFFER,ai),g.bindFramebuffer(aN.DRAW_FRAMEBUFFER,aj);for(let a=0;a<l;a++)B?aN.framebufferTextureLayer(aN.READ_FRAMEBUFFER,aN.COLOR_ATTACHMENT0,c.__webglTexture,e,o+a):aN.framebufferTexture2D(aN.READ_FRAMEBUFFER,aN.COLOR_ATTACHMENT0,aN.TEXTURE_2D,c.__webglTexture,e),D?aN.framebufferTextureLayer(aN.DRAW_FRAMEBUFFER,aN.COLOR_ATTACHMENT0,d.__webglTexture,f,r+a):aN.framebufferTexture2D(aN.DRAW_FRAMEBUFFER,aN.COLOR_ATTACHMENT0,aN.TEXTURE_2D,d.__webglTexture,f),0!==e?aN.blitFramebuffer(m,n,m+h,n+k,p,q,p+h,q+k,aN.COLOR_BUFFER_BIT,aN.NEAREST):D?aN.copyTexSubImage3D(v,f,p,q,r+a,m,n,h,k):aN.copyTexSubImage2D(v,f,p,q,m,n,h,k);g.bindFramebuffer(aN.READ_FRAMEBUFFER,null),g.bindFramebuffer(aN.DRAW_FRAMEBUFFER,null)}else D?a.isDataTexture||a.isData3DTexture?aN.texSubImage3D(v,f,p,q,r,h,k,l,t,u,s.data):b.isCompressedArrayTexture?aN.compressedTexSubImage3D(v,f,p,q,r,h,k,l,t,s.data):aN.texSubImage3D(v,f,p,q,r,h,k,l,t,u,s):a.isDataTexture?aN.texSubImage2D(aN.TEXTURE_2D,f,p,q,h,k,t,u,s.data):a.isCompressedTexture?aN.compressedTexSubImage2D(aN.TEXTURE_2D,f,p,q,s.width,s.height,t,s.data):aN.texSubImage2D(aN.TEXTURE_2D,f,p,q,h,k,t,u,s);g.pixelStorei(aN.UNPACK_ROW_LENGTH,w),g.pixelStorei(aN.UNPACK_IMAGE_HEIGHT,x),g.pixelStorei(aN.UNPACK_SKIP_PIXELS,y),g.pixelStorei(aN.UNPACK_SKIP_ROWS,z),g.pixelStorei(aN.UNPACK_SKIP_IMAGES,A),0===f&&!0===b.generateMipmaps&&!0===b.mipmapsAutoUpdate&&aN.generateMipmap(v),g.unbindTexture()},this.initRenderTarget=function(a){void 0===i.get(a).__webglFramebuffer&&j.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?j.setTextureCube(a,0):a.isData3DTexture?j.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?j.setTexture2DArray(a,0):j.setTexture2D(a,0),g.unbindTexture()},this.resetState=function(){ak=0,al=0,am=null,g.reset(),D.reset()},"u">typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(a){this._outputColorSpace=a;let b=this.getContext();b.drawingBufferColorSpace=O._getDrawingBufferColorSpace(a),b.unpackColorSpace=O._getUnpackColorSpace()}};function gf(a){let b,c,d,e=-1,f=0;for(let g=0;g<a.length;++g){let h=a[g];if(void 0===b&&(b=h.array.constructor),b!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(void 0===c&&(c=h.itemSize),c!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(void 0===d&&(d=h.normalized),d!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(-1===e&&(e=h.gpuType),e!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=h.count*c}let g=new b(f),h=new bi(g,c,d),i=0;for(let b=0;b<a.length;++b){let d=a[b];if(d.isInterleavedBufferAttribute){let a=i/c;for(let b=0,e=d.count;b<e;b++)for(let e=0;e<c;e++){let c=d.getComponent(b,e);h.setComponent(b+a,e,c)}}else g.set(d.array,i);i+=d.count*c}return void 0!==e&&(h.gpuType=e),h}a.s(["C",0,cE,"D",0,dd,"G",0,aL,"I",0,cZ,"J",0,b4,"K",0,c_,"L",0,bi,"M",0,cD,"N",0,cw,"O",0,2,"P",0,c0,"Q",0,dM,"R",0,cr,"S",0,cg,"T",0,ac,"U",0,bV,"V",0,G,"W",0,aN,"X",0,f,"Y",0,F,"Z",0,35048,"_",0,bJ,"a",0,c3,"b",0,ge,"c",0,{DEG2RAD:v,RAD2DEG:w,generateUUID:x,clamp:y,euclideanModulo:z,mapLinear:function(a,b,c,d,e){return d+(a-b)*(e-d)/(c-b)},inverseLerp:function(a,b,c){return a!==b?(c-a)/(b-a):0},lerp:A,damp:function(a,b,c,d){return A(a,b,1-Math.exp(-c*d))},pingpong:function(a,b=1){return b-Math.abs(z(a,2*b)-b)},smoothstep:function(a,b,c){return a<=b?0:a>=c?1:(a=(a-b)/(c-b))*a*(3-2*a)},smootherstep:function(a,b,c){return a<=b?0:a>=c?1:(a=(a-b)/(c-b))*a*a*(a*(6*a-15)+10)},randInt:function(a,b){return a+Math.floor(Math.random()*(b-a+1))},randFloat:function(a,b){return a+Math.random()*(b-a)},randFloatSpread:function(a){return a*(.5-Math.random())},seededRandom:function(a){void 0!==a&&(u=a);let b=u+=0x6d2b79f5;return b=Math.imul(b^b>>>15,1|b),(((b^=b+Math.imul(b^b>>>7,61|b))^b>>>14)>>>0)/0x100000000},degToRad:function(a){return a*v},radToDeg:function(a){return a*w},isPowerOfTwo:function(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a},ceilPowerOfTwo:function(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))},floorPowerOfTwo:B,setQuaternionFromProperEuler:function(a,b,c,d,e){let f=Math.cos,g=Math.sin,h=f(c/2),i=g(c/2),j=f((b+d)/2),k=g((b+d)/2),l=f((b-d)/2),m=g((b-d)/2),n=f((d-b)/2),p=g((d-b)/2);switch(e){case"XYX":a.set(h*k,i*l,i*m,h*j);break;case"YZY":a.set(i*m,h*k,i*l,h*j);break;case"ZXZ":a.set(i*l,i*m,h*k,h*j);break;case"XZX":a.set(h*k,i*p,i*n,h*j);break;case"YXY":a.set(i*n,h*k,i*p,h*j);break;case"ZYZ":a.set(i*p,i*n,h*k,h*j);break;default:o("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+e)}},normalize:E,denormalize:D},"d",0,dx,"e",0,ec,"f",0,function(a,b=!1){let c=null!==a[0].index,d=new Set(Object.keys(a[0].attributes)),e=new Set(Object.keys(a[0].morphAttributes)),f={},g={},h=a[0].morphTargetsRelative,i=new bx;i.morphTargetsRelative=h;let j=0;for(let k=0;k<a.length;++k){let l=a[k],m=0,n=0;if(c!==(null!==l.index))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let a in l.attributes){if(!d.has(a))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+'. All geometries must have compatible attributes; make sure "'+a+'" attribute exists among all geometries, or in none of them.'),null;void 0===f[a]&&(f[a]=[]),f[a].push(l.attributes[a]),m++}if(m!==d.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+". Make sure all geometries have the same number of attributes."),null;if(h!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let b in l.morphAttributes){if(!e.has(b))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+".  .morphAttributes must be consistent throughout all geometries."),null;if(l.morphAttributes[b].length!==a[0].morphAttributes[b].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+'. All geometries must have the same number of morph targets for the "'+b+'" morph attribute.'),null;void 0===g[b]&&(g[b]=[]),g[b].push(l.morphAttributes[b]),n++}if(n!==e.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+". Make sure all geometries have the same number of morph attributes."),null;if(b){let a;if(c)a=l.index.count;else{if(void 0===l.attributes.position)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+k+". The geometry must have either an index or a position attribute"),null;a=l.attributes.position.count}i.addGroup(j,a,k),j+=a}}if(c){let b=0,c=[];for(let d=0;d<a.length;++d){let e=a[d].index;for(let a=0;a<e.count;++a)c.push(e.getX(a)+b);b+=a[d].attributes.position.count}i.setIndex(c)}for(let a in f){let b=gf(f[a]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;i.setAttribute(a,b)}for(let a in g){let b=g[a][0].length;if(0!==b){i.morphAttributes=i.morphAttributes||{},i.morphAttributes[a]=[];for(let c=0;c<b;++c){let b=[];for(let d=0;d<g[a].length;++d)b.push(g[a][d][c]);let d=gf(b);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;i.morphAttributes[a].push(d)}}}return i},"g",0,7,"i",0,cc,"m",0,dJ,"p",0,dc,"q",0,1,"r",0,ch,"s",0,am,"t",0,1,"u",0,1e3,"v",0,c1,"w",0,c2,"x",0,aE,"y",0,H,"z",0,bx])}]);