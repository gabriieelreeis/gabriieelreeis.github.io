import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const pending = [];

function texture(file, { color = true, repeat = 1 } = {}) {
  const map = new THREE.Texture();
  pending.push(
    loader.loadAsync(`assets/${file}`).then((loaded) => {
      map.image = loaded.image;
      map.needsUpdate = true;
    }),
  );
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.setScalar(repeat);
  map.anisotropy = 8;
  if (color) map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export const texturesReady = () => Promise.all(pending);

const standard = (options) => new THREE.MeshStandardMaterial(options);

export const COLORS = {
  backdrop: '#b9c6b4',
  ink: '#16302a',
  tape: '#f7cf00',
  paint: '#5b8170',
  plaster: '#f5f3ea',
  wine: '#6d2231',
  alert: '#b3261e',
};

const linen = texture('linen.webp');
const linenNormal = texture('linen-normal.webp', { color: false });

/* Texture coordinates are in metres, so every repeat below is 1 / size of the photographed sample. */
const fabric = (color) =>
  standard({ color, map: linen, normalMap: linenNormal, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.95 });

const wood = (file, size, color = '#ffffff', roughness = 0.52) =>
  standard({ color, map: texture(file, { repeat: 1 / size }), roughness });

linen.repeat.setScalar(1 / 0.42);
linenNormal.repeat.setScalar(1 / 0.42);

export const finishes = {
  freijo: wood('wood-freijo.webp', 1, '#f1e2d0'),
  imbuia: wood('wood-imbuia.webp', 1.6, '#c99a86', 0.42),
  light: wood('wood-light.webp', 1, '#f5e6d2', 0.6),
  oat: fabric('#d9cdb6'),
  wine: fabric('#8a3a49'),
  moss: fabric('#4f6a4f'),
  graphite: standard({ color: '#23272a', metalness: 0.75, roughness: 0.42 }),
  steel: standard({ color: '#b9bdbd', metalness: 1, roughness: 0.3 }),
  winePaint: standard({ color: COLORS.wine, metalness: 0.15, roughness: 0.38 }),
};

const floorMap = texture('floor.webp', { repeat: 1 / 2.6 });
const floorNormal = texture('floor-normal.webp', { color: false, repeat: 1 / 2.6 });

export const surfaces = {
  floor: standard({ color: '#f2e0cc', map: floorMap, normalMap: floorNormal, roughness: 0.56 }),
  plaster: standard({ color: COLORS.plaster, roughness: 0.94, shadowSide: THREE.FrontSide }),
  paint: standard({ color: COLORS.paint, roughness: 0.82, shadowSide: THREE.FrontSide }),
  trim: standard({ color: '#f3f1e9', roughness: 0.55 }),
  cut: new THREE.MeshBasicMaterial({ color: COLORS.ink }),
  black: standard({ color: '#15181a', roughness: 0.5 }),
  screen: standard({ color: '#0d1416', roughness: 0.16 }),
  paper: standard({ color: '#f4f1e8', roughness: 0.9 }),
  ceramic: standard({ color: '#e9e4d6', roughness: 0.28 }),
  clay: standard({ color: '#a9573c', roughness: 0.85 }),
  soil: standard({ color: '#3a2a20', roughness: 1 }),
  leaf: standard({ color: '#3f6b3a', roughness: 0.6, side: THREE.DoubleSide }),
  sheer: new THREE.MeshPhysicalMaterial({
    color: '#f6f2e8', map: linen, normalMap: linenNormal, roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.86,
    emissive: '#fff3dc', emissiveIntensity: 0.3,
  }),
  glow: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdfae').multiplyScalar(5) }),
};

/* Box projection: the grain follows the chosen axis and each part starts at another spot of the wood. */
export function project(geometry, grain = 'x', shift = 0) {
  const { position, normal } = geometry.attributes;
  const uv = new Float32Array(position.count * 2);
  const axes = ['x', 'y', 'z'];
  const read = { x: 'getX', y: 'getY', z: 'getZ' };
  for (let i = 0; i < position.count; i++) {
    const size = axes.map((axis) => Math.abs(normal[read[axis]](i)));
    const facing = axes[size.indexOf(Math.max(...size))];
    const plane = axes.filter((axis) => axis !== facing);
    const along = plane.includes(grain) ? grain : plane[0];
    const across = plane.find((axis) => axis !== along);
    uv[i * 2] = position[read[along]](i) + shift * 0.37;
    uv[i * 2 + 1] = position[read[across]](i) + shift * 0.61 + (facing === 'y' ? 0 : 0.13);
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geometry;
}
