import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import { finishes, surfaces, project } from './materials.js';
import { CATALOG } from './catalog.js';

let shift = 0;

function add(group, geometry, material, [x, y, z] = [0, 0, 0], slot) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  if (slot) mesh.userData.slot = slot;
  group.add(mesh);
  return mesh;
}

export function block(w, h, d, { radius = 0.006, grain = 'x', segments = 3 } = {}) {
  const safe = Math.min(radius, w / 2.01, h / 2.01, d / 2.01);
  return project(new RoundedBoxGeometry(w, h, d, segments, safe), grain, ++shift);
}

const rod = (top, bottom, height, sides = 20) => project(new THREE.CylinderGeometry(top, bottom, height, sides), 'y', ++shift);

/* A round bar between two points. */
function bar(group, from, to, radiusFrom, radiusTo, material, slot) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const mesh = add(group, rod(radiusTo, radiusFrom, a.distanceTo(b)), material, a.clone().add(b).multiplyScalar(0.5).toArray(), slot);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  return mesh;
}

export function desk({ width = 1.4, depth = 0.6, height = 0.75 } = {}) {
  const group = new THREE.Group();
  const top = 0.028;
  add(group, block(width, top, depth, { radius: 0.01 }), finishes.freijo, [0, height - top / 2, 0], 'finish');
  const x = width / 2 - 0.1;
  const z = depth / 2 - 0.08;
  add(group, block(width - 0.2, 0.06, 0.022, { radius: 0.004 }), finishes.freijo, [0, height - top - 0.03, -z], 'finish');
  add(group, block(width - 0.2, 0.06, 0.022, { radius: 0.004 }), finishes.freijo, [0, height - top - 0.03, z], 'finish');
  for (const sx of [-1, 1]) {
    add(group, block(0.022, 0.06, depth - 0.16, { radius: 0.004, grain: 'z' }), finishes.freijo, [sx * x, height - top - 0.03, 0], 'finish');
    for (const sz of [-1, 1]) {
      const foot = [sx * (x + 0.055), 0.09, sz * (z + 0.03)];
      bar(group, foot, [sx * x, height - top, sz * z], 0.0135, 0.023, finishes.freijo, 'finish');
      bar(group, [sx * (x + 0.063), 0, sz * (z + 0.034)], foot, 0.011, 0.0135, finishes.graphite);
    }
  }
  return group;
}

export function compact({ width = 1, depth = 0.5, height = 0.75 } = {}) {
  const group = new THREE.Group();
  const top = 0.026;
  add(group, block(width, top, depth, { radius: 0.008 }), finishes.freijo, [0, height - top / 2, 0], 'finish');
  add(group, block(width - 0.1, 0.016, depth - 0.14, { radius: 0.004 }), finishes.freijo, [0, height - 0.135, -0.03], 'finish');
  const r = 0.0125;
  for (const sx of [-1, 1]) {
    const x = sx * (width / 2 - 0.04);
    for (const sz of [-1, 1]) add(group, new THREE.CylinderGeometry(r, r, height - top, 16), finishes.graphite, [x, (height - top) / 2, sz * (depth / 2 - 0.04)]);
    for (const y of [r, height - top - r, height - 0.15]) add(group, new THREE.CylinderGeometry(r, r, depth - 0.08, 14), finishes.graphite, [x, y, 0]).rotation.x = Math.PI / 2;
  }
  add(group, new THREE.CylinderGeometry(r * 0.8, r * 0.8, width - 0.08, 14), finishes.graphite, [0, 0.16, -depth / 2 + 0.04]).rotation.z = Math.PI / 2;
  return group;
}

export function drawers({ width = 0.42, depth = 0.48, height = 0.58 } = {}) {
  const group = new THREE.Group();
  const base = 0.06;
  const body = height - base;
  add(group, block(width, body, depth - 0.02, { radius: 0.008, grain: 'y' }), finishes.freijo, [0, base + body / 2, -0.01], 'finish');
  const front = (body - 0.036 - 0.012) / 3;
  for (let i = 0; i < 3; i++) {
    const y = base + 0.018 + front / 2 + i * (front + 0.006);
    add(group, block(width - 0.036, front, 0.02, { radius: 0.003 }), finishes.freijo, [0, y, depth / 2 - 0.01], 'finish');
    const knob = add(group, new THREE.CylinderGeometry(0.013, 0.01, 0.022, 20), finishes.graphite, [0, y, depth / 2 + 0.01]);
    knob.rotation.x = Math.PI / 2;
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(group, rod(0.016, 0.012, base), finishes.graphite, [sx * (width / 2 - 0.05), base / 2, sz * (depth / 2 - 0.06)]);
  return group;
}

const BOOKS = ['#6d2231', '#e6ddc8', '#2f6152', '#c9b48a', '#1d2f3a', '#b7bfb0', '#8c4a35', '#f0ebdd', '#3b3a36', '#d8a43a'];
const palette = document.createElement('canvas');
palette.width = BOOKS.length * 4;
palette.height = 4;
BOOKS.forEach((color, i) => {
  const c = palette.getContext('2d');
  c.fillStyle = color;
  c.fillRect(i * 4, 0, 4, 4);
});
const paletteMap = new THREE.CanvasTexture(palette);
paletteMap.colorSpace = THREE.SRGBColorSpace;
paletteMap.generateMipmaps = false;
paletteMap.minFilter = paletteMap.magFilter = THREE.NearestFilter;
const cover = new THREE.MeshStandardMaterial({ map: paletteMap, roughness: 0.8 });

/* All books share one material; each one points at its own colour. */
function book(w, h, d, tone) {
  const geometry = new RoundedBoxGeometry(w, h, d, 1, 0.003);
  const { uv } = geometry.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (tone + 0.5) / BOOKS.length, 0.5);
  return geometry;
}

function books(group, from, to, y, z, seed) {
  let x = from;
  let i = seed;
  const random = () => Math.abs(Math.sin(i++ * 127.1) * 43758.5453) % 1;
  while (x < to - 0.05) {
    const w = 0.016 + random() * 0.026;
    const h = 0.19 + random() * 0.09;
    const d = 0.15 + random() * 0.05;
    add(group, book(w, h, d, Math.floor(random() * BOOKS.length)), cover, [x + w / 2, y + h / 2, z + 0.09 - d / 2]);
    x += w + 0.0015;
  }
  return x;
}

export function shelf({ width = 0.9, depth = 0.32, height = 1.8 } = {}) {
  const group = new THREE.Group();
  const r = 0.011;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) add(group, new THREE.CylinderGeometry(r, r, height, 14), finishes.graphite, [sx * (width / 2 - r), height / 2, sz * (depth / 2 - r)]);
    for (const y of [0.1, height - 0.012]) {
      const cross = add(group, new THREE.CylinderGeometry(r * 0.8, r * 0.8, depth - r * 2, 12), finishes.graphite, [sx * (width / 2 - r), y, 0]);
      cross.rotation.x = Math.PI / 2;
    }
  }
  const levels = [0.12, 0.53, 0.94, 1.35, height - 0.03];
  for (const y of levels) add(group, block(width - 0.05, 0.024, depth - 0.01, { radius: 0.005 }), finishes.freijo, [0, y, 0], 'finish');
  const at = (level) => levels[level] + 0.012;
  const w = width / 2 - 0.06;
  books(group, -w, 0.12, at(2), 0, 3);
  books(group, -0.08, w, at(1), 0, 31);
  books(group, -w, -0.12, at(3), 0, 57);
  add(group, block(0.3, 0.2, 0.24, { radius: 0.01 }), finishes.oat, [-w + 0.17, at(0) + 0.1, 0]);
  add(group, block(0.3, 0.2, 0.24, { radius: 0.01 }), finishes.oat, [w - 0.17, at(0) + 0.1, 0]);
  const vase = new THREE.LatheGeometry([[0, 0], [0.045, 0], [0.07, 0.05], [0.066, 0.11], [0.03, 0.16], [0.026, 0.2], [0.032, 0.215]].map(([x, y]) => new THREE.Vector2(x, y)), 32);
  add(group, vase, surfaces.ceramic, [0.26, at(2), 0.01]);
  const bowl = new THREE.LatheGeometry([[0, 0], [0.04, 0], [0.085, 0.045], [0.1, 0.085], [0.094, 0.085], [0.07, 0.04], [0, 0.014]].map(([x, y]) => new THREE.Vector2(x, y)), 32);
  add(group, bowl, surfaces.clay, [-0.25, at(1), 0.01]);
  const pot = plant(0.62);
  pot.position.set(0.2, at(3), 0);
  group.add(pot);
  return group;
}

export function plant(scale = 1) {
  const group = new THREE.Group();
  add(group, new THREE.CylinderGeometry(0.085, 0.062, 0.14, 28), surfaces.clay, [0, 0.07, 0]);
  add(group, new THREE.CylinderGeometry(0.078, 0.078, 0.01, 24), surfaces.soil, [0, 0.139, 0]);
  const blade = new THREE.PlaneGeometry(0.075, 0.3, 4, 10);
  const p = blade.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) + 0.15) / 0.3;
    const x = p.getX(i) * Math.sin(Math.PI * Math.min(0.98, 0.06 + t * 0.94)) ** 0.8;
    p.setXYZ(i, x, t * 0.3 * (1 - 0.18 * t), 0.15 * t * t - Math.abs(x) * 0.5);
  }
  blade.computeVertexNormals();
  for (let i = 0; i < 17; i++) {
    const leaf = add(group, blade, surfaces.leaf, [0, 0.13, 0]);
    leaf.rotation.set(0, i * 2.39996, 0);
    leaf.rotateX(0.1 + (i / 17) * 0.85);
    leaf.scale.setScalar(0.72 + ((i * 7) % 5) * 0.09);
  }
  group.scale.setScalar(scale);
  return group;
}

/* Padded shell: one surface swept along the side profile, closed at the rim. */
function shell({ inflate, lift = 0, inset = 0 }) {
  const profile = new THREE.CatmullRomCurve3(
    [[0.235, 0.448], [0.2, 0.474], [0.08, 0.468], [-0.06, 0.455], [-0.165, 0.468], [-0.222, 0.53], [-0.25, 0.63], [-0.285, 0.76], [-0.318, 0.868]].map(([z, y]) => new THREE.Vector3(0, y, z)),
  );
  const cols = 30;
  const rows = 52;
  const positions = [];
  const index = [];
  const side = new THREE.Vector3(1, 0, 0);
  for (const face of [1, -1]) {
    const start = positions.length / 3;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows;
      const center = profile.getPointAt(t);
      const normal = new THREE.Vector3().crossVectors(profile.getTangentAt(t), side).normalize();
      if (normal.y < 0 && t < 0.5) normal.negate();
      if (normal.z < 0 && t >= 0.5) normal.negate();
      const end = Math.abs(2 * t - 1);
      const corner = (1 - end ** 9) ** 0.36;
      const half = (THREE.MathUtils.lerp(0.25, 0.212, THREE.MathUtils.smoothstep(t, 0.3, 0.95)) - inset) * Math.max(0.02, corner);
      const curl = THREE.MathUtils.lerp(0.028, 0.07, THREE.MathUtils.smoothstep(t, 0.35, 0.75)) * (1 - end ** 5);
      for (let i = 0; i <= cols; i++) {
        const u = (i / cols) * 2 - 1;
        const rim = Math.max(Math.abs(u), end);
        const thick = inflate * Math.sqrt(Math.max(0, 1 - rim ** 7));
        const offset = lift + curl * Math.abs(u * corner) ** 2.4 + face * thick;
        const at = center.clone().addScaledVector(normal, offset);
        positions.push(u * half, at.y, at.z);
      }
    }
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = start + j * (cols + 1) + i;
        const b = a + cols + 1;
        if (face > 0) index.push(a, b, a + 1, b, b + 1, a + 1);
        else index.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return project(geometry, 'x');
}

export function chair() {
  const group = new THREE.Group();
  add(group, shell({ inflate: 0.009, lift: -0.016 }), finishes.imbuia, [0, 0, 0]);
  add(group, shell({ inflate: 0.021, lift: 0.012, inset: 0.014 }), finishes.wine, [0, 0, 0], 'finish');
  add(group, new THREE.CylinderGeometry(0.1, 0.06, 0.03, 28), finishes.graphite, [0, 0.415, 0]);
  add(group, new THREE.CylinderGeometry(0.018, 0.018, 0.2, 20), finishes.steel, [0, 0.32, 0]);
  add(group, new THREE.CylinderGeometry(0.029, 0.034, 0.19, 20), finishes.graphite, [0, 0.185, 0]);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const tip = [Math.cos(a) * 0.29, 0.068, Math.sin(a) * 0.29];
    bar(group, [Math.cos(a) * 0.02, 0.115, Math.sin(a) * 0.02], tip, 0.023, 0.013, finishes.graphite);
    for (const s of [-1, 1]) {
      const wheel = add(group, new THREE.CylinderGeometry(0.027, 0.027, 0.017, 20), surfaces.black, [tip[0] - Math.sin(a) * 0.014 * s, 0.027, tip[2] + Math.cos(a) * 0.014 * s]);
      wheel.rotation.set(Math.PI / 2, 0, -a, 'YXZ');
      wheel.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)));
    }
  }
  return group;
}

export function lamp({ height = 1.5 } = {}) {
  const group = new THREE.Group();
  add(group, new THREE.CylinderGeometry(0.13, 0.135, 0.022, 48), finishes.graphite, [0, 0.011, 0]);
  add(group, new THREE.CylinderGeometry(0.009, 0.009, height - 0.1, 16), finishes.graphite, [0, (height - 0.1) / 2 + 0.02, 0]);
  const knee = [0, height - 0.08, 0];
  bar(group, knee, [0, height + 0.02, 0.3], 0.0075, 0.0075, finishes.graphite);
  add(group, new THREE.SphereGeometry(0.018, 20, 14), finishes.steel, knee);
  const profile = [[0.022, 0.16], [0.034, 0.155], [0.05, 0.12], [0.095, 0.05], [0.125, 0], [0.121, 0], [0.09, 0.05], [0.046, 0.116], [0.02, 0.15]];
  const shade = add(group, new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 48), finishes.winePaint, [0, height - 0.11, 0.32], 'finish');
  shade.rotation.x = -0.22;
  const bulb = add(group, new THREE.SphereGeometry(0.036, 20, 16), surfaces.glow, [0, height - 0.075, 0.325]);
  bulb.castShadow = false;
  return group;
}

const RUGS = {
  rugOat: ['#c2b290', '#7a2b3b', '#37604f'],
  rugWine: ['#7a2b3b', '#cdbf9f', '#4a1822'],
  rugMoss: ['#5a7560', '#d5c9ab', '#2c473b'],
};

function weave([base, band, line]) {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 700;
  const c = canvas.getContext('2d');
  const fill = (color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
  fill(base, 0, 0, 1000, 700);
  for (const x of [70, 904]) fill(band, x, 0, 26, 700);
  for (const x of [112, 880]) fill(line, x, 0, 8, 700);
  for (let i = 0; i < 9000; i++) fill(`rgba(${i % 2 ? '255,250,235' : '50,38,28'},0.07)`, Math.random() * 1000, Math.random() * 700, 2 + Math.random() * 5, 2);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const normalMap = finishes.oat.normalMap.clone();
  normalMap.repeat.set(5, 3.6);
  normalMap.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ map, normalMap, normalScale: new THREE.Vector2(1.6, 1.6), roughness: 1 });
}

export function rug({ width = 2, depth = 1.4 } = {}) {
  for (const [id, tones] of Object.entries(RUGS)) finishes[id] ??= weave(tones);
  const group = new THREE.Group();
  const geometry = new RoundedBoxGeometry(width, 0.014, depth, 2, 0.006);
  const { position } = geometry.attributes;
  for (let i = 0; i < position.count; i++) geometry.attributes.uv.setXY(i, position.getX(i) / width + 0.5, position.getZ(i) / depth + 0.5);
  add(group, geometry, finishes.rugOat, [0, 0.007, 0], 'finish');
  const strand = new THREE.BoxGeometry(0.045, 0.004, 0.006);
  for (let i = 0; i < 184; i++) {
    const s = i < 92 ? -1 : 1;
    add(group, strand, finishes.oat, [s * (width / 2 + 0.02), 0.004, ((i % 92) / 91 - 0.5) * (depth - 0.02)]).rotation.y = Math.sin(i * 12.9) * 0.22;
  }
  return group;
}

/* Things that live on the desk and travel with it. */
function deskProps(small) {
  const group = new THREE.Group();
  add(group, block(0.33, 0.014, 0.225, { radius: 0.006 }), finishes.steel, [0, 0.007, 0.02]);
  add(group, new THREE.BoxGeometry(0.285, 0.001, 0.1), surfaces.black, [0, 0.0146, -0.01]);
  const lid = new THREE.Group();
  add(lid, block(0.33, 0.215, 0.007, { radius: 0.0034 }), finishes.steel, [0, 0.1075, 0]);
  add(lid, new THREE.PlaneGeometry(0.312, 0.196), surfaces.screen, [0, 0.11, 0.0038]);
  lid.position.set(0, 0.012, -0.092);
  lid.rotation.x = -0.3;
  group.add(lid);
  const cup = new THREE.LatheGeometry([[0, 0], [0.032, 0], [0.038, 0.01], [0.041, 0.09], [0.037, 0.09], [0.034, 0.012], [0, 0.01]].map(([x, y]) => new THREE.Vector2(x, y)), 32);
  add(group, cup, surfaces.ceramic, [0.3, 0, 0.08]);
  if (small) return group;
  const sheet = add(group, new THREE.BoxGeometry(0.21, 0.004, 0.297), surfaces.paper, [-0.36, 0.002, 0.06]);
  sheet.rotation.y = 0.12;
  const note = add(group, book(0.15, 0.016, 0.21, 2), cover, [-0.35, 0.012, 0.05]);
  note.rotation.y = -0.1;
  const pot = plant(0.95);
  pot.position.set(0.53, 0, -0.12);
  group.add(pot);
  return group;
}

const onTop = (table, small) => {
  const props = deskProps(small);
  props.position.y = 0.75;
  table.add(props);
  return table;
};

const BUILDERS = { desk: () => onTop(desk()), compact: () => onTop(compact(), true), chair, shelf, drawers, lamp, rug };
const templates = new Map();

/* One mesh per material: a shelf full of books costs a handful of draws instead of fifty. */
export function template(type) {
  if (templates.has(type)) return templates.get(type);
  const group = BUILDERS[type]();
  group.updateMatrixWorld(true);
  const buckets = new Map();
  group.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const key = `${mesh.material.uuid}${mesh.userData.slot ?? ''}`;
    if (!buckets.has(key)) buckets.set(key, { material: mesh.material, finish: mesh.userData.slot === 'finish', cast: mesh.castShadow, list: [] });
    const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    for (const name of Object.keys(geometry.attributes)) if (!['position', 'normal', 'uv'].includes(name)) geometry.deleteAttribute(name);
    geometry.clearGroups();
    buckets.get(key).list.push(geometry.applyMatrix4(mesh.matrixWorld));
  });
  const parts = [...buckets.values()].map(({ list, ...rest }) => ({ ...rest, geometry: mergeGeometries(list) }));
  templates.set(type, parts);
  return parts;
}

export const defaultFinish = (type) => CATALOG[type].finishes[0].id;
