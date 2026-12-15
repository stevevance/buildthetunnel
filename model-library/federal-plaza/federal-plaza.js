/*
 * Chicago's Federal Center and Federal Plaza (Ludwig Mies van der Rohe, 1959-1974), in the Loop on both sides of
 * Dearborn St between Adams St (north) and Jackson Blvd (south): the 30-storey Everett McKinley Dirksen U.S.
 * Courthouse (east of Dearborn), the 45-storey John C. Kluczynski Federal Building (west of Dearborn, on the plaza's
 * south side by Jackson), the one-storey Loop Station post office (the plaza's west side, by Clark St), and the
 * granite plaza between them. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 * All three buildings are black-painted steel curtain walls with projecting I-beam mullions and bronze-tinted glass;
 * the towers stand on recessed two-storey glass lobbies with their columns exposed.
 *
 * Calder's "Flamingo" (1974) is drawn, at Steven's request, as the one exception to the no-artwork rule: it is a
 * copyrighted sculpture, drawn here only as a simplified massing of five flat matte vermilion arches at its measured
 * size and place, with no Calder imagery, texture or text. It is a separate part behind the builder option
 * `flamingo` (default true). There is no surface parking.
 *
 * Coordinates: local metres, x east, y up, z south, about FEDERAL_PLAZA_CENTRE; correct for any origin. y = 0 is the
 * plaza and sidewalk grade, 180.8 m NAVD88 (2022 Cook County LiDAR bare earth, 180.5-181.0 across both blocks); the
 * paving is a 0.15 m slab whose edges are the curbs. The street grid here is turned 1.25 degrees clockwise from true
 * north (fit to all three OSM footprints, every edge within 0.4 m); the model is built in that "grid frame" (u east,
 * w south, about the centre) and turned to fit.
 *
 * MEASURED
 *   - Footprints, OSM ways 64391487 (Kluczynski), 73693773 (Dirksen) and 73743541 (Chicago Loop Post Office), outer
 *     curtain-wall rectangles in the grid frame: Kluczynski 69.04 x 34.88 m, Dirksen 34.86 x 111.75 m, post office
 *     60.0 x 60.4 m. Each is a whole number of 8.534 m (28 ft) bays plus 0.38 m of curtain wall outside the column
 *     line each side (8 x 4, 4 x 13 and 7 x 7 bays; the post office's wall sits 0.15 m out).
 *   - Street centrelines: OSM ways 435724035 / 932951022 (Clark), 1038761525-6 (Dearborn), 435724084 (Adams),
 *     48785305 / 615643981 (Jackson).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM; model-library/federal-plaza/refs/lidar-*.png, lidar-*.csv,
 *     lidar-grid.csv): Dirksen main roof 116.6 m (flat, dozens of returns), with a penthouse to 121.5 m about 16 m
 *     long (N-S) near the middle; the post office roof 9.9 m, flat edge to edge; Kluczynski roof 167 m, from sparse
 *     returns (the black glass gives few: 90 of 561 roof samples hit the roof, the mode 166.5-167.5 m; the published
 *     545 ft / 166 m agrees), with scattered hits to 172 m (rooftop equipment, not drawn).
 *   - Flamingo: LiDAR points above 1 m spread over about 16 x 13 m, centred 2-6 m east of the OSM node
 *     (1299823016), its top return 15.0 m, at the north-east end of the tallest arch.
 * ASSUMED (from the Commons photos in model-library/federal-plaza/refs/; see SOURCES.md)
 *   - Storeys: the lobby 2 storeys, 8.0 m to the soffit; the rest equal (Kluczynski 43 at 3.70 m, Dirksen 28 at
 *     3.88 m); a 0.95 m black spandrel band at each floor; the top storey a black mechanical band.
 *   - Mullions: I-beams every sixth of a bay (1.42 m), 0.15 m flanges projecting 0.22 m from the glass, full height.
 *   - Lobbies: glass set back half a bay (4.27 m) behind the column line on every side; columns 0.7 m square.
 *   - Dirksen penthouse two bays wide (E-W), centred; Kluczynski has none drawn.
 *   - Post office: a 2.1 m black fascia (from the photos' proportions) over 7.8 m glass walls with I-beam mullions.
 *   - Curbs (OSM centrelines, roadway widths assumed): Clark 14 m, Dearborn 15 m, Adams 13 m, Jackson 13 m. The
 *     plaza and sidewalks are one granite paving, its joints every mullion module and on every column line of the
 *     nearest building (Kluczynski's grid on the west block, Dirksen's on the east).
 *   - Flamingo: overall height 16.2 m (53 ft, published; LiDAR's top return 15.0 m); five arches placed on the LiDAR
 *     returns, plates 0.36 m thick, flaring from narrow feet; vermilion, flat and matte.
 *
 * Sources: model-library/federal-plaza/federal-plaza.md. Counts are on the group as userData.counts (and in the federal-plaza.json
 * sidecar): 15,110 triangles (854 instances: 796 mullions, 58 columns), 7 materials, one 512 px canvas texture.
 * Without the Flamingo: 13,990 triangles, 6 materials (the Flamingo is 1,120 triangles).
 */
export const FEDERAL_PLAZA_CENTRE = [-87.6299, 41.8788];
// [west, south, east, north]: both blocks from curb to curb (the three buildings, the plaza and the sidewalks)
export const FEDERAL_PLAZA_BBOX = [-87.63073, 41.87822, -87.62873, 41.87940];

// ---- The grid frame: u east, w south, about the centre, turned 1.25 degrees clockwise ----
const TH = 1.25 * Math.PI / 180;
const B = (u, w) => [u * Math.cos(TH) + w * Math.sin(TH), -u * Math.sin(TH) + w * Math.cos(TH)];
const BAY = 8.534, MOD = BAY / 6, SKIN = 0.38, GLASS_IN = 0.22, LOBBY = 8.0, RECESS = BAY / 2;
// Outer curtain-wall rectangles (OSM), bays, roof (LiDAR), storeys
const KLUCZYNSKI = { u0: -35.38, u1: 33.66, w0: 20.84, w1: 55.72, roof: 167.0, storeys: 45 };
const DIRKSEN = { u0: 60.15, u1: 95.01, w0: -56.05, w1: 55.70, roof: 116.6, storeys: 30,
  penthouse: { u0: 77.58 - BAY, u1: 77.58 + BAY, w0: 2.9, w1: 18.9, top: 121.5 } };
const POST_OFFICE = { u0: -60.33, u1: -0.33, w0: -60.15, w1: 0.27, roof: 9.9, fascia: 2.1, skin: 0.15 };
// Curbs (u for Clark and Dearborn, w for Adams and Jackson) and the two paved blocks
const CURB = { clark: -67.4, dearbornW: 41.65, dearbornE: 56.65, adams: -64.4, jackson: 63.2, east: 95.6 };
const PAVE_Y = 0.15;
// Calder's Flamingo, simplified: arches as [u0, w0, u1, w1, height] (feet in plan, grid frame; LiDAR-placed)
const FLAMINGO = [[19.5, 0.5, 27.5, -4.5, 16.2], [12.5, 1.0, 19.5, 3.5, 8.0], [15.5, -1.5, 19.5, -8.0, 12.5],
  [19.0, 5.0, 24.5, -1.0, 10.0], [13.0, -2.0, 17.5, 0.5, 4.5]];
const COL = { glass: 0x4d463a, lobby: 0x6e6a5c, steel: 0x18191a, soffit: 0x8c8a84, roof: 0x6c6a66, paving: 0xa39d92,
  flamingo: 0xc5361f };

// Deterministic variation (no Math.random)
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

// The centre's offset from origin, local metres
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(FEDERAL_PLAZA_CENTRE[0] - origin[0]) * k, (origin[1] - FEDERAL_PLAZA_CENTRE[1]) * 111070];
}

// A triangle soup per material: positions, normals and uvs in the grid frame (x = u, y, z = w)
function soup() { return { p: [], n: [], t: [] }; }
// A quad a-b-c-d, counter-clockwise seen from outside; uv(x, y, z) gives the texture coordinates
function quad(s, a, b, c, d, uv) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
  for (const v of [a, b, c, a, c, d]) { s.p.push(...v); s.n.push(...n); s.t.push(...(uv ? uv(...v) : [0, 0])); }
}
// A box's faces; skip = a set of "top", "bottom", "sides"
function box(s, u0, u1, y0, y1, w0, w1, skip = "", uv) {
  if (!skip.includes("sides")) {
    quad(s, [u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1], uv);   // south
    quad(s, [u1, y0, w0], [u0, y0, w0], [u0, y1, w0], [u1, y1, w0], uv);   // north
    quad(s, [u1, y0, w1], [u1, y0, w0], [u1, y1, w0], [u1, y1, w1], uv);   // east
    quad(s, [u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0], uv);   // west
  }
  if (!skip.includes("top")) quad(s, [u0, y1, w1], [u1, y1, w1], [u1, y1, w0], [u0, y1, w0], uv);
  if (!skip.includes("bottom")) quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], uv);
}

// The granite paving: joints every mullion module, a heavier joint on each column line (one texture tile per bay)
function pavingTexture(THREE) {
  if (typeof document === "undefined") return null;
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d");
  g.fillStyle = "#a39d92"; g.fillRect(0, 0, S, S);
  // Speckle of the granite, seeded
  for (let i = 0; i < 9000; i++) {
    const v = hash(i, 1) > 0.5 ? 120 + hash(i, 2) * 30 : 175 + hash(i, 3) * 30;
    g.fillStyle = `rgb(${v | 0},${(v * 0.97) | 0},${(v * 0.92) | 0})`;
    g.fillRect(hash(i, 4) * S, hash(i, 5) * S, 1.5, 1.5);
  }
  // Joints every sixth of the tile, and the column line at the tile's edge
  g.fillStyle = "#857f75";
  for (let k = 1; k < 6; k++) { const x = Math.round(k * S / 6); g.fillRect(x - 1, 0, 2, S); g.fillRect(0, x - 1, S, 2); }
  g.fillStyle = "#6f6a62"; g.fillRect(0, 0, 3, S); g.fillRect(0, 0, S, 3);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// One storey-banded Mies tower: glass walls, spandrels, the top band, roof, soffit, the recessed lobby; pushes its
// mullions and columns as [u, y, w, rotationY, height, depthScale] instances
function tower(T, s, mul, cols) {
  const g0 = { u0: T.u0 + GLASS_IN, u1: T.u1 - GLASS_IN, w0: T.w0 + GLASS_IN, w1: T.w1 - GLASS_IN };
  const fh = (T.roof - LOBBY) / (T.storeys - 2), top = T.roof - fh;
  // Glass walls from the lobby soffit to the top band; the soffit under them
  box(s.glass, g0.u0, g0.u1, LOBBY, top, g0.w0, g0.w1, "top bottom");
  box(s.soffit, g0.u0, g0.u1, LOBBY, LOBBY + 0.01, g0.w0, g0.w1, "top sides");
  // A black spandrel band at each floor, just proud of the glass (sides only)
  for (let f = 0; f < T.storeys - 2; f++) {
    const y = LOBBY + f * fh;
    box(s.steel, g0.u0 - 0.03, g0.u1 + 0.03, y, y + 0.95, g0.w0 - 0.03, g0.w1 + 0.03, "top bottom");
  }
  // The mechanical top storey, black, and the gravel roof over it (one face, so nothing fights)
  box(s.steel, g0.u0 - 0.03, g0.u1 + 0.03, top, T.roof, g0.w0 - 0.03, g0.w1 + 0.03, "top bottom");
  box(s.roof, g0.u0 - 0.03, g0.u1 + 0.03, T.roof, T.roof, g0.w0 - 0.03, g0.w1 + 0.03, "sides bottom");
  if (T.penthouse) { const p = T.penthouse; box(s.steel, p.u0, p.u1, T.roof, p.top, p.w0, p.w1, "bottom"); }
  // Mullions on the four faces, every module, full height of the glass (not at the corners)
  const nu = Math.round((T.u1 - T.u0 - 2 * SKIN) / BAY), nw = Math.round((T.w1 - T.w0 - 2 * SKIN) / BAY);
  const cu0 = T.u0 + SKIN, cw0 = T.w0 + SKIN;
  for (let k = 1; k < nu * 6; k++) {
    const u = cu0 + k * MOD;
    mul.push([u, LOBBY, g0.w1, 0, T.roof - LOBBY, 1], [u, LOBBY, g0.w0, Math.PI, T.roof - LOBBY, 1]);
  }
  for (let k = 1; k < nw * 6; k++) {
    const w = cw0 + k * MOD;
    mul.push([g0.u1, LOBBY, w, Math.PI / 2, T.roof - LOBBY, 1], [g0.u0, LOBBY, w, -Math.PI / 2, T.roof - LOBBY, 1]);
  }
  // The lobby: glass set back half a bay behind the column line, its own mullions every module
  const L = { u0: cu0 + RECESS, u1: T.u1 - SKIN - RECESS, w0: cw0 + RECESS, w1: T.w1 - SKIN - RECESS };
  box(s.lobby, L.u0, L.u1, 0, LOBBY, L.w0, L.w1, "top bottom");
  for (let u = L.u0 + MOD; u < L.u1 - 0.3; u += MOD) {
    mul.push([u, 0, L.w1, 0, LOBBY, 0.6], [u, 0, L.w0, Math.PI, LOBBY, 0.6]);
  }
  for (let w = L.w0 + MOD; w < L.w1 - 0.3; w += MOD) {
    mul.push([L.u1, 0, w, Math.PI / 2, LOBBY, 0.6], [L.u0, 0, w, -Math.PI / 2, LOBBY, 0.6]);
  }
  // The exposed columns on the perimeter column line
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nw; j++) {
    if (i === 0 || j === 0 || i === nu || j === nw) cols.push([cu0 + i * BAY, cw0 + j * BAY, LOBBY]);
  }
}

// The Loop Station post office: 7.8 m glass walls with I-beam mullions under a 2.1 m black fascia
function postOffice(P, s, mul) {
  const y1 = P.roof - P.fascia, g0 = { u0: P.u0 + P.skin, u1: P.u1 - P.skin, w0: P.w0 + P.skin, w1: P.w1 - P.skin };
  box(s.lobby, g0.u0, g0.u1, 0, y1, g0.w0, g0.w1, "top bottom");
  box(s.steel, P.u0, P.u1, y1, P.roof, P.w0, P.w1, "top");
  box(s.roof, P.u0, P.u1, P.roof, P.roof, P.w0, P.w1, "sides bottom");
  const d = P.skin / GLASS_IN, n = 7 * 6;
  for (let k = 1; k < n; k++) {
    const u = g0.u0 + k * (g0.u1 - g0.u0) / n, w = g0.w0 + k * (g0.w1 - g0.w0) / n;
    mul.push([u, 0, g0.w1, 0, y1, d], [u, 0, g0.w0, Math.PI, y1, d], [g0.u1, 0, w, Math.PI / 2, y1, d],
      [g0.u0, 0, w, -Math.PI / 2, y1, d]);
  }
}

// One Flamingo arch: a flat plate bent from foot to foot, flaring from a narrow foot, as a closed four-sided tube
function arch(s, [u0, w0, u1, w1, h], N = 28) {
  const D = [u1 - u0, 0, w1 - w0], dl = Math.hypot(D[0], D[2]); D[0] /= dl; D[2] /= dl;
  const Pn = [-D[2], 0, D[0]];                                  // the arch plane's normal (horizontal)
  const at = (t) => [u0 + (u1 - u0) * t, h * Math.pow(Math.sin(Math.PI * t), 0.75), w0 + (w1 - w0) * t];
  const ring = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, P = at(t), A = at(Math.max(0, t - 0.01)), C = at(Math.min(1, t + 0.01));
    const T = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
    // In-plane normal: T x Pn
    let Nn = [T[1] * Pn[2] - T[2] * Pn[1], T[2] * Pn[0] - T[0] * Pn[2], T[0] * Pn[1] - T[1] * Pn[0]];
    const l = Math.hypot(...Nn) || 1; Nn = Nn.map((v) => v / l);
    const sd = Math.min(t, 1 - t), hw = sd < 0.2 ? 0.12 + 0.78 * sd / 0.2 : 0.9 - 0.5 * (sd - 0.2) / 0.3, ht = 0.18;
    const c = (a, b) => [P[0] + Nn[0] * a + Pn[0] * b, P[1] + Nn[1] * a, P[2] + Nn[2] * a + Pn[2] * b];
    ring.push([c(hw, ht), c(-hw, ht), c(-hw, -ht), c(hw, -ht)]);
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) {
    const a = ring[i][k], b = ring[i][(k + 1) % 4], c = ring[i + 1][(k + 1) % 4], d = ring[i + 1][k];
    quad(s, a, d, c, b);
  }
}

function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
  return g;
}

export function buildFederalPlaza({ THREE, origin = FEDERAL_PLAZA_CENTRE, flamingo = true, paving = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.7, metalness: 0.1, ...extra });
  const tex = paving ? pavingTexture(THREE) : null;
  const M = {
    glass: mat("fp-glass", COL.glass, { roughness: 0.5, metalness: 0.2 }),
    lobby: mat("fp-lobby-glass", COL.lobby, { roughness: 0.5, metalness: 0.15 }),
    steel: mat("fp-black-steel", COL.steel, { roughness: 0.6, metalness: 0.2 }),
    soffit: mat("fp-soffit", COL.soffit),
    roof: mat("fp-roof", COL.roof, { roughness: 0.9, metalness: 0 }),
    paving: mat("fp-granite", tex ? 0xffffff : COL.paving, { map: tex, roughness: 0.85, metalness: 0 }),
    flamingo: mat("fp-flamingo-red", COL.flamingo, { roughness: 0.75, metalness: 0, side: THREE.DoubleSide }),
  };
  const s = Object.fromEntries(Object.keys(M).map((k) => [k, soup()]));
  const mul = [], cols = [];
  tower(KLUCZYNSKI, s, mul, cols);
  tower(DIRKSEN, s, mul, cols);
  postOffice(POST_OFFICE, s, mul);
  // The plaza and sidewalks: two paved blocks, curb to curb, the joints on each block's nearest column grid
  if (paving) {
    const grid = (gu, gw) => (u, y, w) => [(u - gu) / BAY, -(w - gw) / BAY];
    box(s.paving, CURB.clark, CURB.dearbornW, 0, PAVE_Y, CURB.adams, CURB.jackson, "bottom",
      grid(KLUCZYNSKI.u0 + SKIN, KLUCZYNSKI.w0 + SKIN));
    box(s.paving, CURB.dearbornE, CURB.east, 0, PAVE_Y, CURB.adams, CURB.jackson, "bottom",
      grid(DIRKSEN.u0 + SKIN, DIRKSEN.w0 + SKIN));
  }

  const inner = new THREE.Group();
  inner.rotation.y = TH;
  const counts = { triangles: 0, materials: 0, instances: 0 };
  for (const [k, so] of Object.entries(s)) {
    if (!so.p.length || k === "flamingo") continue;
    const m = new THREE.Mesh(toGeometry(THREE, so), M[k]);
    m.name = `federal-plaza-${k}`; inner.add(m);
    counts.triangles += so.p.length / 9; counts.materials++;
  }
  // Mullions: one I-beam (flange outside, web to the glass), 1 m tall, projecting along +z; scaled per instance
  const ib = soup();
  box(ib, -0.075, 0.075, 0, 1, 0.19, 0.22, "top bottom");
  box(ib, -0.015, 0.015, 0, 1, 0, 0.19, "top bottom");
  const mg = toGeometry(THREE, ib), mm = new THREE.InstancedMesh(mg, M.steel, mul.length);
  const o = new THREE.Object3D();
  mul.forEach(([u, y, w, ry, hgt, d], i) => {
    o.position.set(u, y, w); o.rotation.set(0, ry, 0); o.scale.set(1, hgt, d); o.updateMatrix(); mm.setMatrixAt(i, o.matrix);
  });
  mm.name = "federal-plaza-mullions"; inner.add(mm);
  // The lobby columns, 0.7 m square, black steel
  const cs = soup(); box(cs, -0.35, 0.35, 0, 1, -0.35, 0.35, "bottom");
  const cm = new THREE.InstancedMesh(toGeometry(THREE, cs), M.steel, cols.length);
  cols.forEach(([u, w, hgt], i) => { o.position.set(u, 0, w); o.rotation.set(0, 0, 0); o.scale.set(1, hgt, 1); o.updateMatrix(); cm.setMatrixAt(i, o.matrix); });
  cm.name = "federal-plaza-columns"; inner.add(cm);
  counts.triangles += mul.length * ib.p.length / 9 + cols.length * cs.p.length / 9;
  counts.instances = mul.length + cols.length;
  // Calder's Flamingo (1974): a simplified massing only, a separate part behind the `flamingo` option
  if (flamingo) {
    for (const a of FLAMINGO) arch(s.flamingo, a);
    const fm = new THREE.Mesh(toGeometry(THREE, s.flamingo), M.flamingo);
    fm.name = "federal-plaza-flamingo"; inner.add(fm);
    counts.triangles += s.flamingo.p.length / 9; counts.materials++;
  }
  const group = new THREE.Group();
  group.name = "federal-plaza";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// Both blocks from curb to curb (the buildings, the plaza and the sidewalks, with Dearborn St between them), one ring
// of [x, z] local metres round origin: clears the city layer's buildings and trees
export function federalPlazaSite(origin = FEDERAL_PLAZA_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[CURB.clark, CURB.adams], [CURB.east, CURB.adams], [CURB.east, CURB.jackson], [CURB.clark, CURB.jackson]]
    .map(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
}

// The three buildings' footprints (outer curtain walls, OSM ways 64391487, 73693773, 73743541) for the Development
// Map's `replaces`, so it can hide the basemap's own extrusions there: flat closed rings [x, z, x, z, ...] of local
// metres round origin, the same form as lakeShore400BuildingFootprints(). x east, z south.
export function federalPlazaBuildingFootprints(origin = FEDERAL_PLAZA_CENTRE) {
  const [ox, oz] = shift(origin);
  return [KLUCZYNSKI, DIRKSEN, POST_OFFICE].map((T) => {
    const r = [[T.u0, T.w0], [T.u1, T.w0], [T.u1, T.w1], [T.u0, T.w1], [T.u0, T.w0]];
    return r.flatMap(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
  });
}
