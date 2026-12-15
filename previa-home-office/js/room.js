import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { surfaces, finishes, COLORS } from './materials.js';
import { block } from './furniture.js';

export const WALL = { thickness: 0.12, height: 2.45, paint: 1 };

const T = WALL.thickness;
const H = WALL.height;
const unit = new THREE.BoxGeometry(1, 1, 1);
const collapsed = new THREE.Matrix4().makeScale(0, 0, 0);
const tapeInk = new THREE.MeshBasicMaterial({ color: COLORS.tape });
const invisible = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });

/* Blocks the sun like a ceiling or a missing wall would, but lets the skylight through. */
function blocker() {
  const mesh = new THREE.Mesh(unit, invisible);
  mesh.castShadow = true;
  mesh.frustumCulled = false;
  mesh.onBeforeShadow = (renderer, object, camera, shadowCamera) => {
    if (!shadowCamera.userData.sun) object.modelViewMatrix.copy(collapsed);
  };
  return mesh;
}

/* A box given by its two corners. With no size it disappears. */
function fit(mesh, x0, x1, y0, y1, z0, z1) {
  const size = [x1 - x0, y1 - y0, z1 - z0];
  mesh.visible = size.every((s) => s > 0.0005);
  if (!mesh.visible) return;
  mesh.scale.set(...size);
  mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
}

/* The room is one set of boxes that is stretched, never rebuilt, so the walls follow the finger. */
export class Room {
  constructor() {
    this.group = new THREE.Group();
    this.walls = {};
    this.parts = {};
    for (const side of ['north', 'west', 'south', 'east']) {
      const wall = new THREE.Group();
      wall.userData.up = 1;
      this.walls[side] = wall;
      this.group.add(wall);
    }
    this.floor = this.mesh(this.group, new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), surfaces.floor);
    this.floor.castShadow = false;
    this.base = this.mesh(this.group, unit, surfaces.cut);
    this.curbs = Object.fromEntries(['north1', 'north2', 'west', 'south', 'east'].map((name) => [name, this.mesh(this.group, unit, surfaces.cut)]));
    this.shade = Array.from({ length: 7 }, () => blocker());
    this.group.add(...this.shade);
    this.buildWindow();
    this.buildDoor();
    this.buildArt();
  }

  mesh(parent, geometry, material) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  part(side, name, material) {
    return (this.parts[`${side}-${name}`] ??= this.mesh(this.walls[side], unit, material));
  }

  /* One stretch of wall. `lay` turns along/outward distances into a box of that wall. */
  stretch(side, name, lay, a, b, low, high, { cap = true, skirting = true } = {}) {
    lay(this.part(side, `${name}-body`, surfaces.plaster), a, b, low, high, 0, T);
    lay(this.part(side, `${name}-paint`, surfaces.paint), a, b, low, Math.min(high, WALL.paint), -0.002, 0);
    lay(this.part(side, `${name}-skirting`, surfaces.trim), a, skirting ? b : a, 0, 0.09, -0.014, 0);
    lay(this.part(side, `${name}-cap`, surfaces.cut), a, cap ? b : a, high - 0.001, high + 0.005, 0, T);
  }

  buildWindow() {
    const { west } = this.walls;
    this.window = new THREE.Group();
    west.add(this.window);
    const w = 1.4;
    const h = 1.2;
    const bar = (sx, sy, sz, x, y, z) => {
      const mesh = this.mesh(this.window, unit, surfaces.trim);
      mesh.scale.set(sx, sy, sz);
      mesh.position.set(x, y, z);
    };
    const x = -T / 2;
    for (const s of [-1, 1]) {
      bar(0.07, h, 0.05, x, h / 2, s * (w / 2 - 0.025));
      bar(0.07, 0.05, w, x, s > 0 ? h - 0.025 : 0.025, 0);
      bar(0.03, 0.024, w / 2, x, h * 0.66, (s * w) / 4);
    }
    bar(0.056, h, 0.045, x, h / 2, 0);
    this.mesh(this.window, new RoundedBoxGeometry(0.16, 0.028, w + 0.1, 2, 0.008), surfaces.trim).position.set(0.02, -0.006, 0);
    const pane = this.mesh(this.window, new THREE.PlaneGeometry(w, h).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fffaf0', transparent: true, opacity: 0.5 }));
    pane.position.set(x - 0.02, h / 2, 0);
    pane.castShadow = pane.receiveShadow = false;
    const rail = this.mesh(this.window, new THREE.CylinderGeometry(0.009, 0.009, w + 0.62, 16).rotateX(Math.PI / 2), finishes.graphite);
    rail.position.set(0.075, h + 0.1, 0);
    const cw = 0.34;
    const ch = 1.66;
    for (const s of [-1, 1]) {
      const cloth = new THREE.PlaneGeometry(cw, ch, 72, 12);
      const p = cloth.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i) / cw;
        const fall = 0.5 - p.getY(i) / ch;
        p.setZ(i, Math.sin(u * 44 + s) * (0.014 + fall * 0.012) + Math.sin(u * 17 + fall * 1.4) * 0.008);
        p.setX(i, p.getX(i) * (0.94 + fall * 0.12));
      }
      cloth.computeVertexNormals();
      const sheer = this.mesh(this.window, cloth.rotateY(Math.PI / 2), surfaces.sheer);
      sheer.position.set(0.08, h + 0.08 - ch / 2, s * (w / 2 + 0.1));
      sheer.castShadow = false;
    }
    this.windowTarget = new THREE.Mesh(unit, invisible);
    this.windowTarget.scale.set(0.3, h + 0.3, w + 0.3);
    this.windowTarget.position.set(0, h / 2, 0);
    this.windowTarget.visible = false;
    this.windowTarget.userData.pick = 'window';
    this.window.add(this.windowTarget);
    this.windowMark = this.outline(this.window, w + 0.26, -0.12, h + 0.12, (across, y) => [0.1, y, across]);
  }

  /* Yellow edge around a chosen door or window. */
  outline(parent, wide, low, high, place) {
    const mark = new THREE.Group();
    const line = 0.03;
    const bar = (across, y, sx, sy) => {
      const mesh = new THREE.Mesh(unit, tapeInk);
      const [x, , z] = place(1, 0);
      mesh.scale.set(...(Math.abs(x) > Math.abs(z) ? [sx, sy, 0.012] : [0.012, sy, sx]));
      mesh.position.set(...place(across, y));
      mark.add(mesh);
    };
    for (const s of [-1, 1]) bar((s * wide) / 2, (low + high) / 2, line, high - low + line);
    for (const y of [low, high]) if (y > 0.05 || y < 0) bar(0, y, wide, line);
    mark.visible = false;
    parent.add(mark);
    return mark;
  }

  buildDoor() {
    const w = 0.8;
    const h = 2.1;
    this.door = new THREE.Group();
    this.walls.north.add(this.door);
    const casing = 0.06;
    for (const s of [-1, 1]) {
      const post = this.mesh(this.door, unit, surfaces.trim);
      post.scale.set(casing, h + casing, T + 0.03);
      post.position.set((s * (w + casing)) / 2, (h + casing) / 2, -T / 2 + 0.008);
    }
    const head = this.mesh(this.door, unit, surfaces.trim);
    head.scale.set(w, casing, T + 0.03);
    head.position.set(0, h + casing / 2, -T / 2 + 0.008);
    this.leaf = new THREE.Group();
    this.leaf.position.set(w / 2, 0, 0.012);
    this.door.add(this.leaf);
    this.mesh(this.leaf, block(w - 0.01, h - 0.012, 0.036, { radius: 0.004 }), surfaces.trim).position.set(-w / 2, h / 2 + 0.004, 0);
    for (const [y, tall] of [[0.5, 0.72], [1.48, 0.98]]) this.mesh(this.leaf, new RoundedBoxGeometry(w - 0.2, tall, 0.046, 2, 0.01), surfaces.trim).position.set(-w / 2, y, 0);
    for (const s of [-1, 1]) {
      this.mesh(this.leaf, new THREE.CylinderGeometry(0.009, 0.009, 0.05, 14).rotateX(Math.PI / 2), finishes.graphite).position.set(-w + 0.065, 1.02, s * 0.04);
      this.mesh(this.leaf, new THREE.CylinderGeometry(0.009, 0.009, 0.12, 14).rotateZ(Math.PI / 2), finishes.graphite).position.set(-w + 0.12, 1.02, s * 0.062);
    }
    this.doorTarget = new THREE.Mesh(unit, invisible);
    this.doorTarget.scale.set(w + 0.1, h, 0.5);
    this.doorTarget.position.set(0, h / 2, 0.1);
    this.doorTarget.visible = false;
    this.doorTarget.userData.pick = 'door';
    this.door.add(this.doorTarget);
    this.doorMark = this.outline(this.door, w + 0.2, 0.015, h + 0.1, (across, y) => [across, y, 0.03]);

    /* The sweep of the door on the floor, as drawn in a plan. */
    this.swing = new THREE.Group();
    this.group.add(this.swing);
    const line = (geometry) => {
      const mesh = new THREE.Mesh(geometry.rotateX(-Math.PI / 2), (this.swingLine ??= new THREE.MeshBasicMaterial({ color: COLORS.ink, transparent: true, opacity: 0.55, depthWrite: false })));
      this.swing.add(mesh);
      return mesh;
    };
    for (let i = 0; i < 12; i++) line(new THREE.RingGeometry(w - 0.013, w, 6, 1, Math.PI + ((i + 0.2) / 12) * (Math.PI / 2), (Math.PI / 24) * 0.62));
    const edge = line(new THREE.PlaneGeometry(0.013, w));
    edge.position.z = w / 2;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const c = canvas.getContext('2d');
    c.strokeStyle = '#fff';
    c.lineWidth = 17;
    for (const k of [-64, 0, 64]) {
      c.beginPath();
      c.moveTo(k - 10, 74);
      c.lineTo(k + 74, -10);
      c.stroke();
    }
    this.hatch = new THREE.CanvasTexture(canvas);
    this.hatch.wrapS = this.hatch.wrapT = THREE.RepeatWrapping;
    const sector = new THREE.CircleGeometry(w, 32, Math.PI, Math.PI / 2);
    const { position, uv } = sector.attributes;
    for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) * 6, position.getY(i) * 6);
    this.swingFill = new THREE.Mesh(sector.rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: COLORS.alert, map: this.hatch, transparent: true, opacity: 0.85, depthWrite: false }));
    this.swing.add(this.swingFill);
  }

  buildArt() {
    const canvas = document.createElement('canvas');
    canvas.width = 500;
    canvas.height = 700;
    const c = canvas.getContext('2d');
    c.fillStyle = '#eee7d6';
    c.fillRect(0, 0, 500, 700);
    ['#2f6152', '#6d2231', '#d9a21b', '#16302a'].forEach((tone, i) => {
      c.fillStyle = tone;
      c.beginPath();
      c.arc(250, 190 + i * 107, 92, (i % 2) * Math.PI - Math.PI / 2, (i % 2) * Math.PI + Math.PI / 2);
      c.fill();
    });
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    this.art = new THREE.Group();
    this.mesh(this.art, block(0.53, 0.73, 0.024, { radius: 0.003 }), finishes.imbuia);
    this.mesh(this.art, new THREE.PlaneGeometry(0.5, 0.7), new THREE.MeshStandardMaterial({ map, roughness: 0.85 })).position.z = 0.0125;
    this.walls.north.add(this.art);
  }

  /* `drawn` is how much of the length is already on the floor, used by the opening. */
  update({ width, length, door, window: win }, drawn = 1) {
    const X = width / 2;
    const Z = length / 2;
    const end = -Z + length * drawn;
    this.X = X;
    this.Z = Z;
    const { floor } = this;
    floor.visible = drawn > 0.002;
    floor.scale.set(width, 1, Math.max(0.001, length * drawn));
    floor.position.z = (end - Z) / 2;
    const { uv, position } = floor.geometry.attributes;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (position.getZ(i) + 0.5) * length * drawn, (position.getX(i) + 0.5) * width);
    uv.needsUpdate = true;
    const curb = 0.045;
    fit(this.base, -X - T, X + T, -0.06, -0.001, -Z - T, floor.visible ? end + T * Math.min(1, drawn * 30) : -Z - T);
    const d0 = -X + door.at - door.width / 2;
    const d1 = d0 + door.width;
    fit(this.curbs.north1, -X - T, d0, 0, curb, -Z - T, -Z);
    fit(this.curbs.north2, d1, X + T, 0, curb, -Z - T, -Z);
    fit(this.curbs.west, -X - T, -X, 0, curb, -Z - T, end);
    fit(this.curbs.east, X, X + T, 0, curb, -Z - T, end);
    fit(this.curbs.south, -X - T, X + T, 0, curb, end, end + T);

    const north = (mesh, a, b, low, high, out0, out1) => fit(mesh, a, b, low, high, -Z - out1, -Z - out0);
    const south = (mesh, a, b, low, high, out0, out1) => fit(mesh, a, b, low, high, Z + out0, Z + out1);
    const west = (mesh, a, b, low, high, out0, out1) => fit(mesh, -X - out1, -X - out0, low, high, a, b);
    const east = (mesh, a, b, low, high, out0, out1) => fit(mesh, X + out0, X + out1, low, high, a, b);
    const gap = 0.06;
    this.stretch('north', 'left', north, -X - T, d0, 0, H, { skirting: false });
    this.stretch('north', 'right', north, d1, X + T, 0, H, { skirting: false });
    this.stretch('north', 'over', north, d0, d1, door.height, H, { skirting: false });
    north(this.part('north', 'skirting-left', surfaces.trim), -X, d0 - gap, 0, 0.09, -0.014, 0);
    north(this.part('north', 'skirting-right', surfaces.trim), d1 + gap, X, 0, 0.09, -0.014, 0);
    this.stretch('south', 'all', south, -X - T, X + T, 0, H);
    this.stretch('east', 'all', east, -Z, Z, 0, H);
    const w0 = -Z + win.at - win.width / 2;
    const w1 = w0 + win.width;
    const head = win.sill + win.height;
    this.stretch('west', 'left', west, -Z, w0, 0, H);
    this.stretch('west', 'right', west, w1, Z, 0, H);
    this.stretch('west', 'under', west, w0, w1, 0, win.sill, { cap: false });
    this.stretch('west', 'over', west, w0, w1, head, H, { skirting: false });

    this.window.position.set(-X, win.sill, -Z + win.at);
    this.door.position.set((d0 + d1) / 2, 0, -Z);
    this.swing.position.set(d1, 0.004, -Z);

    /* The picture hangs on the longer free stretch of the door wall. */
    const left = d0 + X;
    const right = X - d1;
    const free = Math.max(left, right);
    this.art.visible = free > 0.95;
    const hang = left >= right ? Math.min(1.08, left / 2 + 0.05) - X : d1 + right / 2;
    this.art.position.set(hang, 1.62, -Z + 0.013);

    const [roof, s, e, b1, b2, b3, b4] = this.shade;
    const far = 0.5;
    fit(roof, -X - T, X + T + far, H + 0.006, H + 0.05, -Z - T, Z + T + far);
    fit(s, -X - T, X + T, 0, H, Z + T, Z + T + 0.02);
    fit(e, X + T, X + T + 0.02, 0, H, -Z - T, Z + T);
    fit(b1, -X - T, -X - 0.01, 0, H, -Z - T, w0);
    fit(b2, -X - T, -X - 0.01, 0, H, w1, Z + T);
    fit(b3, -X - T, -X - 0.01, 0, win.sill, w0, w1);
    fit(b4, -X - T, -X - 0.01, head, H, w0, w1);
    this.raise();
  }

  /* Walls between the viewer and the room drop to the cut line. Returns true while something moves. */
  face(direction, plan, step) {
    const facing = { north: direction.z, south: -direction.z, west: direction.x, east: -direction.x };
    let moving = false;
    for (const [side, wall] of Object.entries(this.walls)) {
      const goal = plan > 0.5 || facing[side] > (wall.userData.up > 0.5 ? -0.04 : 0.04) ? 1 : 0;
      const { up } = wall.userData;
      if (up === goal) continue;
      wall.userData.up = step >= 1 ? goal : Math.abs(goal - up) < 0.01 ? goal : up + (goal - up) * step;
      moving = true;
    }
    this.raise();
    return moving;
  }

  raise(all = this.lift ?? 1) {
    this.lift = all;
    for (const [side, wall] of Object.entries(this.walls)) {
      const up = wall.userData.up * (typeof all === 'number' ? all : all[side]);
      wall.visible = up > 0.02;
      wall.scale.y = Math.max(0.02, up);
      for (const curb of side === 'north' ? [this.curbs.north1, this.curbs.north2] : [this.curbs[side]]) curb.visible = up < 0.5 && this.floor.visible;
    }
  }
}
