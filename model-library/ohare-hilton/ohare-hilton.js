/*
 * The Hilton Chicago O'Hare Airport (10000 W O'Hare Ave; opened 1973, C. F. Murphy Associates), the hotel in the middle
 * of O'Hare's terminal core: a ten-storey crescent slab, about 225 m long and 18-20 m deep, its hollow (south-west) face
 * turned to Terminal 2 and the terminals, its round (north-east) back to the main parking garage. Made for Chicago
 * Cityscape's Real-Time Development Map; standalone, not in the film. Drawn: the slab in its dark glazed curtain wall (a
 * square grid of tinted lites and dark spandrels, as a canvas texture), the ground floor set back behind a row of
 * cream-clad columns, the main entrance canopy on the terminal side and the low canopy along the garage side, the
 * flat roof with its parapet, the cream mechanical penthouse with red HILTON letters on both faces, two dark stair
 * towers on the garage face, rooftop units and the antenna masts.
 *
 * NOT DRAWN: aircraft, the apron, taxiways and paving, the main parking garage beside the hotel, the Terminal 5
 * parking garage, the ATS people mover and its stations, the CTA Blue Line O'Hare station below the hotel, the roadway
 * viaducts, the control towers, cargo and hangar areas, the terminals themselves (their own modules). No surface
 * parking (the hotel's front lot is not drawn, so there is nothing for a parking option to hide). No people or cars.
 *
 * Coordinates: local metres, x east, y up, z south, about OHARE_HILTON_CENTRE; correct for any origin. y = 0 is the
 * grade round the hotel, 197.6 m NAVD88 (2022 Cook County LiDAR bare earth, 197.4-197.9 on both sides; the apron
 * and the lower roadway level are at the same grade here). The slab is built along its own curved centreline: d is
 * the distance from the south-east end, e the offset across it (positive to the north-east).
 *
 * MEASURED
 *   - Footprint: OSM way 163500121 (building=hotel, building:levels=10), the crescent as drawn, 223 m along its
 *     centreline, 17.6 m deep at the south-east end, about 19 m in the middle.
 *   - Main roof 31.5 m (2022 DSM median 229.1 m along three lines down the roof, minus the 197.6 m grade;
 *     model-library/ohare-hilton/refs/lidar-along*.csv, lidar-cross-*.csv).
 *   - The penthouse: the DSM rises to 231-234.4 m between about d 98 and 128 (to 33.5-36.8 m), so it is drawn there.
 *   - Main entrance canopy on the terminal side: the DSM reads 204.3 m (6.7 m) 6-12 m outside the south-west face for
 *     d about 66-84; the garage-side canopy reads 6.6 m 1 m outside the north-east face (cross-section at mid-length).
 * ASSUMED (from the Commons and Flickr photos in model-library/ohare-hilton/refs/; see SOURCES.md)
 *   - Storeys: a 5.4 m lobby storey and nine of 2.9 m to the 31.5 m roof; parapet to 32.2 m (0.7 m).
 *   - Curtain wall: 1.5 m lites in a 3.0 m tile, a 0.8 m dark spandrel each storey (canvas texture, 256 px).
 *   - Lobby: glass set 1.6 m behind the facade on every side; cream columns (1.0 x 0.8 m) every 9 m on the facade line.
 *   - Main canopy d 60-100, 7 m deep, 5.2-6.6 m, with a column row 6.4 m out; garage-side canopy d 8 to L-8, 3 m deep,
 *     5.0-6.0 m. Both white fascias.
 *   - Penthouse d 98-128, 3 m in from the terminal face and 4 m in from the garage face, to 35.4 m; HILTON in 2.6 m
 *     red letters on both faces. Stair towers 4 m wide on the garage face at d 67 and 152 (0.3 m proud, to 32.6 m).
 *   - Rooftop units (sizes and places from a seed) and four 5 m masts at the north-west end.
 *
 * Sources: model-library/ohare-hilton/ohare-hilton.md. Counts are on the group as userData.counts (and in model-library/ohare-hilton/stills/
 * ohare-hilton.json): 3,516 triangles (80 instances), 9 materials, one 256 px canvas texture. Options: `canopies`
 * and `rooftop` (both on); the footprints function honours `canopies`.
 * Lint: `node tools/scene-lint.mjs --query devmap-models=ohare-hilton --station ohare-hilton` (no issues).
 */
export const OHARE_HILTON_CENTRE = [-87.90421, 41.97743];
// [west, south, east, north]: the hotel with its two canopies
export const OHARE_HILTON_BBOX = [-87.90537, 41.97678, -87.90301, 41.9781];

// OSM way 163500121, [lon, lat], counter-clockwise from the south-east corner of the terminal (south-west) face
const RING = [
  [-87.9032208, 41.9767962], [-87.9033544, 41.9769341], [-87.9034137, 41.9769866], [-87.9034732, 41.9770393],
  [-87.9034847, 41.9770495], [-87.9035304, 41.9770875], [-87.90359, 41.9771365], [-87.9036381, 41.9771728],
  [-87.9036512, 41.9771827], [-87.9036778, 41.9772028], [-87.903716, 41.9772312], [-87.9037461, 41.9772513],
  [-87.9037518, 41.9772551], [-87.9037696, 41.9772669], [-87.9038045, 41.9772917], [-87.9038722, 41.9773344],
  [-87.9038886, 41.9773449], [-87.9039121, 41.97736], [-87.9039383, 41.9773753], [-87.903998, 41.9774103],
  [-87.9040275, 41.9774276], [-87.9040742, 41.9774535], [-87.9041213, 41.9774796], [-87.9041448, 41.9774926],
  [-87.9042424, 41.9775409], [-87.9042676, 41.9775534], [-87.9042999, 41.9775681], [-87.9043785, 41.9776041],
  [-87.9043922, 41.9776101], [-87.9044278, 41.9776251], [-87.9044589, 41.9776381], [-87.9045206, 41.9776641],
  [-87.9045366, 41.9776701], [-87.904576, 41.9776864], [-87.9046008, 41.9776946], [-87.9046126, 41.977699],
  [-87.9046508, 41.9777126], [-87.9047383, 41.9777425], [-87.9047847, 41.9777584], [-87.9048602, 41.9777816],
  [-87.9049205, 41.9778001], [-87.9050582, 41.9778376], [-87.9051977, 41.9778711], [-87.9053391, 41.9779004],
  [-87.9053593, 41.9779032], [-87.9053444, 41.9779416], [-87.905338, 41.9779591], [-87.9053031, 41.9780553],
  [-87.9052425, 41.9780428], [-87.9051526, 41.9780232], [-87.9050039, 41.9779856], [-87.9048589, 41.9779439],
  [-87.9047139, 41.9778981], [-87.9045727, 41.9778495], [-87.904538, 41.9778371], [-87.9045146, 41.9778287],
  [-87.9044709, 41.9778126], [-87.9044464, 41.9778023], [-87.9043874, 41.9777775], [-87.9043433, 41.9777585],
  [-87.9042764, 41.9777297], [-87.9042554, 41.9777207], [-87.9042121, 41.9777004], [-87.9041927, 41.9776914],
  [-87.9041775, 41.9776843], [-87.9041598, 41.9776761], [-87.9041429, 41.9776681], [-87.9041252, 41.9776599],
  [-87.9041099, 41.9776519], [-87.9040038, 41.9775966], [-87.9039898, 41.977589], [-87.9039733, 41.9775802],
  [-87.9039572, 41.9775713], [-87.90394, 41.9775619], [-87.9039247, 41.9775532], [-87.9039084, 41.9775443],
  [-87.9038089, 41.9774863], [-87.9038011, 41.9774822], [-87.9037424, 41.9774457], [-87.9036775, 41.9774057],
  [-87.9036609, 41.9773955], [-87.9036359, 41.9773788], [-87.90361, 41.9773615], [-87.9035771, 41.9773395],
  [-87.903545, 41.9773165], [-87.9035069, 41.9772876], [-87.9034934, 41.9772774], [-87.9034437, 41.9772394],
  [-87.9033836, 41.9771933], [-87.9033183, 41.9771398], [-87.9032872, 41.9771143], [-87.9032794, 41.9771079],
  [-87.9032547, 41.9770868], [-87.9031888, 41.9770307], [-87.9030857, 41.9769274], [-87.903051, 41.9768916],
];
const KX = 111320 * Math.cos(OHARE_HILTON_CENTRE[1] * Math.PI / 180), KZ = 111070;
const LOC = RING.map(([lon, lat]) => [(lon - OHARE_HILTON_CENTRE[0]) * KX, (OHARE_HILTON_CENTRE[1] - lat) * KZ]);
// The model's offset from an origin other than the centre
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(OHARE_HILTON_CENTRE[0] - origin[0]) * k, (origin[1] - OHARE_HILTON_CENTRE[1]) * KZ];
}

// ---- The centreline frame: the two long faces resampled by length into N stations ----
const N = 64;
const SIDE_A = LOC.slice(0, 45); // the terminal (south-west) face, south-east to north-west
const SIDE_B = LOC.slice(47).reverse(); // the garage (north-east) face, south-east to north-west
function resample(p, n) {
  const cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const out = [];
  for (let k = 0, j = 0; k <= n; k++) {
    const s = cum[cum.length - 1] * k / n;
    while (j < p.length - 2 && cum[j + 1] < s) j++;
    const t = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push([p[j][0] + (p[j + 1][0] - p[j][0]) * t, p[j][1] + (p[j + 1][1] - p[j][1]) * t]);
  }
  return out;
}
const RA = resample(SIDE_A, N), RB = resample(SIDE_B, N);
const ST = RA.map((a, i) => {
  const b = RB[i], w = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2;
  return { c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u: [(b[0] - a[0]) / (2 * w), (b[1] - a[1]) / (2 * w)], w };
});
ST.forEach((s, i) => {
  const p = ST[Math.max(0, i - 1)].c, q = ST[Math.min(N, i + 1)].c, l = Math.hypot(q[0] - p[0], q[1] - p[1]);
  s.t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
  s.d = i ? ST[i - 1].d + Math.hypot(s.c[0] - ST[i - 1].c[0], s.c[1] - ST[i - 1].c[1]) : 0;
});
const L = ST[N].d;
const lerp = (a, b, t) => a + (b - a) * t;
// the station at distance d along the centreline
function at(d) {
  let i = 0;
  while (i < N - 1 && ST[i + 1].d < d) i++;
  const a = ST[i], b = ST[i + 1], t = (d - a.d) / (b.d - a.d);
  const u = [lerp(a.u[0], b.u[0], t), lerp(a.u[1], b.u[1], t)], ul = Math.hypot(...u);
  const tt = [lerp(a.t[0], b.t[0], t), lerp(a.t[1], b.t[1], t)], tl = Math.hypot(...tt);
  return { c: [lerp(a.c[0], b.c[0], t), lerp(a.c[1], b.c[1], t)], u: [u[0] / ul, u[1] / ul], t: [tt[0] / tl, tt[1] / tl], w: lerp(a.w, b.w, t), d };
}
const stations = (d0, d1) => [at(d0), ...ST.filter((s) => s.d > d0 + 0.05 && s.d < d1 - 0.05), at(d1)];
const P = (s, e) => [s.c[0] + s.u[0] * e, s.c[1] + s.u[1] * e];

// Heights (y, metres above the 197.6 m grade)
const LOBBY = 5.4, ROOF = 31.5, PARAPET = 32.2, STOREY = 2.9, SET = 1.6, PAR_W = 0.35;
const PENT = { d0: 98, d1: 128, inA: 3, inB: 4, top: 35.4 };
const CANOPY = { d0: 60, d1: 100, out: 7, y0: 5.2, y1: 6.6, cols: 6.4 };
const CANOPY_B = { d0: 8, d1: L - 8, out: 3, y0: 5.0, y1: 6.0 };
const STAIRS = [67, 152];

// ---- seeded variation (no Math.random) ----
function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---- canvas texture (browser only; in Node the material keeps its plain colour) ----
// one tile = 3.0 m x one 2.9 m storey: mullions every 1.5 m, a 0.8 m spandrel at the floor line
const WALL_TILE = [3.0, STOREY];
function wallTexture(THREE) {
  if (typeof document === "undefined") return null;
  const n = 256, c = document.createElement("canvas"); c.width = c.height = n;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, n);
  grad.addColorStop(0, "#3a4650"); grad.addColorStop(1, "#2b353e");
  g.fillStyle = grad; g.fillRect(0, 0, n, n);
  g.fillStyle = "#1e2328"; g.fillRect(0, n * (1 - 0.8 / STOREY), n, n * 0.8 / STOREY);
  g.fillStyle = "#59616a";
  for (const x of [0, n / 2, n]) g.fillRect(x - 3, 0, 6, n);
  g.fillRect(0, n * (1 - 0.8 / STOREY) - 2, n, 4); g.fillRect(0, 0, n, 3); g.fillRect(0, n - 3, n, 3);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function buildOhareHilton({ THREE, origin = OHARE_HILTON_CENTRE, canopies = true, rooftop = true } = {}) {
  const tex = wallTexture(THREE);
  const mat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.7, metalness: 0.05, ...o });
  const M = {
    wall: mat("hilton-curtain-wall", tex ? 0xffffff : 0x313b44, { map: tex, roughness: 0.55, metalness: 0.15 }),
    lobby: mat("hilton-lobby-glass", 0x262e35, { roughness: 0.55, metalness: 0.15 }),
    cream: mat("hilton-cream-cladding", 0xd8cda8),
    white: mat("hilton-white-fascia", 0xe6e6e1, { roughness: 0.6 }),
    roof: mat("hilton-roof", 0x8a8c88, { roughness: 0.9 }),
    pent: mat("hilton-penthouse", 0xe2ddd0),
    red: mat("hilton-red-letters", 0xc0182a, { roughness: 0.6 }),
    dark: mat("hilton-dark-panel", 0x262b30, { roughness: 0.6, metalness: 0.15 }),
    metal: mat("hilton-rooftop-metal", 0xa3a8ab, { roughness: 0.6, metalness: 0.2 }),
  };
  const buf = new Map();
  const B = (m) => { if (!buf.has(m)) buf.set(m, { p: [], n: [], u: [] }); return buf.get(m); };
  // a triangle, wound to face n
  function tri(m, a, b, c, n, ua, ub, uc) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; }
    const o = B(m);
    o.p.push(...a, ...b, ...c); o.n.push(...n, ...n, ...n); o.u.push(...ua, ...ub, ...uc);
  }
  const quad = (m, a, b, c, d, n, ua = [0, 0], ub = [1, 0], uc = [1, 1], ud = [0, 1]) => { tri(m, a, b, c, n, ua, ub, uc); tri(m, a, c, d, n, ua, uc, ud); };
  const horiz = (q0, q1, hint) => {
    let n = [q1[1] - q0[1], 0, -(q1[0] - q0[0])]; const l = Math.hypot(n[0], n[2]) || 1; n = [n[0] / l, 0, n[2] / l];
    return n[0] * hint[0] + n[2] * hint[1] < 0 ? [-n[0], 0, -n[2]] : n;
  };
  // A wall along a line of plan points, y0 to y1, facing the hint; uv in tiles of tw x th from y = yb
  function wall(m, pts, y0, y1, hints, [tw, th, yb] = [4, 4, 0]) {
    let run = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 1e-4) continue;
      const n = horiz(a, b, hints[i]), u0 = run / tw, u1 = (run + len) / tw, v0 = (y0 - yb) / th, v1 = (y1 - yb) / th;
      quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], n, [u0, v0], [u1, v0], [u1, v1], [u0, v1]);
      run += len;
    }
  }
  function ribbon(m, pa, pb, y, up) {
    const n = [0, up ? 1 : -1, 0];
    for (let i = 0; i < pa.length - 1; i++) {
      const q = [pa[i], pa[i + 1], pb[i + 1], pb[i]].map((p) => [p[0], y, p[1]]);
      quad(m, ...q, n, ...q.map((p) => [p[0] / 4, p[2] / 4]));
    }
  }
  // A solid along the centreline from d0 to d1, between offsets eA(s) and eB(s), y0 to y1
  function prism(m, d0, d1, eA, eB, y0, y1, o = {}) {
    const S = stations(d0, d1), PA = S.map((s) => P(s, eA(s))), PB = S.map((s) => P(s, eB(s)));
    const { sideA = true, sideB = true, end0 = true, end1 = true, top = true, bottom = true, uv } = o;
    if (sideA) wall(m, PA, y0, y1, S.map((s) => [-s.u[0], -s.u[1]]), uv);
    if (sideB) wall(m, PB, y0, y1, S.map((s) => s.u), uv);
    const s0 = S[0], s1 = S[S.length - 1];
    if (end0) wall(m, [PA[0], PB[0]], y0, y1, [[-s0.t[0], -s0.t[1]]], uv);
    if (end1) wall(m, [PA[PA.length - 1], PB[PB.length - 1]], y0, y1, [s1.t], uv);
    if (top) ribbon(m, PA, PB, y1, true);
    if (bottom && y1 > y0) ribbon(m, PA, PB, y0, false);
  }
  const wA = (k) => (s) => -(s.w - k), wB = (k) => (s) => s.w - k;

  // ---- the slab: curtain wall from the lobby to the parapet, open below (the soffit closes it) ----
  prism(M.wall, 0, L, wA(0), wB(0), LOBBY, PARAPET, { top: false, bottom: false, uv: [...WALL_TILE, LOBBY] });
  // parapet tops and their inner faces (dark metal coping, as the photos show the glass running to the top); the roof
  prism(M.dark, 0, L, wA(0), wA(PAR_W), ROOF - 0.1, PARAPET, { sideA: false, end0: false, end1: false, bottom: false });
  prism(M.dark, 0, L, wB(PAR_W), wB(0), ROOF - 0.1, PARAPET, { sideB: false, end0: false, end1: false, bottom: false });
  prism(M.dark, 0, PAR_W, wA(PAR_W), wB(PAR_W), ROOF - 0.1, PARAPET, { sideA: false, sideB: false, end0: false, bottom: false });
  prism(M.dark, L - PAR_W, L, wA(PAR_W), wB(PAR_W), ROOF - 0.1, PARAPET, { sideA: false, sideB: false, end1: false, bottom: false });
  prism(M.roof, PAR_W, L - PAR_W, wA(PAR_W), wB(PAR_W), ROOF, ROOF, { sideA: false, sideB: false, end0: false, end1: false });
  // the lobby storey: glass set back SET behind the facade, and the soffit over the setback
  prism(M.lobby, SET, L - SET, wA(SET), wB(SET), -0.3, LOBBY + 0.1, { top: false, bottom: false, uv: [1.8, 5.4, 0] });
  const soffit = { sideA: false, sideB: false, end0: false, end1: false, top: false };
  prism(M.dark, 0, L, wA(0), wA(SET), LOBBY - 0.01, LOBBY, soffit);
  prism(M.dark, 0, L, wB(SET), wB(0), LOBBY - 0.01, LOBBY, soffit);
  prism(M.dark, 0, SET, wA(SET), wB(SET), LOBBY - 0.01, LOBBY, soffit);
  prism(M.dark, L - SET, L, wA(SET), wB(SET), LOBBY - 0.01, LOBBY, soffit);
  // stair towers on the garage face
  for (const d of STAIRS) prism(M.dark, d - 2, d + 2, wB(0.3), wB(-0.3), LOBBY + 0.3, PARAPET + 0.4, { bottom: true });
  // the penthouse
  prism(M.pent, PENT.d0, PENT.d1, wA(PENT.inA), wB(PENT.inB), ROOF - 0.2, PENT.top, { bottom: false });
  if (canopies) {
    prism(M.white, CANOPY.d0, CANOPY.d1, (s) => -(s.w + CANOPY.out), wA(0.4), CANOPY.y0, CANOPY.y1);
    prism(M.white, CANOPY_B.d0, CANOPY_B.d1, wB(0.4), (s) => s.w + CANOPY_B.out, CANOPY_B.y0, CANOPY_B.y1);
  }

  // ---- HILTON on both faces of the penthouse: red box letters, 2.6 m tall, sunk 0.1 m into the panels ----
  const LH = 2.6, LW = 2.0, SW = 0.45, GAP = 0.7, LY = ROOF + 0.9;
  const GLYPH = {
    H: [[0, SW, 0, LH], [LW - SW, LW, 0, LH], [SW, LW - SW, LH / 2 - SW / 2, LH / 2 + SW / 2]],
    I: [[LW / 2 - SW / 2, LW / 2 + SW / 2, 0, LH]],
    L: [[0, SW, 0, LH], [SW, LW, 0, SW]],
    T: [[LW / 2 - SW / 2, LW / 2 + SW / 2, 0, LH - SW], [0, LW, LH - SW, LH]],
    O: [[0, SW, 0, LH], [LW - SW, LW, 0, LH], [SW, LW - SW, 0, SW], [SW, LW - SW, LH - SW, LH]],
    N: [[0, SW, 0, LH], [LW - SW, LW, 0, LH], ...[0, 1, 2, 3].map((k) => {
      const a0 = SW + k * (LW - 2 * SW) / 4, h = LH - (k + 0.5) * LH / 4;
      return [a0, a0 + (LW - 2 * SW) / 4, h - LH / 6, h + LH / 6];
    })],
  };
  function box(m, O, t, n, a0, a1, b0, b1, c0, c1) {
    const C = (a, b, c) => [O[0] + t[0] * a + n[0] * c, O[1] + b, O[2] + t[1] * a + n[1] * c];
    const T3 = [t[0], 0, t[1]], N3 = [n[0], 0, n[1]];
    quad(m, C(a0, b0, c1), C(a1, b0, c1), C(a1, b1, c1), C(a0, b1, c1), N3);
    quad(m, C(a0, b0, c0), C(a0, b0, c1), C(a0, b1, c1), C(a0, b1, c0), T3.map((v) => -v));
    quad(m, C(a1, b0, c0), C(a1, b0, c1), C(a1, b1, c1), C(a1, b1, c0), T3);
    quad(m, C(a0, b1, c0), C(a1, b1, c0), C(a1, b1, c1), C(a0, b1, c1), [0, 1, 0]);
    quad(m, C(a0, b0, c0), C(a1, b0, c0), C(a1, b0, c1), C(a0, b0, c1), [0, -1, 0]);
  }
  const word = "HILTON", span = word.length * LW + (word.length - 1) * GAP, dm = (PENT.d0 + PENT.d1) / 2;
  for (const face of [-1, 1]) {
    // read left to right from outside: toward lower d on the terminal face, higher d on the garage face
    [...word].forEach((ch, k) => {
      const da = dm - face * (span / 2 - k * (LW + GAP)), s = at(da);
      const e = face < 0 ? -(s.w - PENT.inA) : s.w - PENT.inB, p = P(s, e);
      const t = [face * s.t[0], face * s.t[1]], n = [face * s.u[0], face * s.u[1]];
      for (const [a0, a1, b0, b1] of GLYPH[ch]) box(M.red, [p[0], LY, p[1]], t, n, a0, a1, b0, b1, -0.1, 0.25);
    });
  }

  // ---- merge: one mesh per material ----
  const inner = new THREE.Group();
  const counts = { triangles: 0, instances: 0 };
  const used = new Set();
  for (const [m, o] of buf) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(o.u, 2));
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name;
    inner.add(mesh); used.add(m); counts.triangles += o.p.length / 9;
  }

  // ---- instanced parts: columns, canopy columns, rooftop units, masts ----
  const q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), mtx = new THREE.Matrix4();
  function instanced(name, geo, m, list) {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, m, list.length); im.name = name;
    list.forEach(([x, y, z, yaw, sx, sy, sz], i) => {
      q.setFromAxisAngle(Y, yaw);
      im.setMatrixAt(i, mtx.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz)));
    });
    im.instanceMatrix.needsUpdate = true;
    inner.add(im); used.add(m);
    const per = (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
    counts.triangles += per * list.length; counts.instances += list.length;
  }
  const yawOf = (s) => Math.atan2(-s.t[1], s.t[0]);
  const cols = [];
  for (let d = 4.5; d < L - 4; d += 9) {
    const s = at(d);
    for (const e of [-(s.w - 0.7), s.w - 0.7]) { const p = P(s, e); cols.push([p[0], (LOBBY + 0.1 - 0.3) / 2, p[1], yawOf(s), 1.0, LOBBY + 0.4, 0.8]); }
  }
  if (canopies) for (let d = CANOPY.d0 + 3; d < CANOPY.d1 - 2; d += 8.5) {
    const s = at(d), p = P(s, -(s.w + CANOPY.cols));
    cols.push([p[0], (CANOPY.y0 + 0.1 - 0.3) / 2, p[1], yawOf(s), 0.8, CANOPY.y0 + 0.4, 0.8]);
  }
  instanced("hilton-columns", new THREE.BoxGeometry(1, 1, 1), M.cream, cols);
  if (rooftop) {
    const rnd = mulberry32(0x0a4e17), units = [];
    for (let k = 0; units.length < 18 && k < 200; k++) {
      const d = 12 + rnd() * (L - 24);
      if (d > PENT.d0 - 4 && d < PENT.d1 + 4) continue;
      if (STAIRS.some((x) => Math.abs(d - x) < 4)) continue;
      const s = at(d), e = (rnd() * 2 - 1) * (s.w - 4.5), p = P(s, e), h = 1.3 + rnd() * 1.2;
      if (units.some((u) => Math.hypot(u[0] - p[0], u[2] - p[1]) < 5.5)) continue;
      units.push([p[0], ROOF - 0.1 + h / 2, p[1], yawOf(s), 2.4 + rnd() * 1.8, h, 1.6 + rnd() * 1.2]);
    }
    for (const f of [0.25, 0.5, 0.75]) {
      const s = at(PENT.d0 + f * (PENT.d1 - PENT.d0)), p = P(s, (PENT.inA - PENT.inB) / 2 + (f - 0.5) * 3), h = 1.1 + f * 0.5;
      units.push([p[0], PENT.top - 0.1 + h / 2, p[1], yawOf(s), 3.2, h, 2.2]);
    }
    instanced("hilton-rooftop-units", new THREE.BoxGeometry(1, 1, 1), M.metal, units);
    const s = at(L - 5), masts = [-4.5, -1.5, 1.5, 4.5].map((e) => { const p = P(s, e); return [p[0], ROOF - 0.1 + 2.75, p[1], 0, 1, 5.5, 1]; });
    instanced("hilton-masts", new THREE.CylinderGeometry(0.13, 0.13, 1, 8, 1), M.white, masts);
  }

  counts.triangles = Math.round(counts.triangles);
  counts.materials = used.size;
  const group = new THREE.Group();
  group.name = "ohare-hilton";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// The hotel with its canopies, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function ohareHiltonSite(origin = OHARE_HILTON_CENTRE) {
  const [ox, oz] = shift(origin);
  const sa = stations(0, L).map((s) => P(s, -(s.w + (s.d > CANOPY.d0 - 1 && s.d < CANOPY.d1 + 1 ? CANOPY.out + 0.5 : 1))));
  const sb = stations(0, L).map((s) => P(s, s.w + CANOPY_B.out + 0.5));
  return [...sa, ...sb.reverse()].map(([x, z]) => [x + ox, z + oz]);
}

// OSM's hotel (way 163500121) and, with `canopies`, the two canopies the model draws, as flat closed rings
// [x, z, x, z, ...] of local metres round origin, so the map can hide the basemap's own building there
export function ohareHiltonBuildingFootprints(origin = OHARE_HILTON_CENTRE, { canopies = true } = {}) {
  const [ox, oz] = shift(origin);
  const flat = (r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]);
  const band = (d0, d1, e0, e1) => {
    const S = stations(d0, d1);
    return [...S.map((s) => P(s, e0(s))), ...S.reverse().map((s) => P(s, e1(s)))];
  };
  const rings = [flat(LOC)];
  if (canopies) {
    rings.push(flat(band(CANOPY.d0, CANOPY.d1, (s) => -(s.w + CANOPY.out), (s) => -s.w)));
    rings.push(flat(band(CANOPY_B.d0, CANOPY_B.d1, (s) => s.w, (s) => s.w + CANOPY_B.out)));
  }
  return rings;
}
