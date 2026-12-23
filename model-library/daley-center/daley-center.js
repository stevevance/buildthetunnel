/*
 * The Richard J. Daley Center (50 W. Washington St., the Loop; C.F. Murphy Associates with Skidmore, Owings & Merrill and
 * Loebl Schlossman & Bennett, 1965) and Daley Plaza, on the block bounded by Randolph St (north), Dearborn St (east),
 * Washington St (south) and Clark St (west). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in
 * the film. The 31-storey tower stands on the block's north part; the plaza fills the south part toward Washington St.
 * The Chicago Picasso (untitled, Pablo Picasso, dedicated 1967; public domain in the U.S., Letter Edged in Black Press v.
 * Public Building Commission, N.D. Ill. 1970) stands in the plaza on its granite base, facing south toward Washington St;
 * option `picasso` (default true) draws it. There is no surface parking.
 *
 * THE PICASSO (model-library/daley-center/refs/picasso-*.jpg, picasso-lidar.json; see SOURCES.md)
 *   - MEASURED, position: OSM way 124865476 ("Chicago Picasso", 10.4 m by 6.4 m), its centre local [26.6, 41.9]. The
 *     2022 LiDAR (DSM on a 1.5 m grid round it, model-library/daley-center/refs/picasso-lidar.py) puts the granite base 0.75 m east of
 *     that, 13.5 m (east-west) by 10.5 m, 0.45 m above the plaza (0.6 m above the street; the 2018 DEM agrees), and the
 *     steel 0.75 m east too, with the face plate about 1.5 m south of the OSM centre. The DSM's highest return is 11.8 m
 *     (thin plates fall between samples), so the height is the published 50 ft, 15.2 m above the base.
 *   - MEASURED, heading: square to the tower like the plaza (the photos show it facing Washington St head on).
 *   - FROM THE PHOTOS (Commons, scaled to the 15.2 m height; ASSUMED within about 0.5 m; revised 2026-12-13 from 18
 *     more, model-library/daley-center/refs/more/, after Steven's review): the face plate, a flat-topped brow 3.7 m wide with pointed
 *     ends, a straight nose 1.2 m wide to a rounded tip at 9.6 m, 0.45 m in front of the neck, with the eye (an almond
 *     ridge, two pupils) and two nostrils attached to it, not cut through; the neck in front view, a bell 3.8 m wide at
 *     the foot narrowing to a knobbed neck under the chin; the spine in side view, a bell 2.9 m deep and an upright 0.6 m
 *     deep behind the face; two wings, crescents 6 m long round a 4 m opening, leaning forward (their tops near the spine,
 *     meeting above the face from the front; their feet at the back, on the lobes), splayed 36 degrees either side of
 *     the spine; the shoulders, one plate 12 m wide at its foot with two tall lobes 4.95 m high, which is also the slide:
 *     its low edge on the granite base in front of the bell, rising north at 38 degrees (PIC_SLIDE).
 *   - ASSUMED: plates 10 cm thick (rendered as flat extrusions of their outlines), 13 rods 7 cm across per wing at 35
 *     degrees off vertical (the photos show about that many), the sculpture symmetric about its spine (the real one is
 *     a little asymmetric). Its weathered Cor-Ten is greyer than the tower's: `picasso-steel` 0x746d65 and lighter
 *     `picasso-rods` 0x9a9a95, sampled from Steven's photos (2026-12-13), as is the tower's warmer `corten` 0x76625a;
 *     the base is the plaza's `granite`.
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
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM on a 2 m grid; model-library/daley-center/refs/lidar-grid.csv): main roof
 *     192.7 m, flat (DSM median 373.45 m); two rooftop mechanical blocks 5.1 m higher (to 197.8 m; OSM says 197.5 m).
 *     The plaza is level, 0.1-0.15 m above the street (DTM 180.85-180.9 m), so the only steps are the curbs and the
 *     pedway stairs. Trees are 8-13 m (leaf-off DSM): about 9 m on Randolph, 12 m in the plaza's west beds.
 * ASSUMED (from the Commons photos in model-library/daley-center/refs/; see SOURCES.md)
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
 * the paving, curbs outside it. The Picasso's base is sunk 10 cm under the paving and its plates 15 cm into the base;
 * its plates stand in different planes (the face 0.45 m before the neck) and only cross one another.
 * Flagpoles (option `flagpoles`, 2026-12-13): the three east of the Picasso, from OSM (U.S., Cook County, Chicago, north to
 * south). Their 24.4 m height and the flags' 1.75 x 2.9 m size are ASSUMED (the LiDAR misses thin poles); the Cook
 * County flag is simplified from Steven's photo. The groups on Clark St and south of Washington St belong to city-hall and
 * cook-county-admin-69-w-washington, which draw them.
 * Sources: model-library/daley-center/daley-center.md. Counts are on the group as userData.counts (and in the daley-center.json
 * sidecar): 11,932 triangles (268 instances: 60 tower and 96 lobby mullions, 25 jets, 22 trees, 6 planters, 6 shrubs,
 * 5 benches, 26 Picasso rods), 21 materials in the GLB (2026-12-13, exported in Chrome), canvas textures for the
 * paving (512 px), the granite (256 px a metre) and the flags.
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
const FLAME = [48.6, 43.9];                           // OSM way 1175466045; the County's 2025 aerial agrees within 1 m
const FLAME_FENCE = 4.6;                              // its square fence, side in metres (2025 aerial)
const PLANTER_ROW_Z = 67.5, PLANTER_X = [-13, -1, 11, 23, 35, 47], BENCH_X = [-7, 5, 17, 29, 41];

// ---- The Chicago Picasso (Pablo Picasso, 1967) ----
// Local [x, z] of its granite base's centre (OSM way 124865476's centre moved 0.75 m east to the LiDAR's base) and of the
// spine's foot (the face plate 1.5 m south of the OSM centre, where the DSM sees it). Base 13.5 m by 10.5 m, 0.45 m high.
const PIC_BASE = { c: [27.34, 41.9], u: 13.5, w: 10.5, h: 0.45 };
const PIC_ORIGIN = [27.34, 41.45];

// ---- The three flagpoles east of the Picasso (OSM nodes 9337890803, 9337890808, 9337890804), north to south ----
// Local [x, z] from their lon/lat. The 2022 and 2018 LiDAR see only the paving there (the poles are too thin), so the
// height is ASSUMED: about 80 ft, from Steven's photos (2026-12-13), where the flags fly well above the 50 ft Picasso.
const FLAGPOLES = [
  { xz: [43.37, 36.03], flag: "us" },       // the United States
  { xz: [43.11, 44.32], flag: "cook" },     // Cook County
  { xz: [43.04, 52.50], flag: "chicago" },  // the City of Chicago
];
const POLE_H = 24.4, POLE_R0 = 0.15, POLE_R1 = 0.08;   // ASSUMED: height, radius at the foot and at the top
const FLAG_W = 2.9, FLAG_H = 1.75;                      // ASSUMED: about 6 by 10 ft, the size such a pole flies
// Plate outlines in metres from the photos (model-library/daley-center/refs/picasso-*.jpg), heights above the base's top, the whole 15.2 m.
// Front-plane plates are [x east, y up]; side plates are [s back (north) from the spine, y up]. Mirrored where half is given.
const PIC = {
  // The face (redrawn 2026-12-13 from the front views, Commons "Chicago Picasso, Loop" and "Picasso sculpture
  // (7371294844)", after Steven: "wrong details ... what the so-called face looks like"): a brow 3.7 m wide, its top
  // nearly flat, ending in a point either side, its underside sweeping in to a straight nose 1.2 m wide that runs down
  // to a rounded tip, with two nostrils near the end
  face: [[0, 14.1], [0.9, 14.05], [1.5, 13.88], [1.85, 13.25], [1.45, 13.0], [1.05, 12.78], [0.75, 12.55], [0.6, 12.3],
    [0.6, 10.6], [0.66, 10.2], [0.62, 9.85], [0.45, 9.62], [0, 9.58]],
  // The neck in front view: a bell 3.8 m wide at the foot, narrowing to a knobbed neck under the chin
  neck: [[0, 0], [1.9, 0], [1.85, 1.2], [1.6, 2.5], [1.2, 3.5], [0.95, 4.4], [0.6, 5.4], [0.35, 6.3], [0.3, 7.0],
    [0.6, 7.6], [0.25, 8.2], [0.4, 8.7], [0.2, 9.2], [0.25, 10.0], [0, 10.0]],
  // The spine in side view: the bell 2.9 m deep at the foot, then a 0.6 m upright behind the face to the wings' tops; its
  // front reaches into the face plate
  spine: [[-0.3, 0], [-0.25, 2], [-0.1, 4], [0, 5.5], [0, 9.4], [-0.47, 9.4], [-0.47, 14.0], [0, 14.6], [0.5, 14.8],
    [0.6, 14.0], [0.6, 6], [1.0, 4.5], [1.8, 2.5], [2.6, 0]],
  // A wing (the "hair"): a crescent in its own plane, 5 m back from the spine before the stretch below, its foot on the shoulders. Its outer edge
  // runs from the top of its mouth (at the spine) over the top and down the back to the foot, then up to the mouth's bottom; the
  // inner edge is a 4 m circle round the rods, open toward the spine
  // (redrawn 2026-12-13: each wing leans forward, its top near the spine, so in the front views the two tops meet above
  // the face, and its foot is at the back, resting near the top of a shoulder lobe, hidden behind it from the front;
  // Commons "Picasso sculpture (7371294844)" from behind and "Chicago Picasso, Loop" from the front)
  wing: [[0.02, 11.4], [0.15, 13.6], [0.7, 14.9], [1.6, 15.2], [2.6, 14.7], [3.6, 13.2], [4.4, 11.0], [4.9, 8.5],
    [5.0, 6.0], [4.7, 4.4], [4.2, 3.9], [3.2, 4.5], [2.0, 5.7], [1.0, 6.9], [0.3, 7.8], [0.02, 8.6]],
  hole: { s: 1.9, y: 10.0, r: 2.0 },
  // The shoulders: one saddle plate, two lobes 4.4 m high either side of the bell; it is also the slide (PIC_SLIDE)
  // (redrawn 2026-12-13 from the front views: two tall rounded lobes about 5 m high either side of the bell, and below
  // their outer sides straight edges flaring out to the base's corners)
  shoulders: [[-6.0, 0], [-4.7, 1.6], [-4.65, 3.0], [-4.5, 4.2], [-4.0, 4.8], [-3.3, 4.95], [-2.6, 4.85], [-2.0, 4.4],
    [-1.75, 3.5], [-1.2, 2.6], [0, 2.3], [1.2, 2.6], [1.75, 3.5], [2.0, 4.4], [2.6, 4.85], [3.3, 4.95], [4.0, 4.8],
    [4.5, 4.2], [4.65, 3.0], [4.7, 1.6], [6.0, 0]],
};
// The wings splay off the spine and are stretched 1.2 times back (6 m long). Plates 10 cm thick; 13 rods per wing
// (2026-12-13: splay 36 degrees, was 31, so the wings span about 6.5 m in the front views)
const PIC_WING_ANG = 36 * Math.PI / 180, PIC_WING_STRETCH = 1.2, PIC_T = 0.1, PIC_RODS = 13;
// The slide: its low edge 3.3 m south of the spine's foot, rising north at 38 degrees. ASSUMED from the side views
// (Commons: "Chicago Picasso at Daley Plaza, July 2011", "Daley Plaza 20241014"), within about 5 degrees and 0.5 m
const PIC_SLIDE = { front: 3.3, ang: 38 };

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
    const T = this.THREE, g = new T.BoxGeometry(u1 - u0, y1 - y0, w1 - w0), c = [(u0 + u1) / 2, (y0 + y1) / 2, (w0 + w1) / 2];
    // UVs in metres, each face mapped on its own plane (so a texture's repeat is per metre on every block)
    const P = g.attributes.position, N = g.attributes.normal, uv = g.attributes.uv;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i) + c[0], y = P.getY(i) + c[1], z = P.getZ(i) + c[2], ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i));
      if (ax > 0.5) uv.setXY(i, z, y); else if (ay > 0.5) uv.setXY(i, x, z); else uv.setXY(i, x, y);
    }
    this.add(mat, g, new T.Matrix4().makeTranslation(...c));
  }
  // A quad facing `n` ([x, y, z], axis-aligned) over the box u0..u1, y0..y1, w0..w1 (flat in the axis it faces): for
  // surfaces seen from one side only, such as the inside of a stairwell
  quad(mat, u0, u1, y0, y1, w0, w1, n) {
    const T = this.THREE, g = new T.PlaneGeometry(1, 1), m = new T.Matrix4();
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(...n));
    const sx = n[0] ? w1 - w0 : u1 - u0, sy = n[1] ? w1 - w0 : y1 - y0;
    m.compose(new T.Vector3((u0 + u1) / 2, (y0 + y1) / 2, (w0 + w1) / 2), q, new T.Vector3(sx, sy, 1));
    this.add(mat, g, m);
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

// Granite: light grey, flecked with pink, white and black grains, 256 px a metre (UVs in metres: Batch.box)
function graniteTexture(THREE) {
  const c = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(256, 256) : document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d"), r = rng(23);
  x.fillStyle = "#b7b1aa"; x.fillRect(0, 0, 256, 256);
  const grains = [["#9d958e", 2600, 2.2], ["#c9b3a8", 1400, 2.0], ["#d8d4cf", 1500, 1.6], ["#5d5754", 900, 1.4], ["#3b3735", 350, 1.1]];
  for (const [col, n, sz] of grains) {
    x.fillStyle = col;
    for (let i = 0; i < n; i++) { const w = sz * (0.6 + r()); x.fillRect(r() * 256, r() * 256, w, w * (0.6 + 0.8 * r())); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// The three flags in one 512 x 512 canvas, a 512 x 170 band each (top to bottom: U.S., Cook County, Chicago). The
// Cook County flag is simplified from Steven's photo: a white field crossed by green and blue waves.
const FLAG_BANDS = { us: 0, cook: 1, chicago: 2 };
function flagsTexture(THREE) {
  const c = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(512, 512) : document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d"), H = 512 / 3;
  // A six-pointed star (Chicago's) or a five-pointed one (the U.S.'s), centred at (cx, cy)
  const star = (cx, cy, r, points, color) => {
    x.fillStyle = color; x.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / points, rr = i % 2 ? r * 0.45 : r;
      x.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a));
    }
    x.closePath(); x.fill();
  };
  // The United States: 13 stripes, the blue canton over the top 7, its 50 stars in 9 staggered rows
  let y0 = 0;
  for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#ffffff" : "#b22234"; x.fillRect(0, y0 + i * H / 13, 512, H / 13 + 1); }
  x.fillStyle = "#3c3b6e"; x.fillRect(0, y0, 512 * 0.4, H * 7 / 13);
  for (let r = 0; r < 9; r++) for (let k = 0; k < (r % 2 ? 5 : 6); k++)
    star(512 * 0.4 * ((r % 2 ? 2 : 1) + 2 * k) / 12, y0 + H * 7 / 13 * (r + 1) / 10, 3.2, 5, "#ffffff");
  // Cook County (simplified): white, with a green wave and a light-blue wave across the middle
  y0 = H;
  x.fillStyle = "#ffffff"; x.fillRect(0, y0, 512, H);
  for (const [color, dy] of [["#2e8b57", -14], ["#5aa6d6", 14]]) {
    x.strokeStyle = color; x.lineWidth = 18; x.beginPath();
    for (let u = 0; u <= 512; u += 8) x.lineTo(u, y0 + H / 2 + dy + 16 * Math.sin(u / 512 * Math.PI * 3));
    x.stroke();
  }
  // Chicago: white, two light-blue stripes, four red six-pointed stars in the middle band
  y0 = 2 * H;
  x.fillStyle = "#ffffff"; x.fillRect(0, y0, 512, H);
  x.fillStyle = "#b3ddf2"; x.fillRect(0, y0 + H / 6, 512, H / 6); x.fillRect(0, y0 + H * 4 / 6, 512, H / 6);
  for (let k = 0; k < 4; k++) star(512 * (0.29 + 0.14 * k), y0 + H / 2, 13, 6, "#e4002b");
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildDaleyCenter({ THREE, origin = DALEY_CENTER_CENTRE, plaza = true, fountainJets = true, pedwayStairs = true, picasso = true, flagpoles = true } = {}) {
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
    corten: mat("corten", 0x76625a, { rough: 0.8, metal: 0.15 }),            // the tower: warm mauve-brown weathered Cor-Ten (Steven's photos, 2026-12-13)
    picasso: mat("picasso-steel", 0x746d65, { rough: 0.8, metal: 0.15 }),    // the sculpture: a cooler, greyer brown than the tower (same photos)
    rods: mat("picasso-rods", 0x9a9a95, { rough: 0.6, metal: 0.2 }),         // its rods read lighter, almost silver
    glass: mat("glass-bronze", 0x4a3f38, { rough: 0.5, metal: 0.2 }),
    mech: mat("mechanical-dark", 0x1d1714, { rough: 0.7, metal: 0.1 }),
    mullion: mat("mullion-bronze", 0x3f2a1c, { rough: 0.6, metal: 0.2 }),
    lobby: mat("lobby-glass", 0x55605f, { rough: 0.5, metal: 0.1 }),
    soffit: mat("soffit", 0x5e4a3c, { rough: 0.85 }),
    roof: mat("roof", 0x5b5854, { rough: 0.95 }),
    paving: mat("granite-paving", 0xffffff, { rough: 0.9, map: pavingTexture(THREE) }),
    granite: mat("granite", 0xffffff, { rough: 0.85, map: graniteTexture(THREE) }),   // light grey granite flecked pink and black (Commons photos of the benches and the pedway stairs)
    water: mat("water", 0x4f7488, { rough: 0.5, metal: 0.1 }),
    jet: mat("fountain-jet", 0xe8eef0, { rough: 0.6, opacity: 0.75 }),
    trunk: mat("tree-trunk", 0x4a3b2e, { rough: 0.95 }),
    leaf: mat("tree-canopy", 0x5a7a3c, { rough: 0.95 }),
    bed: mat("planting", 0x4d5a30, { rough: 0.95 }),
    bronze: mat("brazier-bronze", 0x5a4630, { rough: 0.6, metal: 0.2 }),
    flame: mat("flame", 0xffa030, { rough: 0.9, emissive: 0xff7a10 }),
    well: mat("stair-dark", 0x3a3835, { rough: 0.9 }),
    pole: mat("flagpole", 0x2b2724, { rough: 0.6, metal: 0.2 }),             // dark bronze, as in Steven's photo
    flags: Object.assign(mat("flags", 0xffffff, { rough: 0.9, map: flagsTexture(THREE) }), { side: THREE.DoubleSide }),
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
    // The landing and the well's walls are single quads facing into the well, so nothing below the plaza can show
    // from outside the opening, however a map draws (or doesn't draw) its ground (Steven, 2026-12-13)
    B.quad(M.well, u0, u1, bot, bot, w0, w1, [0, 1, 0]);                  // the landing at the bottom
    const wt = PLAZA - 0.05;                                            // the walls stop 5 cm under the paving
    B.quad(M.well, u0, u1, bot, wt, w0, w0, [0, 0, 1]); B.quad(M.well, u0, u1, bot, wt, w1, w1, [0, 0, -1]);
    B.quad(M.well, u0, u0, bot, wt, w0, w1, [1, 0, 0]); B.quad(M.well, u1, u1, bot, wt, w0, w1, [-1, 0, 0]);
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

    // its square fence: corner and middle posts with two rails (height assumed)
    const fh = FLAME_FENCE / 2, FY = PLAZA + 0.9;
    for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) box(M.bronze, eu + a * fh - 0.04, eu + a * fh + 0.04, PLAZA - 0.1, FY + 0.05, ew + b * fh - 0.04, ew + b * fh + 0.04);
    for (const y of [PLAZA + 0.4, FY]) for (const q of [-1, 1]) {
      box(M.bronze, eu - fh, eu + fh, y - 0.025, y + 0.025, ew + q * fh - 0.025, ew + q * fh + 0.025);
      box(M.bronze, eu + q * fh - 0.02, eu + q * fh + 0.02, y - 0.02, y + 0.02, ew - fh, ew + fh);
    }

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
    // Each bench: a rough granite slab 2.6 m by 0.6 m, its top 0.45 m up, on two granite blocks 0.3 m wide set 0.3 m in
    // from its ends, with the gap under it (Commons photo "Chicago MG 4128"; sizes ASSUMED from the people on it)
    const benchGeo = (() => {
      const parts = [new THREE.BoxGeometry(2.6, 0.2, 0.6).translate(0, 0.4, 0),
        new THREE.BoxGeometry(0.3, 0.35, 0.5).translate(-0.85, 0.125, 0), new THREE.BoxGeometry(0.3, 0.35, 0.5).translate(0.85, 0.125, 0)];
      const g = new THREE.BufferGeometry(), at = (k) => parts.flatMap((q) => Array.from(q.toNonIndexed().attributes[k].array));
      g.setAttribute("position", new THREE.Float32BufferAttribute(at("position"), 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(at("normal"), 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(at("uv"), 2));
      return g;
    })();
    const benches = new THREE.InstancedMesh(benchGeo, M.granite, BENCH_X.length);
    planters.name = "planters"; shrubs.name = "planter-shrubs"; benches.name = "benches";
    PLANTER_X.forEach((x, i) => {
      const u = toUW([x, PLANTER_ROW_Z])[0];
      planters.setMatrixAt(i, m4.compose(p.set(u, PLAZA + 0.35, pz), q, s));
      shrubs.setMatrixAt(i, m4.compose(p.set(u, PLAZA + 1.0, pz), q, new THREE.Vector3(1, 0.6, 1)));
    });
    BENCH_X.forEach((x, i) => benches.setMatrixAt(i, m4.compose(p.set(toUW([x, PLANTER_ROW_Z])[0], PLAZA - 0.05, pz), q, s)));
    frame.add(planters, shrubs, benches);
  }

  if (picasso) {
    // ---- The Chicago Picasso: Cor-Ten plates as 10 cm extrusions of their outlines, rods across the wings' openings,
    // on a granite base. It faces south (+w), square to the tower like the plaza ----
    const [bu, bw] = toUW(PIC_BASE.c), { u: bu2, w: bw2, h: bh } = { u: PIC_BASE.u / 2, w: PIC_BASE.w / 2, h: PIC_BASE.h };
    box(M.granite, bu - bu2, bu + bu2, PLAZA - 0.1, PLAZA + bh, bw - bw2, bw + bw2);   // sunk 10 cm under the paving
    const [pu, pw] = toUW(PIC_ORIGIN), T = new THREE.Matrix4().makeTranslation(pu, PLAZA + bh - 0.15, pw); // plates sink 15 cm
    const mirror = (half) => [...half, ...half.slice(1, -1).map(([x, y]) => [-x, y]).reverse()];
    // A Catmull-Rom curve through the outline, n points per span; closed, or open (ending on its last point)
    const smooth = (pts, n = 4, open = false) => {
      const out = [], k = pts.length, at = (i) => pts[open ? Math.max(0, Math.min(k - 1, i)) : (i + k) % k];
      for (let i = 0; i < (open ? k - 1 : k); i++) {
        const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
        for (let j = 0; j < n; j++) {
          const t = j / n, t2 = t * t, t3 = t2 * t;
          const f = (p0, p1, p2, p3) => 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (3 * p1 - p0 - 3 * p2 + p3) * t3);
          out.push([f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])]);
        }
      }
      if (open) out.push(pts[k - 1]);
      return out;
    };
    const V = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));
    const plate = (pts, holes, m) => {
      const sh = new THREE.Shape(V(pts));
      for (const h of holes) sh.holes.push(new THREE.Path(V(h)));
      const g = new THREE.ExtrudeGeometry(sh, { depth: PIC_T, bevelEnabled: false, curveSegments: 1 });
      g.translate(0, 0, -PIC_T / 2);
      B.add(M.picasso, g, m);
    };
    const at = (...ms) => ms.reduce((a, b) => a.multiply(b), T.clone());
    const tr = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), rotY = (a) => new THREE.Matrix4().makeRotationY(a);
    const ring = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n)]);
    // The face, 0.45 m in front of the neck, a whole plate (nothing cut through it). Attached to its front (Steven,
    // 2026-12-13: "the nose and two nostrils are not holes in the metal plates ... but are attachments"): the eye, an
    // almond ridge across the middle of the brow with two round pupils inside it, and two round nostrils near the nose's
    // tip, each a low dome
    const almond = (hw, hh, cy) => Array.from({ length: 24 }, (_, i) => {
      const t = (i / 24) * 2 * Math.PI, x = Math.cos(t);
      return [hw * x, cy + Math.sign(Math.sin(t)) * hh * Math.pow(1 - x * x, 0.75)];
    });
    const EYE_Y = 13.2, FRONT = 1.95 + PIC_T / 2;                    // the face plate's front surface
    plate(smooth(mirror(PIC.face)), [], at(tr(0, 0, 1.95)));
    plate(almond(0.72, 0.24, EYE_Y), [almond(0.62, 0.16, EYE_Y)], at(tr(0, 0, FRONT + PIC_T / 2 - 0.02)));   // the eye's ridge, 8 cm proud
    const dome = new THREE.SphereGeometry(1, 12, 6, 0, 2 * Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2);   // a half sphere facing +z
    for (const [x, y, r] of [[-0.2, EYE_Y, 0.08], [0.2, EYE_Y, 0.08], [-0.25, 9.95, 0.12], [0.25, 9.95, 0.12]])
      B.add(M.picasso, dome, at(tr(x, y, FRONT - 0.01), new THREE.Matrix4().makeScale(r, r, r * 0.7)));
    plate(smooth(mirror(PIC.neck), 3), [], at(tr(0, 0, 1.5)));                         // the neck and bell, front view
    plate(PIC.spine, [], at(tr(0, 0, 1.5), rotY(Math.PI / 2)));                       // the spine, side view (s runs north)
    // The wings splay back PIC_WING_ANG either side of the spine, their front edges inside it; each crescent is its outer
    // edge then the inner circle, from the mouth's bottom round the back to its top
    const { s: hs, y: hy, r: hr } = PIC.hole, wings = [
      at(tr(0, 0, 1.3), rotY(Math.PI / 2 + PIC_WING_ANG), new THREE.Matrix4().makeScale(PIC_WING_STRETCH, 1, 1)),
      at(tr(0, 0, 1.3), rotY(Math.PI / 2 - PIC_WING_ANG), new THREE.Matrix4().makeScale(PIC_WING_STRETCH, 1, 1))];
    const a0 = Math.acos((0.02 - hs) / hr), arc = Array.from({ length: 25 }, (_, i) => -a0 + i * 2 * a0 / 24);
    const crescent = [...smooth(PIC.wing, 4, true), ...arc.map((a) => [hs + hr * Math.cos(a), hy + hr * Math.sin(a)])];
    for (const m of wings) plate(crescent, [], m);
    // The shoulders and the slide: one plate whose low edge lies on the granite base in front of the bell (PIC_SLIDE.front
    // south of the spine) and rises toward the back at PIC_SLIDE.ang, so its top edge is the two lobes, 4.4 m high, with
    // the gap under its high back end (the slope children climb and slide down; Steven, 2026-12-13, and the Commons
    // photos). Its outline is stretched along the slope so the lobes keep their height
    const ang = PIC_SLIDE.ang * Math.PI / 180;
    plate(smooth(PIC.shoulders.map(([x, y]) => [x, y / Math.sin(ang)]), 3), [],
      at(tr(0, 0, PIC_SLIDE.front), new THREE.Matrix4().makeRotationX(-(Math.PI / 2 - ang))));
    // Rods: 13 parallel steel rods across each wing's opening, 35 degrees off vertical, ends 12 cm into the plate
    const rods = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6, 1, true), M.rods, 2 * PIC_RODS);
    rods.name = "picasso-rods";
    const sl = 35 * Math.PI / 180, nx = Math.cos(sl), ny = -Math.sin(sl);
    wings.forEach((m, wi) => {
      for (let k = 0; k < PIC_RODS; k++) {
        const o = (k / (PIC_RODS - 1) - 0.5) * 2 * (hr - 0.19), len = 2 * Math.sqrt(hr * hr - o * o) + 0.24;
        rods.setMatrixAt(wi * PIC_RODS + k, m.clone().multiply(tr(hs + nx * o, hy + ny * o, 0))
          .multiply(new THREE.Matrix4().makeRotationZ(-sl)).multiply(new THREE.Matrix4().makeScale(1, len, 1)));
      }
    });
    frame.add(rods);
  }

  if (flagpoles) {
    // ---- The flagpoles: tapered poles sunk 10 cm into the paving, a ball on top, each flag flying east from the
    // pole's top (the prevailing wind is from the west), with a gentle ripple that grows toward the fly end ----
    for (const { xz, flag } of FLAGPOLES) {
      const [u, w] = toUW(xz);
      const pole = new THREE.CylinderGeometry(POLE_R1, POLE_R0, POLE_H + 0.1, 10, 1);
      B.add(M.pole, pole, new THREE.Matrix4().makeTranslation(u, PLAZA - 0.1 + (POLE_H + 0.1) / 2, w));
      B.add(M.pole, new THREE.SphereGeometry(0.16, 10, 6), new THREE.Matrix4().makeTranslation(u, PLAZA + POLE_H + 0.12, w));
      const g = new THREE.PlaneGeometry(FLAG_W, FLAG_H, 12, 1), pos = g.attributes.position, uv = g.attributes.uv;
      const band = FLAG_BANDS[flag];
      for (let i = 0; i < pos.count; i++) {
        const fx = pos.getX(i) + FLAG_W / 2;                                  // 0 at the hoist, FLAG_W at the fly
        pos.setX(i, fx + POLE_R1 + 0.05);                                     // the hoist 5 cm off the pole
        pos.setZ(i, 0.22 * (fx / FLAG_W) * Math.sin(fx / FLAG_W * Math.PI * 2.2));
        uv.setY(i, (2 - band + uv.getY(i)) / 3);                              // this flag's band of the canvas
      }
      g.computeVertexNormals();
      B.add(M.flags, g, new THREE.Matrix4().makeTranslation(u, PLAZA + POLE_H - 0.35 - FLAG_H / 2, w));
    }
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
