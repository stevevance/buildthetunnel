/*
 * Chicago City Hall-County Building (121 N. LaSalle St. and 118 N. Clark St., the Loop; Holabird & Roche, 1907-1911),
 * the whole block bounded by Randolph St (north), Clark St (east), Washington St (south) and LaSalle St (west). City
 * Hall is the LaSalle half, the Cook County Building the Clark half, joined as one 11-storey neoclassical block of
 * light granite and limestone with colossal Corinthian columns on all four street faces. Made for Chicago Cityscape's
 * Real-Time Development Map; standalone, not in the film. The block north, across Randolph, is model-library/thompson-center/thompson-center.js.
 *
 * Coordinates: local metres, x east, y up, z south, about CITY_HALL_CENTRE (the centre of the OSM footprints); correct
 * for any origin. y = 0 is street grade, 180.81 m NAVD88 (2022 Cook County LiDAR bare earth on the four streets,
 * 180.69-181.06). The street grid here is turned 1.1 degrees from the local axes; the model is built in a "block
 * frame" (u along Randolph, eastward; w along LaSalle, southward) and turned to fit.
 *
 * MEASURED
 *   - Outer walls, 2022 Cook County LiDAR (ISGS DSM; edges fitted where the surface crosses 30 m, every 4 m along each
 *     face; model-library/city-hall/refs/lidar-grid.csv, lidar-heights.png): LaSalle face u = -46.1, Clark face u = 47.3, Randolph
 *     face w = -56.3, Washington face w = 55.6 (93.4 m by 111.9 m), turned 1.1 degrees (fitted slopes 0.014-0.025).
 *     OSM ways 108240964 (City Hall) and 108240968 (Cook County Building) agree within about 2 m.
 *   - Heights above street grade (LiDAR DSM minus 180.81): County roof 61.8 (median), City Hall roof 62.7 (median,
 *     on the green roof's plants); raised attic blocks round the courts 66.7; a penthouse on the County side 73.5
 *     (90th percentile 74.2); light-court floors 10.2 m on the City Hall side and 6.7 m on the County side.
 *   - Light courts: two, north and south, each running through both halves; outlines from the OSM rings (inner
 *     notches), checked against the LiDAR to within 2-3 m.
 *   - Curbs: from OSM sidewalk ways (1059356376, 1059356379, 1059356393, 1191288311) and crossings (1176352896,
 *     1059356383, 1191288326, 1059356389): LaSalle u = -53.5, Clark u = 52.0, Randolph w = -64.5, Washington w = 62.8.
 * ASSUMED (from the Commons photos in model-library/city-hall/refs/; see SOURCES.md)
 *   - Colossal order: columns 22.9 m (75 ft, the brief) from 20.5 to 43.4 m, 2.3 m across, fluted, Corinthian
 *     capitals; 16 on each long face (LaSalle, Clark) and 13 on each short face (Randolph, Washington), between corner
 *     pavilions 8.6 m wide; bays about 6.3 m; the wall behind the columns set back 2.8 m.
 *   - Base 0-20.5 m (a tall ground floor and three storeys) in grey granite; belt course at 20.5; entablature
 *     43.4-48.2 m; two attic storeys 48.2-59.0; the main cornice 59.0-61.7 with modillions, overhanging 1.8 m;
 *     roof deck at 61.7 and parapet to 62.6. Window per bay per floor: four in the base, five behind the columns, two
 *     in the attic. Three bronze entrance bays at the centre of the LaSalle and Clark faces.
 *   - Green roof (City Hall half only, 2001): planted beds 0.5-1.2 m deep in a grid with gravel paths between.
 *   - Flags (option `flags`, 2026-12-23): the U.S., Illinois and Cook County, south to north, on angled poles over the
 *     County Building's three Clark St doors (order from OSM nodes 9337890806, 9337890805 and 9337890807; look from
 *     wm-1.jpg). Their height (7.3 m at the wall), length (4.2 m) and angle (35 degrees) are assumed from that photo.
 *   - Sidewalks 0.15 m high with granite curbs; eight lamp posts per long face, six per short face.
 *
 * Sources: model-library/city-hall/city-hall.md. Counts are on the group as userData.counts (and in the city-hall.json
 * sidecar): 30,530 triangles (2,241 instances: 58 columns as shafts and capitals, 1,653 windows, 6 entrance bays,
 * 410 modillions, 28 lamp posts and globes), 14 materials, seven canvas textures of at most 512 px.
 */
import { angledFlags } from "../_lib/flags.js";

export const CITY_HALL_CENTRE = [-87.631668, 41.883847];

// The block frame: u east along Randolph, w south along LaSalle, metres from CITY_HALL_CENTRE; turned THETA about y.
const THETA = 0.0192;                                            // 1.1 degrees, measured (LiDAR wall fits)
const FACE = { u0: -46.1, u1: 47.3, w0: -56.3, w1: 55.6 };      // outer walls, measured
const CURB = { u0: -53.5, u1: 52.0, w0: -64.5, w1: 62.8 };      // curbs, measured from OSM sidewalks
const Y = {                                                      // heights above street grade
  courtCC: 6.7, courtCH: 10.2,                                   // measured
  base: 20.5, colTop: 43.4, entab: 48.2, attic: 59.0,            // assumed
  roof: 61.7, parapet: 62.6, attics: 66.7, penthouse: 73.5,      // roof measured; parapet assumed; attics measured
};
const RECESS = 2.8, PAV = 8.6, COL_R = 1.15;                     // assumed

// The two light courts (block frame), each running through both halves; from the OSM rings.
const COURTS = [
  [[-27.5, -28.3], [27.9, -28.3], [27.9, -16.4], [22.7, -16.4], [22.7, -8.6], [13.9, -8.6], [13.9, -11.6], [-9.7, -11.6],
    [-9.7, -8.0], [-21.4, -8.0], [-21.4, -21.0], [-27.5, -21.0]],
  [[-26.8, 28.6], [29.0, 28.6], [29.0, 14.8], [23.9, 14.8], [23.9, 16.7], [14.9, 16.7], [14.9, 7.7], [12.7, 7.7],
    [12.7, 11.2], [-9.9, 11.2], [-9.9, 8.0], [-20.6, 8.0], [-20.6, 21.9], [-26.8, 21.9]],
];
// Raised attic blocks on the roof, [u0, u1, w0, w1, top], measured from the LiDAR (66.7 m; the penthouse 73.5 m)
const ATTICS = [
  [-30, -21.7, -20, 20, Y.attics], [-21.7, -4, -7.5, 7.5, Y.attics], [29.3, 37, -20, 20, Y.attics],
  [10, 29.3, -7.5, 7.5, Y.attics], [-14, 6, -43, -31, Y.attics], [-14, 12, 31, 43, Y.attics], [12, 28, -5, 5, Y.penthouse],
];

const K_LON = 111320 * Math.cos(CITY_HALL_CENTRE[1] * Math.PI / 180), K_LAT = 111070;
const toLocal = ([u, w]) => [u * Math.cos(THETA) + w * Math.sin(THETA), -u * Math.sin(THETA) + w * Math.cos(THETA)];
const toLonLat = (uw) => { const [x, z] = toLocal(uw); return [CITY_HALL_CENTRE[0] + x / K_LON, CITY_HALL_CENTRE[1] - z / K_LAT]; };
const rect = ({ u0, u1, w0, w1 }) => [[u0, w0], [u1, w0], [u1, w1], [u0, w1]];

// Curb to curb, [west, south, east, north]
export const CITY_HALL_BBOX = (() => {
  const ll = rect(CURB).map(toLonLat), r = (v) => +v.toFixed(6);
  return [r(Math.min(...ll.map((p) => p[0]))), r(Math.min(...ll.map((p) => p[1]))), r(Math.max(...ll.map((p) => p[0]))),
    r(Math.max(...ll.map((p) => p[1])))];
})();

// Where CITY_HALL_CENTRE sits in local metres about origin
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(CITY_HALL_CENTRE[0] - origin[0]) * k, (origin[1] - CITY_HALL_CENTRE[1]) * 111070];
}

// Seeded random numbers (mulberry32), so every build is the same
function rng(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Point in polygon (ray casting), for the court windows and the green roof's beds
function inside([u, w], poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ui, wi] = poly[i], [uj, wj] = poly[j];
    if ((wi > w) !== (wj > w) && u < (uj - ui) * (w - wi) / (wj - wi) + ui) c = !c;
  }
  return c;
}

// Clip a polygon to one side of the line u = 0 (side -1 keeps u <= 0): Sutherland-Hodgman, one edge
function clipU(poly, side) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], ina = a[0] * side >= 0, inb = b[0] * side >= 0;
    if (ina) out.push(a);
    if (ina !== inb) { const t = a[0] / (a[0] - b[0]); out.push([0, a[1] + t * (b[1] - a[1])]); }
  }
  return out;
}

export function buildCityHall({ THREE, origin = CITY_HALL_CENTRE, greenRoof = true, sidewalks = true, lamps = true, flags = true } = {}) {
  const R = rng(1911);

  // Canvas textures (at most 512 px), painted from the seed
  function canvasTex(w, h, paint, rx = 1, ry = 1) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); paint(g, w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const speckle = (g, w, h, n, cols) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(R() * cols.length)];
    g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); } };
  // Ashlar: courses of blocks, staggered; the texture tile covers 6 m (world UVs below)
  const ashlar = (base, joint, courses, blocks, speck) => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, 5000, speck);
    g.fillStyle = joint; const ch = h / courses;
    for (let r = 0; r < courses; r++) {
      g.fillRect(0, r * ch, w, 2);
      const bw = w / blocks, off = (r % 2) * bw / 2;
      for (let b = 0; b <= blocks; b++) g.fillRect((b * bw + off) % w, r * ch, 2, ch);
    }
  });
  const texGranite = ashlar("#c4c1ba", "#8f8b84", 7, 4, ["#b5b2ab", "#d2cfc8", "#a9a69f"]);
  const texStone = ashlar("#d8d3c6", "#b2ab9c", 8, 4, ["#cdc7b9", "#e2ddd1", "#c6bfb0"]);
  const texFlutes = canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = "#d9d4c7"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 24; i++) { const x = i * w / 24; const gr = g.createLinearGradient(x, 0, x + w / 24, 0);
      gr.addColorStop(0, "#c2bcae"); gr.addColorStop(0.5, "#e4e0d5"); gr.addColorStop(1, "#bdb6a7"); g.fillStyle = gr;
      g.fillRect(x + 1, 0, w / 24 - 2, h); }
  });
  const texWindow = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = "#5e605c"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#2a3137";
    for (const [x0, x1] of [[10, 62], [66, 118]]) for (const [y0, y1] of [[10, 38], [42, 118]]) g.fillRect(x0, y0, x1 - x0, y1 - y0);
    g.fillStyle = "#3b444b"; g.fillRect(14, 46, 20, 68); g.fillRect(70, 46, 20, 68);
  });
  const texRoof = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#9c9a95"; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 4000, ["#8d8b86", "#aaa8a2", "#94918b"]); });
  const texPlants = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#5d7a3c"; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 9000, ["#4b6a2e", "#6f8d45", "#7f9a52", "#3f5a28", "#8a8a3e"]);
    speckle(g, w, h, 500, ["#c9a03a", "#b5574a", "#c8c2d8", "#e0c060"]); });
  const texWalk = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#b9b6ae"; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 3000, ["#adaaa2", "#c4c1ba"]); g.fillStyle = "#97948d";
    for (let i = 0; i < 4; i++) { g.fillRect(i * w / 4, 0, 2, h); g.fillRect(0, i * h / 4, w, 2); } });

  // One material per look, shared (matte: roughness >= 0.5, metalness <= 0.2)
  const M = (name, color, map, extra = {}) => new THREE.MeshStandardMaterial({ name, color, map: map || null,
    roughness: 0.85, metalness: 0, ...extra });
  const mat = {
    granite: M("ch-granite", 0xffffff, texGranite),
    stone: M("ch-limestone", 0xffffff, texStone),
    trim: M("ch-trim-stone", 0xe2ddd1),
    shaft: M("ch-column-shaft", 0xffffff, texFlutes),
    glass: M("ch-window", 0xffffff, texWindow, { roughness: 0.55, metalness: 0.1 }),
    door: M("ch-bronze-door", 0x5a4630, null, { roughness: 0.6, metalness: 0.2 }),
    roof: M("ch-roof", 0xffffff, texRoof, { roughness: 0.95 }),
    attic: M("ch-attic-stone", 0xc9c3b6),
    plants: M("ch-green-roof", 0xffffff, texPlants, { roughness: 1 }),
    court: M("ch-court-roof", 0x8b9399, null, { roughness: 0.6, metalness: 0.1 }),
    walk: M("ch-sidewalk", 0xffffff, texWalk, { roughness: 0.95 }),
    curb: M("ch-curb", 0xa7a49d, null, { roughness: 0.9 }),
    metal: M("ch-lamp-metal", 0x2a2c2c, null, { roughness: 0.6, metalness: 0.2 }),
    globe: M("ch-lamp-globe", 0xf3efe2, null, { roughness: 0.5, emissive: 0x332e22 }),
  };

  // Geometry buckets, one merged mesh per material at the end
  const buckets = {};
  const add = (key, geom) => { (buckets[key] ||= []).push(geom.index ? geom.toNonIndexed() : geom); };
  // A box by its block-frame extents (u0..u1, y0..y1, w0..w1)
  const box = (key, u0, u1, y0, y1, w0, w1) => {
    if (u1 - u0 < 1e-3 || y1 - y0 < 1e-3 || w1 - w0 < 1e-3) return;
    const g = new THREE.BoxGeometry(u1 - u0, y1 - y0, w1 - w0); g.translate((u0 + u1) / 2, (y0 + y1) / 2, (w0 + w1) / 2);
    add(key, g);
  };
  // A ring of four boxes round the face rectangle, from inset `inn` (inside the face) to `out` (outside it)
  const ring = (key, y0, y1, out, inn = 0) => {
    const { u0, u1, w0, w1 } = FACE;
    box(key, u0 - out, u1 + out, y0, y1, w0 - out, w0 + inn);
    box(key, u0 - out, u1 + out, y0, y1, w1 - inn, w1 + out);
    box(key, u0 - out, u0 + inn, y0, y1, w0 + inn, w1 - inn);
    box(key, u1 - inn, u1 + out, y0, y1, w0 + inn, w1 - inn);
  };
  // An extruded polygon (block frame, [u, w] points; holes optional) from y0 to y1; caps to one bucket, sides to another
  // Winding is set here, not left to ExtrudeGeometry: it reverses the holes only when it reverses the outline, so a
  // clockwise outline (as (u, -w) makes of rect()) with clockwise holes gave court walls facing into the solid.
  const prism = (capKey, sideKey, poly, holes, y0, y1) => {
    const ring = (pts, cw) => { const v = pts.map(([u, w]) => new THREE.Vector2(u, -w));
      return THREE.ShapeUtils.isClockWise(v) === cw ? v : v.reverse(); };
    const s = new THREE.Shape(ring(poly, false));                    // outline counter-clockwise, holes clockwise
    for (const h of holes) s.holes.push(new THREE.Path(ring(h, true)));
    const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);                 // shape (u, -w) -> (u, y, w)
    const ng = g.toNonIndexed(), pos = ng.attributes.position, caps = [], sides = [];
    for (let i = 0; i < pos.count; i += 3) {
      const ys = [pos.getY(i), pos.getY(i + 1), pos.getY(i + 2)];
      (Math.abs(ys[0] - ys[1]) < 1e-4 && Math.abs(ys[1] - ys[2]) < 1e-4 ? caps : sides).push(i);
    }
    for (const [key, list] of [[capKey, caps], [sideKey, sides]]) {
      const arr = new Float32Array(list.length * 9);
      list.forEach((i, n) => { for (let k = 0; k < 3; k++) { arr[n * 9 + k * 3] = pos.getX(i + k); arr[n * 9 + k * 3 + 1] = pos.getY(i + k);
        arr[n * 9 + k * 3 + 2] = pos.getZ(i + k); } });
      const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.BufferAttribute(arr, 3)); b.computeVertexNormals();
      b.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(list.length * 6), 2)); add(key, b);
    }
  };

  // ---- The building mass ----
  const outer = rect(FACE), inset = rect({ u0: FACE.u0 + RECESS, u1: FACE.u1 - RECESS, w0: FACE.w0 + RECESS, w1: FACE.w1 - RECESS });
  box("granite", FACE.u0, FACE.u1, 0.08, Y.courtCC, FACE.w0, FACE.w1);                  // the podium under the courts (8 cm up, in the sidewalk)
  for (const c of COURTS) prism("court", "stone", clipU(c, -1), [], Y.courtCC - 0.3, Y.courtCH); // City Hall's higher court floors
  prism("roof", "stone", inset, COURTS, Y.courtCC - 0.3, Y.roof);   // starts inside the podium: one surface per plane                              // the body, round the courts
  ring("granite", Y.courtCC, Y.base - 0.3, 0, RECESS);                                   // the base, ending inside the belt
  ring("stone", Y.colTop, Y.roof, 0, RECESS);                                            // entablature and attic storeys
  for (const [cu, cw] of [[FACE.u0, FACE.w0], [FACE.u1 - PAV, FACE.w0], [FACE.u0, FACE.w1 - PAV], [FACE.u1 - PAV, FACE.w1 - PAV]])
    box("stone", cu, cu + PAV, Y.base + 0.3, Y.colTop, cw, cw + PAV);                          // corner pavilions
  // Mouldings: plinth, belt course, column stylobate, entablature cornice, main cornice and parapet
  ring("granite", 0.08, 1.2, 0.35);
  ring("trim", Y.base - 0.9, Y.base + 0.2, 0.5);
  ring("trim", Y.base, Y.base + 0.6, 0.1, RECESS);                                       // the stylobate behind the columns
  ring("trim", Y.colTop, Y.colTop + 0.25, 0.2);
  ring("trim", Y.entab - 1.4, Y.entab - 0.7, 0.6);
  ring("trim", Y.entab - 0.7, Y.entab, 1.0);
  ring("trim", Y.attic, Y.attic + 0.9, 0.6);
  ring("trim", Y.attic + 1.4, Y.roof - 0.2, 1.8);                                // corona, over the modillions
  ring("trim", Y.roof - 0.2, Y.roof, 1.2);
  ring("stone", Y.roof - 0.3, Y.parapet, 0, 0.5);
  for (const [u0, u1, w0, w1, top] of ATTICS) box("attic", u0, u1, Y.roof - 0.3, top, w0, w1);  // the raised attics, penthouse

  // ---- Faces: slots for windows and columns ----
  // Each face: start point, direction along it, outward normal, length. Slots: two pavilions, then the bays.
  const faces = [
    { name: "randolph", p: [FACE.u0, FACE.w0], d: [1, 0], n: [0, -1], L: FACE.u1 - FACE.u0 },
    { name: "clark", p: [FACE.u1, FACE.w0], d: [0, 1], n: [1, 0], L: FACE.w1 - FACE.w0 },
    { name: "washington", p: [FACE.u1, FACE.w1], d: [-1, 0], n: [0, 1], L: FACE.u1 - FACE.u0 },
    { name: "lasalle", p: [FACE.u0, FACE.w1], d: [0, -1], n: [-1, 0], L: FACE.w1 - FACE.w0 },
  ];
  const winBase = [], winCourt = [], doors = [], cols = [], lampsAt = [], modillions = [];
  const place = (list, face, s, y, depth, w, h) => list.push({ u: face.p[0] + face.d[0] * s + face.n[0] * depth,
    w: face.p[1] + face.d[1] * s + face.n[1] * depth, y, rot: Math.atan2(face.n[0], face.n[1]), sw: w, sh: h });
  for (const f of faces) {
    const span = f.L - 2 * PAV, nb = Math.round(span / 6.3), bw = span / nb;
    const bays = Array.from({ length: nb }, (_, i) => PAV + bw * (i + 0.5)), pavs = [PAV / 2, f.L - PAV / 2];
    const entrance = (f.name === "lasalle" || f.name === "clark") ? [Math.floor(nb / 2) - 1, Math.floor(nb / 2), Math.floor(nb / 2) + 1] : [];
    for (const [i, s] of [...bays.entries()]) {
      if (entrance.includes(i)) place(doors, f, s, 3.4, 0.04, 3.2, 5.6); else place(winBase, f, s, 3.6, 0.04, 3.0, 4.6);
      for (let k = 0; k < 3; k++) place(winBase, f, s, 9.2 + k * 3.9, 0.04, 2.6, 2.6);
      for (let k = 0; k < 5; k++) place(winBase, f, s, 22.9 + k * 4.1, 0.04 - RECESS, 3.6, 3.0);
    }
    for (const s of pavs) {
      place(winBase, f, s, 3.6, 0.04, 3.0, 4.6);
      for (let k = 0; k < 3; k++) place(winBase, f, s, 9.2 + k * 3.9, 0.04, 2.6, 2.6);
      for (let k = 0; k < 5; k++) place(winBase, f, s, 22.9 + k * 4.1, 0.04, 2.2, 2.8);
    }
    for (const s of [...bays, ...pavs]) for (let k = 0; k < 2; k++) place(winBase, f, s, 50.8 + k * 4.4, 0.04, 2.8, 2.6);
    for (let i = 0; i <= nb; i++) place(cols, f, PAV + bw * i, Y.base + 0.5, COL_R - RECESS + 0.15 + 0.0, 0, 0);
    // Modillions every 1.0 m under the main cornice; lamps along the curb
    for (let s = 0.6; s < f.L; s += 1.0) place(modillions, f, s, Y.attic + 0.85, 0.9, 0, 0);
    const curbOff = { randolph: FACE.w0 - CURB.w0, washington: CURB.w1 - FACE.w1, lasalle: FACE.u0 - CURB.u0, clark: CURB.u1 - FACE.u1 }[f.name];
    const nl = f.L > 100 ? 8 : 6;
    for (let i = 0; i < nl; i++) place(lampsAt, f, f.L * (i + 0.5) / nl, 0.1, curbOff - 0.8, 0, 0);
  }
  // Court windows: along each court wall, every 3.3 m, one per floor from the court floor up to the attic
  for (const c of COURTS) for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 2.6) continue;
    const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let n = [-d[1], d[0]];
    const mid = [(a[0] + b[0]) / 2 + n[0] * 0.5, (a[1] + b[1]) / 2 + n[1] * 0.5]; if (!inside(mid, c)) n = [-n[0], -n[1]];
    const m = Math.max(1, Math.floor(L / 3.3));
    for (let j = 0; j < m; j++) {
      const s = L * (j + 0.5) / m, u = a[0] + d[0] * s, w = a[1] + d[1] * s, floor = u < 0 ? Y.courtCH : Y.courtCC;
      for (let y = floor + 1.2; y < Y.attic - 2; y += 4.2)
        winCourt.push({ u: u + n[0] * 0.04, w: w + n[1] * 0.04, y, rot: Math.atan2(n[0], n[1]), sw: 1.8, sh: 2.6 });
    }
  }

  // ---- Green roof (City Hall half): planted beds on a grid with gravel paths, clear of courts and attics ----
  if (greenRoof) {
    const clear = (u0, u1, w0, w1) => {
      for (const [a0, a1, b0, b1] of ATTICS) if (u1 > a0 - 1 && u0 < a1 + 1 && w1 > b0 - 1 && w0 < b1 + 1) return false;
      for (const c of COURTS) { const us = c.map((p) => p[0]), ws = c.map((p) => p[1]);
        for (const p of [[u0, w0], [u1, w0], [u0, w1], [u1, w1], [(u0 + u1) / 2, (w0 + w1) / 2]])
          if (p[0] > Math.min(...us) - 1.2 && p[0] < Math.max(...us) + 1.2 && p[1] > Math.min(...ws) - 1.2 && p[1] < Math.max(...ws) + 1.2 &&
            (inside(p, c) || inside([p[0] + 1.2, p[1]], c) || inside([p[0] - 1.2, p[1]], c) || inside([p[0], p[1] + 1.2], c) || inside([p[0], p[1] - 1.2], c))) return false; }
      return true;
    };
    // Cells 7.0 by 5.6 m with 0.9 m paths; each bed split into two of seeded depth, so the planting reads as mounds
    for (let u = FACE.u0 + 1.8; u + 6.1 < -1.0; u += 7.0) for (let w = FACE.w0 + 1.8; w + 4.7 < FACE.w1 - 1.8; w += 5.6) {
      if (!clear(u, u + 6.1, w, w + 4.7)) continue;
      const cut = u + 2.0 + R() * 2.1;
      box("plants", u, cut, Y.roof - 0.1, Y.roof + 0.5 + R() * 0.7, w, w + 4.7);
      box("plants", cut, u + 6.1, Y.roof - 0.1, Y.roof + 0.5 + R() * 0.7, w, w + 4.7);
    }
  }

  // ---- Sidewalks and curbs ----
  if (sidewalks) {
    const { u0, u1, w0, w1 } = CURB;                                 // four strips, curb to wall; none under the building
    const e = 0.2;                                                   // the walk runs 20 cm under the granite plinth
    box("walk", u0 + 0.3, u1 - 0.3, 0, 0.15, w0 + 0.3, FACE.w0 + e); box("walk", u0 + 0.3, u1 - 0.3, 0, 0.15, FACE.w1 - e, w1 - 0.3);
    box("walk", u0 + 0.3, FACE.u0 + e, 0, 0.15, FACE.w0 + e, FACE.w1 - e); box("walk", FACE.u1 - e, u1 - 0.3, 0, 0.15, FACE.w0 + e, FACE.w1 - e);
    box("curb", u0, u1, 0, 0.16, w0, w0 + 0.3); box("curb", u0, u1, 0, 0.16, w1 - 0.3, w1);
    box("curb", u0, u0 + 0.3, 0, 0.16, w0 + 0.3, w1 - 0.3); box("curb", u1 - 0.3, u1, 0, 0.16, w0 + 0.3, w1 - 0.3);
  }

  // World-scaled UVs for the merged static geometry (block frame): tops by (u, w), walls by (along, y); 6 m per tile
  const worldUV = (g, tile) => {
    const p = g.attributes.position, nrm = g.attributes.normal, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      const nx = Math.abs(nrm.getX(i)), ny = Math.abs(nrm.getY(i)), nz = Math.abs(nrm.getZ(i));
      const [a, b] = ny > 0.7 ? [p.getX(i), p.getZ(i)] : nx > nz ? [p.getZ(i), p.getY(i)] : [p.getX(i), p.getY(i)];
      uv[i * 2] = a / tile; uv[i * 2 + 1] = b / tile;
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  };
  const merge = (list) => {
    let n = 0; for (const g of list) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
    for (const g of list) { if (!g.attributes.normal) g.computeVertexNormals();
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
    const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    m.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); return m;
  };
  const TILE = { granite: 6, stone: 6, roof: 8, plants: 5, walk: 6 };

  const inner = new THREE.Group(); inner.name = "city-hall-block-frame"; inner.rotation.y = THETA;
  for (const [key, list] of Object.entries(buckets)) {
    const g = merge(list); worldUV(g, TILE[key] || 6);
    const mesh = new THREE.Mesh(g, mat[key]); mesh.name = `city-hall-${key}`; inner.add(mesh);
  }

  // ---- Instanced parts ----
  const dummy = new THREE.Object3D();
  const instanced = (name, geom, material, list, setup) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geom, material, list.length); im.name = name;
    list.forEach((it, i) => { setup(it); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); inner.add(im);
  };
  const unitPlane = new THREE.PlaneGeometry(1, 1); unitPlane.translate(0, 0.5, 0);
  const winSetup = (it) => { dummy.position.set(it.u, it.y, it.w); dummy.rotation.set(0, it.rot, 0); dummy.scale.set(it.sw, it.sh, 1); };
  instanced("city-hall-windows", unitPlane, mat.glass, [...winBase, ...winCourt], winSetup);
  instanced("city-hall-doors", unitPlane, mat.door, doors, winSetup);

  // Columns: fluted shafts, and the plain parts (plinth, base, Corinthian capital and abacus) in trim stone
  const H = Y.colTop + 0.2 - (Y.base + 0.5);                       // 22.6 m: from 10 cm inside the stylobate to 20 cm inside the entablature
  const shaft = new THREE.CylinderGeometry(COL_R * 0.88, COL_R, H - 3.8, 24, 1, true); shaft.translate(0, 1.4 + (H - 3.8) / 2, 0);
  const parts = [
    (() => { const g = new THREE.BoxGeometry(COL_R * 2.5, 0.8, COL_R * 2.5); g.translate(0, 0.4, 0); return g; })(),       // plinth
    (() => { const g = new THREE.CylinderGeometry(COL_R * 1.05, COL_R * 1.15, 0.6, 24); g.translate(0, 1.1, 0); return g; })(), // torus
    (() => { const g = new THREE.CylinderGeometry(COL_R * 1.3, COL_R * 0.9, 1.9, 24, 1, true); g.translate(0, H - 1.45, 0); return g; })(), // bell
    (() => { const g = new THREE.CylinderGeometry(COL_R * 1.15, COL_R * 1.15, 0.5, 24, 1, true); g.translate(0, H - 1.9, 0); return g; })(), // leaves
    (() => { const g = new THREE.BoxGeometry(COL_R * 2.7, 0.5, COL_R * 2.7); g.translate(0, H - 0.25, 0); return g; })(),  // abacus
  ].map((g) => g.toNonIndexed());
  const plain = merge(parts); plain.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(plain.attributes.position.count * 2), 2));
  const colSetup = (it) => { dummy.position.set(it.u, it.y, it.w); dummy.rotation.set(0, it.rot, 0); dummy.scale.set(1, 1, 1); };
  instanced("city-hall-column-shafts", shaft, mat.shaft, cols, colSetup);
  instanced("city-hall-column-capitals", plain, mat.trim, cols, colSetup);
  const mod = new THREE.BoxGeometry(0.45, 0.6, 1.6); mod.translate(0, 0.3, 0);
  instanced("city-hall-modillions", mod, mat.trim, modillions, colSetup);

  if (lamps) {
    const post = merge([new THREE.CylinderGeometry(0.09, 0.14, 4.2, 8).translate(0, 2.1, 0).toNonIndexed(),
      new THREE.CylinderGeometry(0.22, 0.26, 0.6, 8).translate(0, 0.3, 0).toNonIndexed()]);
    instanced("city-hall-lamp-posts", post, mat.metal, lampsAt, colSetup);
    const globe = new THREE.SphereGeometry(0.28, 10, 6); globe.translate(0, 4.45, 0);
    instanced("city-hall-lamp-globes", globe, mat.globe, lampsAt, colSetup);
  }

  // ---- The County Building's flags, over its three doors on Clark St (w grows southward) ----
  if (flags) {
    const mid = (FACE.w0 + FACE.w1) / 2, bay = (FACE.w1 - FACE.w0 - 2 * PAV) / Math.round((FACE.w1 - FACE.w0 - 2 * PAV) / 6.3);
    inner.add(angledFlags({ THREE, name: "city-hall-flags", length: 4.2, angle: 35,
      poles: [["us", 1], ["illinois", 0], ["cook", -1]].map(([flag, k]) => ({ at: [FACE.u1, 7.3, mid + k * bay], n: [1, 0], flag })) }));
  }

  // ---- The group, placed for origin, with counts ----
  const group = new THREE.Group(); group.name = "city-hall"; group.add(inner);
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  let tris = 0, inst = 0; const mats = new Set();
  group.traverse((o) => { if (!o.isMesh) return; const g = o.geometry, n = o.isInstancedMesh ? o.count : 1;
    if (o.isInstancedMesh) inst += o.count; tris += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(o.material); });
  group.userData.counts = { triangles: Math.round(tris), materials: mats.size, instances: inst };
  group.userData.groundNAVD88 = 180.81;
  return group;
}

// The block from curb to curb (building and sidewalks), one ring of [x, z] local metres round origin: clears the city
// layer's buildings and trees
export function cityHallSite(origin = CITY_HALL_CENTRE) {
  const [ox, oz] = shift(origin);
  return rect(CURB).map((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
}

// The building's footprint (the outer walls; the light courts are not holes here) for the Development Map's
// `replaces`, so it can hide the basemap's own extrusion: flat closed rings [x, z, x, z, ...] of local metres round
// origin, the same form as lakeShore400BuildingFootprints().
export function cityHallBuildingFootprints(origin = CITY_HALL_CENTRE) {
  const [ox, oz] = shift(origin), r = rect(FACE);
  return [[...r, r[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; })];
}
