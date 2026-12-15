import gsap from 'gsap';

/* Plan first, room after: the tape gives the width, then the length, the walls rise and the pieces land. */
export function playOpening({ marks, stage, rig, house, pieces, refresh, look, done }) {
  const rise = { north: 0, west: 0, south: 0, east: 0 };
  Object.assign(marks, { width: 0, depth: 0, floor: 0, space: 0 });
  rig.plan = 0.62;
  house.lift = rise;
  house.swing.visible = false;
  for (const { group } of pieces) group.visible = false;
  const sync = () => {
    refresh();
    house.raise(rise);
    stage.shade = rise.north;
    look();
  };
  const timeline = gsap.timeline({
    onUpdate: sync,
    onComplete: () => {
      house.lift = 1;
      stage.shade = 1;
      house.swing.visible = true;
      Object.assign(marks, { width: 1, floor: 1 });
      for (const { group, body } of pieces) {
        group.visible = true;
        body.scale.setScalar(1);
      }
      done();
    },
  });
  timeline
    .to(marks, { width: 1, duration: 0.75, ease: 'power2.inOut' }, 0.1)
    .to(marks, { depth: 1, floor: 1, duration: 0.75, ease: 'power2.inOut' }, 0.8)
    .to(rig, { plan: 0, duration: 1.5, ease: 'power2.inOut' }, 1.3)
    .to(rise, { west: 1, duration: 0.75, ease: 'power3.out' }, 1.55)
    .to(rise, { north: 1, south: 1, east: 1, duration: 0.75, ease: 'power3.out' }, 1.7);
  pieces.forEach(({ group, body }, i) => {
    const at = 2.15 + i * 0.16;
    const { y } = body.position;
    timeline
      .set(group, { visible: true }, at)
      .fromTo(body.position, { y: y + 0.45 }, { y, duration: 0.5, ease: 'power3.out' }, at)
      .fromTo(body.scale, { x: 0.94, y: 0.94, z: 0.94 }, { x: 1, y: 1, z: 1, duration: 0.5, ease: 'power3.out' }, at);
  });
  timeline.to(marks, { depth: 0, duration: 0.5, ease: 'power3.inOut' }, 3.2);
  sync();
  return timeline;
}
