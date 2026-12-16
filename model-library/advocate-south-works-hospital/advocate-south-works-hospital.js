/*
 * The new Advocate Trinity Hospital, 8000 S. DuSable Lake Shore Dr., on the north end of the former U.S. Steel South
 * Works site (Advocate Health Care; architect CannonDesign; Power Construction and Ujamaa, builders). A $300 million,
 * five-storey, 183,000 sq ft replacement for Trinity Hospital (2320 E. 93rd St.), on a 23-acre parcel between S.
 * Brandon Ave (west) and DuSable Lake Shore Dr. (north-east); ground broken 2 June 2026, due summer 2029. Modelled as
 * finished. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 *
 * Drawn: the two-storey podium (diagnostic and treatment block, lobby, the west wing with dining, kitchen and plant,
 * and the one-storey receiving wing by the loading dock) in grey stone-like panel with two-storey glazed bays and dark
 * fins; the three-storey inpatient bar on top, set back over a dark recessed band, in light metal panel, its north
 * face one framed ribbon of glass with irregular vertical fins, its south face patient-room ribbons, punched windows
 * at its ends; the mechanical penthouse (to the 97 ft maximum); the main-entry canopy on the north, the emergency
 * walk-in canopy wrapping the north-east corner, the ambulance canopy on the east and the loading-dock canopy on the
 * west; rooftop units. Landscaping from the site plan (option `landscape`): the west lawn with its woods and walking
 * path, the detention pond and its lawn east of the building, the dining patio, the drop-off and ambulance aprons and
 * trees along the frontage, the drives and the pond.
 *
 * NOT DRAWN: the 368 parking spaces (all surface lots on the site plan; there is no garage), the drives, the
 * Illinois Quantum and Microelectronics Park buildings (their own module, quantum-park-south-works, 1.5 km south; no
 * overlap), the community garden (not placed on any drawing found), signs, people and cars.
 *
 * Coordinates: local metres, x east, y up, z south, about ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE; correct for any origin.
 * y = 0 is the ground, 182.6 m NAVD88. The building is square to true north (the floor plans' north arrow points
 * straight up) and built in a building frame: u east from the west wing's west wall, w south from the lobby's north
 * wall; x = u + BX, z = w + BZ.
 *
 * MEASURED
 *   - Ground: 2022 Cook County LiDAR bare earth 182.38-182.84 m NAVD88 along a 288 m line across the site
 *     (model-library/advocate-south-works-hospital/refs/lidar-diag.csv; before construction, flat fill). y = 0 = 182.6 m.
 *   - The parcel (the site ring and the bbox): OSM way 1527332343 (landuse=construction, "New Advocate Trinity
 *     Hospital"). The site plan was georeferenced to it: its west edge, the main access opposite S. Farragut Dr.
 *     (OSM 340815604) and the panhandle's south-east corner all fall within about 3 m.
 * FROM THE DESIGN (CannonDesign, Plan Commission set, March 2026, as published by Chicago YIMBY; refs/.../SOURCES.md)
 *   - Position: the site plan ("Site map"), scaled to 0.59 m a pixel from OSM: the west wing's west wall 200 m east
 *     of the parcel's west edge, the lobby's north wall 99 m north of its south edge.
 *   - Footprint, from the level 1 floor plan (scaled so it is 106 m long, as on the site plan): west wing u 0-35.7,
 *     w 9.7-50.4; lobby and diagnostic block u 35.7-105.8, w 0-64; receiving wing u 25.5-42, w 50-85.9 (the
 *     dock yard west of it, u 13-25.5). These give 6,400 m2 a floor below and about 17,300 m2 in all, i.e. the
 *     published 183,000 sq ft.
 *   - The bed tower from the level 3 plan: u 0-87, w 9-33.4 (the lighter roof east of it is the podium's).
 *   - Five storeys, 97 ft (29.6 m) at the most (Chicago YIMBY, Urbanize): the penthouse top.
 *   - Materials and pattern from the renderings and the massing views: grey panel podium with tall glazed bays and
 *     dark fins, a dark recessed band under the light metal bar, the framed north ribbon with vertical fins, a long
 *     thin entry canopy, the emergency canopy on the north-east corner (floor plan, "Emergency walk-in entry"), the
 *     ambulance canopy on the east (level 1 plan), the dock on the west (level 1 plan, "Loading dock").
 *   - Landscaping: the site plan's west lawn and woods, path, pond, tree rows.
 * ASSUMED
 *   - Storeys: podium 2 x 5.5 m to an 11.0 m roof, parapet 11.8 m; the bar's recessed band 10.5-12.6 m (set back
 *     1.2 m), its three floors to a 25.0 m roof, parapet 25.8 m; penthouse u 30-58, w 14-28, to 29.5 m.
 *   - Canopies: main u 40-100, 7 m deep, 5.6-6.2 m; emergency 4.8-5.4 m, to u 114 and w 14; ambulance u to 121,
 *     w 49-65, 5.0-5.7 m; dock 4.8-5.3 m. Columns 0.4 m square.
 *   - Bay and window sizes (glass panels 10 cm proud, fins 0.3-0.6 m deep), rooftop units, tree sizes and places
 *     (all from a seed), lawn 6 cm and paving 12-15 cm above the ground.
 *
 * Sources: model-library/advocate-south-works-hospital/advocate-south-works-hospital.md. Counts are on the group as userData.counts (and in
 * model-library/advocate-south-works-hospital/stills/advocate-south-works-hospital.json). Options: `landscape`, `canopies`,
 * `rooftop` (all on); the footprints function honours `canopies`. No canvas textures (plain matte colours), so the
 * GLB matches the map.
 */
export const ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE = [-87.5432, 41.7493];
// [west, south, east, north]: the parcel (OSM way 1527332343), which holds the building and all its landscaping
export const ADVOCATE_SOUTH_WORKS_HOSPITAL_BBOX = [-87.54632, 41.74837, -87.54087, 41.75131];

const [LON0, LAT0] = ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE;
const KX = 111320 * Math.cos((LAT0 * Math.PI) / 180), KZ = 111070;
const ll = ([lon, lat]) => [(lon - LON0) * KX, (LAT0 - lat) * KZ];
// where CENTRE lies in the frame of origin
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
// building frame (u, w) to local x, z: u = 0 at lon -87.54388, w = 0 at lat 41.74963 (site plan on OSM)
const BX = -56.5, BZ = -36.7;
// site plan pixels (CannonDesign "Site map", 1024 px) to the building frame
const SP = ([px, py]) => [(px - 432) * 0.59, (py - 372) * 0.59];

// OSM way 1527332343, [lon, lat]
const PARCEL = [
  [-87.5461931, 41.7513058], [-87.5462016, 41.7511281], [-87.5462906, 41.749993], [-87.5463167, 41.7487268],
  [-87.5419656, 41.7487417], [-87.541957, 41.7483719], [-87.5408714, 41.7483798], [-87.5408784, 41.7487082],
  [-87.5409326, 41.7489526], [-87.5410612, 41.7492463], [-87.5413404, 41.7496208], [-87.5417951, 41.7499803],
  [-87.5421018, 41.7501285], [-87.5423771, 41.7502281], [-87.5427392, 41.7503338], [-87.5442712, 41.7507673],
  [-87.5445379, 41.7508379], [-87.5452743, 41.7510298], [-87.5456283, 41.7511577],
];

// ---- the building, in the building frame ----
const PODIUM = { h: 11.0, par: 11.8 };
const WING = { u0: 0, u1: 35.7, w0: 9.7, w1: 50.4 };
const MAIN = { u0: 35.7, u1: 105.8, w0: 0, w1: 64 };
// receiving wing (one storey), as a ring: its arm into the podium ends inside the main block and the west wing
const RECV = [[25.5, 50.0], [36.2, 50.0], [36.2, 63.5], [42, 63.5], [42, 85.9], [25.5, 85.9]];
const RECV_H = 6.5, RECV_PAR = 7.1;
// the bed tower: the light upper box and the dark recessed band (core) under it
const BAR = { u0: -0.6, u1: 87.0, w0: 9.0, w1: 33.4, y0: 12.6, roof: 25.0, par: 25.8 };
const CORE = { u0: 0.6, u1: 85.8, w0: 10.2, w1: 32.2, y0: 10.5 };
const FLOOR3 = [12.6, 16.73, 20.86]; // the bar's three floors (4.13 m), to the 25.0 m roof
const PENT = { u0: 30, u1: 58, w0: 14, w1: 28, y1: 29.5 };
// canopies [ring in u, w], underside, top
const CANOPIES = [
  { name: "main", ring: [[40, -7], [100, -7], [100, 0.3], [40, 0.3]], y0: 5.6, y1: 6.2, cols: [[42, -6.4], [56, -6.4], [70, -6.4], [84, -6.4], [98, -6.4]] },
  { name: "emergency", ring: [[101, -7], [114, -7], [114, 14], [105.3, 14], [105.3, 0.3], [101, 0.3]], y0: 4.8, y1: 5.4, cols: [[113.4, -6.4], [113.4, 4], [113.4, 13.4]] },
  { name: "ambulance", ring: [[105.3, 49], [121, 49], [121, 65], [105.3, 65]], y0: 5.0, y1: 5.7, cols: [[120.4, 49.6], [120.4, 57], [120.4, 64.4]] },
  { name: "dock", ring: [[13, 66], [25.9, 66], [25.9, 84], [13, 84]], y0: 4.8, y1: 5.3, cols: [[13.6, 66.6], [13.6, 75], [13.6, 83.4]] },
];

// ---- landscaping, from the site plan (pixels) ----
const LAWNS = [
  [[95, 92], [345, 165], [345, 290], [265, 330], [265, 535], [95, 535]], // west lawn and woods
  [[650, 392], [700, 372], [798, 402], [822, 470], [812, 515], [720, 515], [650, 472]], // the pond's lawn
  [[735, 540], [848, 540], [848, 600], [735, 600]], // south-east corner
].map((r) => r.map(SP));
const POND = { c: SP([738, 458]), rx: 25, rz: 22 };
const PATH = [[118, 95], [190, 122], [252, 188], [270, 262], [256, 334], [240, 425], [262, 500]].map(SP);
const PATIO = [[0.6, -2], [30, -2], [30, 9.9], [0.6, 9.9]];
const PAVING = [
  [[36, -16], [118, -16], [118, 16], [105.6, 16], [105.6, 0.2], [36, 0.2]], // drop-off and emergency walk-in apron
  [[105.6, 40], [135, 40], [135, 75], [105.6, 75]], // ambulance apron
];

// seeded variation (mulberry32)
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function inRing([x, z], r) {
  let c = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, zi] = r[i], [xj, zj] = r[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}
// the building's plan rectangles, grown by m, for keeping trees off it
const KEEP_OUT = [[WING.u0, WING.u1, WING.w0, WING.w1], [MAIN.u0, MAIN.u1, MAIN.w0, MAIN.w1], [13, 42, 50, 86], [36, 135, -16, 75], [-0.6, 30, -2, 10]];
const clear = ([u, w], m) => !KEEP_OUT.some(([u0, u1, w0, w1]) => u > u0 - m && u < u1 + m && w > w0 - m && w < w1 + m);

// the trees: [u, w, crown radius, height]
function trees() {
  const R = rng(80001), out = [];
  const put = (u, w, s = 1) => { if (clear([u, w], 4)) out.push([u, w, (2.6 + R() * 1.6) * s, (8 + R() * 5) * s]); };
  // the woods along the west edge
  for (let w = -150; w < 95; w += 9) for (let u = -197; u < -165; u += 9) put(u + (R() - 0.5) * 6, w + (R() - 0.5) * 6, 1.15);
  // rows: along the frontage, the entry drive, the north drop-off, the south edge, round the pond's lawn
  const row = (a, b, n) => { const [p, q] = [SP(a), SP(b)]; for (let i = 0; i <= n; i++) { const t = i / n; put(p[0] + (q[0] - p[0]) * t + (R() - 0.5) * 2, p[1] + (q[1] - p[1]) * t + (R() - 0.5) * 2); } };
  row([150, 105], [345, 158], 9);
  row([420, 190], [830, 430], 22);
  row([362, 190], [362, 300], 6);
  row([380, 318], [640, 318], 11);
  row([280, 522], [700, 522], 18);
  row([270, 340], [270, 510], 7);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; put(POND.c[0] + Math.cos(a) * (POND.rx + 7), POND.c[1] + Math.sin(a) * (POND.rz + 7), 0.9); }
  // a scatter on the west lawn
  for (let i = 0; i < 24; i++) { const p = [-160 + R() * 105, -110 + R() * 190]; if (inRing(p, LAWNS[0])) put(p[0], p[1], 0.9); }
  return out;
}

// ---- geometry helpers ----
function bucket() { return { p: [], n: [], t: [] }; }
// a quad a-b-c-d facing n (winding fixed to face n)
function quad(s, a, b, c, d, n) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) [b, d] = [d, b];
  const uv = (p) => (Math.abs(n[1]) > 0.5 ? [p[0] / 4, p[2] / 4] : [(p[0] * Math.abs(n[2]) + p[2] * Math.abs(n[0])) / 4, p[1] / 4]);
  for (const q of [a, b, c, a, c, d]) { s.p.push(...q); s.n.push(...n); s.t.push(...uv(q)); }
}
function tri(s, a, b, c, up) {
  const e1 = [b[0] - a[0], b[2] - a[2]], e2 = [c[0] - a[0], c[2] - a[2]];
  const ny = e1[1] * e2[0] - e1[0] * e2[1]; // y of (b-a) x (c-a)
  if ((ny > 0) !== up) [b, c] = [c, b];
  for (const q of [a, b, c]) { s.p.push(...q); s.n.push(0, up ? 1 : -1, 0); s.t.push(q[0] / 4, q[2] / 4); }
}
// an axis-aligned box in the building frame; top face may go to another bucket
function box(s, u0, u1, y0, y1, w0, w1, top = s, sides = true) {
  const x0 = u0 + BX, x1 = u1 + BX, z0 = w0 + BZ, z1 = w1 + BZ;
  quad(top, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0]);
  if (!sides) return;
  quad(s, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]);
  quad(s, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1]);
  quad(s, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
  quad(s, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
  quad(s, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [1, 0, 0]);
}
// a prism over a ring (building frame) from y0 to y1: top (and bottom if asked), walls
function prism(THREE, s, ring, y0, y1, { top = s, bottom = false } = {}) {
  const pts = ring.map(([u, w]) => [u + BX, w + BZ]);
  const tris = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []);
  for (const [a, b, c] of tris) {
    tri(top, [pts[a][0], y1, pts[a][1]], [pts[b][0], y1, pts[b][1]], [pts[c][0], y1, pts[c][1]], true);
    if (bottom) tri(s, [pts[a][0], y0, pts[a][1]], [pts[b][0], y0, pts[b][1]], [pts[c][0], y0, pts[c][1]], false);
  }
  const area = pts.reduce((acc, [x, z], i) => { const [x2, z2] = pts[(i + 1) % pts.length]; return acc + x * z2 - x2 * z; }, 0);
  for (let i = 0; i < pts.length; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[(i + 1) % pts.length];
    const l = Math.hypot(bx - ax, bz - az) || 1;
    // outward normal: for area > 0 (clockwise seen from above, x east z south) it is (dz, -dx)
    const n = area > 0 ? [(bz - az) / l, 0, -(bx - ax) / l] : [-(bz - az) / l, 0, (bx - ax) / l];
    quad(s, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], n);
  }
}
// a parapet round a rectangle: coping 6 cm proud of the wall below, sunk 10 cm into the roof edge
function parapet(s, r, y0, y1, t = 0.35, lip = 0.06) {
  const { u0, u1, w0, w1 } = r;
  box(s, u0 - lip, u1 + lip, y0 - 0.1, y1, w0 - lip, w0 - lip + t);
  box(s, u0 - lip, u1 + lip, y0 - 0.1, y1, w1 + lip - t, w1 + lip);
  box(s, u0 - lip, u0 - lip + t, y0 - 0.1, y1, w0 - lip + t, w1 + lip - t);
  box(s, u1 + lip - t, u1 + lip, y0 - 0.1, y1, w0 - lip + t, w1 + lip - t);
}
// a ribbon of glass on a wall: proud 10 cm, sunk 10 cm. face: N (w = c, outward -w), S, W (u = c), E
function glass(s, face, c, a0, a1, y0, y1, proud = 0.1) {
  if (face === "N") box(s, a0, a1, y0, y1, c - proud, c + 0.1);
  if (face === "S") box(s, a0, a1, y0, y1, c - 0.1, c + proud);
  if (face === "W") box(s, c - proud, c + 0.1, y0, y1, a0, a1);
  if (face === "E") box(s, c - 0.1, c + proud, y0, y1, a0, a1);
}

export function buildAdvocateSouthWorksHospital({ THREE, origin = ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE, landscape = true, canopies = true, rooftop = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `asw-${name}`, color, roughness: 0.85, metalness: 0, ...extra });
  const M = {
    stone: mat("stone", 0x8e8f8c),
    metal: mat("metal-light", 0xc9ccce, { roughness: 0.6, metalness: 0.2 }),
    dark: mat("metal-dark", 0x2e3236, { roughness: 0.6, metalness: 0.2 }),
    glass: mat("glass", 0x4d6273, { roughness: 0.5, metalness: 0.2 }),
    roof: mat("roof", 0xb4b2ac, { roughness: 0.95 }),
    canopy: mat("canopy", 0xe4e4e0, { roughness: 0.7 }),
    bronze: mat("panel-bronze", 0x5a4a3c),
    plant: mat("rooftop-units", 0x9fa3a6, { roughness: 0.7, metalness: 0.1 }),
    lawn: mat("lawn", 0x7d9a5a, { roughness: 1 }),
    paving: mat("paving", 0xc4c0b6, { roughness: 0.95 }),
    patio: mat("patio", 0xb39a82, { roughness: 0.95 }),
    water: mat("pond", 0x4f6f7a, { roughness: 0.5, metalness: 0.1 }),
    crown: mat("tree-crown", 0x5d7f43, { roughness: 1 }),
    trunk: mat("tree-trunk", 0x5b4a3a, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const inner = new THREE.Group();
  const R = rng(8000);

  // --- podium: west wing and main block, roofs, parapets ---
  for (const r of [WING, MAIN]) {
    box(B.stone, r.u0, r.u1, 0, PODIUM.h, r.w0, r.w1, B.roof);
    parapet(B.stone, r, PODIUM.h, PODIUM.par);
  }
  // the wing's north-east end meets the main block's west wall: its parapet there is inside the tower or the block
  prism(THREE, B.stone, RECV, 0, RECV_H, { top: B.roof });
  // receiving parapet (west and south walls, the exposed ones)
  box(B.stone, 25.44, 25.79, RECV_H - 0.1, RECV_PAR, 50.6, 85.96);
  box(B.stone, 25.44, 42.06, RECV_H - 0.1, RECV_PAR, 85.61, 85.96);
  box(B.stone, 41.71, 42.06, RECV_H - 0.1, RECV_PAR, 64.1, 85.61);

  // podium glazing: two-storey bays with dark fins and a stone spandrel at the second floor
  const fins = [];
  const bays = (face, c, a0, a1, step, y1 = 10.4) => {
    glass(B.glass, face, c, a0, a1, 0.15, y1);
    const sp = face === "N" || face === "W" ? -1 : 1; // outward along w (N, S) or u (W, E)
    if (face === "N" || face === "S") box(B.stone, a0 - 0.05, a1 + 0.05, 5.2, 6.0, sp < 0 ? c - 0.25 : c - 0.1, sp < 0 ? c + 0.1 : c + 0.25);
    else box(B.stone, sp < 0 ? c - 0.25 : c - 0.1, sp < 0 ? c + 0.1 : c + 0.25, 5.2, 6.0, a0 - 0.05, a1 + 0.05);
    const n = Math.max(1, Math.round((a1 - a0) / step));
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, d = 0.45 + R() * 0.2;
      if (face === "N" || face === "S") fins.push([a, (y1 + 0.3) / 2, c + sp * (d / 2 - 0.1), 0.3, y1 + 0.3, d + 0.2]);
      else fins.push([c + sp * (d / 2 - 0.1), (y1 + 0.3) / 2, a, d + 0.2, y1 + 0.3, 0.3]);
    }
  };
  bays("N", MAIN.w0, 38.5, 64, 4.25);
  bays("N", MAIN.w0, 66, 80, 3.5, 5.2); // the lobby doors, one storey under the canopy
  glass(B.glass, "N", MAIN.w0, 66, 80, 6.0, 10.4);
  bays("N", MAIN.w0, 82, 103, 4.2);
  bays("N", WING.w0, 2.5, 33.5, 4.4);
  // ribbons on the plainer faces, a floor at a time
  for (const y of [1.0, 6.5]) {
    glass(B.glass, "E", MAIN.u1, 4, 46, y, y + 3.0);
    glass(B.glass, "S", MAIN.w1, 44, 103, y, y + 2.6);
    glass(B.glass, "W", WING.u0, 12.5, 30, y, y + 2.6);
    glass(B.glass, "S", WING.w1, 2.5, 24, y, y + 2.2);
  }
  glass(B.glass, "W", RECV[0][0], 52, 62, 1.2, 4.2);
  // a bronze panel band at the top of the main block's north-west corner (renderings)
  box(B.bronze, 35.6, 38.4, 0.2, 10.7, -0.25, 0.1);

  // --- the bed tower ---
  box(B.dark, CORE.u0, CORE.u1, CORE.y0, BAR.y0 + 0.5, CORE.w0, CORE.w1, B.dark);
  box(B.metal, BAR.u0, BAR.u1, BAR.y0, BAR.roof, BAR.w0, BAR.w1, B.roof);
  parapet(B.metal, { u0: BAR.u0, u1: BAR.u1, w0: BAR.w0, w1: BAR.w1 }, BAR.roof, BAR.par);
  // north: one framed ribbon of glass, floor bands, irregular vertical fins; the frame rim proud of it
  glass(B.glass, "N", BAR.w0, 1.0, 85.4, 13.4, 24.4);
  for (const y of [FLOOR3[1], FLOOR3[2]]) box(B.metal, 1.0, 85.4, y - 0.35, y + 0.35, BAR.w0 - 0.25, BAR.w0 + 0.05);
  box(B.metal, -0.45, 1.0, BAR.y0 + 0.2, BAR.roof - 0.2, BAR.w0 - 0.7, BAR.w0 + 0.05);
  box(B.metal, 85.4, 86.85, BAR.y0 + 0.2, BAR.roof - 0.2, BAR.w0 - 0.7, BAR.w0 + 0.05);
  box(B.metal, -0.45, 86.85, 24.4, BAR.roof - 0.2, BAR.w0 - 0.7, BAR.w0 + 0.05);
  box(B.metal, -0.45, 86.85, BAR.y0 + 0.2, 13.4, BAR.w0 - 0.7, BAR.w0 + 0.05);
  const mull = [];
  for (let u = 2.5; u < 85; u += 1.5 + R() * 1.5) { const d = 0.2 + R() * 0.35; mull.push([u, 18.9, BAR.w0 - d / 2 + 0.05, 0.14, 11.0, d + 0.1]); }
  // south: patient-room ribbons with mullions every 2 m
  for (const y of FLOOR3) {
    glass(B.glass, "S", BAR.w1, 2.0, 85.0, y + 0.9, y + 3.3);
    for (let u = 4; u < 85; u += 4.1) mull.push([u, y + 2.1, BAR.w1 + 0.11, 0.12, 2.4, 0.22]);
  }
  // ends: punched windows
  for (const y of FLOOR3) for (const w of [13.5, 18.5, 24, 29]) {
    glass(B.glass, "W", BAR.u0, w - 0.9, w + 0.9, y + 0.9, y + 3.3);
    glass(B.glass, "E", BAR.u1, w - 0.9, w + 0.9, y + 0.9, y + 3.3);
  }
  // penthouse
  box(B.dark, PENT.u0, PENT.u1, BAR.roof - 0.1, PENT.y1, PENT.w0, PENT.w1, B.plant);

  // --- canopies ---
  if (canopies) {
    for (const c of CANOPIES) {
      prism(THREE, B.canopy, c.ring, c.y0, c.y1, { bottom: true });
      for (const [u, w] of c.cols) fins.push([u, (c.y0 + 0.1) / 2, w, 0.4, c.y0 + 0.1, 0.4]);
    }
  }

  // --- rooftop units on the podium roofs, off the tower (seeded) ---
  const units = [];
  if (rooftop) {
    for (let i = 0; i < 26; i++) {
      const u = MAIN.u0 + 3 + R() * (MAIN.u1 - MAIN.u0 - 6), w = 36 + R() * 25, su = 2 + R() * 3, sw = 1.6 + R() * 2.4, h = 1.2 + R() * 1.2;
      if (u < BAR.u1 + 3 && w < BAR.w1 + 3) continue;
      units.push([u, PODIUM.h - 0.1 + h / 2, w, su, h + 0.1, sw]);
    }
    for (let i = 0; i < 8; i++) units.push([90 + (i % 2) * 7, PODIUM.h + 0.6, 6 + Math.floor(i / 2) * 6.5, 4, 1.5, 3]);
    for (let i = 0; i < 6; i++) units.push([PENT.u0 - 6 - (i % 2) * 5, BAR.roof + 0.55, 15 + Math.floor(i / 2) * 5.5, 3, 1.3, 2.4]);
  }

  // --- landscaping ---
  let treeList = [];
  if (landscape) {
    for (const r of LAWNS) prism(THREE, B.lawn, r, 0, 0.06);
    const pond = [];
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, k = 1 + 0.12 * Math.sin(3 * a + 1); pond.push([POND.c[0] + Math.cos(a) * POND.rx * k, POND.c[1] + Math.sin(a) * POND.rz * k]); }
    prism(THREE, B.water, pond, 0, 0.15);
    prism(THREE, B.patio, PATIO, 0, 0.15);
    for (const r of PAVING) prism(THREE, B.paving, r, 0, 0.12);
    // the walking path: 3 m segments, each a quad slab, overlapping at the joints by sinking
    for (let i = 0; i < PATH.length - 1; i++) {
      const [a, b] = [PATH[i], PATH[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * 1.5, nz = (b[0] - a[0]) / l * 1.5;
      const ex = (b[0] - a[0]) / l * 0.8, ez = (b[1] - a[1]) / l * 0.8, y = i % 2 ? 0.15 : 0.21;
      prism(THREE, B.paving, [[a[0] - ex + nx, a[1] - ez + nz], [b[0] + ex + nx, b[1] + ez + nz], [b[0] + ex - nx, b[1] + ez - nz], [a[0] - ex - nx, a[1] - ez - nz]], 0, y);
    }
    treeList = trees();
  }

  // --- merge per material ---
  const counts = { triangles: 0, instances: 0, materials: 0 };
  const used = new Set();
  for (const [k, s] of Object.entries(B)) {
    if (!s.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
    const mesh = new THREE.Mesh(g, M[k]);
    mesh.name = `asw-${k}`;
    inner.add(mesh);
    counts.triangles += s.p.length / 9;
    used.add(M[k]);
  }
  // instanced parts: [u, y, w, sx, sy, sz] boxes
  const inst = (name, geo, material, list, place) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, material, list.length);
    im.name = `asw-${name}`;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    list.forEach((it, i) => { place(it, p, sc, q); m.compose(p, q, sc); im.setMatrixAt(i, m); });
    im.instanceMatrix.needsUpdate = true;
    inner.add(im);
    counts.triangles += (geo.index ? geo.index.count : geo.attributes.position.count) / 3 * list.length;
    counts.instances += list.length;
    used.add(material);
  };
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const placeBox = ([u, y, w, sx, sy, sz], p, sc) => { p.set(u + BX, y, w + BZ); sc.set(sx, sy, sz); };
  inst("fins", cube, M.dark, fins, placeBox);
  inst("mullions", cube, M.metal, mull, placeBox);
  inst("rooftop-units", cube, M.plant, units, placeBox);
  if (treeList.length) {
    const crown = new THREE.IcosahedronGeometry(1, 0), trunk = new THREE.CylinderGeometry(0.16, 0.22, 1, 5);
    trunk.translate(0, 0.5, 0);
    inst("tree-crowns", crown, M.crown, treeList, ([u, w, r, h], p, sc, q) => { p.set(u + BX, h - r * 0.9, w + BZ); sc.set(r, r * 1.05, r); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (u * 7 + w * 3) % 6.28); });
    inst("tree-trunks", trunk, M.trunk, treeList, ([u, w, r, h], p, sc, q) => { p.set(u + BX, 0, w + BZ); sc.set(1, h - r * 1.5, 1); q.identity(); });
  }
  counts.materials = used.size;

  const group = new THREE.Group();
  group.name = "advocate-south-works-hospital";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// The parcel (OSM way 1527332343), one ring of [x, z] local metres round origin: clears the city layer's buildings
// and trees
export function advocateSouthWorksHospitalSite(origin = ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE) {
  const [ox, oz] = shift(origin);
  return PARCEL.map(ll).map(([x, z]) => [x + ox, z + oz]);
}

// The building's ground-floor outline (west wing, main block, receiving wing; the tower overhangs them by under 1 m)
// and, with `canopies`, the four canopies, for the Development Map's `replaces`: flat closed rings
// [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints(). x east, z south.
// OSM has no building here yet (only the construction site).
export function advocateSouthWorksHospitalBuildingFootprints(origin = ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE, { canopies = true } = {}) {
  const [ox, oz] = shift(origin);
  const rect = ({ u0, u1, w0, w1 }) => [[u0, w0], [u1, w0], [u1, w1], [u0, w1]];
  const rings = [rect(WING), rect(MAIN), RECV, rect(BAR)];
  if (canopies) for (const c of CANOPIES) rings.push(c.ring);
  return rings.map((r) => [...r, r[0]].flatMap(([u, w]) => [u + BX + ox, w + BZ + oz]));
}
