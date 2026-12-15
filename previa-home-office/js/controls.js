import * as THREE from 'three';

const ray = new THREE.Raycaster();
const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

/* One finger turns the view or drags the chosen piece, two fingers zoom. A mouse drags a piece straight away. */
export class Controls {
  constructor(canvas, rig, app) {
    Object.assign(this, { canvas, rig, app });
    this.pointers = new Map();
    this.spin = [0, 0];
    const on = (type, listener, options) => canvas.addEventListener(type, listener, options);
    on('pointerdown', (event) => this.down(event));
    on('pointermove', (event) => this.move(event));
    on('pointerup', (event) => this.up(event));
    on('pointercancel', (event) => this.up(event, true));
    on('wheel', (event) => {
      event.preventDefault();
      this.zoom(Math.exp(-event.deltaY * 0.0014), event.clientX, event.clientY);
    }, { passive: false });
    on('dblclick', () => this.reset());
    on('keydown', (event) => this.key(event));
  }

  aim(x, y) {
    const box = this.canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((x - box.left) / box.width) * 2 - 1, 1 - ((y - box.top) / box.height) * 2), this.rig.camera);
    return ray;
  }

  floor(x, y, height = 0) {
    ground.constant = -height;
    return this.aim(x, y).ray.intersectPlane(ground, new THREE.Vector3());
  }

  pick(x, y) {
    const hits = this.aim(x, y).intersectObjects(this.app.targets(), false);
    const solid = hits.find((hit) => !this.app.isFlat(hit.object.userData.pick));
    return solid ?? hits[0] ?? null;
  }

  zoom(factor, x, y) {
    const { rig } = this;
    const before = rig.zoom;
    rig.zoom = THREE.MathUtils.clamp(rig.zoom * factor, 1, 4);
    const point = this.floor(x, y);
    if (point && rig.zoom > before) rig.focus.lerp(this.app.inside(point), before < 1.02 ? 1 : 0.25);
    this.app.look();
  }

  reset() {
    this.rig.zoom = 1;
    this.app.look();
  }

  down(event) {
    if (this.app.skip()) return;
    this.canvas.setPointerCapture(event.pointerId);
    this.pointers.set(event.pointerId, [event.clientX, event.clientY]);
    this.spin = [0, 0];
    if (this.pointers.size === 1) {
      const hit = this.pick(event.clientX, event.clientY);
      this.start = { x: event.clientX, y: event.clientY, hit, mouse: event.pointerType === 'mouse' };
      this.mode = null;
    } else if (this.pointers.size === 2) {
      if (this.mode === 'drag') this.app.drop();
      this.mode = 'pinch';
      this.pinch = this.spread();
    }
  }

  spread() {
    const [a, b] = [...this.pointers.values()];
    return { size: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
  }

  move(event) {
    const last = this.pointers.get(event.pointerId);
    if (!last) {
      if (event.pointerType === 'mouse') this.canvas.style.cursor = this.pick(event.clientX, event.clientY) ? 'grab' : '';
      return;
    }
    const dx = event.clientX - last[0];
    const dy = event.clientY - last[1];
    this.pointers.set(event.pointerId, [event.clientX, event.clientY]);
    if (this.mode === 'pinch') {
      if (this.pointers.size < 2) return;
      const now = this.spread();
      this.pan(now.x - this.pinch.x, now.y - this.pinch.y);
      this.zoom(now.size / Math.max(1, this.pinch.size), now.x, now.y);
      this.pinch = now;
      return;
    }
    if (!this.mode) {
      const { x, y, hit, mouse } = this.start;
      if (Math.hypot(event.clientX - x, event.clientY - y) < (mouse ? 3 : 7)) return;
      const id = hit?.object.userData.pick;
      if (hit && (mouse || id === this.app.chosen)) {
        this.mode = 'drag';
        this.height = hit.point.y;
        const from = this.floor(x, y, this.height);
        if (from) this.app.lift(id, from);
        this.canvas.style.cursor = 'grabbing';
      } else this.mode = 'turn';
    }
    if (this.mode === 'drag') {
      const point = this.floor(event.clientX, event.clientY, this.height);
      if (point) this.app.drag(point);
    } else if (this.rig.plan > 0.5) this.pan(dx, dy);
    else {
      const k = 2.6 / Math.min(this.canvas.clientWidth, 700);
      this.spin = [dx * k, dy * k * 0.7];
      this.spun = event.timeStamp;
      this.rig.orbit(...this.spin);
      this.app.look();
    }
  }

  pan(dx, dy) {
    if (this.rig.zoom <= 1.02) return;
    const { x, y } = this.canvas.getBoundingClientRect();
    const a = this.floor(x + 100, y + 100);
    const b = this.floor(x + 100 - dx, y + 100 - dy);
    if (!a || !b) return;
    this.rig.focus.copy(this.app.inside(this.rig.focus.add(b.sub(a))));
    this.app.look();
  }

  up(event, cancelled) {
    if (!this.pointers.delete(event.pointerId)) return;
    if (this.mode === 'drag') this.app.drop();
    else if (!this.mode && !cancelled) this.app.choose(this.start.hit?.object.userData.pick ?? null);
    if (event.timeStamp - (this.spun ?? 0) > 60) this.spin = [0, 0];
    this.canvas.style.cursor = '';
    this.mode = this.pointers.size ? 'pinch' : null;
  }

  /* The view keeps a little of the swing after the finger leaves. */
  glide() {
    if (this.pointers.size || Math.abs(this.spin[0]) + Math.abs(this.spin[1]) < 0.0004) return false;
    this.spin = this.spin.map((v) => v * 0.9);
    this.rig.orbit(...this.spin);
    return true;
  }

  key(event) {
    const { app } = this;
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
    const act = { r: () => app.turn(), d: () => app.copy(), Delete: () => app.remove(), Backspace: () => app.remove(), Escape: () => app.choose(null), '+': () => this.zoom(1.2, ...this.middle()), '=': () => this.zoom(1.2, ...this.middle()), '-': () => this.zoom(1 / 1.2, ...this.middle()) }[event.key];
    if (event.ctrlKey || event.metaKey || (!way && !act)) return;
    event.preventDefault();
    app.skip();
    if (act) act();
    else if (app.chosen === null) {
      this.rig.orbit(way[0] * -0.12, way[1] * 0.08);
      app.look();
    } else app.nudge(way, event.shiftKey ? 0.01 : 0.05);
  }

  middle() {
    const box = this.canvas.getBoundingClientRect();
    return [box.left + box.width / 2, box.top + box.height / 2];
  }
}
