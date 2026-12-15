/* Everything a shop owner would change lives here: pieces, sizes in metres, example prices and finishes. */

/* Free space behind a chair, in metres. Guidance from a single source, not a standard. */
export const CHAIR_SPACE = { least: 0.6, comfortable: 0.76 };

export const ROOM_LIMITS = { min: 2, max: 5, step: 0.05 };

const WOODS = [
  { id: 'freijo', name: 'Freijó', swatch: 'assets/wood-freijo.webp' },
  { id: 'imbuia', name: 'Imbuia', swatch: 'assets/wood-imbuia.webp' },
  { id: 'light', name: 'Carvalho claro', swatch: 'assets/wood-light.webp' },
];
const FABRICS = [
  { id: 'wine', name: 'Linho vinho', color: '#7c2f3e' },
  { id: 'oat', name: 'Linho cru', color: '#cfc2a8' },
  { id: 'moss', name: 'Linho musgo', color: '#4f6a4f' },
];

/* size: what the shop lists. foot: what touches the floor and is checked against the rest. */
export const CATALOG = {
  desk: { name: 'Mesa reta', the: 'a', size: [1.4, 0.6, 0.75], foot: [1.4, 0.6], price: 1290, kind: 'table', material: 'Madeira', finishes: WOODS, step: 90 },
  compact: { name: 'Mesa compacta', the: 'a', size: [1, 0.5, 0.75], foot: [1, 0.5], price: 690, kind: 'table', material: 'Madeira', finishes: WOODS, step: 90 },
  chair: { name: 'Cadeira', the: 'a', size: [0.62, 0.62, 0.87], foot: [0.58, 0.58], price: 890, kind: 'chair', material: 'Tecido', finishes: FABRICS, step: 45 },
  shelf: { name: 'Estante', the: 'a', size: [0.9, 0.32, 1.8], foot: [0.9, 0.32], price: 1150, kind: 'tall', material: 'Madeira', finishes: WOODS, step: 90 },
  drawers: { name: 'Gaveteiro', the: 'o', size: [0.42, 0.48, 0.58], foot: [0.42, 0.48], price: 540, kind: 'low', material: 'Madeira', finishes: WOODS, step: 90 },
  lamp: {
    name: 'Luminária', the: 'a', size: [0.27, 0.58, 1.5], foot: [0.27, 0.27], price: 320, kind: 'slim', material: 'Metal', step: 45,
    finishes: [
      { id: 'winePaint', name: 'Metal vinho', color: '#6d2231' },
      { id: 'graphite', name: 'Metal grafite', color: '#2b2f32' },
      { id: 'steel', name: 'Aço escovado', color: '#b4b9b8' },
    ],
  },
  rug: {
    name: 'Tapete', the: 'o', size: [2, 1.4, 0.01], foot: [2, 1.4], price: 480, kind: 'flat', material: 'Tecido', step: 90,
    finishes: [
      { id: 'rugOat', name: 'Cru com vinho', color: '#c9bb9c' },
      { id: 'rugWine', name: 'Vinho', color: '#7c2f3e' },
      { id: 'rugMoss', name: 'Musgo', color: '#5a7560' },
    ],
  },
};

/* Positions are measured from the corner between the window wall and the door wall. */
export const START = {
  width: 3.6,
  length: 3,
  door: { at: 2.82, width: 0.8, height: 2.1 },
  window: { at: 1.55, width: 1.4, height: 1.2, sill: 1 },
  options: {
    a: [
      { type: 'rug', x: 1.7, z: 1.7, turn: 0, finish: 'rugOat' },
      { type: 'desk', x: 1.08, z: 0.33, turn: 0, finish: 'freijo' },
      { type: 'chair', x: 1.2, z: 0.98, turn: 156, finish: 'wine' },
      { type: 'drawers', x: 0.26, z: 1.55, turn: 90, finish: 'freijo' },
      { type: 'shelf', x: 0.18, z: 2.45, turn: 90, finish: 'freijo' },
      { type: 'lamp', x: 2, z: 0.2, turn: -29, finish: 'winePaint' },
    ],
    b: [
      { type: 'rug', x: 1.95, z: 1.85, turn: 0, finish: 'rugMoss' },
      { type: 'compact', x: 0.36, z: 1.55, turn: 90, finish: 'light' },
      { type: 'chair', x: 1, z: 1.55, turn: -78, finish: 'oat' },
      { type: 'shelf', x: 1.45, z: 0.18, turn: 0, finish: 'light' },
      { type: 'lamp', x: 0.3, z: 2.4, turn: 130, finish: 'graphite' },
    ],
  },
};
