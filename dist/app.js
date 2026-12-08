(()=>{var ec="170",Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ud=0,Qc=1,Fd=2;var su=1,kd=2,Vn=3,hi=0,Yt=1,yn=2,In=0,fs=1,Mn=2,eh=3,th=4,Od=5,Ai=100,zd=101,Bd=102,Hd=103,Vd=104,Gd=200,Wd=201,jd=202,Xd=203,zo=204,Bo=205,qd=206,Yd=207,$d=208,Zd=209,Kd=210,Jd=211,Qd=212,ef=213,tf=214,Ho=0,Vo=1,Go=2,vs=3,Wo=4,jo=5,Xo=6,qo=7,ru=0,nf=1,sf=2,ci=0,rf=1,af=2,of=3,lf=4,cf=5,hf=6,uf=7;var au=300,_s=301,xs=302,Yo=303,$o=304,Ra=306,Zo=1e3,Pi=1001,Ko=1002,tn=1003,df=1004;var Ir=1005;var en=1006,co=1007;var Ii=1008;var qn=1009,ou=1010,lu=1011,rr=1012,tc=1013,Li=1014,Wn=1015,Wt=1016,nc=1017,ic=1018,ys=1020,cu=35902,hu=1021,uu=1022,qt=1023,du=1024,fu=1025,ps=1026,Ms=1027,pu=1028,sc=1029,mu=1030,rc=1031;var ac=1033,ia=33776,sa=33777,ra=33778,aa=33779,Jo=35840,Qo=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,vl=37820,_l=37821,oa=36492,xl=36494,yl=36495,gu=36283,Ml=36284,bl=36285,Sl=36286;var la=2300,wl=2301,ho=2302,nh=2400,ih=2401,sh=2402;var ff=3200,pf=3201;var mf=0,gf=1,li="",hn="srgb",di="srgb-linear",Pa="linear",ct="srgb";var Zi=7680;var rh=519,vf=512,_f=513,xf=514,vu=515,yf=516,Mf=517,bf=518,Sf=519,ah=35044;var oh="300 es",jn=2e3,ca=2001,Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=1234567,nr=Math.PI/180,ar=180/Math.PI;function As(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function oc(i,e){return(i%e+e)%e}function wf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ef(i,e,t){return i!==e?(t-i)/(e-i):0}function ir(i,e,t){return(1-t)*i+t*e}function Tf(i,e,t,n){return ir(i,e,1-Math.exp(-t*n))}function Af(i,e=1){return e-Math.abs(oc(i,e*2)-e)}function Cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function If(i,e){return i+Math.random()*(e-i)}function Lf(i){return i*(.5-Math.random())}function Df(i){i!==void 0&&(lh=i);let e=lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nf(i){return i*nr}function Uf(i){return i*ar}function Ff(i){return(i&i-1)===0&&i!==0}function kf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zf(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),c=o(t/2),a=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(l*h,c*u,c*d,l*a);break;case"YZY":i.set(c*d,l*h,c*u,l*a);break;case"ZXZ":i.set(c*u,c*d,l*h,l*a);break;case"XZX":i.set(l*h,c*x,c*p,l*a);break;case"YXY":i.set(c*p,l*h,c*x,l*a);break;case"ZYZ":i.set(c*x,c*p,l*h,l*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ln={DEG2RAD:nr,RAD2DEG:ar,generateUUID:As,clamp:Ut,euclideanModulo:oc,mapLinear:wf,inverseLerp:Ef,lerp:ir,damp:Tf,pingpong:Af,smoothstep:Cf,smootherstep:Rf,randInt:Pf,randFloat:If,randFloatSpread:Lf,seededRandom:Df,degToRad:Nf,radToDeg:Uf,isPowerOfTwo:Ff,ceilPowerOfTwo:kf,floorPowerOfTwo:Of,setQuaternionFromProperEuler:zf,normalize:Vt,denormalize:hs},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,o,l,c,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,c,a)}set(e,t,n,s,r,o,l,c,a){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],c=n[6],a=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],_=s[0],m=s[3],f=s[6],g=s[1],v=s[4],M=s[7],T=s[2],A=s[5],C=s[8];return r[0]=o*_+l*g+c*T,r[3]=o*m+l*v+c*A,r[6]=o*f+l*M+c*C,r[1]=a*_+h*g+u*T,r[4]=a*m+h*v+u*A,r[7]=a*f+h*M+u*C,r[2]=d*_+p*g+x*T,r[5]=d*m+p*v+x*A,r[8]=d*f+p*M+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],h=e[8];return t*o*h-t*l*a-n*r*h+n*l*c+s*r*a-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],h=e[8],u=h*o-l*a,d=l*c-h*r,p=a*r-o*c,x=t*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=u*_,e[1]=(s*a-h*n)*_,e[2]=(l*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=p*_,e[7]=(n*c-a*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*o+a*l)+o+e,-s*a,s*c,-s*(-a*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uo=new $e;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=ha("canvas");return i.style.display="block",i}var ch={};function er(i){i in ch||(ch[i]=!0,console.warn(i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:di,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?Pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],dh=[.3127,.329],fh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[di]:{primaries:hh,whitePoint:dh,transfer:Pa,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:hh,whitePoint:dh,transfer:ct,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Ki,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ki===void 0&&(Ki=ha("canvas")),Ki.width=e.width,Ki.height=e.height;let n=Ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wf=0,ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(fo(s[o].image)):r.push(fo(s[o]))}else r=fo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jf=0,nn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=en,o=Ii,l=qt,c=qn,a=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=As(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=au;nn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,a=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(a+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(a+1)/2,M=(p+1)/2,T=(f+1)/2,A=(h+d)/4,C=(u+_)/4,P=(x+m)/4;return v>M&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=C/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=P/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(u-_)/g,this.z=(d-h)/g,this.w=Math.acos((a+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Yn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let c=n[s+0],a=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(l===0){e[t+0]=c,e[t+1]=a,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=_;return}if(u!==_||c!==d||a!==p||h!==x){let m=1-l,f=c*d+a*p+h*x+u*_,g=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let T=Math.sqrt(v),A=Math.atan2(T,f*g);m=Math.sin(m*A)/T,l=Math.sin(l*A)/T}let M=l*g;if(c=c*m+d*M,a=a*m+p*M,h=h*m+x*M,u=u*m+_*M,m===1-l){let T=1/Math.sqrt(c*c+a*a+h*h+u*u);c*=T,a*=T,h*=T,u*=T}}e[t]=c,e[t+1]=a,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],c=n[s+1],a=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return e[t]=l*x+h*u+c*p-a*d,e[t+1]=c*x+h*d+a*u-l*p,e[t+2]=a*x+h*p+l*d-c*u,e[t+3]=h*x-l*u-c*d-a*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,a=l(n/2),h=l(s/2),u=l(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+a*p*x,this._y=a*p*u-d*h*x,this._z=a*h*x+d*p*u,this._w=a*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+a*p*x,this._y=a*p*u-d*h*x,this._z=a*h*x-d*p*u,this._w=a*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-a*p*x,this._y=a*p*u+d*h*x,this._z=a*h*x+d*p*u,this._w=a*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-a*p*x,this._y=a*p*u+d*h*x,this._z=a*h*x-d*p*u,this._w=a*h*u+d*p*x;break;case"YZX":this._x=d*h*u+a*p*x,this._y=a*p*u+d*h*x,this._z=a*h*x-d*p*u,this._w=a*h*u-d*p*x;break;case"XZY":this._x=d*h*u-a*p*x,this._y=a*p*u-d*h*x,this._z=a*h*x+d*p*u,this._w=a*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],c=t[9],a=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-a)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+a)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-a)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+a)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,c=t._y,a=t._z,h=t._w;return this._x=n*h+o*l+s*a-r*c,this._y=s*h+o*c+r*l-n*a,this._z=r*h+o*a+n*c-s*l,this._w=o*h-n*l-s*c-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,l=o*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-l*l;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let a=Math.sqrt(c),h=Math.atan2(a,l),u=Math.sin((1-t)*h)/a,d=Math.sin(t*h)/a;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,c=e.w,a=2*(o*s-l*n),h=2*(l*t-r*s),u=2*(r*n-o*t);return this.x=t+c*a+o*u-l*h,this.y=n+c*h+l*a-r*u,this.z=s+c*u+r*h-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new O,mh=new sn,Di=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Dr.subVectors(this.max,$s),Ji.subVectors(e.a,$s),Qi.subVectors(e.b,$s),es.subVectors(e.c,$s),ni.subVectors(Qi,Ji),ii.subVectors(es,Qi),yi.subVectors(Ji,es);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!mo(t,Ji,Qi,es,Dr)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,Ji,Qi,es,Dr))?!1:(Nr.crossVectors(ni,ii),t=[Nr.x,Nr.y,Nr.z],mo(t,Ji,Qi,es,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new O,new O,new O,new O,new O,new O,new O,new O],gn=new O,Lr=new Di,Ji=new O,Qi=new O,es=new O,ni=new O,ii=new O,yi=new O,$s=new O,Dr=new O,Nr=new O,Mi=new O;function mo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);let l=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=e.dot(Mi),a=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}var Xf=new Di,Zs=new O,go=new O,Ni=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(go)),this.expandByPoint(Zs.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new O,vo=new O,Ur=new O,si=new O,_o=new O,Fr=new O,xo=new O,Ui=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vo.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),si.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ur),l=si.dot(this.direction),c=-si.dot(Ur),a=si.lengthSq(),h=Math.abs(1-o*o),u,d,p,x;if(h>0)if(u=o*c-l,d=o*l-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*l)+d*(o*u+d+2*c)+a}else d=r,u=Math.max(0,-(o*d+l)),p=-u*u+d*(d+2*c)+a;else d=-r,u=Math.max(0,-(o*d+l)),p=-u*u+d*(d+2*c)+a;else d<=-x?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+a):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+a):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+a);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),p=-u*u+d*(d+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vo).addScaledVector(Ur,d),p}intersectSphere(e,t){On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return a>=0?(n=(e.min.x-d.x)*a,s=(e.max.x-d.x)*a):(n=(e.max.x-d.x)*a,s=(e.min.x-d.x)*a),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){_o.subVectors(t,e),Fr.subVectors(n,e),xo.crossVectors(_o,Fr);let o=this.direction.dot(xo),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;si.subVectors(this.origin,e);let c=l*this.direction.dot(Fr.crossVectors(si,Fr));if(c<0)return null;let a=l*this.direction.dot(_o.cross(si));if(a<0||c+a>o)return null;let h=-l*si.dot(xo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,s,r,o,l,c,a,h,u,d,p,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,c,a,h,u,d,p,x,_,m)}set(e,t,n,s,r,o,l,c,a,h,u,d,p,x,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=c,f[2]=a,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),a=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,x=l*h,_=l*u;t[0]=c*h,t[4]=-c*u,t[8]=a,t[1]=p+x*a,t[5]=d-_*a,t[9]=-l*c,t[2]=_-d*a,t[6]=x+p*a,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,x=a*h,_=a*u;t[0]=d+_*l,t[4]=x*l-p,t[8]=o*a,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=p*l-x,t[6]=_+d*l,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,x=a*h,_=a*u;t[0]=d-_*l,t[4]=-o*u,t[8]=x+p*l,t[1]=p+x*l,t[5]=o*h,t[9]=_-d*l,t[2]=-o*a,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,x=l*h,_=l*u;t[0]=c*h,t[4]=x*a-p,t[8]=d*a+_,t[1]=c*u,t[5]=_*a+d,t[9]=p*a-x,t[2]=-a,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*a,x=l*c,_=l*a;t[0]=c*h,t[4]=_-d*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-a*h,t[6]=p*u+x,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,p=o*a,x=l*c,_=l*a;t[0]=c*h,t[4]=-u,t[8]=a*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=l*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qf,e,Yf)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ri.crossVectors(n,Jt),ri.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ri.crossVectors(n,Jt)),ri.normalize(),kr.crossVectors(Jt,ri),s[0]=ri.x,s[4]=kr.x,s[8]=Jt.x,s[1]=ri.y,s[5]=kr.y,s[9]=Jt.y,s[2]=ri.z,s[6]=kr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],_=n[6],m=n[10],f=n[14],g=n[3],v=n[7],M=n[11],T=n[15],A=s[0],C=s[4],P=s[8],E=s[12],S=s[1],R=s[5],W=s[9],z=s[13],X=s[2],Z=s[6],j=s[10],oe=s[14],U=s[3],V=s[7],se=s[11],he=s[15];return r[0]=o*A+l*S+c*X+a*U,r[4]=o*C+l*R+c*Z+a*V,r[8]=o*P+l*W+c*j+a*se,r[12]=o*E+l*z+c*oe+a*he,r[1]=h*A+u*S+d*X+p*U,r[5]=h*C+u*R+d*Z+p*V,r[9]=h*P+u*W+d*j+p*se,r[13]=h*E+u*z+d*oe+p*he,r[2]=x*A+_*S+m*X+f*U,r[6]=x*C+_*R+m*Z+f*V,r[10]=x*P+_*W+m*j+f*se,r[14]=x*E+_*z+m*oe+f*he,r[3]=g*A+v*S+M*X+T*U,r[7]=g*C+v*R+M*Z+T*V,r[11]=g*P+v*W+M*j+T*se,r[15]=g*E+v*z+M*oe+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],c=e[9],a=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],_=e[7],m=e[11],f=e[15];return x*(+r*c*u-s*a*u-r*l*d+n*a*d+s*l*p-n*c*p)+_*(+t*c*p-t*a*d+r*o*d-s*o*p+s*a*h-r*c*h)+m*(+t*a*u-t*l*p-r*o*u+n*o*p+r*l*h-n*a*h)+f*(-s*l*h-t*c*u+t*l*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],_=e[13],m=e[14],f=e[15],g=u*m*a-_*d*a+_*c*p-l*m*p-u*c*f+l*d*f,v=x*d*a-h*m*a-x*c*p+o*m*p+h*c*f-o*d*f,M=h*_*a-x*u*a+x*l*p-o*_*p-h*l*f+o*u*f,T=x*u*c-h*_*c-x*l*d+o*_*d+h*l*m-o*u*m,A=t*g+n*v+s*M+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=g*C,e[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*C,e[2]=(l*m*r-_*c*r+_*s*a-n*m*a-l*s*f+n*c*f)*C,e[3]=(u*c*r-l*d*r-u*s*a+n*d*a+l*s*p-n*c*p)*C,e[4]=v*C,e[5]=(h*m*r-x*d*r+x*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(x*c*r-o*m*r-x*s*a+t*m*a+o*s*f-t*c*f)*C,e[7]=(o*d*r-h*c*r+h*s*a-t*d*a-o*s*p+t*c*p)*C,e[8]=M*C,e[9]=(x*u*r-h*_*r-x*n*p+t*_*p+h*n*f-t*u*f)*C,e[10]=(o*_*r-x*l*r+x*n*a-t*_*a-o*n*f+t*l*f)*C,e[11]=(h*l*r-o*u*r-h*n*a+t*u*a+o*n*p-t*l*p)*C,e[12]=T*C,e[13]=(h*_*s-x*u*s+x*n*d-t*_*d-h*n*m+t*u*m)*C,e[14]=(x*l*s-o*_*s-x*n*c+t*_*c+o*n*m-t*l*m)*C,e[15]=(o*u*s-h*l*s+h*n*c-t*u*c-o*n*d+t*l*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,c=e.z,a=r*o,h=r*l;return this.set(a*o+n,a*l-s*c,a*c+s*l,0,a*l+s*c,h*l+n,h*c-s*o,0,a*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,c=t._w,a=r+r,h=o+o,u=l+l,d=r*a,p=r*h,x=r*u,_=o*h,m=o*u,f=l*u,g=c*a,v=c*h,M=c*u,T=n.x,A=n.y,C=n.z;return s[0]=(1-(_+f))*T,s[1]=(p+M)*T,s[2]=(x-v)*T,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+f))*A,s[6]=(m+g)*A,s[7]=0,s[8]=(x+v)*C,s[9]=(m-g)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vn.copy(this);let a=1/r,h=1/o,u=1/l;return vn.elements[0]*=a,vn.elements[1]*=a,vn.elements[2]*=a,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,o,l=jn){let c=this.elements,a=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l===jn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===ca)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=a,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=jn){let c=this.elements,a=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*a,p=(n+s)*h,x,_;if(l===jn)x=(o+r)*u,_=-2*u;else if(l===ca)x=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*a,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new O,vn=new yt,qf=new O(0,0,0),Yf=new O(1,1,1),ri=new O,kr=new O,Jt=new O,gh=new yt,vh=new sn,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$f=0,_h=new O,ns=new sn,zn=new yt,Or=new O,Ks=new O,Zf=new O,Kf=new sn,xh=new O(1,0,0),yh=new O(0,1,0),Mh=new O(0,0,1),bh={type:"added"},Jf={type:"removed"},is={type:"childadded",child:null},yo={type:"childremoved",child:null},rn=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new bn,n=new sn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new $e}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Or.copy(e):Or.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ks,Or,this.up):zn.lookAt(Or,Ks,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(zn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jf),yo.child=e,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,Zf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let u=c[a];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=o(e.geometries),c=o(e.materials),a=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new O(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new O,Bn=new O,Mo=new O,Hn=new O,ss=new O,rs=new O,Sh=new O,bo=new O,So=new O,wo=new O,Eo=new xt,To=new xt,Ao=new xt,Ci=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Bn.subVectors(n,t),Mo.subVectors(e,t);let o=_n.dot(_n),l=_n.dot(Bn),c=_n.dot(Mo),a=Bn.dot(Bn),h=Bn.dot(Mo),u=o*a-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(a*c-l*h)*d,x=(o*h-l*c)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,l,c){return this.getBarycoord(e,t,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(l,Hn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eo.setScalar(0),To.setScalar(0),Ao.setScalar(0),Eo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),Ao.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eo,r.x),o.addScaledVector(To,r.y),o.addScaledVector(Ao,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Bn.subVectors(e,t),_n.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),_n.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;ss.subVectors(s,n),rs.subVectors(r,n),bo.subVectors(e,n);let c=ss.dot(bo),a=rs.dot(bo);if(c<=0&&a<=0)return t.copy(n);So.subVectors(e,s);let h=ss.dot(So),u=rs.dot(So);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*a;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ss,o);wo.subVectors(e,r);let p=ss.dot(wo),x=rs.dot(wo);if(x>=0&&p<=x)return t.copy(r);let _=p*a-c*x;if(_<=0&&a>=0&&x<=0)return l=a/(a-x),t.copy(n).addScaledVector(rs,l);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Sh.subVectors(r,s),l=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(Sh,l);let f=1/(m+_+d);return o=_*f,l=d*f,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=oc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Co(o,r,e+1/3),this.g=Co(o,r,e),this.b=Co(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return tt.fromWorkingColorSpace(zt.copy(this),e),Math.round(Ut(zt.r*255,0,255))*65536+Math.round(Ut(zt.g*255,0,255))*256+Math.round(Ut(zt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let u=o-l;switch(a=h<=.5?u/(o+l):u/(2-o-l),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=a,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=hn){tt.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(zr);let n=ir(ai.h,zr.h,t),s=ir(ai.s,zr.s,t),r=ir(ai.l,zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ge;Ge.NAMES=xu;var Qf=0,ui=class extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=As(),this.name="",this.blending=fs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Bo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$n=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gn=ep();function ep(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let a=c-127;a<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):a<-14?(n[c]=1024>>-a-14,n[c|256]=1024>>-a-14|32768,s[c]=-a-1,s[c|256]=-a-1):a<=15?(n[c]=a+15<<10,n[c|256]=a+15<<10|32768,s[c]=13,s[c|256]=13):a<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let a=c<<13,h=0;for(;!(a&8388608);)a<<=1,h-=8388608;a&=-8388609,h+=947912704,r[c]=a|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function tp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ut(i,-65504,65504),Gn.floatView[0]=i;let e=Gn.uint32View[0],t=e>>23&511;return Gn.baseTable[t]+((e&8388607)>>Gn.shiftTable[t])}function np(i){let e=i>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[e]+(i&1023)]+Gn.exponentTable[e],Gn.floatView[0]}var Ia={toHalfFloat:tp,fromHalfFloat:np},wt=new O,Br=new Oe,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ah&&(e.usage=this.usage),e}};var pa=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ma=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ip=0,cn=new yt,Ro=new rn,as=new O,Qt=new Di,Js=new Di,Lt=new O,Dt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Js.setFromBufferAttribute(l),this.morphTargetsRelative?(Lt.addVectors(Qt.min,Js.min),Qt.expandByPoint(Lt),Lt.addVectors(Qt.max,Js.max),Qt.expandByPoint(Lt)):(Qt.expandByPoint(Js.min),Qt.expandByPoint(Js.max))}Qt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)Lt.fromBufferAttribute(l,a),c&&(as.fromBufferAttribute(e,a),Lt.add(as)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),l=[],c=[];for(let P=0;P<n.count;P++)l[P]=new O,c[P]=new O;let a=new O,h=new O,u=new O,d=new Oe,p=new Oe,x=new Oe,_=new O,m=new O;function f(P,E,S){a.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,S),h.sub(a),u.sub(a),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(R),l[P].add(_),l[E].add(_),l[S].add(_),c[P].add(m),c[E].add(m),c[S].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let P=0,E=g.length;P<E;++P){let S=g[P],R=S.start,W=S.count;for(let z=R,X=R+W;z<X;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new O,M=new O,T=new O,A=new O;function C(P){T.fromBufferAttribute(s,P),A.copy(T);let E=l[P];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(A,E);let R=M.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,E=g.length;P<E;++P){let S=g[P],R=S.start,W=S.count;for(let z=R,X=R+W;z<X;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,l=new O,c=new O,a=new O,h=new O,u=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),a.fromBufferAttribute(n,m),l.add(h),c.add(h),a.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(l,c){let a=l.array,h=l.itemSize,u=l.normalized,d=new a.constructor(c.length*h),p=0,x=0;for(let _=0,m=c.length;_<m;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*h;for(let f=0;f<h;f++)d[x++]=a[p++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=e(c,n);t.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,u=a.length;h<u;h++){let d=a[h],p=e(d,n);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(e[a]=c[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let a=n[c];e.data.attributes[c]=a.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let u=0,d=a.length;u<d;u++){let p=a[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(t))}let r=e.morphAttributes;for(let a in r){let h=[],u=r[a];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[a]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new yt,bi=new Ui,Hr=new Ni,Eh=new O,Vr=new O,Gr=new O,Wr=new O,Po=new O,jr=new O,Th=new O,Xr=new O,Et=class extends rn{constructor(e=new Dt,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){jr.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],u=r[c];h!==0&&(Po.fromBufferAttribute(u,e),o?jr.addScaledVector(Po,h):jr.addScaledVector(Po.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Hr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Hr,Eh)===null||bi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(wh.copy(r).invert(),bi.copy(e.ray).applyMatrix4(wh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],f=o[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=g,T=v;M<T;M+=3){let A=l.getX(M),C=l.getX(M+1),P=l.getX(M+2);s=qr(this,f,e,n,a,h,u,A,C,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,f=_;m<f;m+=3){let g=l.getX(m),v=l.getX(m+1),M=l.getX(m+2);s=qr(this,o,e,n,a,h,u,g,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],f=o[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=g,T=v;M<T;M+=3){let A=M,C=M+1,P=M+2;s=qr(this,f,e,n,a,h,u,A,C,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=x,f=_;m<f;m+=3){let g=m,v=m+1,M=m+2;s=qr(this,o,e,n,a,h,u,g,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sp(i,e,t,n,s,r,o,l){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,e.side===hi,l),c===null)return null;Xr.copy(l),Xr.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(Xr);return a<t.near||a>t.far?null:{distance:a,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,o,l,c,a){i.getVertexPosition(l,Vr),i.getVertexPosition(c,Gr),i.getVertexPosition(a,Wr);let h=sp(i,e,t,n,Vr,Gr,Wr,Th);if(h){let u=new O;Ci.getBarycoord(Th,Vr,Gr,Wr,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,l,c,a,u,new Oe)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,l,c,a,u,new Oe)),o&&(h.normal=Ci.getInterpolatedAttribute(o,l,c,a,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:a,normal:new O,materialIndex:0};Ci.getNormal(Vr,Gr,Wr,d.normal),h.face=d,h.barycoord=u}return h}var or=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function x(_,m,f,g,v,M,T,A,C,P,E){let S=M/C,R=T/P,W=M/2,z=T/2,X=A/2,Z=C+1,j=P+1,oe=0,U=0,V=new O;for(let se=0;se<j;se++){let he=se*R-z;for(let Ee=0;Ee<Z;Ee++){let Fe=Ee*S-W;V[_]=Fe*g,V[m]=he*v,V[f]=X,a.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[f]=A>0?1:-1,h.push(V.x,V.y,V.z),u.push(Ee/C),u.push(1-se/P),oe+=1}}for(let se=0;se<P;se++)for(let he=0;he<C;he++){let Ee=d+he+Z*se,Fe=d+he+Z*(se+1),G=d+(he+1)+Z*(se+1),K=d+(he+1)+Z*se;c.push(Ee,Fe,K),c.push(Fe,G,K),U+=6}l.addGroup(p,U,E),p+=U,d+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Cs={clone:bs,merge:Gt},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ga=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new O,Ah=new Oe,Ch=new Oe,Bt=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Ch),t.subVectors(Ch,Ah)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/a,s*=o.width/c,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},os=-90,ls=1,Cl=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(os,ls,e,t);s.layers=this.layers,this.add(s);let r=new Bt(os,ls,e,t);r.layers=this.layers,this.add(r);let o=new Bt(os,ls,e,t);o.layers=this.layers,this.add(o);let l=new Bt(os,ls,e,t);l.layers=this.layers,this.add(l);let c=new Bt(os,ls,e,t);c.layers=this.layers,this.add(c);let a=new Bt(os,ls,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,c]=t;for(let a of t)this.remove(a);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,a),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},va=class extends nn{constructor(e,t,n,s,r,o,l,c,a,h){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,n,s,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rl=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:In});r.uniforms.tEquirect.value=t;let o=new Et(s,r),l=t.minFilter;return t.minFilter===Ii&&(t.minFilter=en),new Cl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Io=new O,lp=new O,cp=new $e,xn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Io.subVectors(n,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cp.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Ni,Yr=new O,_a=class{constructor(e=new xn,t=new xn,n=new xn,s=new xn,r=new xn,o=new xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],a=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],_=s[10],m=s[11],f=s[12],g=s[13],v=s[14],M=s[15];if(n[0].setComponents(c-r,d-a,m-p,M-f).normalize(),n[1].setComponents(c+r,d+a,m+p,M+f).normalize(),n[2].setComponents(c+o,d+h,m+x,M+g).normalize(),n[3].setComponents(c-o,d-h,m-x,M-g).normalize(),n[4].setComponents(c-l,d-u,m-_,M-v).normalize(),t===jn)n[5].setComponents(c+l,d+u,m+_,M+v).normalize();else if(t===ca)n[5].setComponents(l,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hp(i){let e=new WeakMap;function t(l,c){let a=l.array,h=l.usage,u=a.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,a,h),l.onUploadCallback();let p;if(a instanceof Float32Array)p=i.FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=i.SHORT;else if(a instanceof Uint32Array)p=i.UNSIGNED_INT;else if(a instanceof Int32Array)p=i.INT;else if(a instanceof Int8Array)p=i.BYTE;else if(a instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:d,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,a){let h=c.array,u=c.updateRanges;if(i.bindBuffer(a,l),u.length===0)i.bufferSubData(a,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],_=u[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let _=u[p];i.bufferSubData(a,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=e.get(l);if(a===void 0)e.set(l,t(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var Ss=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),c=Math.floor(s),a=l+1,h=c+1,u=e/l,d=t/c,p=[],x=[],_=[],m=[];for(let f=0;f<h;f++){let g=f*d-o;for(let v=0;v<a;v++){let M=v*u-r;x.push(M,-g,0),_.push(0,0,1),m.push(v/l),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<l;g++){let v=g+a*f,M=g+a*(f+1),T=g+1+a*(f+1),A=g+1+a*f;p.push(v,M,A),p.push(M,T,A)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,cm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,hm=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L0=`#define PHONG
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
}`,D0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,F0=`#define TOON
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
}`,k0=`#define TOON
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
}`,O0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:_p,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:Mp,beginnormal_vertex:bp,bsdfs:Sp,iridescence_fragment:wp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Pp,color_pars_fragment:Ip,color_pars_vertex:Lp,color_vertex:Dp,common:Np,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:kp,displacementmap_vertex:Op,emissivemap_fragment:zp,emissivemap_pars_fragment:Bp,colorspace_fragment:Hp,colorspace_pars_fragment:Vp,envmap_fragment:Gp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:jp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:im,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:$p,fog_fragment:Zp,fog_pars_fragment:Kp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:em,lights_lambert_pars_fragment:tm,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:vm,map_pars_fragment:_m,map_particle_fragment:xm,map_particle_pars_fragment:ym,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Sm,morphcolor_vertex:wm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Cm,normal_fragment_maps:Rm,normal_pars_fragment:Pm,normal_pars_vertex:Im,normal_vertex:Lm,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:km,opaque_fragment:Om,packing:zm,premultiplied_alpha_fragment:Bm,project_vertex:Hm,dithering_fragment:Vm,dithering_pars_fragment:Gm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:Zm,skinning_pars_vertex:Km,skinning_vertex:Jm,skinnormal_vertex:Qm,specularmap_fragment:e0,specularmap_pars_fragment:t0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:a0,uv_pars_vertex:o0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:v0,distanceRGBA_vert:_0,distanceRGBA_frag:x0,equirect_vert:y0,equirect_frag:M0,linedashed_vert:b0,linedashed_frag:S0,meshbasic_vert:w0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:C0,meshmatcap_frag:R0,meshnormal_vert:P0,meshnormal_frag:I0,meshphong_vert:L0,meshphong_frag:D0,meshphysical_vert:N0,meshphysical_frag:U0,meshtoon_vert:F0,meshtoon_frag:k0,points_vert:O0,points_frag:z0,shadow_vert:B0,shadow_frag:H0,sprite_vert:V0,sprite_frag:G0},me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Pn={basic:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Gt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Gt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Gt([me.points,me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Gt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Gt([me.common,me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Gt([me.sprite,me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Gt([me.common,me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Gt([me.lights,me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Pn.physical={uniforms:Gt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var $r={r:0,b:0,g:0},wi=new bn,W0=new yt;function j0(i,e,t,n,s,r,o){let l=new Ge(0),c=r===!0?0:1,a,h,u=null,d=0,p=null;function x(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function _(g){let v=!1,M=x(g);M===null?f(l,c):M&&M.isColor&&(f(M,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(g,v){let M=x(v);M&&(M.isCubeTexture||M.mapping===Ra)?(h===void 0&&(h=new Et(new or(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:bs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(v.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(wi)),h.material.toneMapped=tt.getTransfer(M.colorSpace)!==ct,(u!==M||d!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(a===void 0&&(a=new Et(new Ss(2,2),new vt({name:"BackgroundMaterial",uniforms:bs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(a)),a.material.uniforms.t2D.value=M,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.toneMapped=tt.getTransfer(M.colorSpace)!==ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),a.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==i.toneMapping)&&(a.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),a.layers.enableAll(),g.unshift(a,a.geometry,a.material,0,0,null))}function f(g,v){g.getRGB($r,yu(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,v,o)}return{getClearColor:function(){return l},setClearColor:function(g,v=1){l.set(g),c=v,f(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,f(l,c)},render:_,addToRenderList:m}}function X0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(S,R,W,z,X){let Z=!1,j=u(z,W,R);r!==j&&(r=j,a(r.object)),Z=p(S,z,W,X),Z&&x(S,z,W,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(S,R,W,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function a(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,W){let z=W.wireframe===!0,X=n[S.id];X===void 0&&(X={},n[S.id]=X);let Z=X[R.id];Z===void 0&&(Z={},X[R.id]=Z);let j=Z[z];return j===void 0&&(j=d(c()),Z[z]=j),j}function d(S){let R=[],W=[],z=[];for(let X=0;X<t;X++)R[X]=0,W[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,R,W,z){let X=r.attributes,Z=R.attributes,j=0,oe=W.getAttributes();for(let U in oe)if(oe[U].location>=0){let se=X[U],he=Z[U];if(he===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function x(S,R,W,z){let X={},Z=R.attributes,j=0,oe=W.getAttributes();for(let U in oe)if(oe[U].location>=0){let se=Z[U];se===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(se=S.instanceColor));let he={};he.attribute=se,se&&se.data&&(he.data=se.data),X[U]=he,j++}r.attributes=X,r.attributesNum=j,r.index=z}function _(){let S=r.newAttributes;for(let R=0,W=S.length;R<W;R++)S[R]=0}function m(S){f(S,0)}function f(S,R){let W=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;W[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),X[S]!==R&&(i.vertexAttribDivisor(S,R),X[S]=R)}function g(){let S=r.newAttributes,R=r.enabledAttributes;for(let W=0,z=R.length;W<z;W++)R[W]!==S[W]&&(i.disableVertexAttribArray(W),R[W]=0)}function v(S,R,W,z,X,Z,j){j===!0?i.vertexAttribIPointer(S,R,W,X,Z):i.vertexAttribPointer(S,R,W,z,X,Z)}function M(S,R,W,z){_();let X=z.attributes,Z=W.getAttributes(),j=R.defaultAttributeValues;for(let oe in Z){let U=Z[oe];if(U.location>=0){let V=X[oe];if(V===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let se=V.normalized,he=V.itemSize,Ee=e.get(V);if(Ee===void 0)continue;let Fe=Ee.buffer,G=Ee.type,K=Ee.bytesPerElement,ge=G===i.INT||G===i.UNSIGNED_INT||V.gpuType===tc;if(V.isInterleavedBufferAttribute){let ue=V.data,Te=ue.stride,ze=V.offset;if(ue.isInstancedInterleavedBuffer){for(let He=0;He<U.locationSize;He++)f(U.location+He,ue.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let He=0;He<U.locationSize;He++)m(U.location+He);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let He=0;He<U.locationSize;He++)v(U.location+He,he/U.locationSize,G,se,Te*K,(ze+he/U.locationSize*He)*K,ge)}else{if(V.isInstancedBufferAttribute){for(let ue=0;ue<U.locationSize;ue++)f(U.location+ue,V.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ue=0;ue<U.locationSize;ue++)m(U.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ue=0;ue<U.locationSize;ue++)v(U.location+ue,he/U.locationSize,G,se,he*K,he/U.locationSize*ue*K,ge)}}else if(j!==void 0){let se=j[oe];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(U.location,se);break;case 3:i.vertexAttrib3fv(U.location,se);break;case 4:i.vertexAttrib4fv(U.location,se);break;default:i.vertexAttrib1fv(U.location,se)}}}}g()}function T(){P();for(let S in n){let R=n[S];for(let W in R){let z=R[W];for(let X in z)h(z[X].object),delete z[X];delete R[W]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let W in R){let z=R[W];for(let X in z)h(z[X].object),delete z[X];delete R[W]}delete n[S.id]}function C(S){for(let R in n){let W=n[R];if(W[S.id]===void 0)continue;let z=W[S.id];for(let X in z)h(z[X].object),delete z[X];delete W[S.id]}}function P(){E(),o=!0,r!==s&&(r=s,a(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function q0(i,e,t){let n;function s(a){n=a}function r(a,h){i.drawArrays(n,a,h),t.update(h,n,1)}function o(a,h,u){u!==0&&(i.drawArraysInstanced(n,a,h,u),t.update(h,n,u))}function l(a,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function c(a,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<a.length;x++)o(a[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,a,0,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*d[_];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Y0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==qt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let P=C===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==qn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",h=c(a);h!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:T,maxSamples:A}}function $0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xn,l=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):a();else{let g=r?0:n,v=g*4,M=f.clippingState||null;c.value=M,M=h(x,d,v,p);for(let T=0;T!==v;++T)M[T]=t[T];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function a(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let f=p+_*4,g=d.matrixWorldInverse;l.getNormalMatrix(g),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,M=p;v!==_;++v,M+=4)o.copy(u[v]).applyMatrix4(g,l),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Z0(i){let e=new WeakMap;function t(o,l){return l===Yo?o.mapping=_s:l===$o&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let l=o.mapping;if(l===Yo||l===$o)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let a=new Rl(c.height);return a.fromEquirectangularTexture(i,o),e.set(o,a),o.addEventListener("dispose",s),t(a.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},us=4,Rh=[.125,.215,.35,.446,.526,.582],Ri=20,Lo=new lr,Ph=new Ge,Do=null,No=0,Uo=0,Fo=!1,Ti=(1+Math.sqrt(5))/2,cs=1/Ti,Ih=[new O(-Ti,cs,0),new O(Ti,cs,0),new O(-cs,0,Ti),new O(cs,0,Ti),new O(0,Ti,-cs),new O(0,Ti,cs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Do=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Do,No,Uo),this._renderer.xr.enabled=Fo,e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Do=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Wt,format:qt,colorSpace:di,depthBuffer:!1},s=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K0(r)),this._blurMaterial=J0(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,n,s){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ph),h.toneMapping=ci,h.autoClear=!1;let p=new $n({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),x=new Et(new or,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Ph),_=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(l.up.set(0,c[f],0),l.lookAt(a[f],0,0)):g===1?(l.up.set(0,0,c[f]),l.lookAt(0,a[f],0)):(l.up.set(0,c[f],0),l.lookAt(0,0,a[f]));let v=this._cubeSize;Zr(s,g*v,f>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,l),h.render(e,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_s||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let c=this._cubeSize;Zr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Lo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Ih[(s-r-1)%Ih.length];this._blur(e,r-1,r,o,l)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,l){let c=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],a),d=a.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let f=[],g=0;for(let C=0;C<Ri;++C){let P=C/_,E=Math.exp(-P*P/2);f.push(E),C===0?g+=E:C<m&&(g+=2*E)}for(let C=0;C<f.length;C++)f[C]=f[C]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let M=this._sizeLods[s],T=3*M*(s>v-us?s-v+us:0),A=4*(this._cubeSize-M);Zr(t,T,A,3*M,2*M),c.setRenderTarget(t),c.render(u,Lo)}};function K0(i){let e=[],t=[],n=[],s=i,r=i-us+1+Rh.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);t.push(l);let c=1/l;o>i-us?c=Rh[o-i+us-1]:o===0&&(c=0),n.push(c);let a=1/(l-2),h=-a,u=1+a,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,_=3,m=2,f=1,g=new Float32Array(_*x*p),v=new Float32Array(m*x*p),M=new Float32Array(f*x*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,P=A>2?0:-1,E=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];g.set(E,_*x*A),v.set(d,m*x*A);let S=[A,A,A,A,A,A];M.set(S,f*x*A)}let T=new Dt;T.setAttribute("position",new Tt(g,_)),T.setAttribute("uv",new Tt(v,m)),T.setAttribute("faceIndex",new Tt(M,f)),e.push(T),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lh(i,e,t){let n=new Ft(i,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function J0(i,e,t){let n=new Float32Array(Ri),s=new O(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lc(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Dh(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Nh(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function Q0(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let c=l.mapping,a=c===Yo||c===$o,h=c===_s||c===xs;if(a||h){let u=e.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new xa(i)),u=a?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let p=l.image;return a&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new xa(i)),u=a?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let c=0,a=6;for(let h=0;h<a;h++)l[h]!==void 0&&c++;return c===a}function r(l){let c=l.target;c.removeEventListener("dispose",r);let a=e.get(c);a!==void 0&&(e.delete(c),a.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function eg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let _=d.morphAttributes[x];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let _=p[x];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function a(u){let d=[],p=u.index,x=u.attributes.position,_=0;if(p!==null){let g=p.array;_=p.version;for(let v=0,M=g.length;v<M;v+=3){let T=g[v+0],A=g[v+1],C=g[v+2];d.push(T,A,A,C,C,T)}}else if(x!==void 0){let g=x.array;_=x.version;for(let v=0,M=g.length/3-1;v<M;v+=3){let T=v+0,A=v+1,C=v+2;d.push(T,A,A,C,C,T)}}else return;let m=new(_u(d)?ma:pa)(d,1);m.version=_;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&a(u)}else a(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:h}}function ng(i,e,t){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function a(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*o,x),t.update(p,n,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,n,1)}function u(d,p,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)a(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,x);let f=0;for(let g=0;g<x;g++)f+=p[g]*_[g];t.update(f,n,1)}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ig(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){let n=new WeakMap,s=new xt;function r(o,l,c){let a=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let E=function(){C.dispose(),n.delete(l),l.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],g=l.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),_===!0&&(v=3);let M=l.attributes.position.count*v,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*T*4*u),C=new da(A,M,T,u);C.type=Wn,C.needsUpdate=!0;let P=v*4;for(let S=0;S<u;S++){let R=m[S],W=f[S],z=g[S],X=M*T*4*S;for(let Z=0;Z<R.count;Z++){let j=Z*P;p===!0&&(s.fromBufferAttribute(R,Z),A[X+j+0]=s.x,A[X+j+1]=s.y,A[X+j+2]=s.z,A[X+j+3]=0),x===!0&&(s.fromBufferAttribute(W,Z),A[X+j+4]=s.x,A[X+j+5]=s.y,A[X+j+6]=s.z,A[X+j+7]=0),_===!0&&(s.fromBufferAttribute(z,Z),A[X+j+8]=s.x,A[X+j+9]=s.y,A[X+j+10]=s.z,A[X+j+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Oe(M,T)},n.set(l,d),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<a.length;_++)p+=a[_];let x=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rg(i,e,t,n){let s=new WeakMap;function r(c){let a=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==a&&(e.update(u),s.set(u,a)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==a&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,a))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==a&&(d.update(),s.set(d,a))}return u}function o(){s=new WeakMap}function l(c){let a=c.target;a.removeEventListener("dispose",l),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:r,dispose:o}}var ya=class extends nn{constructor(e,t,n,s,r,o,l,c,a,h=ps){if(h!==ps&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=Li),n===void 0&&h===Ms&&(n=ys),super(null,s,r,o,l,c,h,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bu=new nn,Uh=new ya(1,1),Su=new da,wu=new Al,Eu=new va,Fh=[],kh=[],Oh=new Float32Array(16),zh=new Float32Array(9),Bh=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=kh[e];t===void 0&&(t=new Int32Array(e),kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Ct(t,n)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Ct(t,n)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Ct(t,n)}}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=vu,r=Uh):r=bu,t.setTexture2D(e||r,s)}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Eu,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Su,s)}function Eg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return _g;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}function Tg(i,e){i.uniform1fv(this.addr,e)}function Ag(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Cg(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function Rg(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ig(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lg(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function Ug(i,e){i.uniform3iv(this.addr,e)}function Fg(i,e){i.uniform4iv(this.addr,e)}function kg(i,e){i.uniform1uiv(this.addr,e)}function Og(i,e){i.uniform2uiv(this.addr,e)}function zg(i,e){i.uniform3uiv(this.addr,e)}function Bg(i,e){i.uniform4uiv(this.addr,e)}function Hg(i,e,t){let n=this.cache,s=e.length,r=La(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bu,r[o])}function Vg(i,e,t){let n=this.cache,s=e.length,r=La(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wu,r[o])}function Gg(i,e,t){let n=this.cache,s=e.length,r=La(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Eu,r[o])}function Wg(i,e,t){let n=this.cache,s=e.length,r=La(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Su,r[o])}function jg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return kg;case 36294:return Og;case 36295:return zg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}},Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},ko=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function Xg(i,e,t){let n=i.name,s=n.length;for(ko.lastIndex=0;;){let r=ko.exec(n),o=ko.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){Hh(t,a===void 0?new Pl(l,i,e):new Il(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Ll(l),Hh(t,u)),t=u}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qg=37297,Yg=0;function $g(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Gh=new $e;function Zg(i){tt._getMatrix(Gh,tt.workingColorSpace,i);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Pa:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+$g(i.getShaderSource(e),o)}else return s}function Kg(i,e){let t=Zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jg(i,e){let t;switch(e){case rf:t="Linear";break;case af:t="Reinhard";break;case of:t="Cineon";break;case lf:t="ACESFilmic";break;case hf:t="AgX";break;case uf:t="Neutral";break;case cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kr=new O;function Qg(){tt.getLuminanceCoefficients(Kr);let i=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function tv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function tr(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(iv,rv)}var sv=new Map;function rv(i,e){let t=Ke[e];if(t===void 0){let n=sv.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(av,ov)}function ov(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function lv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===kd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case xs:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ru:e="ENVMAP_BLENDING_MULTIPLY";break;case nf:e="ENVMAP_BLENDING_MIX";break;case sf:e="ENVMAP_BLENDING_ADD";break}return e}function dv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function fv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,c=lv(t),a=cv(t),h=hv(t),u=uv(t),d=dv(t),p=ev(t),x=tv(r),_=s.createProgram(),m,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(tr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(tr).join(`
`),f.length>0&&(f+=`
`)):(m=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),f=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ci?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Kg("linearToOutputTexel",t.outputColorSpace),Qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),o=Dl(o),o=jh(o,t),o=Xh(o,t),l=Dl(l),l=jh(l,t),l=Xh(l,t),o=qh(o),l=qh(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+m+o,M=g+f+l,T=Vh(s,s.VERTEX_SHADER,v),A=Vh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(T).trim(),X=s.getShaderInfoLog(A).trim(),Z=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let oe=Wh(s,T,"vertex"),U=Wh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+oe+`
`+U)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||X==="")&&(j=!1);j&&(R.diagnostics={runnable:Z,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(T),s.deleteShader(A),P=new gs(s,_),E=nv(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,qg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var pv=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ul(e),t.set(e,n)),n}},Ul=class{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}};function mv(i,e,t,n,s,r,o){let l=new fa,c=new Nl,a=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return a.add(E),E===0?"uv":`uv${E}`}function m(E,S,R,W,z){let X=W.fog,Z=z.geometry,j=E.isMeshStandardMaterial?W.environment:null,oe=(E.isMeshStandardMaterial?t:e).get(E.envMap||j),U=oe&&oe.mapping===Ra?oe.image.height:null,V=x[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=se!==void 0?se.length:0,Ee=0;Z.morphAttributes.position!==void 0&&(Ee=1),Z.morphAttributes.normal!==void 0&&(Ee=2),Z.morphAttributes.color!==void 0&&(Ee=3);let Fe,G,K,ge;if(V){let lt=Pn[V];Fe=lt.vertexShader,G=lt.fragmentShader}else Fe=E.vertexShader,G=E.fragmentShader,c.update(E),K=c.getVertexShaderID(E),ge=c.getFragmentShaderID(E);let ue=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),ze=z.isInstancedMesh===!0,He=z.isBatchedMesh===!0,it=!!E.map,ye=!!E.matcap,Ne=!!oe,L=!!E.aoMap,de=!!E.lightMap,ke=!!E.bumpMap,Be=!!E.normalMap,Re=!!E.displacementMap,le=!!E.emissiveMap,Pe=!!E.metalnessMap,w=!!E.roughnessMap,y=E.anisotropy>0,k=E.clearcoat>0,J=E.dispersion>0,ee=E.iridescence>0,Y=E.sheen>0,Ce=E.transmission>0,fe=y&&!!E.anisotropyMap,ve=k&&!!E.clearcoatMap,Xe=k&&!!E.clearcoatNormalMap,ie=k&&!!E.clearcoatRoughnessMap,we=ee&&!!E.iridescenceMap,ae=ee&&!!E.iridescenceThicknessMap,Ve=Y&&!!E.sheenColorMap,Ae=Y&&!!E.sheenRoughnessMap,et=!!E.specularMap,Ze=!!E.specularColorMap,ft=!!E.specularIntensityMap,D=Ce&&!!E.transmissionMap,_e=Ce&&!!E.thicknessMap,q=!!E.gradientMap,te=!!E.alphaMap,Se=E.alphaTest>0,Me=!!E.alphaHash,qe=!!E.extensions,Mt=ci;E.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let kt={shaderID:V,shaderType:E.type,shaderName:E.name,vertexShader:Fe,fragmentShader:G,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:He,batchingColor:He&&z._colorsTexture!==null,instancing:ze,instancingColor:ze&&z.instanceColor!==null,instancingMorph:ze&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:di,alphaToCoverage:!!E.alphaToCoverage,map:it,matcap:ye,envMap:Ne,envMapMode:Ne&&oe.mapping,envMapCubeUVHeight:U,aoMap:L,lightMap:de,bumpMap:ke,normalMap:Be,displacementMap:d&&Re,emissiveMap:le,normalMapObjectSpace:Be&&E.normalMapType===gf,normalMapTangentSpace:Be&&E.normalMapType===mf,metalnessMap:Pe,roughnessMap:w,anisotropy:y,anisotropyMap:fe,clearcoat:k,clearcoatMap:ve,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ie,dispersion:J,iridescence:ee,iridescenceMap:we,iridescenceThicknessMap:ae,sheen:Y,sheenColorMap:Ve,sheenRoughnessMap:Ae,specularMap:et,specularColorMap:Ze,specularIntensityMap:ft,transmission:Ce,transmissionMap:D,thicknessMap:_e,gradientMap:q,opaque:E.transparent===!1&&E.blending===fs&&E.alphaToCoverage===!1,alphaMap:te,alphaTest:Se,alphaHash:Me,combine:E.combine,mapUv:it&&_(E.map.channel),aoMapUv:L&&_(E.aoMap.channel),lightMapUv:de&&_(E.lightMap.channel),bumpMapUv:ke&&_(E.bumpMap.channel),normalMapUv:Be&&_(E.normalMap.channel),displacementMapUv:Re&&_(E.displacementMap.channel),emissiveMapUv:le&&_(E.emissiveMap.channel),metalnessMapUv:Pe&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:fe&&_(E.anisotropyMap.channel),clearcoatMapUv:ve&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(E.sheenRoughnessMap.channel),specularMapUv:et&&_(E.specularMap.channel),specularColorMapUv:Ze&&_(E.specularColorMap.channel),specularIntensityMapUv:ft&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:_e&&_(E.thicknessMap.channel),alphaMapUv:te&&_(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Be||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(it||te),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:it&&E.map.isVideoTexture===!0&&tt.getTransfer(E.map.colorSpace)===ct,decodeVideoTextureEmissive:le&&E.emissiveMap.isVideoTexture===!0&&tt.getTransfer(E.emissiveMap.colorSpace)===ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===yn,flipSided:E.side===Yt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&E.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return kt.vertexUv1s=a.has(1),kt.vertexUv2s=a.has(2),kt.vertexUv3s=a.has(3),a.clear(),kt}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)S.push(R),S.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(g(S,E),v(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function g(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function v(E,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),E.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reverseDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),E.push(l.mask)}function M(E){let S=x[E.type],R;if(S){let W=Pn[S];R=Cs.clone(W.uniforms)}else R=E.uniforms;return R}function T(E,S){let R;for(let W=0,z=h.length;W<z;W++){let X=h[W];if(X.cacheKey===S){R=X,++R.usedTimes;break}}return R===void 0&&(R=new fv(i,S,E,r),h.push(R)),R}function A(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function gv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,x,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function l(u,d,p,x,_,m){let f=o(u,d,p,x,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,x,_,m){let f=o(u,d,p,x,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function a(u,d){t.length>1&&t.sort(u||vv),n.length>1&&n.sort(d||$h),s.length>1&&s.sort(d||$h)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:a}}function _v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zh,i.set(n,[o])):s>=r.length?(o=new Zh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mv=0;function bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sv(i){let e=new xv,t=yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new O);let s=new O,r=new yt,o=new yt;function l(a){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,x=0,_=0,m=0,f=0,g=0,v=0,M=0,T=0,A=0,C=0;a.sort(bv);for(let E=0,S=a.length;E<S;E++){let R=a[E],W=R.color,z=R.intensity,X=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=W.r*z,u+=W.g*z,d+=W.b*z;else if(R.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(R.sh.coefficients[j],z);C++}else if(R.isDirectionalLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let oe=R.shadow,U=t.get(R);U.shadowIntensity=oe.intensity,U.shadowBias=oe.bias,U.shadowNormalBias=oe.normalBias,U.shadowRadius=oe.radius,U.shadowMapSize=oe.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=R.shadow.matrix,g++}n.directional[p]=j,p++}else if(R.isSpotLight){let j=e.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(W).multiplyScalar(z),j.distance=X,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,n.spot[_]=j;let oe=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,oe.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=oe.matrix,R.castShadow){let U=t.get(R);U.shadowIntensity=oe.intensity,U.shadowBias=oe.bias,U.shadowNormalBias=oe.normalBias,U.shadowRadius=oe.radius,U.shadowMapSize=oe.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=Z,M++}_++}else if(R.isRectAreaLight){let j=e.get(R);j.color.copy(W).multiplyScalar(z),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=j,m++}else if(R.isPointLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){let oe=R.shadow,U=t.get(R);U.shadowIntensity=oe.intensity,U.shadowBias=oe.bias,U.shadowNormalBias=oe.normalBias,U.shadowRadius=oe.radius,U.shadowMapSize=oe.mapSize,U.shadowCameraNear=oe.camera.near,U.shadowCameraFar=oe.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=R.shadow.matrix,v++}n.point[x]=j,x++}else if(R.isHemisphereLight){let j=e.get(R);j.skyColor.copy(R.color).multiplyScalar(z),j.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[f]=j,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==g||P.numPointShadows!==v||P.numSpotShadows!==M||P.numSpotMaps!==T||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=p,P.pointLength=x,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=g,P.numPointShadows=v,P.numSpotShadows=M,P.numSpotMaps=T,P.numLightProbes=C,n.version=Mv++)}function c(a,h){let u=0,d=0,p=0,x=0,_=0,m=h.matrixWorldInverse;for(let f=0,g=a.length;f<g;f++){let v=a[f];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(v.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:n}}function Kh(i){let e=new Sv(i),t=[],n=[];function s(h){a.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function l(){e.setup(t)}function c(h){e.setupView(t,h)}let a={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:a,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function wv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Kh(i),e.set(s,[l])):r>=o.length?(l=new Kh(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fl=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(i,e,t){let n=new _a,s=new Oe,r=new Oe,o=new xt,l=new Fl({depthPacking:pf}),c=new kl,a={},h=t.maxTextureSize,u={[hi]:Yt,[Yt]:hi,[yn]:yn},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Ev,fragmentShader:Tv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Dt;x.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let f=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),W=i.state;W.setBlending(In),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=f!==Vn&&this.type===Vn,X=f===Vn&&this.type!==Vn;for(let Z=0,j=A.length;Z<j;Z++){let oe=A[Z],U=oe.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();if(s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y)),U.map===null||z===!0||X===!0){let he=this.type!==Vn?{minFilter:tn,magFilter:tn}:{};U.map!==null&&U.map.dispose(),U.map=new Ft(s.x,s.y,he),U.map.texture.name=oe.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let se=U.getViewportCount();for(let he=0;he<se;he++){let Ee=U.getViewport(he);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),W.viewport(o),U.updateMatrices(oe,he),n=U.getFrustum(),M(C,P,U.camera,oe,this.type)}U.isPointLightShadow!==!0&&this.type===Vn&&g(U,P),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,R)};function g(A,C){let P=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ft(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,P,p,_,null)}function v(A,C,P,E){let S=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?c:l,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=S.uuid,z=C.uuid,X=a[W];X===void 0&&(X={},a[W]=X);let Z=X[z];Z===void 0&&(Z=S.clone(),X[z]=Z,C.addEventListener("dispose",T)),S=Z}if(S.visible=C.visible,S.wireframe=C.wireframe,E===Vn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=i.properties.get(S);W.light=P}return S}function M(A,C,P,E,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let z=e.update(A),X=A.material;if(Array.isArray(X)){let Z=z.groups;for(let j=0,oe=Z.length;j<oe;j++){let U=Z[j],V=X[U.materialIndex];if(V&&V.visible){let se=v(A,V,E,S);A.onBeforeShadow(i,A,C,P,z,se,U),i.renderBufferDirect(P,null,z,se,A,U),A.onAfterShadow(i,A,C,P,z,se,U)}}}else if(X.visible){let Z=v(A,X,E,S);A.onBeforeShadow(i,A,C,P,z,Z,null),i.renderBufferDirect(P,null,z,Z,A,null),A.onAfterShadow(i,A,C,P,z,Z,null)}}let W=A.children;for(let z=0,X=W.length;z<X;z++)M(W[z],C,P,E,S)}function T(A){A.target.removeEventListener("dispose",T);for(let P in a){let E=a[P],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var Cv={[Ho]:Vo,[Go]:Xo,[Wo]:qo,[vs]:jo,[Vo]:Ho,[Xo]:Go,[qo]:Wo,[jo]:vs};function Rv(i,e){function t(){let D=!1,_e=new xt,q=null,te=new xt(0,0,0,0);return{setMask:function(Se){q!==Se&&!D&&(i.colorMask(Se,Se,Se,Se),q=Se)},setLocked:function(Se){D=Se},setClear:function(Se,Me,qe,Mt,kt){kt===!0&&(Se*=Mt,Me*=Mt,qe*=Mt),_e.set(Se,Me,qe,Mt),te.equals(_e)===!1&&(i.clearColor(Se,Me,qe,Mt),te.copy(_e))},reset:function(){D=!1,q=null,te.set(-1,0,0,0)}}}function n(){let D=!1,_e=!1,q=null,te=null,Se=null;return{setReversed:function(Me){if(_e!==Me){let qe=e.get("EXT_clip_control");_e?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let Mt=Se;Se=null,this.setClear(Mt)}_e=Me},getReversed:function(){return _e},setTest:function(Me){Me?ue(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Me){q!==Me&&!D&&(i.depthMask(Me),q=Me)},setFunc:function(Me){if(_e&&(Me=Cv[Me]),te!==Me){switch(Me){case Ho:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=Me}},setLocked:function(Me){D=Me},setClear:function(Me){Se!==Me&&(_e&&(Me=1-Me),i.clearDepth(Me),Se=Me)},reset:function(){D=!1,q=null,te=null,Se=null,_e=!1}}}function s(){let D=!1,_e=null,q=null,te=null,Se=null,Me=null,qe=null,Mt=null,kt=null;return{setTest:function(lt){D||(lt?ue(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(lt){_e!==lt&&!D&&(i.stencilMask(lt),_e=lt)},setFunc:function(lt,pn,Un){(q!==lt||te!==pn||Se!==Un)&&(i.stencilFunc(lt,pn,Un),q=lt,te=pn,Se=Un)},setOp:function(lt,pn,Un){(Me!==lt||qe!==pn||Mt!==Un)&&(i.stencilOp(lt,pn,Un),Me=lt,qe=pn,Mt=Un)},setLocked:function(lt){D=lt},setClear:function(lt){kt!==lt&&(i.clearStencil(lt),kt=lt)},reset:function(){D=!1,_e=null,q=null,te=null,Se=null,Me=null,qe=null,Mt=null,kt=null}}}let r=new t,o=new n,l=new s,c=new WeakMap,a=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,_=!1,m=null,f=null,g=null,v=null,M=null,T=null,A=null,C=new Ge(0,0,0),P=0,E=!1,S=null,R=null,W=null,z=null,X=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,oe=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(U)[1]),j=oe>=1):U.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),j=oe>=2);let V=null,se={},he=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Fe=new xt().fromArray(he),G=new xt().fromArray(Ee);function K(D,_e,q,te){let Se=new Uint8Array(4),Me=i.createTexture();i.bindTexture(D,Me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<q;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(_e+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Me}let ge={};ge[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ue(i.DEPTH_TEST),o.setFunc(vs),ke(!1),Be(Qc),ue(i.CULL_FACE),L(In);function ue(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Te(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ze(D,_e){return u[D]!==_e?(i.bindFramebuffer(D,_e),u[D]=_e,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function He(D,_e){let q=p,te=!1;if(D){q=d.get(_e),q===void 0&&(q=[],d.set(_e,q));let Se=D.textures;if(q.length!==Se.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,qe=Se.length;Me<qe;Me++)q[Me]=i.COLOR_ATTACHMENT0+Me;q.length=Se.length,te=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,te=!0);te&&i.drawBuffers(q)}function it(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ye={[Ai]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};ye[Hd]=i.MIN,ye[Vd]=i.MAX;let Ne={[Gd]:i.ZERO,[Wd]:i.ONE,[jd]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Qd]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,_e,q,te,Se,Me,qe,Mt,kt,lt){if(D===In){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(ue(i.BLEND),_=!0),D!==Od){if(D!==m||lt!==E){if((f!==Ai||M!==Ai)&&(i.blendEquation(i.FUNC_ADD),f=Ai,M=Ai),lt)switch(D){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,v=null,T=null,A=null,C.set(0,0,0),P=0,m=D,E=lt}return}Se=Se||_e,Me=Me||q,qe=qe||te,(_e!==f||Se!==M)&&(i.blendEquationSeparate(ye[_e],ye[Se]),f=_e,M=Se),(q!==g||te!==v||Me!==T||qe!==A)&&(i.blendFuncSeparate(Ne[q],Ne[te],Ne[Me],Ne[qe]),g=q,v=te,T=Me,A=qe),(Mt.equals(C)===!1||kt!==P)&&(i.blendColor(Mt.r,Mt.g,Mt.b,kt),C.copy(Mt),P=kt),m=D,E=!1}function de(D,_e){D.side===yn?Te(i.CULL_FACE):ue(i.CULL_FACE);let q=D.side===Yt;_e&&(q=!q),ke(q),D.blending===fs&&D.transparent===!1?L(In):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let te=D.stencilWrite;l.setTest(te),te&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Be(D){D!==Ud?(ue(i.CULL_FACE),D!==R&&(D===Qc?i.cullFace(i.BACK):D===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),R=D}function Re(D){D!==W&&(j&&i.lineWidth(D),W=D)}function le(D,_e,q){D?(ue(i.POLYGON_OFFSET_FILL),(z!==_e||X!==q)&&(i.polygonOffset(_e,q),z=_e,X=q)):Te(i.POLYGON_OFFSET_FILL)}function Pe(D){D?ue(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+Z-1),V!==D&&(i.activeTexture(D),V=D)}function y(D,_e,q){q===void 0&&(V===null?q=i.TEXTURE0+Z-1:q=V);let te=se[q];te===void 0&&(te={type:void 0,texture:void 0},se[q]=te),(te.type!==D||te.texture!==_e)&&(V!==q&&(i.activeTexture(q),V=q),i.bindTexture(D,_e||ge[D]),te.type=D,te.texture=_e)}function k(){let D=se[V];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ve(D){Fe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Fe.copy(D))}function Ae(D){G.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),G.copy(D))}function et(D,_e){let q=a.get(_e);q===void 0&&(q=new WeakMap,a.set(_e,q));let te=q.get(D);te===void 0&&(te=i.getUniformBlockIndex(_e,D.name),q.set(D,te))}function Ze(D,_e){let te=a.get(_e).get(D);c.get(_e)!==te&&(i.uniformBlockBinding(_e,te,D.__bindingPointIndex),c.set(_e,te))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,se={},u={},d=new WeakMap,p=[],x=null,_=!1,m=null,f=null,g=null,v=null,M=null,T=null,A=null,C=new Ge(0,0,0),P=0,E=!1,S=null,R=null,W=null,z=null,X=null,Fe.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ue,disable:Te,bindFramebuffer:ze,drawBuffers:He,useProgram:it,setBlending:L,setMaterial:de,setFlipSided:ke,setCullFace:Be,setLineWidth:Re,setPolygonOffset:le,setScissorTest:Pe,activeTexture:w,bindTexture:y,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:we,texImage3D:ae,updateUBOMapping:et,uniformBlockBinding:Ze,texStorage2D:Xe,texStorage3D:ie,texSubImage2D:Y,texSubImage3D:Ce,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:Ve,viewport:Ae,reset:ft}}function Jh(i,e,t,n){let s=Pv(n);switch(t){case hu:return i*e;case du:return i*e;case fu:return i*e*2;case pu:return i*e/s.components*s.byteLength;case sc:return i*e/s.components*s.byteLength;case mu:return i*e*2/s.components*s.byteLength;case rc:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case qt:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tl:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oa:case xl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gu:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pv(i){switch(i){case qn:case ou:return{byteLength:1,components:1};case rr:case lu:case Wt:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Li:case tc:case Wn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Iv(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,y){return p?new OffscreenCanvas(w,y):ha("canvas")}function _(w,y,k){let J=1,ee=Pe(w);if((ee.width>k||ee.height>k)&&(J=k/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(J*ee.width),Ce=Math.floor(J*ee.height);u===void 0&&(u=x(Y,Ce));let fe=y?x(Y,Ce):u;return fe.width=Y,fe.height=Ce,fe.getContext("2d").drawImage(w,0,0,Y,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Ce+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function g(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,y,k,J,ee=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=y;if(y===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),y===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){let Ce=ee?Pa:tt.getTransfer(J);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=Ce===ct?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(w,y){let k;return w?y===null||y===Li||y===ys?k=i.DEPTH24_STENCIL8:y===Wn?k=i.DEPTH32F_STENCIL8:y===rr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Li||y===ys?k=i.DEPTH_COMPONENT24:y===Wn?k=i.DEPTH_COMPONENT32F:y===rr&&(k=i.DEPTH_COMPONENT16),k}function T(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==tn&&w.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function A(w){let y=w.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&h.delete(y)}function C(w){let y=w.target;y.removeEventListener("dispose",C),S(y)}function P(w){let y=n.get(w);if(y.__webglInit===void 0)return;let k=w.source,J=d.get(k);if(J){let ee=J[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(w),Object.keys(J).length===0&&d.delete(k)}n.remove(w)}function E(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let k=w.source,J=d.get(k);delete J[y.__cacheKey],o.memory.textures--}function S(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ee=0;ee<y.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=w.textures;for(let J=0,ee=k.length;J<ee;J++){let Y=n.get(k[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(w)}let R=0;function W(){R=0}function z(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function X(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Z(w,y){let k=n.get(w);if(w.isVideoTexture&&Re(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,w,y);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function j(w,y){let k=n.get(w);if(w.version>0&&k.__version!==w.version){G(k,w,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function oe(w,y){let k=n.get(w);if(w.version>0&&k.__version!==w.version){G(k,w,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function U(w,y){let k=n.get(w);if(w.version>0&&k.__version!==w.version){K(k,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let V={[Zo]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},se={[tn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},he={[vf]:i.NEVER,[Sf]:i.ALWAYS,[_f]:i.LESS,[vu]:i.LEQUAL,[xf]:i.EQUAL,[bf]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function Ee(w,y){if(y.type===Wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===co||y.magFilter===Ir||y.magFilter===Ii||y.minFilter===en||y.minFilter===co||y.minFilter===Ir||y.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,V[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,V[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,V[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,se[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,se[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,he[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===tn||y.minFilter!==Ir&&y.minFilter!==Ii||y.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Fe(w,y){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",A));let J=y.source,ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));let Y=X(y);if(Y!==w.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[Y].usedTimes++;let Ce=ee[w.__cacheKey];Ce!==void 0&&(ee[w.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(y)),w.__cacheKey=Y,w.__webglTexture=ee[Y].texture}return k}function G(w,y,k){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let ee=Fe(w,y),Y=y.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+k);let Ce=n.get(Y);if(Y.version!==Ce.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let fe=tt.getPrimaries(tt.workingColorSpace),ve=y.colorSpace===li?null:tt.getPrimaries(y.colorSpace),Xe=y.colorSpace===li||fe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ie=_(y.image,!1,s.maxTextureSize);ie=le(y,ie);let we=r.convert(y.format,y.colorSpace),ae=r.convert(y.type),Ve=v(y.internalFormat,we,ae,y.colorSpace,y.isVideoTexture);Ee(J,y);let Ae,et=y.mipmaps,Ze=y.isVideoTexture!==!0,ft=Ce.__version===void 0||ee===!0,D=Y.dataReady,_e=T(y,ie);if(y.isDepthTexture)Ve=M(y.format===Ms,y.type),ft&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,Ve,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ie.width,ie.height,0,we,ae,null));else if(y.isDataTexture)if(et.length>0){Ze&&ft&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,et[0].width,et[0].height);for(let q=0,te=et.length;q<te;q++)Ae=et[q],Ze?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,we,ae,Ae.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Ae.width,Ae.height,0,we,ae,Ae.data);y.generateMipmaps=!1}else Ze?(ft&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,ie.width,ie.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,we,ae,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ie.width,ie.height,0,we,ae,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ze&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ve,et[0].width,et[0].height,ie.depth);for(let q=0,te=et.length;q<te;q++)if(Ae=et[q],y.format!==qt)if(we!==null)if(Ze){if(D)if(y.layerUpdates.size>0){let Se=Jh(Ae.width,Ae.height,y.format,y.type);for(let Me of y.layerUpdates){let qe=Ae.data.subarray(Me*Se/Ae.data.BYTES_PER_ELEMENT,(Me+1)*Se/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Me,Ae.width,Ae.height,1,we,qe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,ie.depth,we,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Ae.width,Ae.height,ie.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,ie.depth,we,ae,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Ae.width,Ae.height,ie.depth,0,we,ae,Ae.data)}else{Ze&&ft&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,et[0].width,et[0].height);for(let q=0,te=et.length;q<te;q++)Ae=et[q],y.format!==qt?we!==null?Ze?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ve,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,we,ae,Ae.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Ae.width,Ae.height,0,we,ae,Ae.data)}else if(y.isDataArrayTexture)if(Ze){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ve,ie.width,ie.height,ie.depth),D)if(y.layerUpdates.size>0){let q=Jh(ie.width,ie.height,y.format,y.type);for(let te of y.layerUpdates){let Se=ie.data.subarray(te*q/ie.data.BYTES_PER_ELEMENT,(te+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ie.width,ie.height,1,we,ae,Se)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,we,ae,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ie.width,ie.height,ie.depth,0,we,ae,ie.data);else if(y.isData3DTexture)Ze?(ft&&t.texStorage3D(i.TEXTURE_3D,_e,Ve,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,we,ae,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ie.width,ie.height,ie.depth,0,we,ae,ie.data);else if(y.isFramebufferTexture){if(ft)if(Ze)t.texStorage2D(i.TEXTURE_2D,_e,Ve,ie.width,ie.height);else{let q=ie.width,te=ie.height;for(let Se=0;Se<_e;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ve,q,te,0,we,ae,null),q>>=1,te>>=1}}else if(et.length>0){if(Ze&&ft){let q=Pe(et[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ve,q.width,q.height)}for(let q=0,te=et.length;q<te;q++)Ae=et[q],Ze?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,we,ae,Ae):t.texImage2D(i.TEXTURE_2D,q,Ve,we,ae,Ae);y.generateMipmaps=!1}else if(Ze){if(ft){let q=Pe(ie);t.texStorage2D(i.TEXTURE_2D,_e,Ve,q.width,q.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ae,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ve,we,ae,ie);m(y)&&f(J),Ce.__version=Y.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function K(w,y,k){if(y.image.length!==6)return;let J=Fe(w,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let Y=n.get(ee);if(ee.version!==Y.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let Ce=tt.getPrimaries(tt.workingColorSpace),fe=y.colorSpace===li?null:tt.getPrimaries(y.colorSpace),ve=y.colorSpace===li||Ce===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Xe=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,we=[];for(let te=0;te<6;te++)!Xe&&!ie?we[te]=_(y.image[te],!0,s.maxCubemapSize):we[te]=ie?y.image[te].image:y.image[te],we[te]=le(y,we[te]);let ae=we[0],Ve=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type),et=v(y.internalFormat,Ve,Ae,y.colorSpace),Ze=y.isVideoTexture!==!0,ft=Y.__version===void 0||J===!0,D=ee.dataReady,_e=T(y,ae);Ee(i.TEXTURE_CUBE_MAP,y);let q;if(Xe){Ze&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,et,ae.width,ae.height);for(let te=0;te<6;te++){q=we[te].mipmaps;for(let Se=0;Se<q.length;Se++){let Me=q[Se];y.format!==qt?Ve!==null?Ze?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,Me.width,Me.height,Ve,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,et,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,Me.width,Me.height,Ve,Ae,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,et,Me.width,Me.height,0,Ve,Ae,Me.data)}}}else{if(q=y.mipmaps,Ze&&ft){q.length>0&&_e++;let te=Pe(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,et,te.width,te.height)}for(let te=0;te<6;te++)if(ie){Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,we[te].width,we[te].height,Ve,Ae,we[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,et,we[te].width,we[te].height,0,Ve,Ae,we[te].data);for(let Se=0;Se<q.length;Se++){let qe=q[Se].image[te].image;Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,qe.width,qe.height,Ve,Ae,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,et,qe.width,qe.height,0,Ve,Ae,qe.data)}}else{Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve,Ae,we[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,et,Ve,Ae,we[te]);for(let Se=0;Se<q.length;Se++){let Me=q[Se];Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,Ve,Ae,Me.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,et,Ve,Ae,Me.image[te])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ge(w,y,k,J,ee,Y){let Ce=r.convert(k.format,k.colorSpace),fe=r.convert(k.type),ve=v(k.internalFormat,Ce,fe,k.colorSpace),Xe=n.get(y),ie=n.get(k);if(ie.__renderTarget=y,!Xe.__hasExternalTextures){let we=Math.max(1,y.width>>Y),ae=Math.max(1,y.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,ve,we,ae,y.depth,0,Ce,fe,null):t.texImage2D(ee,Y,ve,we,ae,0,Ce,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Be(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,ie.__webglTexture,0,ke(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,ie.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(w,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let J=y.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Y=M(y.stencilBuffer,ee),Ce=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=ke(y);Be(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Y,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,w)}else{let J=y.textures;for(let ee=0;ee<J.length;ee++){let Y=J[ee],Ce=r.convert(Y.format,Y.colorSpace),fe=r.convert(Y.type),ve=v(Y.internalFormat,Ce,fe,Y.colorSpace),Xe=ke(y);k&&Be(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,ve,y.width,y.height):Be(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,ve,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ve,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let ee=J.__webglTexture,Y=ke(y);if(y.depthTexture.format===ps)Be(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(y.depthTexture.format===Ms)Be(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ze(w){let y=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=J}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Te(y.__webglFramebuffer,w)}else if(k){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),ue(y.__webglDepthbuffer[J],w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ue(y.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(w,y,k){let J=n.get(w);y!==void 0&&ge(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ze(w)}function it(w){let y=w.texture,k=n.get(w),J=n.get(y);w.addEventListener("dispose",C);let ee=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let ve=0;ve<y.mipmaps.length;ve++)k.__webglFramebuffer[fe][ve]=i.createFramebuffer()}else k.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)k.__webglFramebuffer[fe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let fe=0,ve=ee.length;fe<ve;fe++){let Xe=n.get(ee[fe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Be(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let ve=ee[fe];k.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);let Xe=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),we=v(ve.internalFormat,Xe,ie,ve.colorSpace,w.isXRRenderTarget===!0),ae=ke(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,we,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,y);for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)ge(k.__webglFramebuffer[fe][ve],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else ge(k.__webglFramebuffer[fe],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let fe=0,ve=ee.length;fe<ve;fe++){let Xe=ee[fe],ie=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Ee(i.TEXTURE_2D,Xe),ge(k.__webglFramebuffer,w,Xe,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),m(Xe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),Ee(fe,y),y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)ge(k.__webglFramebuffer[ve],w,y,i.COLOR_ATTACHMENT0,fe,ve);else ge(k.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,fe,0);m(y)&&f(fe),t.unbindTexture()}w.depthBuffer&&ze(w)}function ye(w){let y=w.textures;for(let k=0,J=y.length;k<J;k++){let ee=y[k];if(m(ee)){let Y=g(w),Ce=n.get(ee).__webglTexture;t.bindTexture(Y,Ce),f(Y),t.unbindTexture()}}}let Ne=[],L=[];function de(w){if(w.samples>0){if(Be(w)===!1){let y=w.textures,k=w.width,J=w.height,ee=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(w),fe=y.length>1;if(fe)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ve]);let Xe=n.get(y[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,ee,i.NEAREST),c===!0&&(Ne.length=0,L.length=0,Ne.push(i.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ne.push(Y),L.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ve]);let Xe=n.get(y[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ke(w){return Math.min(s.maxSamples,w.samples)}function Be(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Re(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function le(w,y){let k=w.colorSpace,J=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==di&&k!==li&&(tt.getTransfer(k)===ct?(J!==qt||ee!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function Pe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(a.width=w.naturalWidth||w.width,a.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(a.width=w.displayWidth,a.height=w.displayHeight):(a.width=w.width,a.height=w.height),a}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=oe,this.setTextureCube=U,this.rebindTextures=He,this.setupRenderTarget=it,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Be}function Lv(i,e){function t(n,s=li){let r,o=tt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Wt)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===qt)return i.RGBA;if(n===du)return i.LUMINANCE;if(n===fu)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===pu)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===mu)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===xl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===Ml||n===bl||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ol=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ds=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dv={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(a,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;a.inputState.pinching&&d>p+x?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&d<=p-x&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ds;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,u=null,d=null,p=null,x=null,_=new zl,m=t.getContextAttributes(),f=null,g=null,v=[],M=[],T=new Oe,A=null,C=new Bt;C.viewport=new xt;let P=new Bt;P.viewport=new xt;let E=[C,P],S=new Ol,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=v[G];return K===void 0&&(K=new sr,v[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=v[G];return K===void 0&&(K=new sr,v[G]=K),K.getGripSpace()},this.getHand=function(G){let K=v[G];return K===void 0&&(K=new sr,v[G]=K),K.getHandSpace()};function z(G){let K=M.indexOf(G.inputSource);if(K===-1)return;let ge=v[K];ge!==void 0&&(ge.update(G.inputSource,G.frame,a||o),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<v.length;G++){let K=M[G];K!==null&&(M[G]=null,v[G].disconnect(K))}R=null,W=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,g=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(G){a=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Ft(p.framebufferWidth,p.framebufferHeight,{format:qt,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,ge=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=m.stencil?Ms:ps,ge=m.stencil?ys:Li);let Te={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Ft(d.textureWidth,d.textureHeight,{format:qt,type:qn,depthTexture:new ya(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(G){for(let K=0;K<G.removed.length;K++){let ge=G.removed[K],ue=M.indexOf(ge);ue>=0&&(M[ue]=null,v[ue].disconnect(ge))}for(let K=0;K<G.added.length;K++){let ge=G.added[K],ue=M.indexOf(ge);if(ue===-1){for(let ze=0;ze<v.length;ze++)if(ze>=M.length){M.push(ge),ue=ze;break}else if(M[ze]===null){M[ze]=ge,ue=ze;break}if(ue===-1)break}let Te=v[ue];Te&&Te.connect(ge)}}let j=new O,oe=new O;function U(G,K,ge){j.setFromMatrixPosition(K.matrixWorld),oe.setFromMatrixPosition(ge.matrixWorld);let ue=j.distanceTo(oe),Te=K.projectionMatrix.elements,ze=ge.projectionMatrix.elements,He=Te[14]/(Te[10]-1),it=Te[14]/(Te[10]+1),ye=(Te[9]+1)/Te[5],Ne=(Te[9]-1)/Te[5],L=(Te[8]-1)/Te[0],de=(ze[8]+1)/ze[0],ke=He*L,Be=He*de,Re=ue/(-L+de),le=Re*-L;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(le),G.translateZ(Re),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Te[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Pe=He+Re,w=it+Re,y=ke-le,k=Be+(ue-le),J=ye*it/w*Pe,ee=Ne*it/w*Pe;G.projectionMatrix.makePerspective(y,k,J,ee,Pe,w),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function V(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,ge=G.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),S.near=P.near=C.near=K,S.far=P.far=C.far=ge,(R!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,W=S.far),C.layers.mask=G.layers.mask|2,P.layers.mask=G.layers.mask|4,S.layers.mask=C.layers.mask|P.layers.mask;let ue=G.parent,Te=S.cameras;V(S,ue);for(let ze=0;ze<Te.length;ze++)V(Te[ze],ue);Te.length===2?U(S,C,P):S.projectionMatrix.copy(C.projectionMatrix),se(G,S,ue)};function se(G,K,ge){ge===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ar*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let he=null;function Ee(G,K){if(h=K.getViewerPose(a||o),x=K,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ue=!1;ge.length!==S.cameras.length&&(S.cameras.length=0,ue=!0);for(let ze=0;ze<ge.length;ze++){let He=ge[ze],it=null;if(p!==null)it=p.getViewport(He);else{let Ne=u.getViewSubImage(d,He);it=Ne.viewport,ze===0&&(e.setRenderTargetTextures(g,Ne.colorTexture,d.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(g))}let ye=E[ze];ye===void 0&&(ye=new Bt,ye.layers.enable(ze),ye.viewport=new xt,E[ze]=ye),ye.matrix.fromArray(He.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(He.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(it.x,it.y,it.width,it.height),ze===0&&(S.matrix.copy(ye.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ue===!0&&S.cameras.push(ye)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let ze=u.getDepthInformation(ge[0]);ze&&ze.isValid&&ze.texture&&_.init(e,ze,s.renderState)}}for(let ge=0;ge<v.length;ge++){let ue=M[ge],Te=v[ge];ue!==null&&Te!==void 0&&Te.update(ue,K,a||o)}he&&he(G,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Fe=new Mu;Fe.setAnimationLoop(Ee),this.setAnimationLoop=function(G){he=G},this.dispose=function(){}}},Ei=new bn,Fv=new yt;function kv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,yu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,g,v,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?c(m,f,g,v):f.isSpriteMaterial?a(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Yt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Yt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let g=e.get(f),v=g.envMap,M=g.envMapRotation;v&&(m.envMap.value=v,Ei.copy(M),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(Ei)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,g,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*g,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,g){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let g=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,e,t,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,v){let M=v.program;n.uniformBlockBinding(g,M)}function a(g,v){let M=s[g.id];M===void 0&&(x(g),M=h(g),s[g.id]=M,g.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(g,T);let A=e.render.frame;r[g.id]!==A&&(d(g),r[g.id]=A)}function h(g){let v=u();g.__bindingPointIndex=v;let M=i.createBuffer(),T=g.__size,A=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function u(){for(let g=0;g<l;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let v=s[g.id],M=g.uniforms,T=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,C=M.length;A<C;A++){let P=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,S=P.length;E<S;E++){let R=P[E];if(p(R,A,E,T)===!0){let W=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],X=0;for(let Z=0;Z<z.length;Z++){let j=z[Z],oe=_(j);typeof j=="number"||typeof j=="boolean"?(R.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,W+X,R.__data)):j.isMatrix3?(R.__data[0]=j.elements[0],R.__data[1]=j.elements[1],R.__data[2]=j.elements[2],R.__data[3]=0,R.__data[4]=j.elements[3],R.__data[5]=j.elements[4],R.__data[6]=j.elements[5],R.__data[7]=0,R.__data[8]=j.elements[6],R.__data[9]=j.elements[7],R.__data[10]=j.elements[8],R.__data[11]=0):(j.toArray(R.__data,X),X+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(g,v,M,T){let A=g.value,C=v+"_"+M;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let P=T[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function x(g){let v=g.uniforms,M=0,T=16;for(let C=0,P=v.length;C<P;C++){let E=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,R=E.length;S<R;S++){let W=E[S],z=Array.isArray(W.value)?W.value:[W.value];for(let X=0,Z=z.length;X<Z;X++){let j=z[X],oe=_(j),U=M%T,V=U%oe.boundary,se=U+V;M+=V,se!==0&&T-se<oe.storage&&(M+=T-se),W.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=oe.storage}}}let A=M%T;return A>0&&(M+=T-A),g.__size=M,g.__cache={},this}function _(g){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){let v=g.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let g in s)i.deleteBuffer(s[g]);o=[],s={},r={}}return{bind:c,update:a,dispose:f}}var Ma=class{constructor(e={}){let{canvas:t=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,g=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=ci,this.toneMappingExposure=1;let M=this,T=!1,A=0,C=0,P=null,E=-1,S=null,R=new xt,W=new xt,z=null,X=new Ge(0),Z=0,j=t.width,oe=t.height,U=1,V=null,se=null,he=new xt(0,0,j,oe),Ee=new xt(0,0,j,oe),Fe=!1,G=new _a,K=!1,ge=!1,ue=new yt,Te=new yt,ze=new O,He=new xt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ne(){return P===null?U:1}let L=n;function de(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let N="webgl2";if(L=de(N,b),L===null)throw de(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ke,Be,Re,le,Pe,w,y,k,J,ee,Y,Ce,fe,ve,Xe,ie,we,ae,Ve,Ae,et,Ze,ft,D;function _e(){ke=new eg(L),ke.init(),Ze=new Lv(L,ke),Be=new Y0(L,ke,e,Ze),Re=new Rv(L,ke),Be.reverseDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),le=new ig(L),Pe=new gv,w=new Iv(L,ke,Re,Pe,Be,Ze,le),y=new Z0(M),k=new Q0(M),J=new hp(L),ft=new X0(L,J),ee=new tg(L,J,le,ft),Y=new rg(L,ee,J,le),Ve=new sg(L,Be,w),ie=new $0(Pe),Ce=new mv(M,y,k,ke,Be,ft,ie),fe=new kv(M,Pe),ve=new _v,Xe=new wv(ke),ae=new j0(M,y,k,Re,Y,p,c),we=new Av(M,Y,Be),D=new Ov(L,le,Be,Re),Ae=new q0(L,ke,le),et=new ng(L,ke,le),le.programs=Ce.programs,M.capabilities=Be,M.extensions=ke,M.properties=Pe,M.renderLists=ve,M.shadowMap=we,M.state=Re,M.info=le}_e();let q=new Bl(M,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(b){b!==void 0&&(U=b,this.setSize(j,oe,!1))},this.getSize=function(b){return b.set(j,oe)},this.setSize=function(b,N,B=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,oe=N,t.width=Math.floor(b*U),t.height=Math.floor(N*U),B===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(j*U,oe*U).floor()},this.setDrawingBufferSize=function(b,N,B){j=b,oe=N,U=B,t.width=Math.floor(b*B),t.height=Math.floor(N*B),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(he)},this.setViewport=function(b,N,B,H){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,N,B,H),Re.viewport(R.copy(he).multiplyScalar(U).round())},this.getScissor=function(b){return b.copy(Ee)},this.setScissor=function(b,N,B,H){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,N,B,H),Re.scissor(W.copy(Ee).multiplyScalar(U).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(b){Re.setScissorTest(Fe=b)},this.setOpaqueSort=function(b){V=b},this.setTransparentSort=function(b){se=b},this.getClearColor=function(b){return b.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(b=!0,N=!0,B=!0){let H=0;if(b){let F=!1;if(P!==null){let ce=P.texture.format;F=ce===ac||ce===rc||ce===sc}if(F){let ce=P.texture.type,be=ce===qn||ce===Li||ce===rr||ce===ys||ce===nc||ce===ic,Ie=ae.getClearColor(),Le=ae.getClearAlpha(),We=Ie.r,Ye=Ie.g,De=Ie.b;be?(x[0]=We,x[1]=Ye,x[2]=De,x[3]=Le,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=We,_[1]=Ye,_[2]=De,_[3]=Le,L.clearBufferiv(L.COLOR,0,_))}else H|=L.COLOR_BUFFER_BIT}N&&(H|=L.DEPTH_BUFFER_BIT),B&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ve.dispose(),Xe.dispose(),Pe.dispose(),y.dispose(),k.dispose(),Y.dispose(),ft.dispose(),D.dispose(),Ce.dispose(),q.dispose(),q.removeEventListener("sessionstart",jc),q.removeEventListener("sessionend",Xc),xi.stop()};function te(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=le.autoReset,N=we.enabled,B=we.autoUpdate,H=we.needsUpdate,F=we.type;_e(),le.autoReset=b,we.enabled=N,we.autoUpdate=B,we.needsUpdate=H,we.type=F}function Me(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qe(b){let N=b.target;N.removeEventListener("dispose",qe),Mt(N)}function Mt(b){kt(b),Pe.remove(b)}function kt(b){let N=Pe.get(b).programs;N!==void 0&&(N.forEach(function(B){Ce.releaseProgram(B)}),b.isShaderMaterial&&Ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,B,H,F,ce){N===null&&(N=it);let be=F.isMesh&&F.matrixWorld.determinant()<0,Ie=Ld(b,N,B,H,F);Re.setMaterial(H,be);let Le=B.index,We=1;if(H.wireframe===!0){if(Le=ee.getWireframeAttribute(B),Le===void 0)return;We=2}let Ye=B.drawRange,De=B.attributes.position,nt=Ye.start*We,pt=(Ye.start+Ye.count)*We;ce!==null&&(nt=Math.max(nt,ce.start*We),pt=Math.min(pt,(ce.start+ce.count)*We)),Le!==null?(nt=Math.max(nt,0),pt=Math.min(pt,Le.count)):De!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,De.count));let mt=pt-nt;if(mt<0||mt===1/0)return;ft.setup(F,H,Ie,B,Le);let Xt,st=Ae;if(Le!==null&&(Xt=J.get(Le),st=et,st.setIndex(Xt)),F.isMesh)H.wireframe===!0?(Re.setLineWidth(H.wireframeLinewidth*Ne()),st.setMode(L.LINES)):st.setMode(L.TRIANGLES);else if(F.isLine){let Ue=H.linewidth;Ue===void 0&&(Ue=1),Re.setLineWidth(Ue*Ne()),F.isLineSegments?st.setMode(L.LINES):F.isLineLoop?st.setMode(L.LINE_LOOP):st.setMode(L.LINE_STRIP)}else F.isPoints?st.setMode(L.POINTS):F.isSprite&&st.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)st.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))st.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,Fn=F._multiDrawCounts,rt=F._multiDrawCount,mn=Le?J.get(Le).bytesPerElement:1,$i=Pe.get(H).currentProgram.getUniforms();for(let Kt=0;Kt<rt;Kt++)$i.setValue(L,"_gl_DrawID",Kt),st.render(Ue[Kt]/mn,Fn[Kt])}else if(F.isInstancedMesh)st.renderInstances(nt,mt,F.count);else if(B.isInstancedBufferGeometry){let Ue=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Fn=Math.min(B.instanceCount,Ue);st.renderInstances(nt,mt,Fn)}else st.render(nt,mt)};function lt(b,N,B){b.transparent===!0&&b.side===yn&&b.forceSinglePass===!1?(b.side=Yt,b.needsUpdate=!0,Pr(b,N,B),b.side=hi,b.needsUpdate=!0,Pr(b,N,B),b.side=yn):Pr(b,N,B)}this.compile=function(b,N,B=null){B===null&&(B=b),f=Xe.get(B),f.init(N),v.push(f),B.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),b!==B&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let H=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ce=F.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let Ie=ce[be];lt(Ie,B,F),H.add(Ie)}else lt(ce,B,F),H.add(ce)}),v.pop(),f=null,H},this.compileAsync=function(b,N,B=null){let H=this.compile(b,N,B);return new Promise(F=>{function ce(){if(H.forEach(function(be){Pe.get(be).currentProgram.isReady()&&H.delete(be)}),H.size===0){F(b);return}setTimeout(ce,10)}ke.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let pn=null;function Un(b){pn&&pn(b)}function jc(){xi.stop()}function Xc(){xi.start()}let xi=new Mu;xi.setAnimationLoop(Un),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(b){pn=b,q.setAnimationLoop(b),b===null?xi.stop():xi.start()},q.addEventListener("sessionstart",jc),q.addEventListener("sessionend",Xc),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,N,P),f=Xe.get(b,v.length),f.init(N),v.push(f),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(Te),ge=this.localClippingEnabled,K=ie.init(this.clippingPlanes,ge),m=ve.get(b,g.length),m.init(),g.push(m),q.enabled===!0&&q.isPresenting===!0){let ce=M.xr.getDepthSensingMesh();ce!==null&&lo(ce,N,-1/0,M.sortObjects)}lo(b,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(V,se),ye=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ye&&ae.addToRenderList(m,b),this.info.render.frame++,K===!0&&ie.beginShadows();let B=f.state.shadowsArray;we.render(B,b,N),K===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let ce=N.cameras;if(F.length>0)for(let be=0,Ie=ce.length;be<Ie;be++){let Le=ce[be];Yc(H,F,b,Le)}ye&&ae.render(b);for(let be=0,Ie=ce.length;be<Ie;be++){let Le=ce[be];qc(m,b,Le,Le.viewport)}}else F.length>0&&Yc(H,F,b,N),ye&&ae.render(b),qc(m,b,N);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(M,b,N),ft.resetDefaultState(),E=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],K===!0&&ie.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function lo(b,N,B,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){H&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Te);let be=Y.update(b),Ie=b.material;Ie.visible&&m.push(b,be,Ie,B,He.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){let be=Y.update(b),Ie=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),He.copy(be.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(Te)),Array.isArray(Ie)){let Le=be.groups;for(let We=0,Ye=Le.length;We<Ye;We++){let De=Le[We],nt=Ie[De.materialIndex];nt&&nt.visible&&m.push(b,be,nt,B,He.z,De)}}else Ie.visible&&m.push(b,be,Ie,B,He.z,null)}}let ce=b.children;for(let be=0,Ie=ce.length;be<Ie;be++)lo(ce[be],N,B,H)}function qc(b,N,B,H){let F=b.opaque,ce=b.transmissive,be=b.transparent;f.setupLightsView(B),K===!0&&ie.setGlobalState(M.clippingPlanes,B),H&&Re.viewport(R.copy(H)),F.length>0&&Rr(F,N,B),ce.length>0&&Rr(ce,N,B),be.length>0&&Rr(be,N,B),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Yc(b,N,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Ft(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Wt:qn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ce=f.state.transmissionRenderTarget[H.id],be=H.viewport||R;ce.setSize(be.z,be.w);let Ie=M.getRenderTarget();M.setRenderTarget(ce),M.getClearColor(X),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),ye&&ae.render(B);let Le=M.toneMapping;M.toneMapping=ci;let We=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),K===!0&&ie.setGlobalState(M.clippingPlanes,H),Rr(b,B,H),w.updateMultisampleRenderTarget(ce),w.updateRenderTargetMipmap(ce),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let De=0,nt=N.length;De<nt;De++){let pt=N[De],mt=pt.object,Xt=pt.geometry,st=pt.material,Ue=pt.group;if(st.side===yn&&mt.layers.test(H.layers)){let Fn=st.side;st.side=Yt,st.needsUpdate=!0,$c(mt,B,H,Xt,st,Ue),st.side=Fn,st.needsUpdate=!0,Ye=!0}}Ye===!0&&(w.updateMultisampleRenderTarget(ce),w.updateRenderTargetMipmap(ce))}M.setRenderTarget(Ie),M.setClearColor(X,Z),We!==void 0&&(H.viewport=We),M.toneMapping=Le}function Rr(b,N,B){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ce=b.length;F<ce;F++){let be=b[F],Ie=be.object,Le=be.geometry,We=H===null?be.material:H,Ye=be.group;Ie.layers.test(B.layers)&&$c(Ie,N,B,Le,We,Ye)}}function $c(b,N,B,H,F,ce){b.onBeforeRender(M,N,B,H,F,ce),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(M,N,B,H,b,ce),F.transparent===!0&&F.side===yn&&F.forceSinglePass===!1?(F.side=Yt,F.needsUpdate=!0,M.renderBufferDirect(B,N,H,F,b,ce),F.side=hi,F.needsUpdate=!0,M.renderBufferDirect(B,N,H,F,b,ce),F.side=yn):M.renderBufferDirect(B,N,H,F,b,ce),b.onAfterRender(M,N,B,H,F,ce)}function Pr(b,N,B){N.isScene!==!0&&(N=it);let H=Pe.get(b),F=f.state.lights,ce=f.state.shadowsArray,be=F.state.version,Ie=Ce.getParameters(b,F.state,ce,N,B),Le=Ce.getProgramCacheKey(Ie),We=H.programs;H.environment=b.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(b.isMeshStandardMaterial?k:y).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",qe),We=new Map,H.programs=We);let Ye=We.get(Le);if(Ye!==void 0){if(H.currentProgram===Ye&&H.lightsStateVersion===be)return Kc(b,Ie),Ye}else Ie.uniforms=Ce.getUniforms(b),b.onBeforeCompile(Ie,M),Ye=Ce.acquireProgram(Ie,Le),We.set(Le,Ye),H.uniforms=Ie.uniforms;let De=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=ie.uniform),Kc(b,Ie),H.needsLights=Nd(b),H.lightsStateVersion=be,H.needsLights&&(De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ye,H.uniformsList=null,Ye}function Zc(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=gs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Kc(b,N){let B=Pe.get(b);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function Ld(b,N,B,H,F){N.isScene!==!0&&(N=it),w.resetTextureUnits();let ce=N.fog,be=H.isMeshStandardMaterial?N.environment:null,Ie=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:di,Le=(H.isMeshStandardMaterial?k:y).get(H.envMap||be),We=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ye=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!B.morphAttributes.position,nt=!!B.morphAttributes.normal,pt=!!B.morphAttributes.color,mt=ci;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=M.toneMapping);let Xt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=Xt!==void 0?Xt.length:0,Ue=Pe.get(H),Fn=f.state.lights;if(K===!0&&(ge===!0||b!==S)){let ln=b===S&&H.id===E;ie.setState(H,b,ln)}let rt=!1;H.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Fn.state.version||Ue.outputColorSpace!==Ie||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==Le||H.fog===!0&&Ue.fog!==ce||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==Ye||Ue.morphTargets!==De||Ue.morphNormals!==nt||Ue.morphColors!==pt||Ue.toneMapping!==mt||Ue.morphTargetsCount!==st)&&(rt=!0):(rt=!0,Ue.__version=H.version);let mn=Ue.currentProgram;rt===!0&&(mn=Pr(H,N,F));let $i=!1,Kt=!1,qs=!1,gt=mn.getUniforms(),Rn=Ue.uniforms;if(Re.useProgram(mn.program)&&($i=!0,Kt=!0,qs=!0),H.id!==E&&(E=H.id,Kt=!0),$i||S!==b){Re.buffers.depth.getReversed()?(ue.copy(b.projectionMatrix),Vf(ue),Gf(ue),gt.setValue(L,"projectionMatrix",ue)):gt.setValue(L,"projectionMatrix",b.projectionMatrix),gt.setValue(L,"viewMatrix",b.matrixWorldInverse);let ei=gt.map.cameraPosition;ei!==void 0&&ei.setValue(L,ze.setFromMatrixPosition(b.matrixWorld)),Be.logarithmicDepthBuffer&&gt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Kt=!0,qs=!0)}if(F.isSkinnedMesh){gt.setOptional(L,F,"bindMatrix"),gt.setOptional(L,F,"bindMatrixInverse");let ln=F.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),gt.setValue(L,"boneTexture",ln.boneTexture,w))}F.isBatchedMesh&&(gt.setOptional(L,F,"batchingTexture"),gt.setValue(L,"batchingTexture",F._matricesTexture,w),gt.setOptional(L,F,"batchingIdTexture"),gt.setValue(L,"batchingIdTexture",F._indirectTexture,w),gt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(L,"batchingColorTexture",F._colorsTexture,w));let Ys=B.morphAttributes;if((Ys.position!==void 0||Ys.normal!==void 0||Ys.color!==void 0)&&Ve.update(F,B,mn),(Kt||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,gt.setValue(L,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Rn.envMap.value=Le,Rn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Rn.envMapIntensity.value=N.environmentIntensity),Kt&&(gt.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&Dd(Rn,qs),ce&&H.fog===!0&&fe.refreshFogUniforms(Rn,ce),fe.refreshMaterialUniforms(Rn,H,U,oe,f.state.transmissionRenderTarget[b.id]),gs.upload(L,Zc(Ue),Rn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(gs.upload(L,Zc(Ue),Rn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(L,"center",F.center),gt.setValue(L,"modelViewMatrix",F.modelViewMatrix),gt.setValue(L,"normalMatrix",F.normalMatrix),gt.setValue(L,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let ln=H.uniformsGroups;for(let ei=0,ti=ln.length;ei<ti;ei++){let Jc=ln[ei];D.update(Jc,mn),D.bind(Jc,mn)}}return mn}function Dd(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Nd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,N,B){Pe.get(b.texture).__webglTexture=N,Pe.get(b.depthTexture).__webglTexture=B;let H=Pe.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let B=Pe.get(b);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,B=0){P=b,A=N,C=B;let H=!0,F=null,ce=!1,be=!1;if(b){let Le=Pe.get(b);if(Le.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(Le.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Le.__hasExternalTextures)w.rebindTextures(b,Pe.get(b.texture).__webglTexture,Pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let De=b.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&Pe.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}let We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(be=!0);let Ye=Pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ye[N])?F=Ye[N][B]:F=Ye[N],ce=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?F=Pe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ye)?F=Ye[B]:F=Ye,R.copy(b.viewport),W.copy(b.scissor),z=b.scissorTest}else R.copy(he).multiplyScalar(U).floor(),W.copy(Ee).multiplyScalar(U).floor(),z=Fe;if(Re.bindFramebuffer(L.FRAMEBUFFER,F)&&H&&Re.drawBuffers(b,F),Re.viewport(R),Re.scissor(W),Re.setScissorTest(z),ce){let Le=Pe.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,B)}else if(be){let Le=Pe.get(b.texture),We=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.__webglTexture,B||0,We)}E=-1},this.readRenderTargetPixels=function(b,N,B,H,F,ce,be){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ie=Ie[be]),Ie){Re.bindFramebuffer(L.FRAMEBUFFER,Ie);try{let Le=b.texture,We=Le.format,Ye=Le.type;if(!Be.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&B>=0&&B<=b.height-F&&L.readPixels(N,B,H,F,Ze.convert(We),Ze.convert(Ye),ce)}finally{let Le=P!==null?Pe.get(P).__webglFramebuffer:null;Re.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,N,B,H,F,ce,be){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ie=Ie[be]),Ie){let Le=b.texture,We=Le.format,Ye=Le.type;if(!Be.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-H&&B>=0&&B<=b.height-F){Re.bindFramebuffer(L.FRAMEBUFFER,Ie);let De=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,De),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(N,B,H,F,Ze.convert(We),Ze.convert(Ye),0);let nt=P!==null?Pe.get(P).__webglFramebuffer:null;Re.bindFramebuffer(L.FRAMEBUFFER,nt);let pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Hf(L,pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,De),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(De),L.deleteSync(pt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,B=0){b.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let H=Math.pow(2,-B),F=Math.floor(b.image.width*H),ce=Math.floor(b.image.height*H),be=N!==null?N.x:0,Ie=N!==null?N.y:0;w.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,be,Ie,F,ce),Re.unbindTexture()},this.copyTextureToTexture=function(b,N,B=null,H=null,F=0){b.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],N=arguments[2],F=arguments[3]||0,B=null);let ce,be,Ie,Le,We,Ye,De,nt,pt,mt=b.isCompressedTexture?b.mipmaps[F]:b.image;B!==null?(ce=B.max.x-B.min.x,be=B.max.y-B.min.y,Ie=B.isBox3?B.max.z-B.min.z:1,Le=B.min.x,We=B.min.y,Ye=B.isBox3?B.min.z:0):(ce=mt.width,be=mt.height,Ie=mt.depth||1,Le=0,We=0,Ye=0),H!==null?(De=H.x,nt=H.y,pt=H.z):(De=0,nt=0,pt=0);let Xt=Ze.convert(N.format),st=Ze.convert(N.type),Ue;N.isData3DTexture?(w.setTexture3D(N,0),Ue=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Ue=L.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Ue=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Fn=L.getParameter(L.UNPACK_ROW_LENGTH),rt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),mn=L.getParameter(L.UNPACK_SKIP_PIXELS),$i=L.getParameter(L.UNPACK_SKIP_ROWS),Kt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ye);let qs=b.isDataArrayTexture||b.isData3DTexture,gt=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Rn=Pe.get(b),Ys=Pe.get(N),ln=Pe.get(Rn.__renderTarget),ei=Pe.get(Ys.__renderTarget);Re.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ti=0;ti<Ie;ti++)qs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(b).__webglTexture,F,Ye+ti),b.isDepthTexture?(gt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(N).__webglTexture,F,pt+ti),L.blitFramebuffer(Le,We,ce,be,De,nt,ce,be,L.DEPTH_BUFFER_BIT,L.NEAREST)):gt?L.copyTexSubImage3D(Ue,F,De,nt,pt+ti,Le,We,ce,be):L.copyTexSubImage2D(Ue,F,De,nt,pt+ti,Le,We,ce,be);Re.bindFramebuffer(L.READ_FRAMEBUFFER,null),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gt?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ue,F,De,nt,pt,ce,be,Ie,Xt,st,mt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ue,F,De,nt,pt,ce,be,Ie,Xt,mt.data):L.texSubImage3D(Ue,F,De,nt,pt,ce,be,Ie,Xt,st,mt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,De,nt,ce,be,Xt,st,mt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,De,nt,mt.width,mt.height,Xt,mt.data):L.texSubImage2D(L.TEXTURE_2D,F,De,nt,ce,be,Xt,st,mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Fn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,mn),L.pixelStorei(L.UNPACK_SKIP_ROWS,$i),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt),F===0&&N.generateMipmaps&&L.generateMipmap(Ue),Re.unbindTexture()},this.copyTextureToTexture3D=function(b,N,B=null,H=null,F=0){return b.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,b=arguments[2],N=arguments[3],F=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,B,H,F)},this.initRenderTarget=function(b){Pe.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,Re.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var cr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hr=class extends nn{constructor(e=null,t=1,n=1,s,r,o,l,c,a=tn,h=tn,u,d){super(null,o,l,c,a,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends ui{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ba=new O,Sa=new O,Qh=new yt,Qs=new Ui,Jr=new Ni,Oo=new O,eu=new O,Hl=class extends rn{constructor(e=new Dt,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ba.fromBufferAttribute(t,s-1),Sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Sa);e.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Qh.copy(s).invert(),Qs.copy(e.ray).applyMatrix4(Qh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,a=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let _=p,m=x-1;_<m;_+=a){let f=h.getX(_),g=h.getX(_+1),v=Qr(this,e,Qs,c,f,g);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(x-1),m=h.getX(p),f=Qr(this,e,Qs,c,_,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=p,m=x-1;_<m;_+=a){let f=Qr(this,e,Qs,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=Qr(this,e,Qs,c,x-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Qr(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),t.distanceSqToSegment(ba,Sa,Oo,eu)>n)return;Oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oo);if(!(c<e.near||c>e.far))return{distance:c,point:eu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var wa=class extends Hl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vl=class extends ui{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tu=new yt,Gl=new Ui,ea=new Ni,ta=new O,ws=class extends rn{constructor(e=new Dt,t=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;tu.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(tu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,a=n.index,u=n.attributes.position;if(a!==null){let d=Math.max(0,o.start),p=Math.min(a.count,o.start+o.count);for(let x=d,_=p;x<_;x++){let m=a.getX(x);ta.fromBufferAttribute(u,m),nu(ta,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,_=p;x<_;x++)ta.fromBufferAttribute(u,x),nu(ta,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function nu(i,e,t,n,s,r,o){let l=Gl.distanceSqToPoint(i);if(l<t){let c=new O;Gl.closestPointToPoint(i,c),c.applyMatrix4(n);let a=s.ray.origin.distanceTo(c);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Es=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+l,Math.PI),a=0,h=[],u=new O,d=new O,p=[],x=[],_=[],m=[];for(let f=0;f<=n;f++){let g=[],v=f/n,M=0;f===0&&o===0?M=.5/t:f===n&&c===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let A=T/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+v*l),u.y=e*Math.cos(o+v*l),u.z=e*Math.sin(s+A*r)*Math.sin(o+v*l),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+M,1-v),g.push(a++)}h.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let v=h[f][g+1],M=h[f][g],T=h[f+1][g],A=h[f+1][g+1];(f!==0||o>0)&&p.push(v,M,A),(f!==n-1||c<Math.PI)&&p.push(M,T,A)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ea=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],a=[],h=new O,u=new O,d=new O;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let _=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),a.push(x/s),a.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let _=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,g=(s+1)*p+x;o.push(_,m,g),o.push(m,f,g)}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function na(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case ih:r=e,l=2*t-n;break;case sh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,c=2*n-t;break;case sh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let a=(n-t)*.5,h=this.valueSize;this._weightPrev=a/(t-l),this._weightNext=a/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,a=c-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,f=-d*m+2*d*_-d*x,g=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*_+.5*x,M=p*m-p*_;for(let T=0;T!==l;++T)r[T]=f*o[h+T]+g*o[a+T]+v*o[c+T]+M*o[u+T];return r}},jl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,a=c-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=o[a+d]*u+o[c+d]*h;return r}},Xl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(s!==void 0&&zv(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=e[l],h=e[l+1];if(a!==h&&(l!==1||a!==e[0]))if(s)c=!0;else{let u=l*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let _=t[u+x];if(_!==t[d+x]||_!==t[p+x]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];let u=l*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,c=o*n,a=0;a!==n;++a)t[c+a]=t[l+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=wl;var Fi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=la;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Sn{};ql.prototype.ValueTypeName="color";var Yl=class extends Sn{};Yl.prototype.ValueTypeName="number";var $l=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),a=e*l;for(let h=a+l;a!==h;a+=4)sn.slerpFlat(r,0,o,a-l,o,a,c);return r}},Ta=class extends Sn{InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Sn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=la;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Sn{};Zl.prototype.ValueTypeName="vector";var Kl=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=a.length;u<d;u+=2){let p=a[u],x=a[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},Bv=new Kl,Jl=class{constructor(e){this.manager=e!==void 0?e:Bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=iu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function iu(){return performance.now()}var cc="\\[\\]\\.:\\/",Hv=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Vv="[^"+cc.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",hc),Wv=/(WCOD+)?/.source.replace("WCOD",Vv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),qv=new RegExp("^"+Gv+Wv+jv+Xv+"$"),Yv=["material","materials","bones","map"],Ql=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hv,"")}static parseTrackName(e){let t=qv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===a){a=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let o=e[s];if(o===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Ql;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var dr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ca=class extends Yn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);var Tu={type:"change"},dc={type:"start"},Cu={type:"end"},Da=new Ui,Au=new xn,Zv=Math.cos(70*Ln.DEG2RAD),Rt=new O,$t=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uc=1e-6,Na=class extends Ca{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new sn,this._lastTargetPosition=new O,this._quat=new sn().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dr,this._sphericalDelta=new dr,this._scale=1,this._panOffset=new O,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new O,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jv.bind(this),this._onPointerDown=Kv.bind(this),this._onPointerUp=Qv.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=n_.bind(this),this._onKeyDown=i_.bind(this),this._onTouchStart=s_.bind(this),this._onTouchMove=r_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=t_.bind(this),this._interceptControlDown=o_.bind(this),this._interceptControlUp=l_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tu),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$t:n>Math.PI&&(n-=$t),s<-Math.PI?s+=$t:s>Math.PI&&(s-=$t),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Rt.length();o=this._clampDistance(l*this._scale);let c=l-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object),this.object.position.sub(a).add(l),this.object.updateMatrixWorld(),o=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Da.origin.copy(this.object.position),Da.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Da.direction))<Zv?this.object.lookAt(this.target):(Au.setFromNormalAndCoplanarPoint(this.object.up,this.target),Da.intersectPlane(Au,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uc||this._lastTargetPosition.distanceToSquared(this.target)>uc?(this.dispatchEvent(Tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp($t*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-$t*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft($t*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-$t*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Kv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Jv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cu),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ht.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(dc)}function t_(i){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function n_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(i.preventDefault(),this.dispatchEvent(dc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Cu))}function i_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function s_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ht.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ht.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(dc)}function r_(i){switch(this._trackPointer(i),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ht.NONE}}function a_(i){this.enabled!==!1&&i.preventDefault()}function o_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},c_=new lr(-1,1,1,-1,0,1),fc=class extends Dt{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}},h_=new fc,Ps=class{constructor(e){this._mesh=new Et(h_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,c_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Is=class extends wn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cs.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ps(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fr=class extends wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Fa=class extends wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ka=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Oe);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Is(Ua),this.copyPass.material.blending=In,this.clock=new Aa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}fr!==void 0&&(o instanceof fr?n=!0:o instanceof Fa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pr=class extends wn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ru={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ls=class i extends wn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new Ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,o,{type:Wt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ft(r,o,{type:Wt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ft(r,o,{type:Wt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let l=Ru;this.highPassUniforms=Cs.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let a=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=a,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ua;this.copyUniforms=Cs.clone(h.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ge,this.oldClearAlpha=1,this.basic=new $n,this.fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ls.BlurDirectionX=new Oe(1,0);Ls.BlurDirectionY=new Oe(0,1);var Ds={assignRemnant:null,hrdiagRemnant:null},Bi={wdflag:1},u_=.02,d_=0,mr=1;function Du(i){Object.assign(Bi,i),mr=Bi.wdflag}var jt=new Float64Array(201),Zt=new Float64Array(201),Ht=[0,0,0],Pt=[0,0,0];function f_(i,e){if(i<=100)return pc(i);let t=pc(100),n=Math.log(t/pc(90))/Math.log(100/90);return t*(i/100)**n}var pe=[0,.3970417,-.32913574,.34776688,.37470851,.09011915,8.527626,-24.41225973,56.43597107,37.06152575,5.4562406,25546e-8,-.00123461,-23246e-8,45519e-8,16176e-8,5.432889,-8.62157806,13.44202049,14.51584135,3.39793084,5.563579,-10.32345224,19.4432298,18.97361347,4.16903097,.7886606,-2.90870942,6.54713531,4.05606657,.53287322,.00586685,-.01704237,.03872348,.02570041,.00383376,1.715359,.62246212,-.92557761,-1.16996966,-.30631491,6.597788,-.42450044,-12.13339427,-10.73509484,-2.51487077,10.08855,-7.11727086,-31.67119479,-24.24848322,-5.33608972,1.012495,.3269969,-.00923418,-.03876858,-.0041275,.07490166,.02410413,.07233664,.03040467,.00197741,.01077422,3.082234,.9447205,-2.15200882,-2.49219496,-.63848738,17.84778,-7.4534569,-48.96066856,-40.05386135,-9.09331816,22582e-8,-.00186899,.00388783,.00142402,-7671e-8];var je=[0,1593.89,2053.038,1231.226,232.7785,2706.708,1483.131,577.2723,74.1123,146.6143,-104.8442,-67.95374,-13.91127,.0414196,.04564888,.02958542,.005571483,.3426349,19.49814,1.758178,-6.008212,-4.470533,4.90383,.05212154,.03166411,-.002750074,-.002271549,1.312179,-.3294936,.0923186,.02610989,.8073972];var xe=[0,1.031538,-.243448,7.732821,6.460705,1.374484,1.043715,-1.577474,-5.168234,-5.596506,-1.299394,785.9573,-8.542048,-26.42511,-9.585707,3858.911,2459.681,-76.30093,-348.6057,-48.61703,288.872,295.2979,185.0341,37.97254,7.19658,.5613746,.3805871,.08398728,.23214,.001828075,-.02232007,-.003378734,.01163659,.003427682,.001421393,-.003710666,.0104802,-.01231921,-.0168686,-.004234354,1.55559,-.3223927,-.5197429,-.1066441,.3855707,-.6104166,5.676742,10.60894,5.284014,.3579064,-.6442936,5.494644,10.54952,5.280991,.9587587,.8777464,.2017321,.1910302,.1158624,.0334899,.002599706,.3931056,.07277637,-.1366593,-.04508946,.3267776,.1204424,.09988332,.02455361,.5990212,.05570264,.06207626,.01777283];var $=[0,.2187715,-2.154437,-3.768678,-1.975518,-.3021475,1.46644,1.839725,6.442199,4.023635,.6957529,26.52091,81.78458,115.6058,76.33811,19.50698,1.472103,-2.947609,-3.312828,-.9945065,3.071048,-5.679941,-9.745523,-3.594543,-.08672073,2.61789,1.019135,-.03292551,-.07445123,.01075567,.01773287,.009610479,.001732469,1.476246,1.899331,1.19501,.3035051,5.502535,-.06601663,.09968707,.03599801,.4907546,-.1683928,-.3108742,-.07202918,4.53707,-4.465455,-1.61269,-1.623246,1.79622,.281402,1.423325,.3421036,2.256216,.37734,1.537867,.4396373,.001564231,.001653042,-.004439786,-.004951011,-.00121653,5.210157,-4.143695,-2.12087,1.071489,-.1164852,-.08623831,-.01582349,.7108492,.7935927,.3926983,.03622146,3.478514,-.02585474,-.01512955,-.002833691,.003969331,.004539076,.001720906,.0001897857,.9132108,-.1653695,.03636784,.01192334,.01083057,1.230969,1.551656,-.1668868,.5818123,-11.05027,-16.6807,.7615495,.1068243,-.2011333,-.09371415,-.1015564,-.2161264,-.05182516,-.3868776,-.5457078,-.1463472,9.409838,1.522928,.7330122,.5192827,.2316416,.008346941,1.172768,-.1209262,-.1193023,-.02859837,.3982622,-.2296279,-.2262539,-.05219837,3.571038,-.02223625,-.02611794,-.006359648];var Q=[0,95.11033,68.19618,-10.45625,-14.74939,31.13458,10.12033,-4.650511,-2.463185,1.413057,.4578814,-.06850581,-.05588658,39.10862,51.96646,22.6497,2.87368,4.597479,-.2855179,.2709724,6.682518,.2827718,-.07294429,4.637345,9.301992,162.6062,-11.68838,-5.498343,.3336833,-.1458043,-.02011751,74.25137,17.90236,30.3391,10.18259,926.8325,-97.39859,-77.02152,-31.58268,11.27018,1.622158,-1.443664,-.9474699,2.474401,.3892972,.9960283,.8164393,2.38383,2.223436,.8638115,.1231572,.2561062,.07072646,-.05444596,-.05798167,-.01349129,1.157338,1.467883,4.299661,3.1305,.699208,.01640687,.4022765,.305001,.9962137,.7914079,.1728098,1.125124,1.306486,3.622359,2.601976,.303127,-.1343798,.3349489,.004531269,.1131793,.2300156,.07632745,1.467794,2.798142,9.45558,8.963904,3.339719,.4426929,.4658512,.2597451,.9048179,.7394505,.1607092,1.110866,.9623856,2.735487,2.445602,.8826352,.1140142,-.1584333,-.1728865,-.4461431,-.3925259,-.1276203,-.01308728,.09796164,1.350554,.1445216,-.06180219,.03093878,.0156709,1.304129,.1395919,.004142455,-.009732503,.5114149,-.0116085];var re=[0,2751.631,355.7098,-.03820831,.05872664,15,107.1738,-89.70339,-39.49739,734.8793,-153.102,-37.937,9.219293,-2.005865,-.5561309,2.917412,1.57529,.5751814,.637176,.3880523,4.916389,2.862149,.784485,3.629118,-.9112722,1.042291,16.09901,7.391573,22.7701,8.334227,.17475,.06271202,-.02324229,-.01844559,2.752869,.02729201,.4996927,.2496551,-.09138012,-.3671407,3.518506,1.11244,-.4556216,-.2179426,131.4955,20.09258,-.5143082,-1.37914,18.23973,-3.074559,-4.307878,15,2.327037,2.403445,1.208407,.2087263,.1079113,.01762409,.01096601,.003058818,2.327409,.6901582,-.2158431,-.1084117,1.997378,-.8126205,2.214315,-1.975747,.4805428,2.47162,-5.401682,3.247361,5.072525,11.46189,6.961724,1.316965,5.13974,1.127733,.2344416,-.3793726,54.96045,-12.89968,6.385758,1.832694,-.05766608,.05696128,121.1104,1.647903,2.063983,.7363827,.2654323,-.06140719,221.4088,218.7113,11.70177,-26.3534,2.00316,.9388871,.965645,.2362266];function p_(i){let e,t,n=jt;e:{t=Math.sqrt(i),e=(n[1]*i**5*t+n[2]*i**11)/(n[3]+i**3+n[4]*i**5+n[5]*i**7+n[6]*i**8+n[7]*i**9*t);break e}return e}function Nu(i){let e,t,n=jt;e:{e=Math.sqrt(i),t=((n[8]*i**2+n[9]*i**6)*e+n[10]*i**11+(n[11]+n[12]*e)*i**19)/(n[13]+n[14]*i**2+(n[15]*i**8+i**18+n[16]*i**19)*e);break e}return t}function Uu(i){let e,t=jt;e:{e=(t[17]+t[18]*i**4+t[19]*i**(11/2)+i**7)/(t[20]*i**2+t[21]*i**7);break e}return e}function Fu(i){let e,t=jt;e:{e=1-.01*Math.max(t[22]/i**t[23],t[24]+t[25]/i**t[26]),e=Math.max(e,.5);break e}return e}function m_(i){let e,t=jt;e:{e=(t[27]*i**3+t[28]*i**4+t[29]*i**(t[32]+1.8))/(t[30]+t[31]*i**5+i**t[32]);break e}return e}function g_(i){let e,t,n=jt;e:{t=2,i>=t?e=(n[33]+n[34]*i**n[36])/(i**.4+n[35]*i**1.9):i<=.5?e=n[39]:i<=.7?e=n[39]+(.3-n[39])/.2*(i-.5):i<=n[37]?e=.3+(n[40]-.3)/(n[37]-.7)*(i-.7):i<=n[38]?e=n[40]+(n[41]-n[40])/(n[38]-n[37])*(i-n[37]):e=n[41]+(n[42]-n[41])/(t-n[38])*(i-n[38]);break e}return e}function v_(i){let e,t,n=jt;e:{t=n[43]-n[44]*i**n[45],t=Math.max(t,0),i>n[46]&&t>0&&(e=n[43]-n[44]*n[46]**n[45],t=e-10*e*(i-n[46]),t=Math.max(t,0));break e}return t}function __(i){let e,t=jt;e:{i<=1?e=10:i>=1.1?e=20:e=10+100*(i-1),e=Math.min(e,t[97]);break e}return e}function x_(i,e){let t,n,s=jt;e:{i<=e?n=0:i>=s[51]?n=Math.min(s[47]/i**s[48],s[49]/i**s[50]):(t=Math.min(s[47]/s[51]**s[48],s[49]/s[51]**s[50]),n=t*((i-e)/(s[51]-e))**.4);break e}return n}function pc(i){let e,t,n,s=jt;e:{e=s[62]+.1,i<=s[62]?(t=1.5*Nu(i),n=Math.max(t,(s[52]+s[53]*i**s[55])/(s[54]+i**s[56]))):i>=e?n=(s[57]*i**3+s[58]*i**s[61]+s[59]*i**(s[61]+1.5))/(s[60]+i**5):n=s[63]+(s[64]-s[63])/.1*(i-s[62]);break e}return n}function y_(i){let e,t,n=jt;e:{i<=.5?t=n[73]:i<=.65?t=n[73]+(n[74]-n[73])/.15*(i-.5):i<=n[70]?t=n[74]+(n[75]-n[74])/(n[70]-.65)*(i-.65):i<=n[71]?t=n[75]+(n[76]-n[75])/(n[71]-n[70])*(i-n[70]):i<=n[72]?t=n[65]*i**n[67]/(n[66]+i**n[68]):(e=n[65]*n[72]**n[67]/(n[66]+n[72]**n[68]),t=e+n[69]*(i-n[72]));break e}return t}function M_(i){let e,t,n,s,r,o=jt;e:{n=2,s=16,i<=1?r=1.06:i<=o[82]?r=1.06+(o[81]-1.06)/(o[82]-1)*(i-1):i<=n?(e=o[77]*n**(7/2)/(o[78]+n**o[79]),r=o[81]+(e-o[81])/(n-o[82])*(i-o[82])):i<=s?r=o[77]*i**(7/2)/(o[78]+i**o[79]):(t=o[77]*s**(7/2)/(o[78]+s**o[79]),r=t+o[80]*(i-s)),r=r-1;break e}return r}function b_(i){let e,t,n,s=jt;e:{t=1,i>s[88]+.1?n=0:(e=Math.max(0,s[83]+s[84]*(t-s[85])**s[86]),i<=t?n=s[83]+s[84]*Math.abs(i-s[85])**s[86]:i<=s[88]?n=e+(s[89]-e)*((i-t)/(s[88]-t))**s[87]:(s[88]>t&&(e=s[89]),n=e-10*e*(i-s[88])),n=Math.max(n,0));break e}return n}function S_(i,e){let t,n,s,r=jt;e:{i<=e?s=0:i<=r[94]?s=r[95]*Math.sqrt((i-e)/(r[94]-e)):i<=2?(n=2,t=(r[90]+r[91]*n**(7/2))/(r[92]*n**3+n**r[93])-1,s=r[95]+(t-r[95])*((i-r[94])/(n-r[94]))**r[96]):s=(r[90]+r[91]*i**(7/2))/(r[92]*i**3+i**r[93])-1;break e}return s}function Pu(i){let e,t=Zt;e:{e=(t[1]*i**t[5]+t[2]*i**t[8])/(t[3]+t[4]*i**t[7]+i**t[6]);break e}return e}function ku(i,e){let t,n,s=Zt;e:{t=(s[9]*e**s[10]-s[16])/(Math.exp(e*s[11])*s[16]),i<e?n=s[9]*i**s[10]/(1+t*Math.exp(i*s[11])):n=(s[12]+s[13]*i**(s[15]+1.8))/(s[14]+i**s[15]);break e}return n}function fi(i,e){let t,n,s=Zt;e:{t=Math.min(s[20]/i**s[21],s[22]/i**s[23]),n=t*(e**s[18]+s[17]*e**s[19]);break e}return n}function Zn(i,e,t){let n,s,r,o,l,c=Zt;e:{r=t-.2,i>=t?l=c[24]:i>=r?l=1+5*(c[24]-1)*(i-r):l=1,s=l*c[19],i<=r?n=c[29]+c[30]*i:i>=t?n=Math.min(c[25]/i**c[26],c[27]/i**c[28]):n=c[31]+5*(c[32]-c[31])*(i-r),o=n*(e**c[18]+c[17]*e**s);break e}return o}function w_(i){let e,t;e:{e=i**(21/4),t=(1.586+e)/(2.434+1.02*e);break e}return t}function Dn(i,e,t){let n,s,r,o=Zt;e:{s=_r(i),n=t**4-o[33]*e**o[34],r=Math.min(.95*s,(n+o[33]*i**o[34])**(1/4));break e}return r}function _r(i){let e,t=Zt;e:{e=(t[37]+t[35]*i**t[36])**(1/4);break e}return e}function gr(i,e,t,n,s,r){let o;e:{i<=r?o=((t[5]-1)*e*t[4]*(n-i))**(1/(1-t[5])):o=((t[6]-1)*e*t[3]*(s-i))**(1/(1-t[6]));break e}return o}function mc(i,e,t,n,s,r){let o;e:{i<=r?o=t[4]*((t[5]-1)*e*t[4]*(n-i))**(t[5]/(1-t[5])):o=t[3]*((t[6]-1)*e*t[3]*(s-i))**(t[6]/(1-t[6]));break e}return o}function dn(i,e,t){let n;e:{i<=t?n=(i/e[4])**(1/e[5]):n=(i/e[3])**(1/e[6]);break e}return n}function Oa(i,e){let t;e:{i<=e[7]?t=e[4]*i**e[5]:t=e[3]*i**e[6];break e}return t}function Ba(i,e){let t,n=Zt;e:{i<e?t=n[38]*i**n[39]/(1+n[41]*Math.exp(i*n[40])):t=(n[42]+n[43]*i**3.8)/(n[44]+i**2);break e}return t}function Ou(i){let e,t=Zt;e:{e=(t[45]+t[46]*i**(t[48]+.1))/(t[47]+i**t[48]);break e}return e}function Ns(i){let e,t,n=Zt;e:{e=i**n[53],t=(n[49]*i+(n[50]*i)**n[52]*e)/(n[51]+e);break e}return t}function za(i,e,t){let n,s,r=Zt;e:{i<=t?(n=Math.max((t-i)/(t-e),1e-12),s=(r[54]+(zu(e)-r[54])*n**r[55])*(1+r[57]*Math.exp(i*r[56]))):(n=i**5,s=(r[58]*i**r[61]+r[59]*n)/(r[60]+n));break e}return s}function gc(i,e,t){let n,s,r,o,l,c=Zt;e:{r=e/t,i<=t?(n=i/t,s=Math.log10(n)/Math.log10(r),s=Math.max(s,1e-12),l=c[64]*n**c[63]+c[65]*s**c[62]):(o=1-Ns(i)/Zn(i,Ba(i,e),e),o=Math.max(o,1e-12),l=c[66]*i**c[67]*o**c[68]),l=Math.min(1,Math.max(0,l)),l<1e-10&&(l=0);break e}return l}function vc(i,e,t){let n,s,r,o,l=Zt;e:{s=xr(e),n=(l[69]+s-l[74])/((l[74]-s)*Math.exp(l[71]*t)),o=Math.max((i-e)/(t-e),1e-12),r=s+(1+l[72])*l[69]*o**l[70]/((1+l[72]*o**l[73])*(1+n*Math.exp(i*l[71])));break e}return r}function E_(i,e,t){let n,s,r,o,l,c=Zt;e:{r=vr(e),o=fi(i,vc(i,e,t)),s=Math.max((i-e)/(t-e),1e-12),n=(1+c[76])*s**c[75]/(1+c[76]*s**c[77]),l=(1-n)*r+n*o;break e}return l}function xr(i){let e,t;e:{t=i*Math.sqrt(i),e=15262*i**(41/4)/(.0469+i**6*(31.18+t*(29.54+t)));break e}return e}function vr(i){let e;e:{e=.2391*i**4.6/(.0065+(.162+i)*i**3);break e}return e}function zu(i){let e;e:{e=(.4129+18.81*i**4+1.853*i**6)/i**(13/2);break e}return e}function Iu(i,e,t,n){let s,r;e:{s=.002*i**(5/2)/(2+i**5),r=t*(e/n)**.2+.02*(Math.exp(s*e)-Math.exp(s*n));break e}return r}function Lu(i){let e;e:{e=.08*i**(3/4);break e}return e}function T_(i,e){let t,n,s;e:{t=.002*Math.max(1,2.5/i),n=3,s=(1+t**n)*(e/t)**n/(1+(e/t)**n);break e}return s}function A_(i,e,t,n){let s,r,o,l,c,a,h;e:{e<=0?h=0:(s=.1,r=.006*Math.max(1,2.5/i),o=3,a=Math.log(t/n),l=s/a,c=-14/Math.log10(e),l=Math.min(l,c),h=(1+r**o)*(e/r)**o*e**l/(1+(e/r)**o));break e}return h}function Bu(i,e){let t,n,s,r,o,l,c,a,h,u,d,p,x,_,m,f,g=jt,v=Zt,M=new Float64Array(21),T=new Float64Array(11),A=new Float64Array(11),C=[0,.3040581,.08049509,.08967485,.08780198,.0221917];e:{a=Math.log10(i/u_),t=1/(i*Math.log(10)),l=Math.log10(i),c=a+1,e[1]=1.0185+a*(.16015+a*.0892),e[2]=1.995+a*(.25+a*.087),e[3]=16.5*i**.06/(1+(1e-4/i)**1.27),e[4]=Math.max(6.11044+1.02167*a,5),e[5]=e[4]+1.8,e[6]=5.37+a*.135,e[7]=C[1]+a*(C[2]+a*(C[3]+a*(C[4]+a*C[5]))),e[8]=Math.max(.95,Math.max(.95-10/3*(i-.01),Math.min(.99,.98-100/7*(i-.001)))),g[1]=pe[1]+a*(pe[2]+a*(pe[3]+a*(pe[4]+a*pe[5]))),g[2]=pe[6]+a*(pe[7]+a*(pe[8]+a*(pe[9]+a*pe[10]))),g[3]=pe[11]+a*(pe[12]+a*(pe[13]+a*(pe[14]+a*pe[15]))),g[4]=pe[16]+a*(pe[17]+a*(pe[18]+a*(pe[19]+a*pe[20]))),g[5]=pe[21]+a*(pe[22]+a*(pe[23]+a*(pe[24]+a*pe[25]))),g[6]=pe[26]+a*(pe[27]+a*(pe[28]+a*(pe[29]+a*pe[30]))),g[7]=pe[31]+a*(pe[32]+a*(pe[33]+a*(pe[34]+a*pe[35]))),g[8]=pe[36]+a*(pe[37]+a*(pe[38]+a*(pe[39]+a*pe[40]))),g[9]=pe[41]+a*(pe[42]+a*(pe[43]+a*(pe[44]+a*pe[45]))),g[10]=pe[46]+a*(pe[47]+a*(pe[48]+a*(pe[49]+a*pe[50]))),g[11]=pe[51]+a*(pe[52]+a*(pe[53]+a*(pe[54]+a*pe[55]))),g[12]=pe[56]+a*(pe[57]+a*(pe[58]+a*(pe[59]+a*pe[60]))),g[13]=pe[61],g[14]=pe[62]+a*(pe[63]+a*(pe[64]+a*(pe[65]+a*pe[66]))),g[15]=pe[67]+a*(pe[68]+a*(pe[69]+a*(pe[70]+a*pe[71]))),g[16]=pe[72]+a*(pe[73]+a*(pe[74]+a*(pe[75]+a*pe[76]))),g[17]=je[1]+a*(je[2]+a*(je[3]+a*je[4])),g[18]=je[5]+a*(je[6]+a*(je[7]+a*je[8])),g[19]=je[9]+a*(je[10]+a*(je[11]+a*je[12])),g[20]=je[13]+a*(je[14]+a*(je[15]+a*je[16])),g[21]=je[17],g[117]=t*(je[2]+a*(2*je[3]+3*a*je[4])),g[118]=t*(je[6]+a*(2*je[7]+3*a*je[8])),g[119]=t*(je[10]+a*(2*je[11]+3*a*je[12])),g[120]=t*(je[14]+a*(2*je[15]+3*a*je[16])),g[22]=je[18]+a*(je[19]+a*(je[20]+a*je[21])),g[23]=je[22],g[24]=je[23]+a*(je[24]+a*(je[25]+a*je[26])),g[25]=je[27]+a*(je[28]+a*(je[29]+a*je[30])),g[26]=je[31],g[27]=xe[1]+a*(xe[2]+a*(xe[3]+a*(xe[4]+a*xe[5]))),g[28]=xe[6]+a*(xe[7]+a*(xe[8]+a*(xe[9]+a*xe[10]))),g[29]=xe[11]+a*(xe[12]+a*(xe[13]+a*xe[14])),g[30]=xe[15]+a*(xe[16]+a*(xe[17]+a*(xe[18]+a*xe[19]))),g[27]=g[27]*g[30],g[28]=g[28]*g[30],g[31]=xe[20]+a*(xe[21]+a*(xe[22]+a*xe[23])),g[32]=xe[24]+a*(xe[25]+a*(xe[26]+a*xe[27])),u=2,g[33]=xe[28]+a*(xe[29]+a*(xe[30]+a*xe[31])),g[34]=xe[32]+a*(xe[33]+a*(xe[34]+a*xe[35])),g[35]=xe[36]+a*(xe[37]+a*(xe[38]+a*xe[39])),g[36]=xe[40]+a*(xe[41]+a*(xe[42]+a*xe[43])),g[37]=Math.max(.9,1.1064+a*(.415+.18*a)),g[38]=Math.max(1,1.19+a*(.377+.176*a)),i>.01&&(g[37]=Math.min(g[37],1),g[38]=Math.min(g[38],1.1)),g[39]=Math.max(.145,.0977-a*(.231+.0753*a)),g[40]=Math.min(.24+a*(.18+.595*a),.306+.053*a),g[41]=Math.min(.33+a*(.132+.218*a),.3625+.062*a),g[42]=(g[33]+g[34]*u**g[36])/(u**.4+g[35]*u**1.9),g[43]=xe[44]+a*(xe[45]+a*(xe[46]+a*(xe[47]+a*xe[48]))),g[44]=xe[49]+a*(xe[50]+a*(xe[51]+a*(xe[52]+a*xe[53]))),g[45]=xe[54]+a*(xe[55]+a*xe[56]),g[46]=Math.min(1.4,1.5135+.3769*a),g[46]=Math.max(.6355-.4192*a,Math.max(1.25,g[46])),g[47]=xe[57]+a*(xe[58]+a*(xe[59]+a*xe[60])),g[48]=xe[61]+a*(xe[62]+a*(xe[63]+a*xe[64])),g[49]=xe[65]+a*(xe[66]+a*(xe[67]+a*xe[68])),g[50]=xe[69]+a*(xe[70]+a*(xe[71]+a*xe[72])),g[51]=Math.min(1.4,1.5135+.3769*a),g[51]=Math.max(.6355-.4192*a,Math.max(1.25,g[51])),g[52]=$[1]+a*($[2]+a*($[3]+a*($[4]+a*$[5]))),g[53]=$[6]+a*($[7]+a*($[8]+a*($[9]+a*$[10]))),g[54]=$[11]+a*($[12]+a*($[13]+a*($[14]+a*$[15]))),g[55]=$[16]+a*($[17]+a*($[18]+a*$[19])),g[56]=$[20]+a*($[21]+a*($[22]+a*$[23])),g[52]=g[52]*g[54],g[53]=g[53]*g[54],g[57]=$[24],g[58]=$[25]+a*($[26]+a*($[27]+a*$[28])),g[59]=$[29]+a*($[30]+a*($[31]+a*$[32])),g[60]=$[33]+a*($[34]+a*($[35]+a*$[36])),g[61]=$[37]+a*($[38]+a*($[39]+a*$[40])),g[62]=Math.max(.097-.1072*(l+3),Math.max(.097,Math.min(.1461,.1461+.1237*(l+2)))),g[62]=10**g[62],u=g[62]+.1,g[63]=(g[52]+g[53]*g[62]**g[55])/(g[54]+g[62]**g[56]),g[64]=(g[57]*u**3+g[58]*u**g[61]+g[59]*u**(g[61]+1.5))/(g[60]+u**5),g[65]=$[41]+a*($[42]+a*($[43]+a*$[44])),g[66]=$[45]+a*($[46]+a*($[47]+a*$[48])),g[67]=$[49]+a*($[50]+a*($[51]+a*$[52])),g[68]=$[53]+a*($[54]+a*($[55]+a*$[56])),g[69]=$[57]+a*($[58]+a*($[59]+a*($[60]+a*$[61]))),g[70]=Math.max(.9,Math.min(1,1.116+.166*a)),g[71]=Math.max(1.477+.296*a,Math.min(1.6,-.308-1.046*a)),g[71]=Math.max(.8,Math.min(.8-2*a,g[71])),g[72]=$[62]+a*($[63]+a*$[64]),g[73]=Math.max(.065,.0843-a*(.0475+.0352*a)),g[74]=.0736+a*(.0749+.04426*a),i<.004&&(g[74]=Math.min(.055,g[74])),g[75]=Math.max(.091,Math.min(.121,.136+.0352*a)),g[76]=g[65]*g[71]**g[67]/(g[66]+g[71]**g[68]),g[70]>g[71]&&(g[70]=g[71],g[75]=g[76]),g[77]=$[65]+a*($[66]+a*($[67]+a*$[68])),g[78]=$[69]+a*($[70]+a*($[71]+a*$[72])),g[79]=$[73]+a*($[74]+a*($[75]+a*$[76])),g[80]=$[77]+a*($[78]+a*($[79]+a*$[80])),g[81]=$[81]+a*($[82]+a*a*$[83]),i>.01&&(g[81]=Math.max(g[81],.95)),g[82]=Math.max(1.4,Math.min(1.6,1.6+a*(.764+.3322*a))),g[83]=Math.max($[84]+a*($[85]+a*($[86]+a*$[87])),$[96]+a*($[97]+a*$[98])),g[84]=Math.min(0,$[88]+a*($[89]+a*($[90]+a*$[91]))),g[84]=Math.max(g[84],$[99]+a*($[100]+a*$[101])),g[85]=$[92]+a*($[93]+a*($[94]+a*$[95])),g[85]=Math.max(0,Math.min(g[85],7.454+9.046*a)),g[86]=Math.min($[102]+a*$[103],Math.max(2,-13.3-18.6*a)),g[87]=Math.min(1.5,Math.max(.4,2.493+1.1475*a)),g[88]=Math.max(1,Math.min(1.27,.8109-.6282*a)),g[88]=Math.max(g[88],.6355-.4192*a),g[89]=Math.max(.0585542,-.2711-a*(.5756+.0838*a)),g[90]=$[104]+a*($[105]+a*($[106]+a*$[107])),g[91]=$[108]+a*($[109]+a*($[110]+a*$[111])),g[92]=$[112]+a*($[113]+a*($[114]+a*$[115])),g[93]=$[116]+a*($[117]+a*($[118]+a*$[119])),g[94]=Math.min(1.25,Math.max(1.1,1.9848+a*(1.1386+.3564*a))),g[95]=.063+a*(.0481+.00984*a),g[96]=Math.min(1.3,Math.max(.45,1.2+2.45*a)),i>9e-4?g[97]=10:g[97]=20,v[1]=Q[1]+a*(Q[2]+a*(Q[3]+a*Q[4])),v[2]=Q[5]+a*(Q[6]+a*(Q[7]+a*Q[8])),v[3]=Q[9]+a*(Q[10]+a*(Q[11]+a*Q[12])),v[4]=Q[13]+a*(Q[14]+a*(Q[15]+a*Q[16])),v[5]=Q[17]+a*(Q[18]+a*Q[19]),v[6]=Q[20]+a*(Q[21]+a*Q[22]),v[3]=v[3]**v[6],v[7]=Q[23],v[8]=Q[24],v[9]=Q[25]+a*(Q[26]+a*Q[27]),v[10]=Q[28]+a*(Q[29]+a*Q[30]),v[11]=15,v[12]=Q[31]+a*(Q[32]+a*(Q[33]+a*Q[34])),v[13]=Q[35]+a*(Q[36]+a*(Q[37]+a*Q[38])),v[14]=Q[39]+a*(Q[40]+a*(Q[41]+a*Q[42])),v[15]=Q[43]+a*Q[44],v[12]=v[12]**v[15],v[14]=v[14]**v[15],v[16]=1,v[17]=-4.6739-.9394*l,v[17]=10**v[17],v[17]=Math.max(v[17],-.04167+55.67*i),v[17]=Math.min(v[17],.4771-9329.21*i**2.94),v[18]=Math.min(.54,.397+a*(.28826+.5293*a)),v[19]=Math.max(-.1451,-2.2794-l*(1.5175+.254*l)),v[19]=10**v[19],i>.004&&(v[19]=Math.max(v[19],.7307+14265.1*i**3.395)),v[20]=Q[45]+a*(Q[46]+a*(Q[47]+a*(Q[48]+a*(Q[49]+a*Q[50])))),v[21]=Q[51]+a*(Q[52]+a*(Q[53]+a*(Q[54]+a*Q[55]))),v[22]=Q[56]+a*(Q[57]+a*(Q[58]+a*(Q[59]+a*(Q[60]+a*Q[61])))),v[23]=Q[62]+a*(Q[63]+a*(Q[64]+a*(Q[65]+a*Q[66]))),v[24]=Math.min(.99164-743.123*i**2.83,1.0422+a*(.13156+.045*a)),v[25]=Q[67]+a*(Q[68]+a*(Q[69]+a*(Q[70]+a*(Q[71]+a*Q[72])))),v[26]=Q[73]+a*(Q[74]+a*(Q[75]+a*(Q[76]+a*Q[77]))),v[27]=Q[78]+a*(Q[79]+a*(Q[80]+a*(Q[81]+a*(Q[82]+a*Q[83])))),v[28]=Q[84]+a*(Q[85]+a*(Q[86]+a*(Q[87]+a*Q[88]))),v[29]=Q[89]+a*(Q[90]+a*(Q[91]+a*(Q[92]+a*(Q[93]+a*Q[94])))),v[30]=Q[95]+a*(Q[96]+a*(Q[97]+a*(Q[98]+a*(Q[99]+a*Q[100])))),h=e[2]-.2,v[31]=v[29]+v[30]*h,v[32]=Math.min(v[25]/e[2]**v[26],v[27]/e[2]**v[28]),v[33]=Q[101]**4,v[34]=Q[102]*4,v[35]=Q[103]+a*(Q[104]+a*(Q[105]+a*Q[106])),v[36]=Q[107]+a*(Q[108]+a*(Q[109]+a*Q[110])),v[37]=Q[111]+a*Q[112],v[35]=v[35]**4,v[36]=v[36]*4,v[37]=v[37]**4,v[38]=re[1]+a*re[2],v[39]=re[3]+a*re[4],v[40]=re[5],v[41]=-1,v[42]=re[6]+a*(re[7]+a*re[8]),v[43]=re[9]+a*(re[10]+a*re[11]),v[44]=re[12]+a*(re[13]+a*re[14]),v[42]=v[42]**2,v[44]=v[44]**2,v[45]=re[15]+a*(re[16]+a*re[17]),a>-1?v[46]=1-re[19]*(a+1)**re[18]:v[46]=1,v[47]=re[20]+a*(re[21]+a*re[22]),v[48]=re[23]+a*(re[24]+a*re[25]),v[45]=v[45]**v[48],v[47]=v[47]**v[48],v[46]=v[46]/e[3]**.1+(v[46]*v[47]-v[45])/e[3]**(v[48]+.1),v[49]=re[26]+a*(re[27]+a*(re[28]+a*re[29])),v[50]=re[30]+a*(re[31]+a*(re[32]+a*re[33])),v[51]=re[34]+a*(re[35]+a*(re[36]+a*re[37])),v[52]=5+re[38]*i**re[39],v[53]=re[40]+a*(re[41]+a*(re[42]+a*re[43])),v[49]=v[49]**v[53],v[51]=v[51]**(2*v[53]),v[54]=re[44]+a*(re[45]+a*(re[46]+a*re[47])),v[55]=re[48]+a*(re[49]+a*re[50]),v[55]=Math.max(v[55],1),v[56]=re[51],v[57]=-1,v[58]=re[52]+a*(re[53]+a*(re[54]+a*re[55])),v[59]=re[56]+a*(re[57]+a*(re[58]+a*re[59])),v[60]=re[60]+a*(re[61]+a*(re[62]+a*re[63])),v[61]=re[64]+a*re[65],v[58]=v[58]**v[61],v[60]=v[60]**5,n=e[2]/e[3],v[62]=re[66]+a*re[67],v[62]=-v[62]*Math.log10(n),v[63]=re[68],c>0?v[64]=1-c*(re[69]+c*(re[70]+c*re[71])):v[64]=1,v[65]=1-v[64]*n**v[63],v[66]=1-c*(re[77]+c*(re[78]+c*re[79])),v[67]=re[72]+a*(re[73]+a*(re[74]+a*re[75])),v[68]=re[76],v[69]=re[80]+a*(re[81]+a*re[82]),v[70]=re[83]+a*(re[84]+a*re[85]),v[71]=15,v[72]=re[86],v[73]=re[87],v[75]=re[88]+a*(re[89]+a*(re[90]+a*re[91])),v[76]=re[92]+a*(re[93]+a*(re[94]+a*re[95])),v[77]=re[96]+a*(re[97]+a*(re[98]+a*re[99])),d=0,o=ku(e[2],d),v[16]=o,n=0,r=Ba(e[2],d),v[41]=(v[38]*e[2]**v[39]-r)/(Math.exp(e[2]*v[40])*r),_=za(e[2],n,d)*Uu(e[2]),v[57]=(_-v[54])/(v[54]*Math.exp(v[56]*e[2])),p=Zn(e[3],Ba(e[3],e[2]),d),x=1-Ns(e[3])/p,x=Math.max(x,1e-12),v[66]=v[66]/(e[3]**v[67]*x**v[68]),v[74]=r*Ou(e[2]),s=0,m=0,f=0;{let P=un(s,e[2],e[2],M,T,A,e);m=P[0],f=P[1]}e[9]=dn(T[3],A,T[6]),e[10]=dn(T[4],A,T[6]),e[11]=.76-3*i,e[12]=.24+2*i,e[13]=Ns(e[2])/fi(e[2],vc(e[2],e[9],e[2])),e[14]=i**.4;break e}return[]}function un(i,e,t,n,s,r,o){let l,c,a,h,u,d,p,x,_,m,f,g,v,M,T;e:{t:{n:{i:{s:{if(x=1.44,h=e,i>=7&&i<=9)break s;if(i>=10)break i;if(n[1]=Uu(e),M=Math.max(o[8],Fu(e))*n[1],s[1]=p_(e),s[2]=m_(e),r[1]=Math.max(-4.8,Math.min(-5.7+.8*e,-4.1+.14*e)),r[1]=10**r[1],r[2]=127e-7,r[8]=8e-5,r[3]=Math.max(3e4,500+17500*e**.6),e<=2?(r[4]=o[6],r[5]=6,r[6]=3):e<2.5?(c=o[6]-(.975*o[6]-.18*2.5),r[4]=o[6]-c*(e-2)/.5,r[5]=6-(e-2)/.5,r[6]=3-(e-2)/.5):(r[4]=Math.max(-1,.5*o[6]-.06*e),r[4]=Math.max(r[4],.975*o[6]-.18*e),r[5]=5,r[6]=2),r[4]=10**r[4],r[7]=(r[3]/r[4])**(1/(r[5]-r[6])),s[6]=r[4]*r[7]**r[5],s[4]=Ba(e,o[2]),s[7]=ku(e,o[2]),e<.1&&i<=1){n[2]=1.1*n[1],n[3]=.1*n[1],s[3]=Pu(e);break n}e<=o[3]?(s[3]=Pu(e),n[4]=n[1]+1/((r[5]-1)*r[1]*r[4])*(r[4]/s[3])**((r[5]-1)/r[5]),n[6]=n[4]-(n[4]-n[1])*(s[3]/s[6])**((r[5]-1)/r[5]),n[5]=n[6]+1/((r[6]-1)*r[1]*r[3])*(r[3]/s[6])**((r[6]-1)/r[6]),s[4]<=s[6]?n[2]=n[4]-1/((r[5]-1)*r[1]*r[4])*(r[4]/s[4])**((r[5]-1)/r[5]):n[2]=n[5]-1/((r[6]-1)*r[1]*r[3])*(r[3]/s[4])**((r[6]-1)/r[6]),v=n[2]-n[1],e<=o[2]?(u=dn(s[4],r,s[6]),d=_r(e),s[5]=vc(e,u,o[2]),n[3]=za(e,u,o[2])):(s[5]=Ou(e)*s[4],n[3]=za(e,1,o[2])*n[1])):(n[2]=n[1],n[3]=za(e,1,o[2])*n[1],s[5]=s[7],s[3]=s[4]),e<=o[2]?r[9]=dn(s[3],r,s[6]):e<=o[3]?r[9]=Dn(e,o[2],o[9]):r[9]=Dn(e,o[2],o[10]),g=n[2]+n[3],n[7]=g+1/((r[5]-1)*r[8]*r[4])*(r[4]/s[7])**((r[5]-1)/r[5]),n[9]=n[7]-(n[7]-g)*(s[7]/s[6])**((r[5]-1)/r[5]),n[8]=n[9]+1/((r[6]-1)*r[8]*r[3])*(r[3]/s[6])**((r[6]-1)/r[6]),p=_r(e),u=p,u>=.8&&u<2.25&&(u=.44*u+.448),s[8]=Oa(u,r),u<=r[7]?n[13]=n[7]-1/((r[5]-1)*r[8]*r[4])*u**(1-r[5]):n[13]=n[8]-1/((r[6]-1)*r[8]*r[3])*u**(1-r[6]),u<=r[7]?(n[10]=n[13]+1/((r[5]-1)*r[2]*r[4])*(r[4]/s[8])**((r[5]-1)/r[5]),n[12]=n[10]-(n[10]-n[13])*(s[8]/s[6])**((r[5]-1)/r[5]),n[11]=n[12]+1/((r[6]-1)*r[2]*r[3])*(r[3]/s[6])**((r[6]-1)/r[6])):(n[10]=n[7],n[12]=n[9],n[11]=n[13]+1/((r[6]-1)*r[2]*r[3])*(r[3]/s[8])**((r[6]-1)/r[6])),f=n[2]+n[3],d=gr(f,r[8],r,n[7],n[8],n[9]),_=Math.max(Math.max(x,.773*p-.35),1.05*d),_<=u?_<=r[7]?n[14]=n[7]-1/((r[5]-1)*r[8]*r[4])*_**(1-r[5]):n[14]=n[8]-1/((r[6]-1)*r[8]*r[3])*_**(1-r[6]):(a=Math.min(.9,.3+.001*e**5),_=(_-a*u)/(1-a),_<=r[7]?n[14]=n[10]-1/((r[5]-1)*r[2]*r[4])*_**(1-r[5]):n[14]=n[11]-1/((r[6]-1)*r[2]*r[3])*_**(1-r[6])),n[14]=Math.max(g,n[14]),Math.abs(t-p)<1e-14&&i<5?T=g:t>p||t>=u&&i>4?(i===6?(a=Math.min(.9,.3+.001*e**5),u=(t-a*u)/(1-a)):u=t,u<=r[7]?T=n[10]-1/((r[5]-1)*r[2]*r[4])*u**(1-r[5]):T=n[11]-1/((r[6]-1)*r[2]*r[3])*u**(1-r[6])):e>o[3]?(u=Dn(e,o[2],o[10]),t<=u?T=n[2]:T=n[2]+n[3]*((t-u)/(p-u))):e<=o[2]?(u=dn(s[3],r,s[6]),d=dn(s[4],r,s[6]),t<=u?T=n[1]:t<=d?t<=r[7]?T=n[4]-1/((r[5]-1)*r[1]*r[4])*t**(1-r[5]):T=n[5]-1/((r[6]-1)*r[1]*r[3])*t**(1-r[6]):T=n[2]+n[3]*((t-d)/(p-d))):(u=Dn(e,o[2],o[9]),d=Dn(e,o[2],o[10]),t<=u?T=n[1]:t<=d?T=n[1]+v*((t-u)/(d-u)):T=n[2]+n[3]*((t-d)/(p-d))),T=Math.min(T,n[14]);break t}M=zu(e),n[1]=M,s[1]=xr(e),l=Math.max(0,.85-.08*e),s[2]=s[1]*(1+.45+l),r[8]=8e-5,r[3]=41e3,r[4]=55e3/(1+.4*e**4),r[5]=5,r[6]=3,r[7]=(r[3]/r[4])**(1/(r[5]-r[6])),s[6]=r[4]*r[7]**r[5],u=dn(s[2],r,s[6]),n[4]=M+1/((r[5]-1)*r[8]*r[4])*u**(1-r[5]),n[6]=n[4]-(n[4]-M)*(r[7]/u)**(1-r[5]),n[5]=n[6]+1/((r[6]-1)*r[8]*r[3])*r[7]**(1-r[6]),m=Math.min(t,1.45*t-.31),m<=0&&(m=t),_=Math.min(m,Math.max(x,.773*e-.35)),_<=r[7]?n[14]=n[4]-1/((r[5]-1)*r[8]*r[4])*_**(1-r[5]):n[14]=n[5]-1/((r[6]-1)*r[8]*r[3])*_**(1-r[6]),n[14]=Math.max(n[14],M),T=n[14];break t}M=1e10,n[1]=M}T=1e10}e=h;break e}return[M,T]}function Hu(i){let e=i.mass,t=i.aj,n=i.mt,s=i.tm,r=i.tn,o=i.r,l=i.lum,c=i.kw,a=i.mc,h=i.rc,u=i.menv,d=i.renv,p=i.k2,x=i.bhspin,_=i.kidx,m=i.tscls,f=i.lums,g=i.gb,v=i.zpars,M,T,A,C,P,E,S,R,W,z,X,Z,j,oe,U,V,se,he,Ee,Fe,G,K,ge,ue,Te,ze,He,it,ye,Ne,L,de,ke,Be,Re,le,Pe,w,y,k,J,ee,Y,Ce,fe,ve,Xe,ie,we;e:{t:{if(Te=12,ve=1e-14,J=5e-8,oe=7e4,X=-.5,T=4,M=16,Re=!1,Ee=1.44,se=e,ze=n,c>6)break t;if(ee=m[2]+m[3],Ce=m[1]-s,Be=Nu(e),ge=10**(Math.log10(v[14])/.4),L=f_(e,ge),t<m[1])if(ye=fi(n,f[3]),t<s)a=0,Ht[_]=0,Pt[_]=0,le=t/s,fe=Fu(e)*m[1],we=.01,Pe=Math.min(1,t/fe),w=Math.max(0,Math.min(1,(t-(1-we)*fe)/(we*fe))),E=x_(e,v[1]),R=Pe**2-w**2,A=g_(e),P=v_(e),W=__(e),U=Math.log10(f[2]/f[1]),le>J?ie=A*le+P*le**W+(U-A-P)*le**2-E*R:ie=A*le+(U-A)*le**2-E*R,l=f[1]*10**ie,S=S_(e,v[1]),R=Pe**3-w**3,A=y_(e),P=M_(e),z=b_(e),de=Math.log10(L/Be),le>J?ie=A*le+P*le**10+z*le**40+(de-A-P-z)*le**3-S*R:ie=A*le+(de-A)*le**3-S*R,o=Be*10**ie,e<v[1]-.3?(c=0,it=.0258*(1+v[11])**(5/3)*e**(-1/3),o=Math.max(it,o)):c=1,e<.005&&e>=ve&&(o=.16);else if(G=a,e<=v[2]?a=dn(f[3],g,f[6]):e<=v[3]?a=Dn(e,v[2],v[9]):a=Dn(e,v[2],v[10]),W=w_(e),le=(t-s)/Ce,a=((1-le)*W+le)*a,a=Math.max(a,G),Ht[_]=a,Pt[_]=0,a>=n)if(t=0,e>v[2]){a=0,Ht[_]=0,Pt[_]=0,e=n,c=7;{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}Re=!0}else a=n,Ht[_]=0,Pt[_]=0,e=n,c=10;else l=f[2]*(f[3]/f[2])**le,e<=v[3]?de=ye:(Ne=Ns(e),ke=Zn(n,f[4],v[2]),de=Math.min(Ne,ke),e<=Te&&(Y=Math.log(e/Te)/Math.log(v[3]/Te),de=ye,de=Ne*(de/Ne)**Y),w=gc(e,v[2],v[3]),w<ve&&(de=ke)),o=L*(de/L)**le,c=2;else if(t<m[2]){if(c=3,l=mc(t,g[1],g,m[4],m[5],m[6]),e<=v[2]?(a=dn(l,g,f[6]),Ht[_]=a,Pt[_]=0):(le=(t-m[1])/(m[2]-m[1]),G=Dn(e,v[2],v[9]),K=Dn(e,v[2],v[10]),a=G+(K-G)*le,Ht[_]=a,Pt[_]=0),o=fi(n,l),ye=o,a>=n)if(t=0,e>v[2]){a=0,Ht[_]=a,Pt[_]=0,e=n,c=7;{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}Re=!0}else a=n,Ht[_]=a,Pt[_]=0,e=n,c=10}else if(t<ee){if(c===3&&e<=v[2]){e=n;{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}t=m[2]}if(e<=v[2]?G=dn(f[4],g,f[6]):G=Dn(e,v[2],v[10]),le=(t-m[2])/m[3],a=G+(_r(e)-G)*le,Ht[_]=a,Pt[_]=0,e<=v[2]?(U=f[5],V=f[7],de=E_(n,a,v[2]),ye=fi(n,U),Ne=ye*v[13]**(e/v[2]),Y=Math.min(Math.max(.4,Ne/de),2.5),ke=Zn(n,V,v[2]),Ne<de?k=Math.log(de/Ne)**(1/3):(Ne=de,k=0),y=Math.log(ke/Ne)**(1/3),w=k*(le-1)+y*le,o=Ne*Math.exp(Math.abs(w)**3),ye=ye+le*(ke-ye),l=U*(V/U)**le**Y):e>v[3]?(w=gc(e,v[2],v[3]),Xe=m[2]+w*m[3],Ne=Ns(e),ye=fi(n,f[4]),de=Zn(n,f[4],v[2]),Ne=Math.min(Ne,de),e<=Te?(Y=Math.log(e/Te)/Math.log(v[3]/Te),de=ye,de=Ne*(de/Ne)**Y):de=Ne,Y=Math.min(Math.max(.4,Ne/de),2.5),l=f[4]*(f[7]/f[4])**le**Y,t<Xe?(V=f[4]*(f[7]/f[4])**w**Y,ke=Zn(n,V,v[2]),k=0,Math.abs(Ne-de)>ve&&(k=Math.log(de/Ne)**(1/3)),y=0,ke>Ne&&(y=Math.log(ke/Ne)**(1/3)),le=(t-m[2])/(w*m[3]),w=k*(le-1)+y*le,o=Ne*Math.exp(Math.abs(w)**3),ye=ye+le*(ke-ye)):(o=Zn(n,l,v[2]),ye=o)):(w=1-gc(e,v[2],v[3]),Xe=m[2]+w*m[3],t<Xe?(le=(Xe-t)/(w*m[3]),l=f[5]*(f[4]/f[5])**le**3,o=fi(n,l),ye=o):(U=f[5],V=f[7],de=fi(n,U),Ne=Ns(n),Y=Math.min(Math.max(.4,Ne/de),2.5),ke=Zn(n,V,v[2]),Ne<de?k=Math.log(de/Ne)**(1/3):(Ne=de,k=0),y=Math.log(ke/Ne)**(1/3),le=(t-Xe)/(m[3]-(Xe-m[2])),w=k*(le-1)+y*le,o=Ne*Math.exp(Math.abs(w)**3),ye=de+le*(ke-de),l=U*(V/U)**le**Y)),a>=n){c=7,ie=(t-m[2])/m[3],e=n;{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}t=ie*s,Re=!0}else c=4}else{if(he=_r(e),G=gr(ee,g[8],g,m[7],m[8],m[9]),Fe=Math.max(Math.max(Ee,.773*he-.35),1.05*G),t<m[13])if(G=gr(t,g[8],g,m[7],m[8],m[9]),a=he,Pt[_]=G,Ht[_]=a-G,l=Oa(G,g),n<=a){c=9,n=a,e=n,a=G,Pt[_]=a,Ht[_]=n-a;{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}a<=g[7]?t=m[4]-1/((g[5]-1)*g[8]*g[4])*a**(1-g[5]):t=m[5]-1/((g[6]-1)*g[8]*g[3])*a**(1-g[6]),t=Math.max(t,s),Re=!0;break t}else c=5;else c=6,a=gr(t,g[2],g,m[10],m[11],m[12]),l=Oa(a,g),j=Math.min(.9,.3+.001*e**5),le=m[13],G=gr(le,g[2],g,m[10],m[11],m[12]),K=a,a=K-j*(K-G),G=a,Pt[_]=a,Ht[_]=0,Fe=Math.min(n,Fe);if(o=Zn(n,l,v[2]),ye=o,Fe-G<ve){t=0,a=Fe,Pt[_]=a;{let ae=Ds.assignRemnant({zpars:v,mc:a,mcbagb:he,mass:e,mt:n,kw:c,lum:l,r:o,mcHe:Ht[_],mcCO:Pt[_]});e=ae.mass,n=ae.mt,c=ae.kw,a=ae.mc}}}}if(c>=7&&c<=9){if(Be=vr(n),de=Be,t<s?(c=7,le=t/s,l=mc(s,g[8],g,m[4],m[5],m[6]),a=le*dn(l,g,f[6]),C=Math.max(0,.85-.08*e),l=f[1]*(1+.45*le+C*le**2),C=Math.max(0,.4-.22*Math.log10(n)),o=de*(1+C*(le-le**6)),ye=de,n<v[10]&&(c=10)):(c=8,l=mc(t,g[8],g,m[4],m[5],m[6]),o=Iu(n,l,de,f[2]),ye=Lu(l),o>=ye&&(c=9,o=ye),a=dn(l,g,f[6])),Ht[_]=n-a,Pt[_]=a,Re)break e;if(He=Math.min(n,1.45*n-.31),Fe=Math.min(He,Math.max(Ee,.773*e-.35)),Fe-a<ve){t=0,a=Fe,Ht[_]=n-a,Pt[_]=a,he=e;{let ae=Ds.assignRemnant({zpars:v,mc:a,mcbagb:he,mass:e,mt:n,kw:c,lum:l,r:o,mcHe:Ht[_],mcCO:Pt[_]});e=ae.mass,n=ae.mt,c=ae.kw,a=ae.mc}c===11&&(n=Math.max(a,(a+.31)/1.45))}}{let ae=Ds.hrdiagRemnant({zpars:v,mt:n,mc:a,lum:l,r:o,aj:t,kw:c});n=ae.mt,a=ae.mc,l=ae.lum,o=ae.r,t=ae.aj,c=ae.kw}if(le=0,c<=1||c===7)h=0;else if(c<=3)e>v[2]?(U=xr(a),de=vr(a),h=de):(mr===0?U=635*a*v[14]/(T*.1)**1.4:mr>=1&&(U=300*a*v[14]/(T*.1)**1.18),de=.0115*Math.sqrt(Math.max(148204e-11,(Ee/a)**(2/3)-(a/Ee)**(2/3))),h=5*de);else if(c===4){le=(t-m[2])/m[3],Z=7;{let ae=un(Z,a,a,m,f,g,v);s=ae[0],r=ae[1]}C=Math.max(0,.85-.08*a),U=f[1]*(1+.45*le+C*le**2),de=vr(a),C=Math.max(0,.4-.22*Math.log10(a)),de=de*(1+C*(le-le**6));{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}h=de}else if(c===5){Z=9,r>ee&&(le=3*(t-ee)/(r-ee));{let ae=un(Z,a,a,m,f,g,v);s=ae[0],r=ae[1]}U=Oa(G,g),le<1&&(U=f[2]*(U/f[2])**le),de=vr(a),de=Math.min(Iu(a,U,de,f[2]),Lu(U));{let ae=un(c,e,n,m,f,g,v);s=ae[0],r=ae[1]}h=de}else c<=9?(mr===0?U=635*a*v[14]/(M*.1)**1.4:mr>=1&&(U=300*a*v[14]/(M*.1)**1.18),de=.0115*Math.sqrt(Math.max(148204e-11,(Ee/a)**(2/3)-(a/Ee)**(2/3))),h=5*de):(h=o,u=1e-10,d=1e-10,p=.21);if(c>=2&&c<=9&&c!==7&&(ue=(n-a)/n*Math.min(5,Math.max(1.2,(l/oe)**X)),c>=8&&(ue=(He-a)/He*5),ue<1&&(ie=T_(n,ue),l=U*(l/U)**ie,o<=de?ie=0:ie=A_(n,ue,o,de),o=de*(o/de)**ie),h=Math.min(h,o)),c<10){let ae=C_(c,e,n,a,l,o,h,t,s,f[2],f[3],f[4],Be,L,ye);u=ae[0],d=ae[1],p=ae[2]}d_>0&&(c<=2||c===7||c>=10?n<=1?p=.205:p=.075:p=.1);break e}return i.mass=e,i.aj=t,i.mt=n,i.tm=s,i.tn=r,i.r=o,i.lum=l,i.kw=c,i.mc=a,i.rc=h,i.menv=u,i.renv=d,i.k2=p,i.bhspin=x,i.kidx=_,i.aco=M,i.ahe=T,i.alpha=A,i.am=C,i.betahrdiag=P,i.dell=E,i.delr=S,i.dtau=R,i.eta=W,i.gammahrdiag=z,i.kap=X,i.kwp=Z,i.lambdahrdiag=j,i.lum0=oe,i.lx=U,i.ly=V,i.mass0=se,i.mcbagb=he,i.mch=Ee,i.mcmax=Fe,i.mcx=G,i.mcy=K,i.met=ge,i.mew=ue,i.mlp=Te,i.mt0=ze,i.mtc=He,i.rdgen=it,i.rg=ye,i.rmin=Ne,i.rtms=L,i.rx=de,i.ry=ke,i.rzams=Be,i.stripped_during_hrdiag=Re,i.tau=le,i.tau1=Pe,i.tau2=w,i.tauh=y,i.taul=k,i.taumin=J,i.tbagb=ee,i.texp=Y,i.thg=Ce,i.thook=fe,i.tiny=ve,i.tloop=Xe,i.xx=ie,i.zeta=we,i}function C_(i,e,t,n,s,r,o,l,c,a,h,u,d,p,x){let _,m,f,g,v,M,T,A,C,P,E,S,R,W,z,X,Z,j,oe,U,V,se,he,Ee,Fe,G,K,ge;e:{Ee=0,E=Math.log10(e),_=Math.min(.81,Math.max(.68,.68+.4*E)),f=Math.max(-2.5,Math.min(-1.5,-2.5+5*E)),g=-.1,v=.025,P=Math.min(.21,Math.max(.09-.27*E,.037+.033*E)),E>1.3&&(P=P-.055*(E-1.3)**2),T=Math.min(.15,Math.min(.147+.03*E,.162-.04*E)),i>=3&&i<=6?(S=Math.log10(t),M=.208+.125*S-.035*S**2,m=1e4*t**(3/2)/(1+.1*t**(3/2)),K=((s-h)/m)**2,ge=(M-.033*Math.log10(h))/T-1,C=(M-.033*Math.log10(s)+.4*K)/(1+ge*(h/s)+K)):i===9?(m=3e4*t**(3/2),K=Math.max(0,s/m-.5)**2,C=(T+.4*K)/(1+.4*K)):C=T,i<=2?(W=.5,j=.65):i===3&&s<3*h?(K=Math.min(3,u/h),V=Math.max(0,Math.min(1,(K-s/h)/(K-1))),W=1-.5*V**2,j=1-.35*V**2):(W=1,j=1),r<x?(i<=6?A=(P-v)*(r/d)**f+v*(r/d)**g:i===7?(V=l/c,A=.08-.03*V):i<=9&&(A=.08*d/r),i<=2?(Fe=Math.sqrt(Math.sqrt(s)/r),Ee=Math.sqrt(Math.sqrt(h)/x),se=Math.max(0,Math.min(1,(Ee/Fe-_)/(1-_)))):se=Math.max(0,Math.min(1,(Math.sqrt(r/x)-_)/(1-_))),se>0?(R=W*se**5,Z=j*se**(5/4),i<=1?(K=Math.max(0,Math.min(1,(.1-E)/.55)),X=.18*K+.82*K**5,U=.4*K**(1/4)+.6*K**10,ge=2+8*K,G=Math.sqrt(Math.sqrt(a)/p),he=Math.max(0,Math.min(1,(Ee/G-_)/(1-_))),z=W*he**5,oe=j*he**(5/4),V=l/c,he>0?(R=X+V**ge*R*(z-X)/z,Z=U+V**ge*Z*(oe-U)/oe):(R=0,Z=0),A=A+V**ge*se**3*(C-A)):A=A+se**3*(C-A)):(R=0,Z=0)):(R=W,Z=j,A=C),R=R*(t-n),Z=Z*(r-o),R=Math.max(R,1e-10),Z=Math.max(Z,1e-10);break e}return[R,Z,A]}var Us={info:null};function Vu(i){return 6.6666667*(Math.sqrt(1+.3*i)-1)}function R_(i,e){let t;i<3.5?t=1.2:i<6?t=1.3:i<11?t=1.4:t=1.6;let n,s;if(i<2.5)n=.2/(e-t),s=t+.2;else if(i<3.5){let r=.5*i-1.05;n=r/(e-t),s=t+r}else if(i<11){let r=.133-.093/(e-t),o=1-11*r;n=r*i+o,s=t+n*(e-t)}else n=1,s=e;return n=Math.min(1,Math.max(0,n)),s=Math.min(s,e),{mproto:t,fb:n,mbar:s}}function P_(i){let e=i,t=-629429.263+115957.797*e-9283.32577*e**2+421.856189*e**3-11.9019565*e**4+.213499267*e**5-.00237814255*e**6+150408118e-13*e**7-413587235e-16*e**8;return Math.min(t,i)}var I_=31.99,Gu=61.1,Wu=124.12;function ju({zpars:i,mc:e,mcbagb:t,mass:n,mt:s,kw:r,mcHe:o,mcCO:l}){let c=o+l,a={preMass:s,heCore:c,coCore:l,mcbagb:t,preKw:r,fallback:0};if(l<1.44)s=e,r=t<1.6?11:12,n=s,a.fate="WD";else if(t<1.6)r=15,s=0,e=0,a.fate="thermonuclear";else{if(t<=2.25)s=Vu(1.38),a.fate="ECSN",a.fallback=0,a.mbar=1.38,r=13;else if(c>=I_&&c<=Gu){let h=P_(c);s=.9*h,a.fate="PPISN",a.fallback=1,a.mbar=h,r=14}else if(c>Gu&&c<Wu)s=0,r=15,a.fate="PISN";else{let h=R_(l,s);a.fallback=h.fb,a.mbar=h.mbar,a.mproto=h.mproto;let u=Vu(h.mbar);u<=2.5?(s=u,r=13,a.fate="CCSN"):(s=.9*h.mbar,r=14,a.fate=c>=Wu?"photodis":h.fb>=.999?"direct":"CCSN")}e=s}return a.kw=r,a.remMass=s,Us.info=a,{mass:n,mt:s,kw:r,mc:e}}function pi(i,e,t,n,s=1){let r,o;if(i>=10&&i<=12){let l=i===10?4:16;s===0?r=635*e*n/(l*(t+.1))**1.4:t<9e3?r=300*e*n/(l*(t+.1))**1.18:r=300*(9000.1*l)**5.3*e*n/(l*(t+.1))**6.48,o=.0115*Math.sqrt(Math.max(148204e-11,(1.44/e)**(2/3)-(e/1.44)**(2/3))),o=Math.min(.1,o)}else i===13?(r=.02*e**.67/Math.max(t,.1)**2,o=14e-6):i===14?(r=1e-10,o=424e-8*e):(r=1e-10,o=1e-10);return{lum:r,r:o}}function Xu(i){return function({zpars:t,mt:n,mc:s,lum:r,r:o,aj:l,kw:c}){if(c>=10&&c<=12)if(s=n,s>=1.44)c===12?(c=13,l=0,n=1.3):(c=15,l=0,n=0,r=1e-10,o=1e-10);else{let a=pi(c,n,l,t[14],i());r=a.lum,o=a.r}if(c===13)if(s=n,s>2.5)c=14,l=0;else{let a=pi(13,n,l,t[14]);r=a.lum,o=a.r}return c===14&&(s=n,r=1e-10,o=424e-8*n),c===15&&(l=0,n=0,r=1e-10,o=1e-10),{mt:n,mc:s,lum:r,r:o,aj:l,kw:c}}}function qu(i,e,t,n){let s=2e-13*t*e/n;if(i===5||i===6){let r=-2.07-.9*Math.log10(n)+1.94*Math.log10(t);r=Math.min(10**r,2e3);let o=-11.4+.0125*(r-100*Math.max(n-2.5,0));o=Math.min(10**o,136e-11*e),s=Math.max(s,o)}return s}function Yu(i,e,t,n){return i<=4e3?0:96e-16*Math.min(1,(i-4e3)/500)*e**.81*i**1.24*t**.16*(n/.02)**.5}function $u(i,e){return i>6e5&&1e-5*e*Math.sqrt(i)>1}function Zu(i,e,t,n,s,r,o="vink",l={}){if(o==="none"||i>=10)return 0;let c=7e4,a=-.5;if(o==="hurley"){let p=Yu(e,t,n,r);if(i>=2&&i<=9){let x=qu(i,e,t,n);if(i>6)p=Math.max(x,1e-13*e**1.5);else{p=Math.max(x,p);let _=(n-s)/n*Math.min(5,Math.max(1.2,(e/c)**a));if(_<1&&(p=Math.max(1e-13*e**1.5*(1-_),p)),$u(e,t)){let m=1e-5*t*Math.sqrt(e);p+=.1*(m-1)**3*(e/6e5-1)}}}return p}let h=1e3*(1130*e/(t*t))**.25,u=Yu(e,t,n,r);i>=2&&i<=6&&(u=Math.max(u,qu(i,e,t,n)));let d=Math.log10(r/.02);if(h>=12500&&h<=25e3)u=10**(-6.688+2.21*Math.log10(e/1e5)-1.339*Math.log10(n/30)-1.601*Math.log10(1.3/2)+.85*d+1.07*Math.log10(h/2e4));else if(h>25e3){let p=l.hotAlpha??.85,x=Math.log10(h/4e4);u=10**(-6.697+2.194*Math.log10(e/1e5)-1.313*Math.log10(n/30)-1.226*Math.log10(2.6/2)+p*d+.933*x-10.92*x*x)}return i>=2&&i<=6?$u(e,t)&&(u+=15e-5):i>=7&&i<=9&&(u=1e-13*e**1.5*(r/.02)**.86),u}var _c=.02204540269221994;function Hi(i,e){let t=i*e;return t<1e-4?1+4/27*t*t:3/t*Math.cos((Math.PI+Math.acos(Math.min(1,t)))/3)}var Ha=i=>Hi(i,1);function Ku(i,e){return Math.sqrt(8*392526e3*i/(27*e**3))}function xc(i,e){return Math.sqrt(392526e3*i/(1.5*e))*_c}var L_=i=>i*Ha(i)/1.5;function yc(i){if(i<=0)return 0;let e=0,t=1;for(let n=0;n<50;n++){let s=.5*(e+t);L_(s)<i?e=s:t=s}return .5*(e+t)}function Mc(i,e=64){let t=new Float32Array(e),n=new Float32Array(e),s=Ha(i),r=Math.min(.999999,i*i*(8/27)*s**3),o=new Float64Array(e),l=0,c=0;for(let h=0;h<e;h++){let u=h/(e-1)*Math.PI/2,d=Math.sin(u),p=Math.cos(u),x=Hi(i,d),_=x/s;t[h]=x;let m=-1/(_*_)+r*_*d*d,f=r*_*d*p,g=Math.hypot(m,f),v;if(h===0)v=Math.exp(2/3*r*_**3);else if(h===e-1)v=(1-r*_**3)**(-2/3);else{let C=.3333333333333333*r*_**3*p**3+p+Math.log(Math.tan(u/2)),P=u;for(let E=0;E<30;E++){let S=Math.cos(P)+Math.log(Math.tan(P/2))-C,R=Math.cos(P)**2/Math.sin(P),W=S/Math.max(R,1e-9);if(P=Math.min(Math.PI/2-1e-9,Math.max(1e-9,P-W)),Math.abs(W)<1e-12)break}v=(Math.tan(P)/Math.tan(u))**2}o[h]=g*v;let M=Math.abs(m)/g,T=_*_*d/Math.max(M,1e-6),A=h===0||h===e-1?.5:1;l+=A*o[h]*T,c+=A*T}let a=l/c;for(let h=0;h<e;h++)n[h]=(o[h]/a)**.25;return{x:t,t:n,xEq:s}}function Ju(i,e){let t=Math.min(4,(e/.4)**2),n=Math.max(0,Math.min(1,(i-1)/.7)),s=Math.min(.35,.2*t*n),r=Math.min(.1,.06*t*n);return{tmsFactor:1+s,dLogL:r}}Ds.assignRemnant=ju;Ds.hrdiagRemnant=Xu(()=>Bi.wdflag);var Va=5772,br=138e8,Ga=(i,e)=>Va*(i/(e*e))**.25,En=0,mi=1,Nn=2,dt=3,D_=1.5,N_=.21,U_=583e-18,F_=2*Math.PI/(25.4/365.25),yr=10*F_,k_=.02;function bc(i,e){let t=4.5*(1.689-i),n=4.95*(1.644-i),s=Math.min(1,Math.max(0,(Math.log10(e)-Math.log10(.001))/(Math.log10(.02)-Math.log10(.001))));return 10**(n+(t-n)*s)}function Qu(i){let{kw:e,aj:t,tm:n,tn:s,tscls:r}=i,o,l;return e<=1?(o=n/300,l=n-t):e===2?(o=(r[1]-n)/150,l=r[1]-t):e===3?(o=.02*((t<r[6]?r[4]:r[5])-t),l=Math.min(r[2],s)-t):e===4?(o=r[3]/300,l=Math.min(s,r[2]+r[3])-t):e===5?(o=.02*((t<r[9]?r[7]:r[8])-t),l=Math.min(s,r[13])-t):e===6?(o=Math.min(.02*((t<r[12]?r[10]:r[11])-t),.005),l=s-t):e===7?(o=n/150,l=n-t):(o=.02*((t<r[6]?r[4]:r[5])-t),l=s-t),[o,l]}var O_=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function ed(i){let e=i.mass,t=i.z,n=i.winds??"vink",s=i.vfrac??0,r=i.overlays??!0;Du({wdflag:i.wdflag??1}),Us.info=null;let o=new Float64Array(21);Bu(t,o);let l={mass:e,mt:e,aj:0,kw:1,mc:0,r:0,lum:0,rc:0,menv:0,renv:0,k2:0,bhspin:0,kidx:1,tm:0,tn:0,tscls:new Float64Array(21),lums:new Float64Array(11),gb:new Float64Array(11),zpars:o},c=()=>{let U=un(l.kw,l.mass,l.mt,l.tscls,l.lums,l.gb,o);l.tm=U[0],l.tn=U[1]},a=Ju(e,s),h=[],u=[],d=(U,V,se={})=>u.push({t:U,type:V,...se}),p=0,x=0,_=!0,m=!1,f=0,g=null,v=1,M=null,T=null,A=null,C=!1,P=1,E=4e5,S=0;for(;S<E;S++){c();let U=l.mass;Hu(l);let V=l.kw;if(V>=10)break;let se=Math.min(l.rc||0,l.r),he=l.k2*(l.mt-l.mc)*l.r*l.r+N_*l.mc*se*se,Ee=Ku(l.mt,l.r),Fe;_?(Fe=yc(s)*Ee,x=Fe*he):Fe=he>0?x/he:0,Fe>.98*Ee&&(Fe=.98*Ee,x=Fe*he,m=!0);let G=Ee>0?Fe/Ee:0,K=l.lum,ge=l.r,ue=En;(V===3||V===5||V===6)&&l.mc<1.44&&l.r<.6*(l.rg||l.r)&&l.mt-l.mc<.05*l.mt&&Ga(K,ge)>5500&&(ue=Nn),a.dLogL>0&&(V<=1?K*=10**(a.dLogL*(l.aj/l.tm)):V===2&&(K*=10**(a.dLogL*(1-(l.aj-l.tm)/(l.tscls[1]-l.tm)))));let Te=p*1e6;if(V!==v||_){if(v<=1&&V>=2&&!_&&(T=Te,d(Te,"tams",{kw:V})),V===3&&v<3&&d(Te,"rgb"),V===4&&v<4){let w=v===3&&U<=o[2];d(Te,w?"heflash":"heignition"),w&&r&&M&&(g={t0:p,l:M.l,r:M.r})}V===5&&v<5&&d(Te,"eagb"),V===6&&v<6&&d(Te,"tpagb"),V>=7&&V<=9&&v<7&&d(Te,"stripped",{from:v})}let ze=1/0;if(g){let w=Math.min(D_,.1*l.tscls[3]),y=(p-g.t0)/w;if(y<1&&V===4){let k=O_(y);K=g.l**(1-k)*K**k,ge=g.r**(1-k)*ge**k,ue=mi,ze=w/40}else g=null}let He=Zu(V,l.lum,l.r,l.mt,l.mc,t,n,{hotAlpha:i.hotAlpha}),it={t:Te,m:l.mt,l:K,r:ge,mc:l.mc,kw:V,ph:ue,mdot:He,om:Fe,w:G,fconv:Math.min(1,Math.max(0,l.renv/l.r)),menvf:Math.max(0,l.menv/l.mt),pulse:f,aj:l.aj,mcCO:Pt[1],tau:V<=1||V===7?l.aj/l.tm:V===4?(l.aj-l.tscls[2])/l.tscls[3]:0};if(M&&M.kw===V){let w=Math.max(Math.abs(Math.log10(K/M.l)),Math.abs(Math.log10(ge/M.r)));P=Math.min(1,Math.max(1e-4,P*Math.min(1.6,Math.max(.25,.03/Math.max(w,1e-6)))))}else P=Math.min(P,.05);h.push(it),M=it,v=V,_=!1;let[ye,Ne]=Qu(l),L=V<=1?a.tmsFactor:1;ye=Math.min(ye*L*P,ze);let de=He*ye*1e6,ke=.005*l.mt;de>ke&&(ye*=ke/de,de=ke);let Be=l.mt-l.mc;if(V>=2&&Be>0){let w=Math.max(.03*Be,1e-6*l.mt);de>w&&(ye*=w/de,de=w),de>Be&&(ye*=Be/de,de=Be)}let Re=l.mt;if(l.mt-=de,de>0&&(V<=2||V===7)){let w=l.mass,y=l.tm,k=l.tscls[1];l.mass=l.mt,c(),V===2?l.gb[9]<l.mc||w>o[3]?(l.mass=w,c()):l.aj=l.tm+(l.tscls[1]-l.tm)*(l.aj-y)/(k-y):l.aj*=l.tm/y}if(Ne=Qu(l)[1]*L,Ne<ye){let w=Math.max(Ne,1e-12*Math.max(l.aj,.001));l.mt+=de*(1-Math.min(1,w/ye)),de=Re-l.mt,ye=w}let le=ye*1e6;x-=2/3*de*l.r*l.r*Fe,x<0&&(x=0);let Pe=Math.min(1,it.menvf/k_);if(Pe>0&&he>0&&x>0){let w=U_*Pe*l.mt*l.r**4/he,y=x/he,k=le;if(y>yr){let J=w*yr*yr,ee=Math.log(y/yr)/J;ee>=k?(y*=Math.exp(-J*k),k=0):(y=yr,k-=ee)}k>0&&(y=y/Math.sqrt(1+2*w*y*y*k)),x=y*he}if(V===6&&(f+=le/bc(l.mc,t)),l.aj+=ye/L,p+=ye,p>1e9){C=!0;break}}let R=p*1e6,W=l.kw,z=Us.info?{...Us.info}:{fate:"WD",kw:W,remMass:l.mt,preKw:v};Us.info||(z.preMass=M?M.m:e,z.heCore=l.mt,z.coCore=0);let X=R,Z={kw:W,mass:l.mt,z04:o[14],wdflag:Bi.wdflag,t0:R},j=(U,V,se,he,Ee,Fe={})=>h.push({t:U,m:Fe.m??l.mt,l:V,r:se,mc:l.mt,kw:he,ph:Ee,mdot:0,om:0,w:0,fconv:0,menvf:0,pulse:f,aj:0,mcCO:0,tau:0,...Fe});if(!C)if(W>=10&&W<=12){d(R,"envelope",{from:v,kw:W}),Z.t0=X;let U=0;for(let V=0;V<4e3&&U<1e6;V++){let se=pi(W,l.mt,U,o[14],Bi.wdflag);(V>0||!r)&&j(X+U*1e6,se.lum,se.r,W,En);let he=Bi.wdflag===0?1.4:U<9e3?1.18:6.48,Ee=(U+.1)*10**(.04/he)-.1;U=U<9e3&&Ee>9e3?9e3:Ee}}else{d(R,"collapse",{fate:z.fate,kw:W});let U=z.preKw<=6,V=null;if(r&&M){V=B_(z,U,M);for(let se of V.pts)j(R+se.d/365.25,se.l,Math.sqrt(se.l)/(se.T/Va)**2,z.preKw,dt,{m:z.preMass});X=R+V.days/365.25}if(Z.t0=X,z.transient=V?{kind:V.kind,mNi:V.mNi,days:V.days}:null,W===13)for(let se=0;se<=280;se++){let he=se===0?0:1e-4*10**(se/40),Ee=pi(13,l.mt,he,o[14]);j(X+he*1e6,Ee.lum,Ee.r,13,En)}else if(W===14){let se=pi(14,l.mt,0,o[14]);for(let he of[0,1e3,1e5,1e7])j(X+he,se.lum,se.r,14,En)}else for(let se of[0,1e3,1e5])j(X+se,1e-10,1e-10,15,En,{m:0})}return h[h.length-1].t>br&&d(br,"universe"),u.sort((U,V)=>U.t-V.t),{params:{mass:e,z:t,winds:n,vfrac:s,overlays:r},zpars:Array.from(o),pts:h,events:u,remnant:Z,info:z,summary:{tms:T,tEnd:R,kwRem:W,remMass:l.mt,fate:z.fate,mhook:o[1],mhef:o[2],mfgb:o[3],mup:o[4],mec:o[5],shedding:m,pulses:f,extrapolated:e>100,hitMax:C,tmsFactor:a.tmsFactor,dLogL:a.dLogL,steps:S}}}var z_=3828e30,Mr=(i,e)=>i*(645e41*Math.exp(-e/8.8)+145e41*Math.exp(-e/111.3))/z_;function B_(i,e,t){let n=[],s=Ga(t.l,t.r),r,o=0,l=730,c=(a,h,u)=>n.push({d:a,l:Math.max(h,1e-10),T:u});if(c(0,t.l,s),i.fate==="direct"||i.fate==="photodis"||i.fate==="CCSN"&&i.fallback>.9)r="failed",e&&s<6e3?(c(5,1e6,4500),c(300,8e5,3500),c(400,1e3,3e3),c(500,.001,3e3)):(c(1,t.l*.1,s),c(10,t.l*.001,s),c(60,1e-6,s)),l=500;else if(i.fate==="PISN"){r="PISN",o=10**(-1+2.6*(i.heCore-61.1)/(124.12-61.1));let a=150,h=Mr(o,a);c(2,Math.max(t.l,.02*h),2e4),c(60,.4*h,12e3),c(a,h,8e3);for(let u of[220,300,400,550,730,900,1095])c(u,Mr(o,u),5500);l=1095}else if(i.fate==="PPISN")r="PPISN",c(3,2e9,15e3),c(40,15e7,7e3),c(120,3e7,6e3),c(125,25e8,14e3),c(170,2e8,7e3),c(300,2e7,5500),c(420,1e4,5e3),c(500,.001,5e3),l=500;else{let a=1-(i.fallback||0);if(e){r=i.fate==="ECSN"?"ECSN":"IIP",o=(i.fate==="ECSN"?.005:.05)*a;let h=(i.fate==="ECSN"?5e7:26e7)*Math.max(a,.1);c(1,2*h,25e3),c(10,1.35*h,12e3),c(20,h,7e3),c(100,.85*h,5500);for(let u of[125,160,220,300,400,550,730])c(u,Mr(o,u),4800)}else{r="Ibc",o=.1*a;let h=18,u=Mr(o,h);c(1,.05*u,2e4),c(8,.55*u,12e3),c(h,u,8500);for(let d of[30,45,70,100,160,220,300,400,550,730])c(d,Mr(o,d),5500)}}return{kind:r,mNi:o,days:l,pts:n}}var Sr="en";var gi=()=>Sr;function Sc(i){Sr=i==="sl"?"sl":"en"}var bt=i=>Sr==="sl"?String(i).replace(/(\d)\.(\d)/g,"$1,$2"):String(i);function Wa(i,e){let t=Math.abs(Math.round(i))%100;return t===1?e[0]:t===2?e[1]:t===3||t===4?e[2]:e[3]}function wr(i){if(Sr==="sl"){if(i>=1e6)return`${bt((i/1e6).toFixed(1))} mio. let`;if(i>=1e4)return`${Math.round(i/1e3)} tiso\u010D let`;if(i>=100){let t=Math.round(i/10)*10;return`${t} ${Wa(t,["leto","leti","leta","let"])}`}if(i>=1.5){let t=Math.round(i);return`${t} ${Wa(t,["leto","leti","leta","let"])}`}if(i>=.2){let t=Math.round(i*12);return`${t} ${Wa(t,["mesec","meseca","mesece","mesecev"])}`}let e=Math.max(1,Math.round(i*365.25));return`${e} ${Wa(e,["dan","dneva","dni","dni"])}`}return i>=1e6?`${(i/1e6).toFixed(1)} million years`:i>=1e4?`${Math.round(i/1e3)} thousand years`:i>=100?`${Math.round(i/10)*10} years`:i>=1.5?`${i.toFixed(1)} years`:i>=.2?`${Math.round(i*12)} months`:`${Math.max(1,Math.round(i*365.25))} days`}function I(i,e={}){let t=td[Sr][i];return t===void 0&&(t=td.en[i]),t===void 0?i:(typeof t=="function"?t(e):t).replace(/\{(\w+)\}/g,(s,r)=>e[r]??"")}var ja={blue:"modra",yellow:"rumena",red:"rde\u010Da"},H_={Mercury:"Merkurja",Venus:"Venere",Earth:"Zemlje",Mars:"Marsa",Jupiter:"Jupitra",Saturn:"Saturna",Uranus:"Urana",Neptune:"Neptuna"},td={en:{"doc.title":"Zvezda: Stellar Evolution Viewer","setup.sub":"Watch one star live its whole life, from the zero-age main sequence to whatever is left at the end.","setup.mass":"Initial mass","setup.z":"Metallicity Z","setup.rot":"Initial rotation","setup.ofCrit":"of critical","setup.winds":"Stellar winds","winds.vink":"Updated (Vink)","winds.hurley":"Original SSE","winds.vink.title":"Hurley et al. 2000 for cool stars, Vink et al. 2001 line-driven winds for hot stars, as in Belczynski et al. 2010","winds.hurley.title":"The original prescription of Hurley, Pols & Tout 2000","setup.extrap":"Above 100 M<sub>\u2609</sub> the SSE formulae are extrapolated beyond the models they were fitted to. Treat everything about this star as approximate.","setup.start":"Start","setup.fine":"Evolution model: Hurley, Pols &amp; Tout (2000). Drag to rotate, scroll or pinch to zoom, double-click or double-tap to reset the view.","tab.info":"Star","tab.burn":"Energy","tab.act":"Activity","sheet.toggle.title":"Fold or unfold the panel","bar.fps.title":"Frame rate and where the time goes (P)","perf.sim":"simulation","perf.render":"render (CPU)","perf.ui":"interface","perf.other":"idle / browser","perf.gpu":"GPU","perf.gpuNA":"n/a here","perf.track":"track: {n} points, computed in {ms} ms","setup.lang":"Language","preset.sun":"The Sun","preset.reddwarf":"Red dwarf","preset.sirius":"Sirius-like","preset.betelgeuse":"Betelgeuse progenitor","preset.vms":"Very massive, metal-poor","zams.radius":"Radius","zams.lum":"Luminosity","zams.teff":"Surface temperature","zams.spt":"Spectral type","zams.vcrit":"Critical velocity","zams.tms":"Main-sequence lifetime","clock.speed":"speed","clock.exposure":"exposure","clock.width":"view width","info.mass":"Mass","info.radius":"Radius","info.lum":"Luminosity","info.teff":"Temperature","info.spt":"Spectral type","info.rot":"Rotation","info.mdot":"Mass loss","burn.title":"Energy sources","burn.fine":"Estimated shares of the energy being released now.","act.title":"Magnetic activity","act.drawnAt":"Events drawn at","act.clock.title":"Stellar time per real second used for flares and ejections. Click to change.","end.title":"End of the simulation","bar.pause":"Pause","bar.resume":"Resume","bar.pause.title":"Pause / resume (Space)","bar.slower.title":"Slower (-)","bar.faster.title":"Faster (+)","bar.auto":"Auto pace","bar.auto.title":"Auto pace: every phase takes a watchable time (A)","bar.frame":"Auto frame","bar.frame.title":"Keep the star framed as it grows and shrinks (F)","bar.refs":"Scale","bar.refs.title":"Scale references: the Sun, Earth, planetary orbits (R)","bar.act":"Activity","bar.act.title":"Starspots, flares, coronal mass ejections and prominences (M)","bar.hide":"Hide","bar.hide.title":"Hide the overlay (H)","bar.setup":"New star","bar.setup.title":"Back to setup","bar.lang.title":"Language: English / sloven\u0161\u010Dina (L)",unhide:"Show overlay","unhide.title":"Show the overlay (H)","bar.autoMult":"auto \xD7 {m}","fatal.physics":"Physics module error: ","fatal.webgl":"This viewer needs WebGL 2.","u.gyr":"billion years","u.myr":"million years","u.kyr":"thousand years","u.yr":"years","r.gyr":"Gyr/s","r.myr":"Myr/s","r.kyr":"kyr/s","r.yr":"yr/s","r.day":"days/s","r.hour":"hours/s","r.s":"s/s","len.ly":"ly","len.au":"au","per.yr":"yr","per.d":"d","mdot.unit":"M\u2609/yr","hud.paused":"paused \xB7 ","hud.ev":"{ev} EV vs Sun","hud.evShort":"{ev} EV","hud.notModelled":"not modelled","badge.extrap":"above 100 M\u2609: extrapolated","badge.schematic":"schematic segment","badge.pulseFast":"thermal pulse {n} (too fast to show each one)","badge.pulse":"thermal pulse {n} \xB7 schematic","badge.spin":"spin display capped","badge.crit":"at critical rotation","badge.universe":"older than the Universe","hr.x":"surface temperature (K)","hr.y":"luminosity (L\u2609)","end.none":"Nothing is left of the star; its material has been returned to space.","end.bh":"A black hole of {m} M\u2609 remains. Its shadow is {d} km across; the background stars are bent around it. Nothing further will change.","end.ns":"A neutron star of {m} M\u2609, about 20 km across, remains and will go on cooling.","end.wd":"A white dwarf of {m} M\u2609 remains. It has cooled below {T} K and no longer shines in visible light: a black dwarf. Nothing further will change.","act.none.remnant":"Not modelled for remnants and explosions.","act.none.radiative":"None: no outer convection zone, so no dynamo to make spots or flares.","act.none.slow":"Negligible: the star rotates too slowly to drive a dynamo.","act.rossby":"Rossby number","act.saturated":" (saturated)","act.xray":"X-ray output L<sub>X</sub>/L","act.flares32":"Flares above 10\xB3\xB2 erg","act.flares30":"Flares above 10\xB3\u2070 erg","act.cme":"Mass ejections","act.spots":"Starspot coverage","act.simRate":"simulation rate","act.shownAbove":"drawing only flares above {e} erg","every.none":"none","every.hour":"{n} per hour","every.day":"{n} per day","every.year":"{n} per year","every.once":"1 per {n} yr","clock.10min":"10 min/s","clock.1h":"1 hour/s","clock.6h":"6 hours/s","clock.1d":"1 day/s","zone.core":"core","zone.shell":"shell","zone.ejecta":"ejecta","ref.sun":"Sun today","ref.earth":"Earth","ref.20km":"20 km across","ref.orbit":({p:i})=>`${i} orbit`,"spt.ns":"neutron star","spt.bh":"black hole","spt.none":"none","spt.sn":"supernova","spt.blackdwarf":"D (black dwarf)","spt.he":"He star","spt.pn":"O(H) / PN nucleus","ph.flash":"Helium flash: core ignites, star settles","ph.rgbStrip":"Envelope lost: the helium core is being uncovered","ph.pncs":"Planetary nebula central star","ph.postagb":"Post-AGB: envelope gone, core being uncovered","ph.photodis":"Pair-instability collapse to a black hole","ph.failed":"Collapse to a black hole (failed supernova)","ph.pisn":"Pair-instability supernova","ph.ppisn":"Pulsational pair instability","ph.ecsn":"Electron-capture supernova","ph.ccsn":"Core-collapse supernova","ph.ms":"Main sequence: fusing hydrogen in the core","ph.hg.massive":"Hertzsprung gap: crossing to the supergiants","ph.hg":"Subgiant: hydrogen shell burning","ph.rgb":"Red giant branch","ph.rgbHot":"Red giant: hydrogen shell burning, helium core heating up","ph.chebSG":({hue:i})=>`Core helium burning ${i} supergiant`,"ph.chebClump":"Core helium burning (red clump / horizontal branch)","ph.cheb":"Core helium burning","ph.lateSG":({hue:i})=>`${i[0].toUpperCase()+i.slice(1)} supergiant: final burning stages`,"ph.eagb":"Early asymptotic giant branch","ph.sagb":"Super-AGB / supergiant: final burning stages","ph.tpagb":"Thermally pulsing asymptotic giant branch","ph.wr":"Wolf-Rayet star: stripped helium core","ph.wrShell":"Wolf-Rayet star: helium shell burning","ph.hewd":"Helium white dwarf, cooling","ph.cowd":"Carbon-oxygen white dwarf, cooling","ph.onewd":"Oxygen-neon white dwarf, cooling","ph.ns":"Neutron star","ph.bh":"Black hole","ph.none":"No remnant: the star was completely disrupted","hue.blue":"blue","hue.yellow":"yellow","hue.red":"red","ev.tams":"Core hydrogen exhausted","ev.tams.t":"The core has run out of hydrogen. Fusion moves to a shell around an inert helium core, which contracts while the envelope swells and cools.","ev.rgb":"Red giant branch","ev.rgb.t":"The envelope is now convective almost to the core. The hydrogen shell deposits helium ash onto a shrinking, degenerate core, and the star climbs in luminosity.","ev.rgbHot":"Red giant","ev.rgbHot.t":"The envelope has turned convective far down into the star. The helium core is too massive to become degenerate: it simply contracts and heats, and helium will ignite gently in about {dur}, at a core mass of {mign} M\u2609.","ev.heflash":"Helium flash","ev.heflash.t":"Helium ignites in a degenerate core. Pressure does not respond to the heating, so burning runs away for a few minutes inside the star; almost none of that energy reaches the surface. Over about a million years the core expands and the star settles, much fainter, into steady helium burning. (Settling time shown schematically.)","ev.heign":"Helium ignition","ev.heign.t":"The core is hot enough to fuse helium into carbon and oxygen. In a star this massive the core is not degenerate, so ignition is gentle.","ev.eagb":"Core helium exhausted","ev.eagb.t":"A carbon-oxygen core is left, surrounded by helium- and hydrogen-burning shells. The star expands again.","ev.tpagb":"Thermal pulses begin","ev.tpagb.t":"The thin helium shell now burns in flashes, one every ten thousand to a hundred thousand years, each briefly changing the brightness and size. A dense, dusty superwind starts stripping the envelope. (Pulse shape shown schematically.)","ev.stripped":"Envelope lost: Wolf-Rayet star","ev.stripped.t":"Winds have removed the entire hydrogen envelope. What remains is the hot, compact helium core, driving a fast, dense wind of its own.","ev.pn":"Envelope ejected","ev.pn.t":"The superwind has removed the last of the envelope, leaving a {m} M\u2609 core. As the core is uncovered it heats up and its ultraviolet light makes the ejected gas glow as a planetary nebula. (Crossing time and nebula shown schematically.)","ev.envlost":"Envelope lost","ev.envlost.t":"Mass loss has removed the envelope before helium could ignite, leaving a {m} M\u2609 helium white dwarf.","ev.pisn":"Pair-instability supernova","ev.pisn.t":"The {he} M\u2609 helium core is so hot that photons turn into electron-positron pairs, removing pressure support. The core collapses, oxygen ignites explosively, and the whole star is blown apart. Nothing is left.","ev.ppisn":"Pulsational pair instability, then collapse","ev.ppisn.t":"Pair production triggers violent pulses that throw off the outer layers without destroying the star. The remaining core then collapses into a black hole of about {m} M\u2609.","ev.photodis":"Pair-instability collapse","ev.photodis.t":"As in a pair-instability supernova, photons in the {he} M\u2609 helium core turn into electron-positron pairs and the core falls inward. But this core is too massive to be blown apart: the energy from explosive oxygen and silicon burning is used up breaking nuclei back into helium and free nucleons (photodisintegration), so nothing halts the collapse. The whole star becomes a black hole of about {m} M\u2609, with no supernova.","ev.direct":"Direct collapse","ev.direct.t":"The iron core collapses, but the explosion fails and almost all of the star falls back. It simply disappears, leaving a black hole of about {m} M\u2609.","ev.ecsn":"Electron-capture supernova","ev.ecsn.t":"Electrons are captured onto neon and magnesium in the degenerate core, removing its pressure support. It collapses to a neutron star of about {m} M\u2609.","ev.thermo":"Thermonuclear explosion","ev.thermo.t":"The degenerate carbon-oxygen core reached the Chandrasekhar mass and was disrupted.","ev.ccsn":"Core collapse","ev.ccsn.t":({ns:i,m:e,fb:t})=>`Fusion has built an iron core that can release no more energy. It collapses in under a second; the rebound and neutrino heating blow off the outer layers as a supernova, leaving a ${i?"neutron star":"black hole"} of about ${e} M\u2609${t?` after ${t} % of the ejecta falls back`:""}. (Light curve shown schematically.)`,"ev.cflame":"Carbon ignites off-centre","ev.cflame.t":"The carbon-oxygen core is degenerate and coolest at its centre, where neutrinos carry heat away, so carbon lights in a shell part-way out. A flash is followed by a flame that eats its way to the centre over some ten thousand years, turning the core into oxygen and neon. (Timing placed schematically; SSE only records the result.)","ev.carbon":"Carbon ignites in the core","ev.carbon.t":"Helium is gone from the core. It contracts until, near 800 million K, carbon nuclei fuse into neon and magnesium. From here on most of the energy escapes as neutrinos, so each fuel lasts far less time than the one before: about {dur} for carbon. The surface does not notice.","ev.neon":"Neon burning","ev.neon.t":"At about 1.5 billion K, photons break neon apart and the pieces build oxygen and magnesium. This lasts about {dur}.","ev.oxygen":"Oxygen burning","ev.oxygen.t":"At about 2 billion K oxygen fuses to silicon and sulphur, for about {dur}.","ev.silicon":"Silicon burning","ev.silicon.t":"At about 3.5 billion K silicon is rebuilt into iron-group nuclei in about {dur}. Iron cannot release energy by fusion: when the iron core reaches about 1.4 M\u2609 it collapses.","ev.universe":"13.8 billion years","ev.universe.t":"The star is now as old as the Universe is today. Everything after this point lies in the future: no star of this kind has yet been seen to reach it.","b.collapsing":"No energy source: the star is collapsing","b.photodis":"Explosive burning is absorbed by photodisintegration: the star is collapsing","b.ppisnO":"Explosive oxygen burning (pulses)","b.ppisnShock":"Shock interaction between ejected shells","b.pisnBurn":"Explosive oxygen and silicon burning","b.pisnBurn.n":"over within seconds; it unbound the star and made the \u2075\u2076Ni","b.ni":"Radioactive decay \u2075\u2076Ni \u2192 \u2075\u2076Co \u2192 \u2075\u2076Fe","b.ni.n":"powers the light curve; half-lives 6.1 and 77 days","b.shock":"Shock-deposited heat","b.shock.n":"dominates the first weeks","b.pisn.note":"Explosive oxygen and silicon burning unbound the star within seconds.","b.sn.note":"Fusion has stopped. The collapse released ~10\u2075\xB3 erg, 99 % of it as neutrinos.","stage.1":"Carbon burning","stage.2":"Neon burning","stage.3":"Oxygen burning","stage.4":"Silicon burning \u2192 iron core","stage.5":"Carbon burning (off-centre flame)","span.1":"centuries to millennia","span.2":"about a year","span.3":"months to years","span.4":"about a day to weeks","b.lasts":"lasts {span}; its energy leaves as neutrinos, not light","b.shellO":"Oxygen shell","b.shellNe":"Neon shell","b.shellC":"Carbon shell","b.shellHe":"Helium shell","b.shellH":"Hydrogen shell","b.heLight":"supplies the light leaving the surface","b.hLight":"with the helium shell, supplies the light leaving the surface","b.inCore":"{stage} in the core","b.onion":"Layered shells, heaviest fuel innermost. The surface is too far away to respond before the core collapses.","b.cflame":"Carbon burning: off-centre flash, then a flame moving inward","b.cflame.n":"turns the carbon-oxygen core into oxygen and neon; mostly neutrino-cooled","b.dormant":"dormant or weak","b.cflame.h":"Carbon burning in a degenerate core","b.pp":"Proton-proton chain","b.cno":"CNO cycle","b.ms.h":"Core hydrogen burning at about {tc} million K","b.fullyConv":"Fully convective: the whole star is fuel.","b.convCore":"The steep temperature dependence of the CNO cycle drives a convective core.","b.hCNO":"Hydrogen shell: CNO cycle","b.hPP":"Hydrogen shell: proton-proton chain","b.inertHe":"Inert helium core, contracting","b.inertHe.n":"gravitational contraction adds a few per cent","b.hShell.h":"Hydrogen shell burning","b.degHe":"Inert, degenerate helium core","b.degHe.n":"{mc} M\u2609 and growing; in this model helium ignites at {mign} M\u2609","b.degHe.n0":"{mc} M\u2609 and growing","b.hotHe":"Helium core, not degenerate: contracting and heating","b.hotHe.n":"{mc} M\u2609; hot enough for helium to ignite in about {dur}","b.3a":"Helium: triple-alpha \u2192 \xB9\xB2C","b.3aCO":"Helium: \xB9\xB2C(\u03B1,\u03B3)\xB9\u2076O and triple-alpha","b.flash.h":"Helium core flash, then steady helium burning","b.cheb.h":"Core helium burning","b.flash.note":"At the flash itself the core briefly released ~10\xB9\u2070 L\u2609, all absorbed in lifting its own degeneracy.","b.inertCO":"Inert carbon-oxygen core","b.toCign":"contracting towards carbon ignition","b.degenerate":"degenerate","b.heShell.h":"Helium shell burning","b.hResid":"Hydrogen shell (residual)","b.hResid.n":"burning out as the last of the envelope goes","b.resid.h":"Residual shell burning","b.he3a":"Helium shell: triple-alpha","b.degONe":"Degenerate oxygen-neon core","b.tpFlash.h":"Helium shell flash (thermal pulse)","b.tpQuiet.h":"Quiet hydrogen shell burning between pulses","b.tpAvg.h":"Double shell burning (averaged over pulses)","b.wr.h":"Core helium burning (hydrogen envelope lost)","b.co":"Carbon-oxygen core","b.contracting":"contracting","b.wdHeat":"Stored heat of the ions (no fusion)","b.wdHeat.n":"supported by electron degeneracy, it only cools","b.noNuc":"No nuclear burning","b.nsHeat":"Residual heat (no fusion)","b.nsHeat.n":"cools by neutrinos first, then by photons","b.noSource":"No energy source","b.nothing":"Nothing left","b.piNext":"What comes next: carbon burns only briefly. Then, as the core passes about a billion K on the way to oxygen ignition, photons turn into electron-positron pairs, pressure support fails and the core falls inward. (The timing of that last stretch is not modelled.)"},sl:{"doc.title":"Zvezda: pregledovalnik razvoja zvezd","setup.sub":"Spremljajte eno zvezdo skozi vse \u017Eivljenje, od glavne veje ni\u010Delne starosti do tistega, kar na koncu ostane.","setup.mass":"Za\u010Detna masa","setup.z":"Kovinskost Z","setup.rot":"Za\u010Detno vrtenje","setup.ofCrit":"kriti\u010Dne","setup.winds":"Zvezdni vetrovi","winds.vink":"Posodobljeni (Vink)","winds.hurley":"Izvirni SSE","winds.vink.title":"Hurley in sod. 2000 za hladne zvezde, vetrovi, ki jih poganjajo spektralne \u010Drte (Vink in sod. 2001), za vro\u010De zvezde, kot pri Belczynskem in sod. 2010","winds.hurley.title":"Izvirni predpis Hurleyja, Polsa in Touta 2000","setup.extrap":"Nad 100 M<sub>\u2609</sub> so formule SSE ekstrapolirane prek modelov, na katere so bile umerjene. Vse o tej zvezdi jemljite kot pribli\u017Eno.","setup.start":"Za\u010Dni","setup.fine":"Model razvoja: Hurley, Pols in Tout (2000). Povlecite za vrtenje, s kolescem ali dvema prstoma pove\u010Dajte, z dvojnim klikom ali dotikom ponastavite pogled.","tab.info":"Zvezda","tab.burn":"Energija","tab.act":"Aktivnost","sheet.toggle.title":"Zlo\u017Ei ali razgrni plo\u0161\u010Do","bar.fps.title":"Hitrost sli\u010Dic in poraba \u010Dasa (P)","perf.sim":"simulacija","perf.render":"izris (CPE)","perf.ui":"vmesnik","perf.other":"prosto / brskalnik","perf.gpu":"GPE","perf.gpuNA":"ni na voljo","perf.track":"sled: {n} to\u010Dk, izra\u010Dunana v {ms} ms","setup.lang":"Jezik","preset.sun":"Sonce","preset.reddwarf":"Rde\u010Da pritlikavka","preset.sirius":"Podobna Siriusu","preset.betelgeuse":"Predhodnica Betelgeze","preset.vms":"Zelo masivna, revna s kovinami","zams.radius":"Polmer","zams.lum":"Izsev","zams.teff":"Povr\u0161inska temperatura","zams.spt":"Spektralni tip","zams.vcrit":"Kriti\u010Dna hitrost","zams.tms":"Doba na glavni veji","clock.speed":"hitrost","clock.exposure":"osvetlitev","clock.width":"\u0161irina pogleda","info.mass":"Masa","info.radius":"Polmer","info.lum":"Izsev","info.teff":"Temperatura","info.spt":"Spektralni tip","info.rot":"Vrtenje","info.mdot":"Izguba mase","burn.title":"Viri energije","burn.fine":"Ocenjeni dele\u017Ei trenutno spro\u0161\u010Dene energije.","act.title":"Magnetna aktivnost","act.drawnAt":"Dogodki prikazani pri","act.clock.title":"Zvezdni \u010Das na sekundo resni\u010Dnega \u010Dasa za izbruhe in izmete. Kliknite za spremembo.","end.title":"Konec simulacije","bar.pause":"Premor","bar.resume":"Nadaljuj","bar.pause.title":"Premor / nadaljevanje (preslednica)","bar.slower.title":"Po\u010Dasneje (-)","bar.faster.title":"Hitreje (+)","bar.auto":"Samodejni tempo","bar.auto.title":"Samodejni tempo: vsaka faza traja dovolj dolgo za ogled (A)","bar.frame":"Samodejni okvir","bar.frame.title":"Zvezda ostane v okvirju, ko se ve\u010Da in manj\u0161a (F)","bar.refs":"Merilo","bar.refs.title":"Primerjave velikosti: Sonce, Zemlja, tirnice planetov (R)","bar.act":"Aktivnost","bar.act.title":"Pege, izbruhi, koronski izmeti snovi in protuberance (M)","bar.hide":"Skrij","bar.hide.title":"Skrij prekrivni sloj (H)","bar.setup":"Nova zvezda","bar.setup.title":"Nazaj na nastavitve","bar.lang.title":"Jezik: English / sloven\u0161\u010Dina (L)",unhide:"Poka\u017Ei sloj","unhide.title":"Poka\u017Ei prekrivni sloj (H)","bar.autoMult":"samodejno \xD7 {m}","fatal.physics":"Napaka fizikalnega modula: ","fatal.webgl":"Ta pregledovalnik potrebuje WebGL 2.","u.gyr":"mrd. let","u.myr":"mio. let","u.kyr":"tiso\u010D let","u.yr":"let","r.gyr":"mrd. let/s","r.myr":"mio. let/s","r.kyr":"tiso\u010D let/s","r.yr":"let/s","r.day":"dni/s","r.hour":"ur/s","r.s":"s/s","len.ly":"sv. l.","len.au":"a. e.","per.yr":"let","per.d":"d","mdot.unit":"M\u2609/leto","hud.paused":"premor \xB7 ","hud.ev":"{ev} EV glede na Sonce","hud.evShort":"{ev} EV","hud.notModelled":"ni modelirano","badge.extrap":"nad 100 M\u2609: ekstrapolirano","badge.schematic":"shematski odsek","badge.pulseFast":"toplotni utrip {n} (prehitro za prikaz posameznih)","badge.pulse":"toplotni utrip {n} \xB7 shematsko","badge.spin":"prikaz vrtenja omejen","badge.crit":"pri kriti\u010Dnem vrtenju","badge.universe":"starej\u0161a od Vesolja","hr.x":"povr\u0161inska temperatura (K)","hr.y":"izsev (L\u2609)","end.none":"Od zvezde ni ostalo ni\u010D; njena snov se je vrnila v vesolje.","end.bh":"Ostala je \u010Drna luknja z maso {m} M\u2609. Njena senca meri {d} km; zvezde v ozadju se ukrivljajo okoli nje. Ni\u010D se ne bo ve\u010D spremenilo.","end.ns":"Ostala je nevtronska zvezda z maso {m} M\u2609 in premerom okoli 20 km, ki se bo \u0161e naprej ohlajala.","end.wd":"Ostala je bela pritlikavka z maso {m} M\u2609. Ohladila se je pod {T} K in ne sveti ve\u010D v vidni svetlobi: \u010Drna pritlikavka. Ni\u010D se ne bo ve\u010D spremenilo.","act.none.remnant":"Za ostanke in eksplozije ni modelirana.","act.none.radiative":"Je ni: brez zunanje konvektivne plasti ni dinama, ki bi ustvarjal pege ali izbruhe.","act.none.slow":"Zanemarljiva: zvezda se vrti prepo\u010Dasi, da bi poganjala dinamo.","act.rossby":"Rossbyjevo \u0161tevilo","act.saturated":" (nasi\u010Deno)","act.xray":"Rentgenski izsev L<sub>X</sub>/L","act.flares32":"Izbruhi nad 10\xB3\xB2 erg","act.flares30":"Izbruhi nad 10\xB3\u2070 erg","act.cme":"Koronski izmeti","act.spots":"Pokritost s pegami","act.simRate":"hitrosti simulacije","act.shownAbove":"prikazani so le izbruhi nad {e} erg","every.none":"jih ni","every.hour":"{n} na uro","every.day":"{n} na dan","every.year":"{n} na leto","every.once":"1 na {n} let","clock.10min":"10 min/s","clock.1h":"1 h/s","clock.6h":"6 h/s","clock.1d":"1 dan/s","zone.core":"jedro","zone.shell":"lupina","zone.ejecta":"izmet","ref.sun":"Sonce danes","ref.earth":"Zemlja","ref.20km":"premer 20 km","ref.orbit":({p:i})=>`tirnica ${H_[i]||i}`,"spt.ns":"nevtronska zvezda","spt.bh":"\u010Drna luknja","spt.none":"brez","spt.sn":"supernova","spt.blackdwarf":"D (\u010Drna pritlikavka)","spt.he":"helijeva zvezda","spt.pn":"O(H) / jedro PM","ph.flash":"Helijev blisk: jedro se v\u017Ege, zvezda se umiri","ph.rgbStrip":"Ovojnica izgubljena: helijevo jedro se razkriva","ph.pncs":"Osrednja zvezda planetarne meglice","ph.postagb":"Po AGB: ovojnice ni ve\u010D, jedro se razkriva","ph.photodis":"Sesedanje v \u010Drno luknjo zaradi parne nestabilnosti","ph.failed":"Sesedanje v \u010Drno luknjo (spodletela supernova)","ph.pisn":"Supernova parne nestabilnosti","ph.ppisn":"Utripajo\u010Da parna nestabilnost","ph.ecsn":"Supernova z zajetjem elektronov","ph.ccsn":"Supernova s sesedanjem jedra","ph.ms":"Glavna veja: zlivanje vodika v jedru","ph.hg.massive":"Hertzsprungova vrzel: prehod med nadorjakinje","ph.hg":"Podorjakinja: gorenje vodika v lupini","ph.rgb":"Veja rde\u010Dih orjakinj","ph.rgbHot":"Rde\u010Da orjakinja: gorenje vodika v lupini, helijevo jedro se segreva","ph.chebSG":({hue:i})=>`${ja[i][0].toUpperCase()+ja[i].slice(1)} nadorjakinja z gorenjem helija v jedru`,"ph.chebClump":"Gorenje helija v jedru (rde\u010Da gru\u010Da / vodoravna veja)","ph.cheb":"Gorenje helija v jedru","ph.lateSG":({hue:i})=>`${ja[i][0].toUpperCase()+ja[i].slice(1)} nadorjakinja: zadnje stopnje gorenja`,"ph.eagb":"Zgodnja asimptotska veja orjakinj","ph.sagb":"Super-AGB / nadorjakinja: zadnje stopnje gorenja","ph.tpagb":"Toplotno utripajo\u010Da asimptotska veja orjakinj","ph.wr":"Wolf-Rayetova zvezda: razgaljeno helijevo jedro","ph.wrShell":"Wolf-Rayetova zvezda: gorenje helija v lupini","ph.hewd":"Helijeva bela pritlikavka, ohlaja se","ph.cowd":"Ogljikovo-kisikova bela pritlikavka, ohlaja se","ph.onewd":"Kisikovo-neonska bela pritlikavka, ohlaja se","ph.ns":"Nevtronska zvezda","ph.bh":"\u010Crna luknja","ph.none":"Brez ostanka: zvezda je bila povsem raznesena","ev.tams":"Vodik v jedru je porabljen","ev.tams.t":"Jedru je zmanjkalo vodika. Zlivanje se preseli v lupino okoli nedejavnega helijevega jedra, ki se kr\u010Di, medtem ko se ovojnica napihuje in ohlaja.","ev.rgb":"Veja rde\u010Dih orjakinj","ev.rgb.t":"Ovojnica je zdaj konvektivna skoraj do jedra. Vodikova lupina odlaga helijev pepel na kr\u010De\u010De se, degenerirano jedro, zvezda pa postaja vse svetlej\u0161a.","ev.rgbHot":"Rde\u010Da orjakinja","ev.rgbHot.t":"Ovojnica je postala konvektivna globoko v notranjost zvezde. Helijevo jedro je premasivno, da bi postalo degenerirano: preprosto se kr\u010Di in segreva, helij pa se bo mehko v\u017Egal \u010Dez pribli\u017Eno {dur}, ko bo jedro imelo maso {mign} M\u2609.","ev.heflash":"Helijev blisk","ev.heflash.t":"Helij se v\u017Ege v degeneriranem jedru. Tlak se na segrevanje ne odzove, zato gorenje v notranjosti zvezde za nekaj minut uide izpod nadzora; do povr\u0161ja ne pride skoraj ni\u010D te energije. V pribli\u017Eno milijonu let se jedro raz\u0161iri in zvezda se, precej \u0161ibkej\u0161a, umiri v enakomernem gorenju helija. (\u010Cas umirjanja je prikazan shematsko.)","ev.heign":"V\u017Eig helija","ev.heign.t":"Jedro je dovolj vro\u010De, da zliva helij v ogljik in kisik. Pri tako masivni zvezdi jedro ni degenerirano, zato je v\u017Eig mehak.","ev.eagb":"Helij v jedru je porabljen","ev.eagb.t":"Ostane ogljikovo-kisikovo jedro, obdano z lupinama, v katerih gorita helij in vodik. Zvezda se spet napihne.","ev.tpagb":"Za\u010Detek toplotnih utripov","ev.tpagb.t":"Tanka helijeva lupina zdaj gori v bliskih, enkrat na deset do sto tiso\u010D let, in vsak blisk za kratek \u010Das spremeni svetlost in velikost zvezde. Gost, pra\u0161en superveter za\u010Dne odna\u0161ati ovojnico. (Oblika utripa je prikazana shematsko.)","ev.stripped":"Ovojnica izgubljena: Wolf-Rayetova zvezda","ev.stripped.t":"Vetrovi so odnesli vso vodikovo ovojnico. Ostalo je vro\u010De, zgo\u0161\u010Deno helijevo jedro, ki poganja lasten hiter in gost veter.","ev.pn":"Ovojnica odvr\u017Eena","ev.pn.t":"Superveter je odnesel \u0161e zadnji del ovojnice in pustil jedro z maso {m} M\u2609. Ko se jedro razkriva, se segreva, njegova ultravijoli\u010Dna svetloba pa vzbudi odvr\u017Eeni plin, da za\u017Eari kot planetarna meglica. (\u010Cas prehoda in meglica sta prikazana shematsko.)","ev.envlost":"Ovojnica izgubljena","ev.envlost.t":"Izguba mase je odnesla ovojnico, preden bi se lahko v\u017Egal helij, in pustila helijevo belo pritlikavko z maso {m} M\u2609.","ev.pisn":"Supernova parne nestabilnosti","ev.pisn.t":"Helijevo jedro z maso {he} M\u2609 je tako vro\u010De, da se fotoni spreminjajo v pare elektronov in pozitronov, kar mu odvzame tla\u010Dno oporo. Jedro se sesede, kisik eksplozivno zagori in vsa zvezda se razleti. Ne ostane ni\u010D.","ev.ppisn":"Utripajo\u010Da parna nestabilnost, nato sesedanje","ev.ppisn.t":"Nastajanje parov spro\u017Ei silovite utripe, ki odvr\u017Eejo zunanje plasti, ne da bi uni\u010Dili zvezdo. Preostalo jedro se nato sesede v \u010Drno luknjo z maso okoli {m} M\u2609.","ev.photodis":"Sesedanje zaradi parne nestabilnosti","ev.photodis.t":"Kot pri supernovi parne nestabilnosti se fotoni v helijevem jedru z maso {he} M\u2609 spreminjajo v pare elektronov in pozitronov in jedro pade navznoter. A to jedro je premasivno, da bi ga razneslo: energija eksplozivnega gorenja kisika in silicija se porabi za razbijanje jeder nazaj v helij in proste nukleone (fotodezintegracija), zato sesedanja ni\u010D ne ustavi. Vsa zvezda postane \u010Drna luknja z maso okoli {m} M\u2609, brez supernove.","ev.direct":"Neposredno sesedanje","ev.direct.t":"\u017Delezno jedro se sesede, a eksplozija spodleti in skoraj vsa zvezda pade nazaj. Preprosto izgine in pusti \u010Drno luknjo z maso okoli {m} M\u2609.","ev.ecsn":"Supernova z zajetjem elektronov","ev.ecsn.t":"Neon in magnezij v degeneriranem jedru zajemata elektrone, kar jedru odvzame tla\u010Dno oporo. Sesede se v nevtronsko zvezdo z maso okoli {m} M\u2609.","ev.thermo":"Termonuklearna eksplozija","ev.thermo.t":"Degenerirano ogljikovo-kisikovo jedro je doseglo Chandrasekharjevo maso in se razletelo.","ev.ccsn":"Sesedanje jedra","ev.ccsn.t":({ns:i,m:e,fb:t})=>`Zlivanje je ustvarilo \u017Eelezno jedro, ki ne more sprostiti ve\u010D energije. V manj kot sekundi se sesede; odboj in segrevanje z nevtrini odpihneta zunanje plasti kot supernovo${t?`, potem ko ${t} % izvr\u017Eene snovi pade nazaj, pa ostane`:" in ostane"} ${i?"nevtronska zvezda":"\u010Drna luknja"} z maso okoli ${e} M\u2609. (Svetlobna krivulja je prikazana shematsko.)`,"ev.cflame":"Ogljik se v\u017Ege zunaj sredi\u0161\u010Da","ev.cflame.t":"Ogljikovo-kisikovo jedro je degenerirano in v sredi\u0161\u010Du najhladnej\u0161e, ker tam nevtrini odna\u0161ajo toploto, zato se ogljik v\u017Ege v lupini nekoliko stran od sredi\u0161\u010Da. Bliskom sledi plamen, ki si v pribli\u017Eno deset tiso\u010D letih utre pot do sredi\u0161\u010Da in spremeni jedro v kisik in neon. (\u010Casovna umestitev je shematska; SSE bele\u017Ei le izid.)","ev.carbon":"Ogljik se v\u017Ege v jedru","ev.carbon.t":"Helija v jedru ni ve\u010D. Jedro se kr\u010Di, dokler pri pribli\u017Eno 800 milijonih K ogljikova jedra ne za\u010Dnejo zlivati v neon in magnezij. Odslej ve\u010Dina energije uide z nevtrini, zato vsako gorivo zdr\u017Ei veliko manj \u010Dasa kot prej\u0161nje: ogljik pribli\u017Eno {dur}. Povr\u0161je tega ne opazi.","ev.neon":"Gorenje neona","ev.neon.t":"Pri pribli\u017Eno 1,5 milijarde K fotoni razbijajo neon, iz delcev pa nastajata kisik in magnezij. To traja pribli\u017Eno {dur}.","ev.oxygen":"Gorenje kisika","ev.oxygen.t":"Pri pribli\u017Eno 2 milijardah K se kisik zliva v silicij in \u017Eveplo; to traja pribli\u017Eno {dur}.","ev.silicon":"Gorenje silicija","ev.silicon.t":"Pri pribli\u017Eno 3,5 milijarde K se silicij predela v jedra \u017Eelezove skupine; to traja pribli\u017Eno {dur}. \u017Delezo z zlivanjem ne more sprostiti energije: ko \u017Eelezno jedro dose\u017Ee okoli 1,4 M\u2609, se sesede.","ev.universe":"13,8 milijarde let","ev.universe.t":"Zvezda je zdaj stara toliko kot Vesolje danes. Vse, kar sledi, le\u017Ei v prihodnosti: nobena zvezda te vrste tega \u0161e ni dosegla.","b.collapsing":"Ni vira energije: zvezda se seseda","b.photodis":"Energijo eksplozivnega gorenja posrka fotodezintegracija: zvezda se seseda","b.ppisnO":"Eksplozivno gorenje kisika (utripi)","b.ppisnShock":"Trki med odvr\u017Eenimi lupinami","b.pisnBurn":"Eksplozivno gorenje kisika in silicija","b.pisnBurn.n":"kon\u010Dano v nekaj sekundah; razneslo je zvezdo in ustvarilo \u2075\u2076Ni","b.ni":"Radioaktivni razpad \u2075\u2076Ni \u2192 \u2075\u2076Co \u2192 \u2075\u2076Fe","b.ni.n":"poganja svetlobno krivuljo; razpolovna \u010Dasa 6,1 in 77 dni","b.shock":"Toplota udarnega vala","b.shock.n":"prevladuje v prvih tednih","b.pisn.note":"Eksplozivno gorenje kisika in silicija je v nekaj sekundah razneslo zvezdo.","b.sn.note":"Zlivanje se je ustavilo. Sesedanje je sprostilo ~10\u2075\xB3 erg, 99 % v obliki nevtrinov.","stage.1":"Gorenje ogljika","stage.2":"Gorenje neona","stage.3":"Gorenje kisika","stage.4":"Gorenje silicija \u2192 \u017Eelezno jedro","stage.5":"Gorenje ogljika (plamen zunaj sredi\u0161\u010Da)","span.1":"od stoletij do tiso\u010Dletij","span.2":"pribli\u017Eno eno leto","span.3":"od mesecev do let","span.4":"od enega dneva do nekaj tednov","b.lasts":"traja {span}; energija odide z nevtrini, ne s svetlobo","b.shellO":"Kisikova lupina","b.shellNe":"Neonska lupina","b.shellC":"Ogljikova lupina","b.shellHe":"Helijeva lupina","b.shellH":"Vodikova lupina","b.heLight":"daje svetlobo, ki zapu\u0161\u010Da povr\u0161je","b.hLight":"skupaj s helijevo lupino daje svetlobo, ki zapu\u0161\u010Da povr\u0161je","b.inCore":"{stage} v jedru","b.onion":"Plastovite lupine, najte\u017Eje gorivo najgloblje. Povr\u0161je je predale\u010D, da bi se odzvalo, preden se jedro sesede.","b.cflame":"Gorenje ogljika: blisk zunaj sredi\u0161\u010Da, nato plamen, ki napreduje navznoter","b.cflame.n":"spremeni ogljikovo-kisikovo jedro v kisik in neon; ohlaja se ve\u010Dinoma z nevtrini","b.dormant":"miruje ali je \u0161ibka","b.cflame.h":"Gorenje ogljika v degeneriranem jedru","b.pp":"Veriga proton-proton","b.cno":"Cikel CNO","b.ms.h":"Gorenje vodika v jedru pri pribli\u017Eno {tc} milijona K","b.fullyConv":"Povsem konvektivna: gorivo je vsa zvezda.","b.convCore":"Strma temperaturna odvisnost cikla CNO ustvari konvektivno jedro.","b.hCNO":"Vodikova lupina: cikel CNO","b.hPP":"Vodikova lupina: veriga proton-proton","b.inertHe":"Nedejavno helijevo jedro, ki se kr\u010Di","b.inertHe.n":"gravitacijsko kr\u010Denje prispeva nekaj odstotkov","b.hShell.h":"Gorenje vodika v lupini","b.degHe":"Nedejavno, degenerirano helijevo jedro","b.degHe.n":"{mc} M\u2609 in raste; v tem modelu se helij v\u017Ege pri {mign} M\u2609","b.degHe.n0":"{mc} M\u2609 in raste","b.hotHe":"Helijevo jedro, ki ni degenerirano: kr\u010Di se in segreva","b.hotHe.n":"{mc} M\u2609; helij se bo v\u017Egal \u010Dez pribli\u017Eno {dur}","b.3a":"Helij: trojni alfa \u2192 \xB9\xB2C","b.3aCO":"Helij: \xB9\xB2C(\u03B1,\u03B3)\xB9\u2076O in trojni alfa","b.flash.h":"Helijev blisk v jedru, nato enakomerno gorenje helija","b.cheb.h":"Gorenje helija v jedru","b.flash.note":"V samem blisku je jedro za kratek \u010Das spro\u0161\u010Dalo ~10\xB9\u2070 L\u2609, a se je vse porabilo za odpravo njegove degeneracije.","b.inertCO":"Nedejavno ogljikovo-kisikovo jedro","b.toCign":"kr\u010Di se proti v\u017Eigu ogljika","b.degenerate":"degenerirano","b.heShell.h":"Gorenje helija v lupini","b.hResid":"Vodikova lupina (preostanek)","b.hResid.n":"dogoreva, ko izginja zadnji del ovojnice","b.resid.h":"Dogorevanje v lupini","b.he3a":"Helijeva lupina: trojni alfa","b.degONe":"Degenerirano kisikovo-neonsko jedro","b.tpFlash.h":"Blisk helijeve lupine (toplotni utrip)","b.tpQuiet.h":"Mirno gorenje vodikove lupine med utripi","b.tpAvg.h":"Gorenje v dveh lupinah (povpre\u010Dje \u010Dez utripe)","b.wr.h":"Gorenje helija v jedru (vodikova ovojnica izgubljena)","b.co":"Ogljikovo-kisikovo jedro","b.contracting":"kr\u010Di se","b.wdHeat":"Shranjena toplota ionov (brez zlivanja)","b.wdHeat.n":"dr\u017Ei jo degeneracija elektronov, le \u0161e se ohlaja","b.noNuc":"Brez jedrskega gorenja","b.nsHeat":"Preostala toplota (brez zlivanja)","b.nsHeat.n":"ohlaja se najprej z nevtrini, nato s fotoni","b.noSource":"Brez vira energije","b.nothing":"Ni ostalo ni\u010D","b.piNext":"Kaj sledi: ogljik gori le kratek \u010Das. Ko jedro na poti do v\u017Eiga kisika prese\u017Ee pribli\u017Eno milijardo K, se fotoni za\u010Dnejo spreminjati v pare elektronov in pozitronov, tla\u010Dna opora popusti in jedro pade navznoter. (\u010Casovni potek tega zadnjega dela ni modeliran.)"}};var V_=[[.1,4.4],[.2,6],[.3,7.5],[.5,9.3],[.8,11.9],[1,13.7],[1.25,16],[1.5,18.2],[2,21],[3,24],[5,27.5],[10,31.5],[20,35],[50,39.5],[100,42.5],[300,46]];function nd(i){let e=V_;if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=Math.log(i/e[t-1][0])/Math.log(e[t][0]/e[t-1][0]);return e[t-1][1]*(e[t][1]/e[t-1][1])**n}return e[e.length-1][1]}var wc=null;function G_(){if(wc)return wc;let i=[],e=[],t=1e-4,n=1,s=0,r=.005,o=(l,c,a)=>[a,-(Math.max(c,0)**3)-2*a/l];for(;n>.02&&t<7;){e.push(t),i.push(n);let l=o(t,n,s),c=o(t+r/2,n+r/2*l[0],s+r/2*l[1]),a=o(t+r/2,n+r/2*c[0],s+r/2*c[1]),h=o(t+r,n+r*a[0],s+r*a[1]);n+=r/6*(l[0]+2*c[0]+2*a[0]+h[0]),s+=r/6*(l[1]+2*c[1]+2*a[1]+h[1]),t+=r}return wc={xi:e,th:i}}function rd(i){let{xi:e,th:t}=G_(),n=0,s=0;for(let r=0;r<e.length;r++){let o=i*.001*t[r],l=Math.cbrt(o),c=t[r]**6*e[r]*e[r]/(l*l);n+=c*Math.exp(-3.381/l),s+=c*Math.exp(-15.231/l)}return s/n}var W_=.01/.99/rd(15.6);function id(i,e,t=.7){let n=W_*rd(i)*(e/.02)*(.7/t);return n/(1+n)}var Ec={m:[15,25],C:[2030,522],Ne:[.73,.89],O:[2.6,.4],Si:[18/365.25,.73/365.25]},Tc=i=>I("stage."+i);function Xa(i){if(i._heIgn)return i._heIgn;let e=i.cols.kw,t=0;for(;t<i.n&&e[t]!==4&&e[t]!==7;)t++;return i._heIgn=t<i.n?{t:i.cols.t[t],mc:i.cols.mc[t],degenerate:i.events.some(n=>n.type==="heflash")}:null}var sd=i=>I("span."+i);function Ac(i){let e=Math.min(1,Math.max(0,(i-15)/10)),t=l=>Ec[l][0]*(Ec[l][1]/Ec[l][0])**e,n=t("Si"),s=n+t("O"),r=s+t("Ne");return{start:[1/0,r+t("C"),r,s,n],dur:[0,t("C"),t("Ne"),t("O"),t("Si")]}}function ad(i,e){let t=Ac(i).start;for(let n=4;n>=1;n--)if(e<t[n])return n;return 0}function od(i,e){let t=e.params.z,n=e.zpars[11],s={sources:[],note:""},r=(u,d,p,x)=>s.sources.push({zone:u,name:d,frac:p,note:x}),o=i.kw,l=e.summary.kwRem>=12,c=i.stage>0?[Tc(i.stage),sd(i.stage)]:null;if(i.ph===dt){let u=e.info.transient?.kind;return u==="failed"?(r("",e.info.fate==="photodis"?I("b.photodis"):I("b.collapsing"),null),s):u==="PPISN"?(r("core",I("b.ppisnO"),null),r("ejecta",I("b.ppisnShock"),null),s):(u==="PISN"&&r("core",I("b.pisnBurn"),null,I("b.pisnBurn.n")),r("ejecta",I("b.ni"),null,I("b.ni.n")),r("ejecta",I("b.shock"),null,I("b.shock.n")),s.note=u==="PISN"?I("b.pisn.note"):I("b.sn.note"),s)}let a=o<=6;if(i.stage>=1&&i.stage<=4)return r("core",Tc(i.stage),null,I("b.lasts",{span:sd(i.stage)})),i.stage>=4&&r("shell",I("b.shellO"),null),i.stage>=3&&r("shell",I("b.shellNe"),null),i.stage>=2&&r("shell",I("b.shellC"),null),r("shell",I("b.shellHe"),null,a?"":I("b.heLight")),a&&r("shell",I("b.shellH"),null,I("b.hLight")),s.headline=I("b.inCore",{stage:Tc(i.stage)}),s.note=I("b.onion"),s;if(i.stage===5)return r("core",I("b.cflame"),null,I("b.cflame.n")),r("shell",I("b.shellHe"),1),r("shell",I("b.shellH"),null,I("b.dormant")),s.headline=I("b.cflame.h"),s;if(o<=1){let u=10**e.cols.logl[0],d=nd(e.params.mass)*(i.l/u)**.4,p=id(d,t,n);r("core",I("b.pp"),1-p),r("core",I("b.cno"),p),s.headline=I("b.ms.h",{tc:bt(d.toFixed(1))}),s.note=e.params.mass<.35?I("b.fullyConv"):p>.5?I("b.convCore"):"",s.tc=d}else if(o===2){let u=id(Math.max(20,nd(e.params.mass)*1.25),t,n);r("shell",I("b.hCNO"),u),r("shell",I("b.hPP"),1-u),r("core",I("b.inertHe"),null,I("b.inertHe.n")),s.headline=I("b.hShell.h")}else if(o===3){r("shell",I("b.hCNO"),1);let u=Xa(e);u&&!u.degenerate?r("core",I("b.hotHe"),null,I("b.hotHe.n",{mc:bt(i.mc.toFixed(2)),dur:wr(Math.max(u.t-i.t,1))})):r("core",I("b.degHe"),null,i.mc?I(u?"b.degHe.n":"b.degHe.n0",{mc:bt(i.mc.toFixed(2)),mign:u?bt(u.mc.toFixed(2)):""}):""),s.headline=I("b.hShell.h")}else if(o===4){let u=Math.max(0,.85-.08*i.mc),d=xr(Math.max(i.mc,.33))*(1+.45*i.tau+u*i.tau*i.tau),p=Math.min(.97,Math.max(.03,d/i.l));r("core",i.tau<.6?I("b.3a"):I("b.3aCO"),p),r("shell",I("b.hCNO"),1-p),s.headline=i.ph===mi?I("b.flash.h"):I("b.cheb.h"),i.ph===mi&&(s.note=I("b.flash.note"))}else if(o===5)r("shell",I("b.shellHe"),1),r("shell",I("b.shellH"),null,I("b.dormant")),c?(r("core",c[0],null,I("b.lasts",{span:c[1]})),s.headline=I("b.inCore",{stage:c[0]})):(r("core",I("b.inertCO"),null,l?I("b.toCign"):I("b.degenerate")),s.headline=I("b.heShell.h"));else if(o===6){if(i.ph===Nn)return r("shell",I("b.hResid"),1,I("b.hResid.n")),s.headline=I("b.resid.h"),s;let u=i.pulseVis??1,d=i.pulsePhase<.2,p=u>.5?d?.9:.03:.1;r("shell",I("b.hCNO"),1-p),r("shell",I("b.he3a"),p),r("core",l?I("b.degONe"):I("b.inertCO"),null),s.headline=u>.5?d?I("b.tpFlash.h"):I("b.tpQuiet.h"):I("b.tpAvg.h")}else o===7?(r("core",i.tau<.6?I("b.3a"):I("b.3aCO"),1),s.headline=I("b.wr.h")):o===8||o===9?(r("shell",I("b.shellHe"),1),c?(r("core",c[0],null,I("b.lasts",{span:c[1]})),s.headline=I("b.inCore",{stage:c[0]})):(r("core",I("b.co"),null,I("b.contracting")),s.headline=I("b.heShell.h"))):o<=12?(r("",I("b.wdHeat"),1,I("b.wdHeat.n")),s.headline=I("b.noNuc")):o===13?(r("",I("b.nsHeat"),1,I("b.nsHeat.n")),s.headline=I("b.noNuc")):s.headline=o===14?I("b.noSource"):I("b.nothing");let h=e.info.fate;return o>=4&&o<=9&&(h==="PISN"||h==="PPISN"||h==="photodis")&&(s.note=I("b.piNext")),s}var Vi=(i,e,t,n)=>{let s=(i-e)/(i<e?t:n);return Math.exp(-.5*s*s)},j_=i=>1.056*Vi(i,599.8,37.9,31)+.362*Vi(i,442,16,26.7)-.065*Vi(i,501.1,20.4,26.2),X_=i=>.821*Vi(i,568.8,46.9,40.5)+.286*Vi(i,530.9,16.3,31.1),q_=i=>1.217*Vi(i,437,11.8,36)+.681*Vi(i,459,26,13.8),Y_=1438776877e-2;function ld(i){let e=0,t=0,n=0;for(let s=380;s<=780;s+=2){let r=1e15/(s**5*Math.expm1(Y_/(s*i)));e+=r*j_(s),t+=r*X_(s),n+=r*q_(s)}return[e,t,n]}function $_([i,e,t]){return[3.2404542*i-1.5371385*e-.4985314*t,-.969266*i+1.8760108*e+.041556*t,.0556434*i-.2040259*e+1.0572252*t]}var Z_=ld(5772)[1];function Tn(i){let e=ld(i),t=$_(e),n=Math.min(...t);if(n<0){let r=e[1],o=r/(r-n);t=t.map(l=>r+(l-r)*o)}let s=Math.max(...t);return{rgb:t.map(r=>Math.max(0,r/s)),brightness:e[1]/Z_}}var K_=i=>i<=.0031308?12.92*i:1.055*i**(1/2.4)-.055;function Cc(i){let{rgb:e}=Tn(i);return`rgb(${e.map(t=>Math.round(255*K_(t))).join(",")})`}var Er=800,Fs=4e5;function cd(i=512){let e=new Float32Array(i*4);for(let t=0;t<i;t++){let n=Er*(Fs/Er)**(t/(i-1)),s=Tn(n);e[4*t]=s.rgb[0],e[4*t+1]=s.rgb[1],e[4*t+2]=s.rgb[2],e[4*t+3]=Math.log10(Math.max(s.brightness,1e-30))}return e}var hd=3828e30,qa=.13,Rc=10**-3.13,J_=1.49,ud=Rc*(1.75/qa)**-2.7,Q_=ud*hd,ex=.6,ks=1e36;function tx(i){let e=i.menvf*i.m,t=Math.min(1,i.fconv)*i.r;return!(e>1e-7)||!(t>0)||!(i.l>0)?0:.4311*Math.cbrt(e*t*(i.r-.5*t)/(3*i.l))*365.25}function dd(i){return 600*(i/1e32)**.39}function Pc(i){return Math.min(1,Math.max(0,.2+.35*(Math.log10(i)-29.5)))}function fd(i){let e={active:!1,rossby:1/0,tauConv:0,rx:0,lx:0,flareRate:()=>0,cmePerDay:0,spotFraction:0,saturated:!1};if(i.kw>=10||i.ph===3)return e;let t=tx(i);if(!t||!Number.isFinite(i.period)||i.teff>8e3)return e;let n=Math.min(1,i.menvf/2e-4),s=J_*i.period/t,r=(s<qa?Rc:Rc*(s/qa)**-2.7)*n,o=r*i.l*hd,l=ex*o/Q_,c=h=>h>=ks?0:l*(1e32/h-1e32/ks),a=0;for(let h=28;h<36;h+=.1)a+=Pc(10**(h+.05))*(c(10**h)-c(10**(h+.1)));return{active:r>1e-9,rossby:s,tauConv:t,rx:r,lx:o,flareRate:c,cmePerDay:a/365.25,spotFraction:Math.min(.3,.001*(r/ud)**.75),saturated:s<qa}}function pd(i){return i<.02?1+.5*(i/.02):i<.06?1.5-.95*((i-.02)/.04):i<.2?.55:i<.5?.55+.45*((i-.2)/.3):1}var nx=2e4,ix=.02,Ic=i=>Math.log10(i/ix),an=695700,Gi=215.032,sx=["t","m","logl","logr","mc","kw","ph","mdot","om","w","fconv","menvf","pulse","tau","mcCO","stage"];function md(i){let e=ed(i),t=e.summary.kwRem>=13&&(e.info.fate==="CCSN"||e.info.fate==="direct"),n=(l,c,a)=>{let h=e.pts.slice(0,l),u=e.pts.slice(l),d=[];for(let x of c){if(x<=h[0].t||x>=a)continue;let _=h.length-1;for(;_>0&&h[_].t>x;)_--;let m=h[_],f=h[Math.min(_+1,h.length-1)],g=f.t>m.t?Math.min(1,(x-m.t)/(f.t-m.t)):0,v={...m,t:x};for(let M of["m","mc","mdot","om","w","fconv","menvf","pulse","mcCO"])v[M]=m[M]+(f[M]-m[M])*g;v.l=m.l*(f.l/m.l)**g,v.r=m.r*(f.r/m.r)**g,d.push(v)}let p=h.concat(d).sort((x,_)=>x.t-_.t);return e.pts=p.concat(u),p};if(t){let l=e.summary.tEnd,c=Ac(i.mass),a=e.pts.findIndex(d=>d.ph===dt||d.kw>=13);a<0&&(a=e.pts.length);let h=e.pts.slice(0,a),u=c.start.slice(1).map(d=>l-d);for(let d=0;d<=60;d++)u.push(l-c.start[1]*10**(-7*d/60));for(let d of n(a,u,l))d.stage=ad(i.mass,l-d.t);["carbon","neon","oxygen","silicon"].forEach((d,p)=>{let x=l-c.start[p+1];x>h[0].t&&e.events.push({t:x,type:d,dur:c.dur[p+1]})}),e.events.sort((d,p)=>d.t-p.t)}else if(e.info.mcbagb>=1.6&&e.info.mcbagb<=2.25&&(e.summary.kwRem===12||e.info.fate==="ECSN")){let l=e.pts.map(c=>c.kw).lastIndexOf(5);if(l>0){let c=e.pts.findIndex(d=>d.kw===5),a=e.pts[Math.min(l+1,e.pts.length-1)].t,h=Math.max(e.pts[c].t,a-nx),u=[];for(let d=0;d<30;d++)u.push(h+(a-h)*d/30);for(let d of n(l+1,u,a))d.kw===5&&d.t>=h&&(d.stage=5);e.events.push({t:h,type:"carbonflame"}),e.events.sort((d,p)=>d.t-p.t)}}let s=e.pts.length,r={};for(let l of sx)r[l]=new Float64Array(s);let o=-1/0;return e.pts.forEach((l,c)=>{let a=l.t;a<=o&&(a=o+Math.max(1e-9,Math.abs(o)*1e-13)),o=a,r.t[c]=a,r.m[c]=l.m,r.logl[c]=Math.log10(Math.max(l.l,1e-12)),r.logr[c]=Math.log10(Math.max(l.r,1e-12)),r.mc[c]=l.mc,r.kw[c]=l.kw,r.ph[c]=l.ph,r.mdot[c]=l.mdot,r.om[c]=l.om,r.w[c]=l.w,r.fconv[c]=l.fconv,r.menvf[c]=l.menvf,r.pulse[c]=l.pulse,r.tau[c]=Math.min(1,Math.max(0,l.tau)),r.mcCO[c]=l.mcCO,r.stage[c]=l.stage||0}),{n:s,cols:r,events:e.events,remnant:e.remnant,info:e.info,summary:e.summary,params:e.params,zpars:e.zpars}}function rx(i,e){let t=0,n=i.length-1;if(e<=i[0])return 0;if(e>=i[n])return n-1;for(;n-t>1;){let s=t+n>>1;i[s]<=e?t=s:n=s}return t}function zs(i,e,t={}){let n=i.cols,s=i.n,r=n.t[s-1],o=rx(n.t,e),l=(e-n.t[o])/(n.t[o+1]-n.t[o]);l=Math.min(1,Math.max(0,l));let c=x=>x[o]+(x[o+1]-x[o])*l,a=l>=1?o+1:o,h={t:e,index:o,frac:l,kw:n.kw[a],ph:n.ph[a],stage:n.stage[a],m:c(n.m),mc:c(n.mc),mdot:c(n.mdot),om:c(n.om),w:c(n.w),fconv:c(n.fconv),menvf:c(n.menvf),pulse:c(n.pulse),tau:n.kw[o]===n.kw[o+1]?c(n.tau):n.tau[a],mcCO:c(n.mcCO)},u=c(n.logl),d=c(n.logr),p=i.remnant;if(e>r&&p.kw>=10&&p.kw<=12){let x=pi(p.kw,p.mass,(e-p.t0)/1e6,p.z04,p.wdflag);u=Math.log10(Math.max(x.lum,1e-30)),d=Math.log10(x.r)}if(h.pulsing=!1,h.kw===6&&h.ph===En){let x=t.pulseVisibility??1,_=h.pulse-Math.floor(h.pulse),m=1+(pd(_)-1)*x;u+=Math.log10(m),d+=.68*Math.log10(m),h.pulsing=!0,h.pulseIndex=Math.floor(h.pulse)+1,h.pulsePhase=_,h.interpulse=bc(h.mc,i.params.z)}return h.l=10**u,h.r=10**d,h.logl=u,h.logr=d,h.teff=Ga(h.l,h.r),h.req=h.r*Ha(Math.min(h.w,.999)),h.veq=h.om*h.req*_c,h.period=h.om>0?2*Math.PI/h.om*365.25:1/0,h.ended=e>=r,h}var Os=[[0,2,46e3],[0,5,41400],[0,9,33300],[1,0,31400],[1,2,20600],[1,5,15700],[1,8,12500],[2,0,9700],[2,5,8080],[3,0,7220],[3,5,6510],[4,0,5930],[4,2,5770],[4,5,5660],[5,0,5270],[5,5,4440],[6,0,3850],[6,2,3550],[6,5,3060],[6,8,2570],[7,0,2270]],ax="OBAFGKML";function Lc(i){let{kw:e,teff:t,l:n}=i;if(e===13)return I("spt.ns");if(e===14)return I("spt.bh");if(e===15)return I("spt.none");if(i.ph===dt)return I("spt.sn");if(e>=10)return t<1500?I("spt.blackdwarf"):"D"+Math.min(9.5,Math.max(.1,50400/t)).toFixed(1).replace(/\.0$/,"");if(e>=7&&e<=9)return t>25e3?"WR":I("spt.he");if(i.ph===Nn&&t>5e4)return I("spt.pn");let s;if(t>=Os[0][2])s="O2";else if(t<=Os[Os.length-1][2])s="L";else{let o=0;for(;Os[o+1][2]>t;)o++;let l=Os[o],c=Os[o+1],a=(Math.log(l[2])-Math.log(t))/(Math.log(l[2])-Math.log(c[2])),h=l[0]*10+l[1]+(c[0]*10+c[1]-(l[0]*10+l[1]))*a;s=ax[Math.floor(h/10)]+Math.round(h%10*2)/2,s=s.replace(/10$/,"9.5")}let r;return e<=1?r="V":e===2?r=n>3e4?"I":"IV":r=n>1e5?"Ia":n>15e3?"Ib":n>2500?"II":"III",s+" "+r}function gd(i,e){let t=e.summary.kwRem>=13,n=i.teff,s=n>7500?"blue":n>4800?"yellow":"red";if(i.ph===mi)return I("ph.flash");if(i.ph===Nn)return i.kw===3?I("ph.rgbStrip"):n>25e3?I("ph.pncs"):I("ph.postagb");if(i.ph===dt){let r=e.info.transient?.kind;return r==="failed"?e.info.fate==="photodis"?I("ph.photodis"):I("ph.failed"):r==="PISN"?I("ph.pisn"):r==="PPISN"?I("ph.ppisn"):r==="ECSN"?I("ph.ecsn"):I("ph.ccsn")}switch(i.kw){case 0:case 1:return I("ph.ms");case 2:return t?I("ph.hg.massive"):I("ph.hg");case 3:return Xa(e)?.degenerate===!1?I("ph.rgbHot"):I("ph.rgb");case 4:return t?I("ph.chebSG",{hue:s}):e.params.mass<=e.summary.mhef?I("ph.chebClump"):I("ph.cheb");case 5:return t?I("ph.lateSG",{hue:s}):I("ph.eagb");case 6:return t?I("ph.sagb"):I("ph.tpagb");case 7:return I("ph.wr");case 8:case 9:return I("ph.wrShell");case 10:return I("ph.hewd");case 11:return I("ph.cowd");case 12:return I("ph.onewd");case 13:return I("ph.ns");case 14:return I("ph.bh");default:return I("ph.none")}}var $a=2e3;function vd(i){let e=i.cols,t=e.t[i.n-1],n=i.remnant;if(!(n.kw>=10&&n.kw<=12)||zs(i,t).teff>$a)return t;let s=n.t0,r=t;for(let o=0;o<60&&r/s>1.0001;o++){let l=Math.sqrt(s*r);zs(i,l).teff>$a?s=l:r=l}return r}var ox=.12;function _d(i){if(i.kw>=10||i.ph===dt)return{size:0,amp:0,relief:0};let e=1300/an*(i.teff/Va)*i.r/Math.max(i.m,.05),t=Math.min(1,i.fconv/.02),n=Math.min(1,Math.max(0,(8200-i.teff)/1200)),s=Math.max(t,i.kw>=3&&i.kw<=6?n:0)*n;return{size:e,amp:s,relief:Math.min(ox,.5*e)*s}}var Ya=i=>bt(i>=10?i.toFixed(1):i.toFixed(2)),It=(i,e)=>[I("ev."+i,e),I("ev."+i+".t",e)];function Dc(i,e){let t=e.info;switch(i.type){case"tams":return It("tams");case"rgb":{let n=Xa(e);return n&&!n.degenerate?It("rgbHot",{dur:wr(Math.max(n.t-i.t,1)),mign:Ya(n.mc)}):It("rgb")}case"heflash":return It("heflash");case"heignition":return It("heign");case"eagb":return It("eagb");case"tpagb":return It("tpagb");case"stripped":return It("stripped");case"envelope":return It(i.from>=5?"pn":"envlost",{m:Ya(e.remnant.mass)});case"collapse":{let n={m:Ya(t.remMass||0),he:Ya(t.heCore||0)};return t.fate==="PISN"?It("pisn",n):t.fate==="PPISN"?It("ppisn",n):t.fate==="photodis"?It("photodis",n):t.fate==="direct"||t.fallback>.9?It("direct",n):t.fate==="ECSN"?It("ecsn",n):t.fate==="thermonuclear"?It("thermo",n):It("ccsn",{...n,ns:t.kw===13,fb:t.fallback>.2?(t.fallback*100).toFixed(0):""})}case"carbonflame":return It("cflame");case"carbon":case"neon":case"oxygen":case"silicon":return It(i.type,{dur:wr(i.dur)});case"universe":return It("universe");default:return[i.type,""]}}var Za=32,lx=.2,Tr=512,Wi=64,cx=i=>{let e=new Uint16Array(i.length);for(let t=0;t<i.length;t++)e[t]=Ia.toHalfFloat(Math.max(-6e4,Math.min(6e4,i[t])));return e},hx=`
uniform sampler2D uLut;
const float LUT_LMIN = ${Math.log(Er).toFixed(6)};
const float LUT_LRANGE = ${(Math.log(Fs)-Math.log(Er)).toFixed(6)};
// linear-sRGB radiance of a blackbody surface, relative to a 5772 K surface (visual band)
vec3 blackbody(float T) {
  float u = clamp((log(T) - LUT_LMIN) / LUT_LRANGE, 0.0, 1.0);
  vec4 s = texture2D(uLut, vec2(u * ${((Tr-1)/Tr).toFixed(6)} + ${(.5/Tr).toFixed(6)}, 0.5));
  return s.rgb * pow(10.0, s.a);
}`,Ja=`
vec3 hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
// cellular noise: returns distances to the nearest and second-nearest feature point
vec2 worley(vec3 x, float t) {
  vec3 ip = floor(x), fp = fract(x);
  float f1 = 8.0, f2 = 8.0;
  for (int k = -1; k <= 1; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec3 g = vec3(float(i), float(j), float(k));
    vec3 o = hash3(mod(ip + g, 4096.0));
    o = 0.5 + 0.38 * sin(t * (0.6 + o.yzx) + 6.2831 * o);
    vec3 r = g + o - fp;
    float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
  }
  return sqrt(vec2(f1, f2));
}
float vnoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(mix(hash3(i).x, hash3(i + vec3(1,0,0)).x, f.x), mix(hash3(i + vec3(0,1,0)).x, hash3(i + vec3(1,1,0)).x, f.x), f.y),
                mix(mix(hash3(i + vec3(0,0,1)).x, hash3(i + vec3(1,0,1)).x, f.x), mix(hash3(i + vec3(0,1,1)).x, hash3(i + vec3(1,1,1)).x, f.x), f.y), f.z);
  return a;
}
float fbm(vec3 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
// larger-scale convective pattern (supergranulation / giant cells) at object position o:
// x = cellular shading term (bright cell centres, dark lanes), y = slow large-scale undulation,
// z = smooth height of the same cells (domed centres, sunken lanes) for the surface relief
uniform float uBigFreq;
vec3 bigcells(vec3 o, float t) {
  vec2 fb = worley(o * uBigFreq + 11.7, t * 0.35);
  float gb = smoothstep(0.0, 0.8, fb.y - fb.x) * (1.0 - 0.5 * fb.x) - 0.45;
  float lo = 0.6 * (fbm(o * 2.1 + vec3(0.0, t * 0.02, 3.0)) - 0.5);
  float dome = 0.9 * (0.45 - fb.x * fb.x);
  return vec3(gb, lo, dome);
}`,ux=`
precision highp float;
uniform float uW;           // Omega / Omega_crit
uniform float uRelief;      // amplitude of the convective surface relief, in polar radii
uniform float uTime;
varying vec3 vObj;          // object-space position on the undisplaced (Roche) surface, in polar radii
varying vec3 vNormalV;
varying vec3 vPosV;
${Ja}
float roche(float a) {      // R(theta)/R_pole, a = w sin(theta)
  if (a < 0.35) {           // series of x = 1 + e x^3 (the closed form cancels badly in single precision)
    float e = 0.148148148 * a * a;
    return 1.0 + e * (1.0 + e * (3.0 + e * (12.0 + e * (55.0 + e * 273.0))));
  }
  return 3.0 / a * cos((3.14159265 + acos(min(a, 1.0))) / 3.0);
}
// the displaced surface in direction d: the rotationally flattened Roche surface, pushed in and
// out by the giant convective cells (bright cell centres bulge, the lanes between them sink).
// The pattern is the one the fragment shader shades, so bumps and bright cells coincide.
vec3 surf(vec3 d) {
  vec3 p = d * roche(uW * length(d.xz));
  vec3 b = bigcells(p, uTime);
  float h = clamp(b.z + b.y, -1.0, 1.0);
  return p * (1.0 + uRelief * h);
}
void main() {
  vec3 d = normalize(position);
  float x = roche(uW * length(d.xz));
  vec3 p = d * x;
  vObj = p;
  vec3 n, q;
  if (uRelief > 1e-4) {
    q = surf(d);
    // normal of the displaced surface from central differences along two tangents
    vec3 t1 = normalize(cross(d, abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 t2 = cross(d, t1);
    const float e = 0.012;
    vec3 du = surf(normalize(d + e * t1)) - surf(normalize(d - e * t1));
    vec3 dv = surf(normalize(d + e * t2)) - surf(normalize(d - e * t2));
    n = cross(du, dv);
    if (dot(n, d) < 0.0) n = -n;
  } else {
    q = p;
    // surface normal = -grad(Phi), Phi = 1/|p| + (4/27) w^2 (p.x^2 + p.z^2)
    n = p / (x * x * x) - (8.0 / 27.0) * uW * uW * vec3(p.x, 0.0, p.z);
  }
  vNormalV = normalize(normalMatrix * n);
  vec4 mv = modelViewMatrix * vec4(q, 1.0);
  vPosV = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,dx=`
precision highp float;
uniform float uTeff, uExposure, uTime, uGranFreq, uGranAmp, uGranContrast, uBigAmp, uUniform;
uniform sampler2D uGd;      // gravity-darkening profile: local Teff / mean Teff vs colatitude
uniform vec4 uSpots[14];    // starspots: xyz = direction (star frame), w = angular radius
uniform int uNSpots;
varying vec3 vObj; varying vec3 vNormalV; varying vec3 vPosV;
${hx}
${Ja}
void main() {
  vec3 d = normalize(vObj);
  float mu = clamp(dot(normalize(vNormalV), normalize(-vPosV)), 0.0, 1.0);
  float colat = acos(clamp(abs(d.y), 0.0, 1.0)) / 1.5707963;
  float T = uTeff * texture2D(uGd, vec2(colat * ${((Wi-1)/Wi).toFixed(6)} + ${(.5/Wi).toFixed(6)}, 0.5)).r;
  if (uGranAmp > 0.001) {
    vec3 q = vObj * uGranFreq;
    float fw = length(fwidth(q));                         // cells per pixel
    float vis = 1.0 - smoothstep(0.3, 0.9, fw);            // fade out before granules alias
    float g = 0.0;
    if (vis > 0.0) {
      vec3 qw = q + 0.35 * (vec3(vnoise(q * 1.7), vnoise(q * 1.7 + 31.0), vnoise(q * 1.7 + 57.0)) - 0.5);
      vec2 f = worley(qw, uTime);
      // bright granule centres, darker intergranular lanes with soft edges
      g = (smoothstep(0.02, 0.55, f.y - f.x) * (1.0 - 0.5 * f.x * f.x) - 0.5) * vis;
    }
    // larger-scale convective pattern (supergranulation / giant cells); the cellular part fades
    // out before it aliases, the same pattern displaces the surface in the vertex shader
    float fwb = length(fwidth(vObj * uBigFreq));
    vec3 b = bigcells(vObj, uTime);
    float gb = b.x * (1.0 - smoothstep(0.3, 0.9, fwb)) + b.y;
    T *= 1.0 + uGranAmp * uGranContrast * (g + uBigAmp * gb);
  }
  // starspots: umbra ~25 % cooler than the photosphere, penumbra ~7 % (solar values)
  for (int i = 0; i < 14; i++) {
    if (i >= uNSpots) break;
    float ang = acos(clamp(dot(d, uSpots[i].xyz), -1.0, 1.0)) / uSpots[i].w;
    float edge = 0.12 * (vnoise(d * 40.0 / uSpots[i].w * 0.05 + float(i)) - 0.5);
    T *= 1.0 - 0.07 * (1.0 - smoothstep(0.85 + edge, 1.0 + edge, ang)) - 0.18 * (1.0 - smoothstep(0.4 + edge, 0.55 + edge, ang));
  }
  // Eddington grey atmosphere: at direction cosine mu we see down to optical depth ~mu,
  // where T^4 = (3/4) Teff^4 (mu + 2/3). Limb darkening and limb reddening follow.
  float Tl = T * pow(mix(0.75 * mu + 0.5, 1.0, uUniform), 0.25);
  vec3 c = blackbody(Tl) * uExposure;
  gl_FragColor = vec4(c, 1.0);
}`,fx=`
attribute vec3 color; attribute float mag;
uniform vec3 uLensDir; uniform float uThetaE, uShadow, uImage, uPx, uSkyGain;
varying vec3 vColor; varying float vI;
void main() {
  vec3 s = normalize(position);
  float gain = 1.0;
  if (uThetaE > 0.0) {
    float cb = clamp(dot(s, uLensDir), -1.0, 1.0);
    float beta = acos(cb);
    vec3 e = s - uLensDir * cb; float el = length(e);
    e = el > 1e-6 ? e / el : vec3(0.0);
    float u = max(beta / uThetaE, 1e-4);
    float root = sqrt(u * u + 4.0);
    float th = 0.5 * uThetaE * (u + uImage * root);       // image angle (negative: far side)
    float mag2 = (u * u + 2.0) / (2.0 * u * root) + 0.5 * uImage;
    gain = min(abs(mag2), 25.0);
    if (abs(th) < uShadow || (uImage < 0.0 && gain < 0.01) || abs(th) > 3.0) gain = 0.0;
    s = uLensDir * cos(th) + e * sin(th);
  } else if (uImage < 0.0) gain = 0.0;
  vColor = color; vI = mag * gain * uSkyGain;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(s * 100.0, 1.0);
  gl_PointSize = gain > 0.0 ? uPx * (1.3 + 2.0 * sqrt(mag)) * clamp(sqrt(gain), 0.6, 2.2) : 0.0;
}`,px=`
precision highp float; varying vec3 vColor; varying float vI;
void main() { vec2 p = gl_PointCoord - 0.5; float a = exp(-dot(p, p) * 18.0); gl_FragColor = vec4(vColor * (0.05 + vI) * a, 1.0); }`,mx=`
uniform mat4 uProjInv; uniform float uR;
varying vec2 vUv;
void main() {
  vec3 c = viewMatrix[3].xyz;                       // the star's centre in view space
  vec4 v = uProjInv * vec4(position.xy, 0.0, 1.0);
  vec3 dir = v.xyz / v.w;                           // a point on the view ray through this corner
  vUv = (dir.xy * (c.z / dir.z) - c.xy) / uR;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,gx=`
precision highp float;
uniform float uMode, uInner, uIntensity, uTime, uSeed, uStarR, uAspect;
uniform vec3 uColA, uColB;
varying vec2 vUv;
${Ja}
void main() {
  vec2 p = vUv * 1.04; p.y *= uAspect;
  float b = length(p);
  if (b >= 1.0) discard;
  float ang = atan(p.y, p.x);
  vec3 col; float I;
  if (uMode < 0.5) {
    // wind: density ~ r^-2  ->  column density ~ acos(b/R_out) / b
    float bb = max(b, uStarR);
    I = uStarR / bb * acos(clamp(bb, 0.0, 1.0)) / 1.5708;
    float n = fbm(vec3(cos(ang) * 2.5, sin(ang) * 2.5, b * 6.0 - uTime * 0.25 + uSeed));
    I *= 0.55 + 0.9 * n;
    I *= smoothstep(uStarR * 0.98, uStarR * 1.15, b);
    col = mix(uColA, uColB, smoothstep(uStarR, 0.8, b));
  } else {
    // limb-brightened thick shell between uInner and 1
    float outer = sqrt(max(1.0 - b * b, 0.0));
    float inner = sqrt(max(uInner * uInner - b * b, 0.0));
    float len = outer - inner;
    vec3 q = vec3(p * 3.0, uSeed);
    float n1 = fbm(q + fbm(q * 2.0 + 3.1));
    float fil = uMode > 1.5 ? pow(1.0 - abs(2.0 * fbm(vec3(p * 7.0, uSeed + 5.0)) - 1.0), 5.0) * 2.2 : 0.0;
    I = len * (0.35 + 1.3 * n1) + fil * len;
    float zone = smoothstep(uInner * 0.75, 1.0, b + 0.25 * (n1 - 0.5));
    col = mix(uColA, uColB, zone);
    if (uMode < 1.5) I += 0.35 * exp(-b * b / (uInner * uInner * 0.5)) * (0.5 + n1);   // faint inner halo
  }
  gl_FragColor = vec4(col * I * uIntensity, 1.0);
}`,vx=`
uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
void main() {
  vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
  // filmic shoulder on luminance keeps the hue of pale star colours until they clip
  float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float Lm = 1.0 - exp(-L * 1.15);
  c *= L > 1e-6 ? Lm / L : 1.0;
  float mx = max(c.r, max(c.g, c.b));
  if (mx > 1.0) c = mix(c / mx, vec3(1.0), clamp((mx - 1.0) * 0.6, 0.0, 1.0));   // overexposure bleaches to white
  c = mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (h(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`;function _x(i=256){let e=[];for(let t=0;t<=i;t++){let n=t/i*Math.PI*2;e.push(new O(Math.cos(n),0,Math.sin(n)))}return new Dt().setFromPoints(e)}var xx=[["Mercury",.387],["Venus",.723],["Earth",1],["Mars",1.524],["Jupiter",5.203],["Saturn",9.537],["Uranus",19.19],["Neptune",30.07]],Ka=class{constructor(e,t){this.canvas=e,this.labelLayer=t;let n=this.renderer=new Ma({canvas:e,antialias:!1,powerPreference:"high-performance"});n.outputColorSpace=di,n.setClearColor(0,1),this.scene=new cr,this.skyScene=new cr,this.camera=new Bt(Za,1,.01,1e6),this.camera.position.set(.9,.42,3.2).normalize().multiplyScalar(8),this.skyCam=new Bt(Za,1,1,1e3),this.controls=new Na(this.camera,e),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.08,rotateSpeed:.6,zoomSpeed:.9,screenSpacePanning:!0,minDistance:0,maxDistance:1/0}),this.autoFrame=!0,this.userZoom=1,this.frameR=1,this.dSet=this.camera.position.length(),this.surfaceRelief=0,this.focus=null,this.focusCur=null,this._forceFrame=!1,this.logExposure=0,this.exposureEV=0,this.time=0,this.lut=new hr(cx(cd(Tr)),Tr,1,qt,Wt),this.lut.minFilter=this.lut.magFilter=en,this.lut.needsUpdate=!0,this.gdData=new Uint16Array(Wi*4),this.gd=new hr(this.gdData,Wi,1,qt,Wt),this.gd.minFilter=this.gd.magFilter=en,this._gdW=-1,this.setRotationProfile(0),this.starU={uW:{value:0},uTeff:{value:5772},uExposure:{value:1},uTime:{value:0},uGranFreq:{value:500},uGranAmp:{value:1},uGranContrast:{value:.04},uBigAmp:{value:.3},uBigFreq:{value:110},uRelief:{value:0},uUniform:{value:0},uLut:{value:this.lut},uGd:{value:this.gd},uSpots:{value:Array.from({length:14},()=>new xt(0,1,0,.01))},uNSpots:{value:0}},this.star=new Et(new Es(1,384,192),new vt({vertexShader:ux,fragmentShader:dx,uniforms:this.starU})),this.scene.add(this.star),this.hole=new Et(new Es(1,64,32),new $n({color:0})),this.hole.visible=!1,this.scene.add(this.hole);let s=new Dt;s.setAttribute("position",new St([0,0,0],3)),this.glintU={uColor:{value:new Ge(1,1,1)},uSize:{value:10}},this.glint=new ws(s,new vt({uniforms:this.glintU,transparent:!0,depthTest:!1,blending:Mn,vertexShader:"uniform float uSize; void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = uSize; }",fragmentShader:"precision highp float; uniform vec3 uColor; void main(){ vec2 p = gl_PointCoord-0.5; float r2 = dot(p,p); float a = exp(-r2*90.0) + 0.18*exp(-r2*14.0); gl_FragColor = vec4(uColor*a,1.0); }"})),this.glint.frustumCulled=!1,this.scene.add(this.glint),this._buildActivity(),this.shells=[];for(let o=0;o<3;o++){let l={uMode:{value:0},uInner:{value:.7},uIntensity:{value:0},uTime:{value:0},uSeed:{value:o*7.3},uStarR:{value:.1},uAspect:{value:1},uProjInv:{value:new yt},uR:{value:1},uColA:{value:new Ge},uColB:{value:new Ge}},c=new Et(new Ss(2,2),new vt({uniforms:l,vertexShader:mx,fragmentShader:gx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Mn}));c.visible=!1,c.renderOrder=5+o,c.frustumCulled=!1,this.scene.add(c),this.shells.push({mesh:c,u:l})}this._buildSky(),this._buildReferences();let r=new Oe(2,2);this.rt=new Ft(2,2,{type:Wt,samples:4}),this.composer=new ka(n,this.rt),this.skyPass=new pr(this.skyScene,this.skyCam),this.mainPass=new pr(this.scene,this.camera),this.mainPass.clear=!1,this.mainPass.clearDepth=!0,this.bloom=new Ls(r,.22,.35,.8),this.finalPass=new Is({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:vx}),this.composer.addPass(this.skyPass),this.composer.addPass(this.mainPass),this.composer.addPass(this.bloom),this.composer.addPass(this.finalPass),this.resize()}_buildActivity(){let t=new Dt;t.setAttribute("position",new Tt(new Float32Array(48*3),3)),t.setAttribute("aSize",new Tt(new Float32Array(48),1)),t.setAttribute("aI",new Tt(new Float32Array(48),1)),this.flareU={uColor:{value:new Ge(1,1,1)},uPxScale:{value:1},uMinPx:{value:3}},this.flares=new ws(t,new vt({uniforms:this.flareU,transparent:!0,depthWrite:!1,blending:Mn,vertexShader:`attribute float aSize, aI; uniform float uPxScale, uMinPx; varying float vI;
        void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          float px = 2.0 * aSize * length(modelMatrix[0].xyz) * uPxScale / max(-mv.z, 1e-20);   // true diameter of the flare kernel in pixels
          float shown = max(px * 2.5, uMinPx);
          vI = aI * min(1.0, (px * px) / (shown * shown) * 9.0);     // keep the emitted light right when the kernel is sub-pixel
          gl_PointSize = aI > 0.0 ? shown : 0.0; }`,fragmentShader:"precision highp float; uniform vec3 uColor; varying float vI; void main(){ vec2 p = gl_PointCoord-0.5; float a = exp(-dot(p,p)*22.0); gl_FragColor = vec4(uColor*vI*a,1.0); }"})),this.flares.frustumCulled=!1,this.star.add(this.flares),this.cmes=[];for(let n=0;n<6;n++){let s={uI:{value:0},uColor:{value:new Ge(1,1,1)},uSeed:{value:n*3.1}},r=new Et(new Es(1,48,16,0,Math.PI*2,0,1),new vt({uniforms:s,transparent:!0,depthWrite:!1,side:yn,blending:Mn,vertexShader:"varying vec3 vN, vP; varying vec2 vUv; varying vec3 vO; void main(){ vUv = uv; vO = position; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vP = mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`precision highp float; uniform float uI, uSeed; uniform vec3 uColor; varying vec3 vN, vP, vO; varying vec2 vUv;
          ${Ja}
          void main(){ float rim = pow(1.0 - abs(dot(normalize(vN), normalize(-vP))), 2.0);
            float edge = smoothstep(0.0, 0.25, vUv.y) ;                 // vUv.y: 1 at the apex, 0 at the open edge of the cap
            float n = fbm(vO * 5.0 + uSeed);
            float loop = smoothstep(0.55, 1.0, vUv.y) * 0.5;             // bright leading front
            gl_FragColor = vec4(uColor * uI * edge * (0.04 + 1.3 * rim + loop) * (0.4 + 1.2 * n), 1.0); }`}));r.visible=!1,r.frustumCulled=!1,this.star.add(r),this.cmes.push({mesh:r,u:s})}this.proms=[];for(let n=0;n<6;n++){let s=new Et(new Ea(1,.05,6,28,Math.PI),new $n({color:16777215,transparent:!0,depthWrite:!1,blending:Mn}));s.visible=!1,s.frustumCulled=!1,this.star.add(s),this.proms.push(s)}this._y=new O(0,1,0),this._q=new sn,this._v=new O}_updateActivity(e,t){let n=e.activity,s=this.starU,r=!!n&&e.kind==="star";if(s.uNSpots.value=r?Math.min(14,n.spots.length):0,this.flares.visible=r&&n.flares.length>0,!r){for(let u of this.cmes)u.mesh.visible=!1;for(let u of this.proms)u.visible=!1;return}n.spots.slice(0,14).forEach((u,d)=>s.uSpots.value[d].set(u.dir[0],u.dir[1],u.dir[2],u.rad));let o=this.flares.geometry.attributes.position,l=this.flares.geometry.attributes.aSize,c=this.flares.geometry.attributes.aI;for(let u=0;u<o.count;u++){let d=n.flares[u];d?(o.setXYZ(u,d.pos[0],d.pos[1],d.pos[2]),l.setX(u,d.r),c.setX(u,d.i)):c.setX(u,0)}o.needsUpdate=l.needsUpdate=c.needsUpdate=!0;let a=s.uExposure.value;this.flareU.uColor.value.setRGB(n.flareColor[0]*a,n.flareColor[1]*a,n.flareColor[2]*a),this.flareU.uPxScale.value=t*this.pr,this.flareU.uMinPx.value=3.2*this.pr;let h=Tn(Math.min(e.teff,Fs)).rgb;this.cmes.forEach((u,d)=>{let p=n.cmes[d];if(!p||p.i<.004){u.mesh.visible=!1;return}u.mesh.visible=!0,this._v.set(p.dir[0],p.dir[1],p.dir[2]),u.mesh.quaternion.setFromUnitVectors(this._y,this._v);let x=Math.tan(p.half);u.mesh.scale.set(p.dist*x/1.557,p.dist,p.dist*x/1.557),u.u.uI.value=p.i,u.u.uColor.value.setRGB(h[0],h[1],h[2]),u.u.uSeed.value=p.seed}),this.proms.forEach((u,d)=>{let p=n.proms[d];if(!p||p.i<.01){u.visible=!1;return}u.visible=!0,this._v.set(p.dir[0],p.dir[1],p.dir[2]),u.quaternion.setFromUnitVectors(this._y,this._v),u.rotateY(p.rot),u.position.copy(this._v).multiplyScalar(p.x*.995),u.scale.set(p.h*p.span,p.h,p.h*p.span),u.material.color.setRGB(.9*p.i,.22*p.i,.3*p.i)})}_buildSky(){let t=new Float32Array(18e4),n=new Float32Array(6e4*3),s=new Float32Array(6e4),r=12345,o=()=>(r=r*1664525+1013904223>>>0,r/4294967296),l=new bn(1.05,.3,.4);for(let a=0;a<6e4;a++){let h=new O;if(a%5<3){let p=o()*Math.PI*2,x=(o()+o()+o()-1.5)*.22;h.set(Math.cos(p)*Math.cos(x),Math.sin(x),Math.sin(p)*Math.cos(x)).applyEuler(l)}else{let p=o()*2-1,x=o()*Math.PI*2,_=Math.sqrt(1-p*p);h.set(_*Math.cos(x),p,_*Math.sin(x))}t.set([h.x,h.y,h.z],3*a);let u=3e3*(3e4/3e3)**o()**1.6,d=Tn(u).rgb;n.set(d,3*a),s[a]=Math.min(1,.012/(o()**1.6+.012))}let c=new Dt;c.setAttribute("position",new Tt(t,3)),c.setAttribute("color",new Tt(n,3)),c.setAttribute("mag",new Tt(s,1)),this.skyU=[];for(let a of[1,-1]){let h={uLensDir:{value:new O(0,0,-1)},uThetaE:{value:0},uShadow:{value:0},uImage:{value:a},uPx:{value:1},uSkyGain:{value:1}},u=new ws(c,new vt({uniforms:h,vertexShader:fx,fragmentShader:px,blending:Mn,depthTest:!1,transparent:!0}));u.frustumCulled=!1,this.skyScene.add(u),this.skyU.push(h)}}_buildReferences(){this.refs=[];let e=(t,n,s,r,o,l,c)=>{let a=new wa(_x(),new ur({color:s,transparent:!0,opacity:0,depthTest:o==="orbit",depthWrite:!1}));a.scale.setScalar(n),a.renderOrder=20,a.frustumCulled=!1,this.scene.add(a);let h=document.createElement("div");h.className="ref-label",h.textContent=t,this.labelLayer.appendChild(h),this.refs.push({name:t,radius:n,line:a,el:h,billboard:r,kind:o,key:l,planet:c})};e("Sun today",1,12165994,!0,"size","ref.sun"),e("Earth",6371/an,6984633,!0,"size","ref.earth"),e("20 km across",10/an,10132122,!0,"size","ref.20km");for(let[t,n]of xx)e(`${t} orbit`,n*Gi,6122362,!1,"orbit","ref.orbit",t);this.showRefs=!0}relabel(e){for(let t of this.refs)t.el.textContent=e(t.key,{p:t.planet})}setRotationProfile(e){if(e=Math.min(.995,Math.max(0,e)),Math.abs(e-this._gdW)<.002)return;this._gdW=e;let t=Mc(e,Wi);for(let n=0;n<Wi;n++)this.gdData[4*n]=Ia.toHalfFloat(t.t[n]),this.gdData[4*n+3]=Ia.toHalfFloat(1);this.gd.needsUpdate=!0}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight,n=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.camera.aspect=this.skyCam.aspect=e/t,this.camera.updateProjectionMatrix(),this.skyCam.updateProjectionMatrix(),this.w=e,this.h=t,this.pr=n;for(let s of this.skyU)s.uPx.value=n*Math.max(1,t/1100)}flash(e=5){this.logExposure+=e*Math.LN2}resetView(){this.userZoom=1,this.controls.target.set(0,0,0),this._forceFrame=!0}setFocus(e,t,n,s){this.focus={x:e,y:t,w:Math.max(n,60),h:Math.max(s,60)},this.focusCur||(this.focusCur={...this.focus})}_distFor(e,t=.27){let n=this.focusCur,s=n?Math.min(n.w,n.h):Math.min(this.w,this.h);return e/(2*t*Math.tan(Ln.degToRad(Za)/2))*(this.h/s)}_minCamDist(e){let t=0;return e.kind==="star"||e.kind==="ns"?t=e.r*Hi(Math.min(.995,e.w||0),1):e.kind==="bh"&&(t=2.598*e.rs),t>0?t*(1+this.surfaceRelief+lx):0}update(e,t){this.time+=t;let n=this.camera,s=this.controls;this.surfaceRelief=e.kind==="star"&&e.gran?e.gran.relief*(e.gran.amp>0?1:0):0,s.update();let r=n.position.distanceTo(s.target);this.dSet>0&&Math.abs(r/this.dSet-1)>1e-6&&(this.userZoom*=r/this.dSet);let o=this._minCamDist(e),l=o>0&&e.frameR>0?o/this._distFor(e.frameR):.02;this.userZoom=Math.min(400,Math.max(l,this.userZoom));let c=r;if(this.focus){let T=e.snap||!this.focusCur?1:1-Math.exp(-t/.25);this.focusCur||(this.focusCur={...this.focus});for(let P of["x","y","w","h"])this.focusCur[P]+=(this.focus[P]-this.focusCur[P])*T;let A=-(this.focusCur.x+this.focusCur.w/2-this.w/2),C=-(this.focusCur.y+this.focusCur.h/2-this.h/2);n.setViewOffset(this.w,this.h,A,C,this.w,this.h),this.skyCam.setViewOffset(this.w,this.h,A,C,this.w,this.h)}if(this.autoFrame||this._forceFrame){let T=e.snap||this._forceFrame?1:1-Math.exp(-t/.35);this._forceFrame=!1,this.frameR=Math.exp(Math.log(this.frameR)+(Math.log(e.frameR)-Math.log(this.frameR))*T),c=this._distFor(this.frameR)*this.userZoom;let A=c/r,C=n.position.clone().sub(s.target).multiplyScalar(A);s.target.multiplyScalar(A),n.position.copy(s.target).add(C)}if(o>0&&n.position.lengthSq()<o*o){let T=s.target,A=n.position.clone().sub(T),C=A.lengthSq(),P=2*T.dot(A),E=T.lengthSq()-o*o,S=C>0?(-P+Math.sqrt(Math.max(0,P*P-4*C*E)))/(2*C):0;S>1&&Number.isFinite(S)?n.position.copy(T).addScaledVector(A,S):n.position.setLength(o)}this.dSet=n.position.distanceTo(s.target);let a=n.position.length(),h=Math.max(a*50,.001);for(let T of this.refs)T.kind==="orbit"&&T.radius<a*30&&(h=Math.max(h,(a+T.radius)*2.5));n.near=Math.max(a*2e-4,h*2e-7),n.far=h,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.skyCam.quaternion.copy(n.quaternion),this.skyCam.updateMatrixWorld();let u=this.h/(2*Math.tan(Ln.degToRad(Za)/2)),d=this.starU,p=this.logExposure;(e.kind==="star"||e.kind==="ns")&&(p=Math.log(.62)-Math.log(Math.max(Tn(Math.min(e.teff,Fs)).brightness,1e-12))),p=Math.min(p,24*Math.LN2),this.logExposure+=(p-this.logExposure)*(e.snap?1:1-Math.exp(-t/.6)),this.exposureEV=(this.logExposure-Math.log(.62))/Math.LN2,d.uExposure.value=Math.exp(this.logExposure);let x=e.kind==="star"||e.kind==="ns";this.star.visible=x;let _=e.r/a*u;if(x){this.star.scale.setScalar(e.r),this.star.rotation.y=e.spin,d.uW.value=Math.min(.995,e.w),this.setRotationProfile(e.w),d.uTeff.value=e.teff,d.uTime.value=this.time*.35,d.uGranFreq.value=e.gran.freq,d.uGranAmp.value=e.gran.amp,d.uGranContrast.value=e.gran.contrast,d.uBigAmp.value=e.gran.big,d.uBigFreq.value=Math.max(e.gran.freq*.22,1.3),d.uRelief.value=e.gran.amp>0?e.gran.relief:0,d.uUniform.value=e.kind==="ns"?1:0;let T=Tn(Math.min(e.teff,Fs)),A=Math.min(1.6,T.brightness*d.uExposure.value)*Ln.smoothstep(3.5-_,0,2.5);this.glint.visible=A>.003,this.glintU.uColor.value.setRGB(T.rgb[0]*A,T.rgb[1]*A,T.rgb[2]*A),this.glintU.uSize.value=26*this.pr}else this.glint.visible=!1;this._updateActivity(e,u);let f=(e.kind==="bh"||e.kind==="ns")&&e.rs>0?Math.sqrt(2*e.rs/Math.max(a,e.rs*1.6)):0,g=e.kind==="bh"?2.598*e.rs:0;this.hole.visible=e.kind==="bh",this.hole.visible&&this.hole.scale.setScalar(g);let v=n.position.clone().multiplyScalar(-1).normalize();for(let T of this.skyU)T.uLensDir.value.copy(v),T.uThetaE.value=f,T.uShadow.value=e.kind==="bh"?Math.asin(Math.min(1,g/a)):e.kind==="ns"?Math.asin(Math.min(1,e.r/a)):0;this.shells.forEach((T,A)=>{let C=e.shells[A];if(!C||C.intensity<.002||n.matrixWorldInverse.elements[14]>=0){T.mesh.visible=!1;return}T.mesh.visible=!0,T.u.uProjInv.value.copy(n.projectionMatrixInverse),T.u.uR.value=C.rOut*1.04,T.u.uMode.value=C.mode,T.u.uInner.value=C.inner??.7,T.u.uIntensity.value=C.intensity,T.u.uTime.value=this.time,T.u.uSeed.value=C.seed??A*7.3,T.u.uStarR.value=Math.min(.9,e.r/C.rOut),T.u.uAspect.value=C.aspect??1,T.u.uColA.value.setRGB(...C.colA),T.u.uColB.value.setRGB(...C.colB)});let M=new O;for(let T of this.refs){let A=T.radius/a*u,C=0;if(this.showRefs&&(T.kind==="size"?C=Ln.smoothstep(A,5,14)*(1-Ln.smoothstep(A,this.h*.9,this.h*1.6)):C=Ln.smoothstep(A,30,70)*(1-Ln.smoothstep(A,this.h*2.5,this.h*5))*(e.kind==="star"&&e.r>T.radius*.02?1:0),T.name==="Sun today"&&e.kind!=="star"&&(C=0)),T.line.visible=C>.01,T.line.material.opacity=C*(T.kind==="orbit"?.5:.75),T.billboard&&(T.line.quaternion.copy(n.quaternion),T.line.rotateX(Math.PI/2)),C>.01){T.billboard?M.set(0,1,0).applyQuaternion(n.quaternion).multiplyScalar(T.radius):M.set(T.radius*.7071,0,T.radius*.7071),M.project(n);let P=M.z<1&&Math.abs(M.x)<.98&&Math.abs(M.y)<.96;T.el.style.opacity=P?C:0,P&&(T.el.style.transform=`translate(${((M.x*.5+.5)*this.w).toFixed(1)}px, ${((-M.y*.5+.5)*this.h).toFixed(1)}px) translate(-50%, -130%)`)}else T.el.style.opacity=0}this.pxRadius=_,this.camDist=a}render(){this.finalPass.uniforms.uTime.value=this.time%10,this.composer.render()}};function yx(i,e){return e===mi?12:e===Nn?16:e===dt?18:{0:40,1:40,2:15,3:30,4:30,5:20,6:30,7:20,8:12,9:12,10:70,11:70,12:70,13:34,14:14,15:10}[i]??20}var Qa=class{constructor(e){this.track=e;let t=e.cols,n=e.n,s=this.cum=new Float64Array(n),r=0,o=a=>t.kw[a]*10+t.ph[a]+1e3*t.stage[a];for(;r<n-1;){let a=r+1;for(;a<n-1&&o(a)===o(r);)a++;let h=t.stage[r],u=h?[0,10,6,6,6,10][h]:yx(t.kw[r],t.ph[r]),d=t.kw[r]>=10&&t.ph[r]===En,p=t.ph[r]===dt,x=t.t[a]-t.t[r],_=0,m=0,f=[];for(let T=r;T<a;T++){let A=Math.abs(t.logl[T+1]-t.logl[T])+Math.abs(t.logr[T+1]-t.logr[T])+4*Math.abs(t.m[T+1]-t.m[T])/Math.max(t.m[T],1e-6),C=d?300:p?.003:Math.max(x*.001,1e-9),P=Math.log((t.t[T+1]-t.t[r]+C)/(t.t[T]-t.t[r]+C));f.push([A,P]),_+=A,m+=P}let g=h?0:d?.25:p?.5:.6,v=h?0:d?.75:p?.5:0,M=1-g-v;for(let T=r;T<a;T++){let[A,C]=f[T-r],P=g*(_>0?A/_:1/(a-r))+v*(m>0?C/m:0)+M*(x>0?(t.t[T+1]-t.t[T])/x:0);s[T+1]=s[T]+Math.max(u*P,1e-6)}r=a}let l=Math.max(1,215/s[n-1]);if(l>1)for(let a=0;a<n;a++)s[a]*=l;this.total=s[n-1],this.tEnd=t.t[n-1],this.canContinue=!1;let c=vd(e);c<this.tEnd&&(this.total=this.tauOf(c),this.tEnd=c),this.t=0,this.tau=0,this.auto=!0,this.mult=1,this.manual=1e6,this.paused=!1,this.rate=0}tauOf(e){let t=this.track.cols.t,n=t.length;if(e>=this.tEnd)return this.total+7*Math.log10(Math.max(1,(e-this.track.remnant.t0)/(this.tEnd-this.track.remnant.t0)));let s=0,r=n-1;for(;r-s>1;){let o=s+r>>1;t[o]<=e?s=o:r=o}return this.cum[s]+(this.cum[r]-this.cum[s])*(e-t[s])/(t[r]-t[s])}tOf(e){let t=this.track.cols.t,n=t.length;if(e>=this.total){let o=this.track.remnant.t0;return o+(this.tEnd-o)*10**((e-this.total)/7)}let s=0,r=n-1;for(;r-s>1;){let o=s+r>>1;this.cum[o]<=e?s=o:r=o}return t[s]+(t[r]-t[s])*(e-this.cum[s])/(this.cum[r]-this.cum[s])}get ended(){return!this.canContinue&&this.t>=this.tEnd}get progress(){return Math.min(1,this.tau/this.total)}step(e){if(this.paused||e<=0)return this.t;let t=this.t;return this.auto?(this.tau+=e*this.mult,this.canContinue||(this.tau=Math.min(this.tau,this.total)),this.t=this.tOf(this.tau)):(this.t+=this.manual*e,this.canContinue||(this.t=Math.min(this.t,this.tEnd)),this.tau=this.tauOf(this.t)),this.rate=(this.t-t)/e,this.t}autoRate(){return(this.tOf(this.tau+.001)-this.tOf(this.tau))/.001*this.mult}setAuto(e){e!==this.auto&&(e?this.tau=this.tauOf(this.t):this.manual=Math.max(this.autoRate(),1e-9),this.auto=e)}faster(){this.auto?this.mult=Math.min(64,this.mult*2):this.manual=Math.min(1e13,this.manual*10**.5)}slower(){this.auto?this.mult=Math.max(1/16,this.mult/2):this.manual=Math.max(1e-9,this.manual/10**.5)}seek(e){this.t=Math.max(0,e),this.tau=this.tauOf(this.t)}};var yd=31557600/an,Mx=25*yd,bx=3e4,Sx={IIP:5e3,ECSN:4e3,Ibc:1e4,PISN:8e3,PPISN:3e3},Nc=1e3,wx=5e4,Ex=[.1,.85,.72],xd=[.95,.2,.24],Tx=[.45,.62,1],Bs=class{constructor(e){this.track=e;let t=e.cols;this.tPN=null;for(let s=0;s<e.n;s++)if(t.ph[s]===Nn&&t.kw[s]>=5){this.tPN=t.t[s];break}let n=e.events.find(s=>s.type==="collapse");this.tSN=n?n.t:null,this.snKind=e.info.transient?.kind??null,this.spin=0,this.spinCapped=!1,this.pulseVis=1}view(e,t,n){let s=this.track,r={shells:[],snap:!1},o=e.kw;o===14&&e.ph!==dt?(r.kind="bh",r.rs=e.r,r.r=e.r,r.teff=0):o===15&&e.ph!==dt?(r.kind="none",r.r=1,r.teff=0):o===13&&e.ph!==dt?(r.kind="ns",r.r=e.r,r.teff=e.teff,r.rs=424e-8*e.m):(r.kind="star",r.r=e.r,r.teff=e.teff),r.w=r.kind==="star"?e.w:0;let l=r.kind==="star"?e.om*Math.abs(t):0,c=1.2;this.spinCapped=l>c,this.spin=(this.spin+Math.min(l,c)*n)%(Math.PI*2),r.spin=this.spin;let a=Math.min(1,Math.max(0,Math.log10(Math.max(l,1e-9)/c)/1.5)),h=r.kind==="star"?_d(e):{size:0,amp:0,relief:0};r.gran={freq:h.size>0?Math.min(4e3,1/h.size):1,amp:h.amp*(1-.75*a),relief:h.relief,contrast:.03+.05*Math.min(1,h.size/.08),big:.25+.75*Math.min(1,h.size/.05)};let u=r.kind==="bh"?e.r*8:r.kind==="ns"?e.r*2.2:r.kind==="none"?1:e.r*(1+.5*(e.req/e.r-1))*(1+h.relief);if(r.kind==="star"&&o<10&&e.ph!==dt&&e.mdot>3e-9){let d=Math.min(1,(Math.log10(e.mdot)+8.5)/4.5),p=Tn(e.teff).rgb,x=e.teff<4200,_=x?[p[0]*.9,p[1]*.62,p[2]*.4]:p,m=x?[.55,.3,.16]:[p[0]*.6,p[1]*.7,p[2]];r.shells.push({mode:0,rOut:e.r*(x?5:3.5),intensity:.012+.11*d**2,colA:_,colB:m,seed:1.7}),u=Math.max(u,e.r*(1+.6*d))}if(this.tPN!==null&&e.t>this.tPN&&(o<=6||o>=10&&o<=12)){let d=e.t-this.tPN,p=Math.max(Mx*d,e.r*4),_=Math.min(1,Math.max(0,(e.teff-18e3)/14e3))*Math.exp(-d/bx)*Math.min(1,d/300);_>.003&&(r.shells.push({mode:1,rOut:p,inner:.72,intensity:1.6*_,colA:Ex,colB:xd,aspect:1.18,seed:4.2}),_>.04&&(u=Math.max(u,p*1.25)))}if(this.tSN!==null&&e.t>this.tSN&&this.snKind&&this.snKind!=="failed"){let d=e.t-this.tSN,p=(Sx[this.snKind]??5e3)*yd,x=d<Nc?p*d:p*Nc*(d/Nc)**.4,_=Math.min(1,d/3)*Math.exp(-d/wx);_>.003&&e.ph!==dt&&(r.shells.push({mode:2,rOut:x,inner:.8,intensity:1.3*_*(this.snKind==="PISN"?1.5:1),colA:Tx,colB:xd,aspect:1.05,seed:9.1}),e.ph!==dt&&_>.04&&(u=Math.max(u,x*1.25)))}if(r.frameR=u,e.pulsing){let d=Math.abs(t)/e.interpulse;this.pulseVis=Math.min(1,Math.max(0,1.6-d/1.2))}else this.pulseVis=1;return r}};var eo=[[600,"clock.10min"],[3600,"clock.1h"],[21600,"clock.6h"],[86400,"clock.1d"]],to=31557600,Ax=567e-7*1e16,Cx=an*1e5,Md=4,Rx=1e4,no=class{constructor(){this.clock=1,this.flares=[],this.cmes=[],this.proms=[],this.spots=[],this.seed=987654321,this.eMin=1e28,this.shownRate=0;let e=Tn(Rx);this.flareColor=e.rgb.map(t=>t*e.brightness)}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}reset(){this.flares=[],this.cmes=[],this.proms=[],this.spots=[]}cycleClock(){this.clock=(this.clock+1)%eo.length}get clockLabel(){return I(eo[this.clock][1])}_site(e){let t=Math.min(1,Math.max(0,1-Math.log10(Math.max(e.rossby,.01)/.13)/1.2)),n=(8+27*this.rnd()+45*t*this.rnd())*(this.rnd()<.5?-1:1)*Math.PI/180,s=this.rnd()*Math.PI*2;return[Math.cos(n)*Math.cos(s),Math.sin(n),Math.cos(n)*Math.sin(s)]}_near(e,t){let n=[e[0]+t*(this.rnd()-.5),e[1]+t*(this.rnd()-.5),e[2]+t*(this.rnd()-.5)],s=Math.hypot(...n);return n.map(r=>r/s)}update(e,t,n,s){let r=Math.min(Math.abs(s)*to,eo[this.clock][0]);this.usingSimRate=Math.abs(s)*to<eo[this.clock][0];let o=_=>Hi(Math.min(e.w,.995),Math.hypot(_[0],_[2]));if(!t.active){this.flares=[],this.spots=[],this.proms=[],this.cmes=this.cmes.filter(_=>(_.age+=n)<_.life),this.shownRate=0;return}let l=t.spotFraction<2e-5?0:Math.max(1,Math.min(14,Math.round(5+3.2*Math.log10(t.spotFraction/.001))));for(this.spots=this.spots.filter(_=>(_.age+=n)<_.life);this.spots.length>l;)this.spots.pop();for(;this.spots.length<l;)this.spots.push({dir:this._site(t),wgt:.3+this.rnd()**2*1.7,age:0,life:25+70*this.rnd()});let c=this.spots.reduce((_,m)=>_+m.wgt,0)||1;for(let _ of this.spots){let m=t.spotFraction*_.wgt/c*Math.min(1,_.age/3)*Math.min(1,(_.life-_.age)/3);_.rad=Math.max(1e-4,Math.acos(1-2*Math.min(.45,m)))}let a=t.flareRate(1e32)/(1-1e32/ks),h=_=>t.flareRate(_)/to*r,u=1e28;h(u)>Md&&(u=1/(Md*to/(r*a*1e32)+1/ks)),this.eMin=u,this.shownRate=h(u);let d=0,p=this.shownRate*n;if(p>0){let _=Math.exp(-p),m=_,f=this.rnd();for(;f>m&&d<8;)d++,_*=p/d,m+=_}for(let _=0;_<d&&this.flares.length<48;_++){let m=1/(1/u-this.rnd()*(1/u-1/ks)),f=dd(m),g=this.spots.length?this._near(this.spots[Math.floor(this.rnd()*this.spots.length)].dir,.12):this._site(t),v=Math.sqrt(m/(f*Ax)/Math.PI)/Cx/e.r;if(this.flares.push({dir:g,E:m,age:0,life:Math.max(.25,3*f/Math.max(r,1e-9)),r:Math.min(.25,v)}),this.rnd()<Pc(m)&&this.cmes.length<6){let M=Math.min(3500,450*(m/1e30)**.16*(.6+.8*this.rnd()));this.cmes.push({dir:g,age:0,life:60,dist:o(g),v:M/an/e.r,half:(20+30*this.rnd()+4*Math.max(0,Math.log10(m)-30))*Math.PI/180,seed:this.rnd()*50,clockAtBirth:r})}}for(let _ of this.flares)_.age+=n;this.flares=this.flares.filter(_=>_.age<_.life);for(let _ of this.cmes)_.age+=n,_.dist+=_.v*r*n;this.cmes=this.cmes.filter(_=>_.dist<14&&_.age<_.life);let x=Math.max(0,Math.min(6,Math.round(1.5+1.3*Math.log10(Math.max(t.rx,1e-12)/6e-7))));for(this.proms=this.proms.filter(_=>(_.age+=n)<_.life);this.proms.length<x;){let _=this.spots.length?this._near(this.spots[Math.floor(this.rnd()*this.spots.length)].dir,.3):this._site(t);this.proms.push({dir:_,age:0,life:20+50*this.rnd(),h:.02+.045*this.rnd(),span:.7+.9*this.rnd(),rot:this.rnd()*Math.PI})}this._surf=o}view(e){let t=this._surf||(()=>1);return{flareColor:this.flareColor,spots:this.spots.map(n=>({dir:n.dir,rad:n.rad})),flares:this.flares.map(n=>{let s=n.age/n.life,r=.12,o=s<r?s/r:Math.exp(-(s-r)/.28),l=t(n.dir)*1.004;return{pos:n.dir.map(c=>c*l),r:n.r,i:o}}),cmes:this.cmes.map(n=>({dir:n.dir,dist:n.dist,half:n.half,seed:n.seed,i:.2*Math.min(1,(n.dist-1)/.15+.2)/(n.dist*n.dist)**.9*Math.min(1,(14-n.dist)/3)})),proms:this.proms.map(n=>({dir:n.dir,h:n.h,span:n.span,rot:n.rot,x:t(n.dir),i:.55*Math.min(1,n.age/2)*Math.min(1,(n.life-n.age)/2)}))}}};var Nt=220,An={sim:"#f0b860",render:"#6f9ff0",ui:"#7fd19b",gpu:"#c78cf0",other:"rgba(255,255,255,.14)"},io=class{constructor(e,t){this.r=e,this.el=t,this.on=!1,this.buf={dt:new Float32Array(Nt),sim:new Float32Array(Nt),render:new Float32Array(Nt),ui:new Float32Array(Nt),gpu:new Float32Array(Nt).fill(NaN)},this.i=0,this.count=0,this.lastText=0,this.lastGraph=0,this.track=null;let n=e.renderer.getContext();this.gl=n,this.ext=n.getExtension("EXT_disjoint_timer_query_webgl2"),this.pending=[],this.free=[],this.query=null,this.lastGpu=NaN}setVisible(e){this.on=e,this.el.box.hidden=!e,e||this._drainQueries(!0)}setTrackInfo(e,t){this.track={points:e,ms:t},this.lastText=0}beginGpu(){if(!this.on||!this.ext||this.query)return;let e=this.free.pop()||this.gl.createQuery();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,e),this.query=e}endGpu(){this.query&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.query),this.query=null)}_drainQueries(e=!1){if(!this.ext)return;let t=this.gl,n=t.getParameter(this.ext.GPU_DISJOINT_EXT);for(;this.pending.length;){let s=this.pending[0];if(!e&&!t.getQueryParameter(s,t.QUERY_RESULT_AVAILABLE))break;this.pending.shift(),!e&&!n&&(this.lastGpu=t.getQueryParameter(s,t.QUERY_RESULT)/1e6),this.free.push(s)}this.pending.length>8&&this.free.push(...this.pending.splice(0,this.pending.length-8))}record(e,t,n,s){if(!this.on)return;this._drainQueries();let r=this.buf,o=this.i;r.dt[o]=e,r.sim[o]=t,r.render[o]=n,r.ui[o]=s,r.gpu[o]=this.ext?this.lastGpu:NaN,this.i=(o+1)%Nt,this.count=Math.min(Nt,this.count+1);let l=performance.now();l-this.lastText>250&&(this.lastText=l,this._text()),l-this.lastGraph>66&&(this.lastGraph=l,this._graph())}_avg(e,t){let n=0,s=0;for(let r=1;r<=t;r++){let o=e[(this.i-r+Nt)%Nt];Number.isFinite(o)&&(n+=o,s++)}return s?n/s:NaN}_text(){let e=Math.min(this.count,60);if(!e)return;let t=this._avg(this.buf.dt,e),n=this._avg(this.buf.sim,e),s=this._avg(this.buf.render,e),r=this._avg(this.buf.ui,e),o=this._avg(this.buf.gpu,e),l=0;for(let d=1;d<=e;d++)l=Math.max(l,this.buf.dt[(this.i-d+Nt)%Nt]);let c=d=>Number.isFinite(d)?bt(d<10?d.toFixed(2):d.toFixed(1)):"\u2013";this.el.fps.textContent=t>0?Math.round(1e3/t):"\u2013",this.el.frame.textContent=`${c(t)} ms \xB7 max ${c(l)}`;let a=Math.max(0,t-n-s-r),h=(d,p,x,_="")=>`<i style="background:${p}"></i><dt>${I(d)}${_}</dt><dd>${c(x)} ms</dd>`;this.el.rows.innerHTML=h("perf.sim",An.sim,n)+h("perf.render",An.render,s)+h("perf.ui",An.ui,r)+h("perf.other",An.other,a)+(this.ext?h("perf.gpu",An.gpu,o):`<i style="background:${An.gpu};opacity:.35"></i><dt>${I("perf.gpu")}</dt><dd>${I("perf.gpuNA")}</dd>`);let u=this.track;this.el.track.textContent=u?I("perf.track",{n:u.points.toLocaleString(),ms:bt(u.ms.toFixed(u.ms<10?1:0))}):""}_graph(){let e=this.el.graph,t=Math.min(window.devicePixelRatio||1,2),n=e.clientWidth||220,s=e.clientHeight||46;(e.width!==Math.round(n*t)||e.height!==Math.round(s*t))&&(e.width=Math.round(n*t),e.height=Math.round(s*t));let r=e.getContext("2d");r.setTransform(t,0,0,t,0,0),r.clearRect(0,0,n,s);let o=this.count,l=this.buf,c=1e3/60;for(let u=1;u<=o;u++)c=Math.max(c,l.dt[(this.i-u+Nt)%Nt],l.gpu[(this.i-u+Nt)%Nt]||0);c=Math.min(c*1.1,100);let a=u=>s-Math.min(u,c)/c*s,h=n/Nt;for(let u=1;u<=o;u++){let d=(this.i-u+Nt)%Nt,p=n-u*h,x=0;for(let[_,m]of[["sim",An.sim],["render",An.render],["ui",An.ui]]){let f=l[_][d];r.fillStyle=m,r.fillRect(p,a(x+f),Math.max(h-.2,.6),a(x)-a(x+f)),x+=f}r.fillStyle=An.other,r.fillRect(p,a(l.dt[d]),Math.max(h-.2,.6),a(x)-a(l.dt[d])),Number.isFinite(l.gpu[d])&&(r.fillStyle=An.gpu,r.fillRect(p,a(l.gpu[d])-1,Math.max(h,1),2))}r.font="9px ui-monospace, monospace",r.textAlign="left";for(let[u,d]of[[60,1e3/60],[240,1e3/240]])d>c||(r.strokeStyle="rgba(255,255,255,.28)",r.setLineDash([3,3]),r.beginPath(),r.moveTo(0,a(d)+.5),r.lineTo(n,a(d)+.5),r.stroke(),r.setLineDash([]),r.fillStyle="rgba(255,255,255,.45)",r.fillText(`${u} Hz`,2,a(d)-2))}};var bd="1.3.0";var ne=i=>document.getElementById(i),Hc=[{key:"preset.sun",mass:1,z:.02,rot:.05},{key:"preset.reddwarf",mass:.2,z:.02,rot:.02},{key:"preset.sirius",mass:2.06,z:.02,rot:.05},{key:"preset.betelgeuse",mass:18,z:.02,rot:.2},{key:"preset.vms",mass:200,z:5e-4,rot:.3}],Ws=.1,ao=300,js=1e-4,oo=.03,Je=(i,e=3)=>{if(!Number.isFinite(i))return"\u2014";if(i===0)return"0";let t=Math.abs(i);if(t>=1e5||t<.001){let n=Math.floor(Math.log10(t));return`${bt((i/10**n).toFixed(e-1))}\xD710${Vc(n)}`}return bt(String(+i.toPrecision(e)))},on=I,Vc=i=>String(i).replace(/[-0-9]/g,e=>"\u207B\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"["-0123456789".indexOf(e)]);function wd(i){return i>=1e9?[bt((i/1e9).toFixed(i>=1e11?1:4)),on("u.gyr")]:i>=1e6?[bt((i/1e6).toFixed(i>=1e8?2:4)),on("u.myr")]:i>=1e3?[bt((i/1e3).toFixed(2)),on("u.kyr")]:[bt(i.toFixed(1)),on("u.yr")]}function Ed(i){let e=Math.abs(i);return e>=1e9?`${Je(e/1e9)} ${on("r.gyr")}`:e>=1e6?`${Je(e/1e6)} ${on("r.myr")}`:e>=1e3?`${Je(e/1e3)} ${on("r.kyr")}`:e>=1?`${Je(e)} ${on("r.yr")}`:e*365.25>=1?`${Je(e*365.25)} ${on("r.day")}`:e*8766>=1?`${Je(e*8766)} ${on("r.hour")}`:`${Je(e*3156e4)} ${on("r.s")}`}function Px(i){let e=i*an;return i>=.5*Gi*63241?`${Je(i/Gi/63241)} ${on("len.ly")}`:i>=40?`${Je(i/Gi)} ${on("len.au")}`:i>=.2?`${Je(i)} R\u2609`:`${Je(e)} km`}var at,ot=null,Qe=null,_i=null,Qn="setup",ut={mass:1,z:.02,rot:.05,winds:"vink"},Xi=0,so=[],Vs=0,Ix=0;var Td=null,kc=null,Ar=!0,Gc=0,Jn=new no,Cr=!0,Oc=null,fn=null,qi={get(i){try{return localStorage.getItem("zvezda."+i)}catch{return null}},set(i,e){try{localStorage.setItem("zvezda."+i,e)}catch{}}};function Lx(i,e){return i>1250&&e>760?"wide":i>=900||i>e&&e<=600?"column":"sheet"}var ro="wide";function Kn(){if(!at)return;let i=window.innerWidth,e=window.innerHeight,t=document.documentElement.style,n=d=>ne(d).getBoundingClientRect(),s=d=>d.width>0&&d.height>0,r=Lx(i,e);(r!==ro||!document.body.classList.contains("L-"+r))&&(ro=r,document.body.classList.remove("L-wide","L-column","L-sheet","L-compact"),document.body.classList.add("L-"+r),r!=="wide"&&document.body.classList.add("L-compact"),Xs=0),document.body.classList.toggle("short",e<520);let o=r!=="wide",l=r==="column",c=n("clock"),a=n("bar"),h=n("panels");t.setProperty("--clock-h",`${c.height.toFixed(1)}px`),t.setProperty("--bar-h",`${a.height.toFixed(1)}px`),t.setProperty("--sheet-h",`${(o&&s(h)?h.height:0).toFixed(1)}px`);let u={x:0,y:0,w:i,h:e};if(Qn==="setup"){let d=n("setup");s(d)&&(d.top>e*.2&&d.width>i*.55?u={x:0,y:0,w:i,h:d.top}:d.left+d.width/2<i/2?u={x:d.right,y:0,w:i-d.right,h:e}:u={x:0,y:0,w:d.left,h:e})}else if(o&&!document.body.classList.contains("hud-hidden")){let d=s(c)?c.bottom:0,p=s(a)?a.top:e;if(l){let x=ne("panels").classList.contains("collapsed");u={x:0,y:d,w:s(h)&&!x?h.left:i,h:p-d}}else u={x:0,y:d,w:i,h:(s(h)?Math.min(h.top,p):p)-d}}at.setFocus(u.x,u.y,u.w,u.h)}var Gs="info",vi=!1;function Uc(){let i=ne("panels");i.dataset.tab=Gs,i.classList.toggle("collapsed",vi),document.querySelectorAll("#tabs [data-tab]").forEach(e=>{let t=e.dataset.tab===Gs;e.classList.toggle("on",t),e.setAttribute("aria-selected",String(t))}),qi.set("tab",Gs),qi.set("sheet",vi?"collapsed":"open"),Xs=0,Kn()}function Dx(){Gs=["info","burn","act"].includes(qi.get("tab"))?qi.get("tab"):"info";let i=qi.get("sheet");vi=i?i==="collapsed":window.innerWidth<600&&window.innerHeight<760,document.querySelectorAll("#tabs [data-tab]").forEach(e=>{e.onclick=()=>{e.dataset.tab===Gs&&!vi?vi=!0:(Gs=e.dataset.tab,vi=!1),Uc()}}),ne("sheetToggle").onclick=()=>{vi=!vi,Uc()},Uc()}function zc(i){fn.setVisible(i),ne("bFps").classList.toggle("on",i),ne("bFpsSetup").classList.toggle("on",i),qi.set("fps",i?"1":"0")}function Nx(){let i=ne("gl");i.addEventListener("dblclick",()=>at.resetView());let e=null,t=null;i.addEventListener("pointerdown",n=>{n.pointerType!=="mouse"&&(e={x:n.clientX,y:n.clientY,t:n.timeStamp,n:n.isPrimary?1:2})}),i.addEventListener("pointerup",n=>{if(n.pointerType==="mouse"||!e||!n.isPrimary)return;let s=n.timeStamp-e.t<250&&Math.hypot(n.clientX-e.x,n.clientY-e.y)<12;if(e=null,!s){t=null;return}t&&n.timeStamp-t.t<350&&Math.hypot(n.clientX-t.x,n.clientY-t.y)<40?(at.resetView(),t=null):t={x:n.clientX,y:n.clientY,t:n.timeStamp}})}function Ux(){let i=new URLSearchParams(location.search).get("lang");if(i)return i;try{let e=localStorage.getItem("zvezda.lang");if(e)return e}catch{}return(navigator.language||"").toLowerCase().startsWith("sl")?"sl":"en"}var Bc=null;function Wc(i){Sc(i);try{localStorage.setItem("zvezda.lang",gi())}catch{}if(document.documentElement.lang=gi(),document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=I(e.dataset.i18n)}),document.querySelectorAll("[data-i18n-html]").forEach(e=>{e.innerHTML=I(e.dataset.i18nHtml)}),document.querySelectorAll("[data-i18n-title]").forEach(e=>{e.title=I(e.dataset.i18nTitle)}),document.title=I("doc.title"),document.querySelectorAll("#langSetup button").forEach(e=>e.classList.toggle("on",e.dataset.lang===gi())),ne("bLang").textContent=gi()==="sl"?"EN":"SL",document.querySelectorAll("#presets button").forEach((e,t)=>{e.textContent=I(Hc[t].key)}),at&&at.relabel(I),ot&&(Cd(),ji()),Qn==="sim"&&(Pd(),Cn(),Xs=0,ne("endcard").hidden=!0,Bc&&!ne("caption").hidden)){let[e,t]=Dc(Bc,ot);ne("caption").querySelector("h2").textContent=e,ne("caption").querySelector("p").textContent=t}}function Ad(i){let e=ne("fatal");e.hidden=!1,e.textContent=i}var Fx=i=>Ws*(ao/Ws)**i,kx=i=>Math.log(i/Ws)/Math.log(ao/Ws),Ox=i=>js*(oo/js)**i,zx=i=>Math.log(i/js)/Math.log(oo/js),Yi=(i,e,t)=>Math.min(t,Math.max(e,i));function ji(i){i!=="massNum"&&(ne("massNum").value=+ut.mass.toPrecision(4)),i!=="mass"&&(ne("mass").value=kx(ut.mass)),i!=="zNum"&&(ne("zNum").value=+ut.z.toPrecision(3)),i!=="z"&&(ne("z").value=zx(ut.z)),i!=="rotNum"&&(ne("rotNum").value=ut.rot.toFixed(2)),i!=="rot"&&(ne("rot").value=ut.rot),ne("feh").textContent=`[Fe/H] ${Ic(ut.z)>=0?"+":"\u2212"}${bt(Math.abs(Ic(ut.z)).toFixed(2))}`,document.querySelectorAll("#winds button").forEach(e=>e.classList.toggle("on",e.dataset.v===ut.winds)),document.querySelectorAll("#presets button").forEach((e,t)=>{let n=Hc[t];e.classList.toggle("on",n.mass===ut.mass&&n.z===ut.z&&n.rot===ut.rot)}),ne("extrap").hidden=ut.mass<=100}function Hs(){try{let i=performance.now();ot=md({mass:ut.mass,z:ut.z,vfrac:ut.rot,winds:ut.winds}),fn&&fn.setTrackInfo(ot.n,performance.now()-i)}catch(i){throw Ad(I("fatal.physics")+i.message),i}_i=new Bs(ot),Cd(),Ar=!0}function Cd(){let i=zs(ot,0),e=xc(i.m,i.r);ne("veq").textContent=`${Je(i.veq)} km/s`;let t=ot.summary.tms,[n,s]=t?wd(t):["\u2014",""];ne("zams").innerHTML=`<dt>${I("zams.radius")}</dt><dd>${Je(i.r)} R\u2609</dd><dt>${I("zams.lum")}</dt><dd>${Je(i.l)} L\u2609</dd><dt>${I("zams.teff")}</dt><dd>${Math.round(i.teff).toLocaleString(gi()==="sl"?"sl-SI":"en-GB")} K</dd><dt>${I("zams.spt")}</dt><dd>${Lc(i)}</dd><dt>${I("zams.vcrit")}</dt><dd>${Je(e)} km/s</dd><dt>${I("zams.tms")}</dt><dd>${n} ${s}</dd>`}function Bx(){let i=ne("presets");Hc.forEach(n=>{let s=document.createElement("button");s.textContent=I(n.key),s.onclick=()=>{ut={...ut,mass:n.mass,z:n.z,rot:n.rot},ji(),Hs()},i.appendChild(s)});let e=(n,s)=>ne(n).addEventListener("input",()=>{s(ne(n).value),ji(n),Hs()});e("mass",n=>{ut.mass=+Fx(+n).toPrecision(3)}),e("z",n=>{ut.z=+Ox(+n).toPrecision(2)}),e("rot",n=>{ut.rot=+n});let t=(n,s,r,o)=>ne(n).addEventListener("change",()=>{let l=parseFloat(ne(n).value);Number.isFinite(l)&&(ut[s]=Yi(l,r,o)),ji(),Hs()});t("massNum","mass",Ws,ao),t("zNum","z",js,oo),t("rotNum","rot",0,.95),document.querySelectorAll("#winds button").forEach(n=>{n.onclick=()=>{ut.winds=n.dataset.v,ji(),Hs()}}),ne("start").onclick=Rd,document.querySelectorAll("#langSetup button").forEach(n=>{n.onclick=()=>Wc(n.dataset.lang)}),ji(),Hs()}function Rd(){Qe=new Qa(ot),_i=new Bs(ot),Qn="sim",document.body.classList.replace("mode-setup","mode-sim"),requestAnimationFrame(Kn),Xi=0,so=[],Vs=0,Ix=0,Jn.reset(),ne("caption").hidden=!0,ne("endcard").hidden=!0,at.resetView(),Pd(),Cn()}function Hx(){Qn="setup",document.body.classList.replace("mode-sim","mode-setup"),document.body.classList.remove("hud-hidden"),Qe=null,Ar=!0,at.resetView(),ne("unhide").hidden=!0,requestAnimationFrame(Kn),_i=new Bs(ot),Jn.reset()}function Cn(){ne("bPause").textContent=Qe.paused?I("bar.resume"):I("bar.pause"),ne("bAuto").classList.toggle("on",Qe.auto),ne("bFrame").classList.toggle("on",at.autoFrame),ne("bRefs").classList.toggle("on",at.showRefs),ne("bAct").classList.toggle("on",Cr),ne("mult").textContent=Qe.auto?I("bar.autoMult",{m:Qe.mult>=1?Qe.mult:"1/"+1/Qe.mult}):Ed(Qe.manual)}function Vx(){ne("bPause").onclick=()=>{Qe.paused=!Qe.paused,Cn()},ne("bSlower").onclick=()=>{Qe.slower(),Cn()},ne("bFaster").onclick=()=>{Qe.faster(),Cn()},ne("bAuto").onclick=()=>{Qe.setAuto(!Qe.auto),Cn()},ne("bFrame").onclick=()=>{at.autoFrame=!at.autoFrame,at.autoFrame&&at.resetView(),Cn()},ne("bRefs").onclick=()=>{at.showRefs=!at.showRefs,Cn()},ne("bAct").onclick=()=>{Cr=!Cr,Cn()},ne("actClock").onclick=()=>{Jn.cycleClock(),Xs=0},ne("bHide").onclick=ne("unhide").onclick=()=>{let i=document.body.classList.toggle("hud-hidden");ne("unhide").hidden=!i||Qn!=="sim",Kn()},ne("bFps").onclick=ne("bFpsSetup").onclick=()=>zc(!fn.on),ne("caption").onclick=()=>{ne("caption").hidden=!0,Vs=0,Gc=0},ne("bSetup").onclick=Hx,ne("bLang").onclick=()=>Wc(gi()==="sl"?"en":"sl"),window.addEventListener("keydown",i=>{if(i.target.tagName==="INPUT")return;if(i.key.toLowerCase()==="p"&&!i.ctrlKey&&!i.metaKey){zc(!fn.on);return}if(Qn!=="sim")return;let e=i.key.toLowerCase();e===" "?(i.preventDefault(),ne("bPause").click()):e==="+"||e==="="?ne("bFaster").click():e==="-"||e==="_"?ne("bSlower").click():e==="a"?ne("bAuto").click():e==="f"?ne("bFrame").click():e==="r"?ne("bRefs").click():e==="m"?ne("bAct").click():e==="h"?ne("bHide").click():e==="l"&&ne("bLang").click()})}function Gx(i,e,t){let n=ne("caption");n.hidden=!1,n.classList.remove("fade"),n.querySelector("h2").textContent=i,n.querySelector("p").textContent=e,Vs=performance.now()+t*1e3,Gc=performance.now()}function Wx(i,e){let t=ot.events;for(;Xi<t.length&&t[Xi].t<=e;){let s=t[Xi++];s.t<i-1||(so.push(s),s.type==="collapse"&&ot.info.transient&&ot.info.transient.kind!=="failed"&&at.flash(ot.info.transient.kind==="PISN"?8:6))}let n=performance.now();if(so.length&&(n>Vs-3e3||n-Gc>5e3)){let s=so.shift();Bc=s;let[r,o]=Dc(s,ot);Gx(r,o,Math.min(16,6+o.length/28))}else n>Vs?ne("caption").hidden=!0:n>Vs-500&&ne("caption").classList.add("fade")}function Pd(){let i=ne("hr"),e=Math.min(window.devicePixelRatio||1,2),t=320,n=250;i.width=t*e,i.height=n*e;let s=ot.cols,r=ot.n,o=1/0,l=-1/0,c=1/0,a=-1/0,h=new Float64Array(r);for(let M=0;M<r;M++){if(h[M]=Math.log10(5772)+.25*(s.logl[M]-2*s.logr[M]),s.kw[M]>=13||s.ph[M]===dt)continue;let T=Math.max(s.logl[M],-5);s.logl[M]<-5||(o=Math.min(o,h[M]),l=Math.max(l,h[M]),c=Math.min(c,T),a=Math.max(a,T))}if(o=Math.min(o,3.45)-.05,l=Math.max(l,3.9)+.05,c-=.3,a+=.3,a-c<2){let M=(a+c)/2;c=M-1,a=M+1}let u=40,d=14,p=8,x=26,_=M=>u+(l-M)/(l-o)*(t-u-d),m=M=>p+(a-M)/(a-c)*(n-p-x);kc={X:_,Y:m,lMin:c,lMax:a,tMin:o,tMax:l,lt:h};let f=document.createElement("canvas");f.width=i.width,f.height=i.height;let g=f.getContext("2d");g.scale(e,e),g.font='10px "Cascadia Mono", Consolas, monospace',g.fillStyle="#8b93a1",g.strokeStyle="rgba(255,255,255,.08)",g.lineWidth=1;for(let M of[2500,5e3,1e4,2e4,5e4,1e5,2e5]){let T=Math.log10(M);T<o||T>l||(g.beginPath(),g.moveTo(_(T),p),g.lineTo(_(T),n-x),g.stroke(),g.textAlign="center",g.fillText(M>=1e3?M/1e3+"k":M,_(T),n-x+12))}let v=a-c>7?2:1;for(let M=Math.ceil(c);M<=a;M+=v)g.beginPath(),g.moveTo(u,m(M)),g.lineTo(t-d,m(M)),g.stroke(),g.textAlign="right",g.fillText("10"+Vc(M),u-5,m(M)+3);g.textAlign="center",g.fillText(I("hr.x"),(u+t-d)/2,n-2),g.save(),g.translate(9,(p+n-x)/2),g.rotate(-Math.PI/2),g.fillText(I("hr.y"),0,0),g.restore(),g.save(),g.beginPath(),g.rect(u,p,t-u-d,n-p-x),g.clip(),g.lineWidth=1.4,g.lineJoin="round";for(let M=1;M<r;M++){if(s.kw[M]>=13||s.kw[M-1]>=13)continue;let T=s.ph[M]===dt||s.ph[M-1]===dt;g.strokeStyle=T?"rgba(255,255,255,.18)":Cc(10**h[M]),g.globalAlpha=T?1:.9,g.beginPath(),g.moveTo(_(h[M-1]),m(s.logl[M-1])),g.lineTo(_(h[M]),m(s.logl[M])),g.stroke()}g.restore(),Td=f}function jx(i){let e=ne("hr"),t=e.getContext("2d"),n=e.width/320;if(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.width,e.height),t.drawImage(Td,0,0),i.kw>=13&&i.ph!==dt)return;t.setTransform(n,0,0,n,0,0);let s=Yi(kc.X(Math.log10(i.teff)),40,312),r=Yi(kc.Y(i.logl),8,224);t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),t.arc(s,r,5,0,7),t.stroke(),t.fillStyle=Cc(Yi(i.teff,1e3,4e5)),t.beginPath(),t.arc(s,r,2.6,0,7),t.fill()}var Xx=i=>bt(i>=.995?"100":i>=.1?(i*100).toFixed(0):i>=.001?(i*100).toFixed(1):i>0?"<0.1":"0")+" %";function Fc(i){return i>0?i>=365.25*24?I("every.hour",{n:Je(i/365.25/24,2)}):i>=365.25?I("every.day",{n:Je(i/365.25,2)}):i>=1?I("every.year",{n:Je(i,2)}):I("every.once",{n:Je(1/i,2)}):I("every.none")}function qx(i){i.pulseVis=_i.pulseVis;let e=od(i,ot);ne("burnHead").textContent=e.headline||"",ne("burnList").innerHTML=e.sources.map(s=>`<li class="${s.frac===null?"nofrac":""}"><div class="row"><span>${s.zone?`<em>${I("zone."+s.zone)}</em>`:""}${s.name}</span><b>${s.frac===null?"":Xx(s.frac)}</b></div>`+(s.frac===null?"":`<div class="bar"><i style="width:${(Math.max(0,Math.min(1,s.frac))*100).toFixed(1)}%"></i></div>`)+(s.note?`<small>${s.note}</small>`:"")+"</li>").join(""),ne("burnNote").textContent=e.note||"";let t=Oc,n=ne("actBody");if(!t||!t.active){let s=i.kw>=10||i.ph===dt?I("act.none.remnant"):!(t&&t.tauConv>0)||i.teff>8e3?I("act.none.radiative"):I("act.none.slow");n.innerHTML=`<p>${s}</p>`,ne("actClockRow").hidden=!0;return}ne("actClockRow").hidden=!Cr,n.innerHTML=`<dl><dt>${I("act.rossby")}</dt><dd>${Je(t.rossby,2)}${t.saturated?I("act.saturated"):""}</dd><dt>${I("act.xray")}</dt><dd>10${Vc(Math.log10(t.rx).toFixed(1)).replace(".","\xB7")}</dd><dt>${I("act.flares32")}</dt><dd>${Fc(t.flareRate(1e32))}</dd><dt>${I("act.flares30")}</dt><dd>${Fc(t.flareRate(1e30))}</dd><dt>${I("act.cme")}</dt><dd>${Fc(t.cmePerDay*365.25)}</dd><dt>${I("act.spots")}</dt><dd>${t.spotFraction>=.01?(t.spotFraction*100).toFixed(0):Je(t.spotFraction*100,1)} %</dd></dl>`,ne("actClock").textContent=Jn.usingSimRate?I("act.simRate"):Jn.clockLabel,ne("actShown").textContent=Jn.eMin>15e27?I("act.shownAbove",{e:Je(Jn.eMin,1)}):""}var Xs=0;function Yx(i,e){let t=performance.now();if(t-Xs<66)return;Xs=t;let[n,s]=wd(i.t);ne("age").textContent=n,ne("ageUnit").textContent=s,ne("phase").textContent=gd(i,ot),ne("speed").textContent=(Qe.paused&&ro==="wide"?I("hud.paused"):"")+Ed(Qe.auto?Qe.autoRate():Qe.manual);let r=at.exposureEV;ne("exposure").textContent=e.kind==="bh"||e.kind==="none"?"\u2014":I(ro==="wide"?"hud.ev":"hud.evShort",{ev:`${r>=0?"+":"\u2212"}${bt(Math.abs(r).toFixed(1))}`});let o=2*at.camDist*Math.tan(16*Math.PI/180)*(at.w/at.h);ne("scale").textContent=Px(o);let l=i.kw>=13&&i.ph!==dt;ne("iMass").textContent=i.kw===15&&i.ph!==dt?"0":`${Je(i.m,4)} M\u2609`,ne("iRad").textContent=i.kw===15&&l?"\u2014":i.r>=40?`${Je(i.r)} R\u2609 (${Je(i.r/Gi)} ${I("len.au")})`:i.r<.2?`${Je(i.r)} R\u2609 (${Je(i.r*an)} km)`:`${Je(i.r,4)} R\u2609`,ne("iLum").textContent=i.kw>=14&&l?"\u2014":`${Je(i.l)} L\u2609`,ne("iTeff").textContent=i.kw>=14&&l?"\u2014":`${Je(i.teff,4)} K`,ne("iSpt").textContent=Lc(i),ne("iRot").textContent=i.kw>=10||i.ph===dt?I("hud.notModelled"):i.veq<.005?`< ${bt("0.01")} km/s`:`${Je(i.veq)} km/s \xB7 ${i.period>3e3?Je(i.period/365.25)+" "+I("per.yr"):Je(i.period)+" "+I("per.d")}`,ne("iMdot").textContent=i.mdot>1e-16?`${Je(i.mdot,2)} ${I("mdot.unit")}`:"\u2014";let c=[];ot.summary.extrapolated&&c.push(I("badge.extrap")),i.ph!==En&&i.ph!==2&&c.push(I("badge.schematic")),i.pulsing&&c.push(I(_i.pulseVis<.99?"badge.pulseFast":"badge.pulse",{n:i.pulseIndex})),_i.spinCapped&&c.push(I("badge.spin")),i.w>.97&&c.push(I("badge.crit")),i.t>br&&c.push(I("badge.universe")),ne("badges").innerHTML=c.map(h=>`<span>${h}</span>`).join(""),ne("progress").firstElementChild.style.width=(Qe.progress*100).toFixed(2)+"%",jx(i),qx(i);let a=ne("endcard");if(Qe.ended&&a.hidden){a.hidden=!1;let h=ot.summary.kwRem;a.querySelector("p").textContent=h===15?I("end.none"):h===14?I("end.bh",{m:Je(ot.summary.remMass),d:Je(2.598*i.r*an*2)}):h===13?I("end.ns",{m:Je(ot.summary.remMass)}):I("end.wd",{m:Je(ot.summary.remMass),T:$a}),Qe.paused||(Qe.paused=!0,Cn())}else Qe.ended||(a.hidden=!0)}var Sd=performance.now();function Id(i){requestAnimationFrame(Id);let e=Math.max(0,(i-Sd)/1e3),t=Math.min(.1,e);if(Sd=i,!ot)return;let n=performance.now(),s,r;if(Qn==="sim"){let h=Qe.t,u=Qe.step(t);r=Qe.paused?0:Qe.rate,s=zs(ot,u,{pulseVisibility:_i.pulseVis}),Wx(h,u)}else s=zs(ot,0),r=2/365.25;let o=_i.view(s,r,t);Oc=fd(s),Jn.update(s,Oc,t,Qn==="sim"&&Qe.paused?1/0:r),o.activity=Cr?Jn.view(s):null,Ar&&(o.snap=!0,Ar=!1,at.frameR=o.frameR);let l=performance.now();at.update(o,t),fn.on&&fn.beginGpu(),at.render(),fn.on&&fn.endGpu();let c=performance.now();Qn==="sim"&&Yx(s,o);let a=performance.now();fn.on&&fn.record(e*1e3,l-n,c-l,a-c),window.__zvezda={s,v:o,pacer:Qe,track:ot,renderer:at}}function $x(){Sc(Ux());try{at=new Ka(ne("gl"),ne("labels"))}catch(e){Ad(I("fatal.webgl")+`

`+e.message);return}if(fn=new io(at,{box:ne("perf"),fps:ne("perfFps"),frame:ne("perfFrame"),graph:ne("perfGraph"),rows:ne("perfRows"),track:ne("perfTrack")}),ne("version").textContent="v"+bd,window.addEventListener("resize",()=>{at.resize(),Kn()}),window.addEventListener("orientationchange",()=>setTimeout(()=>{at.resize(),Kn()},200)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{at.resize(),Kn()}),Bx(),Vx(),Dx(),Nx(),Wc(gi()),zc(qi.get("fps")==="1"||new URLSearchParams(location.search).get("fps")==="1"),window.ResizeObserver){let e=new ResizeObserver(()=>Kn());for(let t of["clock","bar","panels","setup","caption"])e.observe(ne(t))}Kn();let i=new URLSearchParams(location.search);i.has("mass")&&(ut.mass=Yi(+i.get("mass"),Ws,ao),ut.z=Yi(+(i.get("z")??.02),js,oo),ut.rot=Yi(+(i.get("rot")??0),0,.95),ut.winds=i.get("winds")==="hurley"?"hurley":"vink",ji(),Hs()),i.get("start")&&(Rd(),i.has("seek")&&(Qe.tau=+i.get("seek")*Qe.total,Qe.t=Qe.tOf(Qe.tau),Xi=ot.events.findIndex(e=>e.t>Qe.t),Xi<0&&(Xi=ot.events.length),Ar=!0),i.get("pause")&&(Qe.paused=!0,Cn())),requestAnimationFrame(Id)}$x();})();
