// The view from the platform: riders getting off our train and on it, at two stations (Steven, 2026-12-24: "model ... a new view
// for the cab ride: people getting on and off the train - model one for an underground station and one for an above ground
// station"). In the film at both (SHOTS 6 and 7 in cab-ride.js), left out with index.html?noplatform. Shot 0 is Union Station, 1 is 59th.
//
//   ride.platform(shot, t)        draws shot at its own second t (0 to PLATFORM_LEN): tools/stills.mjs b0@3.5, b1@3.5
//
// What happens is a pure function of t. The train stands; DOORS says when its doors open and close; riders walk out and off
// toward the stair ahead, and those waiting beside the doorway walk in once they're out. Everyone is placed in the frame of
// the car they use: u metres along it from the doorway's middle (toward the front), v metres out from its side (v < 0:
// inside). A rider: { kind, k (seed), t0 (sets off), way: [[u, v], ...], v (m/s), face (while waiting: [du, dv]) }. Ways are
// smoothed, and walk() matches each step to the distance covered, so feet don't slide. checkPlatform() measures how near
// anyone comes to anyone else, or to a door's edge. ASSUMED: who they are, how many, and the times.
import { openDoors, SIDE_X } from "../model-library/crosstowner-train/open-doors.js";

export const PLATFORM_LEN = 9.8;
export const DOORS = { open: 0.5, opened: 1.6, close: 8.3, closed: 9.3 };
const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const V = 1.3, RAMP = 0.5;                                  // a walk (m/s), and the seconds to get to it or stop

// The two doorways in view (the second car's, near; the first car's, 16 m on), each with its riders. near, wide: how far out
// from the train the two lanes are that those who got off walk in, toward the stair (either side of 59th's row of posts)
// (others: a second cast on the same ways, so the two stations don't show the same people)
const OTHER = { commuter: "student", student: "dress", nurse: "commuter", dress: "trades", trades: "nurse", stroller: "wheelchair", wheelchair: "commuter" };
const riders = ({ near, wide, others }) => [
  [
    // off
    { kind: "commuter", k: 3, t0: 1.45, way: [[0.34, -0.5], [0.34, 0.35], [0.7, 1.3], [2.0, near], [4, near], [14, near]] },
    { kind: "student", k: 12, t0: 1.6, way: [[-0.36, -0.75], [-0.36, 0.4], [-0.1, 1.45], [1.0, 2.0], [2.6, wide], [4.5, wide], [14, wide]] },
    { kind: "nurse", k: 23, t0: 2.0, way: [[0.32, -1.5], [0.32, 0.35], [0.7, 1.3], [2.0, near], [4, near], [14, near]], v: 1.25 },
    { kind: "family", k: 0, t0: 2.75, way: [[-0.12, -2.0], [-0.12, 0.5], [0.2, 1.4], [1.2, 2.0], [2.8, wide - 0.05], [4.5, wide], [14, wide]], v: 1.15 },
    // on
    { kind: "wheelchair", k: 401, t0: 4.7, way: [[-1.85, 0.78], [-1.0, 0.82], [-0.45, 0.42], [-0.3, -0.4], [-0.2, -1.3], [0.05, -1.95]], v: 1.05, on: true },
    { kind: "dress", k: 41, t0: 4.15, way: [[1.5, 0.72], [0.8, 0.62], [0.36, 0.0], [0.4, -0.9], [1.1, -1.42], [2.2, -1.445], [4.4, -1.445]], on: true, face: [-0.45, -1] },
    { kind: "trades", k: 52, t0: 4.9, way: [[2.15, 0.85], [1.1, 0.7], [0.42, 0.05], [0.45, -0.8], [1.15, -1.42], [2.2, -1.445], [3.4, -1.445]], on: true, face: [-0.6, -1] },
    { kind: "elder", k: 63, t0: 5.6, way: [[2.75, 0.75], [1.2, 0.7], [0.45, 0.1], [0.45, -0.7], [1.15, -1.42], [2.35, -1.445]], on: true, v: 1.2, face: [-0.8, -1] },
  ],
  [
    { kind: "dress", k: 72, t0: 1.5, way: [[-0.32, -0.5], [-0.32, 0.4], [0, 1.2], [1.2, near + 0.2], [4, near + 0.2], [12, near + 0.2]] },
    { kind: "trades", k: 84, t0: 1.75, way: [[0.34, -0.9], [0.34, 0.4], [0.7, 1.2], [2.0, near - 0.3], [4, near - 0.3], [12, near - 0.3]] },
    { kind: "commuter", k: 95, t0: 2.6, way: [[0.0, -1.9], [0.0, 0.4], [0.3, 1.2], [1.5, near], [4, near], [12, near]] },
    { kind: "stroller", k: 106, t0: 4.3, way: [[-1.95, 1.25], [-1.0, 1.0], [-0.3, 0.35], [-0.1, -0.7], [0.0, -1.25]], v: 1.0, on: true, face: [1, -0.5] },
    { kind: "student", k: 117, t0: 4.6, way: [[1.55, 0.75], [0.9, 0.65], [0.46, 0.0], [0.6, -0.9], [1.3, -1.42], [3.2, -1.445]], on: true, face: [-0.4, -1] },
    { kind: "nurse", k: 128, t0: 5.4, way: [[2.2, 0.8], [1.2, 0.7], [0.46, 0.05], [0.6, -0.8], [1.3, -1.42], [2.2, -1.445]], on: true, face: [-0.7, -1] },
  ],
].map((list) => (others ? list.map((r) => ({ ...r, kind: OTHER[r.kind] || r.kind, k: r.k + 1009 })) : list));

// a way, as points every few centimetres along a smooth curve through it, by distance walked
const wayOf = (pts) => {
  const P = [], n = pts.length, slope = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
  for (let i = 0; i < n - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = slope(i), q = slope(i + 1), N = Math.max(2, Math.ceil(L / 0.04));
    for (let j = i ? 1 : 0; j <= N; j++) {
      const s = j / N, h = [2 * s ** 3 - 3 * s * s + 1, (s ** 3 - 2 * s * s + s) * L, 3 * s * s - 2 * s ** 3, (s ** 3 - s * s) * L];
      P.push([0, 1].map((c) => h[0] * a[c] + h[1] * m[c] + h[2] * b[c] + h[3] * q[c]));
    }
  }
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const len = S[S.length - 1];
  const at = (s) => { s = Math.min(len, Math.max(0, s)); let lo = 0, hi = S.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; } const f = (s - S[lo]) / (S[hi] - S[lo] || 1); return [0, 1].map((c) => P[lo][c] + (P[hi][c] - P[lo][c]) * f); };
  return { len, at };
};
// where a rider is at t: { u, v, turn: [du, dv] (which way they face), s (metres walked), go (0 standing, 1 walking) }
const whereIs = (r, t) => {
  r.path ??= wayOf(r.way);
  const v = r.v || V, L = r.path.len, x = Math.max(0, t - r.t0), T = L / v + RAMP;   // speed ramps up over RAMP, and (those who stop) down
  const up = (x) => (x < RAMP ? v * x * x / (2 * RAMP) : v * (x - RAMP / 2));
  const s = x >= T ? L : x > T - RAMP ? L - v * (T - x) ** 2 / (2 * RAMP) : up(x);
  const go = Math.min(1, x / RAMP, Math.max(0, (T - x) / RAMP)), [u, w] = r.path.at(s), a = r.path.at(s - 0.12), b = r.path.at(s + 0.12);
  let d = [b[0] - a[0], b[1] - a[1]];
  if (r.face) {                                              // turning from the way they waited to the way they go
    const A = Math.atan2(r.face[0], r.face[1]), B = Math.atan2(d[0], d[1]), k = smooth(s / 0.45); let e = B - A; e = Math.atan2(Math.sin(e), Math.cos(e));
    d = [Math.sin(A + e * k), Math.cos(A + e * k)];
  }
  return { u, v: w, turn: d, s, go };
};

const ROOM = { family: 0.42, wheelchair: 0.36, stroller: 0.36 };   // half the width each takes up, m (others 0.24)
// posts: [[u, v] from the near doorway, ...], as at 59th (0.2 m square)
export function checkPlatform(lanes, posts = []) {
  const out = [];
  riders(lanes).forEach((list, door) => {
    const near = {};
    for (let t = 0; t <= PLATFORM_LEN; t += 0.05) {
      const at = list.map((r) => whereIs(r, t)), open = 0.8 * smooth((t - DOORS.open - 0.2) / (DOORS.opened - DOORS.open - 0.2)) * (1 - smooth((t - DOORS.close) / (DOORS.closed - DOORS.close)));
      list.forEach((r, i) => {
        const R = ROOM[r.kind] || 0.24, note = (key, gap, lim) => { if (gap < lim && !(near[key]?.gap <= gap)) near[key] = { gap: +gap.toFixed(2), t: +t.toFixed(2) }; };
        if (Math.abs(at[i].v) < 0.12 + 0.1) note(r.kind + " / door edge", open - Math.abs(at[i].u) - R, 0.02);
        for (const [pu, pv] of posts) note(r.kind + " / post", Math.hypot(at[i].u - pu + door * 15.85, at[i].v - pv) - R - 0.14, 0);
        for (let j = i + 1; j < list.length; j++) note(r.kind + " / " + list[j].kind + " " + j, Math.hypot(at[i].u - at[j].u, at[i].v - at[j].v) - R - (ROOM[list[j].kind] || 0.24), 0);
      });
    }
    out.push({ door, near, last: list.map((r) => [r.kind, r.on ? "in by" : "out by", (() => { for (let t = 0; t < 14; t += 0.05) if (r.on ? whereIs(r, t).v < -0.35 : whereIs(r, t).v > 0.35) return +t.toFixed(2); return null; })()]) });
  });
  return out;
}

// Where each is seen from. cam, look: [from, to] over the view, each [u, v, metres above the platform] from the near doorway.
// crowd: others waiting, standing: [kind, seed, u, v, [du, dv] they face]; at 59th, for a train on the island's other track.
// light: on the train in the tunnel station (whose own surfaces are drawn lit)
const LOOK = { fov: 52, cam: [[-3.9, 3.55, 1.7], [-3.35, 3.3, 1.66]], look: [[0.75, 0, 1.12], [0.75, 0, 1.12]] };
export const stationsFor = ({ union, first, gapUnion, gapFirst }) => [
  { S: union, dark: true, gap: gapUnion - SIDE_X, lanes: { near: 2.0, wide: 3.1 }, ...LOOK, crowd: [], light: 1.25 },
  { S: first, dark: false, gap: gapFirst - SIDE_X, lanes: { near: 1.75, wide: 3.2, others: true }, ...LOOK, cam: [[-4.0, 2.15, 1.7], [-3.4, 2.05, 1.66]], look: [[0.9, 0.35, 1.12], [0.9, 0.35, 1.12]], light: 0,   // (its camera on the train's side of the posts, so none stands in front of the riders)
    crowd: [["commuter", 211, 6.2, 4.05, [0.2, 1]], ["student", 224, 10.4, 4.0, [-0.3, 1]], ["dress", 239, 13.8, 4.05, [0.1, 1]]] },
];

export function createPlatformView({ THREE, at, sideAt, kit, makeTrain, placeTrain, nose, sill, stations }) {
  const GAIT = 1.2, POSES = 8;                               // (people.js: a cycle of steps covers GAIT times the walker's scale)
  // Someone who can stand and walk: as people.js's walking(), one mesh with its poses as morph targets, and one more, standing
  const mover = (make, still, scale) => {
    const all = Array.from({ length: POSES }, (_, i) => kit.bake([make(i / POSES)])), rest = kit.bake([still()]), n = all[0].geometry.attributes.position.count;
    if (rest.geometry.attributes.position.count !== n || all.some((m) => m.geometry.attributes.position.count !== n)) throw new Error("platform view: a rider's poses differ in vertices");
    const g = rest.geometry; rest.morphTargetInfluences = null;
    g.morphAttributes.position = all.map((m) => m.geometry.attributes.position); g.morphAttributes.normal = all.map((m) => m.geometry.attributes.normal);
    rest.updateMorphTargets(); rest.frustumCulled = false;
    rest.userData.pose = (metres, go) => {
      const c = metres / (GAIT * scale), p = (c - Math.floor(c)) * POSES, i = Math.floor(p) % POSES, f = p - Math.floor(p), w = rest.morphTargetInfluences, k = smooth(go * 1.6);
      w.fill(0); w[i] = (1 - f) * k; w[(i + 1) % POSES] += f * k;
    };
    return rest;
  };
  const only = (g, i) => { g.children.filter((_, j) => j !== i).forEach((c) => g.remove(c)); return g; };
  const STILL = 1e-6;                                        // (a stride too small to see: standing, arms down, built of the same parts as the walk)
  const build = (r) => {
    const root = new THREE.Group(), add = (m) => { m.castShadow = true; root.add(m); return m; };
    if (r.kind === "wheelchair") add(kit.bake([kit.wheelchairUser(r.k)]));
    else if (r.kind === "family") {
      while (kit.family(r.k).children.length !== 2) r.k++;   // (one child: two abreast fit the doorway)
      const size = [0, 1].map((i) => kit.family(r.k).children[i].scale.x);
      size.forEach((s, i) => add(mover((p) => only(kit.family(r.k, p), i), () => only(kit.family(r.k), i), s)));
    } else if (r.kind === "stroller") add(mover((p) => kit.withStroller(r.k, p), () => kit.withStroller(r.k), kit.tallOf("parent", r.k)));
    else add(mover((p) => kit.person(r.kind, r.k, { gait: p }), () => kit.person(r.kind, r.k, { stride: STILL }), kit.tallOf(r.kind, r.k)));
    const under = kit.contact(root.children.slice()); under.frustumCulled = false; root.add(under);
    return root;
  };
  const made = [];
  const setUp = (k) => {
    const C = stations[k], S = C.S, train = makeTrain(C.dark), front = S.stop + nose;
    placeTrain(train, front, sideAt, 1); train.updateMatrixWorld(true);
    for (const p of train.userData.pans) p.raise(1);
    const side = S.our < 0 ? 1 : -1;                         // the platform's side of the train, in a car's frame (+x is its left)
    const doors = openDoors(train, { THREE, sill, side, cars: [1, 0], gap: C.gap, dark: C.dark });
    const stage = new THREE.Group(); train.add(stage);
    const cast = riders(C.lanes).map((list, n) => list.map((r) => { const root = build(r); doors.list[n].car.add(root); return { r, root, D: doors.list[n] }; })).flat();
    const spot = (D, u, v, y = 0) => new THREE.Vector3(D.side * (SIDE_X + v), sill + y, D.z + u);
    // others on the platform, standing: [kind, seed, u, v, the way they face]
    const crowd = C.crowd.map(([kind, s, u, v, face]) => {
      const g = kind === "couple" ? kit.couple(s) : kind === "traveller" ? kit.traveller(s) : kit.person(kind, s), D = doors.list[0];
      g.position.copy(spot(D, u, v)); g.rotation.y = Math.atan2(D.side * face[1], face[0]); return g;
    });
    if (crowd.length) { const m = kit.bake(crowd), under = kit.contact(crowd); m.castShadow = true; doors.list[0].car.add(m, under); }
    for (const l of C.lamps || []) { const q = new THREE.PointLight(0xfff1dc, l[3], 26, 1.2); q.position.copy(spot(doors.list[0], l[0], l[1], l[2])); doors.list[0].car.add(q); }
    return { train, doors, cast, spot, C };
  };
  // Stand everyone and the camera where they are at t; the caller draws, then calls hide()
  const show = (k, t, cam) => {
    const M = (made[k] ??= setUp(k)), { train, doors, cast, spot, C } = M;
    made.forEach((m) => { if (m) m.train.visible = m === M; });
    doors.set(Math.min((t - DOORS.open) / (DOORS.opened - DOORS.open), 1 - (t - DOORS.close) / (DOORS.closed - DOORS.close)));
    for (const { r, root, D } of cast) {
      const w = whereIs(r, t);
      root.position.copy(spot(D, w.u, w.v)); root.rotation.y = Math.atan2(D.side * w.turn[1], w.turn[0]);
      for (const m of root.children) m.userData.pose?.(w.s, w.go);
    }
    const D = doors.list[0], e = smooth(t / PLATFORM_LEN), mix = (a, b) => a.map((x, i) => x + (b[i] - x) * e);
    const p = mix(...C.cam), q = mix(...C.look);             // a slow, level push in
    train.updateMatrixWorld(true);
    cam.fov = C.fov; cam.position.copy(D.car.localToWorld(spot(D, ...p))); cam.lookAt(D.car.localToWorld(spot(D, ...q))); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  };
  return { show, light: (k) => stations[k].light, hide: () => made.forEach((m) => { if (m) m.train.visible = false; }), made };
}
