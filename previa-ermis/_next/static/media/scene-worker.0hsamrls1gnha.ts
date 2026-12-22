import type { SceneHandle, SceneMount, SceneReply, SceneRequest } from '../types/scene';

/* Draws the scenes away from the page, so that building them never blocks scrolling or touch. */

interface WorkerScope {
  fonts: FontFaceSet;
  onmessage: ((event: MessageEvent<SceneRequest>) => void) | null;
  postMessage(reply: SceneReply): void;
}

interface Entry {
  handle?: SceneHandle;
  progress: number;
  isGoing: boolean;
  isStopped: boolean;
  timer: number;
  frame: number;
  last: number;
}

const scope = self as unknown as WorkerScope;
const entries = new Map<number, Entry>();

const loaders = {
  'ledger-live': () => import('./ledger-live/index.js') as Promise<{ mount: SceneMount }>,
  month: () => import('./month/index.js') as Promise<{ mount: SceneMount }>,
};

let font: Promise<unknown> | undefined;
const loadFont = (url: string) =>
  (font ??= new FontFace('Exo 2', `url(${url})`, { weight: '400 800' }).load().then((face) => scope.fonts.add(face)));

/* A device without a graphics card keeps the picture. */
const hasGraphics = () => {
  const context = new OffscreenCanvas(1, 1).getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(context);
};

function move(entry: Entry) {
  clearTimeout(entry.timer);
  cancelAnimationFrame(entry.frame);
  const { handle } = entry;
  if (!handle?.advance || !entry.isGoing) return;
  const beat = (now: number) => {
    const rest = handle.advance?.(Math.min(0.12, (now - entry.last) / 1000)) ?? 0;
    entry.last = now;
    if (rest) entry.timer = setTimeout(() => { entry.frame = requestAnimationFrame(beat); }, rest) as unknown as number;
    else entry.frame = requestAnimationFrame(beat);
  };
  entry.last = performance.now();
  entry.frame = requestAnimationFrame(beat);
}

async function start({ id, scene, canvas, size, isPhone, fontUrl, progress }: Extract<SceneRequest, { type: 'start' }>) {
  const entry: Entry = { progress, isGoing: false, isStopped: false, timer: 0, frame: 0, last: 0 };
  entries.set(id, entry);
  try {
    if (!hasGraphics()) throw new Error('No graphics card.');
    const [{ mount }] = await Promise.all([loaders[scene](), loadFont(fontUrl)]);
    const handle = await mount(canvas, { size, light: isPhone, labels: ['Guias', 'Folha', 'Balanço'] });
    if (entry.isStopped) {
      handle.dispose();
      return;
    }
    entry.handle = handle;
    handle.still(entry.progress);
    move(entry);
    scope.postMessage({ type: 'ready', id, isEndless: Boolean(handle.advance) });
  } catch {
    entries.delete(id);
    scope.postMessage({ type: 'failed', id });
  }
}

scope.onmessage = ({ data }) => {
  if (data.type === 'start') {
    void start(data);
    return;
  }
  const entry = entries.get(data.id);
  if (!entry) return;
  if (data.type === 'progress') {
    entry.progress = data.value;
    entry.handle?.setProgress(data.value);
  } else if (data.type === 'pointer') entry.handle?.setPointer(data.x, data.y);
  else if (data.type === 'resize') entry.handle?.resize(data.size);
  else if (data.type === 'going') {
    entry.isGoing = data.isGoing;
    move(entry);
  } else {
    entry.isStopped = true;
    entry.isGoing = false;
    move(entry);
    entry.handle?.dispose();
    entries.delete(data.id);
  }
};
