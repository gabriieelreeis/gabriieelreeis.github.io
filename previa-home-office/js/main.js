import * as THREE from 'three';
import gsap from 'gsap';
import { CATALOG, ROOM_LIMITS, START } from './catalog.js';
import { review, verdict, freeSpace, nameOf, TOUCHING } from './checks.js';
import { COLORS, texturesReady } from './materials.js';
import { Stage } from './stage.js';
import { Room, WALL } from './room.js';
import { Piece } from './piece.js';
import { Tape } from './tape.js';
import { Rig } from './rig.js';
import { Controls } from './controls.js';
import { UI } from './ui.js';
import { playOpening } from './opening.js';

const root = document.documentElement;
const canvas = document.querySelector('canvas');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clone = (value) => JSON.parse(JSON.stringify(value));
const clamp = THREE.MathUtils.clamp;

let lastId = 0;
const withIds = (items) => items.map((item) => ({ ...item, id: ++lastId }));

const state = clone(START);
state.options = { a: withIds(state.options.a), b: withIds(state.options.b) };
let current = 'a';
let chosen = null;
let view = '3d';
let measuring = null;
let removed = null;

const items = () => state.options[current];
const room = () => ({ ...state, items: items() });
const find = (id) => items().find((item) => item.id === id);
const cost = (list) => list.reduce((sum, item) => sum + CATALOG[item.type].price, 0);
const time = (seconds) => (calm.matches ? 0 : seconds);

/* ?still skips the opening. ?light draws with one shadow, one pixel per point and no refinement, for testing. */
const query = new URLSearchParams(location.search);
const light = query.has('light');

let stage;
try {
  stage = new Stage(canvas, { light });
} catch {
  root.dataset.flat = 'true';
}

const pieces = new Map();
const house = stage && new Room();
const rig = stage && new Rig(stage.camera);
const marks = { space: 0, depth: 0 };
let widthTape;
let lengthTape;
let spaceTape;
let controls;
let opening = null;
let found = review(room());
let ground;

const world = ([x, z]) => [x - state.width / 2, z - state.length / 2];

/* ---------- drawing ---------- */

function placePiece(item) {
  const piece = pieces.get(item.id);
  const [x, z] = world([item.x, item.z]);
  piece.group.position.set(x, 0, z);
  piece.group.rotation.y = THREE.MathUtils.degToRad(item.turn);
}

function addPiece(item) {
  const piece = new Piece(item, house.hatch);
  piece.body.position.y = CATALOG[item.type].kind === 'flat' ? 0 : 0.0142 * Number(onRug(item));
  pieces.set(item.id, piece);
  stage.scene.add(piece.group);
  placePiece(item);
  return piece;
}

/* Legs stand on the rug, not inside it. */
function onRug(item) {
  return items().some((rug) => {
    if (CATALOG[rug.type].kind !== 'flat' || rug === item) return false;
    const a = THREE.MathUtils.degToRad(rug.turn);
    const dx = item.x - rug.x;
    const dz = item.z - rug.z;
    const [w, d] = CATALOG[rug.type].foot;
    return Math.abs(dx * Math.cos(a) - dz * Math.sin(a)) < w / 2 + 0.15 && Math.abs(dx * Math.sin(a) + dz * Math.cos(a)) < d / 2 + 0.15;
  });
}

function drawTapes() {
  const X = state.width / 2;
  const Z = state.length / 2;
  const { right } = rig;
  const near = rig.plan > 0.5 || Math.cos(rig.azimuth) > 0 ? 1 : -1;
  const east = rig.plan > 0.5 || Math.sin(rig.azimuth) > 0 ? 1 : -1;
  widthTape.set([-X, near * (Z + 0.43)], [X, near * (Z + 0.43)], -0.06, right, marks.width ?? 1);
  lengthTape.set([east * (X + 0.43), Z], [east * (X + 0.43), -Z], -0.06, right, marks.depth);
  const item = find(chosen);
  const space = item && !found.problems.has(item.id) && freeSpace(item, items(), room());
  if (space && space.length >= TOUCHING && marks.space > 0.002) spaceTape.set(world(space.to), world(space.from), 0.0165, right, marks.space);
  else spaceTape.group.visible = false;
}

function framePoints() {
  const X = state.width / 2;
  const Z = state.length / 2;
  const points = [];
  for (const x of [-X - WALL.thickness, X + WALL.thickness]) for (const z of [-Z - WALL.thickness, Z + WALL.thickness]) for (const y of [0, WALL.height]) points.push(new THREE.Vector3(x, y, z));
  const near = rig.plan > 0.5 || Math.cos(rig.azimuth) > 0 ? 1 : -1;
  const out = near * (Z + 0.62);
  points.push(new THREE.Vector3(-X, -0.06, out), new THREE.Vector3(X + 0.42 * (rig.right[0] > 0 ? 1 : 0), -0.06, out), new THREE.Vector3(-X - 0.42 * (rig.right[0] > 0 ? 0 : 1), -0.06, out));
  if (marks.depth > 0.02) {
    const east = rig.plan > 0.5 || Math.sin(rig.azimuth) > 0 ? 1 : -1;
    const side = east * (X + 0.62);
    const reach = Z + 0.42 * marks.depth;
    points.push(new THREE.Vector3(side, -0.06, Z), new THREE.Vector3(side, -0.06, -reach));
  }
  return points;
}

/* Puts the whole state on screen. Everything that changes the arrangement ends here. */
function refresh({ shadows = true } = {}) {
  found = review(room());
  if (stage) {
    house.update(state, marks.floor ?? 1);
    stage.frameRoom(house.X, house.Z);
    ground.material.userData.room?.value.set(house.X + 0.1, house.Z + 0.1);
    for (const item of items()) {
      if (!gliding.has(item.id)) placePiece(item);
      pieces.get(item.id).show(item.id === chosen && !opening, found.problems.has(item.id) && !opening);
    }
    house.doorMark.visible = chosen === 'door' && !opening;
    house.windowMark.visible = chosen === 'window' && !opening;
    const blocked = found.swing < 88;
    house.swingFill.visible = blocked;
    house.swingLine.color.set(blocked ? COLORS.alert : COLORS.ink);
    const leaf = THREE.MathUtils.degToRad(blocked ? found.swing : 24);
    if (house.leaf.userData.goal !== leaf) {
      house.leaf.userData.goal = leaf;
      gsap.to(house.leaf.rotation, { y: leaf, duration: time(0.35), ease: 'power3.out', overwrite: true, onUpdate: () => stage.touch() });
    }
    const item = items().find((other) => other.type === 'lamp');
    const { lamp } = stage;
    lamp.intensity = item && pieces.get(item.id).group.visible ? 3.2 : 0;
    if (item) {
      const { group } = pieces.get(item.id);
      group.updateMatrixWorld();
      group.localToWorld(lamp.position.set(0, 1.41, 0.325));
      group.localToWorld(lamp.target.position.set(0, 0, 0.6));
    }
    drawTapes();
    stage.touch(shadows);
  }
  showTexts();
}

function showTexts() {
  const item = find(chosen);
  ui.show({
    state, current, chosen, view, item, items: items(), problems: found.problems,
    verdict: verdict(room(), chosen, found),
    removed,
    totals: { a: cost(state.options.a), b: cost(state.options.b) },
    name: item ? nameOf(item, items()) : chosen === 'door' ? 'Porta' : chosen === 'window' ? 'Janela' : null,
    range: slideRange(),
  });
}

function slideRange() {
  if (chosen === 'door') return { min: 0.5, max: state.width - 0.5, value: state.door.at };
  if (chosen === 'window') return { min: 0.8, max: state.length - 0.8, value: state.window.at };
  return null;
}

/* ---------- what a person can do ---------- */

function tween(name, value, duration) {
  if (!stage) return;
  gsap.to(marks, { [name]: value, duration: time(duration), ease: 'power3.out', overwrite: 'auto', onUpdate: () => { drawTapes(); app.look(); stage.touch(); } });
}

function forget() {
  if (!removed) return;
  clearTimeout(removed.timer);
  removed = null;
}

const app = {
  get chosen() { return chosen; },
  targets: () => [
    ...[...pieces.values()].filter((piece) => piece.group.visible).map((piece) => piece.target),
    ...(house.walls.north.userData.up > 0.5 ? [house.doorTarget] : []),
    ...(house.walls.west.userData.up > 0.5 ? [house.windowTarget] : []),
  ],
  isFlat: (id) => CATALOG[find(id)?.type]?.kind === 'flat',
  inside: (p) => p.set(clamp(p.x, -state.width / 2, state.width / 2), 0.3, clamp(p.z, -state.length / 2, state.length / 2)),
  look() {
    looking = true;
  },
  skip() {
    if (!opening) return false;
    opening.progress(1);
    return true;
  },

  choose(id) {
    if (id === chosen) return;
    if (id !== null) forget();
    const before = find(chosen);
    chosen = id;
    if (stage) {
      gsap.killTweensOf(marks, 'space');
      marks.space = 0;
      if (find(id)) tween('space', 1, before ? 0.25 : 0.35);
    }
    refresh({ shadows: false });
  },

  lift(id, point) {
    app.choose(id);
    const item = find(id);
    const [x, z] = item ? world([item.x, item.z]) : world([state.door.at, state.window.at]);
    app.grip = [x - point.x, z - point.z];
    if (item && CATALOG[item.type].kind !== 'flat') gsap.to(pieces.get(id).body.position, { y: 0.045, duration: time(0.14), ease: 'power2.out', onUpdate: () => stage.touch() });
  },

  drag(point) {
    const x = point.x + app.grip[0] + state.width / 2;
    const z = point.z + app.grip[1] + state.length / 2;
    if (chosen === 'door') return app.slide(point.x + app.grip[0] + state.width / 2);
    if (chosen === 'window') return app.slide(z);
    app.put(x, z, true);
  },

  /* Walls hold a piece that comes near them; pulling further takes it through. */
  put(x, z, magnet) {
    const item = find(chosen);
    if (!item) return;
    const a = THREE.MathUtils.degToRad(item.turn);
    const [w, d] = CATALOG[item.type].foot;
    const ex = (w * Math.abs(Math.cos(a)) + d * Math.abs(Math.sin(a))) / 2;
    const ez = (w * Math.abs(Math.sin(a)) + d * Math.abs(Math.cos(a))) / 2;
    const hold = (value, half, size) => {
      const low = value - half;
      const high = size - value - half;
      if (magnet && low < 0.07 && low > -0.2) return half + 0.005;
      if (magnet && high < 0.07 && high > -0.2) return size - half - 0.005;
      return clamp(Math.round(value * 100) / 100, -0.4, size + 0.4);
    };
    item.x = hold(x, ex, state.width);
    item.z = hold(z, ez, state.length);
    refresh();
  },

  drop() {
    const item = find(chosen);
    if (item) settle(item);
  },

  nudge([right, away], step) {
    const snap = ([x, z]) => (Math.abs(x) >= Math.abs(z) ? [Math.sign(x), 0] : [0, Math.sign(z)]);
    const side = snap(rig ? rig.right : [1, 0]);
    const back = snap(!rig || rig.plan > 0.5 ? [0, -1] : [-rig.toCamera.x, -rig.toCamera.z]);
    const move = [side[0] * right + back[0] * away, side[1] * right + back[1] * away];
    if (chosen === 'door') return app.slide(state.door.at + move[0] * step);
    if (chosen === 'window') return app.slide(state.window.at + move[1] * step);
    const item = find(chosen);
    if (!item) return;
    app.put(item.x + move[0] * step, item.z + move[1] * step, false);
    settle(item);
  },

  turn() {
    const item = find(chosen);
    if (!item) return;
    const { step } = CATALOG[item.type];
    const from = item.turn;
    item.turn = Math.round((item.turn + step) / step) * step;
    const way = { turn: from };
    const goal = item.turn;
    refresh();
    if (!stage || !time(1)) return;
    const { group } = pieces.get(item.id);
    gsap.killTweensOf(group.rotation);
    group.rotation.y = THREE.MathUtils.degToRad(way.turn);
    gsap.to(group.rotation, { y: THREE.MathUtils.degToRad(goal), duration: 0.28, ease: 'power3.out', onUpdate: () => stage.touch() });
  },

  copy() {
    const item = find(chosen);
    if (item) app.add(item.type, { ...item });
  },

  /* A new piece goes to the first free spot, looking outwards from the middle of the room. */
  add(type, from = null) {
    const item = { type, turn: 0, finish: CATALOG[type].finishes[0].id, ...from, id: ++lastId };
    const list = items();
    const start = from ? [from.x, from.z] : [state.width / 2, state.length / 2];
    const spots = [];
    for (let x = 0.2; x < state.width; x += 0.1) for (let z = 0.2; z < state.length; z += 0.1) spots.push([x, z]);
    spots.sort((a, b) => Math.hypot(a[0] - start[0], a[1] - start[1]) - Math.hypot(b[0] - start[0], b[1] - start[1]));
    const apart = from ? Math.max(...CATALOG[type].foot) + 0.12 : 0;
    const fits = (least) => spots.find(([x, z]) => Math.hypot(x - start[0], z - start[1]) >= least && !review({ ...state, items: [...list, { ...item, x, z }] }).problems.has(item.id));
    const free = fits(apart) ?? fits(from ? 0.3 : 0) ?? [state.width / 2, state.length / 2];
    [item.x, item.z] = free;
    list.push(item);
    forget();
    if (stage) enter(addPiece(item), 0);
    chosen = null;
    app.choose(item.id);
    return item;
  },

  remove() {
    const item = find(chosen);
    if (!item) return;
    const index = items().indexOf(item);
    const name = nameOf(item, items());
    items().splice(index, 1);
    forget();
    const option = current;
    removed = { text: `${name} ${CATALOG[item.type].the === 'a' ? 'removida' : 'removido'}`, item, index, option, timer: setTimeout(() => { removed = null; showTexts(); }, 8000) };
    leave(item.id);
    app.choose(null);
  },

  undo() {
    if (!removed) return;
    const { item, index, option } = removed;
    state.options[option].splice(index, 0, item);
    forget();
    if (option !== current) return showTexts();
    if (stage) enter(addPiece(item), 0);
    app.choose(item.id);
  },

  dress(finish) {
    const item = find(chosen);
    if (!item) return;
    item.finish = finish;
    pieces.get(item.id)?.dress(finish, { animate: time(1) > 0, onUpdate: () => stage.touch(false) });
    showTexts();
  },

  size(name, value) {
    state[name] = clamp(value, ROOM_LIMITS.min, ROOM_LIMITS.max);
    state.door.at = clamp(state.door.at, 0.5, state.width - 0.5);
    state.window.at = clamp(state.window.at, 0.8, state.length - 0.8);
    if (name === 'length' && measuring !== 'length') {
      measuring = 'length';
      tween('depth', 1, 0.3);
    }
    refresh();
    app.look();
  },

  measured() {
    if (measuring !== 'length') return;
    measuring = null;
    if (view !== 'plan') tween('depth', 0, 0.3);
  },

  slide(value) {
    const { min, max } = slideRange();
    state[chosen].at = Math.round(clamp(value, min, max) * 100) / 100;
    refresh();
  },

  see(next) {
    if (next === view) return;
    view = next;
    const plan = next === 'plan' ? 1 : 0;
    if (rig) {
      rig.zoom = 1;
      gsap.to(rig, { plan, duration: time(1), ease: 'power2.inOut', overwrite: true, onUpdate: app.look });
      tween('depth', plan, 0.7);
    }
    showTexts();
  },

  /* Pieces both options share glide from one arrangement to the other. */
  compare(next) {
    if (next === current) return;
    const before = [...items()];
    app.choose(null);
    current = next;
    if (stage) {
      const spare = [...before];
      for (const item of items()) {
        const i = spare.findIndex((other) => other.type === item.type);
        if (i < 0) {
          enter(addPiece(item), 0.15);
          continue;
        }
        const [old] = spare.splice(i, 1);
        const piece = pieces.get(old.id);
        pieces.delete(old.id);
        pieces.set(item.id, piece);
        piece.target.userData.pick = item.id;
        const { group } = piece;
        const start = { x: group.position.x, z: group.position.z, turn: group.rotation.y };
        placePiece(item);
        const end = { x: group.position.x, z: group.position.z };
        const turn = start.turn + Math.atan2(Math.sin(group.rotation.y - start.turn), Math.cos(group.rotation.y - start.turn));
        piece.dress(item.finish, { animate: false, onUpdate: () => stage.touch() });
        if (time(1)) {
          gliding.add(item.id);
          gsap.fromTo(group.position, { x: start.x, z: start.z }, { ...end, duration: 0.7, ease: 'power3.inOut', onUpdate: () => stage.touch(), onComplete: () => { gliding.delete(item.id); refresh(); } });
          gsap.fromTo(group.rotation, { y: start.turn }, { y: turn, duration: 0.7, ease: 'power3.inOut' });
        }
      }
      spare.forEach((old) => leave(old.id));
    }
    refresh();
  },
};

const gliding = new Set();
let looking = true;

function settle(item) {
  if (!stage) return;
  const { body } = pieces.get(item.id);
  const y = CATALOG[item.type].kind === 'flat' ? 0 : 0.0142 * Number(onRug(item));
  for (const other of items()) if (other !== item && CATALOG[other.type].kind !== 'flat') pieces.get(other.id).body.position.y = 0.0142 * Number(onRug(other));
  gsap.to(body.position, { y, duration: time(0.18), ease: 'power2.out', overwrite: true, onUpdate: () => stage.touch() });
}

function enter(piece, delay) {
  const { y } = piece.body.position;
  gsap.fromTo(piece.body.position, { y: y + 0.35 }, { y, duration: time(0.4), delay: time(delay), ease: 'power3.out', onUpdate: () => stage.touch() });
  gsap.fromTo(piece.body.scale, { x: 0.94, y: 0.94, z: 0.94 }, { x: 1, y: 1, z: 1, duration: time(0.4), delay: time(delay), ease: 'power3.out' });
}

function leave(id) {
  const piece = pieces.get(id);
  if (!piece) return;
  pieces.delete(id);
  piece.show(false, false);
  gsap.to(piece.body.scale, { x: 0.9, y: 0.02, z: 0.9, duration: time(0.2), ease: 'power2.out', onUpdate: () => stage.touch(), onComplete: () => { piece.dispose(); stage.touch(); } });
}

/* ---------- start ---------- */

const ui = new UI(app);
showTexts();

if (stage) {
  await Promise.all([texturesReady(), document.fonts.load('700 20px "Encode Sans"')]);
  stage.scene.add(house.group);

  const reach = { value: new THREE.Vector2(1.9, 1.6) };
  ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: COLORS.ink, opacity: 0.34 }));
  ground.material.userData.room = reach;
  ground.material.onBeforeCompile = (shader) => {
    shader.uniforms.reach = reach;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGround;').replace('#include <project_vertex>', '#include <project_vertex>\nvGround = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vGround;\nuniform vec2 reach;')
      .replace('#include <tonemapping_fragment>', 'gl_FragColor.a *= 1.0 - smoothstep(0.1, 1.5, length(max(abs(vGround) - reach, 0.0)));\n#include <tonemapping_fragment>');
  };
  ground.position.y = -0.06;
  ground.receiveShadow = true;
  stage.scene.add(ground);

  widthTape = new Tape({ width: 0.15, caseSize: 0.5, outdoor: true });
  lengthTape = new Tape({ width: 0.15, caseSize: 0.5, outdoor: true });
  spaceTape = new Tape({ inside: true });
  stage.scene.add(widthTape.group, lengthTape.group, spaceTape.group);
  for (const item of items()) addPiece(item);

  const measure = () => {
    const { clientWidth, clientHeight } = canvas.parentElement;
    if (!clientWidth || !clientHeight) return;
    stage.resize(clientWidth, clientHeight, light ? 1 : Math.min(2, devicePixelRatio));
    snap = true;
    app.look();
  };
  let snap = true;
  controls = new Controls(canvas, rig, app);
  new ResizeObserver(measure).observe(canvas.parentElement);
  measure();

  let side = '';
  gsap.ticker.add((seconds) => {
    if (!calm.matches && controls.glide()) looking = true;
    if (looking) {
      looking = rig.update(framePoints(), snap || calm.matches ? 1 : 0.22);
      snap = false;
      const walls = house.face(rig.toCamera, rig.plan, opening || calm.matches ? 1 : 0.24);
      if (walls) looking = true;
      const now = `${Math.sign(Math.cos(rig.azimuth))}${Math.sign(Math.sin(rig.azimuth))}${rig.plan > 0.5}${rig.right[0] > 0}${rig.right[1] > 0}`;
      const turned = now !== side;
      side = now;
      if (turned || marks.depth > 0) drawTapes();
      stage.touch(walls || turned);
    }
    stage.tick(seconds * 1000);
  });
  refresh();

  const begin = () => {
    if (calm.matches || query.has('still')) return;
    opening = playOpening({ marks, stage, rig, house, pieces: items().map((item) => pieces.get(item.id)), refresh, look: app.look, done: () => { opening = null; refresh(); } });
  };
  begin();
  root.dataset.ready = 'true';
  window.planner = { app, stage, rig, state, gsap, house, pieces, get opening() { return opening; }, get found() { return found; } };
}
