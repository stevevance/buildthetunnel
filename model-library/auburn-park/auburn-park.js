/*
 * Metra's Auburn Park station on the Rock Island District, at 79th St and Lowe Ave in Auburn Gresham (designed by Ross
 * Barney Architects; under construction since 2022, opening expected 2027): a 480 ft island platform on the Rock Island
 * embankment and its bridge over 79th St, a platform-length yellow polycarbonate canopy, two warming shelters, a heated
 * headhouse with two elevators and a stair at the platform's south end, the street-level entrance at the foot of the
 * retaining wall on the south-east corner of 79th and Lowe, a vendor building, a plaza with a canopy, lawns, trees,
 * benches and lamps, and a living green wall. The Rock Island's two tracks run 250 m past each platform end on their
 * embankment, over the 80th St, 79th St and 78th St bridges as they stand; under the long 79th St span the Belt Railway
 * of Chicago / Norfolk Southern fill and tracks are drawn as context (option `beltRailway`, default true). Made for
 * Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 *
 * NOT DRAWN: the separately planned north entrance; the 78th St bridge (Bridge 86) replacement, planned to start in
 * 2027 (the existing span is drawn); the 84-space surface parking lot and kiss-n-ride loop (no surface parking); the
 * covered bike parking; people and cars. `trains: false` by default (true adds a six-car consist on the west track).
 *
 * Coordinates: local metres, x east, y up, z south, about AUBURN_PARK_CENTRE (the track centreline at the platform's
 * middle); correct for any origin. y = 0 is street grade, 180.4 m NAVD88 (79th St west of the bridges, 2022 LiDAR).
 * The model is built in a track frame (s along the line, north +; t across, east +), the line straight at a bearing
 * of 15.02 degrees east of north, and turned to fit.
 *
 * MEASURED
 *   - Track positions, OSM: the Rock Island ways 57782139 / 57782143 (the two tracks' centreline 1.1 m west of the
 *     frame line, 4.1 m apart); Belt Railway 340721459, 996157141, 996157143 and NS 57680198 under the bridge; 79th St
 *     (z = 11.1 m) and Lowe Ave (x = -92.2 m) centrelines.
 *   - Heights, 2022 Cook County LiDAR (model-library/auburn-park/refs/lidar-*.csv/png, cross-*.csv/png): the track bed 9.1-10.8 m
 *     above grade (highest over 79th St); the street openings: 80th St at s = -225, 78th St at s = +191 (each about
 *     20 m), and one 142 m span (s = -43 to +99) over 79th St and the Belt Railway / NS fill; that fill's top 3.0 m
 *     above grade (183.4 m), its 79th St bridge deck 183.6 m; 79th St dips to 178.0 m under the bridges; embankment
 *     sides drawn as vertical concrete retaining walls (Steven, 2026-12-13).
 * FROM THE DESIGN (published descriptions and Metra's rendering; model-library/auburn-park/auburn-park.md)
 *   - Island platform 146.3 m (480 ft) spanning 79th St; polycarbonate canopy; two shelters; one stair and two
 *     elevators in a heated headhouse; plaza with benches, trees and a canopy; vendor building with storefronts; a
 *     living green wall on the retaining wall. The canopy's yellow wave, the headhouse at the south end, the white
 *     vendor roof and the flat plaza canopy follow the rendering. Station heights are from the design, not the LiDAR
 *     (the site was under construction when it was flown).
 * ASSUMED
 *   - Where the platform sits along the line: s = -73 to +73 (66 m north and 80 m south of 79th St, from the rendering).
 *   - Platform 8.5 m wide, 0.2 m above the rail; tracks spread from 4.1 m to 11.8 m apart over 120 m each side; the
 *     fill top 4 m past the outer track; vertical concrete retaining walls on both sides for the whole length (their
 *     exact faces and finish are ASSUMED); the long span as through plate girders on five pier bents (columns kept 3 m clear of the
 *     BRC/NS tracks); the abutments square to the line.
 *   - Canopy: 128.5 m long, 7.8 m wide, 3.6-4.5 m clear, a 20 m wave, on T-columns every 10 m. Shelters 7.2 x 2.8 m.
 *     Headhouse 13.8 x 8.0 m, 4.6 m tall, elevator overruns 1.5 m above its roof. Name signs: four pairs on the
 *     platform, one on each 79th St girder, one over the entrance.
 *   - Street level: the entrance 10 x 5 m, 4 m tall; the vendor building 20 x 9 m with a shed roof 4.2-5.4 m; the
 *     plaza canopy 22 x 5 m at 3.4 m; the green wall 28 m long, 5 m tall; the plaza from the 79th St south curb
 *     (15 m roadway) to 66.6 m south of the centre, the Lowe Ave east curb (9 m roadway) to the wall; lawns, 11 trees,
 *     benches and lamps placed where the rendering shows planting.
 *   - The BRC/NS fill: 6.5 m past its outer tracks, vertical concrete sides, cut square at z = -150 and +100.
 *
 * Sources: model-library/auburn-park/auburn-park.md. Counts are on the group as userData.counts (and in the auburn-park.json
 * sidecar): 45,754 triangles (3,564 instances: ties, pier columns, benches, lamps, trees), 21 materials, one 1024 px
 * canvas texture (the name signs). With `trains: true`: 45,874 triangles, 23 materials; with `beltRailway: false`: 31,748.
 * Lint: `node tools/scene-lint.mjs --query devmap-models=auburn-park --station auburn-park`.
 */
export const AUBURN_PARK_CENTRE = [-87.63929, 41.75080];
// [west, south, east, north]: the corridor (embankment toe to toe, 250 m past the platform ends) and the plaza
export const AUBURN_PARK_BBOX = [-87.64061, 41.74793, -87.63799, 41.75367];

// ---- The track frame: s along the Rock Island (north +), t across it (east +), about the centre ----
// The line is straight here, bearing 15.02 degrees east of north (least squares over 500 m of the LiDAR line).
const BEAR = 15.022 * Math.PI / 180, SB = Math.sin(BEAR), CB = Math.cos(BEAR);
const toST = (x, z) => [x * SB - z * CB, x * CB + z * SB];       // world local (x east, z south) -> (s, t)
const toXZ = (s, t) => [s * SB + t * CB, -s * CB + t * SB];      // (s, t) -> world local (x, z)
// The inner group is turned -BEAR about y, so its own axes are u = t and w = -s.
const P = (s, y, t) => [t, y, -s];
const PX = (x, y, z) => { const [s, t] = toST(x, z); return P(s, y, t); };

// Track-bed (top of rail) height above the street grade (180.4 m NAVD88), every 10 m from s = -330 (2022 LiDAR DSM,
// median over 16 m, trains removed; model-library/auburn-park/refs/gen-data.py)
const BED = [9.1, 9.15, 9.23, 9.28, 9.3, 9.36, 9.4, 9.47, 9.53, 9.58, 9.65, 9.7, 9.78, 9.84, 9.9, 9.97, 10.01, 10.09,
  10.15, 10.22, 10.27, 10.32, 10.34, 10.4, 10.44, 10.48, 10.5, 10.55, 10.57, 10.64, 10.69, 10.72, 10.78, 10.79, 10.79,
  10.8, 10.81, 10.81, 10.82, 10.79, 10.77, 10.73, 10.69, 10.64, 10.62, 10.53, 10.5, 10.53, 10.52, 10.48, 10.45, 10.41,
  10.38, 10.28, 10.19, 10.14, 10.09, 9.97, 9.91, 9.82, 9.76, 9.61, 9.55, 9.5, 9.42, 9.35, 9.29];
const bed = (s) => { const f = Math.min(Math.max((s + 330) / 10, 0), BED.length - 1.001), i = Math.floor(f); return BED[i] + (BED[i + 1] - BED[i]) * (f - i); };

const T0 = -1.1;               // the two tracks' centreline (OSM ways 57782139 / 57782143), 1.1 m west of the frame line
const S_END = 323;             // 250 m past each platform end
const PLAT = { s0: -73, s1: 73, half: 4.25 };   // 146.3 m (480 ft) island platform, 8.5 m wide (width ASSUMED)
const smooth = (x) => { const c = Math.min(Math.max(x, 0), 1); return c * c * (3 - 2 * c); };
// Half the track spacing: 2.05 m on the line (OSM), 5.9 m at the island platform, tapering over 120 m
const off = (s) => 2.05 + 3.85 * smooth((193 - Math.abs(s)) / 120);
const topHalf = (s) => off(s) + 4.0;            // fill top: 4 m past the outer track centre (ASSUMED)
const RAIL_G = 0.7175;                          // half the standard gauge, rail centre
// Streets under the line (LiDAR dips along the track): 80th St, 79th St + the Belt Railway / NS crossing, 78th St
const GAPS = [[-235.5, -214.5], [-43, 99], [180.5, 201.5]];
const Z79 = 11.11;                              // 79th St centreline, z (OSM)
const X_LOWE = -92.19 + 4.5;                    // Lowe Ave east curb, x (OSM centreline + 4.5 m ASSUMED)
// Belt Railway of Chicago and Norfolk Southern tracks under the bridge (OSM ways), world local [x, z]
const BRC_TRACKS = [
  [[5.56, -213.72], [9.13, -181.16], [11.79, -154.71], [15.58, -121.7], [23.27, -52.47], [28.95, -0.47], [36.97, 70.33], [44.01, 132.13]],
  [[8.36, 61.31], [3.89, 25.53], [-4.91, -52.58], [-8.26, -83.92], [-10.81, -116.03], [-12.26, -140.48], [-13.49, -164.82], [-13.82, -187.15], [-13.93, -228.27]],
  [[-18.16, -223.94], [-17.94, -189.16], [-17.38, -168.05], [-16.83, -147.49], [-15.05, -118.37], [-13.71, -98.14], [-11.7, -76.58], [-9.81, -58.7], [-7.03, -33.58], [1.55, 39.65], [5.78, 71.88], [9.34, 102.55], [13.47, 141.0]],
  [[-22.28, -238.94], [-21.95, -186.49], [-21.62, -171.05], [-20.84, -156.93], [-19.39, -140.37], [-16.72, -114.59], [-13.49, -86.48], [-9.81, -58.7]],
];
const BRC_Z = [-150, 100], BRC_GAP = [Z79 - 11, Z79 + 11], BRC_TOP = 2.75;   // fill top 183.4 m NAVD88 (LiDAR)

const COL = {
  ballast: 0x6f6a63, ties: 0x4a3f35, rail: 0x5b5752, concrete: 0xb8b3a9, slope: 0x6d7c4c, platform: 0xcdc8be,
  tactile: 0xd8b03c, canopy: 0xf0c542, steel: 0x3b4046, glass: 0x8aa2aa, roofWhite: 0xebebe6, green: 0x7aac55,
  paving: 0xc9c3b7, lawn: 0x6e8e48, trunk: 0x5a4632, crown: 0x587c3b, bench: 0x8a6a48, lamp: 0x2d3135,
  sign: 0x1d3f6e, wallLight: 0xd9d5cd, core: 0x9aa0a5, train: 0xb7bbc0, trainDark: 0x2f353b,
};

// ---- Geometry soup: flat-shaded triangles, each face wound to face a given outward hint ----
const soup = () => ({ p: [], n: [], t: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function tri(S, a, b, c, ua = [0, 0], ub = [0, 0], uc = [0, 0]) {
  const n = cross(sub(b, a), sub(c, a)), l = Math.hypot(...n) || 1;
  S.p.push(...a, ...b, ...c); S.t.push(...ua, ...ub, ...uc);
  for (let i = 0; i < 3; i++) S.n.push(n[0] / l, n[1] / l, n[2] / l);
}
// A quad a-b-c-d (in order round its edge), wound so its normal points along the hint
function quad(S, a, b, c, d, hint, uv) {
  const n = cross(sub(b, a), sub(c, a));
  const u = uv || [[0, 0], [1, 0], [1, 1], [0, 1]];
  if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { tri(S, a, d, c, u[0], u[3], u[2]); tri(S, a, c, b, u[0], u[2], u[1]); }
  else { tri(S, a, b, c, u[0], u[1], u[2]); tri(S, a, c, d, u[0], u[2], u[3]); }
}
const UP = [0, 1, 0], DOWN = [0, -1, 0];
const sGrid = (s0, s1, step) => { const n = Math.max(1, Math.ceil((s1 - s0) / step)), r = []; for (let i = 0; i <= n; i++) r.push(s0 + (s1 - s0) * i / n); return r; };
const fn = (v) => (typeof v === "function" ? v : () => v);
// A box swept along s: t from tA(s) to tB(s), y from yLo(s) to yHi(s); faces chosen by `faces`
function sweep(S, s0, s1, step, tA, tB, yLo, yHi, faces = "top bottom sides caps") {
  tA = fn(tA); tB = fn(tB); yLo = fn(yLo); yHi = fn(yHi);
  const ss = sGrid(s0, s1, step), F = faces;
  const c = (s) => [P(s, yLo(s), tA(s)), P(s, yLo(s), tB(s)), P(s, yHi(s), tB(s)), P(s, yHi(s), tA(s))];
  for (let i = 0; i < ss.length - 1; i++) {
    const a = c(ss[i]), b = c(ss[i + 1]);
    if (F.includes("top")) quad(S, a[3], a[2], b[2], b[3], UP);
    if (F.includes("bottom")) quad(S, a[0], a[1], b[1], b[0], DOWN);
    if (F.includes("sides")) { quad(S, a[0], a[3], b[3], b[0], [-1, 0, 0]); quad(S, a[1], a[2], b[2], b[1], [1, 0, 0]); }
  }
  if (F.includes("caps")) { const a = c(s0), b = c(s1); quad(S, ...a, [0, 0, 1]); quad(S, ...b, [0, 0, -1]); }
}
// A box in the track frame: s0..s1, t0..t1, y0..y1
const box = (S, s0, s1, t0, t1, y0, y1, faces = "top sides caps") => sweep(S, s0, s1, s1 - s0, t0, t1, y0, y1, faces);
// A vertical prism over a convex ring of inner [u, w] points
function prism(S, ring, y0, y1, faces = "top sides") {
  const cu = ring.reduce((a, p) => a + p[0], 0) / ring.length, cw = ring.reduce((a, p) => a + p[1], 0) / ring.length;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    if (faces.includes("top")) { tri(S, [cu, y1, cw], [a[0], y1, a[1]], [b[0], y1, b[1]]); fixUp(S); }
    if (faces.includes("sides")) {
      const out = [(a[0] + b[0]) / 2 - cu, 0, (a[1] + b[1]) / 2 - cw];
      quad(S, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], out);
    }
  }
}
// Turn the last triangle to face up if it faces down (for fans of unknown winding)
function fixUp(S) {
  const n = S.n.length;
  if (S.n[n - 2] >= 0) return;
  const p = S.p, i = p.length - 9;
  for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; }
  for (let k = 0; k < 9; k++) S.n[n - 9 + k] = -S.n[n - 9 + k];
}
// A beam between two inner [u, w] points, half width hw, y0..y1 (rails of the Belt Railway tracks)
function beam(S, a, b, hw, y0, y1, faces = "top sides") {
  const du = b[0] - a[0], dw = b[1] - a[1], l = Math.hypot(du, dw) || 1, nu = -dw / l * hw, nw = du / l * hw;
  const A0 = [a[0] - nu, a[1] - nw], A1 = [a[0] + nu, a[1] + nw], B0 = [b[0] - nu, b[1] - nw], B1 = [b[0] + nu, b[1] + nw];
  const v = (q, y) => [q[0], y, q[1]];
  if (faces.includes("top")) quad(S, v(A0, y1), v(A1, y1), v(B1, y1), v(B0, y1), UP);
  if (faces.includes("sides")) { quad(S, v(A0, y0), v(A0, y1), v(B0, y1), v(B0, y0), [-nu, 0, -nw]); quad(S, v(A1, y0), v(A1, y1), v(B1, y1), v(B1, y0), [nu, 0, nw]); }
}
function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
  return g;
}
const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const shift = (origin) => [(AUBURN_PARK_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - AUBURN_PARK_CENTRE[1]) * 111070];

// ---- Polylines of the Belt Railway / NS tracks, clipped to BRC_Z ----
const xAtZ = (pl, z) => {
  for (let i = 0; i < pl.length - 1; i++) {
    const [x0, z0] = pl[i], [x1, z1] = pl[i + 1];
    if ((z - z0) * (z - z1) <= 0 && z0 !== z1) return x0 + (x1 - x0) * (z - z0) / (z1 - z0);
  }
  return null;
};
function clipZ(pl, za, zb) {
  const out = [];
  for (let i = 0; i < pl.length; i++) {
    const p = pl[i], q = pl[i + 1];
    if (p[1] >= za && p[1] <= zb) out.push(p);
    if (q) for (const zc of [za, zb]) if ((p[1] - zc) * (q[1] - zc) < 0) out.push([p[0] + (q[0] - p[0]) * (zc - p[1]) / (q[1] - p[1]), zc]);
  }
  return out.sort((a, b) => a[1] - b[1]);
}
const brcEdges = (z) => {
  const xs = BRC_TRACKS.map((pl) => xAtZ(pl, z)).filter((x) => x !== null);
  return [Math.min(...xs) - 6.5, Math.max(...xs) + 6.5];
};
const distToBrc = (x, z) => {
  let d = 1e9;
  for (const pl of BRC_TRACKS) for (let i = 0; i < pl.length - 1; i++) {
    const [x0, z0] = pl[i], [x1, z1] = pl[i + 1], dx = x1 - x0, dz = z1 - z0;
    const k = Math.min(Math.max(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz), 0), 1);
    d = Math.min(d, Math.hypot(x - x0 - k * dx, z - z0 - k * dz));
  }
  return d;
};

// ---- The station plaza: 79th St south curb, Lowe Ave east curb, the retaining wall, and its south edge ----
const wallT = (s) => T0 - topHalf(s);
const PLAZA_Z = [Z79 + 7.5, 66.6];               // 79th south curb (15 m roadway ASSUMED); south edge ASSUMED
function plazaRingXZ() {
  const wallAt = (z) => { const t = wallT(-60) + 0.3; const s = (t * SB - z) / CB; return toXZ(s, t); };
  return [[X_LOWE, PLAZA_Z[0]], [X_LOWE, PLAZA_Z[1]], wallAt(PLAZA_Z[1]), wallAt(PLAZA_Z[0])];
}
// Station buildings in the track frame [s0, s1, t0, t1]
const VENDOR = [-50, -30, wallT(-40) - 9, wallT(-40) + 0.5];          // vendor building with storefronts (ASSUMED size)
const VESTIBULE = [-70, -60, wallT(-65) - 5, wallT(-65) + 0.5];       // street-level entrance to the stair + elevators
const HEADHOUSE = [-72.8, -59, T0 - 4.0, T0 + 4.0];                    // heated headhouse on the platform's south end
const SHELTERS = [[-30.6, -23.4], [29.4, 36.6]].map(([a, b]) => [a, b, T0 - 1.4, T0 + 1.4]);
const PLAZA_CANOPY = [-67.5, -62.5, wallT(-65) - 27, wallT(-65) - 4.8];

function signTexture(THREE) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = 1024; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#1d3f6e"; g.fillRect(0, 0, 1024, 256);
  g.fillStyle = "#ffffff"; g.font = "bold 132px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("Auburn Park", 512, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
/*
 * A sign board along s, facing +t and -t, with the name readable from both sides. P() maps t to x and s to -z,
 * so seen from +t (east) the reader's right is +s, and seen from -t (west) it is -s: the u coordinate runs that way.
 */
function signBoard(S, sc, len, t, y0, y1, th = 0.12) {
  const a = sc - len / 2, b = sc + len / 2, tw = t - th / 2, te = t + th / 2;
  quad(S, P(a, y0, te), P(b, y0, te), P(b, y1, te), P(a, y1, te), [1, 0, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  quad(S, P(a, y0, tw), P(b, y0, tw), P(b, y1, tw), P(a, y1, tw), [-1, 0, 0], [[1, 0], [0, 0], [0, 1], [1, 1]]);
  const e = [[0, 0], [0.001, 0], [0.001, 0.001], [0, 0.001]];
  quad(S, P(a, y1, tw), P(b, y1, tw), P(b, y1, te), P(a, y1, te), UP, e);
  quad(S, P(a, y0, tw), P(a, y0, te), P(a, y1, te), P(a, y1, tw), [0, 0, 1], e);
  quad(S, P(b, y0, tw), P(b, y0, te), P(b, y1, te), P(b, y1, tw), [0, 0, -1], e);
}

export function buildAuburnPark({ THREE, origin = AUBURN_PARK_CENTRE, trains = false, beltRailway = true, plaza = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2: MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0, ...extra });
  const tex = signTexture(THREE);
  const M = {
    ballast: mat("ap-ballast", COL.ballast, { roughness: 0.95 }),
    rail: mat("ap-rail", COL.rail, { roughness: 0.55, metalness: 0.2 }),
    concrete: mat("ap-concrete", COL.concrete, { roughness: 0.9 }),
    slope: mat("ap-embankment-grass", COL.slope, { roughness: 0.95 }),
    platform: mat("ap-platform", COL.platform, { roughness: 0.85 }),
    tactile: mat("ap-tactile-edge", COL.tactile, { roughness: 0.8 }),
    canopy: mat("ap-polycarbonate-canopy", COL.canopy, { roughness: 0.6, metalness: 0 }),
    steel: mat("ap-steel", COL.steel, { roughness: 0.6, metalness: 0.2 }),
    glass: mat("ap-glass", COL.glass, { roughness: 0.5, metalness: 0.15 }),
    roofWhite: mat("ap-white-roof", COL.roofWhite, { roughness: 0.75 }),
    green: mat("ap-green-wall", COL.green, { roughness: 0.95 }),
    paving: mat("ap-plaza-paving", COL.paving, { roughness: 0.85 }),
    lawn: mat("ap-lawn", COL.lawn, { roughness: 0.95 }),
    wallLight: mat("ap-storefront-wall", COL.wallLight, { roughness: 0.8 }),
    core: mat("ap-elevator-core", COL.core, { roughness: 0.7, metalness: 0.1 }),
    sign: mat("ap-sign", tex ? 0xffffff : COL.sign, { map: tex, roughness: 0.7 }),
    ties: mat("ap-ties", COL.ties, { roughness: 0.95 }),
    trunk: mat("ap-tree-trunk", COL.trunk, { roughness: 0.95 }),
    crown: mat("ap-tree-crown", COL.crown, { roughness: 0.95 }),
    bench: mat("ap-bench", COL.bench, { roughness: 0.8 }),
    lamp: mat("ap-lamp", COL.lamp, { roughness: 0.6, metalness: 0.2 }),
    train: mat("ap-train-steel", COL.train, { roughness: 0.55, metalness: 0.2 }),
    trainDark: mat("ap-train-windows", COL.trainDark, { roughness: 0.5, metalness: 0.1 }),
  };
  const S = Object.fromEntries(["ballast", "rail", "concrete", "slope", "platform", "tactile", "canopy", "steel", "glass",
    "roofWhite", "green", "paving", "lawn", "wallLight", "core", "sign", "train", "trainDark"].map((k) => [k, soup()]));
  const ties = [], trees = [], benches = [], lamps = [], cols = [];

  /*
   * ---- The Rock Island embankment: pieces between the street gaps ----
   * Here the line runs between vertical concrete retaining walls on both sides (Steven, 2026-12-13: the railroad at
   * Auburn Park uses walled embankments, not earth fill), so each piece is a box: ballast on top, a concrete wall
   * down each side to just below grade, and square concrete abutments at the street openings.
   */
  const pieces = [];
  let a = -S_END;
  for (const [g0, g1] of GAPS) { pieces.push([a, g0]); a = g1; }
  pieces.push([a, S_END]);
  const section = (s) => {
    const top = bed(s) - 0.25, wTop = T0 - topHalf(s), eTop = T0 + topHalf(s);
    return [P(s, -0.3, wTop), P(s, top, wTop), P(s, top, eTop), P(s, -0.3, eTop)];
  };
  for (const [p0, p1] of pieces) {
    const ss = sGrid(p0, p1, 4);
    for (let i = 0; i < ss.length - 1; i++) {
      const A = section(ss[i]), B = section(ss[i + 1]);
      quad(S.ballast, A[1], A[2], B[2], B[1], UP);
      quad(S.concrete, A[0], A[1], B[1], B[0], [-1, 0, 0]);
      quad(S.concrete, A[2], A[3], B[3], B[2], [1, 0, 0]);
    }
    // abutment and end faces, square to the line
    quad(S.concrete, ...section(p0), [0, 0, 1]); quad(S.concrete, ...section(p1), [0, 0, -1]);
  }

  // ---- Bridges: through-plate-girder spans over 80th St, 79th St + the Belt Railway, and 78th St ----
  for (const [g0, g1] of GAPS) {
    const W = Math.max(...sGrid(g0, g1, 4).map(topHalf));
    sweep(S.ballast, g0, g1, 4, T0 - W + 0.7, T0 + W - 0.7, (s) => bed(s) - 0.6, (s) => bed(s) - 0.25, "top bottom sides");
    sweep(S.steel, g0 - 0.5, g1 + 0.5, 4, T0 - W + 0.4, T0 + W - 0.4, (s) => bed(s) - 1.2, (s) => bed(s) - 0.5, "top bottom sides");
    for (const sg of [-1, 1]) {
      const tc = T0 + sg * (W - 0.2);   // outer face 0.1 m past the fill's edge
      sweep(S.steel, g0 - 0.5, g1 + 0.5, 4, tc - 0.3, tc + 0.3, (s) => bed(s) - 1.3, (s) => bed(s) + 1.3);
    }
    // pier bents on the long span (ASSUMED spacing), columns kept 3 m clear of the Belt Railway / NS tracks
    if (g1 - g0 > 60) for (const sp of [-27, 4, 30, 54, 77]) {
      box(S.concrete, sp - 0.6, sp + 0.6, T0 - W + 0.2, T0 + W - 0.2, bed(sp) - 2.1, bed(sp) - 1.1, "bottom sides caps");
      for (const tc of [-7.5, 0, 7.5]) {
        const [x, z] = toXZ(sp, T0 + tc);
        if (distToBrc(x, z) < 3) continue;
        cols.push([sp, T0 + tc, bed(sp) - 2.0]);
      }
    }
  }
  // "Metra Auburn Park" name boards on both bridge girders over 79th St
  {
    const W = 9.9, sc = (T0 * SB - Z79) / CB;
    for (const sg of [-1, 1]) signBoard(S.sign, sc, 12, T0 + sg * (W + 0.3), bed(sc) - 1.1, bed(sc) + 0.9, 0.16);
  }

  // ---- Rock Island tracks: rails swept along s, ties instanced every 0.6 m ----
  for (const sg of [-1, 1]) for (const r of [-1, 1]) {
    const tc = (s) => T0 + sg * off(s) + r * RAIL_G;
    sweep(S.rail, -S_END, S_END, 4, (s) => tc(s) - 0.04, (s) => tc(s) + 0.04, (s) => bed(s) - 0.15, bed, "top sides");
  }
  for (let s = -S_END + 0.3; s < S_END; s += 0.6) {
    const d = (off(s + 0.5) - off(s - 0.5));
    for (const sg of [-1, 1]) ties.push([P(s, bed(s) - 0.3, T0 + sg * off(s)), -Math.atan(sg * d), 0.15]);
  }

  // ---- The island platform: concrete deck with yellow tactile edges ----
  const pyTop = (s) => bed(s) + 0.2, pyBot = (s) => bed(s) - 0.5;
  const pt0 = T0 - PLAT.half, pt1 = T0 + PLAT.half;
  sweep(S.platform, PLAT.s0, PLAT.s1, 4, pt0 + 0.6, pt1 - 0.6, pyBot, pyTop, "top");
  sweep(S.tactile, PLAT.s0, PLAT.s1, 4, pt0, pt0 + 0.6, pyBot, pyTop, "top");
  sweep(S.tactile, PLAT.s0, PLAT.s1, 4, pt1 - 0.6, pt1, pyBot, pyTop, "top");
  sweep(S.concrete, PLAT.s0, PLAT.s1, 4, pt0, pt1, pyBot, pyTop, "sides caps");

  // ---- The canopy: a platform-length polycarbonate wave on a central row of T-columns ----
  const CAN = [-58.5, 70], canLo = (s) => pyTop(s) + 3.6 + 0.45 * (1 - Math.cos(2 * Math.PI * (s - CAN[0]) / 20));
  sweep(S.canopy, CAN[0], CAN[1], 1.25, T0 - 3.9, T0 + 3.9, canLo, (s) => canLo(s) + 0.18);
  const canCols = [];
  for (let s = -48.5; s <= 69; s += 10) canCols.push(s);
  for (const s of canCols) {
    box(S.steel, s - 0.15, s + 0.15, T0 - 3.6, T0 + 3.6, canLo(s) - 0.35, canLo(s) + 0.05, "bottom sides caps");
    box(S.steel, s - 0.14, s + 0.14, T0 - 0.14, T0 + 0.14, pyTop(s) - 0.1, canLo(s) - 0.3, "sides");
  }

  // ---- Warming shelters, the headhouse with two elevators and a stair, benches, signs and lamps on the platform ----
  for (const [s0, s1, t0, t1] of SHELTERS) {
    box(S.glass, s0, s1, t0, t1, pyTop(s0) - 0.1, pyTop(s0) + 2.7, "sides caps");
    box(S.steel, s0 - 0.15, s1 + 0.15, t0 - 0.15, t1 + 0.15, pyTop(s0) + 2.65, pyTop(s0) + 2.9, "top bottom sides caps");
  }
  {
    const [s0, s1, t0, t1] = HEADHOUSE, y0 = pyTop(s0) - 0.1, yr = pyTop(s0) + 4.6;
    box(S.glass, s0, s1, t0, t1, y0, yr - 0.05, "sides caps");
    box(S.roofWhite, s0 - 0.4, s1 + 0.4, t0 - 0.4, t1 + 0.4, yr - 0.1, yr + 0.35, "top bottom sides caps");
    for (const tc of [-2.0, 2.0]) box(S.core, s0 + 0.4, s0 + 3.2, T0 + tc - 1.3, T0 + tc + 1.3, y0, yr + 1.55, "top sides caps");
    // the headhouse's steel frame: corner and mid posts
    for (const s of [s0, (s0 + s1) / 2, s1]) for (const t of [t0, t1]) box(S.steel, s - 0.12, s + 0.12, t - 0.12, t + 0.12, y0, yr - 0.08, "sides caps");
  }
  for (const s of [-46, -36, -16, -6, 4, 14, 44, 54, 64]) for (const sg of [-1, 1]) benches.push([s, pyTop(s) - 0.05, T0 + sg * 1.05, sg > 0 ? 0 : Math.PI]);
  for (const s of [-44, -4, 24, 56]) {
    for (const sg of [-1, 1]) {
      const t = T0 + sg * 3.1;
      signBoard(S.sign, s, 2.4, t, pyTop(s) + 2.0, pyTop(s) + 2.6);
      for (const dp of [-1.0, 1.0]) box(S.steel, s + dp - 0.04, s + dp + 0.04, t - 0.04, t + 0.04, pyTop(s) - 0.1, pyTop(s) + 2.05, "sides caps");
    }
  }
  for (const sg of [-1, 1]) lamps.push([71.5, pyTop(71.5) - 0.1, T0 + sg * 2.6, 4.2]);

  // ---- Street level: the retaining wall's living green wall, the entrance, the vendor building, the plaza ----
  sweep(S.green, -100, -72, 4, (s) => wallT(s) - 0.25, (s) => wallT(s) + 0.1, 0.6, 5.6, "top sides caps");
  {
    const [s0, s1, t0, t1] = VESTIBULE;
    box(S.glass, s0, s1, t0, t1, -0.2, 4.0, "sides caps");
    box(S.roofWhite, s0 - 0.3, s1 + 0.3, t0 - 0.4, t1 - 0.2, 3.95, 4.35, "top bottom sides caps");
    signBoard(S.sign, (s0 + s1) / 2, 5, t0 - 0.5, 4.45, 5.25, 0.14);
  }
  {
    const [s0, s1, t0, t1] = VENDOR, yE = 5.4, yW = 4.2;
    box(S.wallLight, s0, s1, t0 + 0.4, t1, -0.2, yW, "sides caps");     // back and side walls
    box(S.glass, s0 + 0.4, s1 - 0.4, t0, t0 + 0.45, -0.2, yW - 0.3, "sides caps");  // the storefront glass
    // a white shed roof falling from the wall (east) to the plaza (west)
    const r = (t, dy = 0) => yW + (yE - yW) * (t - (t0 - 0.8)) / (t1 - t0 + 0.75) + dy;
    const q = [[s0 - 0.5, t0 - 0.8], [s1 + 0.5, t0 - 0.8], [s1 + 0.5, t1 - 0.05], [s0 - 0.5, t1 - 0.05]];
    quad(S.roofWhite, ...q.map(([s, t]) => P(s, r(t, 0.3), t)), UP);
    quad(S.roofWhite, ...q.map(([s, t]) => P(s, r(t, -0.05), t)), DOWN);
    quad(S.roofWhite, P(s0 - 0.5, r(t0 - 0.8, -0.05), t0 - 0.8), P(s1 + 0.5, r(t0 - 0.8, -0.05), t0 - 0.8), P(s1 + 0.5, r(t0 - 0.8, 0.3), t0 - 0.8), P(s0 - 0.5, r(t0 - 0.8, 0.3), t0 - 0.8), [-1, 0, 0]);
    for (const s of [s0 - 0.5, s1 + 0.5]) quad(S.roofWhite, P(s, r(t0 - 0.8, -0.05), t0 - 0.8), P(s, r(t1 - 0.05, -0.05), t1 - 0.05), P(s, r(t1 - 0.05, 0.3), t1 - 0.05), P(s, r(t0 - 0.8, 0.3), t0 - 0.8), [0, 0, s < s0 ? 1 : -1]);
    // the side walls' gables, from the walls' tops up under the sloping roof
    for (const s of [s0, s1]) quad(S.wallLight, P(s, yW - 0.05, t0 + 0.4), P(s, yW - 0.05, t1), P(s, r(t1), t1), P(s, r(t0 + 0.4), t0 + 0.4), [0, 0, s === s0 ? 1 : -1]);
  }
  if (plaza) {
    // the paving, curb to curb
    prism(S.paving, plazaRingXZ().map(([x, z]) => { const p = PX(x, 0, z); return [p[0], p[2]]; }), -0.3, 0.15);
    // a white flat canopy over the walk from the entrance (ASSUMED from the rendering)
    const [c0, c1, ct0, ct1] = PLAZA_CANOPY;
    box(S.roofWhite, c0, c1, ct0, ct1, 3.4, 3.7, "top bottom sides caps");
    for (const t of [ct0 + 1, ct0 + 8, ct0 + 15]) for (const s of [c0 + 0.6, c1 - 0.6]) box(S.steel, s - 0.1, s + 0.1, t - 0.1, t + 0.1, 0.05, 3.45, "sides");
    // lawns (ASSUMED layout)
    const beds = [[-58, -36, -58, -32], [-70, -41, -70, -64]];
    for (const [s0, s1, t0, t1] of beds) box(S.lawn, s0, s1, t0, t1, 0.0, 0.35, "top sides caps");
    // trees, benches and lamps (ASSUMED places), variation from a seed
    [[-54, -52], [-54, -38], [-46, -45], [-40, -54], [-40, -36], [-66, -67], [-58, -67], [-50, -67], [-42, -67], [-32, -28], [-62, -50]]
      .forEach(([s, t], i) => trees.push([s, 0.3, t, 0.85 + 0.3 * rnd(i), rnd(i + 50) * 6.28]));
    [[-60, -45, Math.PI / 2], [-47, -30, 0], [-47, -60, Math.PI], [-56, -22, Math.PI], [-40, -22, Math.PI]]
      .forEach(([s, t, r]) => benches.push([s, 0.1, t, r]));
    [[-68, -45], [-50, -26], [-36, -28], [-40, -62], [-68, -62], [-58, -30]].forEach(([s, t]) => lamps.push([s, 0.1, t, 5.5]));
  }

  // ---- The Belt Railway of Chicago / Norfolk Southern fill and tracks, which the Rock Island bridges over ----
  if (beltRailway) {
    const zs = (z0, z1) => sGrid(z0, z1, 6);
    for (const [z0, z1] of [[BRC_Z[0], BRC_GAP[0]], [BRC_GAP[1], BRC_Z[1]]]) {
      const zz = zs(z0, z1), W = zz.map((z) => PX(brcEdges(z)[0], 0, z)), E = zz.map((z) => PX(brcEdges(z)[1], 0, z));
      const v = (p, y) => [p[0], y, p[2]];
      for (let i = 0; i < zz.length - 1; i++) {
        quad(S.ballast, v(W[i], BRC_TOP), v(E[i], BRC_TOP), v(E[i + 1], BRC_TOP), v(W[i + 1], BRC_TOP), UP);
        const ow = sub(W[i], E[i]), oe = sub(E[i], W[i]);
        quad(S.concrete, v(W[i], -0.3), v(W[i], BRC_TOP), v(W[i + 1], BRC_TOP), v(W[i + 1], -0.3), [ow[0], 0, ow[2]]);
        quad(S.concrete, v(E[i], -0.3), v(E[i], BRC_TOP), v(E[i + 1], BRC_TOP), v(E[i + 1], -0.3), [oe[0], 0, oe[2]]);
      }
      const n = zz.length - 1, d0 = sub(PX(0, 0, zz[0]), PX(0, 0, zz[1])), d1 = sub(PX(0, 0, zz[n]), PX(0, 0, zz[n - 1]));
      quad(S.concrete, v(W[0], -0.3), v(E[0], -0.3), v(E[0], BRC_TOP), v(W[0], BRC_TOP), d0);
      quad(S.concrete, v(W[n], -0.3), v(E[n], -0.3), v(E[n], BRC_TOP), v(W[n], BRC_TOP), d1);
    }
    // its bridge over 79th St: a steel deck and ballast
    const ring = (za, zb) => [PX(brcEdges(za)[0] + 0.3, 0, za), PX(brcEdges(za)[1] - 0.3, 0, za), PX(brcEdges(zb)[1] - 0.3, 0, zb), PX(brcEdges(zb)[0] + 0.3, 0, zb)].map((p) => [p[0], p[2]]);
    prism(S.steel, ring(BRC_GAP[0] - 0.5, BRC_GAP[1] + 0.5), 1.6, 2.9, "sides");
    prism(S.steel, ring(BRC_GAP[0] - 0.5, BRC_GAP[1] + 0.5), 1.6, 1.6, "top");
    prism(S.ballast, ring(BRC_GAP[0], BRC_GAP[1]), 2.4, BRC_TOP, "top");
    S.steel.n.length && fixDown(S.steel);
    // rails and ties
    for (const pl0 of BRC_TRACKS) {
      const pl = clipZ(pl0, BRC_Z[0], BRC_Z[1]).map(([x, z]) => { const p = PX(x, 0, z); return [p[0], p[2]]; });
      for (let i = 0; i < pl.length - 1; i++) {
        const [a, b] = [pl[i], pl[i + 1]], du = b[0] - a[0], dw = b[1] - a[1], l = Math.hypot(du, dw), nu = -dw / l, nw = du / l;
        for (const r of [-1, 1]) beam(S.rail, [a[0] + nu * r * RAIL_G, a[1] + nw * r * RAIL_G], [b[0] + nu * r * RAIL_G, b[1] + nw * r * RAIL_G], 0.04, BRC_TOP + 0.1, BRC_TOP + 0.25);
        const rot = Math.atan2(-du, -dw);
        for (let k = 0.3; k < l; k += 0.6) ties.push([[a[0] + du * k / l, BRC_TOP - 0.05, a[1] + dw * k / l], rot - Math.PI / 2, 0.15, true]);
      }
    }
  }

  // ---- An optional Metra train on the west track (off by default) ----
  if (trains) {
    const tc = T0 - off(0);
    for (let c = 0; c < 6; c++) {
      const s0 = -66 + c * 26.2, s1 = s0 + 25.6;
      sweep(S.train, s0, s1, 25.6, tc - 1.52, tc + 1.52, (s) => bed(s) + 0.25, (s) => bed(s) + 4.75);
      sweep(S.trainDark, s0 + 0.8, s1 - 0.8, 24, tc - 1.58, tc + 1.58, (s) => bed(s) + 2.0, (s) => bed(s) + 2.7, "sides");
    }
  }

  // ---- Meshes ----
  const inner = new THREE.Group();
  inner.rotation.y = -BEAR;
  const counts = { triangles: 0, materials: 0, instances: 0 };
  const used = new Set();
  for (const [k, so] of Object.entries(S)) {
    if (!so.p.length) continue;
    const m = new THREE.Mesh(toGeometry(THREE, so), M[k]);
    m.name = `auburn-park-${k}`; inner.add(m);
    counts.triangles += so.p.length / 9; used.add(M[k].name);
  }
  const o = new THREE.Object3D();
  const instanced = (name, geo, material, list, place) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach((it, i) => { place(o, it); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = `auburn-park-${name}`; inner.add(im);
    counts.triangles += list.length * (geo.attributes.position.count / 3); counts.instances += list.length; used.add(material.name);
  };
  // ties: 2.6 x 0.23 x 0.15 m; the inner frame's u is across the Rock Island
  const tg = soup(); { const v = (u, y, w) => [u, y, w];
    const c = [[-1.3, -0.115], [1.3, -0.115], [1.3, 0.115], [-1.3, 0.115]];
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; quad(tg, v(a[0], 0, a[1]), v(b[0], 0, b[1]), v(b[0], 1, b[1]), v(a[0], 1, a[1]), [(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2]); }
    quad(tg, ...c.map(([u, w]) => v(u, 1, w)), UP); }
  instanced("ties", toGeometry(THREE, tg), M.ties, ties, (o, [p, r, h, brc]) => { o.position.set(...p); o.rotation.set(0, brc ? r + Math.PI / 2 : r, 0); o.scale.set(1, h, 1); });
  // the canopy's columns' feet are part of the steel soup; bridge pier columns, 0.9 m square
  const cg = soup(); box(cg, -0.45, 0.45, -0.45, 0.45, 0, 1, "sides top");
  instanced("pier-columns", toGeometry(THREE, cg), M.concrete, cols, (o, [s, t, yTop]) => { o.position.set(...P(s, -0.3, t)); o.rotation.set(0, 0, 0); o.scale.set(1, yTop + 0.3, 1); });
  // benches: a seat and a back, 1.8 m long
  const bg = soup(); box(bg, -0.9, 0.9, -0.25, 0.22, 0.42, 0.5, "top bottom sides caps"); box(bg, -0.9, 0.9, -0.3, -0.25, 0.42, 0.9, "top sides caps");
  box(bg, -0.8, -0.7, -0.2, 0.15, 0, 0.42, "sides caps"); box(bg, 0.7, 0.8, -0.2, 0.15, 0, 0.42, "sides caps");
  instanced("benches", toGeometry(THREE, bg), M.bench, benches, (o, [s, y, t, r]) => { o.position.set(...P(s, y, t)); o.rotation.set(0, r, 0); o.scale.set(1, 1, 1); });
  // lamps: a pole and a head
  const lg = soup(); box(lg, -0.07, 0.07, -0.07, 0.07, 0, 1, "sides"); box(lg, -0.3, 0.3, -0.12, 0.12, 0.97, 1.03, "top bottom sides caps");
  instanced("lamps", toGeometry(THREE, lg), M.lamp, lamps, (o, [s, y, t, h]) => { o.position.set(...P(s, y, t)); o.rotation.set(0, 0, 0); o.scale.set(1, h, 1); });
  // trees: a trunk and a crown
  const trunk = new THREE.CylinderGeometry(0.16, 0.22, 3.2, 6, 1, true).translate(0, 1.6, 0).toNonIndexed();
  const crown = new THREE.IcosahedronGeometry(2.6, 1).scale(1, 1.15, 1).translate(0, 5.6, 0);
  instanced("tree-trunks", trunk, M.trunk, trees, (o, [s, y, t, k, r]) => { o.position.set(...P(s, y, t)); o.rotation.set(0, r, 0); o.scale.set(k, k, k); });
  instanced("tree-crowns", crown.index ? crown.toNonIndexed() : crown, M.crown, trees, (o, [s, y, t, k, r]) => { o.position.set(...P(s, y, t)); o.rotation.set(0, r, 0); o.scale.set(k, k, k); });
  counts.triangles = Math.round(counts.triangles); counts.materials = used.size;

  const group = new THREE.Group();
  group.name = "auburn-park";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}
// prism() fans face up; the BRC deck's underside fan must face down
function fixDown(S) {
  const n = S.n.length;
  for (let j = n - 9 * 4; j < n; j += 9) {
    if (S.n[j + 1] <= 0) continue;
    const p = S.p, i = j;
    for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; }
    for (let k = 0; k < 9; k++) S.n[j + k] = -S.n[j + k];
  }
}

// The Rock Island corridor (embankment toe to toe, 250 m past the platform ends) and the station plaza, one ring of
// [x, z] local metres round origin: clears the city layer's buildings and trees
export function auburnParkSite(origin = AUBURN_PARK_CENTRE) {
  const [ox, oz] = shift(origin);
  const pl = plazaRingXZ().map(([x, z]) => toST(x, z));
  const ps0 = Math.min(...pl.map((p) => p[0])), ps1 = Math.max(...pl.map((p) => p[0])), pt0 = Math.min(...pl.map((p) => p[1]));
  const W = T0 - 26, E = T0 + 26;
  return [[-S_END, W], [ps0, W], [ps0, pt0], [ps1, pt0], [ps1, W], [S_END, W], [S_END, E], [-S_END, E]]
    .map(([s, t]) => { const [x, z] = toXZ(s, t); return [x + ox, z + oz]; });
}

// Every building the model draws (the headhouse, the two warming shelters, the street-level entrance and the vendor
// building) for the Development Map's `replaces`: flat closed rings [x, z, x, z, ...] of local metres round origin,
// the same form as lakeShore400BuildingFootprints(). x east, z south.
export function auburnParkBuildingFootprints(origin = AUBURN_PARK_CENTRE) {
  const [ox, oz] = shift(origin);
  return [HEADHOUSE, ...SHELTERS, VESTIBULE, VENDOR].map(([s0, s1, t0, t1]) => {
    const r = [[s0, t0], [s1, t0], [s1, t1], [s0, t1], [s0, t0]];
    return r.flatMap(([s, t]) => { const [x, z] = toXZ(s, t); return [x + ox, z + oz]; });
  });
}
