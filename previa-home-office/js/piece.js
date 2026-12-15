import * as THREE from 'three';
import gsap from 'gsap';
import { CATALOG } from './catalog.js';
import { template } from './furniture.js';
import { finishes, COLORS } from './materials.js';

const flat = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const solid = new THREE.BoxGeometry(1, 1, 1);
const tapeInk = new THREE.MeshBasicMaterial({ color: COLORS.tape });
const alertInk = new THREE.MeshBasicMaterial({ color: COLORS.alert });
const hidden = new THREE.MeshBasicMaterial({ visible: false });
let sign;
let stripes;

function signMaterial() {
  if (sign) return sign;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const c = canvas.getContext('2d');
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(128, 40);
  c.lineTo(226, 210);
  c.lineTo(30, 210);
  c.closePath();
  c.lineWidth = 44;
  c.strokeStyle = '#fff';
  c.stroke();
  c.lineWidth = 24;
  c.strokeStyle = c.fillStyle = COLORS.alert;
  c.stroke();
  c.fill();
  c.fillStyle = '#fff';
  c.fillRect(117, 86, 22, 66);
  c.fillRect(117, 168, 22, 22);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return (sign = new THREE.SpriteMaterial({ map, depthTest: false, depthWrite: false }));
}

export class Piece {
  constructor(item, hatch) {
    this.type = item.type;
    this.finish = item.finish;
    const { foot, size } = CATALOG[item.type];
    this.group = new THREE.Group();
    this.body = new THREE.Group();
    this.group.add(this.body);
    this.dressed = [];
    for (const part of template(item.type)) {
      const mesh = new THREE.Mesh(part.geometry, part.finish ? finishes[item.finish] : part.material);
      mesh.castShadow = part.cast;
      mesh.receiveShadow = true;
      if (part.finish) this.dressed.push(mesh);
      this.body.add(mesh);
    }

    stripes ??= new THREE.MeshBasicMaterial({ color: COLORS.alert, map: hatch, transparent: true, opacity: 0.8, depthWrite: false });
    this.mark = new THREE.Group();
    const [w, d] = [foot[0] + 0.1, foot[1] + 0.1];
    const line = 0.028;
    this.lines = [[w, line, 0, d / 2], [w, line, 0, -d / 2], [line, d + line, w / 2, 0], [line, d + line, -w / 2, 0]].map(([sx, sz, x, z]) => {
      const mesh = new THREE.Mesh(flat, tapeInk);
      mesh.scale.set(sx, 1, sz);
      mesh.position.set(x, 0.019, z);
      this.mark.add(mesh);
      return mesh;
    });
    const area = flat.clone();
    const { uv } = area.attributes;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * 6, uv.getY(i) * d * 6);
    this.area = new THREE.Mesh(area, stripes);
    this.area.scale.set(w, 1, d);
    this.area.position.y = 0.0175;
    this.sign = new THREE.Sprite(signMaterial());
    this.sign.scale.setScalar(0.34);
    this.sign.position.y = size[2] + 0.26;
    this.sign.renderOrder = 5;
    this.mark.add(this.area);
    this.group.add(this.mark, this.sign);

    this.target = new THREE.Mesh(solid, hidden);
    this.target.scale.set(Math.max(foot[0], size[0]) + 0.05, size[2], foot[1] + 0.05);
    this.target.position.y = size[2] / 2;
    this.target.userData.pick = item.id;
    this.group.add(this.target);
    this.show(false, false);
  }

  show(chosen, wrong) {
    this.mark.visible = chosen || wrong;
    this.area.visible = this.sign.visible = wrong;
    for (const line of this.lines) line.material = wrong ? alertInk : tapeInk;
  }

  /* The new finish runs across the piece from one side to the other. */
  dress(id, { animate, onUpdate }) {
    if (id === this.finish) return;
    this.sweep?.progress(1);
    const before = finishes[this.finish];
    const after = finishes[id];
    this.finish = id;
    if (!animate) {
      for (const mesh of this.dressed) mesh.material = after;
      onUpdate();
      return;
    }
    const half = new THREE.Box3().setFromObject(this.body).getSize(new THREE.Vector3()).length() / 2;
    const way = new THREE.Vector3(0.8, 0, -0.6);
    const center = this.group.getWorldPosition(new THREE.Vector3()).dot(way);
    const keep = new THREE.Plane(way.clone(), 0);
    const bring = new THREE.Plane(way.clone().negate(), 0);
    const old = before.clone();
    const fresh = after.clone();
    old.clippingPlanes = [keep];
    fresh.clippingPlanes = [bring];
    const twins = this.dressed.map((mesh) => {
      mesh.material = old;
      const twin = new THREE.Mesh(mesh.geometry, fresh);
      twin.receiveShadow = true;
      this.body.add(twin);
      return twin;
    });
    const line = { at: -half };
    const move = () => {
      keep.constant = -(center + line.at);
      bring.constant = center + line.at;
      onUpdate();
    };
    move();
    this.sweep = gsap.to(line, {
      at: half, duration: 0.65, ease: 'power2.inOut', onUpdate: move,
      onComplete: () => {
        this.sweep = null;
        twins.forEach((twin) => this.body.remove(twin));
        for (const mesh of this.dressed) mesh.material = after;
        old.dispose();
        fresh.dispose();
        onUpdate();
      },
    });
  }

  dispose() {
    this.sweep?.kill();
    this.area.geometry.dispose();
    this.group.removeFromParent();
  }
}
