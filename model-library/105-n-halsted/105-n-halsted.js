/*
 * 105 N. Halsted St, at Washington Blvd, West Loop, Chicago: a one-story bank branch with a drive-up canopy, built about 2006-2008, as
 * it stands in 2025, for Chicago Cityscape's Real-Time Development Map. The office tower planned at 725 W. Randolph St would replace it.
 *
 * Local metres: x east, y up, z south; y = 0 is grade at 180.8 m (NAVD88). Drawn in the lot's own frame, turned 1.2 degrees.
 *   MEASURED (2022 LiDAR; outline from OpenStreetMap, checked against the 2025 County aerial): roof 5.0, west wall 6.6, red canopy's top
 *   3.9, sunken equipment roof 4.4, drive-up canopy 5.0, places of the roof units.
 *   SCALED from one 2010 photo of the south-west corner: tan brick, tall panel wall, storefront glass, the red band.
 *   ASSUMED: the north and east sides, the drive-up canopy's posts and islands, plants.
 *   Left out: the sign, the parking spaces and the driveways.
 *
 * Sources and notes: model-library/105-n-halsted/105-n-halsted.md
 *   6,556 triangles, 22 materials. One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px.
 *
 *   import { buildNHalsted105, nHalsted105Site } from "./105-n-halsted.js";
 *   scene.add(buildNHalsted105({ THREE, origin: city.origin }));
 */
const SLUG = "105-n-halsted", TURN = 1.2 * Math.PI / 180;                     // the lot's turn from true east
export const N_HALSTED_105_CENTRE = [-87.64714, 41.88341];
export const N_HALSTED_105_BBOX = [-87.64731, 41.88327, -87.6469, 41.88355];    // [west, south, east, north]

// Plan outlines [u west, u east, v north, v south], metres from the centre, before the turn
const BANK = [-8.6, 9.65, -12.75, 9.65], LANES = [9.65, 17.9, -12.9, 1.0];
const toXZ = ([u, v]) => [u * Math.cos(TURN) + v * Math.sin(TURN), -u * Math.sin(TURN) + v * Math.cos(TURN)];

// The building's outlines, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function nHalsted105Site(origin = N_HALSTED_105_CENTRE) {
  const cx = (N_HALSTED_105_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - N_HALSTED_105_CENTRE[1]) * KY;
  return [BANK, LANES].map(([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d], [a, c]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const nHalsted105BuildingFootprints = nHalsted105Site;                 // the name the Development Map's list uses

export function buildNHalsted105({ THREE, origin = N_HALSTED_105_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = SLUG;
  group.position.set((N_HALSTED_105_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - N_HALSTED_105_CENTRE[1]) * KY);
  const body = new THREE.Group(); body.name = `${SLUG}-body`; body.rotation.y = TURN; group.add(body);
  const { G, mat, brick, speckle, glazing, pane, wall, inst, part, top, leaves, leafTex, trees, finish } = kit(THREE, SLUG, body);

  // ---------------------------------------------------------------- looks: matte everywhere, for the Development Map
  const metal = { roughness: 0.6, metalness: 0.15 }, gl = { roughness: 0.5, metalness: 0.05 };
  mat("brick", 0xddd0b0, brick(0xddd0b0, 3)); mat("panel", 0xe2d8c0, speckle(0xe2d8c0, 8, false, 4, 0.06)); mat("coping", 0xe9e6dc, null, metal); mat("red", 0xc8322c, null, metal); mat("frame", 0x3a3d3f, null, metal);
  mat("shop", 0x39454a, glazing(23, 2, 2, "#3b4043", 1.15, 1), gl); mat("dark", 0x2c2e30); mat("base", 0x9b9384, speckle(0x9b9384, 9, false, 2)); mat("roof", 0xe4e3de, speckle(0xe4e3de, 12, false, 9, 0.07)); mat("gravel", 0xb5b0a5, speckle(0xb5b0a5, 13, false, 5));
  mat("unit", 0xc6c8c4, null, metal); mat("unit-dark", 0x5b5f61, null, metal); mat("soffit", 0xeceae3); mat("concrete", 0xb9b4a8, speckle(0xb9b4a8, 15, true, 3)); mat("walk", 0xc6c2b8, speckle(0xc6c2b8, 16, true, 1.5)); mat("curb", 0xaaa69c); mat("soil", 0x5c4e40);
  mat("bark", 0x5d4c3c); mat("leaf", 0x5f8a3c, leafTex(0x5f8a3c, 31), { roughness: 1 }); mat("hedge", 0x4e7135, leafTex(0x4e7135, 32), { roughness: 1 }); mat("flower", 0xb8486a, leafTex(0xb8486a, 33), { roughness: 1 }); mat("light", 0xfff0cf, null, { emissive: 0xffe2ab, emissiveIntensity: 0.5 });

  const sides = ([a, b, c, d]) => ({ N: frame([b, c], [a, c]), E: frame([b, d], [b, c]), S: frame([a, d], [b, d]), W: frame([a, c], [a, d]) });
  const Q = sides(BANK), ROOF = 5.0, H = 5.55, TALL = 6.6, RED = [3.25, 3.9];
  // A storefront: panes 1.5 m wide in dark frames, from a low sill to the canopy
  const shop = (f, a, b, y0, y1, o) => { const n = Math.round((b - a) / 1.5); for (let i = 0; i < n; i++) pane(f, "shop", a + i * (b - a) / n, a + (i + 1) * (b - a) / n, y0, y1, o); };

  // West side on Halsted St: glass under the red canopy, a tall tan panel wall above (the bank's sign isn't drawn)
  wall(Q.W, "brick", 0, 22.4, 0, 3.9, [[4.2, 21.6, 0.35, 3.25, { d: 0.35, g: null, side: "frame" }], [1.0, 2.8, 1.1, 3.0, { g: "shop" }]]); shop(Q.W, 4.2, 21.6, 0.35, 3.25, -0.35);
  Q.W.flat(G("brick"), 0, 22.4, 3.9, TALL); for (const s of [9.2, 14.6]) Q.W.bar(G("brick"), s - 0.4, s + 0.4, 0, 3.25, -0.3, 0.12);
  // South side on Washington Blvd: glass at the corner, then brick with one dark window
  wall(Q.S, "brick", 0, 18.25, 0, H, [[0.35, 1.85, 0.35, 3.25, { d: 0.35, side: "frame", g: "shop" }], [5.2, 9.7, 0.9, 3.2, { d: 0.35, g: null, side: "frame" }], [13.7, 16.7, 1.1, 3.4, { g: "shop" }]]); shop(Q.S, 5.2, 9.7, 0.9, 3.2, -0.35); Q.S.bar(G("brick"), 2.1, 3.9, 0, 3.25, -0.1, 0.45);
  Q.S.bar(G("brick"), 10.6, 12.6, 0, TALL, -1.2, 0.3);
  // North side by the drive: the second entrance under a small red canopy
  wall(Q.N, "brick", 0, 18.25, 0, H, [[4.2, 10.8, 0.05, 3.2, { d: 0.4, g: null, side: "frame" }], [14, 16.4, 1.1, 3.1, { g: "shop" }]]); shop(Q.N, 4.2, 10.8, 0.05, 3.2, -0.4); Q.N.bar(G("red"), 3.6, 11.4, RED[0], RED[1], 0, 1.1);
  // East side: teller windows under the lanes' canopy
  wall(Q.E, "brick", 0, 22.4, 0, H, [[10.5, 12.9, 1.1, 2.6, { g: "shop", d: 0.15 }], [2.5, 3.6, 0.05, 2.3, { g: "dark" }]]); Q.E.bar(G("coping"), 10.3, 13.1, 0.95, 1.1, 0, 0.3);
  for (const f of [Q.S, Q.E, Q.N, Q.W]) if (f !== Q.W) f.bar(G("base"), f === Q.N ? 11.2 : 0, f === Q.E ? 2.2 : f === Q.S ? 0.3 : f.L, 0, 0.34, 0, 0.06);
  // the red canopy: a flat band on Halsted St that turns the corner onto Washington Blvd
  { const T = G("red"); box(T, -10.2, -8.6, RED[0], RED[1], -9.65, 9.65, "xXyYZ"); quad(T, [-10.2, RED[0], -9.65], [-10.2, RED[0], 11.3], [-10.2, RED[1], 11.3], [-10.2, RED[1], -9.65], [-1, 0, 0]); quad(T, [-10.2, RED[0], 11.3], [3.8, RED[0], 11.3], [3.8, RED[1], 11.3], [-10.2, RED[1], 11.3], [0, 0, 1]); quad(T, [3.8, RED[0], 9.65], [3.8, RED[0], 11.3], [3.8, RED[1], 11.3], [3.8, RED[1], 9.65], [1, 0, 0]);
    for (const [y, m, n] of [[RED[1], "coping", 1], [RED[0], "soffit", -1]]) { quad(G(m), [-10.2, y, -9.65], [-8.6, y, -9.65], [-8.6, y, 11.3], [-10.2, y, 11.3], [0, n, 0]); quad(G(m), [-8.6, y, 9.65], [3.8, y, 9.65], [3.8, y, 11.3], [-8.6, y, 11.3], [0, n, 0]); }
    for (let v = -7.6; v < 10; v += 2.9) box(G("light"), -9.6, -9.2, RED[0] - 0.05, RED[0] - 0.01, v - 0.2, v + 0.2, "Y"); for (let u = -6.5; u < 3; u += 2.9) box(G("light"), u - 0.2, u + 0.2, RED[0] - 0.05, RED[0] - 0.01, 10.3, 10.7, "Y"); }
  // Tall west and north-west parapets, the other copings, the roof and the sunken strip of rooftop units
  { const [a, b, c, d] = BANK, T = G("coping"), P = G("brick"), K = 1.1; quad(P, [a + K, ROOF, c + 0.01], [a + K, ROOF, d - 0.01], [a + K, TALL, d - 0.01], [a + K, TALL, c + 0.01], [1, 0, 0]); quad(P, [a, H, d], [a + K, H, d], [a + K, TALL, d], [a, TALL, d], [0, 0, 1]); quad(P, [a, H, c], [a + K, H, c], [a + K, TALL, c], [a, TALL, c], [0, 0, -1]); box(T, a - 0.08, a + K + 0.08, TALL, TALL + 0.12, c - 0.08, d + 0.08, "");
    for (const [x0, x1, z0, z1, n] of [[a + K, b, c + 0.35, c + 0.35, 1], [a + K, b, d - 0.35, d - 0.35, -1]]) quad(G("brick"), [x0, 4.4, z0], [x1, 4.4, z0], [x1, H, z1], [x0, H, z1], [0, 0, n]); quad(G("brick"), [b - 0.35, 4.4, c], [b - 0.35, 4.4, d], [b - 0.35, H, d], [b - 0.35, H, c], [-1, 0, 0]); quad(G("panel"), [4.5, 4.4, c], [4.5, 4.4, d], [4.5, ROOF, d], [4.5, ROOF, c], [1, 0, 0]);
    box(T, a + K + 0.09, b + 0.06, H, H + 0.1, c - 0.06, c + 0.41); box(T, a + K + 0.09, 1.98, H, H + 0.1, d - 0.41, d + 0.06); box(T, 4.02, b + 0.06, H, H + 0.1, d - 0.41, d + 0.06); box(T, b - 0.41, b + 0.06, H, H + 0.1, c + 0.41, d - 0.41, "yzZ"); box(T, 1.93, 4.07, TALL, TALL + 0.1, 8.4, 10.0, "");
    top("roof", a + K, 4.5, c + 0.3, d - 0.3, ROOF); top("gravel", 4.5, b - 0.35, c + 0.3, d - 0.3, 4.4);
    for (const [u, v, w, l] of [[7, -11, 1.7, 1.6], [7.1, -8.2, 1.6, 2], [7, -5.4, 1.5, 1.5], [7, -2.4, 1.9, 2.2], [7, 0.8, 1.6, 1.6], [6.8, 3.6, 1.8, 2], [7.2, 6.4, 1.5, 1.4]]) { box(G("unit"), u - w / 2, u + w / 2, 4.4, 5.75, v - l / 2, v + l / 2); box(G("unit-dark"), u - w / 2 + 0.25, u + w / 2 - 0.25, 5.75, 5.86, v - l / 2 + 0.25, v + l / 2 - 0.25); }
    for (const [u, v] of [[-3, -9], [-4.6, -2.4], [1.6, 1.6], [1.4, -10]]) box(G("unit"), u - 0.3, u + 0.3, ROOF, ROOF + 0.45, v - 0.3, v + 0.3); }

  // ---------------------------------------------------------------- the drive-up canopy: a flat white roof on four posts, two teller islands
  { const [, b, c, d] = LANES, a = 9.8; box(G("coping"), a, b, 4.35, 5.0, c, d, "yY"); top("roof", a, b, c, d, 5.0); quad(G("soffit"), [a, 4.35, c], [b, 4.35, c], [b, 4.35, d], [a, 4.35, d], [0, -1, 0]); box(G("red"), a - 0.02, b + 0.05, 4.5, 4.8, c - 0.05, d + 0.05, "xyY");
    for (const u of [13.4, 17.1]) { box(G("concrete"), u - 0.5, u + 0.5, 0, 0.18, -11.6, -0.4); for (const v of [-11, -1]) box(G("panel"), u - 0.22, u + 0.22, 0.18, 4.35, v - 0.22, v + 0.22, "yY"); box(G("unit"), u - 0.3, u + 0.3, 0.18, 1.9, -6.6, -5.7); box(G("frame"), u - 0.24, u - 0.31, 1.0, 1.6, -6.45, -5.85, "yYX"); box(G("frame"), u - 0.12, u + 0.12, 1.9, 4.35, -6.3, -6.05, "yY"); for (const v of [-11.4, -0.6]) box(G("coping"), u - 0.1, u + 0.1, 0.18, 1.15, v - 0.1, v + 0.1); }
    for (const v of [-10, -6, -2]) for (const u of [11.6, 15.3]) box(G("light"), u - 0.3, u + 0.3, 4.3, 4.34, v - 0.3, v + 0.3, "Y"); }

  // ---------------------------------------------------------------- walks and beds against the building; the parking spaces and lanes are left to the map
  const slab = (a, b, c, d) => { top("walk", a, b, c, d, 0.15); for (const f of Object.values(sides([a, b, c, d]))) f.flat(G("curb"), 0, f.L, 0, 0.15); };
  slab(-14.4, -11.9, -14.6, 16.5); slab(-11.9, 9.2, 13.7, 16.5); slab(-10.2, 9.65, -14.6, -12.75); slab(-11.9, -8.6, -3.4, 0.4);
  for (const [a, b, c, d] of [[-11.9, -10.2, -12.7, -3.4], [-11.9, -10.2, 0.4, 13.7], [-10.2, 9.2, 11.3, 13.7]]) { top("soil", a, b, c, d, 0.12); }
  slab(-10.2, -8.7, 0.4, 11.3); slab(-8.6, 3.8, 9.65, 11.3); slab(-10.2, -8.6, -12.75, -3.4);
  const h = [], fl = []; for (let v = -12; v < -3.8; v += 1.1) h.push([-11, 0.1, v, v, 0.95]); for (let v = 1; v < 13; v += 1.1) h.push([-11.2, 0.1, v, v, 0.95]); for (let u = -9.4; u < 9; u += 1.1) { if (u > 3.9) h.push([u, 0, 11.9, u, 0.75]); for (const k of [0, 0.55, 0.3]) fl.push([u + 0.2 + k, 0.05, (k === 0.3 ? 12.35 : 13) + 0.25 * Math.sin(u * 7 + k * 9), u + k, 0.72 + 0.2 * Math.sin(u * 5 + k * 4)]); }
  inst("hedges", "hedge", leaves(1, 0.7, 0.45, 0.72, 4), h); inst("flowers", "flower", leaves(1, 0.6, 0.3, 0.6, 7, 0), fl);
  trees([[4.6, 12.6, 5.6], [8.4, 12.4, 5.2], [-13, -11, 4.8]]);
  return finish(group, { stories: 1 });
}

// ================================================================ parts and looks this file draws with, in metres
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const T0 = () => ({ p: [], u: [] });
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "y") {                         // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w) {                                                   // a square-section member from a to b
  const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * w / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
}
// A wall's own frame from plan point a to b, left to right as seen from outside: at(s, y, out) is s along it, y up, `out` in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], 0, d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = t.map((v) => -v);
  return { L, n, at, t, m,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1) => {                                      // a box standing off the wall from o0 to o1
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); if (y0 > 0.3) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}
// The drawing kit: materials M, one bag of triangles per material, windows, trees, and finish() to make the meshes
function kit(THREE, slug, body) {
  const hasDom = typeof document !== "undefined", M = {}, B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const tex = (cw, ch, draw, w = 1, h = 1) => {                               // a canvas texture covering w by h metres
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  // Brick: courses and mottling painted faintly, a few darker bricks and soft streaks of grime; `groove` adds a deeper joint every so many metres
  const brick = (hex, seed, groove = 0) => tex(512, 512, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 64; j++) for (let i = 0; i < 17; i++) { g.fillStyle = shade(hex, 0.86 + r() * 0.26); g.fillRect(i * 32 - (j % 2) * 16, j * 8, 31, 7); }
    for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, l = 60 + r() * 200, v = g.createLinearGradient(0, y, 0, y + l); v.addColorStop(0, "rgba(45,30,25,.1)"); v.addColorStop(1, "rgba(45,30,25,0)"); g.fillStyle = v; g.fillRect(x, y, 10 + r() * 50, l); }
    if (groove) for (let y = 0; y < 512; y += 512 / (4.8 / groove)) { g.fillStyle = "rgba(40,22,18,.55)"; g.fillRect(0, y, 512, 5); }
  }, 4.8, 4.8);
  const speckle = (hex, seed, joint, w, k = 0.13) => tex(256, 256, (g) => {     // stone, concrete, roofing; joint: panel lines
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1100; i++) { g.fillStyle = shade(hex, 1 - k + r() * k * 1.7); g.fillRect(r() * 256, r() * 256, 4, 4); }
    for (let i = 0; i < 9; i++) { const x = r() * 256, y = r() * 256, v = g.createRadialGradient(x, y, 0, x, y, 55); v.addColorStop(0, "rgba(80,74,62,.045)"); v.addColorStop(1, "rgba(80,74,62,0)"); g.fillStyle = v; g.fillRect(x - 55, y - 55, 110, 110); }
    if (joint) { g.fillStyle = shade(hex, 0.74); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  /*
   * Window glass: 8 looks side by side (dark rooms, sky, half-drawn shades), each cols by rows panes with painted bars, so the bars
   * blur with distance instead of shimmering.
   */
  const glazing = (seed, cols, rows, bar, tone = 1, shades = 2, widths = null) => tex(1024, 256, (g) => {
    const r = rng(seed), W = 128, xs = [0]; for (let i = 0; i < cols; i++) xs.push(xs[i] + (widths ? widths[i] : 1 / cols));
    for (let i = 0; i < 8; i++) {
      const x = i * W, sky = i > 2 && i < 6, v = g.createLinearGradient(0, 0, 0, 256), [a, b] = sky ? [0x4f6068, 0x2f3b40] : [0x36454b, 0x222c30];
      v.addColorStop(0, shade(a, tone)); v.addColorStop(1, shade(b, tone)); g.fillStyle = v; g.fillRect(x, 0, W, 256);
      for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++) { g.fillStyle = r() < 0.5 ? `rgba(150,178,192,${r() * 0.2})` : `rgba(8,14,18,${r() * 0.3})`; g.fillRect(x + xs[c] * W, j * 256 / rows, W, 256 / rows); }
      if (i >= 8 - shades) { g.fillStyle = "rgba(205,208,200,.72)"; g.fillRect(x, 0, W, 70 + r() * 90); }
      g.fillStyle = "rgba(190,210,220,.13)"; g.beginPath(); g.moveTo(x + 40, 0); g.lineTo(x + 92, 0); g.lineTo(x + 30, 256); g.lineTo(x, 256); g.lineTo(x, 130); g.fill();
      g.fillStyle = bar; for (let c = 0; c <= cols; c++) g.fillRect(x + Math.min(xs[c] * W - 2, W - 4) + (c ? 0 : 2), 0, 4, 256); for (let j = 0; j <= rows; j++) g.fillRect(x, Math.min(Math.max(j * 256 / rows - 3, 0), 250), W, 6);
    }
  });
  const gr = rng(slug.length * 97 + 5);
  const pane = (f, m, s0, s1, y0, y1, o) => { const i = Math.floor(gr() * 8), a = i / 8 + 0.001, b = (i + 1) / 8 - 0.001; f.flat(G(m), s0, s1, y0, y1, o, [[a, 0.002], [b, 0.002], [b, 0.998], [a, 0.998]]); };
  /*
   * A wall from s0 to s1 and y0 to y1 with real openings [s0, s1, y0, y1, { d: depth, g: glass (null for none), side: reveal, sill }].
   * The wall is cut into strips between the openings, so nothing overlaps.
   */
  const wall = (f, m, s0, s1, y0, y1, holes = [], o = 0) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let j = 0; j < ys.length - 1; j++) {
      const a = ys[j], b = ys[j + 1]; let s = s0;
      for (const h of holes.filter((q) => q[2] <= a + 1e-6 && q[3] >= b - 1e-6).sort((p, q) => p[0] - q[0])) { if (h[0] > s + 1e-6) f.flat(G(m), s, h[0], a, b, o); s = h[1]; }
      if (s < s1 - 1e-6) f.flat(G(m), s, s1, a, b, o);
    }
    for (const [a, b, c, e, { d = 0.22, g = "glass", side = m, sill = "" } = {}] of holes) {
      const T = G(side), q = (p, r) => [f.at(p[0], p[1], o), f.at(p[0], p[1], o - d), f.at(r[0], r[1], o - d), f.at(r[0], r[1], o)];
      quad(T, ...q([a, c], [a, e]), f.t); quad(T, ...q([b, c], [b, e]), f.m); quad(T, ...q([a, e], [b, e]), [0, -1, 0]); if (c > 0.05) quad(T, ...q([a, c], [b, c]), [0, 1, 0]);
      if (g) pane(f, g, a, b, c, e, o - d);
      if (sill) f.bar(G(sill), a - 0.1, b + 0.1, c - 0.2, c - 0.01, o - 0.05, o + 0.07);
    }
  };
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D(), part = (draw) => { const T = T0(); draw(T); return T; };
  const inst = (name, m, T, places) => {                                      // one part repeated: [u, h, v, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x, y, z); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = `${slug}-${name}`; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const top = (m, a, b, c, d, y) => quad(G(m), [a, y, c], [b, y, c], [b, y, d], [a, y, d], [0, 1, 0]);
  // Overlapping leafy blobs with smooth normals: tree crowns, hedges and potted plants
  const leaves = (n, R, h, r0, seed, detail = 1) => {
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, detail), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.42) * R * 1.9 * (1.15 - k * 0.55), cx = n > 1 ? Math.cos(a) * k * R * 0.72 : 0, cz = n > 1 ? Math.sin(a) * k * R * 0.72 : 0, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i));
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 1.5 + i * 0.37, uv.getY(j) * s + i * 0.21); T.n.push(...unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]));
      }
    }
    return T;
  };
  const leafTex = (hex, seed) => tex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const trees = (list, seed = 5) => {                                         // [u, v, height in metres]; base just under the walk
    const at = list.map(([u, v, h], i) => [u, 0, v, i * 2.1, h / 8]);
    inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.05, 3.6, 0.03], 0.22); for (const [x, z] of [[1, 0.4], [-0.8, 0.7], [0.1, -1]]) beam(T, [0.05, 3, 0.03], [x, 5.6, z], 0.1); }), at);
    inst("tree-crowns", "leaf", leaves(11, 2.4, 5.6, 1.15, seed), at);
  };
  const finish = (group, extra = {}) => {                                     // one mesh per material
    for (const [name, T] of Object.entries(B)) {
      if (!T.p.length) continue;
      const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `${slug}-${name}`; body.add(mesh); tris += T.p.length / 9;
    }
    const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
    group.userData = { triangles: Math.round(tris), materials: used.size, ...extra };
    return group;
  };
  return { M, G, tex, mat, brick, speckle, glazing, pane, wall, inst, part, top, leaves, leafTex, trees, finish, shade, hasDom };
}
