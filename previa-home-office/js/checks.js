import { CATALOG, CHAIR_SPACE } from './catalog.js';

const rad = (deg) => (deg * Math.PI) / 180;
const TOLERANCE = 0.012;

/* Less than this is touching: there is nothing to measure. */
export const TOUCHING = 0.05;

function shape(item) {
  const [w, d] = CATALOG[item.type].foot;
  const a = rad(item.turn);
  const side = [Math.cos(a), -Math.sin(a)];
  const front = [Math.sin(a), Math.cos(a)];
  return { x: item.x, z: item.z, w: w / 2, d: d / 2, side, front };
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const reach = (s, axis) => s.w * Math.abs(dot(s.side, axis)) + s.d * Math.abs(dot(s.front, axis));

function overlap(a, b) {
  const apart = [b.x - a.x, b.z - a.z];
  return Math.min(...[a.side, a.front, b.side, b.front].map((axis) => reach(a, axis) + reach(b, axis) - Math.abs(dot(apart, axis))));
}

/* How far a piece goes past the walls. */
export function outside(item, room) {
  const s = shape(item);
  const x = reach(s, [1, 0]);
  const z = reach(s, [0, 1]);
  return Math.max(x - s.x, s.x + x - room.width, z - s.z, s.z + z - room.length, 0);
}

/* A drawer unit fits under a table, and a chair slides part of the way in. */
function together(a, b) {
  const kinds = [CATALOG[a.type].kind, CATALOG[b.type].kind];
  if (kinds.includes('flat')) return true;
  if (!kinds.includes('table')) return false;
  if (kinds.includes('low')) return true;
  return kinds.includes('chair') && overlap(shape(a), shape(b)) < 0.36;
}

function segmentHits(s, from, to) {
  let t0 = 0;
  let t1 = 1;
  const start = [from[0] - s.x, from[1] - s.z];
  const way = [to[0] - from[0], to[1] - from[1]];
  for (const [axis, half] of [[s.side, s.w - TOLERANCE], [s.front, s.d - TOLERANCE]]) {
    const p = dot(start, axis);
    const v = dot(way, axis);
    if (Math.abs(v) < 1e-9) {
      if (Math.abs(p) > half) return null;
      continue;
    }
    const a = (-half - p) / v;
    const b = (half - p) / v;
    t0 = Math.max(t0, Math.min(a, b));
    t1 = Math.min(t1, Math.max(a, b));
    if (t0 > t1) return null;
  }
  return t0;
}

/* The widest the door opens before touching a piece, in degrees. */
export function doorSwing(item, door) {
  if (CATALOG[item.type].kind === 'flat') return 90;
  const s = shape(item);
  const hinge = [door.at + door.width / 2, 0];
  for (let deg = 0; deg <= 90; deg += 1) {
    const tip = [hinge[0] - Math.cos(rad(deg)) * door.width, Math.sin(rad(deg)) * door.width];
    if (segmentHits(s, hinge, tip) !== null) return Math.max(0, deg - 1);
  }
  return 90;
}

/* Free distance from a piece to whatever comes next: behind a chair, in front of anything else. */
export function freeSpace(item, items, room) {
  const { kind } = CATALOG[item.type];
  if (kind === 'flat' || kind === 'slim') return null;
  const s = shape(item);
  const sign = kind === 'chair' ? -1 : 1;
  const way = [s.front[0] * sign, s.front[1] * sign];
  const dir = Math.abs(way[0]) > Math.abs(way[1]) ? [Math.sign(way[0]), 0] : [0, Math.sign(way[1])];
  const across = [dir[1], dir[0]];
  const edge = reach(s, dir);
  const half = reach(s, across) * 0.9;
  const others = items.filter((other) => other !== item && !together(item, other) && !(kind === 'table' && CATALOG[other.type].kind === 'chair')).map(shape);
  let best = null;
  for (const k of [0, 0.33, -0.33, 0.66, -0.66, 1, -1]) {
    const from = [s.x + dir[0] * edge + across[0] * half * k, s.z + dir[1] * edge + across[1] * half * k];
    let length = dir[0] ? (dir[0] > 0 ? room.width - from[0] : from[0]) : dir[1] > 0 ? room.length - from[1] : from[1];
    for (const other of others) {
      const hit = segmentHits(other, from, [from[0] + dir[0] * 12, from[1] + dir[1] * 12]);
      if (hit !== null) length = Math.min(length, hit * 12);
    }
    if (!best || length < best.length - 0.005) best = { length, from, dir };
  }
  /* Whole centimetres, rounded down, so the tape and the sentence always show the same number. */
  best.length = Math.max(0, Math.floor(best.length * 100 + 1e-6) / 100);
  best.to = [best.from[0] + best.dir[0] * best.length, best.from[1] + best.dir[1] * best.length];
  return best;
}

export const metres = (value) => (Math.round(value * 100) >= 100 ? `${value.toFixed(2).replace('.', ',')} m` : `${Math.round(value * 100)} cm`);

/* A second chair is called "Cadeira 2". */
export function nameOf(item, items) {
  const { name } = CATALOG[item.type];
  const same = items.filter((other) => other.type === item.type);
  return same.length > 1 && same.indexOf(item) > 0 ? `${name} ${same.indexOf(item) + 1}` : name;
}

/* Everything wrong with an arrangement, by piece. */
export function review(room) {
  const { items, door } = room;
  const problems = new Map();
  const note = (item, text) => problems.set(item.id, [...(problems.get(item.id) ?? []), text]);
  const say = (item) => `${CATALOG[item.type].the} ${nameOf(item, items).toLowerCase()}`;
  const cap = (text) => text[0].toUpperCase() + text.slice(1);
  let swing = 90;
  for (const item of items) {
    const past = outside(item, room);
    if (past > TOLERANCE) note(item, `${cap(say(item))} passa ${metres(past)} da parede`);
    const open = doorSwing(item, door);
    if (open < 88) note(item, `${cap(say(item))} trava a porta: só abre ${open}°`);
    swing = Math.min(swing, open);
  }
  items.forEach((a, i) => {
    for (const b of items.slice(i + 1)) {
      if (together(a, b) || overlap(shape(a), shape(b)) <= TOLERANCE) continue;
      const on = (item) => `${CATALOG[item.type].the === 'a' ? 'na' : 'no'} ${nameOf(item, items).toLowerCase()}`;
      note(a, `${cap(say(a))} bate ${on(b)}`);
      note(b, `${cap(say(b))} bate ${on(a)}`);
    }
  });
  return { problems, swing };
}

/* The one sentence shown to the person. */
export function verdict(room, chosen, { problems }) {
  const { items } = room;
  const item = items.find((other) => other.id === chosen);
  const first = item && problems.has(item.id) ? problems.get(item.id)[0] : [...problems.values()][0]?.[0];
  if (first) {
    const more = new Set([...problems.keys()]).size - (first.includes(' bate ') ? 2 : 1);
    return { level: 'wrong', text: more > 0 && !item ? `${first}. Há mais avisos` : first };
  }
  if (!items.length) return { level: 'fits', text: 'Cômodo vazio. Adicione o primeiro móvel' };
  if (chosen === 'door') return { level: 'fits', text: 'A porta abre inteira. Arraste para mudar de lugar' };
  if (chosen === 'window') return { level: 'fits', text: 'Arraste a janela para mudar de lugar' };
  if (!item) return { level: 'fits', text: 'Tudo cabe. Escolha um móvel para mudar' };
  const space = freeSpace(item, items, room);
  const { the, kind } = CATALOG[item.type];
  const name = nameOf(item, items).toLowerCase();
  if (!space) return { level: 'fits', text: `Cabe: ${the} ${name} não passa da parede` };
  const free = metres(space.length);
  if (kind === 'chair') {
    if (space.length < TOUCHING) return { level: 'tight', text: 'Sem espaço atrás da cadeira. Gire ou afaste' };
    if (space.length < CHAIR_SPACE.least) return { level: 'tight', text: `Apertado: ${free} atrás da cadeira. Tente ${metres(CHAIR_SPACE.least)}` };
    if (space.length < CHAIR_SPACE.comfortable) return { level: 'tight', text: `Dá para sair: ${free} atrás. Com ${metres(CHAIR_SPACE.comfortable)} fica folgado` };
    return { level: 'fits', text: `Cabe: sobra ${free} atrás da cadeira` };
  }
  if (space.length < TOUCHING) return { level: 'tight', text: `A frente d${the} ${name} está tampada. Gire ou afaste` };
  return { level: 'fits', text: `Cabe: sobra ${free} à frente d${the} ${name}` };
}
