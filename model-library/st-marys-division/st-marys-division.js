/*
 * Saint Mary of Nazareth Hospital, 2233 W Division St, Chicago (1975, Brutalist), as it stands in 2025-26: the pinwheel
 * tower, its low base, the curved southwest wing, the round ramp on Leavitt St, the bridge over Division and a simple
 * version of the 1996 offices it lands in. For Chicago Cityscape's Development Map.
 *
 * Measured: outlines from OpenStreetMap (relation 16147211, ways 209851461 and 209849980); the tower's own outline, its
 *   shafts, louvered boxes and roof tiers from Cook County's 2025 orthophoto; heights from the 2022 LiDAR (roof 65.6 m,
 *   shafts 67, rooftop block 73.5, base tiers 6, 10, 14 and 16, bridge 9-10, offices 12.7).
 * Counted in photos: 5 shafts a face, 11 window floors above the open level, which louvered boxes hang where.
 * Assumed: heights inside the walls (window bands, the open level's underside at 25.3 m), the ground drawn flat, planting.
 * Sources, photo credits and the full list of assumptions: st-marys-division.md.
 *
 * Weight: see st-marys-division.md (about 84,000 triangles, 29 materials).
 * Coordinates: local metres, x east, z south, y up; y = 0 is 598.0 ft NAVD88 (182.27 m).
 */
export const ST_MARYS_DIVISION_CENTRE = [-87.68348, 41.90262];
export const ST_MARYS_DIVISION_BBOX = [-87.68456, 41.90176, -87.6822, 41.90368];
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KZ = 111070;
const shift = ([lon, lat]) => [(ST_MARYS_DIVISION_CENTRE[0] - lon) * KX(lat), (lat - ST_MARYS_DIVISION_CENTRE[1]) * KZ];

/* ---- plan and levels, metres ---- */
const WALL = 17.6, TIP = 23.5, IN = 10, CORE = 12.7;      // the pinwheel: wall line, a corner tower's end, its rounded side, the core
const SOFFIT = 25.3, ROOF = 65.0, PARAPET = 65.8, SHAFT_TOP = 67.1, FLOORS = 11, F0 = 26.7, FH = (65.1 - F0) / FLOORS;
const SHAFTS = [-7, -0.25, 6.5, 13.25, 20], SHAFT_W = 3.9, SHAFT_D = 1.85;
const GAPS = [-3.62, 3.12, 9.87, 16.62];                  // the middles between shafts, where the columns stand
// a face's own frame: u along it (the rounded tower at -u), d out from the tower's middle
const SIDES = {
  N: { at: (u, d) => [u, -d], turn: Math.PI }, W: { at: (u, d) => [-d, -u], turn: -Math.PI / 2 },
  S: { at: (u, d) => [-u, d], turn: 0 }, E: { at: (u, d) => [d, u], turn: Math.PI / 2 },
};
const BOX = { w: 5.95, h: 5.2, hi: 20.0, lo: 14.45 };
const BOXES = [                                           // [side, u, underside]
  ["N", 6.5, BOX.hi], ["N", 6.5, BOX.lo], ["N", -0.25, BOX.lo],
  ["E", 6.5, BOX.hi], ["E", -7, BOX.hi], ["E", 6.5, BOX.lo], ["E", -0.25, BOX.lo],
  ["W", 6.5, BOX.hi], ["W", -0.25, BOX.hi], ["W", -7, BOX.hi], ["W", -0.25, BOX.lo], ["W", -7, BOX.lo],
  ["S", 6.5, BOX.hi], ["S", -0.25, BOX.hi], ["S", 6.5, BOX.lo], ["S", -0.25, BOX.lo],
];
const OFFICES = [[1.7, -95.7], [1.2, -112.6], [49.8, -113.9], [50.4, -91.2], [24.5, -90.4], [25, -72.3], [2.4, -71.7]];
const RAMP = { x: 73.4, z: -8.4 };
// OSM relation 16147211's outer line, simplified: what the hospital covers
const OUTER = [[48.3, 9.8], [50.2, 11.6], [64.6, 11.3], [67.3, 14.3], [87.5, 14.2], [89.3, 16.4], [89.4, 25.9], [93.8, 31], [93.5, 34], [76.5, 51.5], [76.5, 59.5],
  [78.4, 61.3], [84, 61.8], [85, 91.7], [77, 91.7], [77, 79.8], [27.9, 81.3], [27.4, 58.6], [28.1, 43.8], [1.7, 44.4], [1.6, 50.5], [0, 51.2], [-1.7, 50], [-1.8, 45.4],
  [-51.1, 46.4], [-56.1, 44.7], [-60, 41.4], [-62.4, 36.8], [-63.2, 33.1], [-62.4, 27.8], [-59.8, 23.2], [-55.6, 19.9], [-50.7, 18.1], [-37.1, 17.4], [-37, 5],
  [-54.3, 5.4], [-56.3, 3.7], [-56.6, -16.2], [-54.7, -18.2], [-17.8, -19.7], [-17.8, -23.5], [-12.4, -23.5], [-9.5, -20.6], [-7.9, -19.5], [-7.9, -29], [6.6, -29], [6.7, -19.4],
  [10.2, -19.4], [10.6, -22], [12.4, -23.6], [41.7, -24], [44, -22], [44.6, 7.9], [42.5, 9.9]];

export function buildStMarysDivision({ THREE, origin = ST_MARYS_DIVISION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "st-marys-division";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  let seed = 1975; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---- textures: concrete, painted once and shared ---- */
  const paint = (size, draw, repeat = true) => {
    const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d"); draw(g, size);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  const streaks = (g, s, n, col, len) => { for (let i = 0; i < n; i++) { const x = rnd() * s, w = 2 + rnd() * s / 40, l = s * len * (0.3 + rnd() * 0.7), a = 0.02 + rnd() * 0.055;
    const k = g.createLinearGradient(0, 0, 0, l); k.addColorStop(0, `rgba(${col},${a})`); k.addColorStop(1, `rgba(${col},0)`); g.fillStyle = k; g.fillRect(x, 0, w, l); } };
  // exposed aggregate, one storey high, with the panel joint at its top edge
  const aggregate = paint(512, (g, s) => {
    g.fillStyle = "#e6e2da"; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 15000; i++) { const v = 150 + rnd() * 105 | 0; g.fillStyle = `rgba(${v},${v - 8},${v - 20},.38)`; g.fillRect(rnd() * s, rnd() * s, 2 + rnd() * 3, 2 + rnd() * 3); }
    streaks(g, s, 16, "70,62,50", 1); g.fillStyle = "#8a8375"; g.fillRect(0, 0, s, 6); g.fillStyle = "#f4f1ea"; g.fillRect(0, 6, s, 4);
  });
  // smooth panels with fine upright ribs; the joint again at the top
  const ribbed = (joint, n) => paint(512, (g, s) => {
    g.fillStyle = "#fffefb"; g.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 16) { g.fillStyle = "rgba(90,84,72,.07)"; g.fillRect(x, 0, 4, s); g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(x + 5, 0, 3, s); }
    streaks(g, s, n, "84,72,54", 0.95);
    if (joint) { g.fillStyle = "#aaa596"; g.fillRect(0, 0, s, 5); } else { g.fillStyle = "#bbb6a9"; g.fillRect(0, 0, 4, s); }
  });
  // the louvered boxes: weathered on top, streaked down the sides
  const weathered = paint(512, (g, s) => {
    g.fillStyle = "#efece5"; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 6000; i++) { const v = 140 + rnd() * 110 | 0; g.fillStyle = `rgba(${v},${v - 4},${v - 12},.22)`; g.fillRect(rnd() * s, rnd() * s, 3, 3); }
    streaks(g, s, 90, "60,58,52", 1); streaks(g, s, 40, "255,253,246", 0.8);
  });
  // the sill under a louver: rust and lime runs
  const rust = paint(512, (g, s) => {
    g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, s, s); streaks(g, s, 60, "70,60,48", 1);
    for (let i = 0; i < 46; i++) { const x = rnd() * s, w = 3 + rnd() * 12, l = s * (0.3 + rnd() * 0.7), k = g.createLinearGradient(0, 0, 0, l), c = rnd() < 0.55 ? "134,78,40" : "88,74,58";
      k.addColorStop(0, `rgba(${c},.42)`); k.addColorStop(1, `rgba(${c},0)`); g.fillStyle = k; g.fillRect(x, 0, w, l); }
  });

  /* ---- materials ---- */
  const M = {}, mat = (n, color, o = {}) => (M[n] = new THREE.MeshStandardMaterial({ name: n, color, roughness: 0.95, metalness: 0, ...o }));
  const vc = { vertexColors: true };
  mat("shaft", 0xf9f5ec, { map: aggregate, ...vc }); mat("pale", 0xfffdf4, { map: ribbed(true, 9), ...vc }); mat("base", 0xfffdf4, { map: ribbed(false, 13), ...vc });
  mat("plain", 0xf0ede3, vc); mat("box", 0xe3ded2, { map: weathered, ...vc }); mat("sill", 0xf4efe4, { map: rust, ...vc });
  mat("louver", 0x2b2925); mat("slat", 0x4b4740); mat("frame", 0x38352f); mat("glass", 0x4a5964, { roughness: 0.55 }); mat("blind", 0x9a9384, { roughness: 0.7 });
  mat("ribbon", 0x465561, { roughness: 0.55 }); mat("wallglass", 0x5d7484, { roughness: 0.5 });
  mat("roof", 0xaaa28f, vc); mat("white", 0xdcdad3, vc); mat("tan", 0xd9b98d); mat("sedum", 0x646741); mat("stain", 0x8a6b4e);
  mat("edge", 0x4b5254, { roughness: 0.7 }); mat("under", 0xa9a59b); mat("metal", 0xa3a6a5, { roughness: 0.7, metalness: 0.1 }); mat("fan", 0x44484a);
  mat("office", 0xcdc3b1, vc); mat("lawn", 0x7f9459); mat("walk", 0xc9c4b8); mat("drive", 0x8d8c88); mat("trunk", 0x6d5f50); mat("leaf", 0x5f7d40); mat("shrub", 0x55703e);

  /* ---- static geometry, gathered per material ---- */
  const bufs = {}, buf = (m) => (bufs[m] ||= { p: [], n: [], t: [], c: [] });
  const tri = (m, P, N, T, C) => {                        // wound to match its normals, whatever order it's given in
    const [a, b, c] = P, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; if (nx * nx + ny * ny + nz * nz < 1e-12) return;
    const s = [0, 1, 2].reduce((q, i) => q + nx * N[i][0] + ny * N[i][1] + nz * N[i][2], 0), o = s < 0 ? [0, 2, 1] : [0, 1, 2], B = buf(m);
    for (const i of o) { B.p.push(P[i][0], P[i][1], P[i][2]); B.n.push(N[i][0], N[i][1], N[i][2]); B.t.push(T ? T[i][0] : 0, T ? T[i][1] : 0); const k = C ? C[i] : 1; B.c.push(k, k, k); }
  };
  const quad = (m, P, N, T, C) => { const f = (A, i) => A && [A[i[0]], A[i[1]], A[i[2]]]; for (const i of [[0, 1, 2], [0, 2, 3]]) tri(m, f(P, i), f(N, i), f(T, i), f(C, i)); };
  const finish = (B) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.t, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(B.c, 3)); return g; };
  const box = (m, x0, y0, z0, x1, y1, z1, bottom = false) => {
    const q = (P, n, T) => quad(m, P, [n, n, n, n], T), w = x1 - x0, d = z1 - z0, h = (y1 - y0) / 3.5, uv = (l) => [[0, 1 - h], [l / 3.5, 1 - h], [l / 3.5, 1], [0, 1]];
    q([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], uv(w)); q([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1], uv(w));
    q([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [1, 0, 0], uv(d)); q([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], uv(d));
    q([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]); if (bottom) q([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]);
  };
  const flat = (m, ring, y, up = 1, shade = 1, holes = []) => {   // a level polygon
    const v = (r) => r.map((p) => new THREE.Vector2(p[0], p[1])), all = [...ring, ...holes.flat()], n = [0, up, 0];
    for (const f of THREE.ShapeUtils.triangulateShape(v(ring), holes.map(v))) tri(m, f.map((i) => [all[i][0], y, all[i][1]]), [n, n, n], f.map((i) => [all[i][0] / 3.5, all[i][1] / 3.5]), [shade, shade, shade]);
  };
  // An outline with rounded corners: [x, z, radius, skip] -> {x, z, nx, nz} runs; `skip` leaves out the wall after that corner
  const outline = (pts) => {
    let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }); const o = area > 0 ? 1 : -1, N = pts.length;
    const nor = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [o * (b[1] - a[1]) / l, -o * (b[0] - a[0]) / l]; };
    const corner = pts.map((p, i) => {
      const a = pts[(i + N - 1) % N], b = pts[(i + 1) % N], n0 = nor(a, p), n1 = nor(p, b), r = p[2] || 0;
      if (!r) return { in: [p[0], p[1], ...n0], out: [p[0], p[1], ...n1], arc: [] };
      const cr = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]), conv = Math.sign(cr) === o ? 1 : -1, th = Math.acos(Math.max(-1, Math.min(1, n0[0] * n1[0] + n0[1] * n1[1]))), t = r * Math.tan(th / 2);
      const la = Math.hypot(p[0] - a[0], p[1] - a[1]), s = [p[0] - (p[0] - a[0]) / la * t, p[1] - (p[1] - a[1]) / la * t], c = [s[0] - conv * r * n0[0], s[1] - conv * r * n0[1]], k = Math.max(3, Math.round(th / (Math.PI / 2) * (r > 6 ? 14 : r > 2.4 ? 9 : 5))), arc = [];
      const a0 = Math.atan2(n0[1], n0[0]); let da = Math.atan2(n1[1], n1[0]) - a0; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
      for (let j = 0; j <= k; j++) { const q = a0 + da * j / k, nx = Math.cos(q), nz = Math.sin(q); arc.push([c[0] + conv * r * nx, c[1] + conv * r * nz, nx, nz]); }
      return { in: arc[0], out: arc[k], arc };
    });
    const ring = [], segs = []; let run = 0;
    corner.forEach((c, i) => {
      for (const p of c.arc.length ? c.arc : [c.in]) ring.push(p);
      for (let j = 0; j + 1 < c.arc.length; j++) { const l = Math.hypot(c.arc[j + 1][0] - c.arc[j][0], c.arc[j + 1][1] - c.arc[j][1]); segs.push([c.arc[j], c.arc[j + 1], run, run + l]); run += l; }
      if (!pts[i][3]) { const d = corner[(i + 1) % N].in, l = Math.hypot(d[0] - c.out[0], d[1] - c.out[1]); segs.push([c.out, d, run, run + l]); run += l; }
    });
    return { ring, segs };
  };
  const off = (p, d) => [p[0] + p[2] * d, p[1] + p[3] * d];
  // a wall band between two heights, set `d` out from the outline; one texture height per band when `fit`
  const band = (m, o, y0, y1, d = 0, { fit = false, tile = 9, c0 = 1, c1 = 1, inward = false } = {}) => {
    const s = inward ? -1 : 1;
    for (const [a, b, l0, l1] of o.segs) { const A = off(a, d), B = off(b, d), na = [a[2] * s, 0, a[3] * s], nb = [b[2] * s, 0, b[3] * s], v0 = fit ? 0 : 1 - (y1 - y0) / FH;
      quad(m, [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]], [na, nb, nb, na], [[l0 / tile, v0], [l1 / tile, v0], [l1 / tile, 1], [l0 / tile, 1]], [c0, c0, c1, c1]); }
  };
  const ledge = (m, o, y, d0, d1, up, c = 1) => { for (const [a, b] of o.segs) { const n = [0, up, 0], P = [off(a, d0), off(b, d0), off(b, d1), off(a, d1)].map(([x, z]) => [x, y, z]); quad(m, P, [n, n, n, n], [[0, 0], [1, 0], [1, .1], [0, .1]], [c, c, c, c]); } };

  /* ---- repeated parts ---- */
  const list = {}, put = (key, x, y, z, turn = 0, sx = 1, sy = 1, sz = 1, shade = 1) => (list[key] ||= []).push([x, y, z, turn, sx, sy, sz, shade]);
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const onWall = (key, side, u, d, y, w, h, t, shade) => { const [x, z] = SIDES[side].at(u, d); put(key, x, y, z, SIDES[side].turn, w, h, t, shade); };

  /* ---- a shaft: rounded front corners, and a bottom that curls back to the wall like a bag ---- */
  const shaftGeometry = (w, d, y0, y1, back) => {
    const B = { p: [], n: [], t: [], c: [] }; bufs.__s = B; const r = 0.62, half = w / 2, curl = d * 0.95, rings = [];
    for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; rings.push([y0 + curl * (1 - Math.cos(a)), 0.12 + (d - 0.12) * Math.sin(a), half - 0.42 * (1 - Math.sin(a)), -Math.cos(a)]); }
    const L = y1 - y0; for (const f of [0.3, 0.72, 0.9]) rings.push([y0 + L * f, d, half, 0]);
    for (let i = 0; i <= 4; i++) { const a = i / 4 * Math.PI / 2; rings.push([y1 - 0.55 * (1 - Math.sin(a)), d - 0.55 * (1 - Math.cos(a)), half - 0.12 * (1 - Math.cos(a)), Math.sin(a)]); }
    const row = ([y, dd, hw, ny]) => { const q = Math.min(r, dd * 0.6), out = [], k = Math.sqrt(1 - ny * ny); let l = 0;
      const add = (x, z, nx, nz) => { if (out.length) l += Math.hypot(x - out[out.length - 1].x, z - out[out.length - 1].z); out.push({ x, y, z, n: [nx * k, ny, nz * k], l }); };
      add(-hw, -0.05, -1, 0); for (let i = 0; i <= 4; i++) { const a = i / 4 * Math.PI / 2; add(-hw + q * (1 - Math.cos(a)), dd - q * (1 - Math.sin(a)), -Math.cos(a), Math.sin(a)); }
      for (let i = 0; i <= 4; i++) { const a = i / 4 * Math.PI / 2; add(hw - q * (1 - Math.sin(a)), dd - q * (1 - Math.cos(a)), Math.sin(a), Math.cos(a)); } add(hw, -0.05, 1, 0); return out; };
    const R = rings.map(row), tone = (y) => { const f = (y - y0) / L; return f < 0.08 ? 0.86 + f * 1.75 : f > 0.72 ? 1 - (f - 0.72) * 0.85 : 1; };
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < R[i].length; j++) { const q = [R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j]];
      quad("__s", q.map((p) => [p.x, p.y, p.z]), q.map((p) => p.n), q.map((p) => [p.l / 3.5, (p.y - F0) / FH]), q.map((p) => tone(p.y))); }
    const cap = (Q, up) => { for (let j = 1; j + 1 < Q.length; j++) tri("__s", [Q[0], Q[j], Q[j + 1]].map((p) => [p.x, p.y, p.z]), [[0, up, 0], [0, up, 0], [0, up, 0]], [[.2, .3], [.4, .3], [.4, .5]], [0.8, 0.8, 0.8]); };
    cap(R[0], -1); cap(R[R.length - 1], 1);
    const n = [0, 0, -1]; quad("__s", [[-half, back, -0.05], [half, back, -0.05], [half - .12, y1, -0.05], [-half + .12, y1, -0.05]], [n, n, n, n], [[0, .2], [1, .2], [1, .6], [0, .6]], [.85, .85, .85, .85]);
    delete bufs.__s; return finish(B);
  };
  const shaft = shaftGeometry(SHAFT_W, SHAFT_D, 25.55, SHAFT_TOP, ROOF), wingShaft = shaftGeometry(3.5, 1.45, 0.7, 12.4, 10.2);
  // the louver slot near a shaft's top: a dark slot with a lip and three slats
  const slot = (x, z, turn, y, w) => { const c = Math.cos(turn), s = Math.sin(turn), o = (d) => [x + s * d, z + c * d]; let p = o(0); put("louverBox", p[0], y, p[1], turn, w, 0.8, 0.08);
    p = o(0.05); for (let i = 0; i < 4; i++) put("slat", p[0], y - 0.27 + i * 0.18, p[1], turn, w - 0.1, 0.06, 0.07); };

  /* ---- the tower ---- */
  // N's far end is E's rounded tower: walk N, E, S, W and round each tower's side corner
  const plan = []; for (const k of ["N", "E", "S", "W"]) { const a = SIDES[k].at(-IN, WALL), t = SIDES[k].at(-IN, TIP); plan.push([t[0], t[1], 3.4], [a[0], a[1], 0], [...SIDES[k].at(TIP, WALL), 0]); }
  const body = outline(plan);
  const levels = [SOFFIT, F0]; for (let i = 1; i <= FLOORS; i++) levels.push(F0 + i * FH);
  levels.forEach((y, i) => { if (i + 1 < levels.length) { const t = (k) => k > 10 ? 1 - (k - 10) * 0.035 : 1; band("pale", body, y, levels[i + 1], 0, { fit: i > 0, tile: 3.5, c0: t(i), c1: t(i + 1) }); } });
  band("pale", body, levels[levels.length - 1], PARAPET, 0, { tile: 3.5, c0: 0.92, c1: 0.9 }); ledge("plain", body, PARAPET, 0, -0.45, 1); band("plain", body, ROOF, PARAPET, -0.45, { inward: true, c0: .85, c1: .85 });
  flat("white", body.ring.map((p) => off(p, -0.4)), ROOF, 1, 0.95); flat("plain", body.ring.map((p) => [p[0], p[1]]), SOFFIT, -1, 0.6);
  const block = [[-10.4, -10.4], [10.4, -10.4], [10.4, 10.4], [-10.4, 10.4]], top = outline(block);
  band("pale", top, ROOF, 73.2, 0, { tile: 3.5, c0: 0.94, c1: 0.9 }); band("edge", top, 73.2, 73.5, 0.06); ledge("edge", top, 73.5, 0.06, -0.3, 1); ledge("edge", top, 73.2, 0.06, 0, -1); flat("white", block.map(([x, z]) => [x * .972, z * .972]), 73.5);
  [[-1.2, -7.8, .8], [7.2, -5.4, .55], [2.4, -3.2, .75], [-6.7, -3, .4]].forEach(([x, z, r]) => put("vent", x, 73.95, z, 0, r, 0.9, r));
  box("metal", 6.6, 73.5, -.5, 9.4, 74.2, .5); box("metal", -3.2, 73.5, 3.8, -1.4, 74, 4.6);
  [-6, -3.4, -2.6, 1.2, 2].forEach((x, i) => put("rod", x, 73.5 + 1.1 + (i % 3) * 0.4, 9.7, 0, 0.09, 2.2 + (i % 3) * 0.8, 0.09));
  // core and corner-tower legs down to the roofs round them
  band("pale", outline([[-CORE, -CORE], [CORE, -CORE], [CORE, CORE], [-CORE, CORE]]), 0, SOFFIT, 0, { tile: 3.5, c0: .82, c1: .5 });
  for (const [k, y] of [["N", 0], ["W", 5.4], ["S", 13.8], ["E", 13.8]]) {
    const at = (u, d, r = 0, s = 0) => [...SIDES[k].at(u, d), r, s], leg = outline([at(-IN, CORE), at(-IN, TIP, 3.4), at(-WALL, TIP), at(-WALL, 22.6), at(-14.4, 22.6, 1.2), at(-14.4, CORE, 0, 1)]);
    for (let a = SOFFIT; a > y + .01; a -= FH) band("pale", leg, Math.max(y, a - FH), a, 0, { tile: 3.5 });
  }
  for (const k of ["N", "E", "S", "W"]) {
    SHAFTS.forEach((u, i) => { const [x, z] = SIDES[k].at(u, WALL); put("shaft", x, 0, z, SIDES[k].turn, 1, 1, 1, 0.95 + rnd() * 0.09); const [a, b] = SIDES[k].at(u, WALL + SHAFT_D + 0.02); slot(a, b, SIDES[k].turn, 65.75, 2.5); });
    // window strips: [middle, width, panes at]
    const strips = GAPS.map((u) => [u, 2.95, [-0.8, 0.8], true]); strips.push([-9.42, 1.05, [0.0], false], [22.35, 0.9, [0], false]);
    for (const [u, w, panes, mullion] of strips) {
      for (let f = 0; f <= FLOORS; f++) { const y0 = f === 0 ? F0 - 0.5 : F0 + f * FH - 0.56, y1 = f === FLOORS ? 65.3 : F0 + f * FH + 0.56; onWall("spandrel", k, u, WALL + 0.12, (y0 + y1) / 2, w, y1 - y0, 0.24, 0.96 + rnd() * 0.08); }
      for (let f = 0; f < FLOORS; f++) for (const p of panes) { const y = F0 + f * FH + FH / 2, pw = panes.length > 1 ? 1.12 : w * 0.92, s = rnd();
        onWall("frame", k, u + p, WALL + 0.03, y, pw, FH - 1.12, 0.06); onWall(s < 0.2 ? "blind" : "glass", k, u + p, WALL + 0.06, y + 0.16, pw - 0.16, FH - 1.58, 0.06, 0.85 + rnd() * 0.3); }
      if (mullion) onWall("spandrel", k, u, WALL + 0.19, (F0 - .5 + 65.3) / 2, 0.46, 65.3 - F0 + .5, 0.38, 1.02);
    }
    // the open level's columns, under the mullions, and an edge beam
    for (const u of GAPS) { const y0 = { N: u > 10 ? 10.1 : 0, W: u > 12 ? 13.8 : 10, S: 13.8, E: 13.8 }[k]; onWall("spandrel", k, u, WALL - 0.42, (y0 + SOFFIT) / 2, 0.68, SOFFIT - y0, 0.8, 1); }
    onWall("spandrel", k, 6.35, WALL + 0.1, SOFFIT + .47, 32.4, 0.9, 0.2, 1.0);
  }

  /* ---- the louvered boxes: a rounded tube that rolls over at the front, its mouth tipped down ---- */
  {
    const B = { p: [], n: [], t: [], c: [] }, S = { p: [], n: [], t: [], c: [] }; bufs.__b = B; bufs.__l = S;
    const { w, h } = BOX, bot = [[-4.9, 0], [2.4, 0], [3.7, 0.03], [4.5, 0.12], [4.95, 0.28], [5.12, 0.5]], topp = [[-4.9, h], [1.7, h], [3.2, h - .12], [4.4, h - .48], [5.35, h - 1.05], [5.8, h - 1.7]];
    const loop = (b, t, inset, push) => { // a rounded rectangle between a low and a high line, 24 points
      const H = Math.hypot(t[0] - b[0], t[1] - b[1]), r = Math.max(0.2, 0.75 - inset * .8), W = w / 2 - inset, out = [];
      for (const [cx, cy, a0] of [[W - r, H - inset - r, 0], [-(W - r), H - inset - r, 1], [-(W - r), inset + r, 2], [W - r, inset + r, 3]]) for (let i = 0; i <= 5; i++) { const a = (a0 + i / 5) * Math.PI / 2, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), f = y / H;
        out.push([x, b[1] + (t[1] - b[1]) * f, b[0] + (t[0] - b[0]) * f + push]); } return out; };
    const loops = bot.map((b, i) => loop(b, topp[i], 0, 0)), F = [bot[5], topp[5]], lip = loop(...F, 0.08, 0.1), inner = loop(...F, 0.36, 0.1), deep = loop(...F, 0.42, -0.45);
    const nrm = (L, i, j) => { const N = L[i].length, A = L[Math.max(0, i - 1)][j], C = L[Math.min(L.length - 1, i + 1)][j], P = L[i][(j + 1) % N], Q = L[i][(j + N - 1) % N]; const v = V(C[0] - A[0], C[1] - A[1], C[2] - A[2]).cross(V(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2])).normalize(); if (v.x * L[i][j][0] + v.y * (L[i][j][1] - 2.4) < 0) v.negate(); return [v.x, v.y, v.z]; };
    const skin = (m, L, shade, front) => { for (let i = 0; i + 1 < L.length; i++) for (let j = 0; j < 24; j++) { const k = (j + 1) % 24, P = [L[i][j], L[i][k], L[i + 1][k], L[i + 1][j]], N = front || [nrm(L, i, j), nrm(L, i, k), nrm(L, i + 1, k), nrm(L, i + 1, j)];
      const side = Math.abs(N[0][0]) > .6; quad(m, P, N, P.map((p) => side ? [p[2] / 5, p[1] / h] : [p[0] / w + .5, p[2] / 9 + .4]), P.map((p) => shade * (p[1] < .3 ? .84 : 1))); } };
    skin("__b", loops, 1);
    const n = [0, -0.18, 0.984], nn = [n, n, n, n], slope = (p) => [p[0] / w + .5, (p[1] - .3) / .55]; skin("__b", [loops[5], lip], 1.04, nn);
    for (let j = 0; j < 24; j++) { const k = (j + 1) % 24, P = [lip[j], lip[k], inner[k], inner[j]], low = P.every((p) => p[1] < 1.15); quad(low ? "__l" : "__b", P, nn, P.map(low ? slope : (p) => [p[0] / 6, p[1] / 6]), [1.05, 1.05, 1.05, 1.05]);
      const c = [0, 2.3, 0], Q = [inner[j], inner[k], deep[k], deep[j]], d = V(c[0] - (Q[0][0] + Q[1][0]) / 2 * 1, c[1] - (Q[0][1] + Q[1][1]) / 2, 0).normalize(), m = [d.x, d.y, 0]; quad("__b", Q, [m, m, m, m], Q.map((p) => [p[0] / 6, p[1] / 6]), [.8, .8, .5, .5]); }
    const louver = new THREE.BufferGeometry(); { const q = deep.slice(), v = []; for (let j = 1; j + 1 < 24; j++) v.push(...q[0], ...q[j], ...q[j + 1]); louver.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); louver.computeVertexNormals(); }
    delete bufs.__b; delete bufs.__l; const tube = finish(B), sill = finish(S);
    for (const [k, u, y] of BOXES) {
      const [x, z] = SIDES[k].at(u, WALL), t = SIDES[k].turn, s = 0.94 + rnd() * 0.1; put("tube", x, y, z, t, 1, 1, 1, s); put("sill", x, y, z, t, 1, 1, 1, s); put("mouth", x, y, z, t);
      for (let i = 0; i < 13; i++) { const f = (i + .5) / 13, yy = .98 + f * 2.55, dd = 5.12 + (yy - .5) / 3 * .68 - .3; onWall("slat", k, u, WALL + dd, y + yy, 5.06, 0.1, 0.2); }
    }
    list.__geo = { tube: [tube, M.box], sill: [sill, M.sill], mouth: [louver, M.louver] };
  }

  /* ---- glass on the entrance side, and the glazed corner of the west side ---- */
  const curtain = (k, u0, u1, y0, y1, nu, ys) => { onWall("wallglass", k, (u0 + u1) / 2, WALL - 0.3, (y0 + y1) / 2, u1 - u0, y1 - y0, 0.12, 1); for (let i = 0; i <= nu; i++) onWall("frame", k, u0 + (u1 - u0) * i / nu, WALL - 0.2, (y0 + y1) / 2, 0.14, y1 - y0, 0.2); for (const y of ys) onWall("frame", k, (u0 + u1) / 2, WALL - 0.19, y, u1 - u0, 0.16, 0.2); };
  curtain("N", -9.95, -3.99, 0.1, SOFFIT - .04, 4, [0.2, 3, 5.8, 9, 12.2, 15.4, 18.6, 21.8, 25.1]);
  curtain("N", -3.25, 2.75, 0.1, 14.2, 4, [0.2, 3, 5.8, 9.9, 14.1]); curtain("N", 3.49, 9.5, 0.1, 14.2, 4, [0.2, 3, 5.8, 9.9, 14.1]); curtain("W", 10.24, 16.25, 15.8, SOFFIT - .04, 4, [16, 20, 25.1]);
  // the ledge over the glass closes it back to the core
  const [lx0, lz0] = [-9.95, -WALL + .3]; box("plain", lx0 + 6.7, 14.2, lz0, 9.5, 14.4, -CORE);

  /* ---- low buildings: walls of stacked bands with ribbon windows ---- */
  const low = (pts, bands, roofY, roofMat = "roof", { wall = "base", step = 1.75, pier = 0, thick = 0.45, shade = 1 } = {}) => {
    const o = outline(pts), last = bands.length - 1;
    bands.forEach(([kind, y0, y1], i) => {
      if (kind === "w") { band(wall, o, y0, y1, 0, { fit: true, c0: i === 0 ? 0.88 : 1, c1: i === last ? 1.02 : 1 }); return; }
      band("ribbon", o, y0, y1, -0.22); ledge(wall, o, y0, 0, -0.22, 1); ledge(wall, o, y1, 0, -0.22, -1, .7);
      const total = o.segs.length ? o.segs[o.segs.length - 1][3] : 0; let next = 0.05, seg = 0;
      while (next < total - .02) { while (o.segs[seg][3] < next) seg++; const [a, b, l0, l1] = o.segs[seg], f = (next - l0) / (l1 - l0), nx = a[2] + (b[2] - a[2]) * f, nz = a[3] + (b[3] - a[3]) * f, x = a[0] + (b[0] - a[0]) * f - nx * .14, z = a[1] + (b[1] - a[1]) * f - nz * .14, wide = pier && Math.round(next / step) % pier === 0;
        put(wide ? "pier" : "frame", x + (wide ? nx * .02 : 0), (y0 + y1) / 2, z + (wide ? nz * .02 : 0), Math.atan2(nx, nz), wide ? 1.1 : .12, y1 - y0, wide ? .2 : .14); next += step; }
      band("frame", o, y0, y0 + .12, -0.12); band("frame", o, y1 - .12, y1, -0.12);
    });
    const t = bands[last][2]; ledge("plain", o, t, 0, -thick, 1, 1.04); band("plain", o, roofY, t, -thick, { inward: true, c0: .82, c1: .9 });
    flat(roofMat, pts.some((p) => p[3]) ? o.ring.map((p) => [p[0], p[1]]) : o.ring.map((p) => off(p, -thick)), roofY, 1, shade); return o;
  };
  // west: the long low base and its set-back tiers
  low([[-14, -18.6, 0, 0], [-56.6, -18.6, 2.2], [-56.6, 5.2, 2.2], [-14, 5.2, 0, 1]], [["w", 0, 1.5], ["g", 1.5, 3.9], ["w", 3.9, 5.9]], 5.5);
  low([[-14, -16.4], [-51.8, -16.4, 3.6], [-51.8, 3.7, 3.2], [-12.8, 3.7, 0, 1]], [["w", 5.5, 6.2], ["g", 6.2, 7.5], ["w", 7.5, 10.6]], 10.1);
  low([[-14.6, -18.2], [-32.5, -18.2, 1.6], [-32.5, -7.4, 1.6], [-12.8, -7.4, 0, 1]], [["w", 5.5, 12.2], ["g", 12.2, 13.5], ["w", 13.5, 16.1]], 15.7);
  low([[-37, 5.2], [-37, 18.6, 0, 1], [-14, 18.6, 0, 1], [-14, 5.2, 0, 1]], [["w", 0, 1.5], ["g", 1.5, 3.9], ["w", 3.9, 6.3]], 5.9, "white");
  box("metal", -42.5, 10.1, -4.8, -28.6, 12.6, 1.6); box("metal", -47.2, 10.1, -4.4, -45.4, 11.5, .2); box("metal", -45.4, 10.6, -.9, -42.5, 11.6, .2); box("fan", -41.6, 12.6, -3.9, -38.8, 12.75, -1.1);
  // the southwest wing, its end a half round, with the tower's shafts at a small scale
  const WC = [-50.3, 31.4], WR = 12.7, arc = []; for (let i = 0; i <= 30; i++) { const a = -Math.PI / 2 - Math.PI * i / 30; arc.push([WC[0] + WR * Math.cos(a), WC[1] + WR * Math.sin(a)]); }
  const wingPts = [[-20, 18.7], ...arc, [-1.7, 44.1, 0, 1], [-1.7, 36, 0, 1], [-20, 36, 0, 1]], wing = outline(wingPts);
  wing.segs.forEach((s) => { for (const e of [0, 1]) { const p = s[e], dx = p[0] - WC[0]; if (dx < 0.01) { const l = Math.hypot(dx, p[1] - WC[1]); s[e] = [p[0], p[1], dx / l, (p[1] - WC[1]) / l]; } } });   // round, not faceted
  band("base", wing, 0, 5.2, 0, { fit: true, c0: .86 }); band("base", wing, 5.2, 10.9, 0, { fit: true }); ledge("plain", wing, 10.9, 0, -.45, 1); band("plain", wing, 10.3, 10.9, -.45, { inward: true, c0: .85, c1: .85 }); flat("white", wing.ring.map((p) => [p[0], p[1]]), 10.3, 1, .94);
  const small = []; const add = (x, z, nx, nz) => small.push([x, z, nx, nz]);
  for (const x of [-30.5, -38.8, -47]) add(x, 18.7, 0, -1); for (const a of [17, 53.5, 90, 126.5, 163]) { const r = a * Math.PI / 180, nx = -Math.sin(r), nz = -Math.cos(r); add(WC[0] + nx * WR, WC[1] + nz * WR, nx, nz); }
  for (const x of [-47.2, -40, -32.8, -25.6, -18.4, -11.2, -4.6]) add(x, 44.1, 0, 1);
  small.forEach(([x, z, nx, nz]) => { const t = Math.atan2(nx, nz); put("wingShaft", x, 0, z, t, 1, 1, 1, .95 + rnd() * .1); slot(x + nx * 1.47, z + nz * 1.47, t, 11.35, 2.1); });
  const bay = (x, z, nx, nz, room) => { const t = Math.atan2(nx, nz), tx = nz, tz = -nx, w = Math.min(1.75, room / 2 - .3); put("spandrel", x + nx * .12, 5.45, z + nz * .12, t, .42, 10.9, .34, 1);
    for (const y of [3, 7.8]) for (const s of [-1, 1]) { const q = s * (w / 2 + .24), px = x + tx * q, pz = z + tz * q; put("frame", px + nx * .06, y, pz + nz * .06, t, w, 2.7, .16); for (const e of [-1, 1]) put(e < 0 && s < 0 ? "blind" : "glass", px + tx * e * w * .235 + nx * .13, y + .25, pz + tz * e * w * .235 + nz * .13, t, w * .4, 1.95, .06, .9 + rnd() * .2); } };
  for (let i = 0; i + 1 < small.length; i++) { const a = small[i], b = small[i + 1]; if (i >= 2 && i <= 7) { const A = (i === 2 ? 5 : i === 7 ? 178 : [35.2, 71.7, 108.3, 144.8][i - 3]) * Math.PI / 180; if (i > 2 && i < 7) bay(WC[0] - Math.sin(A) * WR, WC[1] - Math.cos(A) * WR, -Math.sin(A), -Math.cos(A), 4); } else bay((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2], a[3], Math.abs(a[0] - b[0]) - 3.5); }
  box("pale", -49.5, 10.3, 28, -28.8, 11.9, 37); box("sedum", -41, 10.3, 21.4, -30.4, 10.5, 27.6); box("sedum", -48.6, 10.3, 38, -22.4, 10.5, 42.6); [[-49, 32.4], [-41.7, 32.4]].forEach(([x, z]) => box("metal", x, 11.9, z - 1.6, x + 1.2, 12.9, z + 1.8));
  box("tan", -27.7, 10.3, 24, -20.1, 15.5, 38); box("base", -27, 10.3, 18.9, -20.1, 12.3, 23.9);
  const stair = outline([[-1.75, 44, 0, 0], [-1.75, 51.2, 1.7], [1.75, 51.2, 1.7], [1.75, 44, 0, 1]]); band("pale", stair, 0, 5.8, 0, { fit: true, tile: 3.5, c0: .9 }); band("pale", stair, 5.8, 11.6, 0, { fit: true, tile: 3.5 }); flat("white", stair.ring.map((p) => [p[0], p[1]]), 11.6);
  // south of the tower
  low([[-20, 12.8, 0, 0], [-20, 36, 1], [25, 36, 0, 0], [25, 15, 0, 1], [12.8, 15, 0, 1], [12.8, 12.8, 0, 1]], [["w", 10.2, 14.4]], 13.9);
  low([[-1.7, 36], [-1.7, 44.4], [27.9, 44.4], [27.9, 36.1, 0, 1]], [["w", 0, 2], ["g", 2, 3.6], ["w", 3.6, 6.6], ["g", 6.6, 8], ["w", 8, 10.9]], 10.3, "white");
  for (const [x0, z0, x1, z1] of [[-19, 20, -15.6, 33.4], [-10, 28.4, -1.4, 34.4]]) { box("metal", x0, 14.6, z0, x1, 16.9, z1, true); const nx = Math.round((x1 - x0) / 1.7), nz = Math.round((z1 - z0) / 1.7); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) put("vent2", x0 + (i + .5) * (x1 - x0) / nx, 16.98, z0 + (j + .5) * (z1 - z0) / nz, 0, .68, .16, .68); for (const x of [x0 + .3, x1 - .3]) for (const z of [z0 + .3, z1 - .3]) put("rod", x, 14.25, z, 0, .2, .8, .2); }
  box("metal", -15.6, 14.8, 25.2, -6.4, 15.4, 26.2, true); box("metal", 9, 13.9, 26.6, 10.2, 14.8, 28);
  // east: two ribbons of windows round a rounded corner, a planted roof, the upper tier
  low([[10.2, -12.8], [10.2, -24, 2.4], [44.4, -24, 3.2], [44.4, 9.9, 1.2], [36.8, 9.9], [36.8, 36.6, 1.4], [25, 36.6, 0, 1], [25, 12.8, 0, 1], [12.8, 12.8, 0, 1], [12.8, -12.8, 0, 1]], [["w", 0, 1.7], ["g", 1.7, 3.6], ["w", 3.6, 6.2], ["g", 6.2, 7.8], ["w", 7.8, 10.9]], 10.2, "roof");
  low([[14.6, -18.5], [32, -18.5, 1.4], [32, 14.9, 0, 0], [12.8, 14.9, 0, 1], [12.8, -18.5, 0, 1]], [["w", 10.2, 14.5]], 13.9);
  flat("stain", [[24, -17], [26, -16.6], [26.6, -13.5], [25.8, -10], [26.4, -7.6], [24.6, -6.8], [23.9, -9.4], [24.4, -12]], 13.94);
  box("sedum", 32.8, 10.2, -22.4, 42.8, 10.42, -12); box("sedum", 34.6, 10.2, -11.2, 42.8, 10.42, 7.8); box("sedum", 26.6, 10.2, 16, 35.4, 10.42, 34.6); box("metal", 32.8, 10.2, 1.4, 34, 11, 8.4);
  // the low east wing with its angled corner
  low([[36.8, 9.9], [48.3, 9.8], [50.2, 11.6], [64.6, 11.3], [67.3, 14.3], [87.4, 14.1, 1.4], [89.3, 16.4], [89.4, 25.9], [94, 31.4, 1.6], [93.4, 34.2, 1], [76.5, 51.5], [76.5, 59.5], [78.4, 61.3], [84, 61.2, .9], [85, 91.7], [77, 91.7], [77, 79.8], [27.9, 81.3], [27.9, 36.6, 0, 1], [36.8, 36.6, 0, 1]],
    [["w", 0, 1.9], ["g", 1.9, 3.4], ["w", 3.4, 6.6]], 6.1, "white", { step: 2.1 });
  low([[37.6, 14.2], [64.4, 14.2, .8], [64.4, 48.6, .8], [31, 48.6, .8], [31, 41], [37.6, 37.4]], [["w", 6.1, 7.4]], 7);
  [[33, 39.6, 39, 42, 1.5], [41, 39.4, 51, 40.6, .9], [44, 44, 50, 46, 1], [31.5, 53.5, 36, 56.5, 1.1]].forEach(([a, b, c, d, h]) => box("metal", a, b > 50 ? 6.1 : 7, b, c, (b > 50 ? 6.1 : 7) + h, d));
  [[68, 22], [80, 20], [83, 35], [48, 64], [70, 66], [40, 73], [60, 57]].forEach(([x, z]) => put("vent", x, 6.4, z, 0, .4, .6, .4));

  /* ---- the entrance canopy ---- */
  { const [x0, x1, z0, z1] = [-7.9, 6.6, -29, -17.9]; box("under", x0 + .1, 5.2, z0 + .1, x1 - .1, 5.34, z1, true); box("edge", x0, 5.3, z0, x1, 5.68, z1); box("white", x0 + .25, 5.68, z0 + .25, x1 - .25, 5.74, z1);
    for (let i = 0; i < 6; i++) box("white", x0 + .9 + i * 2.35, 5.74, z0 + .6, x0 + 1.4 + i * 2.35, 6.15, z1); for (const z of [-27, -23.4, -20]) box("white", x0 + .6, 5.74, z, x1 - .6, 6.02, z + .35);
    for (const x of [-5.2, 3.2]) box("plain", x, 0, -26.4, x + 1.3, 5.2, -25.1); for (let i = 0; i < 4; i++) for (const z of [-27.4, -22]) put("lamp", x0 + 2 + i * 3.5, 5.18, z, 0, .28, .05, .28);
    box("frame", -3.4, 0.05, -20.4, 2.6, 3.1, -17.95); box("wallglass", -3.2, .2, -20.5, 2.4, 2.9, -20.3); }

  /* ---- the bridge over Division ---- */
  { const at = (t, s) => [14.65 + s - 1.0 * t, -23.6 - 48.4 * t], side = (m, s, y0, y1, k) => { const a = at(0, s), b = at(1, s), n = [Math.sign(s), 0, 0]; quad(m, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [n, n, n, n], [[0, 0], [k, 0], [k, 1], [0, 1]]); };
    const lvl = (m, y, s0, s1, up) => { const n = [0, up, 0], P = [at(0, s0), at(1, s0), at(1, s1), at(0, s1)].map(([x, z]) => [x, y, z]); quad(m, P, [n, n, n, n]); };
    for (const s of [-2.35, 2.35]) { side("base", s, 5.1, 6.5, 5); side("ribbon", s * .92, 6.5, 8.5, 1); side("base", s, 8.5, 9.8, 5); lvl("plain", 6.5, s, s * .92, 1); lvl("plain", 8.5, s, s * .92, -1); lvl("plain", 9.8, s, s * .88, 1); side("frame", s * .94, 6.5, 6.65, 1); side("frame", s * .94, 8.35, 8.5, 1);
      for (let i = 0; i <= 26; i++) { const [x, z] = at(i / 26 * .998 + .001, s * .95); put("frame", x, 7.5, z, Math.PI / 2, .13, 2, .14); } }
    lvl("under", 5.1, -2.35, 2.35, -1); lvl("roof", 9.72, -2.3, 2.3, 1); for (const s of [-2.07, 2.07]) { const n = [-Math.sign(s), 0, 0], a = at(0, s), b = at(1, s); quad("plain", [[a[0], 9.72, a[1]], [b[0], 9.72, b[1]], [b[0], 9.8, b[1]], [a[0], 9.8, a[1]]], [n, n, n, n]); }
    for (const t of [.335, .87]) for (const s of [-1.5, 1.5]) { const [x, z] = at(t, s); put("spandrel", x, 2.55, z, 0, .7, 5.1, .9, .95); } }

  /* ---- the round ramp on Leavitt St ---- */
  { const P = (r, a, y) => [RAMP.x + r * Math.cos(a), y, RAMP.z + r * Math.sin(a)], N = (a, s = 1) => [Math.cos(a) * s, 0, Math.sin(a) * s], UP = [0, 1, 0], DN = [0, -1, 0];
    const n = 72, ring = []; for (let i = 0; i <= n; i++) ring.push(i / n * Math.PI * 2);
    for (let i = 0; i < n; i++) { const a = ring[i], b = ring[i + 1]; quad("plain", [P(11, a, 0), P(11, b, 0), P(11, b, 4), P(11, a, 4)], [N(a), N(b), N(b), N(a)], null, [.8, .8, .7, .7]); quad("base", [P(13.2, a, 4), P(13.2, b, 4), P(13.2, b, 5.3), P(13.2, a, 5.3)], [N(a), N(b), N(b), N(a)], [[i / 9, 0], [(i + 1) / 9, 0], [(i + 1) / 9, 1], [i / 9, 1]]); quad("under", [P(11, a, 4), P(11, b, 4), P(13.2, b, 4), P(13.2, a, 4)], [DN, DN, DN, DN]); }
    flat("white", ring.slice(0, -1).map((a) => { const p = P(13.2, a, 0); return [p[0], p[2]]; }), 5.3, 1, .98);
    // the deck climbs from the drive on the west, round the north, to the wing on the south
    const A0 = Math.PI * .97, A1 = Math.PI * 2.43, k = 64, H = (t) => { const s = Math.min(1, t / .4); return .25 + 4.75 * s * s * (3 - 2 * s); };
    for (let i = 0; i < k; i++) { const t0 = i / k, t1 = (i + 1) / k, a = A0 + (A1 - A0) * t0, b = A0 + (A1 - A0) * t1, y0 = H(t0), y1 = H(t1), lo0 = Math.max(0, y0 - 1.1), lo1 = Math.max(0, y1 - 1.1), uv = [[i / 5, 0], [(i + 1) / 5, 0], [(i + 1) / 5, 1], [i / 5, 1]];
      quad("base", [P(17.3, a, lo0), P(17.3, b, lo1), P(17.3, b, y1 + .75), P(17.3, a, y0 + .75)], [N(a), N(b), N(b), N(a)], uv); quad("base", [P(17, a, y0), P(17, b, y1), P(17, b, y1 + .75), P(17, a, y0 + .75)], [N(a, -1), N(b, -1), N(b, -1), N(a, -1)], uv); quad("plain", [P(17, a, y0 + .75), P(17, b, y1 + .75), P(17.3, b, y1 + .75), P(17.3, a, y0 + .75)], [UP, UP, UP, UP]);
      quad("plain", [P(14.6, a, y0), P(14.6, b, y1), P(17, b, y1), P(17, a, y0)], [UP, UP, UP, UP], null, [.9, .9, .9, .9]); quad("under", [P(14.6, a, lo0), P(14.6, b, lo1), P(17.3, b, lo1), P(17.3, a, lo0)], [DN, DN, DN, DN]); quad("base", [P(14.6, a, lo0), P(14.6, b, lo1), P(14.6, b, y1), P(14.6, a, y0)], [N(a, -1), N(b, -1), N(b, -1), N(a, -1)], uv);
      if (y0 > 3.6) { const p = P(13.9, a, 5.55); put("frame", p[0], p[1], p[2], -a, 1.7, .1, .1); if (i % 4 === 0) { const q = P(16, a, 0); put("spandrel", q[0], (y0 - 1.1) / 2, q[2], -a, .6, y0 - 1.1, .6, .9); } }
      const p = P(17.15, (a + b) / 2, (y0 + y1) / 2 + 1.35); put("frame", p[0], p[1], p[2], -(a + b) / 2, .07, .07, 17.15 * (b - a)); if (i % 2 === 0) { const q = P(17.15, a, y0 + 1.05); put("frame", q[0], q[1], q[2], -a, .07, .65, .07); } }
    for (const [t, a] of [[1, A1]]) { const y = H(t), s = [-Math.sin(a), 0, Math.cos(a)]; quad("base", [P(14.6, a, y - 1.1), P(17.3, a, y - 1.1), P(17.3, a, y + .75), P(14.6, a, y)], [s, s, s, s]); }
    box("metal", 61.6, 5.3, -1.6, 64, 7.1, 1); box("metal", 76, 5.3, 1.4, 78, 6.7, 3.6); }

  /* ---- the 1996 offices across Division: kept simple ---- */
  low(OFFICES, [["w", 0, 1.1], ["g", 1.1, 3.1], ["w", 3.1, 5.3], ["g", 5.3, 7.2], ["w", 7.2, 9.5], ["g", 9.5, 11.4], ["w", 11.4, 13.2]], 12.7, "roof", { wall: "office", step: 1.55, pier: 5, shade: 1.03 });
  box("metal", 21.6, 12.7, -107, 31.6, 15, -103.2); box("metal", 12.6, 12.7, -102, 16, 14.9, -89.6); box("fan", 28.4, 15, -106.6, 31.2, 15.1, -103.6); box("fan", 12.9, 14.9, -101.7, 15.7, 15, -97.6); box("roof", 11, 12.7, -106.6, 15.4, 13.4, -104);
  { const a = [25.4, -89.4], b = [32.4, -80.6], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = Math.atan2(b[0] - a[0], b[1] - a[1]); put("awning", (a[0] + b[0]) / 2, 3.5, (a[1] + b[1]) / 2, t, 2.8, .3, l); for (const f of [.45, .95]) for (const s of [-1.1, 1.1]) put("rod", a[0] + (b[0] - a[0]) * f + Math.cos(t) * s, 1.7, a[1] + (b[1] - a[1]) * f - Math.sin(t) * s, 0, .22, 3.4, .22); }

  /* ---- grounds: walks and lawns to the curbs, no parking ---- */
  const curve = (pts) => new THREE.SplineCurve(pts.map(([x, z]) => new THREE.Vector2(x, z))).getPoints(60);
  const strip = (m, pts, w, y) => { const c = curve(pts), L = [], R = []; c.forEach((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y), nx = -(b.y - a.y) / l * w / 2, nz = (b.x - a.x) / l * w / 2; L.push([p.x + nx, p.y + nz]); R.push([p.x - nx, p.y - nz]); }); flat(m, [...L, ...R.reverse()], y); };
  const lawn = (pts, y = .1) => { const o = outline(pts); flat("lawn", o.ring.map((p) => [p[0], p[1]]), y); band("walk", o, 0, y, 0); };
  const pad = (m, x0, z0, x1, z1, y) => flat(m, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y);
  pad("walk", -86.5, -47, 104, -41.2, .05); pad("walk", -82.6, -41.2, -79.6, 50.4, .05); lawn([[-86.8, -40.6, .6], [-82.9, -40.6, .6], [-82.9, 50.2, .6], [-86.8, 50.2, .6]]);
  lawn([[-79.3, -40.8, 1], [-62, -40.8, 2], [-54, -32.4, 5], [-53, -22, 3], [-56.9, -19, 1], [-56.9, 7.2, .5], [-79.3, 7.2, .5]]); pad("walk", -79.6, 7.5, -37.1, 9.8, .05); lawn([[-79.3, 10.1, .5], [-37.4, 10.1, .5], [-37.4, 18.4], [-20.2, 18.4], [-20.2, 44], [-2, 44], [-2, 50.4, .5], [-79.3, 50.4, .5]]);
  strip("drive", [[-59, -44], [-53, -37.4], [-44, -34], [-20, -33.6], [10, -33.6], [34, -33.8], [43, -36.4], [47.4, -44]], 6.2, .09);
  pad("walk", -51, -30.2, 9.9, -17.7, .05); lawn([[-42, -40.7, .7], [-12, -40.7, .7], [-12, -37.6, .7], [-42, -37.6, .7]], .45); lawn([[20, -40.7, .7], [38, -40.7, .7], [36, -37.6, .7], [20, -37.6, .7]], .45); lawn([[19, -30.3, 1], [39, -30.3, 2], [43.6, -24.3, .5], [19, -24.3, .5]]);
  lawn([[45, -30, 1], [49.4, -30, 1], [49.4, 9, .8], [45, 9, .8]]); lawn([[53, -40.6, 1.4], [61, -40.6, 1.4], [61, -31.5, 2], [55.6, -27, 2], [50, -33, 2]]); lawn([[86.6, -26.6, 1], [97.8, -28.6, 1.5], [97.8, 1, 2], [95.6, -4, 2], [95.6, -13, 2]], .14);
  { const o = [], i = []; for (let q = 0; q < 72; q++) { const a = q / 72 * Math.PI * 2; o.push([RAMP.x + 21.6 * Math.cos(a), RAMP.z + 21.6 * Math.sin(a)]); i.push([RAMP.x + 11 * Math.cos(a), RAMP.z + 11 * Math.sin(a)]); } flat("drive", o, .07, 1, 1, [i]); strip("drive", [[74, -28.6], [84, -30.2], [94, -32.4], [104.6, -32.6]], 6, .11); strip("drive", [[92, 0], [97, 5], [104.6, 6.4]], 5.4, .11); }
  pad("walk", 98.6, -41.2, 101.4, 92, .05); for (const [a, b] of [[-40.6, -36], [-29.2, 3], [9.8, 91.6]]) lawn([[101.7, a, .5], [104.6, a, .5], [104.6, b, .5], [101.7, b, .5]]); lawn([[89.9, 16.6, .5], [98.3, 16.6, 1], [98.3, 56, 2], [90, 60, 2], [77, 60.4, .5], [77, 51.8], [94.6, 34.4, 1], [94.8, 31.2, 1], [89.9, 26, 0]]);
  pad("walk", -11, -69.2, 57, -65.2, .05); lawn([[-9.6, -64.9, .5], [43, -64.9, .5], [43, -61.8, .5], [-9.6, -61.8, .5]]); lawn([[-9, -112, .8], [.7, -112, .5], [.7, -71.2, .5], [23, -71.2, .5], [23, -69.5, .3], [-9, -69.5, .8]]);
  strip("drive", [[52.6, -66], [52, -73], [44, -74.2], [34, -74.5], [28.4, -79.5], [31, -87], [40, -88.2], [54, -88.2]], 4.6, .09); lawn([[34, -86.2, 2.5], [51, -86.2, 3], [51, -76.8, 3], [36, -76.8, 3], [31.4, -80, 2]]);
  { const o = outline(OFFICES); ledge("walk", o, .05, 1.6, 0, 1); }
  // trees: the grove toward Oakley, the entrance, the ramp and the office drive
  const trees = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) if (!(i === 5 && j > 2)) trees.push([-76 + j * 5.6 + rnd() * 2.6, -36 + i * 7.8 + rnd() * 3, 1 + rnd() * .3]);
  for (const t of [[22, -27.6, 1], [28.5, -27, 1.1], [35, -27.6, 1], [-74, 15, .7], [-69, 19, .6], [-74.6, 22, .7], [-68, 42, .8], [56, -36, .7], [96.4, -22, .6], [94.4, 40, .9], [92, 48, .9], [83, 55, .8], [40, -82, .8], [46, -81.5, .75], [-4, -78, .9], [-4.6, -99, .8], [6, -63.4, .5], [24, -63.4, .5], [34, -63.4, .5]]) trees.push(t);
  for (let z = -34; z < 46; z += 11.4) trees.push([-84.8, z, .75]); for (let z = -14; z < 88; z += 12.6) if (z < 0 || z > 11) trees.push([103.1, z, .7]);
  const crown = (() => { const p = [], nn = []; for (const [x, y, z, r] of [[0, 6.2, 0, 2.6], [1.3, 5.2, .9, 1.9], [-1.2, 5.3, -1, 2]]) { const g = new THREE.IcosahedronGeometry(r, 1), a = (g.index ? g.toNonIndexed() : g).attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), w = 1 + .13 * Math.sin(X * 5.1 + Y * 3.7 + Z * 4.3); p.push(x + X * w, y + Y * w * .86, z + Z * w); const l = Math.hypot(X, Y, Z); nn.push(X / l, Y / l, Z / l); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nn, 3)); return g; })();
  trees.forEach(([x, z, s]) => { put("crown", x, 0, z, rnd() * 6, s, s * (.95 + rnd() * .2), s, .85 + rnd() * .3); put("trunk", x, 2.3 * s, z, 0, .2 * s, 4.6 * s, .2 * s); });
  for (let i = 0; i < 26; i++) put("bush", 46 + rnd() * 2.6, .5, -28.6 + i * 1.42, rnd() * 6, .7 + rnd() * .3, .6 + rnd() * .3, .7 + rnd() * .3, .85 + rnd() * .3);
  for (const [x0, x1, z] of [[-41, -13, -39.1], [21, 36, -39.1]]) for (let x = x0; x <= x1; x += 1.6) put("bush", x, .75, z + rnd() - .5, rnd() * 6, .7, .5 + rnd() * .3, .8, .85 + rnd() * .3);
  for (let i = 0; i < 12; i++) put("bush", 91 + rnd() * 5, .5, 18 + i * 1.7, rnd() * 6, .9, .8, .9, .85 + rnd() * .3);

  /* ---- everything into meshes ---- */
  for (const [m, B] of Object.entries(bufs)) { const mesh = new THREE.Mesh(finish(B), M[m]); mesh.name = m; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh); }
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 10), thin = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true), geo = list.__geo; delete list.__geo;
  // plain boxes on vertex-coloured materials need a white colour attribute
  const pane = unit.clone(); pane.setAttribute("color", new THREE.Float32BufferAttribute(new Array(72).fill(1), 3));
  const PARTS = { shaft: [shaft, M.shaft], wingShaft: [wingShaft, M.shaft], ...geo, spandrel: [pane, M.plain], pier: [pane, M.office], frame: [unit, M.frame], glass: [unit, M.glass], blind: [unit, M.blind], wallglass: [unit, M.wallglass], slat: [unit, M.slat], louverBox: [unit, M.louver],
    vent: [cyl, M.metal], vent2: [cyl, M.fan], lamp: [cyl, M.blind], rod: [unit, M.metal], awning: [unit, M.edge], crown: [crown, M.leaf], trunk: [thin, M.trunk], bush: [new THREE.IcosahedronGeometry(1, 1), M.shrub] };
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), Y = V(0, 1, 0), col = new THREE.Color();
  for (const [key, all] of Object.entries(list)) {
    const [g, material] = PARTS[key], mesh = new THREE.InstancedMesh(g, material, all.length); mesh.name = key;
    all.forEach(([x, y, z, t, sx, sy, sz, s], i) => { mesh.setMatrixAt(i, m4.compose(V(x, y, z), q4.setFromAxisAngle(Y, t), V(sx, sy, sz))); mesh.setColorAt(i, col.setRGB(s, s, s)); });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere?.(); root.add(mesh);
  }
  return root;
}

// The hospital's block from Oakley Ave to Leavitt St with the offices across Division, one ring of [x, z] local metres round
// `origin`: clears the city layer's trees. It stops short of the older buildings and the power plant to the south.
export function stMarysDivisionSite(origin = ST_MARYS_DIVISION_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-86.8, -47], [-11, -47], [-11, -114.5], [52, -114.5], [57, -65], [57, -47], [104.6, -47], [104.6, 92], [77, 92], [77, 80.5], [27, 82], [27, 51.5], [-86.8, 50.4]].map(([x, z]) => [x + ox, z + oz]);
}

// What it replaces: OSM relation 16147211 (the hospital, with the ramp, way 1193646348), way 209851461 (the bridge) and way
// 209849980 (the offices), as flat closed rings [x, z, x, z, ...] of local metres round `origin`
export function stMarysDivisionBuildingFootprints(origin = ST_MARYS_DIVISION_CENTRE) {
  const [ox, oz] = shift(origin), ring = (r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]);
  const round = Array.from({ length: 36 }, (_, i) => [RAMP.x + 17.3 * Math.cos(i / 18 * Math.PI), RAMP.z + 17.3 * Math.sin(i / 18 * Math.PI)]);
  return [ring(OUTER), ring(round), ring([[16, -72.1], [16.9, -34.6], [17.1, -23.4], [12.4, -23.3], [11.3, -48], [11.3, -72]]), ring(OFFICES)];
}
