// 1229 W Concord Pl, Chicago: the office and laboratory building on the North Branch designed by Gensler for Sterling Bay,
// finished in 2023, with its river terraces, riverwalk and the end of Concord Place. An existing building, lightly aged.
//
// Measured (refs/measurements.json; concord-1229.md has the sources):
//   - the outline, from OpenStreetMap; main roof 39.9 m, mechanical level 46.2 m, its plan and the two wells, from the 2022 LiDAR;
//   - floors 4.6 m apart and the glass box's underside at 11.2 m, scaled from a photo to the LiDAR (+-0.4 m);
//   - terraces, riverwalk, overlook, turnaround, ramp and the rooftop units' places, read from the 2025 county orthophoto (+-0.5 m).
// From photos, sizes by eye: bands, window rhythm, balconies, columns, lobby, canopy, railings.
// Assumed: the levels between the terraces, column spacing, the units' heights, the ramp as the garage's and the doors as
//   loading, interiors, planting, furniture, and the aging. The full list is in the .md.
//
// About 48,800 triangles, 38 materials. y = 0 is 179.3 m NAVD88, the ground of premier-flag-stadium next door; the riverwalk is
// at -1.6 m. Concord's sidewalk is drawn at 0 (it is really up to 1.9 m higher).
//
//   scene.add(buildConcord1229({ THREE, origin: CONCORD_1229_CENTRE }));   // { grounds: false } for the building alone
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]). No textures, so no <canvas> is needed.
export const CONCORD_1229_CENTRE = [-87.658899, 41.913093];                    // the middle of the building
export const CONCORD_1229_BBOX = [-87.65984, 41.91264, -87.65802, 41.91370];   // west, south, east, north

// The building's own frame, which every number below uses: u along it from the street end to the river, v across it from
// Concord's side to the south face; turned 28.56 degrees from east. [38.97, 23.65] is u = v = 0, from -87.6600, 41.9132.
const TURN = 28.56 * Math.PI / 180, COS = Math.cos(TURN), SIN = Math.sin(TURN), BASE = [-87.66, 41.9132], CORNER = [38.97, 23.65];
const FOOTPRINT = [[6.5, 0], [101.9, 0], [103.2, 0.4], [104.2, 1.5], [104.9, 3], [104.7, 15.2], [93, 15.1], [93.1, 33.3], [92.5, 34.3], [91.7, 34.6], [87.9, 34.9],
  [2.6, 35.9], [1.2, 35.1], [0.3, 34.2], [0, 33], [0.3, 26.2], [0.9, 16.6], [6.7, 16.7], [6.7, 13.6], [4.3, 13.8], [4.2, 2.6], [5.1, 1]];
const SITE = [[-13, -22], [84, -22], [106, -20.5], [106, -0.2], [120.6, -0.2], [115.9, 25.6], [119.5, 26.8], [115.7, 38.3], [2, 38.3], [-13, 32]];

function shift(origin) {
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(BASE[0] - origin[0]) * kx + CORNER[0], (origin[1] - BASE[1]) * 111070 + CORNER[1]];
}
const ring = (pts, origin) => { const [ox, oz] = shift(origin); return [...pts, pts[0]].flatMap(([u, v]) => [ox + u * COS + v * SIN, oz - u * SIN + v * COS]); };
// The ground the model stands on, for clearing other buildings and trees
export function concord1229Site(origin = CONCORD_1229_CENTRE) { return [ring(SITE, origin)]; }
// The building itself, for the Development Map's `replaces`
// The basemap draws the long concrete seat by the turnaround as a small building, so that's hidden too
const SEAT = [[102, -18], [106.6, -18], [106.6, -3.8], [102, -3.8]];
export function concord1229BuildingFootprints(origin = CONCORD_1229_CENTRE) { return [ring(FOOTPRINT, origin), ring(SEAT, origin)]; }

export function buildConcord1229({ THREE, origin = CONCORD_1229_CENTRE, grounds = true }) {
  const root = new THREE.Group(); root.name = "concord-1229";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const turn = new THREE.Matrix4().makeRotationY(TURN);          // baked into every mesh, so bounding boxes stay tight
  let seed = 1229;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ---- materials: one per look, all matte ----
  const M = {}, mat = (name, color, o = {}) => { M[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.88, metalness: 0, ...o }); };
  mat("band", 0xeceeed); mat("bandStreak", 0xd9dbd8); mat("soffit", 0xe3e2dc); mat("joint", 0xb9bdbd);
  mat("window", 0x2f3d45); mat("windowLight", 0x43555e); mat("panel", 0x9ca2a5); mat("mullionDark", 0x23292d);
  mat("glass", 0x547984); mat("glassDeep", 0x4b6f7b); mat("glassPale", 0x5e858f); mat("spandrel", 0x6a949e); mat("line", 0xdde5e4);
  mat("slot", 0x1f2b30); mat("column", 0xeeeeea); mat("lobbyGlass", 0x8fb0b5, { transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide });
  mat("railGlass", 0xbfd6d8, { transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
  mat("warm", 0xefe3c8); mat("light", 0xfff0c4, { emissive: 0xffdf9a, emissiveIntensity: 0.6 });
  mat("mech", 0xa4aaad); mat("mechRib", 0x868d91); mat("grayWall", 0x8f9496); mat("door", 0xd5d7d3);
  mat("roof", 0xf3f2ed); mat("stain", 0xeae6db); mat("unit", 0x6f777b); mat("unitDark", 0x34393c);
  mat("concrete", 0xcbc8bf); mat("wall", 0xb7b3a9); mat("paving", 0xbdbab2); mat("street", 0xa5a39d); mat("green", 0x5fae5a);
  mat("soil", 0x5e5140); mat("shrub", 0x71884f); mat("shrubDark", 0x586f42); mat("bark", 0x65574a); mat("black", 0x1e2123); mat("wood", 0x8a6a4c);

  // ---- a triangle list per material, merged at the end ----
  const T = {}, B = { shrub: [], shrubDark: [], leaf: [], leafDark: [] };                 // (B: plants, drawn as instances)
  const tri = (m, a, b, c, na, nb, nc) => {
    const t = T[m] ||= { p: [], n: [] };
    if (!na) { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const x = e[1] * f[2] - e[2] * f[1], y = e[2] * f[0] - e[0] * f[2], z = e[0] * f[1] - e[1] * f[0], l = Math.hypot(x, y, z); if (l < 1e-9) return; na = nb = nc = [x / l, y / l, z / l]; }
    t.p.push(...a, ...b, ...c); t.n.push(...na, ...nb, ...nc);
  };
  const quad = (m, a, b, c, d) => { tri(m, a, b, c); tri(m, a, c, d); };           // counterclockwise from the side it faces
  // A polygon [[u, v], ...] at height y, facing up (or down); holes allowed
  const flat = (m, pts, y, down = false, holes = []) => {
    const V = (l) => l.map(([u, v]) => new THREE.Vector2(u, v)), all = [pts, ...holes].flat(), h = typeof y === "function" ? y : () => y;
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V(pts), holes.map(V))) {
      let [a, b, c] = [all[i], all[j], all[k]]; const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if ((area > 0) !== down) [b, c] = [c, b];                                     // (v runs south, so a positive area faces down)
      tri(m, [a[0], h(...a), a[1]], [b[0], h(...b), b[1]], [c[0], h(...c), c[1]]);
    }
  };
  const area2 = (p) => p.reduce((s, [u, v], i) => { const [a, b] = p[(i + 1) % p.length]; return s + u * b - a * v; }, 0);
  // An upright solid on a polygon: sides, a top, and a bottom if asked
  const prism = (m, pts, y0, y1, { top = m, bottom = false } = {}) => {
    const p = area2(pts) > 0 ? pts : [...pts].reverse();
    p.forEach(([a, b], i) => { const [c, d] = p[(i + 1) % p.length]; quad(m, [a, y0, b], [a, y1, b], [c, y1, d], [c, y0, d]); });
    if (top) flat(top, p, y1); if (bottom) flat(m, p, y0, true);
  };
  const box = (m, u0, u1, v0, v1, y0, y1, o) => prism(m, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y0, y1, o);
  // A box from one point to another, w wide and h tall (rails, ledges); y may differ at the ends
  const bar = (m, [a, y, b], [c, z, d], w, h) => {
    const l = Math.hypot(c - a, d - b) || 1, nu = -(d - b) / l * w / 2, nv = (c - a) / l * w / 2, P = (u, k, v, s) => [u + s * nu, k, v + s * nv];
    const A = [P(a, y, b, -1), P(a, y, b, 1), P(a, y + h, b, 1), P(a, y + h, b, -1)], B = [P(c, z, d, -1), P(c, z, d, 1), P(c, z + h, d, 1), P(c, z + h, d, -1)];
    quad(m, A[3], A[2], B[2], B[3]); quad(m, A[0], B[0], B[1], A[1]); quad(m, A[0], A[3], B[3], B[0]); quad(m, A[1], B[1], B[2], A[2]); quad(m, A[0], A[1], A[2], A[3]); quad(m, B[1], B[0], B[3], B[2]);
  };
  const tube = (m, u, v, r, y0, y1, n = 10, r1 = r, cap = m) => {
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, A = [Math.cos(a), Math.sin(a)], B = [Math.cos(b), Math.sin(b)];
      const p = [u + r * A[0], y0, v + r * A[1]], q = [u + r * B[0], y0, v + r * B[1]], s = [u + r1 * B[0], y1, v + r1 * B[1]], t = [u + r1 * A[0], y1, v + r1 * A[1]], na = [A[0], 0, A[1]], nb = [B[0], 0, B[1]];
      tri(m, p, t, s, na, na, nb); tri(m, p, s, q, na, nb, nb); if (cap) tri(cap, [u, y1, v], s, t); }
  };
  // A path [[u, v, radius], ...] with its corners rounded; every point is [u, v, smooth]. The outside is on its left:
  // east along the north side, south along the river end, west along the south side, north along the street end.
  const rounded = (pts, closed = false) => {
    const out = [], n = pts.length;
    pts.forEach(([u, v, r], i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
      if (!r || (!closed && (i === 0 || i === n - 1))) { out.push([u, v, false]); return; }
      const la = Math.hypot(a[0] - u, a[1] - v), lb = Math.hypot(b[0] - u, b[1] - v), A = [(a[0] - u) / la, (a[1] - v) / la], B = [(b[0] - u) / lb, (b[1] - v) / lb];
      const half = Math.acos(A[0] * B[0] + A[1] * B[1]) / 2, t = r / Math.tan(half), bis = [A[0] + B[0], A[1] + B[1]], bl = Math.hypot(...bis), k = r / Math.sin(half);
      const C = [u + bis[0] / bl * k, v + bis[1] / bl * k], s = Math.atan2(v + A[1] * t - C[1], u + A[0] * t - C[0]); let e = Math.atan2(v + B[1] * t - C[1], u + B[0] * t - C[0]) - s;
      if (e > Math.PI) e -= 2 * Math.PI; if (e < -Math.PI) e += 2 * Math.PI;
      const N = Math.max(4, Math.ceil(Math.abs(e) / (Math.PI / 20)));
      for (let q = 0; q <= N; q++) out.push([C[0] + r * Math.cos(s + e * q / N), C[1] + r * Math.sin(s + e * q / N), true]);
    });
    if (closed) out.push([...out[0]]); out.closed = closed; return out;
  };
  const segN = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
  // Each point's outward direction: `at` shades it, `miter` moves it
  const frames = (path) => path.map((p, i) => {
    const n = path.length, prev = i ? path[i - 1] : path.closed ? path[n - 2] : null, next = i < n - 1 ? path[i + 1] : path.closed ? path[1] : null;
    const a = prev ? segN(prev, p) : segN(p, next), b = next ? segN(p, next) : a, s = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...s), at = [s[0] / l, s[1] / l], k = 1 / Math.max(0.3, at[0] * a[0] + at[1] * a[1]);
    return { at, miter: [at[0] * k, at[1] * k] };
  });
  // Sweep a profile [[out, y], ...] (up the outside) along a path
  const sweep = (m, path, prof) => {
    const F = frames(path);
    for (let i = 0; i < path.length - 1; i++) {
      const p = path[i], q = path[i + 1]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6) continue;
      const sn = segN(p, q), np = p[2] ? F[i].at : sn, nq = q[2] ? F[i + 1].at : sn, X = (k, pt, f) => [pt[0] + f.miter[0] * k[0], k[1], pt[1] + f.miter[1] * k[0]];
      for (let j = 0; j < prof.length - 1; j++) {
        const a = prof[j], b = prof[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o = (b[1] - a[1]) / l, y = -(b[0] - a[0]) / l, N = (n) => [n[0] * o, y, n[1] * o];
        const A = X(a, p, F[i]), B = X(a, q, F[i + 1]), C = X(b, q, F[i + 1]), D = X(b, p, F[i]);
        tri(m, A, D, C, N(np), N(np), N(nq)); tri(m, A, C, B, N(np), N(nq), N(nq));
      }
    }
  };
  // Evenly spaced places along a path: cb(point, outward, distance, on a curve)
  const along = (path, pitch, cb, start = 0) => {
    let d = 0, next = start; const F = frames(path);
    for (let i = 0; i < path.length - 1; i++) {
      const p = path[i], q = path[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1e-6) continue;
      while (next <= d + l + 1e-6) { const t = (next - d) / l, arc = p[2] && q[2] && l < 1; cb([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], arc ? F[i].at : segN(p, q), next, arc); next += pitch; }
      d += l;
    }
  };
  // An upright strip on a wall: w wide, standing from `back` to `out` off the path; three faces only
  const strip = (m, [u, v], [nu, nv], w, back, out, y0, y1) => {
    const tu = -nv * w / 2, tv = nu * w / 2, P = (s, o, y) => [u + s * tu + nu * o, y, v + s * tv + nv * o];
    quad(m, P(-1, out, y0), P(-1, out, y1), P(1, out, y1), P(1, out, y0));
    if (out - back > 0.03) { quad(m, P(1, out, y0), P(1, out, y1), P(1, back, y1), P(1, back, y0)); quad(m, P(-1, back, y0), P(-1, back, y1), P(-1, out, y1), P(-1, out, y0)); }
    if (out - back > 0.3) quad(m, P(1, out, y1), P(-1, out, y1), P(-1, back, y1), P(1, back, y1));
  };

  // ================================================================ the building
  const F0 = 11.2, FH = 4.6, floor = (k) => F0 + FH * k, ROOF = 39.9, TOP = 46.2;           // k = 0 is the third floor
  const W = 88.2;                                                                          // the white half's river-end wall, behind the balconies
  const southV = (u) => 34.45 + (92.6 - u) / 92.1 * 0.95;                                   // the south face isn't quite square

  // ---- the white half (south): dark ribbon windows, gray panels, white bands ----
  const wallPath = rounded([[W, 15.3], [W, southV(W)], [0.5, 35.4, 2.4], [1.3, 16.9], [6.8, 16.9]]);
  const bandPath = rounded([[92.6, 15.3], [92.6, 34.45, 2.2], [0.5, 35.4, 2.4], [1.3, 16.9]]);
  sweep("window", wallPath, [[0.06, 5], [0.06, ROOF]]);
  const bandAt = (y0, y1, path = bandPath) => sweep("band", path, [[0, y0], [0.12, y0], [0.5, y0 + 0.4], [0.5, y1], [0.02, y1], [0.02, y0]]);
  bandAt(38.2, 40.3);
  for (let k = 0; k < 6; k++) bandAt(floor(k) - 1, floor(k) + 0.6);
  // the second floor's band: round the street end and the south side, then the shorter balcony
  bandAt(5.6, 7.2, rounded([[W - 0.1, 21], [92.6, 21, 1.8], [92.6, 34.45, 2.2], [0.5, 35.4, 2.4], [1.3, 16.9]]));
  // gray panels between the windows, and the windows' middle mullion, on the straight stretches of the south and street sides
  const south = [[87.4, southV(87.4)], [3.4, southV(3.4)]], street = [[0.63, 32.4], [1.27, 17.4]];
  for (const [y0, y1] of [...Array(7)].map((_, k) => [floor(k - 1) + 0.55, Math.min(floor(k) - 0.95, 38.25)])) {
    along(south, 4.42, (p, n, d) => { strip("panel", p, n, 1.95, 0, 0.14, y0, y1); }, 0.9);
    along(south, 4.42, (p, n, d) => { strip("mullionDark", p, n, 0.07, 0, 0.12, y0, y1); if (rnd() < 0.35) strip("windowLight", [p[0] + 0.62, p[1]], n, 1.1, 0.07, 0.085, y0 + 0.05, y1 - 0.05); }, 3.11);
    along(street, 3.7, (p, n) => strip("panel", p, n, 1.6, 0, 0.14, y0, y1), 0.6);
    along(street, 3.7, (p, n) => strip("mullionDark", p, n, 0.07, 0, 0.12, y0, y1), 2.45);
  }
  // panel joints and faint streaks on the bands' faces
  const face = rounded([[92.6, 16], [92.6, 34.45, 2.2], [0.5, 35.4, 2.4], [1.3, 17]]);
  for (let k = 0; k < 7; k++) {
    const y0 = k < 6 ? floor(k) - 0.58 : 38.62, y1 = k < 6 ? floor(k) + 0.58 : 40.28;
    along(face, 4.42, (p, n, d, arc) => { if (!arc) strip("joint", p, n, 0.04, 0.4, 0.52, y0, y1); }, 1.3);
    along(face, 2.9, (p, n, d, arc) => { if (!arc && rnd() < 0.6) { const h = (y1 - y0) * (0.45 + 0.5 * rnd()); strip("bandStreak", p, n, 0.05 + 0.09 * rnd(), 0.4, 0.545, y1 - h, y1); } }, 0.4 + rnd());
  }
  // the ground floor: gray wall on the south and street sides, windows toward the river, two pale loading doors
  const low = rounded([[W, southV(W)], [0.5, 35.4, 2.4], [1.3, 16.9], [6.8, 16.9]]);
  sweep("grayWall", low, [[0.02, -0.3], [0.12, -0.3], [0.12, 5.9]]);
  sweep("concrete", low, [[0.1, 0], [0.2, 0], [0.2, 0.7], [0.1, 0.7]]);
  along([[87.4, southV(87.4)], [52, southV(52)]], 4.42, (p, n) => { strip("window", p, n, 2.3, 0.1, 0.16, 1.1, 4.9); strip("mullionDark", p, n, 0.07, 0.1, 0.19, 1.1, 4.9); }, 3.11);
  along([[46, southV(46)], [6, southV(6)]], 13.2, (p, n) => strip("joint", p, n, 2.6, 0.1, 0.15, 2.9, 4.6), 3);            // (louvers)
  const westU = (v) => 0.5 + (35.4 - v) / 18.5 * 0.8;
  for (const v of [22, 29.2]) { strip("door", [westU(v), v], [-1, 0], 5.2, 0.1, 0.24, 0, 4.7); for (let y = 0.8; y < 4.6; y += 0.78) strip("joint", [westU(v), v], [-1, 0], 5.1, 0.1, 0.26, y, y + 0.05); }
  // the street end's slot between the halves: dark glass, full height
  tri("slot", [6.72, -0.1, 13.4], [6.72, ROOF, 17], [6.72, ROOF, 13.4]); tri("slot", [6.72, -0.1, 13.4], [6.72, -0.1, 17], [6.72, ROOF, 17]);
  for (let k = -1; k < 6; k++) box("mullionDark", 6.55, 6.8, 13.7, 16.85, floor(k), floor(k) + 0.35, { bottom: true });

  // the river end's wall behind the balconies: floor-to-ceiling glass
  const river = [[W, 15.3], [W, southV(W)]];
  along(river, 1.5, (p, n) => strip("mullionDark", p, n, 0.07, 0, 0.13, 0, 38.3), 0.75);
  along(river, 1.5, (p, n) => { if (p[1] < 33) for (let k = -2; k < 6; k++) if (rnd() < 0.4) strip("windowLight", [p[0], p[1] + 0.75], n, 1.36, 0.06, 0.085, k < -1 ? 0.3 : floor(k) + 0.1, k < -1 ? 5.4 : floor(k) + 3.5); }, 0.75);
  sweep("window", river, [[0.06, -0.3], [0.06, 5.2]]);
  strip("column", [W, 34.2], [1, 0], 0.7, 0, 0.35, 0, 38.3);
  // balcony decks, their undersides and glass rails
  const deck = rounded([[92.7, 15.2], [92.7, 34.6, 2.2], [W - 0.1, 34.6], [W - 0.1, 15.2]]).map(([u, v]) => [u, v]);
  const deck2 = rounded([[W - 0.1, 20.95], [92.65, 20.95, 1.8], [92.65, 34.6, 2.2], [W - 0.1, 34.6]]).map(([u, v]) => [u, v]);
  const rail = (path, y) => {
    sweep("railGlass", path, [[0.2, y + 0.5], [0.2, y + 1.12]]); sweep("line", path, [[0.16, y + 1.12], [0.24, y + 1.12], [0.24, y + 1.17], [0.16, y + 1.17], [0.16, y + 1.12]]);
  };
  const railPath = rounded([[92.6, 15.3], [92.6, 34.45, 2.2], [W, southV(W)]]);
  for (let k = 0; k < 6; k++) { flat("concrete", deck, floor(k)); flat("soffit", deck, floor(k) - 0.96, true); rail(railPath, floor(k)); }
  flat("soffit", deck, 38.24, true);
  flat("concrete", deck2, 6.6); flat("soffit", deck2, 5.64, true); rail(rounded([[W, 21], [92.6, 21, 1.8], [92.6, 34.45, 2.2], [W, southV(W)]]), 6.6);
  for (let k = -1; k < 6; k++) for (let i = 0; i < 3; i++) { const v = 23 + i * 4.1 + rnd(); seat(90.6, v, floor(k)); }       // tables and chairs

  // ---- the glass box (north) ----
  const gPath = rounded([[4.3, 13.9], [4.3, 0.1, 2.3], [104.8, 0.1, 2.9], [104.8, 15.2], [W - 0.3, 15.2]]);
  sweep("glass", gPath, [[0, F0], [0, 40.3]]);
  sweep("slot", [[12, 13.9], [4.3, 13.9]], [[0, F0], [0, 40.3]]);
  for (let k = 0; k < 6; k++) {
    const y = floor(k);
    sweep("spandrel", gPath, [[0.025, y + 0.2], [0.025, y + 1.05]]);
    sweep("line", gPath, [[0, y - 0.06], [0.11, y - 0.06], [0.11, y + 0.14], [0, y + 0.14]]);
    sweep("mullionDark", gPath, [[0.02, y + 1.05], [0.05, y + 1.05], [0.05, y + 1.1], [0.02, y + 1.1]]);
    along(gPath, 1.525, (p, n, d, arc) => { const r = rnd(); if (!arc && r < 0.55) strip(r < 0.3 ? "glassDeep" : "glassPale", p, n, 1.4, 0, 0.025, y + 1.13, y + 4.5); }, 0.76 + 1.525 * 2);
  }
  sweep("spandrel", gPath, [[0.025, 39], [0.025, 40.2]]);
  sweep("line", gPath, [[0, 38.74], [0.11, 38.74], [0.11, 38.94], [0, 38.94]]);
  sweep("line", gPath, [[-0.35, 40.1], [0.12, 40.1], [0.12, 40.4], [-0.35, 40.4], [-0.35, 39.8]]);
  along(gPath, 1.525, (p, n, d) => { const main = Math.round(d / 1.525) % 2 === 0; strip(main ? "line" : "mullionDark", p, n, main ? 0.09 : 0.05, 0, main ? 0.09 : 0.055, F0, 40.1); }, 0);
  // its underside and the pale edge round it
  flat("soffit", rounded([[4.3, 0.1, 2.3], [104.8, 0.1, 2.9], [104.8, 15.2], [4.3, 15.2]], true).slice(0, -1).map(([u, v]) => [u, v]), F0 - 0.3, true);
  sweep("column", gPath, [[-0.02, F0 - 0.3], [0.06, F0 - 0.3], [0.06, F0 - 0.05], [-0.02, F0 - 0.05]]);
  for (const v of [4, 8, 12]) for (let u = 93; u < 104; u += 3) tube("light", u, v, 0.14, F0 - 0.31, F0 - 0.31, 6), flat("light", [[u - 0.14, v - 0.14], [u + 0.14, v - 0.14], [u + 0.14, v + 0.14], [u - 0.14, v + 0.14]], F0 - 0.33, true);

  // ---- the lobby and columns under it ----
  const COLS = [102.4]; for (let u = 87.4; u > 5; u -= 9.45) COLS.push(u);
  for (const u of COLS) { box("column", u - 0.5, u + 0.5, 0.25, 1.25, -0.1, F0 - 0.28); for (const y of [3.7, 7.4]) sweep("joint", rounded([[u - 0.5, 0.25], [u + 0.5, 0.25], [u + 0.5, 1.25], [u - 0.5, 1.25]], true), [[0, y], [0.02, y], [0.02, y + 0.04], [0, y + 0.04]]); }
  box("column", 101.9, 102.9, 13.6, 14.6, -0.1, F0 - 0.28); box("column", 93.4, 94.4, 13.6, 14.6, -0.1, F0 - 0.28); box("column", 5.6, 6.6, 12.4, 13.3, 2.3, F0 - 0.28);
  const lobby = rounded([[43, 1.75], [92, 1.75, 4], [92, 15.2], [W, 15.2]]);
  sweep("lobbyGlass", lobby, [[0, 0.1], [0, F0 - 0.3]]);
  along(lobby, 1.5, (p, n) => strip("mullionDark", p, n, 0.06, -0.06, 0.08, 0, F0 - 0.3), 0.75);
  for (const y of [0, 5.3, F0 - 0.46]) sweep("mullionDark", lobby, [[-0.05, y], [0.06, y], [0.06, y + 0.14], [-0.05, y + 0.14], [-0.05, y]]);
  // inside: a pale floor, a warm wall, the ring light and the white stair
  flat("paving", [[43, 1.8], [88, 1.8], [91.9, 5.7], [91.9, 15.1], [43, 15.1]], 0.12);
  quad("warm", [82, 0.1, 8.5], [43, 0.1, 8.5], [43, F0 - 0.3, 8.5], [82, F0 - 0.3, 8.5]); quad("warm", [82, 0.1, 15.1], [82, 0.1, 8.5], [82, F0 - 0.3, 8.5], [82, F0 - 0.3, 15.1]);
  for (let u = 46; u < 82; u += 3) box("light", u, u + 0.12, 2.6, 8.2, F0 - 0.5, F0 - 0.34, { bottom: true });
  { const n = 28, at = (r, a) => [87 + r * Math.cos(a), 6.5 + r * Math.sin(a)]; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; prism("light", [at(1.9, a), at(1.9, b), at(1.65, b), at(1.65, a)], 8.8, 9.05, { bottom: true }); } }
  bar("column", [84, 0.2, 4.2], [70, 5.2, 4.2], 1.6, 0.9); box("column", 62, 70.1, 3.2, 8.4, 5.2, 5.7, { bottom: true });
  for (const [u, v] of [[86, 3.8], [79, 3], [66, 3], [57, 3.2], [89.5, 11]]) { tube("column", u, v, 0.35, 0.12, 0.8, 10, 0.42); blob("shrub", u, 1.35, v, 0.6, 0.75); }
  // the street-end half of the ground floor: dark glass between gray piers
  sweep("window", [[7.2, 13.6], [7.2, 1.75], [43, 1.75]], [[0, -0.1], [0, F0 - 0.3]]);
  along([[7.2, 1.75], [43, 1.75]], 1.5, (p, n) => strip("mullionDark", p, n, 0.06, 0, 0.09, 0, F0 - 0.3), 0.75);
  sweep("mullionDark", [[7.2, 13.6], [7.2, 1.75], [43, 1.75]], [[0, 5.3], [0.07, 5.3], [0.07, 5.45], [0, 5.45]]);
  sweep("grayWall", [[7.2, 13.6], [7.2, 1.75], [19, 1.75]], [[0, -0.1], [0.12, -0.1], [0.12, 5.2], [0, 5.2]]);
  quad("grayWall", [7.1, 2.3, 17], [7.1, 2.3, 13.3], [7.1, 6.6, 13.3], [7.1, 6.6, 17]); 
  // the main entrance: a long thin white canopy over glass doors
  { const c = rounded([[45.6, -2.7, 0.9], [64.4, -2.7, 0.9], [64.4, 1.7], [45.6, 1.7]], true); const q = c.slice(0, -1).map(([u, v]) => [u, v]);
    sweep("band", c, [[-0.3, 4.05], [0, 4.16], [0, 4.42], [-0.05, 4.42]]); flat("band", q, 4.42); flat("soffit", rounded([[45.9, -2.4, 0.6], [64.1, -2.4, 0.6], [64.1, 1.7], [45.9, 1.7]], true).slice(0, -1).map(([u, v]) => [u, v]), 4.05, true);
    for (let u = 47.5; u < 64; u += 3.2) flat("light", [[u, -1.2], [u + 0.25, -1.2], [u + 0.25, -0.95], [u, -0.95]], 4.02, true); }
  box("mullionDark", 51.6, 58.4, 1.35, 1.85, 3, 3.2, { bottom: true });
  for (let i = 0; i <= 4; i++) box("line", 51.6 + i * 1.7 - 0.05, 51.6 + i * 1.7 + 0.05, 1.35, 1.75, 0, 3);
  for (let i = 0; i < 4; i++) { const u = 51.65 + i * 1.7; quad("windowLight", [u + 1.6, 0.1, 1.5], [u, 0.1, 1.5], [u, 3, 1.5], [u + 1.6, 3, 1.5]); box("line", u + (i % 2 ? 0.15 : 1.4), u + (i % 2 ? 0.2 : 1.45), 1.38, 1.44, 0.8, 1.9); }

  // ---- the roofs ----
  { const r = rounded([[4.5, 0.3, 2.2], [104.6, 0.3, 2.8], [104.6, 15], [92.7, 15], [92.7, 34.5, 2.2], [0.6, 35.3, 2.4], [1.4, 17.0], [6.9, 17.0], [6.9, 13.8], [4.5, 13.8]], true).slice(0, -1); flat("roof", r.map(([u, v]) => [u, v]), ROOF); }
  // gray paver strips inside the parapets
  for (const p of [[[90.5, 1.6], [103.2, 1.6], [103.2, 13.6]], [[91.3, 16.5], [91.3, 33], [89.8, 33.2]], [[5.9, 12.5], [5.9, 2.4]], [[2.4, 33], [3, 18.6], [6.2, 18.6]]]) for (let i = 0; i < p.length - 1; i++) bar("joint", [p[i][0], ROOF, p[i][1]], [p[i + 1][0], ROOF, p[i + 1][1]], 0.6, 0.05);
  // the mechanical level: ribbed gray metal, set back; its roof, and two open wells
  const mech = rounded([[8, 3, 2.8], [88, 3, 0.8], [88, 33, 0.8], [8, 33.4, 3]], true);
  const RIM = TOP + 0.5, gap = (u, v) => (v < 3.1 && u > 27 && u < 41) || (u > 87.9 && v > 14 && v < 24) || (v > 32.8 && ((u > 58.5 && u < 63) || (u > 80 && u < 84)));   // the open grilles
  sweep("mech", mech, [[0, ROOF - 0.05], [0, ROOF + 0.9]]);
  // the wall above the curb, in short lengths, left open at the grilles
  { let run = []; const F = frames(mech), flush = () => { if (run.length > 1) { sweep("mech", run, [[0, ROOF + 0.9], [0, TOP - 0.7]]); sweep("mechRib", [...run].reverse(), [[0.25, ROOF + 0.9], [0.25, TOP - 0.7]]); } run = []; };
    for (let i = 0; i < mech.length - 1; i++) {
      const p = mech[i], q = mech[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / 1)); if (l < 1e-6) continue; if (!run.length) run.push(p);
      for (let k = 0; k < n; k++) { const a = [p[0] + (q[0] - p[0]) * (k + 0.5) / n, p[1] + (q[1] - p[1]) * (k + 0.5) / n], e = k === n - 1 ? q : [p[0] + (q[0] - p[0]) * (k + 1) / n, p[1] + (q[1] - p[1]) * (k + 1) / n, false];
        if (gap(...a)) { flush(); run = [e]; } else { if (run.length > 1 && l > 1.5 && k > 0 && k < n - 1 && !run[run.length - 1][2]) run[run.length - 1] = e; else run.push(e); } }
    } flush(); }
  along(mech, 0.62, (p, n, d) => { const tone = Math.floor(d / 1.86) % 2; if (gap(...p)) strip("mechRib", p, n, 0.1, -0.12, 0.06, ROOF + 0.9, TOP - 0.7); else strip(tone ? "mechRib" : "mech", p, n, tone ? 0.4 : 0.16, 0, tone ? 0.09 : 0.13, ROOF + 0.3, TOP - 0.7); });
  for (const y of [42.2, 44]) for (const [a, b] of [[[27, 3.1], [41, 3.1]], [[87.9, 14], [87.9, 24]], [[58.5, 32.95], [63, 32.95]], [[80, 32.95], [84, 32.95]]]) bar("mechRib", [a[0], y, a[1]], [b[0], y, b[1]], 0.1, 0.12);
  sweep("band", mech, [[-0.35, TOP - 0.7], [0.12, TOP - 0.7], [0.38, TOP - 0.45], [0.38, RIM], [-0.35, RIM], [-0.35, TOP - 0.7]]);
  {
    const body = [[26, 13], [42, 13], [42, 3.2], [87.8, 3.2], [87.8, 11], [70, 11], [70, 22.5], [58, 22.5], [58, 33], [28.5, 33], [28.5, 22.5], [26, 22.5]]; flat("roof", body, TOP);
    // the wells' walls, under a white curb
    for (const l of [[[28.5, 33.1], [28.5, 22.5], [26, 22.5], [26, 13], [42, 13], [42, 3.2]], [[87.8, 11], [70, 11], [70, 22.5], [58, 22.5], [58, 33]]]) {
      sweep("mech", l, [[0, ROOF], [0, TOP]]); sweep("band", l, [[-0.3, TOP], [0.06, TOP - 0.12], [0.06, TOP + 0.28], [-0.3, TOP + 0.28], [-0.3, TOP]]); along(l, 1.2, (p, n) => strip("mechRib", p, n, 0.12, 0, 0.06, ROOF, TOP - 0.15), 0.6); } }
  // rooftop units: stained air handlers, fan decks, exhaust stacks
  const legs = (u0, u1, v0, v1, y) => { for (const u of [u0 + 0.2, u1 - 0.2]) for (const v of [v0 + 0.2, v1 - 0.2]) box("unitDark", u - 0.08, u + 0.08, v - 0.08, v + 0.08, ROOF, y); };
  const handler = (u0, u1, v0, v1, h) => { box("roof", u0, u1, v0, v1, ROOF, ROOF + h); for (let i = 0; i < 3; i++) stain(u0 + (u1 - u0) * (0.25 + 0.25 * i), v0 + (v1 - v0) * (0.35 + 0.3 * rnd()), 0.9 + rnd(), 1.6 + rnd(), ROOF + h, Math.PI / 2);
    for (let v = v0 + 1; v < v1; v += 1.8) box("joint", u0 - 0.04, u1 + 0.04, v, v + 0.06, ROOF + 0.1, ROOF + h - 0.2); };
  const fan = (u, v, r, y) => { tube("unit", u, v, r, y, y + 0.55, 18, r, null); tube("unit", u, v, r - 0.08, y + 0.55, y, 18, r - 0.08, null); flat("unitDark", [...Array(18)].map((_, i) => [u + (r - 0.02) * Math.cos(i * Math.PI / 9), v + (r - 0.02) * Math.sin(i * Math.PI / 9)]), y + 0.1);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + r, c = Math.cos(a), s = Math.sin(a); quad("joint", [u + 0.2 * c, y + 0.22, v + 0.2 * s], [u + (r - 0.15) * Math.cos(a + 0.2), y + 0.16, v + (r - 0.15) * Math.sin(a + 0.2)], [u + (r - 0.15) * Math.cos(a - 0.2), y + 0.34, v + (r - 0.15) * Math.sin(a - 0.2)], [u + 0.2 * Math.cos(a - 1), y + 0.26, v + 0.2 * Math.sin(a - 1)]); } tube("unit", u, v, 0.28, y + 0.1, y + 0.45, 8); };
  legs(10.2, 27.6, 25.8, 32.4, 41.6); box("unit", 10.2, 27.6, 25.8, 32.4, 41.5, 44.3, { bottom: true }); for (const u of [12.4, 16.6, 21, 25.3]) fan(u, 29.1, 1.75, 44.3);
  for (let u = 10.9; u < 27.5; u += 0.7) box("unitDark", u, u + 0.35, 25.74, 32.46, 41.9, 43.9);
  handler(14.6, 24.2, 13.2, 20.8, 3.4); box("unit", 20.8, 27.4, 5.2, 10.6, ROOF, 42.4); box("unitDark", 28.6, 38.6, 4.6, 10.4, ROOF, 41.1); for (let u = 29.2; u < 38.4; u += 0.9) box("unit", u, u + 0.45, 4.8, 10.2, 41.1, 41.2);
  box("unit", 13.6, 19.8, 4.8, 11, ROOF, 41.2); for (const [u, v] of [[15.2, 6.4], [18.2, 6.4], [15.2, 9.4], [18.2, 9.4]]) { tube("unit", u, v, 0.85, 41.2, 43.2, 14, 0.62); tube("unit", u, v, 0.62, 43.2, 46.6, 14, 0.55, "unitDark"); }
  handler(71.2, 79.8, 12.8, 21.6, 3.4); box("unitDark", 59.4, 68.6, 23.8, 30.2, ROOF, 41.1); for (let u = 60; u < 68.4; u += 0.9) box("unit", u, u + 0.45, 24, 30, 41.1, 41.2);
  box("unit", 69.4, 75, 24.6, 28.4, ROOF, 42.2); box("unit", 75.6, 82, 23.8, 30.2, ROOF, 41.2); for (const [u, v] of [[77.2, 25.4], [80.2, 25.4], [77.2, 28.4], [80.2, 28.4]]) { tube("unit", u, v, 0.85, 41.2, 43.2, 14, 0.62); tube("unit", u, v, 0.62, 43.2, 46.6, 14, 0.55, "unitDark"); }
  // on the mechanical roof: goosenecks, vents, hatches, stains
  for (const u of [75.4, 77.2, 79.2, 81, 83]) for (const v of [5, 7.2]) if (rnd() < 0.85) { tube("unit", u, v, 0.16, TOP, TOP + 0.9, 8); bar("unit", [u, TOP + 0.8, v], [u + 0.6, TOP + 0.62, v + 0.25], 0.3, 0.26); }
  for (const [u, v] of [[44.6, 13.4], [58.6, 17], [59.2, 19.4], [36, 27.2], [44, 27.2]]) { tube("unit", u, v, 0.42, TOP, TOP + 0.9, 12); tube("unitDark", u, v, 0.6, TOP + 0.9, TOP + 1.2, 12, 0.45); }
  for (const [u, v, w] of [[53, 26.5, 1.6], [48, 7.5, 1.2], [38.4, 15.6, 0.9], [65, 6, 1]]) { box("joint", u, u + w, v, v + w * 0.8, TOP, TOP + 0.45); box("unit", u - 0.05, u + w + 0.05, v - 0.05, v + w * 0.8 + 0.05, TOP + 0.45, TOP + 0.52); }
  for (const [u, v, a, b] of [[34, 18, 5, 0.35], [46, 21, 7, 0.4], [54, 9, 6, 0.5], [40, 24, 4, 0.8], [66, 14, 0.5, 4], [50, 16, 2, 1.1], [61, 6, 4, 0.4], [80, 9, 4, 0.5], [33, 29, 2.4, 0.9], [51, 30, 5, 0.35]]) stain(u, v, a, b, TOP, rnd() * 0.5);
  for (const [u, v, a, b] of [[97, 6, 3, 0.8], [100, 11, 1.2, 2], [94.5, 12, 1.4, 0.6], [90.2, 24, 0.5, 4], [4.6, 26, 0.8, 3], [40, 1.6, 6, 0.3]]) stain(u, v, a, b, ROOF, 0);

  // ================================================================ the grounds
  if (grounds) {
    const RW = -1.6, MID = -0.8, G = 0.04;
    // Concord Place, its sidewalks and the turnaround (all on y = 0)
    const circle = []; for (let i = 0; i <= 30; i++) { const a = -2.05 + i / 30 * 4.0; circle.push([93.8 + 9.3 * Math.cos(a), -10.6 + 9.3 * Math.sin(a)]); }
    flat("street", [[-12, -17], [82, -17], [86, -17.6], ...circle, [88, -4.2], [84, -5.6], [-12, -5.6]], G);
    flat("concrete", [[-12, -21.5], [82, -21.5], [82, -17.15], [-12, -17.15]], G + 0.08); box("wall", -12, 82, -17.15, -17, 0, G + 0.08);
    flat("concrete", [[-12, -5.45], [84, -5.45], [88, -4.05], [90.5, -2], [94, -1.1], [98, -2.2], [100, -3.6], [107, 0], [107, 2.9], [W, 2.9], [7, 2.9], [7, 1.8], [-3.6, 1.8], [-3.6, -1.2], [-12, -1.2]], G + 0.08);
    box("wall", -12, 84, -5.6, -5.45, 0, G + 0.08);
    flat("green", [[60, -4.9], [83, -4.9], [87.4, -3.4], [86.6, -2.6], [82.4, -3.7], [60, -3.7]], G + 0.11);
    for (let v = -15; v < -6.4; v += 1.7) flat("line", [[80, v], [82.2, v], [82.2, v + 0.8], [80, v + 0.8]], G + 0.03);
    const bed = (u0, u1, v0, v1) => { box("wall", u0, u1, v0, v1, 0, G + 0.2); flat("soil", [[u0 + 0.12, v0 + 0.12], [u1 - 0.12, v0 + 0.12], [u1 - 0.12, v1 - 0.12], [u0 + 0.12, v1 - 0.12]], G + 0.23); };
    for (const [a, b] of [[-8, 2.4], [7, 17.5], [22, 32.6], [38, 48]]) { bed(a, b, -5.1, -3.7); for (let u = a + 1.3; u < b - 0.6; u += 4) tree(u, -4.4, G + 0.2, 4.6 + 1.6 * rnd()); for (let u = a + 0.7; u < b - 0.5; u += 1.15) blob(rnd() < 0.5 ? "shrub" : "shrubDark", u, G + 0.4, -4.4 + 0.3 * (rnd() - 0.5), 0.5, 0.32); }
    bed(10, 69, -19, -17.6); for (let u = 13; u < 68; u += 9) tree(u, -18.3, G + 0.2, 4 + 1.5 * rnd()); for (let u = 11; u < 68.5; u += 1.6) blob(rnd() < 0.5 ? "shrub" : "shrubDark", u, G + 0.36, -18.3 + 0.3 * (rnd() - 0.5), 0.6, 0.28);
    for (const u of [26, 56, 86]) lamp(u, u > 80 ? -2.6 : -5.2, 1); for (const u of [40, 76]) lamp(u, -17.4, -1);
    for (let u = 46; u < 60; u += 2.4) tube("black", u, -3.2, 0.09, G, 1.05, 8);
    box("wall", 103.6, 105, -16.5, -5.2, 0, 0.55);                                                              // the long concrete seat
    for (let i = 0; i < 9; i++) blob(rnd() < 0.5 ? "shrub" : "shrubDark", 101 + 0.55 * i, 0.2, -1.6 + 0.12 * i, 0.55, 0.35);
    // the walk along the south side, and the street end's aprons
    flat("concrete", [[-3, 35.95], [0.4, 35.95], [2.6, 36.1], [W, 35.1], [W, 37.7], [2, 38.1], [-3, 36.4]], G + 0.05);
    flat("concrete", [[-10.4, 18.8], [1.3, 18.8], [0.4, 35.95], [-3, 35.95], [-10.4, 31.6]], G);
    flat("street", [[-12.5, -1.2], [-8.4, -1.2], [-8.4, 4.9], [-8.6, 4.9], [-8.6, 13.2], [-10.4, 13.2], [-10.4, 31.6], [-12.5, 30.5]], G);
    for (const v of [24.9, 32.6]) bar("joint", [-9.8, G, v], [0, G, v], 0.12, 0.03);
    // the sunken ramp to the garage door, under a low concrete deck
    const down = (u) => u < -8.6 ? G : G - (u + 8.6) / 9.6 * 1.45;
    flat("street", [[-8.6, 5.5], [1, 5.5], [1, 12.9], [-8.6, 12.9]], (u) => down(u));
    box("wall", -8.6, 1, 5.1, 5.5, -1.6, 0.95); box("wall", -8.6, 1, 12.9, 13.3, -1.6, 0.95);
    box("wall", 1, 7.15, 1.9, 13.5, -1.6, 2.4, { top: "concrete" }); strip("unitDark", [1, 9.2], [-1, 0], 6.4, 0, 0.05, -1.4, 1.75); for (let y = -1; y < 1.7; y += 0.45) strip("unit", [1, 9.2], [-1, 0], 6.3, 0, 0.08, y, y + 0.05);
    railing([[1.2, 13.3], [1.2, 2.1], [7, 2.1]], 2.4, "joint");
    flat("concrete", [[1.1, 13.5], [7.1, 13.5], [7.1, 17], [1.1, 17]], G);                                        // the floor of the slot
    // beside it: a stair down along the sidewalk, a sunken planted bed, and the raised bed by the doors
    for (let i = 0; i < 6; i++) box("concrete", -3.6 + i * 0.33, i < 5 ? -3.27 + i * 0.33 : 1, 2.2, 3.6, -1.6, G - 0.17 * (i + 1)); 
    box("wall", -3.6, 1, 1.8, 2.2, -1.6, 0.95); box("wall", -3.6, 1, 3.6, 5.1, -1.6, G + 0.05); strip("door", [1, 2.9], [-1, 0], 1, 0, 0.05, -0.98, 1.2);
    box("wall", -8.4, -3.6, -1.2, 4.9, -0.5, G + 0.2); flat("soil", [[-8.1, -0.9], [-3.9, -0.9], [-3.9, 4.6], [-8.1, 4.6]], G + 0.23);
    box("wall", -10.4, 1.1, 13.3, 18.8, -0.5, G + 0.16); flat("soil", [[-10.1, 13.6], [-0.9, 13.6], [-0.9, 18.5], [-10.1, 18.5]], G + 0.19);
    for (let i = 0; i < 30; i++) { const a = i < 12; blob(rnd() < 0.5 ? "shrub" : "shrubDark", a ? -7.6 + 3.3 * rnd() : -9.6 + 8.2 * rnd(), G + 0.4, a ? -0.4 + 4.5 * rnd() : 14 + 4 * rnd(), 0.45 + 0.3 * rnd(), 0.45); }
    tree(-6, 1.8, G + 0.2, 4.4); tree(-6.6, 16, G + 0.2, 4.8); tree(-3.4, 16.4, G + 0.2, 4.1);

    // ---- the river end: plaza, planters, stairs, riverwalk ----
    prism("wall", [[W, 2.9], [107.1, 2.9], [106, 14.8], [101.8, 14.8], [101.8, 18.8], [100.7, 18.8], [101.6, 36], [101.6, 37.7], [W, 37.7]], -1.7, G, { top: "concrete" });
    box("wall", 100, 107, 0.25, 2.9, -1.7, G, { top: false });
    prism("wall", [[108.65, 0.25], [111.6, 0.25], [111.6, 2.95], [110, 14.8], [108, 14.8], [108.65, 2.95]], -1.75, MID, { top: "concrete" });
    prism("wall", [[103.4, 14.8], [109.8, 14.8], [109.8, 18.8], [106.3, 18.8], [105.4, 37.7], [101.6, 37.7], [101.6, 36], [102.2, 36], [103.5, 18.8], [103.4, 18.8]], -1.75, MID, { top: "concrete" });
    const steps = (u0, v0, v1, y0) => { for (let i = 0; i < 5; i++) { const y = y0 - 0.16 * (i + 1) + 0.0; if (i < 4) box("concrete", u0 + i * 0.4, u0 + (i + 1) * 0.4 + (i === 3 ? 0.04 : 0), v0 - 0.03, v1 + 0.03, y0 - 0.95, y); } };
    steps(101.8, 14.8, 18.8, G); steps(109.8, 14.8, 18.8, MID); steps(107.05, 0.25, 2.9, G); steps(111.6, 0.25, 2.9, MID);
    for (const v of [15.1, 16.8, 18.5]) { handrail([101.6, G, v], [103.5, MID, v]); handrail([109.6, MID, v], [111.5, RW, v]); }
    handrail([106.9, G, 2.7], [108.8, MID, 2.7]); handrail([111.4, MID, 2.7], [113.4, RW, 2.7]);
    // stepped planters: [outline, top]; concrete walls with soil inside
    const beds = [[[[107.15, 2.95], [108.65, 2.95], [108, 14.8], [106, 14.8]], 0.5], [[[111.6, 2.95], [113.4, 2.95], [111, 14.8], [110, 14.8]], -0.3], [[[113.4, 2.95], [115.1, 2.95], [112, 14.8], [111, 14.8]], -0.95],
      [[[100.7, 18.8], [103.5, 18.8], [102.2, 36], [101.6, 36]], 0.5], [[[106.3, 18.8], [108.7, 18.8], [105.9, 36.8], [105.45, 36.8]], -0.3], [[[108.7, 18.8], [110.95, 18.8], [106.15, 36.8], [105.9, 36.8]], -0.95], [[[95, 19], [97.8, 19], [97.8, 21.5], [95, 21.5]], 0.5]];
    for (const [p, y] of beds) {
      const [a, b, c, d] = p, mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], at = (s, t) => mix(mix(a, b, s), mix(d, c, s), t);
      prism("wall", p, y > 0 ? -1.7 : -1.75, y, { top: "concrete" });
      const wd = b[0] - a[0], we = c[0] - d[0], len = d[1] - a[1], i0 = 0.22 / wd, i1 = Math.min(0.4, 0.2 / we), end = we < 0.8 ? 0.8 : 1 - 0.25 / len, st = 0.25 / len;
      flat("soil", [at(i0, st), at(1 - i0, st), at(1 - (i0 + (i1 - i0) * end), end), at(i0 + (i1 - i0) * end, end)], y + 0.03);
      const n = Math.round((wd + we) / 2 * len * 0.95); for (let i = 0; i < n; i++) { const t = st + (end - st) * (i + rnd()) / n, m = 0.32 / (wd + (we - wd) * t); if (m > 0.45) continue; const q = at(m + (1 - 2 * m) * rnd(), t), r = 0.32 + 0.3 * rnd(); blob(rnd() < 0.55 ? "shrub" : "shrubDark", q[0], y + r * 0.4, q[1], r, r * 0.85); }
      for (const t of len < 4 ? [0.5] : len < 13 ? [0.2, 0.62] : [0.1, 0.36, 0.58]) if (rnd() < 0.85) { const q = at(0.5, t); tree(q[0], q[1], y, 3.4 + 1.8 * rnd()); }
    }
    // patio tables on the plaza
    for (const v of [24, 27.2, 30.4, 33.6]) for (const u of [95.4, 98.2]) seat(u, v, G);
    // the riverwalk: a deck at -1.6 m with a concrete edge beam; refs/river-edge.json has its outer edge
    const EDGE = [[120.6, 0], [115.7, 25.7], [119.4, 26.9], [115.7, 38.2], [105.6, 37.9]];
    flat("paving", [[113, 0.25], [120.4, 0.25], [115.45, 25.8], [119.15, 27.05], [115.6, 38], [105.6, 37.7], [105.4, 37.7], [105.45, 36.8], [106.15, 36.8], [110.95, 18.8], [111.2, 18.8], [111.2, 14.8], [112, 14.8], [115.1, 2.95], [113, 2.95]], RW);
    { const p = EDGE.map(([u, v]) => [u, v, false]); sweep("concrete", p, [[-0.4, -2.05], [0, -2.05], [0, RW + 0.12], [-0.4, RW + 0.12], [-0.4, RW - 0.02]]); 
      const wallTop = (u0, v0, u1, v1, y) => prism("wall", [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], -1.75, y, { top: "concrete" });
      wallTop(107, 0, 118.6, 0.25, 0.1); wallTop(118.6, 0, 120.55, 0.25, -0.75);
      wallTop(W, 37.7, 107, 38, 0.5); wallTop(107, 37.7, 110.5, 38, -0.4); }
    railing([[120.35, 0.4], [115.45, 25.75], [119.15, 26.95], [115.55, 38], [110.6, 37.85]], RW + 0.12, "black");
    railing([[107.2, 0.12], [118.5, 0.12]], 0.1, "joint"); railing([[W + 1, 37.85], [106.8, 37.85]], 0.5, "black");
    // benches on the overlook and along the walk, facing the water
    const bench = (u, v, y) => { const d = [-0.31, 0.95]; for (let i = 0; i < 3; i++) { const o = -0.22 + i * 0.2; bar("wood", [u + o - d[0] * 0.95, y + 0.42, v - d[1] * 0.95], [u + o + d[0] * 0.95, y + 0.42, v + d[1] * 0.95], 0.16, 0.05); }
      for (const y1 of [0.62, 0.8]) bar("wood", [u - 0.36 - d[0] * 0.95, y + y1, v - d[1] * 0.95], [u - 0.36 + d[0] * 0.95, y + y1, v + d[1] * 0.95], 0.05, 0.13); for (const s of [-0.8, 0.8]) { bar("black", [u - 0.36 + d[0] * s, y, v + d[1] * s], [u + 0.25 + d[0] * s, y, v + d[1] * s], 0.06, 0.42); bar("black", [u - 0.4 + d[0] * s, y, v + d[1] * s], [u - 0.36 + d[0] * s, y, v + d[1] * s], 0.06, 0.92); } };
    bench(115.6, 29.6, RW); bench(114.6, 33.1, RW); bench(114.9, 9, RW); bench(112.7, 20.5, RW);
    for (const [u, v] of [[114.6, 6], [112, 15.4 + 5], [108.6, 33]]) { tube("black", u + 0.2, v, 0.07, RW, RW + 3.9, 8); tube("black", u + 0.2, v, 0.16, RW + 3.9, RW + 4.4, 10, 0.2); }
  }

  // ---- small parts ----
  function stain(u, v, a, b, y, rot) {   // an irregular pale patch, 2.5 cm over the roof
    const p = []; for (let i = 0; i < 12; i++) { const t = i / 12 * 2 * Math.PI, r = 0.7 + 0.45 * rnd(), x = a * r * Math.cos(t), z = b * r * Math.sin(t); p.push([u + x * Math.cos(rot) - z * Math.sin(rot), v + x * Math.sin(rot) + z * Math.cos(rot)]); } flat("stain", p, y + 0.025);
  }
  function seat(u, v, y) {   // a small table and two chairs
    tube("unitDark", u, v, 0.05, y, y + 0.72, 5, 0.05, null); tube("door", u, v, 0.42, y + 0.72, y + 0.76, 10);
    for (const s of [-1, 1]) { box("wood", u - 0.2, u + 0.2, v + s * 0.75 - 0.2, v + s * 0.75 + 0.2, y + 0.05, y + 0.45); box("wood", u - 0.2, u + 0.2, v + s * 0.95 - 0.03, v + s * 0.95 + 0.03, y + 0.45, y + 0.85); }
  }
  function blob(m, u, y, v, r, h) {   // a lumpy, soft-shaded plant
    B[m].push([u, y, v, r * (0.9 + 0.25 * rnd()), h * (0.9 + 0.25 * rnd()), rnd() * 6.28]);
  }
  function tree(u, v, y, h) {   // a small multi-stem tree
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + rnd(), r = 0.16 * h; limb([u, y, v], [u + r * Math.cos(a), y + h * 0.66, v + r * Math.sin(a)], 0.055); }
    for (let i = 0; i < 12; i++) {   // a loose crown: many small clumps, wider low down
      const t = i / 11, a = i * 2.4 + rnd(), r = h * (0.27 - 0.2 * t) * (0.55 + 0.6 * rnd()), k = h * (0.1 + 0.045 * rnd());
      blob(rnd() < 0.5 ? "leaf" : "leafDark", u + r * Math.cos(a), y + h * (0.48 + 0.46 * t), v + r * Math.sin(a), k, k * 0.85);
    }
  }
  function limb(a, b, r) {
    for (let i = 0; i < 5; i++) { const s = i / 5 * 6.2832, t = (i + 1) / 5 * 6.2832, P = (p, k, q) => [p[0] + q * Math.cos(k), p[1], p[2] + q * Math.sin(k)]; quad("bark", P(a, s, r), P(b, s, r * 0.5), P(b, t, r * 0.5), P(a, t, r)); }
  }
  function lamp(u, v, s) {   // a gray cobra-head street light, its arm over the street (s = 1 on the south sidewalk)
    tube("unit", u, v, 0.1, 0, 8.4, 8, 0.06); bar("unit", [u, 8.3, v], [u, 8.9, v - s * 1.1], 0.08, 0.08); bar("unit", [u, 8.9, v - s * 1.1], [u, 8.95, v - s * 2.4], 0.08, 0.08); box("unit", u - 0.14, u + 0.14, v - s * 2.75 - 0.4, v - s * 2.75 + 0.4, 8.88, 9.02, { bottom: true });
  }
  function handrail(a, b) { bar("joint", [a[0], a[1] + 0.9, a[2]], [b[0], b[1] + 0.9, b[2]], 0.05, 0.05); for (const p of [a, b]) tube("joint", p[0], p[2], 0.03, p[1], p[1] + 0.92, 5); }
  function railing(pts, y, m) {   // posts, a top rail and thin lines between
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.55));
      for (const [h, w] of [[1.02, 0.09], [0.12, 0.04], [0.34, 0.025], [0.56, 0.025], [0.78, 0.025]]) bar(m, [a[0], y + h, a[1]], [b[0], y + h, b[1]], w, w > 0.05 ? 0.06 : w);
      for (let k = i ? 1 : 0; k <= n; k++) { const u = a[0] + (b[0] - a[0]) * k / n, v = a[1] + (b[1] - a[1]) * k / n; box(m, u - 0.04, u + 0.04, v - 0.04, v + 0.04, y, y + 1.03, { top: false }); } }
  }

  // ---- merge ----
  for (const [m, t] of Object.entries(T)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(t.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(t.n, 3)); g.applyMatrix4(turn);
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = m; if (M[m].transparent) mesh.renderOrder = 2; root.add(mesh);
  }
  const ball = (g) => {   // a lumpy ball with soft shading
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.13 * Math.sin(5 * x + 3 * z) * Math.cos(4 * y + 2 * x); p.setXYZ(i, x * k, y * k, z * k); n.setXYZ(i, x, y, z); }
    return g;
  };
  const plant = ball(new THREE.OctahedronGeometry(1, 1));
  for (const [m, list] of Object.entries(B)) {
    if (!list.length) continue; const inst = new THREE.InstancedMesh(plant, M[m.replace("leaf", "shrub")], list.length), x = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    list.forEach(([u, y, v, r, h, a], i) => { x.compose(new THREE.Vector3(u, y, v), q.setFromAxisAngle(up, a), new THREE.Vector3(r, h, r)).premultiply(turn); inst.setMatrixAt(i, x); }); inst.name = `${m}-plants`; root.add(inst);
  }
  return root;
}
