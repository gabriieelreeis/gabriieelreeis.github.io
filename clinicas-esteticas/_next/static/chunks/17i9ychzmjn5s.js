(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,58288,a=>{"use strict";var b=a.i(34793),c=a.i(71515);function d(a,b,c){let d=[];for(let a=0;a<=b;a++)d.push([(a/b)**.8,Math.PI/2]);for(let a=1;a<=c;a++)d.push([1,Math.PI/2-a/c*Math.PI*.95]);let e=new Float32Array(d.length*(a+1)*4),f=0;for(let[b,c]of d)for(let d=0;d<=a;d++){let g=d/a*Math.PI*2;e.set([Math.cos(g),Math.sin(g),b,c],f),f+=4}let g=new Uint16Array((d.length-1)*a*6);f=0;for(let b=0;b<d.length-1;b++)for(let c=0;c<a;c++){let d=b*(a+1)+c,e=d+a+1;g.set([d,d+1,e,e,d+1,e+1],f),f+=6}return{vertices:e,indices:g}}var e=a.i(68832);let f=a=>{let b=Number.parseInt(a.slice(1),16);return[(b>>16)/255,(b>>8&255)/255,(255&b)/255]};function g({colors:a,scheme:b}){let c=f(a.lamina),d=f(a.glow),e="dark"===b,h=c.map((a,b)=>e?.4*a:a*(.24+.56*d[b]));return{background:f(a.background),glow:d,lamina:c,shade:h,darkness:+!!e}}let h=`
precision highp float;
uniform vec4 uTouches[6];
uniform float uTouchShare;
uniform float uTime;
uniform float uWave;
uniform vec2 uSpan;
uniform vec2 uCenter;

float waveMix(float distanceFromLight) {
  return smoothstep(-0.3, 0.3, uWave * 2.6 - 0.3 - min(distanceFromLight, 1.95));
}
`,i=`#version 300 es
${h}
in vec4 aSlab;
uniform mat4 uViewProjection;
uniform vec4 uPose;
uniform vec4 uShape;
uniform vec4 uRelief;
uniform float uFold;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
out vec2 vEdge;
out float vHeight;

float relief(vec2 p) {
  float t = uTime * 0.35 + uRelief.z;
  float along = p.x * 0.8 + p.y * 0.6;
  float across = p.x * 0.6 - p.y * 0.8;
  float h = sin(along * uRelief.y * 1.25 + t + sin(across * 1.1 + t * 0.4) * 0.7) * 0.85;
  h += sin(across * uRelief.y * 0.8 - t * 0.7) * 0.4;
  float ripple = sin(along * uRelief.y * 4.2 + sin(across * 1.3 + uRelief.z) * 1.3 + t * 0.5);
  h += uFold * ripple * (0.6 + 0.4 * sin(across * 1.7 + uRelief.z));
  h *= uRelief.x;
  h += uRelief.w * dot(p, p) * 0.16;
  for (int i = 0; i < 6; i++) {
    vec2 d = p - uTouches[i].xy;
    float q = dot(d, d) / 0.26;
    h -= uTouches[i].z * uTouchShare * 0.22 * (1.0 - 0.32 * q) * exp(-q);
  }
  return h;
}

void main() {
  vec2 dir = aSlab.xy;
  vec2 bent = pow(abs(dir) / uShape.xy, vec2(uShape.w));
  float radius = pow(bent.x + bent.y, -1.0 / uShape.w);
  float angle = atan(dir.y, dir.x);
  radius *= 1.0 + 0.014 * sin(angle * 2.0 + uRelief.z) + 0.016 * sin(angle * 3.0 - uRelief.z * 2.0);
  vec2 outward = normalize(sign(dir) * pow(abs(dir) / uShape.xy, vec2(uShape.w - 1.0)) / uShape.xy);

  float rim = uShape.z;
  vec2 p = dir * (radius - rim) * aSlab.z + outward * rim * cos(aSlab.w) * step(0.999, aSlab.z);
  float taper = 1.0 - 0.35 * pow(aSlab.z, 5.0);
  float y = relief(p) + rim * sin(aSlab.w) * taper;

  float e = 0.02;
  vec3 top = normalize(vec3(relief(p - vec2(e, 0.0)) - relief(p + vec2(e, 0.0)), 2.0 * e, relief(p - vec2(0.0, e)) - relief(p + vec2(0.0, e))));
  float roll = smoothstep(0.72, 1.0, aSlab.z) * 0.35;
  top = normalize(top + vec3(outward.x, 0.0, outward.y) * roll);
  vec3 normal = normalize(top * sin(aSlab.w) + vec3(outward.x, 0.0, outward.y) * cos(aSlab.w));

  float c = cos(uPose.w);
  float s = sin(uPose.w);
  mat3 turn = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
  vWorld = turn * vec3(p.x, y, p.y) + uPose.xyz;
  vNormal = turn * normal;
  vLocal = p;
  vHeight = relief(p) / max(uRelief.x, 0.01);
  vEdge = vec2((1.0 - aSlab.z) * radius, sin(aSlab.w));
  gl_Position = uViewProjection * vec4(vWorld, 1.0);
}
`,j=`#version 300 es
${h}
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
in vec2 vEdge;
in float vHeight;
uniform int uPass;
uniform vec3 uEye;
uniform vec4 uLamp;
uniform float uDensity;
uniform float uGrain;
uniform float uOpacity;
uniform float uDepth;
uniform vec4 uAbove;
uniform vec4 uAboveShape;
uniform vec3 uLaminaA;
uniform vec3 uLaminaB;
uniform vec3 uGlowA;
uniform vec3 uGlowB;
uniform vec3 uShadeA;
uniform vec3 uShadeB;
uniform vec2 uDarkness;
out vec4 color;

vec2 hash(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.xx + p.yx) * p.xy * 47.0);
}

/* Distance to the fine furrows of the surface. */
float furrows(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  float first = 8.0;
  float second = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 r = g + hash(cell + g) - f;
      float d = dot(r, r);
      if (d < first) { second = first; first = d; } else if (d < second) { second = d; }
    }
  }
  return sqrt(second) - sqrt(first);
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 toEye = uEye - vWorld;
  float away = length(toEye);
  vec3 V = toEye / away;

  float mixed = waveMix(length(vLocal) * 0.55 + (2.0 - uDepth) * 0.28);
  float crest = 4.0 * mixed * (1.0 - mixed);
  vec3 lamina = mix(uLaminaA, uLaminaB, mixed);
  vec3 glow = mix(uGlowA, uGlowB, mixed);
  vec3 shade = mix(uShadeA, uShadeB, mixed);
  lamina = mix(lamina, shade, uDepth * 0.17);
  float darkness = mix(uDarkness.x, uDarkness.y, mixed);

  float fine = 0.0;
  if (uGrain > 0.0) {
    float f = smoothstep(0.0, 0.7, furrows(vLocal * 34.0 + sin(vLocal.yx * 6.0) * 0.4));
    float detail = uGrain * clamp(1.0 - fwidth(vLocal.x) * 70.0, 0.0, 1.0);
    fine = (1.0 - f) * detail * 0.6;
    N = normalize(N + vec3(dFdx(f), 0.0, dFdy(f)) * 0.24 * detail);
  }

  float press = 0.0;
  float touch = 0.0;
  for (int i = 0; i < 6; i++) {
    vec2 d = vLocal - uTouches[i].xy;
    float q = dot(d, d);
    press += uTouches[i].z * exp(-q / 0.16);
    touch += uTouches[i].w * (1.5 * exp(-q / 0.05) + 0.6 * exp(-q / 0.45));
  }
  press *= uTouchShare;
  touch *= uTouchShare;

  float facing = max(dot(N, V), 0.0);
  float inner = smoothstep(0.0, 0.55, vEdge.x);
  float rim = 1.0 - smoothstep(0.0, 0.3, vEdge.x);
  float body = mix(0.42, 1.0, inner) * (1.0 - 0.5 * clamp(press, 0.0, 1.0)) / mix(1.0, max(facing, 0.28), 0.55);
  float thick = uDensity * body;

  vec2 toLamp = vLocal - uLamp.xy;
  float reach = dot(toLamp, toLamp) / (uLamp.z * uLamp.z);
  float folds = clamp(1.0 - vHeight * 0.3, 0.35, 1.6);
  float lamp = uLamp.w * folds * exp(-reach);
  float light = lamp * (1.0 - 0.18 * fine) + touch + crest * 0.9;
  light += rim * 0.5 * uLamp.w * exp(-dot(toLamp, toLamp) / 5.0);
  float edge = (1.0 - smoothstep(0.35, 0.95, vEdge.y)) * step(vEdge.x, 0.001);
  light += edge * (0.35 + 1.1 * uLamp.w * exp(-dot(toLamp, toLamp) / 2.6));
  float lit = 1.0 - exp(-light * 1.2);

  vec3 key = normalize(vec3(-0.45, 0.9, 0.35));
  float wrap = clamp(dot(N, key) * 0.62 + 0.38, 0.0, 1.0);
  float shadow = 0.0;
  if (uAbove.w > 0.0) {
    vec2 q = (vWorld.xz - uAbove.xz) / uAboveShape.xy;
    float inside = pow(pow(abs(q.x), 2.6) + pow(abs(q.y), 2.6), 1.0 / 2.6);
    float soft = 0.16 + 0.22 * max(uAbove.y - vWorld.y, 0.0);
    shadow = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, inside)) * uAbove.w * 0.5;
  }

  vec3 base = mix(shade, lamina, clamp(wrap * (1.0 - shadow) * 1.12, 0.0, 1.0));
  vec3 deep = mix(shade, glow * vec3(0.96, 0.86, 0.86), 0.6);
  vec3 hot = mix(glow, vec3(1.0, 0.96, 0.86), 0.82);
  vec3 tone = mix(base, deep, smoothstep(0.02, 0.5, lit) * mix(0.3, 0.8, darkness));
  tone = mix(tone, glow, smoothstep(0.1, 0.62, lit));
  tone = mix(tone, hot, smoothstep(0.5, 1.0, lit) * 0.92);
  tone *= 1.0 - fine * 0.1;

  float alpha = 1.0 - exp(-thick * (1.15 + lit * 0.6));
  float cover = mix(0.86, 1.0, lit);
  vec3 half_ = normalize(key + V);
  float gloss = max(dot(N, half_), 0.0);
  float fresnel = pow(1.0 - facing, 3.0);
  vec3 sheen = mix(vec3(1.0), lamina, 0.25) * (pow(gloss, 90.0) * 0.4 + pow(gloss, 16.0) * 0.12) * (1.0 - fine * 0.7);
  sheen += mix(lamina, vec3(1.0), 0.5) * fresnel * 0.22;
  sheen *= mix(1.0, 0.55, darkness) * (1.0 - lit * 0.75);

  float near = smoothstep(0.5, 2.4, away);
  float present = uOpacity * near;
  if (uPass == 0) {
    vec3 through = mix(vec3(1.0), mix(lamina, vec3(1.0), 0.25), min(thick, 1.0)) * (1.0 - alpha * cover);
    color = vec4(mix(vec3(1.0), through, present), 1.0);
  } else {
    color = vec4((tone * alpha * cover + sheen) * present, 1.0);
  }
}
`,k=`#version 300 es
in vec4 aSlab;
out vec2 vScreen;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vScreen = corner + aSlab.xy * 0.0;
  gl_Position = vec4(corner, 0.0, 1.0);
}
`,l=`#version 300 es
${h}
in vec2 vScreen;
uniform vec3 uBackgroundA;
uniform vec3 uBackgroundB;
uniform vec3 uGlowA;
uniform vec3 uGlowB;
uniform vec2 uDarkness;
out vec4 color;

float noise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2 p = (vScreen - uCenter) * uSpan;
  float d = length(p * vec2(0.85, 1.0));
  float mixed = waveMix(d * 0.62 + 0.1);
  vec3 background = mix(uBackgroundA, uBackgroundB, mixed);
  vec3 glow = mix(uGlowA, uGlowB, mixed);
  float halo = exp(-d * d * 1.5) * mix(0.5, 0.3, mix(uDarkness.x, uDarkness.y, mixed));
  halo *= smoothstep(1.0, 0.72, abs(vScreen.y));
  halo += 4.0 * mixed * (1.0 - mixed) * 0.22;
  vec3 bloom = mix(mix(glow, vec3(1.0), 0.55), glow, mix(uDarkness.x, uDarkness.y, mixed));
  color = vec4(mix(background, bloom, halo) + (noise(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}
`,m=(a,b,c,d,e=1)=>({x:a,y:b,z:c,turn:d,opacity:e}),n=[{azimuth:-.72,elevation:.46,distance:6.5,aside:.98,tall:1.1,drop:.5,target:[0,0,0],laminae:[m(-.1,.72,.05,.05),m(.04,0,-.04,-.08),m(.12,-.72,.02,.1)],lamps:[.6,.8,1],lampAt:[.9,-.7]},{azimuth:-.5,elevation:.62,distance:6.7,aside:.98,tall:1.6,drop:.38,target:[0,0,0],laminae:[m(-.05,.95,0,.06),m(.06,0,0,-.06),m(.1,-.95,0,.12)],lamps:[.42,.42,.42],lampAt:[.7,-.85]},{azimuth:-.95,elevation:.26,distance:5.4,aside:-1.04,tall:1.16,drop:.98,target:[0,0,0],laminae:[m(0,1.05,0,.1),m(0,0,0,0),m(0,-1.05,0,-.1)],lamps:[.75,.75,.75],lampAt:[.2,-.9]},{azimuth:-.42,elevation:.68,distance:4.1,aside:1.14,tall:1.7,drop:.68,target:[-.25,1.1,.15],laminae:[m(0,1.15,0,.04),m(.1,-.2,-.1,-.16),m(.25,-1.25,-.2,.25)],lamps:[1,.4,.4],lampAt:[.75,-.95]},{azimuth:.3,elevation:.6,distance:4.7,aside:1.14,tall:1.14,drop:.57,target:[-.15,.2,0],laminae:[m(-.1,1.2,-.9,-.12,.85),m(0,0,0,.1),m(.2,-1.4,-.1,.3)],lamps:[.4,1,.4],lampAt:[.3,-1.1]},{azimuth:.7,elevation:.62,distance:4.6,aside:1.24,tall:1.12,drop:.57,target:[-.15,-1.1,0],laminae:[m(-.4,1.5,-1.6,-.1,.6),m(-.5,-.15,-.9,-.1,.85),m(0,-1.35,0,0)],lamps:[.2,.35,1.1],lampAt:[-.5,-1]},{azimuth:.62,elevation:.44,distance:6.9,aside:-1,tall:1.12,drop:.58,target:[0,0,0],laminae:[m(0,.46,0,.03),m(.02,0,0,-.03),m(.05,-.46,0,.05)],lamps:[1,1,1],lampAt:[.9,.1]}];function o(a){let b=Math.round(a)-3;return b>0&&b<3?b:0}let p=(a,b,c)=>({x:(0,e.h)(a.x,b.x,c),y:(0,e.h)(a.y,b.y,c),z:(0,e.h)(a.z,b.z,c),turn:(0,e.h)(a.turn,b.turn,c),opacity:(0,e.h)(a.opacity,b.opacity,(0,e.Y)(1.25*c))});function q(a){let b=Math.min(Math.floor(a),n.length-2),c=(0,e.Y)(a-b),d=n[b],f=n[b+1];return{azimuth:(0,e.h)(d.azimuth,f.azimuth,c),elevation:(0,e.h)(d.elevation,f.elevation,c),distance:(0,e.h)(d.distance,f.distance,c),aside:(0,e.h)(d.aside,f.aside,c),tall:(0,e.h)(d.tall,f.tall,c),drop:(0,e.h)(d.drop,f.drop,c),target:[(0,e.h)(d.target[0],f.target[0],c),(0,e.h)(d.target[1],f.target[1],c),(0,e.h)(d.target[2],f.target[2],c)],laminae:[p(d.laminae[0],f.laminae[0],c),p(d.laminae[1],f.laminae[1],c),p(d.laminae[2],f.laminae[2],c)],lampAt:[(0,e.h)(d.lampAt[0],f.lampAt[0],c),(0,e.h)(d.lampAt[1],f.lampAt[1],c)],lamps:[(0,e.h)(d.lamps[0],f.lamps[0],c),(0,e.h)(d.lamps[1],f.lamps[1],c),(0,e.h)(d.lamps[2],f.lamps[2],c)]}}let r=[{shape:[1.75,1.6,.03,4],relief:[.1,1.5,.4,.1],fold:.1,density:.62,grain:1},{shape:[1.7,1.55,.05,4],relief:[.11,1.35,1.7,.08],fold:.16,density:.95,grain:0},{shape:[1.8,1.65,.08,4],relief:[.12,1.5,3.4,.04],fold:.42,density:1.2,grain:0}];function s(a,b,c){let d=a.createProgram();for(let[e,f]of[[a.VERTEX_SHADER,b],[a.FRAGMENT_SHADER,c]]){let b=a.createShader(e);a.shaderSource(b,f),a.compileShader(b),a.attachShader(d,b)}a.bindAttribLocation(d,0,"aSlab"),a.linkProgram(d);let e=new Map,f=b=>(e.has(b)||e.set(b,a.getUniformLocation(d,b)),e.get(b));return{program:d,check(){if(a.getProgramParameter(d,a.LINK_STATUS))return;let b=a.getAttachedShaders(d)?.map(b=>a.getShaderInfoLog(b));throw Error(`Shader: ${b?.join("\n")}
${a.getProgramInfoLog(d)}`)},number:(b,c)=>a.uniform1f(f(b),c),integer:(b,c)=>a.uniform1i(f(b),c),vector:(b,c)=>{(({2:a.uniform2fv,3:a.uniform3fv,4:a.uniform4fv})[c.length]??a.uniform4fv).call(a,f(b),c)},matrix:(b,c)=>a.uniformMatrix4fv(f(b),!1,c)}}a.s(["createScene",0,function(a,{quality:f,style:h,still:m=!1,onFirstFrame:n,onLost:p}){let t,u,v,w,x,y,z=a.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:m,powerPreference:"low-power"});if(!z)throw Error("WebGL 2 is not available.");let A="high"===f,B=s(z,i,j),C=s(z,k,l);B.check(),C.check();let D=A?d(168,60,12):d(112,42,8);z.bindVertexArray(z.createVertexArray()),z.bindBuffer(z.ARRAY_BUFFER,z.createBuffer()),z.bufferData(z.ARRAY_BUFFER,D.vertices,z.STATIC_DRAW),z.bindBuffer(z.ELEMENT_ARRAY_BUFFER,z.createBuffer()),z.bufferData(z.ELEMENT_ARRAY_BUFFER,D.indices,z.STATIC_DRAW),z.enableVertexAttribArray(0),z.vertexAttribPointer(0,4,z.FLOAT,!1,0,0),z.enable(z.CULL_FACE);let E=(t=new Float32Array(24),u=0,v=0,w=0,x=1,y=null,{data:t,get resting(){if(w>.01||Math.abs(u)>.004)return!1;for(let a=1;a<6;a++)if(t[4*a+3]>.01)return!1;return!0},update(a,b,c){let d=a?b:0;v+=((d-u)*120-13*v)*c,u+=v*c,w+=(d-w)*(1-Math.exp(-c*(a?9:2.2)));for(let a=1;a<6;a++)t[4*a+2]*=Math.exp(-(7*c)),t[4*a+3]*=Math.exp(-(2*c));if(a){y&&Math.hypot(a[0]-y[0],a[1]-y[1])>.34&&(t.set([y[0],y[1],.4*u,.62*w],4*x),x=5===x?1:x+1,y=[...a]),y??=[...a];let b=w<.05?1:1-Math.exp(-(16*c));t[0]+=(a[0]-t[0])*b,t[1]+=(a[1]-t[1])*b}else y=null;t[2]=u,t[3]=w},place(a,b,c){t.fill(0),t.set([a,b,c,c])}}),F=g(h),G=F,H=1,I=c.f.targetCue,J=0,K=[0,0,0],L=Math.min(window.devicePixelRatio||1,A?2:1.75),M=0,N=0,O=0,P=!1,Q=!1,R=!0,S={scale:[1,1],shift:[0,0]},T=!0,U=[1,1];function V(){let b=a.clientWidth||1,c=a.clientHeight||1;a.width=Math.round(b*L),a.height=Math.round(c*L);let d=(T=b>c)?c:Math.min(b,.47*c);U=[b/d,c/d]}let W=({aside:a,drop:b})=>({scale:[3.3/U[0],3.3/U[1]],shift:T?[a/U[0],.02]:[.04/U[0],1-2*b/U[1]]});function X(a,b){for(let c of b){let b=c[0].toUpperCase()+c.slice(1);a.vector(`u${b}A`,F[c]),a.vector(`u${b}B`,G[c])}a.vector("uDarkness",[F.darkness,G.darkness]),a.number("uWave",H),a.vector("uSpan",U),a.vector("uCenter",S.shift)}function Y(b,c,d){z.viewport(0,0,a.width,a.height),z.disable(z.BLEND),z.disable(z.DEPTH_TEST),z.useProgram(C.program),X(C,["background","glow"]),z.drawArrays(z.TRIANGLES,0,3),z.enable(z.BLEND),z.enable(z.DEPTH_TEST),z.useProgram(B.program),X(B,["glow","lamina","shade"]),B.matrix("uViewProjection",(0,e.l)(c,S)),B.vector("uEye",c.position),B.number("uTime",J),B.vector("uTouches[0]",E.data);for(let a=r.length-1;a>=0;a--){let c=b.laminae[a];if(c.opacity<.01)continue;let{shape:e,relief:f,fold:g,density:h,grain:i}=r[a],j=a>0?b.laminae[a-1]:null,k=Math.abs(a-d);for(let[l,m,n]of(B.vector("uPose",[c.x,c.y,c.z,c.turn]),B.vector("uShape",e),B.vector("uRelief",f),B.number("uFold",g),B.vector("uLamp",[...b.lampAt,1.25+.12*a,1.65*b.lamps[a]]),B.number("uDensity",h),B.number("uGrain",i),B.number("uOpacity",c.opacity),B.number("uDepth",a),B.number("uTouchShare",a<d?0:.55**k),B.vector("uAbove",j?[j.x,j.y,j.z,j.opacity]:[0,0,0,0]),B.vector("uAboveShape",a>0?r[a-1].shape:e),z.clear(z.DEPTH_BUFFER_BIT),z.depthFunc(z.LESS),z.colorMask(!1,!1,!1,!1),z.drawElements(z.TRIANGLES,D.indices.length,z.UNSIGNED_SHORT,0),z.colorMask(!0,!0,!0,!0),z.depthFunc(z.EQUAL),[[0,z.ZERO,z.SRC_COLOR],[1,z.ONE,z.ONE]]))B.integer("uPass",l),z.blendFunc(m,n),z.drawElements(z.TRIANGLES,D.indices.length,z.UNSIGNED_SHORT,0)}}let Z=(a,b,c)=>(0,e.D)(a.azimuth+.07*b,a.elevation+.04*c,a.distance*(T?1:a.tall),a.target),$=0,_=0;function aa(d){let f;M=requestAnimationFrame(aa);let g=d-b.r.movedAt<1800||Math.abs(c.f.targetCue-I)>.002;if(P=!g&&H>=1&&E.resting&&!P)return;let h=N?(d-N)/1e3:1/60;N=d;let i=Math.min(h,1/30);J+=i,I=(0,e.h)(I,c.f.targetCue,1-Math.exp(-(8*i))),H<1&&1===(H=Math.min(H+i/.85,1))&&(F=G);let j=1-Math.exp(-(3*i)),k=b.r.down||d-b.r.movedAt<900?(f=a.getBoundingClientRect(),[(b.r.x-f.left)/f.width*2-1,1-(b.r.y-f.top)/f.height*2]):null;k&&($=(0,e.h)($,k[0],j),_=(0,e.h)(_,k[1],j)),K=K.map((a,b)=>(0,e.h)(a,c.f.chosen[b],1-Math.exp(-(5*i))));let l=function(a,b,c){let d=(0,e.Y)(1-1.6*Math.abs(b-1)),f=Math.max(...c)*Math.max(d,.6*(0,e.Y)(1-1.6*Math.abs(b-6)));if(f<.001)return a;let g=Math.min(...c),[h,i,j]=a.laminae.map((a,b)=>{let e=(c[b]-.9*g)*d,h=1-f*(1-c[b])*.35;return{...a,x:a.x-.34*e,z:a.z+.4*e,opacity:a.opacity*h}}),k=a.lamps.map((a,b)=>(0,e.h)(a,(0,e.h)(.12,1.15,c[b]),f));return{...a,laminae:[h,i,j],lamps:k}}(q(I),I,K);S=W(l);let m=Z(l,$,_),p=o(I),s=k?function(a,b,[c,d]){let f=(0,e.Z)(a,S,c,d);if(f[1]>-.02)return null;let g=(b.y+.05-a.position[1])/f[1],h=(0,e.M)([a.position[0]+f[0]*g,0,a.position[2]+f[2]*g],[b.x,0,b.z]),i=Math.cos(b.turn),j=Math.sin(b.turn),k=i*h[0]-j*h[2],l=j*h[0]+i*h[2],[m,n]=r[0].shape;return(Math.abs(k)/m)**2.6+(Math.abs(l)/n)**2.6<1.1?[k,l]:null}(m,l.laminae[p],k):function(){if(b.r.movedAt>0||I>.1)return null;let a=(J-.5)%8/2.2;return a>0&&a<1?[(0,e.h)(-1,.5,a),.75-.45*Math.sin(a*Math.PI)]:null}();for(let a=i;a>0;a-=1/90)E.update(s,b.r.down?1.2:.8,Math.min(a,1/90));Y(l,m,p),R&&(R=!1,n()),(O=g&&h>.026?O+1:Math.max(O-.5,0))>24&&L>1&&(L=Math.max(1,.8*L),O=0,V())}let ab=a=>{a.preventDefault(),ac(),p()};function ac(){Q=!1,cancelAnimationFrame(M)}return a.addEventListener("webglcontextlost",ab),V(),{resize:V,start:function(){Q||(Q=!0,N=0,M=requestAnimationFrame(aa))},stop:ac,setStyle(a){let b=g(a);H>.5&&(F=G),G=b,H=0},drawStill({cue:a,touch:b}){H=1,b&&E.place(...b);let c=q(a);S=W(c),Y(c,Z(c,0,0),o(a)),z.finish()},dispose(){ac(),a.removeEventListener("webglcontextlost",ab),z.getExtension("WEBGL_lose_context")?.loseContext()}}}],58288)}]);