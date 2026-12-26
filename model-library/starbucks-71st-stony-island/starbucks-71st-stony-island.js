/*
 * Starbucks, 7101 S. Stony Island Ave, South Shore, Chicago: the one-story drive-through coffee shop beside the Metra Electric's Stony
 * Island station, for the South Chicago cab-ride film. It replaces OpenStreetMap way 211175584 only.
 *
 * Local metres: x east, y up, z south; y = 0 is the street.
 *
 *   MEASURED (2022 LiDAR, 1 m samples): the taller block's roof 5.3 m and its edge 5.7 m, the low wing's roof 4.1 m and parapet 4.3 m,
 *     the pole sign's top about 8.8 m.
 *   MEASURED (Cook County aerial, 2025): the outline (with OpenStreetMap's), the projecting roof, the drive-through lane, stalls, beds,
 *     walks and trash enclosure.
 *   SEEN (Mapillary, July 2018, from 71st St and Stony Island Ave, facts only): tan masonry, the taller block's thin flat roof reaching
 *     past its walls, lettering high on the 71st St wall, the pole sign's white panel (a round emblem and "DRIVE THRU") over a red one,
 *     the hedge and fence along Stony Island.
 *   ASSUMED: every window and door, the drive-through window's place, the lettering's exact wording and size, menu board, lamps, tables.
 *
 * The company's emblem is not drawn: the pole sign has a plain green disc. Sources: refs/SOURCES.md
 *   import { buildStarbucks71st, starbucks71stBuildingFootprints } from "./starbucks-71st-stony-island.js";
 */
export const STARBUCKS_71ST_CENTRE = [-87.585602, 41.765822];
export const STARBUCKS_71ST_BBOX = [-87.585735, 41.765500, -87.585190, 41.765925];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const OUTLINE = [[7.3, -8.1], [4.2, 0.5], [2.3, 0.2], [0.9, 8.4], [-6.8, 8.7], [-7.2, -7.9]];
const place = (origin) => [(STARBUCKS_71ST_CENTRE[0] - origin[0]) * KX(origin[1]), (origin[1] - STARBUCKS_71ST_CENTRE[1]) * KY];

export function starbucks71stBuildingFootprints(origin = STARBUCKS_71ST_CENTRE) { const [cx, cz] = place(origin); return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])]; }
// where customers' cars stand: [x, z, the way they face (x, z)]
export function starbucks71stCars(origin = STARBUCKS_71ST_CENTRE) { const [cx, cz] = place(origin); return [[16.0, -1.9, -1, 0], [16.0, 7.3, -1, 0], [-7.4, 23.0, 0, -1], [1.8, 23.0, 0, -1], [6.0, 3.6, 0.3, -1]].map(([x, z, u, v]) => [x + cx, z + cz, u, v]); }

const COLORS = { masonry: 0xc3ae8b, base: 0x9d8b70, cap: 0xdcd3c0, roof: 0x3b3d3e, lowroof: 0x55585a, fascia: 0x4b4138, soffit: 0x8a6a48, frame: 0x24302c, glass: 0x2c3a40, green: 0x1f5b45, white: 0xeceae3, red: 0xa8332c,
  steel: 0x8f9496, dark: 0x25282a, asphalt: 0x8b8984, concrete: 0xb9b4a8, curb: 0xc4c0b5, bed: 0x5d4a38, plant: 0x55703c, hedge: 0x3f5a30, line: 0xe2e0d8, wood: 0x7a5a3c };

export function buildStarbucks71st({ THREE, origin = STARBUCKS_71ST_CENTRE, grounds = true } = {}) {
  const group = new THREE.Group(); group.name = "starbucks-71st-stony-island"; const [cx, cz] = place(origin); group.position.set(cx, 0, cz);
  const buf = {}, tri = (k, a, b, c, uv) => { const g = buf[k] ||= { p: [], n: [], t: [] }, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1;
    [a, b, c].forEach((q, i) => { g.p.push(...q); g.n.push(n[0] / l, n[1] / l, n[2] / l); g.t.push(...uv[i]); }); };
  const quad = (k, a, b, c, d, w = Math.hypot(b[0] - a[0], b[2] - a[2]), h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]), u0 = 0, v0 = a[1]) => { const t = [[u0, v0], [u0 + w, v0], [u0 + w, v0 + h], [u0, v0 + h]]; tri(k, a, b, c, [t[0], t[1], t[2]]); tri(k, a, c, d, [t[0], t[2], t[3]]); };
  // a flat polygon looking up (its points in either order)
  const flat = (k, q, y) => { const s = q.reduce((v, [x, z], i) => { const [X, Z] = q[(i + 1) % q.length]; return v + x * Z - X * z; }, 0), r = s > 0 ? [...q].reverse() : q;
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), [])) { const P = [a, b, c].map((i) => [r[i][0], y, r[i][1]]), up = (P[1][2] - P[0][2]) * (P[2][0] - P[0][0]) - (P[1][0] - P[0][0]) * (P[2][2] - P[0][2]) > 0 ? P : [P[0], P[2], P[1]]; tri(k, ...up, up.map((p) => [p[0], p[2]])); } };
  // a box along a wall: from a to b, outside on the left of a->b seen from above (the walls run counter-clockwise), o: out from the wall
  const bar = (k, a, b, u0, u1, y0, y1, o0, o1) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], d[0]], P = (u, y, o) => [a[0] + d[0] * u + n[0] * o, y, a[1] + d[1] * u + n[1] * o];
    quad(k, P(u0, y0, o1), P(u1, y0, o1), P(u1, y1, o1), P(u0, y1, o1), u1 - u0, y1 - y0, u0, y0); quad(k, P(u1, y0, o0), P(u0, y0, o0), P(u0, y1, o0), P(u1, y1, o0));
    quad(k, P(u1, y0, o1), P(u1, y0, o0), P(u1, y1, o0), P(u1, y1, o1)); quad(k, P(u0, y0, o0), P(u0, y0, o1), P(u0, y1, o1), P(u0, y1, o0));
    quad(k, P(u0, y1, o1), P(u1, y1, o1), P(u1, y1, o0), P(u0, y1, o0)); quad(k, P(u0, y0, o0), P(u1, y0, o0), P(u1, y0, o1), P(u0, y0, o1)); };
  const box = (k, x0, x1, z0, z1, y0, y1) => bar(k, [x0, z1], [x1, z1], 0, x1 - x0, y0, y1, z0 - z1, 0);
  // a wall with openings [u0, u1, y0, y1, kind]: masonry round them, glass set back, frames and a sill
  const wall = (a, b, H, holes = []) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), xs = [...new Set([0, L, ...holes.flatMap((h) => [h[0], h[1]])])].sort((p, q) => p - q), T = 0.3;
    for (let i = 0; i + 1 < xs.length; i++) { const m = (xs[i] + xs[i + 1]) / 2, own = holes.filter((h) => m > h[0] && m < h[1]).sort((p, q) => p[2] - q[2]); let y = 0; for (const h of own) { if (h[2] > y) bar("masonry", a, b, xs[i], xs[i + 1], y, h[2], -T, 0); y = h[3]; } if (y < H) bar("masonry", a, b, xs[i], xs[i + 1], y, H, -T, 0); }
    // the darker base course, broken at the openings that reach the ground
    let u = 0; for (const h of holes.filter((q) => q[2] < 0.5).sort((p, q) => p[0] - q[0])) { if (h[0] > u) bar("base", a, b, u, h[0], 0, 0.6, 0, 0.05); u = h[1]; } if (u < L) bar("base", a, b, u, L, 0, 0.6, 0, 0.05);
    for (const [u0, u1, y0, y1, kind] of holes) {
      bar("glass", a, b, u0, u1, y0, y1, -0.2, -0.16); const f = (p, q, r, s, o = -0.08) => bar("frame", a, b, p, q, r, s, -0.2, o);
      f(u0, u1, y0, y0 + 0.08); f(u0, u1, y1 - 0.08, y1); f(u0, u0 + 0.07, y0, y1); f(u1 - 0.07, u1, y0, y1);
      const n = kind === "door" ? 2 : Math.max(1, Math.round((u1 - u0) / 1.35)); for (let i = 1; i < n; i++) { const c = u0 + (u1 - u0) * i / n; f(c - 0.035, c + 0.035, y0, y1); }
      if (y1 - y0 > 1.9) f(u0, u1, 2.35, 2.42); if (kind === "door") { const c = (u0 + u1) / 2; for (const s of [-1, 1]) bar("steel", a, b, c + s * 0.14 - 0.02, c + s * 0.14 + 0.02, 0.8, 1.5, -0.08, -0.02); f(u0, u1, y0, y0 + 0.25); }
      if (y0 > 0.3) bar("cap", a, b, u0 - 0.08, u1 + 0.08, y0 - 0.12, y0, -0.1, 0.07);
    } };

  // ---------------------------------------------------------------- the low wing, round the block's north and east sides (corners counter-clockwise seen from above)
  const NW = [-7.2, -7.9], NE = [7.3, -8.1], E1 = [4.2, 0.5], E2 = [2.3, 0.2], E3 = [1.55, 4.4], LOW = 4.05;
  const low = (a, b, holes) => { wall(a, b, LOW + 0.13, holes); const L = Math.hypot(b[0] - a[0], b[1] - a[1]); bar("cap", a, b, -0.05, L + 0.05, LOW + 0.13, LOW + 0.27, -0.36, 0.06); };
  low([-7.15, -5.1], NW.map((v, i) => v - [0.05, 0][i]).map((v, i) => i ? v : -7.15), [[0.5, 2.2, 0.75, 2.75]].map((h) => h)); low(E3, E2, []); low(E2, E1, []); low(E1, NE, [[0.9, 2.5, 0.95, 2.35], [5.6, 6.7, 0.95, 2.35]]);
  low(NE, NW, [[11.4, 13.7, 0.75, 2.75]]);
  flat("lowroof", [NE, E1, E2, E3, [1.0, 4.4], [1.0, -5.0], [-7.0, -5.0], NW], LOW);
  // the drive-through window's canopy
  bar("fascia", E1, NE, 0.5, 2.9, 2.55, 2.72, 0, 1.0); bar("steel", E1, NE, 0.9, 2.5, 0.85, 0.93, 0, 0.3);

  // ---------------------------------------------------------------- the taller block under its flat roof
  const B = [[-6.9, -5.1], [-6.75, 8.55], [0.85, 8.35], [1.2, -5.1]], H = 5.3, SILL = 4.2, HEAD = 5.0, up = (L) => [0.5, L - 0.5, SILL, HEAD];
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), bays = (L, n, y0, y1) => Array.from({ length: n }, (_, i) => { const w = L / n; return [i * w + 0.62, (i + 1) * w - 0.62, y0, y1]; });
  { const L = len(B[0], B[1]); wall(B[0], B[1], H, [...bays(L, 4, 0.75, 3.1), up(L)].flat(0)); for (let i = 0; i <= 4; i++) { const u = Math.min(Math.max(i * L / 4, 0.3), L - 0.3); bar("masonry", B[0], B[1], u - 0.3, u + 0.3, 0, 3.75, 0, 0.14); bar("cap", B[0], B[1], u - 0.34, u + 0.34, 3.75, 3.85, 0, 0.18); }
    for (let i = 0; i < 4; i++) bar("green", B[0], B[1], i * L / 4 + 0.55, (i + 1) * L / 4 - 0.55, 3.05, 3.16, 0, 0.95); }
  { const L = len(B[1], B[2]); wall(B[1], B[2], H, [[0.7, 2.9, 0.75, 3.1], [3.3, 5.2, 0, 2.95, "door"], up(L)]); bar("fascia", B[1], B[2], 2.9, 5.6, 3.05, 3.22, 0, 1.4); }
  wall(B[2], [1.1, 4.4], H, [[1.0, 2.0, 0, 2.2]]); bar("masonry", [1.1, 4.4], B[3], 0, 9.5, LOW, H, -0.3, 0);
  bar("masonry", B[3], B[0], 0, 8.1, LOW, H, -0.3, 0); bar("glass", B[3], B[0], 0.5, 7.6, SILL + 0.15, HEAD, 0, 0.03); for (let i = 0; i <= 5; i++) bar("frame", B[3], B[0], 0.5 + i * 1.42 - 0.03, 0.5 + i * 1.42 + 0.03, SILL + 0.15, HEAD, 0, 0.06);
  box("soffit", -7.75, 2.0, -5.95, 9.35, 5.3, 5.36); box("fascia", -7.8, 2.05, -6.0, 9.4, 5.36, 5.68); flat("roof", [[-7.7, -5.9], [1.95, -5.9], [1.95, 9.3], [-7.7, 9.3]], 5.7);
  for (const [x, z, w, d, h] of [[4.6, -5.6, 1.1, 1.0, 0.6], [2.6, -3.0, 1.3, 1.5, 0.75], [4.3, -2.4, 0.6, 0.6, 0.45]]) { box("steel", x - w / 2, x + w / 2, z - d / 2, z + d / 2, LOW + 0.1, LOW + 0.1 + h); }
  for (let i = 0; i < 3; i++) box("lowroof", -5.6 + i * 2.6, -5.1 + i * 2.6, 1.2, 1.7, 5.7, 5.95);

  // ---------------------------------------------------------------- lettering, plain type
  const letters = (text, w, h, ink, back) => { if (typeof document === "undefined") return null; const c = document.createElement("canvas"); c.width = 1024; c.height = Math.round(1024 * h / w); const g = c.getContext("2d"); if (back) { g.fillStyle = back; g.fillRect(0, 0, c.width, c.height); } g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle";
    const lines = text.split("\n"), px = c.height / lines.length * 0.78; g.font = "700 " + px + "px Helvetica, Arial, sans-serif"; lines.forEach((l, i) => g.fillText(l, c.width / 2, c.height * (i + 0.54) / lines.length, c.width * 0.96));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, transparent: !back, alphaTest: back ? 0 : 0.35 }); };
  const sign = (mat, w, h, x, y, z, turn) => { if (!mat) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.name = "starbucks-lettering"; m.position.set(x, y, z); m.rotation.y = turn; group.add(m); };
  sign(letters("STARBUCKS COFFEE", 7.6, 0.72, "#ffffff"), 7.6, 0.72, 1.4, 3.4, -8.09, Math.PI + 0.0138);

  // the pole sign at the corner: a leaning-back bent pole, a white panel over a red one, seen from the north and the south
  { const x = -12.5, z = -8.0; box("dark", x - 0.14, x + 0.14, z - 0.14, z + 0.14, 0, 7.4); box("dark", x - 1.65, x + 1.65, z - 0.17, z + 0.17, 7.25, 8.85); box("red", x - 1.2, x + 1.2, z - 0.13, z + 0.13, 6.35, 6.95);
    const face = letters("DRIVE\nTHRU", 1.75, 1.3, "#5d6468", "#eceae3"); for (const s of [-1, 1]) { const f = z + s * 0.18; quad("white", s > 0 ? [x - 1.55, 7.35, f] : [x + 1.55, 7.35, f], s > 0 ? [x + 1.55, 7.35, f] : [x - 1.55, 7.35, f], s > 0 ? [x + 1.55, 8.75, f] : [x - 1.55, 8.75, f], s > 0 ? [x - 1.55, 8.75, f] : [x + 1.55, 8.75, f]);
      sign(face, 1.75, 1.3, x + s * 0.62, 8.05, f + s * 0.012, s > 0 ? 0 : Math.PI);
      const cxd = x - s * 0.85, R = 0.56, yc = 8.05, fz = f + s * 0.012; for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * Math.PI, b = (i + 1) / 28 * 2 * Math.PI, P = (t) => [cxd + s * R * Math.cos(t), yc + R * Math.sin(t), fz]; tri("green", [cxd, yc, fz], P(a), P(b), [[0, 0], [1, 0], [0, 1]]); } } }

  // ---------------------------------------------------------------- the lot, from the 2025 aerial: pixels of the picture it was read in, to metres
  if (grounds) {
    const Q = (px, py) => [(px - 500) * 0.0946 - 7.1, (py - 598) * 0.0946 - 7.9], poly = (...a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(Q(a[i], a[i + 1])); return o; };
    const raised = (k, q, y = 0.17) => { flat(k, q, y); const s = q.reduce((v, [x, z], i) => { const [X, Z] = q[(i + 1) % q.length]; return v + x * Z - X * z; }, 0), r = s > 0 ? [...q].reverse() : q; r.forEach((a, i) => { const b = r[(i + 1) % r.length]; bar("curb", a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 0, y + 0.03, -0.14, 0); }); };
    // paving: the whole lot, then the walks and beds on it
    flat("asphalt", poly(655, 545, 835, 545, 838, 1000, 455, 1000, 455, 905, 480, 895, 590, 895, 640, 770, 600, 760, 640, 600), 0.078);
    flat("concrete", poly(410, 560, 655, 560, 645, 600, 500, 600, 502, 778, 590, 776, 600, 800, 560, 895, 480, 897, 480, 625, 410, 625), 0.084);
    raised("bed", poly(427, 640, 478, 640, 478, 900, 455, 905, 427, 890));                 // the trees along Stony Island Ave
    raised("bed", poly(420, 580, 485, 580, 485, 607, 420, 607), 0.35);                    // the corner planter, round the pole sign
    raised("bed", poly(560, 800, 600, 795, 612, 830, 650, 872, 640, 893, 560, 893));      // south-east of the building
    raised("bed", poly(706, 612, 690, 775, 712, 782, 690, 830, 655, 800, 640, 745, 662, 690)); // between the lane and the walk
    flat("concrete", poly(712, 600, 716, 780, 697, 778, 700, 640), 0.1); raised("bed", poly(716, 575, 764, 575, 764, 620, 716, 620)); raised("bed", poly(706, 897, 728, 897, 728, 945, 706, 945));
    const line = (x0, y0, x1, y1) => { const a = Q(x0, y0), b = Q(x1, y1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L * 0.05, (b[0] - a[0]) / L * 0.05]; flat("line", [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], 0.092); };
    for (let i = 0; i <= 5; i++) line(718, 622 + i * 29, 766, 622 + i * 29); for (let i = 0; i <= 8; i++) line(476 + i * 28, 900, 476 + i * 28, 952);
    // hedge and fence along the sidewalk
    { const a = Q(424, 640), b = Q(424, 895); box("hedge", a[0] - 0.45, a[0] + 0.35, a[1], b[1], 0.1, 1.15); const n = 11, z = (i) => a[1] + (b[1] - a[1]) * i / n; for (let i = 0; i <= n; i++) box("dark", a[0] + 0.55, a[0] + 0.62, z(i) - 0.035, z(i) + 0.035, 0.1, 1.5); for (const y of [0.45, 1.42]) box("dark", a[0] + 0.56, a[0] + 0.61, a[1], b[1], y, y + 0.05);
      for (let i = 0; i < 150; i++) { const q = a[1] + (b[1] - a[1]) * (i + 0.5) / 150; box("dark", a[0] + 0.575, a[0] + 0.595, q - 0.01, q + 0.01, 0.45, 1.42); } }
    // low shrubs in the beds
    const shrub = (px, py, r, h) => { const [x, z] = Q(px, py), N = 7; for (const [y0, y1, r0, r1] of [[0.12, h * 0.55, r * 0.8, r], [h * 0.55, h, r, r * 0.35]]) for (let i = 0; i < N; i++) { const P = (j, rr, y) => { const t = -j / N * 2 * Math.PI, w = 0.88 + 0.24 * Math.abs(Math.sin(j % N * 2.7 + px)); return [x + Math.cos(t) * rr * w, y, z + Math.sin(t) * rr * w]; }; quad("plant", P(i, r0, y0), P(i + 1, r0, y0), P(i + 1, r1, y1), P(i, r1, y1)); } { const P = []; for (let i = 0; i < N; i++) { const t = i / N * 2 * Math.PI; P.push([x + Math.cos(t) * r * 0.33, z + Math.sin(t) * r * 0.33]); } flat("plant", P, h); } };
    for (const [x, y, r, h] of [[430, 594, 0.55, 0.95], [472, 592, 0.5, 0.85], [456, 599, 0.45, 0.8], [698, 640, 0.6, 0.8], [688, 670, 0.55, 0.75], [676, 700, 0.6, 0.85], [663, 735, 0.6, 0.8], [668, 775, 0.7, 0.9], [580, 820, 0.7, 0.9], [578, 860, 0.7, 0.8], [625, 880, 0.6, 0.8], [728, 590, 0.5, 0.7], [750, 600, 0.55, 0.75], [717, 920, 0.6, 0.8]]) shrub(x, y, r, h);
    // the trash enclosure, turned as in the aerial
    { const [x, z] = Q(727, 815), t = 0.33, R = (u, v) => [x + u * Math.cos(t) - v * Math.sin(t), z + u * Math.sin(t) + v * Math.cos(t)], c = [R(-2.5, -2.3), R(-2.5, 2.3), R(2.5, 2.3), R(2.5, -2.3)]; for (let i = 0; i < 3; i++) { const L = Math.hypot(c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]); bar("masonry", c[i], c[i + 1], 0, L, 0, 2.1, -0.22, 0); bar("cap", c[i], c[i + 1], -0.03, L + 0.03, 2.1, 2.2, -0.26, 0.04); } bar("wood", c[3], c[0], 0, 5, 0.1, 2.0, -0.1, 0); }
    // the menu board on the lane, tables on the south patio, lamps in the lot
    { const [x, z] = Q(672, 765); box("dark", x - 0.1, x + 0.1, z - 1.1, z + 1.1, 0.5, 2.0); box("green", x - 0.12, x + 0.12, z - 1.1, z + 1.1, 2.0, 2.2); box("dark", x - 0.06, x + 0.06, z - 0.9, z - 0.78, 0.1, 0.5); box("dark", x - 0.06, x + 0.06, z + 0.78, z + 0.9, 0.1, 0.5); }
    for (const [px, py] of [[515, 812], [540, 845], [515, 872]]) { const [x, z] = Q(px, py); box("dark", x - 0.04, x + 0.04, z - 0.04, z + 0.04, 0.08, 0.72); box("steel", x - 0.38, x + 0.38, z - 0.38, z + 0.38, 0.72, 0.76); for (const s of [-1, 1]) { box("dark", x + s * 0.72 - 0.2, x + s * 0.72 + 0.2, z - 0.2, z + 0.2, 0.42, 0.46); box("dark", x + s * 0.9 - 0.02, x + s * 0.9 + 0.02, z - 0.2, z + 0.2, 0.08, 0.85); } }
    for (const [px, py] of [[833, 770], [717, 940]]) { const [x, z] = Q(px, py); box("dark", x - 0.07, x + 0.07, z - 0.07, z + 0.07, 0, 6.2); box("dark", x - 0.55, x + 0.1, z - 0.16, z + 0.16, 6.2, 6.32); }
  }

  // masonry units, drawn on a small canvas: 0.4 x 0.2 m, a little uneven in tone (a plain color where there is no canvas)
  let units = null; if (typeof document !== "undefined") { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.fillStyle = "#cfc6b6"; g.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { const v = 226 + Math.floor(29 * Math.abs(Math.sin(r * 12.9 + ((i + 4) % 4) * 78.2))); g.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; g.fillRect(i * 64 + (r % 2) * 32 + 1.5, r * 32 + 1.5, 61, 29); } units = new THREE.CanvasTexture(c); units.wrapS = units.wrapT = THREE.RepeatWrapping; units.repeat.set(1 / 1.6, 1 / 1.6); units.colorSpace = THREE.SRGBColorSpace; units.anisotropy = 8; }
  for (const [k, b] of Object.entries(buf)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: COLORS[k], roughness: k === "glass" ? 0.12 : k === "steel" ? 0.45 : 0.9, metalness: k === "steel" ? 0.4 : 0, map: k === "masonry" || k === "base" ? units : null })); m.name = "starbucks-" + k; m.castShadow = !["asphalt", "line", "concrete"].includes(k); m.receiveShadow = true; group.add(m);
  }
  return group;
}
