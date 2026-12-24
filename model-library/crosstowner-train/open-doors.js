// The CrossTowner train's doors, opened: an add-on for a train already built by buildCrossTowner (crosstowner-train.js),
// whose doors are painted shut on its side. For the cars asked for, on one side of the train, it cuts the doorways and the
// low windows out of the painted side, hangs a pair of plug doors in each doorway (out a little, then along the side), and
// builds the inside of the car behind them. Trains it isn't used on are untouched.
//
//   const doors = openDoors(train, { THREE, sill: 1.1, side: 1, cars: [0, 1], gap: 0.26 });
//   doors.set(0.5);                                 // every one of them half open (0 shut, 1 open)
//   doors.list                                      // [{ car, z, side }]: the car (a Group), the doorway's middle along it
//
// side: 1, the train's left as it faces forward (+x in a car's own frame), or -1, its right. gap: how far the platform's
// edge is from the car's side, bridged by a step plate that slides out with the doors, so the way in is level. dark: in a
// tunnel (what shows in the windows across the car). Only for cars that face forward (not `flip`).
//
// ASSUMED, all of it: the plug doors' travel, the step plate and the whole interior (2 + 2 seats in teal, screens and
// poles by the doors, two rows of lights) are typical of a FLIRT, not taken from a drawing of Metra's.
import { CARS, WIN_Y, DOOR_W, DOOR_TOP, DOOR_BTN, BODY, END, FLIRT_CAB } from "./crosstowner-train.js";

const hwAt = (y) => FLIRT_CAB.halfWidth(5, y);              // the body's half-width at height y (behind the nose)
export const SIDE_X = BODY.hs + 0.005;                     // the car's side at its widest: where a door frame's v = 0 is
const WALL_X = 1.3, CEIL_Y = 3.28;                          // the lining's half-width, the ceiling
const PLUG = 0.075, SLIDE = 0.8;                            // how far a leaf comes out, then along
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

export function openDoors(train, { THREE, sill, side = 1, cars = [0, 1], gap = 0.1, dark = false }) {
  const list = [], moving = [];
  const tint = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false });
  // shaded boxes and quads, gathered into one mesh coloured by vertex (the inside is lit by its own lamps, not the scene's)
  const batch = () => {
    const pos = [], col = [], nor = [], idx = [], c = new THREE.Color();
    const quad = (P, color, k = [1, 1, 1, 1], n = [0, 1, 0]) => {
      const i = pos.length / 3; c.set(color);
      P.forEach((p, j) => { pos.push(...p); nor.push(...n); col.push(c.r * k[j], c.g * k[j], c.b * k[j]); });
      idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
    };
    // glow: unshaded (a lamp)
    const box = (x0, x1, y0, y1, z0, z1, color, glow = false) => {
      const low = (y) => (glow ? 1 : 0.72 + 0.28 * Math.min(1, Math.max(0, (y - sill) / 1.6))), a = low(y0), b = low(y1), s = glow ? 1 : 0.86, e = glow ? 1 : 0.74, u = glow ? 1 : 0.55;
      for (const [x, d] of [[x0, -1], [x1, 1]]) quad([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], color, [a * s, a * s, b * s, b * s], [d, 0, 0]);
      for (const [z, d] of [[z0, -1], [z1, 1]]) quad([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], color, [a * e, a * e, b * e, b * e], [0, 0, d]);
      quad([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], color, Array(4).fill(b), [0, 1, 0]);
      quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], color, Array(4).fill(a * u), [0, -1, 0]);
    };
    const mesh = (mat) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx); return new THREE.Mesh(g, mat);
    };
    return { quad, box, mesh };
  };
  const glass = new THREE.MeshBasicMaterial({ color: dark ? 0x26343a : 0x2c3f49, transparent: true, opacity: dark ? 0.4 : 0.55, side: THREE.DoubleSide, depthWrite: false });

  for (const ci of cars) {
    const car = train.children[ci], inner = car.children[0], look = CARS[car.userData.kind], len = car.userData.len, zOf = (zf) => len / 2 - zf;
    if (!look || inner.rotation.y) throw new Error("openDoors: car " + ci + " has no doors, or faces back");
    const body = inner.children[0].material, X = (x) => side * x;
    if (!body.map || !body.envMap) throw new Error("openDoors: the car's painted side isn't where it was");
    // the low windows are cut out too, so the inside shows through them; the high ones, over the bogies, stay painted
    const [f0, f1] = [Math.max(look.belly[0] + 0.3, END + 0.3), look.belly[1] - 0.2], wins = look.windows.filter(([a, b, k]) => k === "l" && a > f0 && b < f1);
    const holes = [...wins.map(([a, b, k]) => [zOf(b), zOf(a), ...WIN_Y[k]]), ...look.doors.map((d) => [zOf(d) - DOOR_W / 2, zOf(d) + DOOR_W / 2, sill, DOOR_TOP])];
    body.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 vCut;\nvoid main() { vCut = position;");
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vCut;\nvoid main() { if (vCut.x * " + side.toFixed(1) + " > 0.9 && ("
        + holes.map(([z0, z1, y0, y1]) => `(vCut.z > ${z0.toFixed(3)} && vCut.z < ${z1.toFixed(3)} && vCut.y > ${y0.toFixed(3)} && vCut.y < ${y1.toFixed(3)})`).join(" || ") + ")) discard;");
    };
    body.customProgramCacheKey = () => "open-doors" + side + JSON.stringify(holes); body.needsUpdate = true;

    /* the inside, from f0 to f1 (where the floor is low) */
    const B = batch(), zA = zOf(f1), zB = zOf(f0), CREAM = 0xe9e5da, TEAL = 0x1c7487, TEAL2 = 0x145867, STEEL = 0xc9cdcf, OUT = dark ? 0x10171b : 0xaec6d3;
    const box = (x0, x1, ...r) => B.box(Math.min(X(x0), X(x1)), Math.max(X(x0), X(x1)), ...r);
    box(-WALL_X, WALL_X, sill - 0.04, sill + 0.003, zA, zB, 0x747b7e);                       // floor, and its lighter aisle
    box(-0.3, 0.3, sill, sill + 0.006, zA, zB, 0x868d90);
    box(-WALL_X, WALL_X, CEIL_Y, CEIL_Y + 0.03, zA, zB, 0xffffff, true);                      // ceiling, bright under its lamps
    for (const x of [-0.62, 0.62]) box(x - 0.09, x + 0.09, CEIL_Y - 0.03, CEIL_Y, zA + 0.3, zB - 0.3, 0xffffff, true);
    box(-WALL_X - 0.03, -WALL_X, sill, CEIL_Y, zA, zB, CREAM);                                // the wall across, its windows and doors
    for (const [a, b, k] of wins) box(-WALL_X, -WALL_X + 0.008, WIN_Y[k][0], WIN_Y[k][1], zOf(b), zOf(a), OUT, true);
    for (const z of [zA, zB]) { box(-WALL_X, WALL_X, sill, CEIL_Y, z - 0.02, z + 0.02, CREAM); box(-0.4, 0.4, sill, sill + 2.02, z - 0.035, z + 0.035, 0xaab3b6); box(-0.24, 0.24, sill + 0.95, sill + 1.8, z - 0.04, z + 0.04, 0x2b3a42); }
    for (const x of [-0.42, 0.42]) box(x - 0.014, x + 0.014, sill + 1.95, sill + 1.98, zA, zB, STEEL);   // grab rails over the aisle
    const seat = (x, z, face) => {                                                             // two side by side, facing face (+-1 along the car)
      for (const xx of [x - 0.235, x + 0.235]) {
        box(xx - 0.215, xx + 0.215, sill + 0.4, sill + 0.5, z - 0.21, z + 0.23, TEAL);
        box(xx - 0.215, xx + 0.215, sill + 0.48, sill + 1.02, z - face * 0.24 - 0.045, z - face * 0.24 + 0.045, TEAL);
        box(xx - 0.17, xx + 0.17, sill + 1.03, sill + 1.2, z - face * 0.25 - 0.04, z - face * 0.25 + 0.04, TEAL2);
      }
      box(x - 0.1, x + 0.1, sill, sill + 0.4, z - 0.12, z + 0.12, 0x50575a);
      box(x - 0.46, x + 0.46, sill + 0.36, sill + 0.4, z - 0.2, z + 0.2, 0x50575a);
    };
    for (const d of look.doors) {
      const zd = zOf(d);
      for (const e of [-1, 1]) {
        const zs = zd + e * 1.02;                                  // the screens and poles either side of the doors, both sides of the car
        for (const x of [-1, 1]) {
          box(x * 0.48, x * WALL_X, sill + 0.08, sill + 0.95, zs - 0.015, zs + 0.015, 0xbcc8cb);
          box(x * 0.48 - 0.017, x * 0.48 + 0.017, sill, CEIL_Y, zs - 0.017, zs + 0.017, 0xe0b13a);
        }
        const last = e > 0 ? zB - 0.5 : zA + 0.5;                  // the seats, from there to the end of the low floor
        for (let z = zs + e * 0.42; (last - z) * e > 0; z += e * 0.86) for (const x of [-0.8, 0.8]) seat(x, z, e);
        box(WALL_X - 0.02, SIDE_X - 0.03, sill, DOOR_TOP, zd + e * (DOOR_W / 2) + (e > 0 ? 0 : -0.05), zd + e * (DOOR_W / 2) + (e > 0 ? 0.05 : 0), 0xb9c0c3);   // the doorway's jambs
      }
      box(WALL_X - 0.05, SIDE_X - 0.03, DOOR_TOP, DOOR_TOP + 0.04, zd - DOOR_W / 2, zd + DOOR_W / 2, 0xb9c0c3);
      box(WALL_X - 0.12, SIDE_X - 0.05, sill, sill + 0.008, zd - DOOR_W / 2, zd + DOOR_W / 2, 0xe2b32c);   // a yellow edge to the floor
      for (const e of [-1, 1]) {                                   // the doors across, shut
        const [a, b] = e < 0 ? [zd - DOOR_W / 2, zd - 0.012] : [zd + 0.012, zd + DOOR_W / 2];
        box(-WALL_X, -WALL_X + 0.02, sill + 0.01, DOOR_TOP, a, b, 0xbfc7ca);
        box(-WALL_X + 0.02, -WALL_X + 0.026, 1.42, 2.66, a + 0.14, b - 0.14, OUT, true);
      }
    }
    inner.add(B.mesh(tint));
    // panes in the windows cut out
    const G = batch(); for (const [a, b, k] of wins) { const [y0, y1] = WIN_Y[k]; G.quad([[X(hwAt(y0) - 0.012), y0, zOf(b)], [X(hwAt(y0) - 0.012), y0, zOf(a)], [X(hwAt(y1) - 0.012), y1, zOf(a)], [X(hwAt(y1) - 0.012), y1, zOf(b)]], 0xffffff); }
    inner.add(G.mesh(glass));
    const R = batch(), rim = (y0, y1, z0, z1) => R.quad([[X(hwAt(y0) + 0.003), y0, z0], [X(hwAt(y0) + 0.003), y0, z1], [X(hwAt(y1) + 0.003), y1, z1], [X(hwAt(y1) + 0.003), y1, z0]], 0x1a2124);   // and a black rubber round each
    for (const [a, b, k] of wins) { const [y0, y1] = WIN_Y[k], w = 0.045, za = zOf(b), zb = zOf(a); for (const [p, q] of [[y0 - 0.02, y0 + w], [y0 + w, 1.7], [1.7, y1 - w], [y1 - w, y1 + 0.02]]) (q - p > 0.1 ? [[za - 0.02, za + w], [zb - w, zb + 0.02]] : [[za - 0.02, zb + 0.02]]).forEach(([u, v]) => rim(p, q, u, v)); }
    inner.add(R.mesh(tint));

    /* the doors: two leaves to a doorway, and the step plate */
    const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.12, envMap: body.envMap, envMapIntensity: body.envMapIntensity, side: THREE.DoubleSide });
    const Y = [sill + 0.022, 1.42, 1.7, 2.66, DOOR_TOP - 0.004], Z = [0.004, 0.022, 0.14, 0.66, DOOR_W / 2 - 0.004], T = 0.034;
    for (const d of look.doors) {
      const zd = zOf(d), leaves = [];
      const buttons = inner.children.filter((o) => o.isGroup && o.children.length === 3 && Math.abs(o.position.z - zd) < 0.2 && Math.abs(o.position.y - sill - DOOR_BTN) < 0.01 && o.position.x * side > 0);
      for (const e of [-1, 1]) {
        const L = new THREE.Group(), P = batch(), W = batch(), out = (y) => X(hwAt(y) + 0.003), inn = (y) => X(hwAt(y) + 0.003 - T);
        for (let i = 0; i < Y.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) {
          const pane = j === 2 && (i === 1 || i === 2), [y0, y1, z0, z1] = [Y[i], Y[i + 1], e * Z[j], e * Z[j + 1]];
          for (const at of pane ? [(y) => X(hwAt(y) - 0.01)] : [out, inn]) (pane ? W : P).quad([[at(y0), y0, z0], [at(y0), y0, z1], [at(y1), y1, z1], [at(y1), y1, z0]], j === 0 ? 0x23292c : 0xc9d0d3, undefined, [side, 0, 0]);
        }
        for (const z of [Z[0], Z[4]]) for (let i = 0; i < Y.length - 1; i++) P.quad([[out(Y[i]), Y[i], e * z], [inn(Y[i]), Y[i], e * z], [inn(Y[i + 1]), Y[i + 1], e * z], [out(Y[i + 1]), Y[i + 1], e * z]], 0x23292c, undefined, [0, 0, e]);
        for (const y of [Y[0], Y[4]]) P.quad([[out(y), y, e * Z[0]], [inn(y), y, e * Z[0]], [inn(y), y, e * Z[4]], [out(y), y, e * Z[4]]], 0x23292c);
        L.add(P.mesh(leafMat), W.mesh(glass)); L.position.z = zd; inner.add(L); leaves.push([L, e]);
        for (const b of buttons) if ((b.position.z - zd) * e > 0) { b.position.z -= zd; b.position.x += X(0.004); L.add(b); }
      }
      const reach = Math.max(0.03, gap - 0.02), step = new THREE.Mesh(new THREE.BoxGeometry(reach + 0.1, 0.03, DOOR_W - 0.1), new THREE.MeshStandardMaterial({ color: 0x8d9396, roughness: 0.6, metalness: 0.2 }));
      inner.add(step);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.004, DOOR_W - 0.1), new THREE.MeshBasicMaterial({ color: 0xe2b32c })); lip.position.set(X(reach / 2 + 0.03), 0.017, 0); step.add(lip);
      moving.push({ leaves, step, reach, zd });
      list.push({ car, z: zd, side });
    }
    inner.traverse((o) => { if (o.isMesh && o.material !== glass && o.material !== tint) { o.castShadow = true; o.receiveShadow = true; } });
  }
  const set = (f) => {
    const p = ease(f / 0.22), s = ease((f - 0.16) / 0.84), r = ease(f / 0.35);
    for (const m of moving) {
      for (const [L, e] of m.leaves) { L.position.x = side * PLUG * p; L.position.z = m.zd + e * SLIDE * s; }
      m.step.position.set(side * (SIDE_X - 0.05 - m.reach / 2 + m.reach * r), sill - 0.019, m.zd); m.step.visible = r > 0.02;
    }
  };
  set(0);
  return { set, list };
}
