import * as THREE from 'three';

/* Draws only when asked. A moving view is one quick frame; once it rests, the picture is refined by adding
   samples of the sun disc and of the sky, which gives soft shadows without baking anything. */
const SUN = new THREE.Vector3(-1, 0.66, 0.2).normalize();

const ABOVE = new THREE.Vector3(-0.22, 1, 0.16).normalize();
const QUICK = { sky: 1.5, shade: 0.75, ambient: 1.6 };

const halton = (index, base) => {
  let result = 0;
  for (let f = 1 / base, i = index; i > 0; i = Math.floor(i / base), f /= base) result += f * (i % base);
  return result;
};

const pass = (fragmentShader, uniforms, options) =>
  new THREE.ShaderMaterial({
    uniforms, fragmentShader, depthTest: false, depthWrite: false, ...options,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  });

export class Stage {
  constructor(canvas, { samples = 64, light = false } = {}) {
    this.samples = light ? 0 : samples;
    this.light = light;
    this.count = 0;
    this.rest = 0;
    this.shade = 1;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.setClearColor(0x000000, 0);
    renderer.localClippingEnabled = true;
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(24, 1, 0.5, 60);
    this.lights();

    const half = { type: THREE.HalfFloatType, samples: 4 };
    this.frame = new THREE.WebGLRenderTarget(4, 4, half);
    this.sum = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.still = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.flat = new THREE.Scene().add(this.quad);
    this.flatCamera = new THREE.Camera();
    this.mix = pass('varying vec2 vUv; uniform sampler2D map; uniform float weight; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, texture2D(map, vUv).a) * weight; }',
      { map: { value: this.frame.texture }, weight: { value: 1 } },
      { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
    this.copy = pass('varying vec2 vUv; uniform sampler2D map; void main() { gl_FragColor = texture2D(map, vUv); }', { map: { value: this.frame.texture } }, { blending: THREE.NoBlending });
    this.output = pass(`varying vec2 vUv; uniform sampler2D map; uniform sampler2D still; uniform float weight; uniform float blend;
      void main() {
        vec4 c = mix(texture2D(still, vUv), texture2D(map, vUv) * weight, blend);
        gl_FragColor = vec4(c.a > 0.0 ? c.rgb / c.a : vec3(0.0), 1.0);
        #include <tonemapping_fragment>
        gl_FragColor.rgb = mix(vec3(dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722))), gl_FragColor.rgb, 0.92);
        #include <colorspace_fragment>
        gl_FragColor = vec4(clamp(gl_FragColor.rgb, 0.0, 1.0) * c.a, c.a);
      }`, { map: { value: this.sum.texture }, still: { value: this.still.texture }, weight: { value: 1 }, blend: { value: 0 } }, { blending: THREE.NoBlending });
  }

  lights() {
    const { scene } = this;
    this.sun = new THREE.DirectionalLight('#ffe2bb', 11);
    this.sky = new THREE.DirectionalLight('#eaf1f2', 0);
    this.ambient = new THREE.HemisphereLight('#eaf1f2', '#d8c6ae', 1);
    for (const light of [this.sun, this.sky]) {
      light.castShadow = true;
      light.shadow.autoUpdate = false;
      light.shadow.bias = -0.0004;
      light.shadow.normalBias = 0.012;
      light.target.position.set(0, 0.4, 0);
      light.shadow.camera.near = 1;
      light.shadow.camera.far = 24;
      scene.add(light, light.target);
    }
    this.sun.shadow.mapSize.setScalar(this.light ? 1024 : 2048);
    this.sky.shadow.mapSize.setScalar(1024);
    if (this.light) this.sky.castShadow = false;
    this.sun.shadow.camera.userData.sun = true;
    this.bounce = new THREE.PointLight('#ffb877', 0.8, 3.5, 2);
    this.bounce.position.set(0.5, 0.4, 0);
    this.window = new THREE.SpotLight('#e4eef2', 4, 6, 1.15, 1, 1.6);
    this.window.position.set(-2.1, 1.7, 0.1);
    this.window.target.position.set(0.6, 0.2, 0);
    this.lamp = new THREE.SpotLight('#ffc98a', 0, 4, 0.95, 0.7, 2);
    scene.add(this.lamp, this.lamp.target, this.bounce, this.window, this.window.target, this.ambient);

    const room = new THREE.Scene();
    const panel = (color, power, w, h, position) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      mesh.position.set(...position);
      mesh.lookAt(0, 0, 0);
      room.add(mesh);
    };
    room.background = new THREE.Color('#3b413c');
    panel('#fff4e0', 9, 4, 3, [-6, 2.5, 0.4]);
    panel('#eef3f4', 3, 7, 7, [0, 7, 0]);
    panel('#a98a63', 0.6, 12, 12, [0, -4, 0]);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    scene.environment = pmrem.fromScene(room, 0.03).texture;
    scene.environmentIntensity = 0.3;
    pmrem.dispose();
  }

  resize(width, height, ratio) {
    this.size = [width, height];
    this.ratio = ratio;
    this.dirty = this.stale = true;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    this.frame.setSize(w, h);
    this.sum.setSize(w, h);
    this.still.setSize(w, h);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  /* Follows the size of the room, so the shadow maps are never wasted on empty ground. */
  frameRoom(X, Z) {
    const reach = Math.hypot(X, Z, 1.2);
    for (const [light, extra] of [[this.sun, 0.35], [this.sky, 2.6]]) {
      const c = light.shadow.camera;
      const size = reach + extra;
      if (c.right === size) continue;
      c.left = c.bottom = -size;
      c.right = c.top = size;
      c.updateProjectionMatrix();
    }
    this.window.position.x = -X - 0.3;
  }

  aim(light, direction) {
    light.position.copy(direction).multiplyScalar(12).add(light.target.position);
  }

  touch(shadows = true) {
    this.dirty = true;
    if (shadows) this.stale = true;
  }

  paint(material, target) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.flat, this.flatCamera);
  }

  present(blend) {
    const { output } = this;
    output.uniforms.weight.value = this.samples / Math.max(1, this.count);
    output.uniforms.blend.value = blend;
    this.paint(output, null);
  }

  draw() {
    this.renderer.setRenderTarget(this.frame);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
  }

  /* One light frame for anything that moves. */
  quick() {
    const { sun, sky, ambient } = this;
    this.aim(sun, SUN);
    this.aim(sky, ABOVE);
    sky.intensity = QUICK.sky;
    sky.shadow.intensity = QUICK.shade * this.shade;
    sun.shadow.intensity = this.shade;
    sky.shadow.radius = 3.5;
    ambient.intensity = QUICK.ambient;
    if (this.stale) sun.shadow.needsUpdate = sky.shadow.needsUpdate = true;
    this.stale = false;
    this.draw();
    this.renderer.autoClear = false;
    this.paint(this.copy, this.still);
    this.renderer.autoClear = true;
    this.count = 0;
    this.present(0);
  }

  /* One sample of the resting picture. */
  sample(i) {
    const { renderer, camera, samples, sun, sky, ambient } = this;
    const a = halton(i + 1, 2);
    const b = halton(i + 1, 3) * Math.PI * 2;
    const spread = 0.013 * Math.sqrt(a);
    const side = new THREE.Vector3(0, 1, 0).cross(SUN).normalize();
    const up = new THREE.Vector3().crossVectors(SUN, side);
    this.aim(sun, SUN.clone().addScaledVector(side, Math.cos(b) * spread).addScaledVector(up, Math.sin(b) * spread).normalize());
    const y = 0.06 + 0.94 * a;
    const r = Math.sqrt(1 - y * y);
    this.aim(sky, new THREE.Vector3(Math.cos(b) * r, y, Math.sin(b) * r));
    sky.intensity = 1.85;
    sky.shadow.intensity = sun.shadow.intensity = 1;
    sky.shadow.radius = 2;
    ambient.intensity = 1.35;
    sun.shadow.needsUpdate = sky.shadow.needsUpdate = true;
    this.stale = true;
    const { x: w, y: h } = renderer.getDrawingBufferSize(new THREE.Vector2());
    camera.setViewOffset(w, h, halton(i + 1, 5) - 0.5, halton(i + 1, 7) - 0.5, w, h);
    this.draw();
    camera.clearViewOffset();
    renderer.autoClear = false;
    if (i === 0) {
      renderer.setRenderTarget(this.sum);
      renderer.clear();
    }
    this.mix.uniforms.weight.value = 1 / samples;
    this.paint(this.mix, this.sum);
    renderer.autoClear = true;
    this.count = i + 1;
  }

  /* Called on every screen refresh. Draws nothing when there is nothing new to show. */
  tick(now) {
    const gap = now - (this.last ?? now);
    this.last = now;
    if (this.dirty) {
      this.dirty = false;
      this.quick();
      this.rest = now;
      this.batch = 2;
      this.pace(gap);
      return;
    }
    if (this.count >= this.samples || now - this.rest < 160) return;
    if (this.count) this.batch = THREE.MathUtils.clamp(this.batch + (gap < 20 ? 1 : gap > 30 ? -1 : 0), 1, 2);
    for (let i = 0; i < this.batch && this.count < this.samples; i++) this.sample(this.count);
    this.present(THREE.MathUtils.smoothstep(this.count, this.samples * 0.15, this.samples * 0.7));
  }

  /* Phones that cannot keep up get fewer pixels while things move. */
  pace(gap) {
    if (gap < 1 || gap > 200) return;
    this.slow = gap > 27 ? (this.slow ?? 0) + 1 : Math.max(0, (this.slow ?? 0) - 1);
    if (this.slow < 24 || this.ratio <= 1) return;
    this.slow = 0;
    this.resize(this.size[0], this.size[1], Math.max(1, this.ratio * 0.75));
  }

  get settled() {
    return !this.dirty && this.count >= this.samples;
  }
}
