import * as THREE from 'three';

const DEG = Math.PI / 180;
const lerp = THREE.MathUtils.lerp;

/* One camera for both views. The plan is the same camera, straight above and with a long lens. */
export class Rig {
  constructor(camera) {
    this.camera = camera;
    this.home = { azimuth: 0.66, polar: 1.02 };
    this.azimuth = this.home.azimuth;
    this.polar = this.home.polar;
    this.plan = 0;
    this.zoom = 1;
    this.focus = new THREE.Vector3(0, 0.4, 0);
    this.now = null;
    this.right = [1, 0];
    this.toCamera = new THREE.Vector3();
  }

  orbit(dx, dy) {
    this.azimuth -= dx;
    this.polar = THREE.MathUtils.clamp(this.polar - dy, 0.35, 1.36);
  }

  /* Keeps every given point in view. Returns true while still settling. */
  update(points, step = 1) {
    const { camera, plan } = this;
    const turn = Math.round(this.azimuth / (Math.PI * 2)) * Math.PI * 2;
    const azimuth = lerp(this.azimuth, turn, plan);
    const polar = Math.max(0.0005, lerp(this.polar, 0, plan));
    const fov = lerp(24, 5, plan);
    const tan = Math.tan((fov * DEG) / 2);
    const back = new THREE.Vector3().setFromSphericalCoords(1, polar, azimuth);
    const right = new THREE.Vector3(Math.cos(azimuth), 0, -Math.sin(azimuth));
    const up = new THREE.Vector3().crossVectors(back, right);
    const flat = points.map((p) => [p.dot(right), p.dot(up), p.dot(back)]);
    const ty = tan * 0.94;
    const tx = tan * camera.aspect * 0.94;
    let cx = 0;
    let cy = 0;
    let d = 10;
    for (let i = 0; i < 8; i++) {
      d = Math.max(...flat.map(([x, y, z]) => z + Math.max(Math.abs(x - cx) / tx, Math.abs(y - cy) / ty)));
      const xs = flat.map(([x, , z]) => (x - cx) / (d - z));
      const ys = flat.map(([, y, z]) => (y - cy) / (d - z));
      cx += ((Math.max(...xs) + Math.min(...xs)) / 2) * d;
      cy += ((Math.max(...ys) + Math.min(...ys)) / 2) * d;
    }
    const pull = 1 - 1 / this.zoom;
    const goal = [lerp(cx, this.focus.dot(right), pull), lerp(cy, this.focus.dot(up), pull), (d * tan) / this.zoom];
    if (!this.now || step >= 1) this.now = goal;
    else this.now = this.now.map((value, i) => value + (goal[i] - value) * step);
    const settling = this.now.some((value, i) => Math.abs(value - goal[i]) > 0.002);
    if (!settling) this.now = goal;
    const distance = this.now[2] / tan;
    camera.fov = fov;
    camera.near = Math.max(0.5, distance - 9);
    camera.far = distance + 12;
    const target = right.clone().multiplyScalar(this.now[0]).addScaledVector(up, this.now[1]);
    camera.position.copy(target).addScaledVector(back, distance);
    camera.up.copy(up);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    this.right = [right.x, right.z];
    this.toCamera.copy(back);
    return settling;
  }
}
