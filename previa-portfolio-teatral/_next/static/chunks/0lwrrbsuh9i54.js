(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,4467,a=>{"use strict";let b={src:a.i(1615).default,width:1600,height:900,blurWidth:8,blurHeight:5,blurDataURL:"data:image/webp;base64,UklGRswAAABXRUJQVlA4TL8AAAAvBwABAM1VICICHgg2EgMAAID0u/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAXQYAAPBAgE0AAAAAzn/rkVMKAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBlzQMhxAEAAAA4/2vxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgBX57QuXmlNAyr6JtKXZt/eu3tlntPnaAgRLSOSEEAyAiaCprWgYoKnNM+f/e6fmBwA="},c={src:a.i(5029).default,width:780,height:1600,blurWidth:4,blurHeight:8,blurDataURL:"data:image/webp;base64,UklGRsQAAABXRUJQVlA4TLcAAAAvA8ABAM1VICICHgjICQAAAIDbZwUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD6AwAA8EAATiAAAADO/3brgxQSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPpaOw+EoAYAAADg/O9rAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOgj3/qhJtP2vfPdMdsm7lT5kgJmPGNgMIAIgPhqFlEaDIr//d2e6y0A"};JSON.stringify("/previa-portfolio-teatral/"),JSON.stringify(c.src),JSON.stringify(b.src),a.s(["f",0,1750],4467)},44741,a=>{"use strict";var b=a.i(4467);let c=`#version 300 es
in vec2 corner;
out vec2 at;
void main() {
  at = corner * 0.5 + 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`,d=`#version 300 es
precision highp float;
in vec2 at;
out vec4 color;
uniform vec2 uSize;
uniform float uTime;
uniform float uFolds;

const float GATHERED = 0.2;
const float TAU = 6.28318;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

float ease(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

/* Height of the cloth across its width. Wide rounded folds, tight valleys, no two the same. */
float folds(float q, float y, float side) {
  float turn = q * uFolds * TAU + 0.95 * sin(q * 9.0 + side * 2.1) + 0.5 * sin(q * 23.0 - side) + 0.2 * sin(y * 3.4 + q * 17.0 + side);
  float wide = 0.5 + 0.5 * sin(turn);
  float second = 0.5 + 0.5 * sin(turn * 2.0 + 1.1 + 0.6 * sin(q * 14.0 + y * 1.4));
  return pow(wide, 0.8) * (0.84 + 0.26 * second);
}

void main() {
  float y = 1.0 - at.y;
  float side = at.x < 0.5 ? -1.0 : 1.0;
  float d = 1.0 - abs(at.x * 2.0 - 1.0);

  float late = 0.17 * pow(y, 1.6);
  float pull = ease((uTime - late) / 0.74);
  float leave = ease((uTime - 0.46 - late * 0.7) / 0.5);
  float swing = 0.05 * y * y * sin((uTime - 0.5) * 17.0) * smoothstep(0.4, 0.62, uTime) * exp(-max(uTime - 0.6, 0.0) * 3.0);
  float edge = mix(1.035, GATHERED, pull) + swing;
  float slide = leave * (GATHERED + 0.12);
  d += slide;

  /* Cloth near the edge is already gathered while the rest still hangs at full width. */
  float rest = 1.0 - (1.035 - edge) / (1.0 - GATHERED);
  float soft = 0.05;
  float gathered = soft * log(1.0 + exp(clamp((d - rest) / soft, -20.0, 20.0)));
  float q = d + gathered * (1.0 / GATHERED - 1.0) * pull;
  float tight = smoothstep(rest - 0.1, rest + 0.1, d) * pull;

  float px = 2.0 / uSize.x;
  float h = folds(q, y, side);
  float slope = (folds(q + 0.004, y, side) - folds(q - 0.004, y, side)) / 0.008 / uFolds;
  float lean = slope * mix(0.34, 0.46, tight) * side * -1.0;
  vec3 normal = normalize(vec3(lean, 0.06, 1.0));

  vec2 middle = vec2((at.x - 0.5) * clamp(uSize.x / uSize.y, 1.15, 1.7), y - 0.5);
  float pool = exp(-dot(middle * vec2(1.35, 1.2), middle * vec2(1.35, 1.2)) * 3.4);
  vec3 lamp = normalize(vec3(-middle.x * 1.5, 0.55, 0.9));
  float facing = max(dot(normal, lamp), 0.0);
  float sheen = pow(1.0 - normal.z, 1.4);
  float valley = smoothstep(0.02, 0.85, h);

  vec3 wine = mix(vec3(0.05, 0.012, 0.03), vec3(0.3, 0.078, 0.135), valley);
  vec3 lit = wine * (0.42 + 0.5 * facing);
  lit += (wine * vec3(0.95, 0.95, 0.75) + vec3(0.07, 0.036, 0.02) * valley) * facing * pool * 0.72;
  lit += vec3(0.3, 0.14, 0.17) * sheen * (0.2 + 0.4 * pool) * valley;

  /* The stage is already lit: its warm light catches the folds next to the opening. */
  float spill = exp(-max(edge - d, 0.0) * 9.0) * smoothstep(0.03, 0.4, pull) * smoothstep(-0.1, 0.5, y);
  float turned = max(dot(normal, normalize(vec3(-side, 0.0, 0.45))), 0.0);
  lit += vec3(0.62, 0.27, 0.1) * spill * turned * (0.25 + 0.75 * valley);

  /* The weight sewn into the hem, and the dark under it. Folds that come forward hang lower. */
  float drop = 0.02 * (h - 0.5) * (0.22 + tight);
  float low = y - drop;
  float bar = smoothstep(0.936, 0.939, low);
  float stitch = smoothstep(0.004, 0.0, abs(low - 0.9375));
  float roll = sin(clamp((low - 0.938) / 0.042, 0.0, 1.0) * 3.14159);
  lit = mix(lit, lit * (0.62 + 0.62 * roll), bar);
  lit *= 1.0 - 0.55 * stitch;
  float hem = 0.976 + drop + 0.005 * h;
  float below = smoothstep(hem - 1.0 / uSize.y, hem + 1.0 / uSize.y, y);
  lit = mix(lit, vec3(0.012, 0.006, 0.01), below);

  lit *= mix(0.3, 1.0, smoothstep(-0.02, 0.2, y));
  lit *= mix(1.0, 0.55, smoothstep(edge - 0.05, edge, d) * pull);
  lit *= mix(0.35, 1.0, max(smoothstep(0.0, 0.03, 1.035 - edge + 1.0 - d), step(0.2, pull)));
  lit += (hash(at * uSize) - 0.5) * 0.02;

  float cloth = smoothstep(edge + px, edge - px, d);
  float shadow = 0.6 * exp(-max(d - edge, 0.0) * 14.0) * (1.0 - smoothstep(0.75, 1.0, uTime));
  float alpha = max(cloth, shadow);
  color = vec4(clamp(lit, 0.0, 1.0) * cloth, alpha);
}`,e=null;self.onmessage=async({data:a})=>{if("start"===a.type){let f;f=(e=await (async function(a,e){let f=a.getContext("webgl2",{alpha:!0,antialias:!1,preserveDrawingBuffer:!0});if(!f)return null;let g=f.createProgram();for(let[a,b]of[[f.VERTEX_SHADER,c],[f.FRAGMENT_SHADER,d]]){let c=f.createShader(a);f.shaderSource(c,b),f.compileShader(c),f.attachShader(g,c)}f.linkProgram(g);let h=f.getExtension("KHR_parallel_shader_compile");for(;h&&!f.isContextLost()&&!f.getProgramParameter(g,h.COMPLETION_STATUS_KHR);)await new Promise(a=>setTimeout(a,40));if(!f.getProgramParameter(g,f.LINK_STATUS))return null;f.useProgram(g),f.bindBuffer(f.ARRAY_BUFFER,f.createBuffer()),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),f.STATIC_DRAW);let i=f.getAttribLocation(g,"corner");f.enableVertexAttribArray(i),f.vertexAttribPointer(i,2,f.FLOAT,!1,0,0);let j=f.getUniformLocation(g,"uSize"),k=f.getUniformLocation(g,"uTime"),l=f.getUniformLocation(g,"uFolds"),m=0,n=()=>{f.uniform1f(k,m),f.drawArrays(f.TRIANGLES,0,3)},o=({width:b,height:c,density:d})=>{let e=b<800?Math.min(d,1.5):1;a.width=Math.round(b*e),a.height=Math.round(c*e),f.viewport(0,0,a.width,a.height),f.uniform2f(j,a.width,a.height),f.uniform1f(l,b>c?9:5),n()};return o(e),{fit:o,open(a){let c=0,d=!1,e=f=>{c||=f,m=(f-c)/b.f,n(),m>0&&!d&&(d=!0,a()),m<1&&requestAnimationFrame(e)};requestAnimationFrame(e)}}})(a.canvas,a.size).catch(()=>null))?"drawn":"failed",self.postMessage(f)}else"fit"===a.type?e?.fit(a.size):e?.open(()=>self.postMessage("moving"))},a.s([],44741)},1615,a=>{a.q("/previa-portfolio-teatral/_next/static/media/closed-landscape.2z40q-avvlnvm.webp")},5029,a=>{a.q("/previa-portfolio-teatral/_next/static/media/closed-portrait.2d-xb8oqlgdfe.webp")}]);