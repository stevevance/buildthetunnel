/*
 * Centrio's district cooling plant no. 2, 400 S. Franklin St., Chicago, between Wacker Dr. and Franklin St. just north of
 * Ida B. Wells Dr. (built for Unicom Thermal; later Thermal Chicago, Enwave and Centrio; architect Eckenhoff Saunders
 * Architects). It makes ice at night and sends chilled water to Loop buildings. An existing building, as it stands. Made
 * for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 *
 * Drawn: the concrete base with its buttressed bays (four south, four north, three east); the green glass west end, round on
 * the south-west and running out to a point on the north-west; the galvanized screen that leans out over the base, with its
 * X-braced trusses, perforated panels and louvers; the condensers on the roof as they stood in 2025 (five
 * old ones on the north; three new ones, five capped pipes and an empty place on the south), the pipes and the bracing in
 * the open round end; the tree and shrubs on the south (option `landscape`).
 *
 * NOT DRAWN: the owner's sign on the south wall (Enwave's in the photos; not known what is there under Centrio), the parking
 * lot on the north, the dog run and the streets, the fences, people and cars.
 *
 * Coordinates: local metres, x east, y up, z south, about CENTRIO_PLANT_2_CENTRE; correct for any origin. y = 0 is the ground
 * at the building, 180.7 m NAVD88 (Franklin St. 180.65, the lot on the north 180.8, the south yard 180.5; lower Franklin St.,
 * 40 m south-east, is 179.3). Built in the building's frame, turned 0.66 degrees: x = u cos + w sin, z = -u sin + w cos.
 *
 * MEASURED (USGS Cook County LiDAR, flown April-May 2017, about 30 points a square metre; refs/lidar-elevations.png)
 *   - Walls to 0.1 m: base rim 12.45 m, north wall w -13.35, south wall w 16.45, east wall u 36.15; the round end's radius
 *     14.2 m (glass) and 14.9 m (screen); the wedge's point at u -41. OSM way 148788179 agrees within about 1.5 m.
 *   - Bays: joints every 8.75 m from u 0.5; east bays 9.3 m; panels to 9.3 m, set back 0.35 m and sloping.
 *   - Glass bands every 1.24 m from 2.7 m; screen panels 16.4-20.0 m, leaning out 0.8 m; top beam 20.05-20.7 m; the beam with
 *     oval holes at 15.7-16.1 m; the trusses' joints and crossings; the decks at 14.5 and 15.9 m.
 *   - The old condensers: 7.9 x 11.4 m, box to 20.2 m, hoods to 22.6 m.
 * FROM THE AERIAL (Cook County, 2025, shifted 0.3-0.5 m to sit on the LiDAR): which condensers stand there; the new ones' places,
 *   footprint (8.6 x 7.3 m) and fans; the capped pipes; the roof hatch; the tree and shrubs.
 * FROM PHOTOS (Wikimedia Commons, in centrio-plant-2.md): materials and colours, holes, louvers, the blue stripe (January 2020);
 *   the round end's pipes and bracing (March 2020); the newer condensers (September 2021).
 * FROM THE 2022 LIDAR (Illinois State Geological Survey, refs/condenser-heights.py): the new condensers' tops, 22.4 m, and their fan
 *   cowls, about 23 m; the capped pipes, 1.2 m; the deck, 15.9 m.
 * ASSUMED: the new condensers' guardrail height and north side (like the south); the number of trusses round the end; the
 *   exact pattern in the pale band.
 *
 * Tier S: 9,489 triangles, 15 materials. Options: `landscape`, `rooftop` (both on).
 */
export const CENTRIO_PLANT_2_CENTRE = [-87.635746, 41.876266];
// [west, south, east, north]
export const CENTRIO_PLANT_2_BBOX = [-87.636256, 41.875998, -87.635294, 41.876396];

const [LON0, LAT0] = CENTRIO_PLANT_2_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (0.66 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

const N = -13.35, S = 16.45, E = 36.15, RIM = 12.45;
const GLASS_END = -8.3; // the glass stops here, north and south
const PIERS_S = [0.5, 9.3, 18.05, 26.75, 35.5], PIERS_E = [-12.7, -3.6, 6.0, 15.4];
const C = [-16, 1.55]; // centre of the screen's round end
const arc = (cx, cw, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cw + r * Math.sin(a)]; });
// the glass line from the south wall round to the wedge's point and back along the north wall
const GLASS_LINE = [[GLASS_END, S + 0.1], [-16.6, S + 0.1], ...arc(-16.62, 2.48, 14.17, 98, 163, 11), [-40.95, -12.9], [-40.95, N], [GLASS_END, N]];
const BASE = [...GLASS_LINE, [E, N], [E, S], [GLASS_END, S]];
// the screen's outline, `o` metres out from the line half-way up it (half-width 14.9)
const screenLine = (o, n = 20) => [[E + o - 0.2, C[1] + 14.9 + o], ...arc(C[0], C[1], 14.9 + o, 90, 270, n), [E + o - 0.2, C[1] - 14.9 - o]];
const OLD_U = [-17.1, -5.4, 6.3, 18.0, 29.7], OLD_W = -5.5; // the north row, 7.9 x 11.4 m each
const NEW_U = [-17.3, -5.6, 18.1], NEW_W = 9.7; // the south row, 8.6 x 7.3 m each
const CAPS = [[6.5, 4.9], [6.5, 7.4], [9.1, 7.4], [6.5, 10], [9.1, 10]]; // capped pipes where the third would stand
// [u, w, crown radius, height]; then shrubs, [u, w, radius]: the 2025 aerial
const TREES = [[-15.2, 21.6, 2.9, 7]], SHRUBS = [[-1.2, 25.2, 1.2], [1.6, 25, 1.4], [5.6, 25.6, 1.1]];

// ---- geometry helpers ----
function bucket() { return { p: [], n: [], t: [] }; }
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
// a flat quad a-b-c-d facing roughly `n`; uv from `uv` (four pairs) if given
function quad(s, a, b, c, d, n, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) {
  let m = unit(cross(sub(b, a), sub(c, a)));
  if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] < 0) { [b, d] = [d, b]; uv = [uv[0], uv[3], uv[2], uv[1]]; m = m.map((v) => -v); }
  const P = [a, b, c, d];
  for (const i of [0, 1, 2, 0, 2, 3]) { s.p.push(...P[i]); s.n.push(...m); s.t.push(...uv[i]); }
}
function box(s, u0, u1, y0, y1, w0, w1, top = s, bottom = false) {
  quad(top, [u0, y1, w0], [u1, y1, w0], [u1, y1, w1], [u0, y1, w1], [0, 1, 0]);
  if (bottom) quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], [0, -1, 0]);
  quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y1, w0], [u0, y1, w0], [0, 0, -1]);
  quad(s, [u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1], [0, 0, 1]);
  quad(s, [u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0], [-1, 0, 0]);
  quad(s, [u1, y0, w0], [u1, y0, w1], [u1, y1, w1], [u1, y1, w0], [1, 0, 0]);
}
function cap(THREE, s, ring, y, up = true) {
  const v = ring.map(([x, z]) => new THREE.Vector2(x, z));
  for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
    let [a, b, c] = t.map((i) => [ring[i][0], y, ring[i][1]]);
    if ((cross(sub(b, a), sub(c, a))[1] > 0) !== up) [b, c] = [c, b];
    for (const q of [a, b, c]) { s.p.push(...q); s.n.push(0, up ? 1 : -1, 0); s.t.push(q[0] / 4, q[2] / 4); }
  }
}
// A wall between two polylines of the same length: lower at y0, upper at y1. The outlines here run east to west along the
// south side and back along the north: `out` -1 faces out of the building, 1 faces in. `rep`: metres per texture repeat along; v runs 0..1
function wall(s, lo, hi, y0, y1, out, rep = 4) {
  let d = 0;
  for (let i = 0; i < lo.length - 1; i++) {
    const a = lo[i], b = lo[i + 1], c = hi[i + 1], e = hi[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = [-(b[1] - a[1]) * out, 0, (b[0] - a[0]) * out];
    quad(s, [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [e[0], y1, e[1]], n, [[d / rep, 0], [(d + l) / rep, 0], [(d + l) / rep, 1], [d / rep, 1]]);
    d += l;
  }
}
// a flat ring of roof between two polylines
function band(s, a, b, y, up = true) {
  for (let i = 0; i < a.length - 1; i++) quad(s, [a[i][0], y, a[i][1]], [a[i + 1][0], y, a[i + 1][1]], [b[i + 1][0], y, b[i + 1][1]], [b[i][0], y, b[i][1]], [0, up ? 1 : -1, 0]);
}

// ---- textures ----
function canvas(THREE, w, h, draw) {
  const c = typeof document !== "undefined" ? document.createElement("canvas") : new OffscreenCanvas(w, h);
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

export function buildCentrioPlant2({ THREE, origin = CENTRIO_PLANT_2_CENTRE, landscape = true, rooftop = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `cp2-${name}`, color, roughness: 0.85, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // perforated panels: one repeat = 4.375 m (half a bay) by 3.6 m; square holes in the middle, solid borders
  const perforated = canvas(THREE, 512, 420, (g, w, h) => {
    g.fillStyle = "#a9adae"; g.fillRect(0, 0, w, h);
    const r = seeded(41);
    for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${r() > 0.5 ? "255,255,255" : "40,45,50"},0.07)`; g.fillRect((i * w) / 4, 0, w / 4, h); }
    g.fillStyle = "#3b4043";
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) g.fillRect(40 + i * 50, 44 + j * 50, 27, 27);
    g.fillStyle = "#7c8183"; g.fillRect(0, 0, 4, h); g.fillRect(w / 2 - 1, 0, 3, h); g.fillRect(0, 0, w, 6);
  });
  // top beam: round holes every 0.55 m; one repeat = 4.4 m
  const holes = (w, h, n, rx, ry, base, dark) => canvas(THREE, w, h, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = dark;
    for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse(((i + 0.5) * w) / n, h / 2, rx, ry, 0, 0, 7); g.fill(); }
  });
  // board-marked concrete: joints, water stains under the rim. One repeat = 4 m along, the wall's height up
  const concrete = canvas(THREE, 256, 512, (g, w, h) => {
    const r = seeded(7);
    g.fillStyle = "#bdb4a2"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() > 0.5 ? "235,228,214" : "110,102,90"},0.05)`; g.fillRect(r() * w, r() * h, 10 + r() * 50, 4 + r() * 22); }
    for (let i = 0; i < 16; i++) { const x = r() * w; g.fillStyle = "rgba(80,72,62,0.09)"; g.fillRect(x, 0, 3 + r() * 7, 40 + r() * 150); }
    g.fillStyle = "rgba(95,88,76,0.5)";
    for (let j = 1; j < 9; j++) g.fillRect(0, (j * h) / 9, w, 2);
  });
  const M = {
    concrete: mat("concrete", 0xffffff, { map: concrete, roughness: 0.95 }),
    buff: mat("concrete-plain", 0xb9b09e, { roughness: 0.95 }),
    bay: mat("bay-panel", 0xa59a87, { roughness: 0.95 }),
    blue: mat("bay-stripe", 0x3f7fae, { roughness: 0.7 }),
    glass: mat("green-glass", 0x47685f, { roughness: 0.5, metalness: 0.2 }),
    steel: mat("galvanized", 0xa4a8a9, { roughness: 0.6, metalness: 0.2 }),
    perf: mat("perforated", 0xffffff, { map: perforated, roughness: 0.65, metalness: 0.2 }),
    top: mat("top-beam", 0xffffff, { map: holes(512, 76, 8, 13, 15, "#b9bcbc", "#4a4f52"), roughness: 0.6, metalness: 0.2 }),
    oval: mat("oval-beam", 0xffffff, { map: holes(512, 52, 4, 32, 15, "#9a9ea0", "#33383b"), roughness: 0.6, metalness: 0.2 }),
    louver: mat("louver", 0x6a6f71, { roughness: 0.7, metalness: 0.1 }),
    dark: mat("dark", 0x34393c, { roughness: 0.9 }),
    roof: mat("roof", 0xb9b0a1, { roughness: 0.95 }),
    white: mat("condenser", 0xd3d7d8, { roughness: 0.65, metalness: 0.1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const inner = new THREE.Group();
  const bars = []; // [from, to, width, depth]
  const bar = (a, b, w = 0.2, d = w) => bars.push([a, b, w, d]);

  // --- base: glass end ---
  wall(B.glass, GLASS_LINE, GLASS_LINE, 0, RIM - 0.35, -1);
  const strip = (line, o) => line.map((p, i) => { // offset a polyline inward (negative: outward), mitred
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    const n1 = i ? unit([-(p[1] - a[1]), p[0] - a[0], 0]) : null, n2 = i < line.length - 1 ? unit([-(b[1] - p[1]), b[0] - p[0], 0]) : null;
    const m = unit([(n1 || n2)[0] + (n2 || n1)[0], (n1 || n2)[1] + (n2 || n1)[1], 0]), k = o / Math.max(0.45, m[0] * (n1 || n2)[0] + m[1] * (n1 || n2)[1]);
    return [p[0] + m[0] * k, p[1] + m[1] * k];
  });
  const ledge = (s, line, o, y0, y1) => { const out = strip(line, -o); wall(s, out, out, y0, y1, -1); band(s, line, out, y1); band(s, line, out, y0, false); };
  for (let y = 2.68; y < 12; y += 1.24) ledge(B.steel, GLASS_LINE, 0.12, y - 0.09, y + 0.09);
  ledge(B.steel, GLASS_LINE, 0.14, RIM - 0.35, RIM);
  ledge(B.buff, GLASS_LINE, 0.16, 0, 0.7);
  // thin uprights on the glass
  const upright = (a, b, step) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / step); for (let i = 1; i < n; i++) { const t = i / n, u = a[0] + (b[0] - a[0]) * t, w = a[1] + (b[1] - a[1]) * t; bar([u, 0.7, w], [u, RIM - 0.35, w], 0.1); } };
  for (let i = 0; i < GLASS_LINE.length - 1; i++) { const a = GLASS_LINE[i], b = GLASS_LINE[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 3) upright(a, b, 2.5); else if (i % 2) bar([b[0], 0.7, b[1]], [b[0], RIM - 0.35, b[1]], 0.1); }

  // --- base: concrete. Faces as [along-axis maker, outward normal]
  const faces = {
    S: { at: (a, d, y) => [a, y, S - d], n: [0, 0, 1], from: GLASS_END, to: E, piers: PIERS_S },
    N: { at: (a, d, y) => [a, y, N + d], n: [0, 0, -1], from: GLASS_END, to: E, piers: PIERS_S },
    E: { at: (a, d, y) => [E - d, y, a], n: [1, 0, 0], from: N, to: S, piers: PIERS_E },
  };
  const Y0 = 2.65, Y1 = 11.65, PANEL = 9.45, HALF = 0.62; // bay sill, head, panel top, half a pier
  for (const f of Object.values(faces)) {
    const face = (s, a0, a1, y0, y1, d0 = 0, d1 = d0) => quad(s, f.at(a0, d0, y0), f.at(a1, d0, y0), f.at(a1, d1, y1), f.at(a0, d1, y1), f.n, [[a0 / 4, y0 / RIM], [a1 / 4, y0 / RIM], [a1 / 4, y1 / RIM], [a0 / 4, y1 / RIM]]);
    face(B.concrete, f.from, f.to, 0, Y0); face(B.concrete, f.from, f.to, Y1, RIM);
    const edges = [f.from]; for (let i = 0; i < f.piers.length - 1; i++) edges.push(f.piers[i] + HALF, f.piers[i + 1] - HALF); edges.push(f.to);
    for (let i = 0; i < edges.length; i += 2) face(B.concrete, edges[i], edges[i + 1], Y0, Y1);
    for (let i = 1; i < edges.length - 1; i += 2) {
      const a = edges[i], b = edges[i + 1], D0 = 0.28, D1 = 0.5, D = 0.9;
      face(B.bay, a, b, Y0, PANEL, D0, D1);
      for (let k = 1; k < 3; k++) { const c = a + ((b - a) * k) / 3; bar(f.at(c, D0 - 0.01, Y0), f.at(c, D1 - 0.01, PANEL), 0.08); }
      face(B.blue, a, b, PANEL, PANEL + 0.35, D1); face(B.white, a, b, PANEL + 0.35, Y1, D);
      quad(B.buff, f.at(a, D1, PANEL + 0.35), f.at(b, D1, PANEL + 0.35), f.at(b, D, PANEL + 0.35), f.at(a, D, PANEL + 0.35), [0, 1, 0]);
      for (let k = 0; k < 9; k++) { const c = a + ((b - a) * (k + 0.5)) / 9; face(B.blue, c - 0.14, c + 0.14, 10.5, 10.78, D - 0.03); face(B.blue, c + 0.25, c + 0.45, 11.05, 11.25, D - 0.03); }
      // the bay's sill, head and sides
      quad(B.buff, f.at(a, 0, Y0), f.at(b, 0, Y0), f.at(b, D0, Y0), f.at(a, D0, Y0), [0, 1, 0]);
      quad(B.buff, f.at(a, 0, Y1), f.at(b, 0, Y1), f.at(b, D, Y1), f.at(a, D, Y1), [0, -1, 0]);
      const along = sub(f.at(1, 0, 0), f.at(0, 0, 0));
      for (const [c, sgn] of [[a, 1], [b, -1]]) { quad(B.buff, f.at(c, 0, Y0), f.at(c, D0, Y0), f.at(c, D1, PANEL), f.at(c, 0, PANEL), along.map((v) => v * sgn)); quad(B.buff, f.at(c, 0, PANEL), f.at(c, D, PANEL), f.at(c, D, Y1), f.at(c, 0, Y1), along.map((v) => v * sgn)); }
    }
  }
  // roof of the base, inside a low rim
  const rimIn = strip([...BASE, BASE[0]], 0.4).slice(0, -1);
  rimIn[0] = [GLASS_END, S - 0.35]; rimIn[rimIn.length - 1] = [GLASS_END - 0.01, S - 0.35];
  rimIn[rimIn.length - 2] = [E - 0.4, S - 0.4]; rimIn[rimIn.length - 3] = [E - 0.4, N + 0.4];
  for (let i = 0; i < BASE.length; i++) {
    const j = (i + 1) % BASE.length, a = BASE[i], b = BASE[j], c = rimIn[j], d = rimIn[i];
    quad(B.buff, [a[0], RIM, a[1]], [b[0], RIM, b[1]], [c[0], RIM, c[1]], [d[0], RIM, d[1]], [0, 1, 0]);
    const m = [-(c[0] + d[0]) / 2 - 2, 0, -(c[1] + d[1]) / 2];
    quad(B.buff, [d[0], 12, d[1]], [c[0], 12, c[1]], [c[0], RIM, c[1]], [d[0], RIM, d[1]], m);
  }
  cap(THREE, B.roof, rimIn, 12.0);

  // --- the plant level behind the trusses: louvers to 14.5 m, deck, the leaning screen ---
  const LO = screenLine(-1.35), MID = screenLine(-0.75), OUT = screenLine(0.35);
  const closed = (l) => [...l, l[0]];
  wall(B.dark, closed(LO), closed(LO), 12.0, 15.7, -1);
  for (let y = 12.75; y < 15.5; y += 0.42) { const a = closed(screenLine(-1.33, 14)), b = closed(screenLine(-1.08, 14)); wall(B.louver, b, a, y, y + 0.26, -1); }
  wall(B.oval, closed(MID), closed(MID), 15.68, 16.12, -1, 4.4); band(B.steel, closed(LO), closed(MID), 15.68, false);
  // screen: perforated, both sides; the south-east bay and the whole east side are plain panels with seams (2021 photo)
  const lean = (o) => screenLine(o, 20);
  const pLo = lean(-0.8), pHi = lean(-0.02);
  const split = (l) => { const a = l[0], z = l[l.length - 1]; return { curve: [[PIERS_S[3], a[1]], ...l.slice(1, -1), [PIERS_S[3], z[1]]], south: [a, [PIERS_S[3], a[1]]], north: [[PIERS_S[3], z[1]], z], east: [z, a] }; };
  const sl = split(pLo), sh = split(pHi);
  wall(B.perf, sl.curve, sh.curve, 16.12, 20.05, -1, 4.375); wall(B.steel, sl.curve, sh.curve, 16.12, 20.05, 1);
  for (const k of ["south", "north", "east"]) {
    wall(B.steel, sl[k], sh[k], 16.12, 20.05, -1); wall(B.steel, sl[k], sh[k], 16.12, 20.05, 1);
    const [a, b] = sl[k], [c, d] = sh[k], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.25);
    for (let i = 1; i < n; i++) { const t = i / n; bar([a[0] + (b[0] - a[0]) * t, 16.15, a[1] + (b[1] - a[1]) * t], [c[0] + (d[0] - c[0]) * t, 20.0, c[1] + (d[1] - c[1]) * t], 0.07); }
  }
  // top beam: outer face with round holes, a flat top, the inner face
  const IN = screenLine(-0.3);
  wall(B.top, closed(OUT), closed(OUT), 20.05, 20.7, -1, 4.4); wall(B.steel, closed(IN), closed(IN), 20.05, 20.7, 1);
  band(B.steel, closed(IN), closed(OUT), 20.7); band(B.steel, closed(IN), closed(OUT), 20.05, false);

  // trusses: an X in every bay, twin posts at the joints, all just outside the screen
  const joint = []; // [[u, w] at the foot, [u, w] at the top, direction along]
  for (const u of [...PIERS_S].reverse()) joint.push([[u, S - 0.2], [u, S - 0.03]]);
  joint.push([[-8.3, S - 0.2], [-8.3, S - 0.03]]);
  const K = 6;
  for (let i = 0; i <= K; i++) { const a = ((90 + (180 * i) / K) * Math.PI) / 180, d = [Math.cos(a), Math.sin(a)], lo = 14.65, hi = 15.05; joint.push([[C[0] + d[0] * lo, C[1] + d[1] * lo], [C[0] + d[0] * hi, C[1] + d[1] * hi]]); }
  for (const u of [-8.3, ...PIERS_S]) joint.push([[u, N + 0.25], [u, N + 0.08]]);
  for (const w of [PIERS_E[1], PIERS_E[2]]) joint.push([[E - 0.3, w], [E - 0.1, w]]);
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  for (let i = 0; i < joint.length; i++) {
    const [lo, hi] = joint[i], [lo2, hi2] = joint[(i + 1) % joint.length];
    const A = [lo[0], RIM - 0.03, lo[1]], T = [hi[0], 20.04, hi[1]], A2 = [lo2[0], RIM - 0.03, lo2[1]], T2 = [hi2[0], 20.04, hi2[1]];
    bar(A, T2, 0.2); bar(T, A2, 0.2);
    // twin posts, a little behind the X
    const e = unit(sub(A2, A)), back = (p, k, o) => [p[0] + e[0] * k - (p[0] - clampU(p[0])) * o, p[1], p[2] + e[2] * k - (p[2] - C[1]) * o];
    for (const k of [-0.28, 0.28]) bar(back(A, k, 0.012), back(T, k, 0.012), 0.16, 0.22);
    const X = lerp(A, T2, 0.5); bar([X[0], X[1] - 0.22, X[2]], [X[0], X[1] + 0.22, X[2]], 0.34, 0.26);
  }
  function clampU(u) { return Math.max(C[0], Math.min(E - 14, u)); }

  // --- roof: decks, condensers, the open round end (its floor is the base's roof) ---
  box(B.dark, -20.4, 34.5, 12, 15.9, -11.9, 13.4, B.louver);
  box(B.dark, -17, 34.5, 12, 14.5, 13.4, 14.9);
  box(B.white, -36.8, -35.7, 12, 12.35, -8.1, -7.0); // roof hatch on the wedge
  if (rooftop) {
    const rect = (u, w, a, b, y) => [[u - a, y, w - b], [u + a, y, w - b], [u + a, y, w + b], [u - a, y, w + b]];
    const NS = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]];
    const skirt = (s, lo, hi, sg = 1) => NS.forEach((n, i) => quad(s, lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i], n.map((v) => v * sg)));
    // the old ones: a dark open base, a box, and on each half a tapered hood with two open cells and their baffles
    for (const u of OLD_U) {
      box(B.dark, u - 3.6, u + 3.6, 15.9, 17.3, OLD_W - 5.3, OLD_W + 5.3);
      for (const sw of [-1, 1]) {
        const c = OLD_W + sw * 2.83, top = rect(u, c, 3.45, 2.5, 22.6), lip = rect(u, c, 3.3, 2.35, 22.6);
        box(B.white, u - 3.95, u + 3.95, 17.3, 20.2, c - 2.8, c + 2.8, B.white, true);
        skirt(B.white, rect(u, c, 3.95, 2.8, 20.2), top);
        for (let i = 0; i < 4; i++) quad(B.white, top[i], top[(i + 1) % 4], lip[(i + 1) % 4], lip[i], [0, 1, 0]);
        skirt(B.louver, rect(u, c, 3.3, 2.35, 20.9), lip, -1); quad(B.dark, ...rect(u, c, 3.3, 2.35, 20.9), [0, 1, 0]);
        box(B.white, u - 0.15, u + 0.15, 20.9, 22.6, c - 2.35, c + 2.35);
        for (const k of [-0.75, 0.75]) box(B.louver, u - 3.3, u + 3.3, 20.9, 22.1, c + k - 0.28, c + k + 0.28);
        for (const k of [-1, 1]) bar([u + k * 0.15, 22.35, c - 2.35], [u + k * 3.3, 22.35, c + 2.35], 0.07);
      }
    }
    // the new ones: two cells side by side, louvered on the south and north, a fan in a low white cowl on each, guardrail
    for (const u of NEW_U) {
      const hu = 4.3, hw = 3.65, w = NEW_W;
      box(B.dark, u - hu + 0.3, u + hu - 0.3, 15.9, 16.7, w - hw + 0.3, w + hw - 0.3);
      box(B.white, u - hu, u + hu, 16.7, 22.4, w - hw, w + hw, B.white, true);
      for (const sw of [-1, 1]) for (const k of [-1, 1]) {
        const a = u + k * 2.1 - 1.85, face = w + sw * (hw + 0.03);
        quad(B.dark, [a, 17.0, face], [a + 3.7, 17.0, face], [a + 3.7, 22.1, face], [a, 22.1, face], [0, 0, sw]);
        for (let i = 1; i < 4; i++) bar([a + i * 0.925, 17.0, face], [a + i * 0.925, 22.1, face], 0.09);
        for (let j = 1; j < 6; j++) bar([a, 17.0 + j * 0.85, face], [a + 3.7, 17.0 + j * 0.85, face], 0.09);
      }
      for (const k of [-1, 1]) {
        const c = u + k * 2.12, Q = 16, pt = (r, y, a) => [c + r * Math.cos(a), y, w + r * Math.sin(a)];
        for (let i = 0; i < Q; i++) {
          const a = (i * 2 * Math.PI) / Q, b = ((i + 1) * 2 * Math.PI) / Q, n = [Math.cos(a + 0.2), 0, Math.sin(a + 0.2)];
          quad(B.white, pt(2.1, 22.4, a), pt(2.1, 22.4, b), pt(1.98, 23.0, b), pt(1.98, 23.0, a), n);
          quad(B.white, pt(1.98, 23.0, a), pt(1.98, 23.0, b), pt(1.88, 23.0, b), pt(1.88, 23.0, a), [0, 1, 0]);
          quad(B.louver, pt(1.88, 23.0, a), pt(1.88, 23.0, b), pt(1.88, 22.45, b), pt(1.88, 22.45, a), n.map((v) => -v));
        }
        cap(THREE, B.dark, Array.from({ length: Q }, (_, i) => { const q = pt(1.88, 0, (i * 2 * Math.PI) / Q); return [q[0], q[2]]; }), 22.45);
        for (let i = 0; i < 7; i++) { const a = (i * 2 * Math.PI) / 7 + k * 0.3; quad(B.white, pt(0.3, 22.7, a), pt(1.8, 22.67, a - 0.14), pt(1.8, 22.87, a + 0.24), pt(0.3, 22.8, a + 0.7), [0, 1, 0]); }
        box(B.white, c - 0.35, c + 0.35, 22.45, 22.93, w - 0.35, w + 0.35);
      }
      const G = [[u - hu + 0.08, w - hw + 0.08], [u + hu - 0.08, w - hw + 0.08], [u + hu - 0.08, w + hw - 0.08], [u - hu + 0.08, w + hw - 0.08]];
      for (let i = 0; i < 4; i++) { const a = G[i], b = G[(i + 1) % 4]; for (const y of [22.95, 23.5]) bar([a[0], y, a[1]], [b[0], y, b[1]], 0.07); const n = i % 2 ? 4 : 5; for (let k = 0; k < n; k++) { const t = k / n; bar([a[0] + (b[0] - a[0]) * t, 22.4, a[1] + (b[1] - a[1]) * t], [a[0] + (b[0] - a[0]) * t, 23.53, a[1] + (b[1] - a[1]) * t], 0.07); } }
    }
    for (const w of [0.85, 1.65]) bar([-20.2, 16.1, w], [33.5, 16.1, w], 0.3); // pipes between the rows
    // the round end: a cross beam and bracing fanning out to the screen
    bar([-22.4, 15.6, -9.8], [-22.4, 15.6, 12.9], 0.4, 0.3);
    for (let i = 0; i <= 8; i++) { const a = ((122 + i * 14.5) * Math.PI) / 180, e = [C[0] + 13.45 * Math.cos(a), C[1] + 13.45 * Math.sin(a)]; bar([-22.4, 15.6, C[1] + (e[1] - C[1]) * 0.82], [e[0], 15.6, e[1]], 0.25); }
  }

  // --- merge per material ---
  const counts = { triangles: 0, instances: 0, materials: 0 }, used = new Set();
  for (const [k, s] of Object.entries(B)) {
    if (!s.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
    const mesh = new THREE.Mesh(g, M[k]); mesh.name = `cp2-${k}`; inner.add(mesh);
    counts.triangles += s.p.length / 9; used.add(M[k]);
  }
  const inst = (name, geo, material, list, place) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `cp2-${name}`;
    list.forEach((it, i) => { place(it, m); im.setMatrixAt(i, m); });
    im.instanceMatrix.needsUpdate = true; inner.add(im);
    counts.triangles += ((geo.index ? geo.index.count : geo.attributes.position.count) / 3) * list.length; counts.instances += list.length; used.add(material);
  };
  // steel members: a box from one point to another
  const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), ref = new THREE.Vector3();
  inst("steelwork", new THREE.BoxGeometry(1, 1, 1), M.steel, bars, ([a, b, w, d], m) => {
    Y.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = Y.length(); Y.divideScalar(l);
    ref.set(0, 1, 0); if (Math.abs(Y.y) > 0.97) ref.set(0, 0, 1);
    X.crossVectors(Y, ref).normalize(); Z.crossVectors(X, Y);
    m.makeBasis(X.multiplyScalar(w), Y.multiplyScalar(l), Z.multiplyScalar(d)); m.setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  });
  if (rooftop) {
    const pipe = new THREE.CylinderGeometry(0.55, 0.55, 1, 10);
    inst("capped-pipes", new THREE.CylinderGeometry(1.25, 1.25, 1.2, 14), M.dark, CAPS, ([u, w], m) => { m.makeTranslation(u, 16.5, w); });
    inst("pipes", pipe, M.louver, [[-24, -4.6], [-24, 7.8]], ([u, w], m) => { m.makeRotationX(Math.PI / 2); m.scale(new THREE.Vector3(1, 4.4, 1)); m.setPosition(u, 13.6, w); });
  }
  if (landscape) {
    const crown = mat("tree-crown", 0x5d7f43, { roughness: 1 }), trunk = mat("tree-trunk", 0x5b4a3a, { roughness: 1 });
    const post = new THREE.CylinderGeometry(0.1, 0.15, 1, 5, 1, true); post.translate(0, 0.5, 0);
    inst("tree-crowns", new THREE.IcosahedronGeometry(1, 1), crown, TREES, ([u, w, r, h], m) => { m.makeRotationY((u * 7 + w * 3) % 6.28); m.scale(new THREE.Vector3(r, r * 1.05, r)); m.setPosition(u, h - r * 1.05, w); });
    inst("shrubs", new THREE.IcosahedronGeometry(1, 1), crown, SHRUBS, ([u, w, r], m) => { m.makeScale(r, r * 0.8, r); m.setPosition(u, r * 0.78, w); });
    inst("tree-trunks", post, trunk, TREES, ([u, w, r, h], m) => { m.makeScale(1, h - r * 1.5, 1); m.setPosition(u, 0, w); });
  }
  counts.materials = used.size;

  const group = new THREE.Group(); group.name = "centrio-plant-2";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  inner.rotation.y = ROT; group.add(inner);
  group.userData.counts = counts;
  return group;
}

const ring = (r, origin) => { const [ox, oz] = shift(origin); return [...r, r[0]].map(toLocal).map(([x, z]) => [x + ox, z + oz]); };
export function centrioPlant2Site(origin = CENTRIO_PLANT_2_CENTRE) { return ring(BASE, origin).slice(0, -1); }
export function centrioPlant2BuildingFootprints(origin = CENTRIO_PLANT_2_CENTRE) { return [BASE, screenLine(0.35)].map((r) => ring(r, origin).flat()); }
