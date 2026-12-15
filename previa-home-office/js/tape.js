import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { COLORS, finishes } from './materials.js';

const FONT = '"Encode Sans"';
const SEGMENTS = 8;

/* One metre of blade, drawn once and repeated. */
function bladeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 192;
  const c = canvas.getContext('2d');
  c.fillStyle = COLORS.tape;
  c.fillRect(0, 0, 2048, 192);
  const cm = 20.48;
  c.fillStyle = '#17130a';
  for (let i = 0; i < 100; i++) {
    const tall = i % 10 === 0 ? 192 : i % 5 === 0 ? 84 : 46;
    c.fillRect(i * cm - (i % 10 ? 2 : 3), 0, i % 10 ? 4 : 6, tall);
  }
  c.font = `700 128px ${FONT}`;
  c.fontStretch = 'condensed';
  c.textBaseline = 'alphabetic';
  for (let i = 10; i < 100; i += 10) c.fillText(String(i), i * cm + 12, 180);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.anisotropy = 16;
  return map;
}

let blade;

/* A measuring tape on the ground. Its case shows the length in metres. */
export class Tape {
  constructor({ width = 0.11, caseSize = 0.36, inside = false, outdoor = false } = {}) {
    Object.assign(this, { width, caseSize, inside });
    blade ??= new THREE.MeshStandardMaterial({ map: bladeTexture(), roughness: 0.34, side: THREE.DoubleSide });
    this.group = new THREE.Group();

    const strip = new THREE.PlaneGeometry(1, width, 1, SEGMENTS);
    const { position } = strip.attributes;
    for (let i = 0; i < position.count; i++) {
      const v = position.getY(i) / width;
      position.setXYZ(i, position.getX(i) + 0.5, position.getY(i), 0.004 + v * v * 0.05);
    }
    strip.rotateX(-Math.PI / 2);
    strip.computeVertexNormals();
    const steel = blade.clone();
    if (outdoor) steel.color.set('#a3a39a');
    this.strip = new THREE.Mesh(strip, steel);

    const hook = new THREE.Mesh(new RoundedBoxGeometry(0.012, 0.05, width * 1.1, 2, 0.004), finishes.steel);
    hook.position.set(-0.004, 0.02, 0);

    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 384;
    this.face = new THREE.CanvasTexture(this.canvas);
    this.face.colorSpace = THREE.SRGBColorSpace;
    this.face.anisotropy = 16;
    const depth = caseSize * 0.75;
    this.box = new THREE.Group();
    const body = new THREE.Mesh(new RoundedBoxGeometry(caseSize, 0.085, depth, 5, 0.034), new THREE.MeshStandardMaterial({ color: outdoor ? '#c9a800' : COLORS.tape, roughness: 0.42 }));
    body.position.y = 0.0425;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(caseSize - 0.06, depth - 0.06).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: this.face, roughness: 0.5 }));
    face.position.y = 0.0856;
    this.box.add(body, face);
    this.group.add(this.strip, hook, this.box);
    this.group.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  }

  write(text) {
    if (text === this.text) return;
    this.text = text;
    const c = this.canvas.getContext('2d');
    c.fillStyle = COLORS.ink;
    c.fillRect(0, 0, 512, 384);
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `700 236px ${FONT}`;
    c.fontStretch = 'condensed';
    c.fillText(text, 256, 206);
    this.face.needsUpdate = true;
  }

  /* Between two floor points. `right` is the direction that reads left to right on screen. */
  set(a, b, y, right, out = 1) {
    const read = (b[0] - a[0]) * right[0] + (b[1] - a[1]) * right[1];
    const [from, to] = read < -0.001 ? [b, a] : [a, b];
    const total = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const shown = total * out;
    const size = this.inside ? Math.min(1, Math.max(0.5, (total * 0.45) / this.caseSize)) : 1;
    const length = Math.max(0.001, this.inside ? shown - this.caseSize * size + 0.01 : shown);
    this.strip.scale.x = length;
    const { uv } = this.strip.geometry.attributes;
    for (let i = 0; i < uv.count; i++) uv.setX(i, i % 2 ? length : 0);
    uv.needsUpdate = true;
    this.box.scale.setScalar(size);
    this.box.position.x = length + (this.caseSize * size) / 2 - 0.01;
    this.group.position.set(from[0], y, from[1]);
    this.group.rotation.y = -Math.atan2(to[1] - from[1], to[0] - from[0]);
    this.write(shown.toFixed(2).replace('.', ','));
    this.group.visible = out > 0.002 && total > 0.2;
  }
}
