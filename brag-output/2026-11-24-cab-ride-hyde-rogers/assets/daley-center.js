/*
 * The Richard J. Daley Center (50 W. Washington St., the Loop; C.F. Murphy Associates with Skidmore, Owings & Merrill and
 * Loebl Schlossman & Bennett, 1965) and Daley Plaza, on the block bounded by Randolph St (north), Dearborn St (east),
 * Washington St (south) and Clark St (west). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in
 * the film. The 31-storey tower stands on the block's north part; the plaza fills the south part toward Washington St.
 * The Picasso sculpture is artwork and is left out, with nothing drawn in its place. There is no surface parking.
 *
 * Coordinates: local metres, x east, y up, z south, about DALEY_CENTER_CENTRE; correct for any origin. y = 0 is street
 * grade, 180.75 m NAVD88 (2022 Cook County LiDAR bare earth, the median along all four streets, 180.6-180.85). The
 * tower is turned 1.0 degree clockwise from true north (its OSM walls); the model is built in that "block frame" (u east
 * along the Randolph St wall, w south along the Clark St wall, from the tower's north-west corner) and turned to fit.
 *
 * MEASURED
 *   - Footprint: OSM way 64888389 ("Richard J. Daley Center"), 80.0 m (Randolph and Washington walls) by 44.6 m (Clark
 *     and Dearborn walls); the LiDAR roof plateau agrees within about 1 m. Curbs: OSM way 1053110466 (the block outline)
 *     and the street centrelines (Randolph 1028896245, Washington 981135345-6, Clark 435724014 / 145846238 / 932951026,
 *     Dearborn 320480951). Fountain: OSM 132454529, a 16.7 m square pool. Planting beds: OSM 1175466046 and -51 to -59,
 *     234041564. Trees: OSM nodes 10922954249-277 (18), plus four more where the LiDAR shows canopy and OSM has none.
 *     Pedway stairs in the plaza and sidewalks: OSM 231292986-8, 231293244 (position and run).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM on a 2 m grid; refs/daley-center/lidar-grid.csv): main roof
 *     192.7 m, flat (DSM median 373.45 m); two rooftop mechanical blocks 5.1 m higher (to 197.8 m; OSM says 197.5 m).
 *     The plaza is level, 0.1-0.15 m above the street (DTM 180.85-180.9 m), so the only steps are the curbs and the
 *     pedway stairs. Trees are 8-13 m (leaf-off DSM): about 9 m on Randolph, 12 m in the plaza's west beds.
 * ASSUMED (from the Commons photos in refs/daley-center/; see SOURCES.md)
 *   - The frame: three bays on every side (about 26.7 m on the long sides, 14.9 m on the ends), Cor-Ten columns 1.2 m
 *     deep, half proud of the wall, tapering from 2.0 m wide (to 65 m) to 1.75 m (to 130 m) to 1.5 m.
 *   - Floors: a 8.9 m lobby (1.45 typical floors, from the plaza photo) and 30 floors of 6.13 m to the roof. Each floor
 *     band is a 2.55 m rust-brown spandrel over 3.58 m of bronze glass set 0.35 m back; 8 panes per long bay and 4 per end
 *     bay. The top two floors are dark mechanical floors. A 1.5 m fascia caps the roof.
 *   - Lobby: glass walls recessed 4.5 m behind the column line under the frame, mullions every 2.2 m, a warm soffit.
 *   - Plaza: light granite paving in 1.5 m squares; a granite rim 0.45 m high round the pool, water 0.2 m below it, 25
 *     jets; raised granite beds 0.55 m high; a row of granite planters and benches toward Washington St; pedway stairs
 *     2.4 m wide dropping 0.6 m per metre, with granite parapets. The eternal flame: a plain bronze brazier on a granite
 *     pedestal, 1.3 m tall in all, east of the pool (its exact spot is not verified).
 *
 * Flicker: every plane has one owner. Parts that meet end at least 5 cm apart or inside one another (scene-lint clean,
 * 2026-12-12): the roof slab 10 cm above the fascia, the glass and mullions inside the fascia and spandrels, bases under
 * the paving, curbs outside it.
 * Sources: refs/daley-center/SOURCES.md. Counts are on the group as userData.counts (and in the daley-center.json
 * sidecar): 8,784 triangles (242 instances: 60 tower and 96 lobby mullions, 25 jets, 22 trees, 6 planters, 6 shrubs,
 * 5 benches), 17 materials, one canvas texture of 512 px.
 */
export const DALEY_CENTER_CENTRE = [-87.6303, 41.884];
// [west, south, east, north]: the block from curb to curb (tower, plaza and sidewalks)
export const DALEY_CENTER_BBOX = [-87.63086, 41.88329, -87.62954, 41.88443];

// OSM way 64888389, the tower's footprint, local metres [x, z] about DALEY_CENTER_CENTRE (from its lon/lat), closed
const TOWER_XZ = [[-32.6, -32.1], [-17.0, -32.4], [7.6, -32.8], [36.0, -33.3], [47.3, -33.5], [47.7, -10.9], [48.2, 11.3],
  [4.1, 12.0], [-31.4, 12.3], [-32.0, -8.4], [-32.6, -32.1]];

// ---- The block frame: u east along the Randolph wall, w south along the Clark wall, from the tower's NW corner ----
const P0 = [-32.6, -32.1];
const ANG = Math.atan2(1.4, 79.9);                     // the Randolph wall falls 1.4 m (north) over 79.9 m: 1.0 degree
const EU = [Math.cos(ANG), -Math.sin(ANG)], EW = [Math.sin(ANG), Math.cos(ANG)];
const toUW = ([x, z]) => { const dx = x - P0[0], dz = z - P0[1]; return [dx * EU[0] + dz * EU[1], dx * EW[0] + dz * EW[1]]; };
const fromUW = (u, w) => [P0[0] + u * EU[0] + w * EW[0], P0[1] + u * EU[1] + w * EW[1]];

const TW = 80.0, TD = 44.6;                            // tower, u by w (OSM)
const ROOF = 192.7, LOBBY = 8.9, FLOORS = 30, FH = (ROOF - LOBBY) / FLOORS, SPAND = 2.55, GLASS_IN = 0.35;
const PLAZA = 0.15;                                    // plaza and sidewalks above the street (LiDAR)
// Curbs in the block frame (OSM block outline 1053110466)
const CURB = { u0: -13.5, u1: 93.5, w0: -14.1, w1: 111.0 };

// Plaza features, local [x, z] (OSM unless noted)
const FOUNTAIN = { c: [-15.8, 51.9], s: [16.7, 16.6] };
const BEDS = [ // [centre x, z, size along u, w]
  [-22.9, 32.8, 13.1, 11.8], [-34.4, 53.5, 9.5, 19.2], [53.4, 59.5, 7.9, 7.6],
  [-28.1, -44.4, 17.1, 2.9], [-4.5, -44.6, 17.1, 2.9], [19.5, -44.8, 17.1, 2.9], [42.6, -45.1, 17.1, 2.9]];
const TREES = [ // [x, z, height]
  [-33.0, -44.1, 9], [-26.6, -44.2, 9.5], [-20.8, -44.2, 9], [2.7, -44.2, 9.5], [-3.1, -44.2, 9], [-9.5, -44.1, 9.5],
  [26.7, -44.5, 9], [20.9, -44.5, 9.5], [14.5, -44.4, 9], [50.0, -44.8, 9.5], [44.2, -44.7, 9], [37.8, -44.7, 9.5],
  [-21.9, 30.0, 12], [-21.9, 35.4, 12.5], [-35.0, 48.8, 12], [-32.4, 48.7, 11], [-33.5, 57.4, 12.5], [54.4, 59.9, 11],
  // LiDAR canopy with no OSM node
  [-27.5, 33.5, 12], [-27.0, 41.0, 11.5], [-37.5, 62.5, 12], [57.5, 54.0, 10.5]];
const STAIRS = [[-22.2, 70.4, -30.5, 70.5], [40.8, 70.1, 49.2, 70.1], [-41.4, 23.9, -41.2, 34.3], [57.1, 22.1, 57.3, 33.7]];
const FLAME = [-2.0, 52.0];                           // assumed position
const PLANTER_ROW_Z = 67.5, PLANTER_X = [-13, -1, 11, 23, 35, 47], BENCH_X = [-7, 5, 17, 29, 41];

// A seeded random number in [0, 1)
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// Gathers geometry per material, then merges it into one mesh per material
class Batch {
  constructor(THREE) { this.THREE = THREE; this.parts = new Map(); }
  add(mat, geom, m) {
    const g = geom.index ? geom.toNonIndexed() : geom.clone();
    if (m) g.applyMatrix4(m);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
  }
  box(mat, u0, u1, y0, y1, w0, w1) {
    const T = this.THREE, g = new T.BoxGeometry(u1 - u0, y1 - y0, w1 - w0);
    this.add(mat, g, new T.Matrix4().makeTranslation((u0 + u1) / 2, (y0 + y1) / 2, (w0 + w1) / 2));
  }
  meshes() {
    const T = this.THREE, out = [];
    for (const [mat, gs] of this.parts) {
      const n = gs.reduce((s, g) => s + g.attributes.position.count, 0);
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
      let o = 0;
      for (const g of gs) {
        pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
        if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
        o += g.attributes.position.count;
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.BufferAttribute(pos, 3));
      geo.setAttribute("normal", new T.BufferAttribute(nor, 3));
      geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
      const mesh = new T.Mesh(geo, mat); mesh.name = mat.name; out.push(mesh);
    }
    return out;
  }
}

// The plaza's granite paving: 1.5 m squares with darker joints, 512 px for 12 m
function pavingTexture(THREE) {
  const c = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(512, 512) : document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d");
  x.fillStyle = "#bdb8b0"; x.fillRect(0, 0, 512, 512);
  const r = rng(7);
  // Each 1.5 m slab gets a slightly different shade
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const v = 178 + Math.floor(r() * 16);
    x.fillStyle = `rgb(${v + 6},${v + 2},${v - 4})`; x.fillRect(i * 64, j * 64, 64, 64);
  }
  x.strokeStyle = "#8f8a82"; x.lineWidth = 2;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 12, 1 / 12);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildDaleyCenter({ THREE, origin = DALEY_CENTER_CENTRE, plaza = true, fountainJets = true, pedwayStairs = true } = {}) {
  const group = new THREE.Group();
  group.name = "daley-center";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  // Everything is drawn in the block frame, then turned 1.0 degree to the tower's walls
  const frame = new THREE.Group();
  frame.name = "daley-center-frame";
  frame.position.set(P0[0], 0, P0[1]);
  frame.rotation.y = ANG;
  group.add(frame);

  // One material per look, all matte (roughness >= 0.5, metalness <= 0.2) so MapLibre shows no white streaks
  const mat = (name, color, o = {}) => Object.assign(new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, map: o.map ?? null,
    emissive: o.emissive ?? 0x000000, transparent: !!o.opacity, opacity: o.opacity ?? 1 }), { name });
  const M = {
    corten: mat("corten", 0x5a3424, { rough: 0.8, metal: 0.15 }),
    glass: mat("glass-bronze", 0x3b2c22, { rough: 0.5, metal: 0.2 }),
    mech: mat("mechanical-dark", 0x1d1714, { rough: 0.7, metal: 0.1 }),
    mullion: mat("mullion-bronze", 0x3f2a1c, { rough: 0.6, metal: 0.2 }),
    lobby: mat("lobby-glass", 0x55605f, { rough: 0.5, metal: 0.1 }),
    soffit: mat("soffit", 0x5e4a3c, { rough: 0.85 }),
    roof: mat("roof", 0x5b5854, { rough: 0.95 }),
    paving: mat("granite-paving", 0xffffff, { rough: 0.9, map: pavingTexture(THREE) }),
    granite: mat("granite", 0x8d8882, { rough: 0.85 }),
    water: mat("water", 0x4f7488, { rough: 0.5, metal: 0.1 }),
    jet: mat("fountain-jet", 0xe8eef0, { rough: 0.6, opacity: 0.75 }),
    trunk: mat("tree-trunk", 0x4a3b2e, { rough: 0.95 }),
    leaf: mat("tree-canopy", 0x5a7a3c, { rough: 0.95 }),
    bed: mat("planting", 0x4d5a30, { rough: 0.95 }),
    bronze: mat("brazier-bronze", 0x5a4630, { rough: 0.6, metal: 0.2 }),
    flame: mat("flame", 0xffa030, { rough: 0.9, emissive: 0xff7a10 }),
    well: mat("stair-dark", 0x3a3835, { rough: 0.9 }),
  };
  const B = new Batch(THREE);
  const box = (m, ...a) => B.box(m, ...a);

  // ---- The tower ----
  // The glass body from the lobby's top to the roof, set back behind the spandrels; its underside is the lobby soffit
  const gi = GLASS_IN;
  for (let f = 0; f < FLOORS; f++) {
    const y0 = LOBBY + f * FH, y1 = y0 + FH, m = f >= FLOORS - 2 ? M.mech : M.glass;
    // Glass band; the top floor stops 0.5 m under the roof, inside the fascia, so only the fascia and roof own y = ROOF
    box(m, gi, TW - gi, y0 + SPAND, f === FLOORS - 1 ? ROOF - 0.5 : y1, gi, TD - gi);
    // The spandrel ring: two long and two short slabs flush with the wall line
    box(M.corten, 0, TW, y0, y0 + SPAND, 0, gi + 0.05); box(M.corten, 0, TW, y0, y0 + SPAND, TD - gi - 0.05, TD);
    box(M.corten, 0, gi + 0.05, y0, y0 + SPAND, gi + 0.05, TD - gi - 0.05); box(M.corten, TW - gi - 0.05, TW, y0, y0 + SPAND, gi + 0.05, TD - gi - 0.05);
  }
  box(M.soffit, gi, TW - gi, LOBBY - 0.6, LOBBY - 0.05, gi, TD - gi);   // the slab over the lobby (soffit)
  box(M.corten, 0, TW, ROOF - 1.5, ROOF, 0, TD);                       // the roof fascia, its top is the roof
  box(M.roof, 0.6, TW - 0.6, ROOF - 0.3, ROOF + 0.1, 0.6, TD - 0.6);   // the roof slab, 10 cm above the fascia top
  // Rooftop mechanical blocks (LiDAR: local x -6..-2 and 2..22, z -17..-3, 5.1 m high)
  for (const [xa, xb] of [[-6, -2], [2, 22]]) {
    const [ua, wa] = toUW([xa, -17]), [ub, wb] = toUW([xb, -3]);
    box(M.mech, ua, ub, ROOF - 0.1, ROOF + 5.1, wa, wb);               // its base sits inside the roof slab
  }
  // The lobby: glass walls 4.5 m behind the column line, on the plaza
  const LI = 4.5;
  box(M.lobby, LI, TW - LI, PLAZA - 0.1, LOBBY - 0.5, LI, TD - LI);

  // Columns: three bays each way, tapering in three steps, half proud of the wall
  const colU = [0, TW / 3, 2 * TW / 3, TW], colW = [0, TD / 3, 2 * TD / 3, TD];
  const tiers = [[PLAZA, 65, 2.0], [65, 130, 1.75], [130, ROOF, 1.5]];
  const cols = [];
  for (const u of colU) { cols.push([u, 0, "w"]); cols.push([u, TD, "w"]); }
  for (const w of colW.slice(1, 3)) { cols.push([0, w, "u"]); cols.push([TW, w, "u"]); }
  for (const [u, w, deep] of cols) for (const [y0, y1, wd] of tiers) {
    const corner = (u === 0 || u === TW) && (w === 0 || w === TD);
    const hu = corner ? wd / 2 + 0.3 : deep === "w" ? wd / 2 : 0.6, hw = corner ? wd / 2 + 0.3 : deep === "w" ? 0.6 : wd / 2;
    box(M.corten, u - hu, u + hu, y0, y1, w - hw, w + hw);
  }

  // Mullions: one full-height bar per pane joint, between the glass and the spandrel face (InstancedMesh)
  const mullXf = [];
  const mullSpan = (len, bays, panes, along) => {
    for (let b = 0; b < bays; b++) for (let p = 1; p < panes; p++) mullXf.push([along, (b + p / panes) * len / bays]);
  };
  mullSpan(TW, 3, 8, "N"); mullSpan(TW, 3, 8, "S"); mullSpan(TD, 3, 4, "W"); mullSpan(TD, 3, 4, "E");
  const mh = ROOF - LOBBY - 1.5 + 0.3 - 0.1;
  const mull = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, mh, 0.14), M.mullion, mullXf.length);
  mull.name = "mullions";
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  const yMid = LOBBY + 0.1 + mh / 2, inset = gi - 0.1;
  mullXf.forEach(([side, t], i) => {
    if (side === "N") p.set(t, yMid, inset); else if (side === "S") p.set(t, yMid, TD - inset);
    else if (side === "W") p.set(inset, yMid, t); else p.set(TW - inset, yMid, t);
    mull.setMatrixAt(i, m4.compose(p, q, s));
  });
  frame.add(mull);
  // Lobby mullions every 2.2 m round the recessed glass
  const lob = [];
  const lw = TW - 2 * LI, ld = TD - 2 * LI;
  for (let a = 2.2; a < lw; a += 2.2) { lob.push([LI + a, LI - 0.05]); lob.push([LI + a, TD - LI + 0.05]); }
  for (let a = 2.2; a < ld; a += 2.2) { lob.push([LI - 0.05, LI + a]); lob.push([TW - LI + 0.05, LI + a]); }
  const lobM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, LOBBY - 0.45 - (PLAZA - 0.05), 0.12), M.mullion, lob.length);
  lobM.name = "lobby-mullions";
  lob.forEach(([u, w], i) => lobM.setMatrixAt(i, m4.compose(p.set(u, (PLAZA - 0.05 + LOBBY - 0.45) / 2, w), q, s)));
  frame.add(lobM);

  // ---- The plaza and sidewalks, curb to curb ----
  const C = CURB;
  const stairs = pedwayStairs ? STAIRS.map(([x1, z1, x2, z2]) => {
    const a = toUW([x1, z1]), b = toUW([x2, z2]);
    const du = b[0] - a[0], dw = b[1] - a[1], len = Math.hypot(du, dw);
    const alongU = Math.abs(du) > Math.abs(dw), dir = Math.sign(alongU ? du : dw);
    const run = len, depth = Math.min(4.2, run * 0.6);
    const c = alongU ? a[1] : a[0];                                  // the stair's centreline across its run
    const s0 = (alongU ? a[0] : a[1]) - dir * 0.3, s1 = (alongU ? b[0] : b[1]) + dir * 1.2;
    return { alongU, dir, run, depth, c, s0, s1, start: alongU ? a[0] : a[1] };
  }) : [];
  // The opening of a stair as [u0, u1, w0, w1]
  const hole = (st) => {
    const lo = Math.min(st.s0, st.s1), hi = Math.max(st.s0, st.s1);
    return st.alongU ? [lo, hi, st.c - 1.2, st.c + 1.2] : [st.c - 1.2, st.c + 1.2, lo, hi];
  };
  const shape = new THREE.Shape([[C.u0, C.w0], [C.u1, C.w0], [C.u1, C.w1], [C.u0, C.w1]].map(([u, w]) => new THREE.Vector2(u, w)));
  for (const st of stairs) {
    const [u0, u1, w0, w1] = hole(st);
    shape.holes.push(new THREE.Path([[u0, w0], [u0, w1], [u1, w1], [u1, w0]].map(([u, w]) => new THREE.Vector2(u, w))));
  }
  // ShapeGeometry lies in XY with UVs in metres; lay it flat (y = PLAZA, z = w), facing up
  const pave = new THREE.ShapeGeometry(shape);
  pave.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 0, PLAZA, 0, 1, 0, 0, 0, 0, 0, 1));
  const pi = pave.index.array;
  for (let i = 0; i < pi.length; i += 3) { const t = pi[i + 1]; pi[i + 1] = pi[i + 2]; pi[i + 2] = t; }
  pave.computeVertexNormals();
  B.add(M.paving, pave);
  // The curb faces round the block, just outside the paving's edge so they never share its plane
  box(M.granite, C.u0 - 0.2, C.u1 + 0.2, 0, PLAZA, C.w0 - 0.2, C.w0); box(M.granite, C.u0 - 0.2, C.u1 + 0.2, 0, PLAZA, C.w1, C.w1 + 0.2);
  box(M.granite, C.u0 - 0.2, C.u0, 0, PLAZA, C.w0, C.w1); box(M.granite, C.u1, C.u1 + 0.2, 0, PLAZA, C.w0, C.w1);

  // Pedway stairs: walls, treads dropping 0.18 m each, a landing, and granite parapets on three sides
  for (const st of stairs) {
    const [u0, u1, w0, w1] = hole(st), bot = PLAZA - st.depth - 0.4;
    box(M.well, u0, u1, bot - 0.2, bot, w0, w1);                         // the landing at the bottom
    const wt = PLAZA - 0.05;                                            // the walls stop 5 cm under the paving
    box(M.well, u0, u1, bot, wt, w0 - 0.2, w0); box(M.well, u0, u1, bot, wt, w1, w1 + 0.2);
    box(M.well, u0 - 0.2, u0, bot, wt, w0, w1); box(M.well, u1, u1 + 0.2, bot, wt, w0, w1);
    const n = Math.round(st.depth / 0.18), tread = st.run / n;
    for (let k = 0; k < n; k++) {
      const a = st.start + st.dir * k * tread, b = a + st.dir * tread, y = PLAZA - (k + 1) * 0.18;
      const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
      if (st.alongU) box(M.granite, lo, hi, bot, y, w0, w1); else box(M.granite, u0, u1, bot, y, lo, hi);
    }
    // Parapets: both long sides and the low end; the top end stays open. They start where the walls stop (wt), so their
    // inner faces never share a plane with the walls'
    const ph = PLAZA + 1.05, t = 0.3;
    if (st.alongU) {
      box(M.granite, u0, u1, wt, ph, w0 - t, w0); box(M.granite, u0, u1, wt, ph, w1, w1 + t);
      const e = st.dir > 0 ? u1 : u0 - t; box(M.granite, e, e + t, wt, ph, w0 - t, w1 + t);
    } else {
      box(M.granite, u0 - t, u0, wt, ph, w0, w1); box(M.granite, u1, u1 + t, wt, ph, w0, w1);
      const e = st.dir > 0 ? w1 : w0 - t; box(M.granite, u0 - t, u1 + t, wt, ph, e, e + t);
    }
  }

  if (plaza) {
    // The fountain: a square pool with a granite rim, water just below the rim, jets in a 5 x 5 grid
    const [fu, fw] = toUW(FOUNTAIN.c), [hs, hw] = [FOUNTAIN.s[0] / 2, FOUNTAIN.s[1] / 2], rim = 0.6, rh = PLAZA + 0.45;
    box(M.granite, fu - hs, fu + hs, PLAZA - 0.1, rh, fw - hw, fw - hw + rim); box(M.granite, fu - hs, fu + hs, PLAZA - 0.1, rh, fw + hw - rim, fw + hw);
    box(M.granite, fu - hs, fu - hs + rim, PLAZA - 0.1, rh, fw - hw + rim, fw + hw - rim); box(M.granite, fu + hs - rim, fu + hs, PLAZA - 0.1, rh, fw - hw + rim, fw + hw - rim);
    box(M.water, fu - hs + rim, fu + hs - rim, PLAZA - 0.1, rh - 0.2, fw - hw + rim, fw + hw - rim);
    if (fountainJets) {
      const jets = new THREE.InstancedMesh(new THREE.ConeGeometry(0.35, 2.4, 6, 1, true), M.jet, 25);
      jets.name = "fountain-jets";
      const r = rng(31);
      for (let i = 0; i < 25; i++) {
        const ju = fu - hs + rim + (i % 5 + 0.5) * (2 * hs - 2 * rim) / 5, jw = fw - hw + rim + (Math.floor(i / 5) + 0.5) * (2 * hw - 2 * rim) / 5;
        const sc = 0.7 + 0.5 * r();
        jets.setMatrixAt(i, m4.compose(p.set(ju, rh - 0.2 + 1.2 * sc, jw), new THREE.Quaternion(1, 0, 0, 0), new THREE.Vector3(1, sc, 1)));
      }
      frame.add(jets);
    }
    // Raised planting beds: granite curbs 0.55 m high with planting on top
    for (const [x, z, su, sw] of BEDS) {
      const [u, w] = toUW([x, z]), bh = PLAZA + 0.55;
      box(M.granite, u - su / 2, u + su / 2, PLAZA - 0.1, bh - 0.05, w - sw / 2, w + sw / 2);
      box(M.bed, u - su / 2 + 0.3, u + su / 2 - 0.3, bh - 0.15, bh, w - sw / 2 + 0.3, w + sw / 2 - 0.3);
    }
    // The eternal flame: a plain brazier on a granite pedestal, no text
    const [eu, ew] = toUW(FLAME);
    B.add(M.granite, new THREE.CylinderGeometry(0.4, 0.45, 0.85, 12), new THREE.Matrix4().makeTranslation(eu, PLAZA + 0.375, ew));
    B.add(M.bronze, new THREE.CylinderGeometry(0.65, 0.3, 0.4, 16), new THREE.Matrix4().makeTranslation(eu, PLAZA + 0.95, ew));
    B.add(M.flame, new THREE.ConeGeometry(0.28, 0.7, 8), new THREE.Matrix4().makeTranslation(eu, PLAZA + 1.45, ew));

    // Trees (InstancedMesh): a trunk and a two-lobed canopy, sized from the LiDAR, varied by a seed
    const r = rng(11), n = TREES.length;
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.24, 1, 6), M.trunk, n);
    const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), M.leaf, n);
    trunks.name = "tree-trunks"; crowns.name = "tree-canopies";
    TREES.forEach(([x, z, h], i) => {
      const [u, w] = toUW([x, z]), base = z < -40 || BEDS.some(([bx, bz, su, sw]) => Math.abs(x - bx) < su / 2 && Math.abs(z - bz) < sw / 2) ? PLAZA + 0.55 : PLAZA;
      const th = h * 0.42, cr = h * 0.3 * (0.9 + 0.2 * r());
      trunks.setMatrixAt(i, m4.compose(p.set(u, base + th / 2, w), q, new THREE.Vector3(1, th, 1)));
      crowns.setMatrixAt(i, m4.compose(p.set(u, base + h - cr * 0.95, w), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.28),
        new THREE.Vector3(cr * 1.05, cr * 0.95, cr)));
    });
    frame.add(trunks, crowns);

    // A row of square granite planters with shrubs, and granite benches, toward Washington St (InstancedMesh)
    const pz = toUW([0, PLANTER_ROW_Z])[1];
    const planters = new THREE.InstancedMesh(new THREE.BoxGeometry(1.8, 0.8, 1.8), M.granite, PLANTER_X.length);
    const shrubs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.75, 0), M.leaf, PLANTER_X.length);
    const benches = new THREE.InstancedMesh(new THREE.BoxGeometry(3.6, 0.45, 0.6), M.granite, BENCH_X.length);
    planters.name = "planters"; shrubs.name = "planter-shrubs"; benches.name = "benches";
    PLANTER_X.forEach((x, i) => {
      const u = toUW([x, PLANTER_ROW_Z])[0];
      planters.setMatrixAt(i, m4.compose(p.set(u, PLAZA + 0.35, pz), q, s));
      shrubs.setMatrixAt(i, m4.compose(p.set(u, PLAZA + 1.0, pz), q, new THREE.Vector3(1, 0.6, 1)));
    });
    BENCH_X.forEach((x, i) => benches.setMatrixAt(i, m4.compose(p.set(toUW([x, PLANTER_ROW_Z])[0], PLAZA + 0.175, pz), q, s)));
    frame.add(planters, shrubs, benches);
  }

  for (const mesh of B.meshes()) frame.add(mesh);
  // Counts (instances counted) for the header, the sidecar and the map
  let tris = 0, inst = 0; const mats = new Set();
  group.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry, k = o.isInstancedMesh ? o.count : 1, per = (g.index ? g.index.count : g.attributes.position.count) / 3;
    tris += k * per; if (o.isInstancedMesh) inst += o.count; mats.add(o.material);
  });
  group.userData.counts = { triangles: Math.round(tris), instances: inst, materials: mats.size };
  return group;
}

// The block's offset from the reference centre to origin, local metres
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(DALEY_CENTER_CENTRE[0] - origin[0]) * k, (origin[1] - DALEY_CENTER_CENTRE[1]) * 111070];
}

// The block from curb to curb (tower, plaza and sidewalks), one ring of [x, z] local metres round origin: clears the
// city layer's buildings and trees
export function daleyCenterSite(origin = DALEY_CENTER_CENTRE) {
  const [ox, oz] = shift(origin), { u0, u1, w0, w1 } = CURB;
  return [[u0, w0], [u1, w0], [u1, w1], [u0, w1]].map(([u, w]) => { const [x, z] = fromUW(u, w); return [x + ox, z + oz]; });
}

// The tower's footprint (OSM way 64888389) for the Development Map's `replaces`, so it can hide the basemap's own
// extrusion there: flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as
// lakeShore400BuildingFootprints(). x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070.
export function daleyCenterBuildingFootprints(origin = DALEY_CENTER_CENTRE) {
  const [ox, oz] = shift(origin);
  return [TOWER_XZ.flatMap(([x, z]) => [x + ox, z + oz])];
}
