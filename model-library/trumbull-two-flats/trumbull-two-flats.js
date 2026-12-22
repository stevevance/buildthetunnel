// Five new two-flats, and the two old graystones between them, on the east side of S Trumbull Ave, North Lawndale, Chicago: 1421, 1433, 1435, 1437 and 1443. Part of
// the City's Missing Middle infill program (permits 101072320, 101072326, 101072325, 101072327 and 101072328, issued
// September 30, 2025). Each is a two-story, two-unit frame house over a garden level, with a rear deck and a detached
// two-car garage. All five are drawn finished.
//
// Between them, the two graystones of about 1900 that were there already: 1439 (two stories over a raised basement) and
// 1429 (three stories), with their porches, light wells, chimneys and yards, worn as photos show them. Their heights come
// from the 2022 LiDAR; their outlines from OpenStreetMap, moved 0.8 m north to fit the aerials and the lots.
//
// Where the numbers come from (sources and accuracy: trumbull-two-flats.md):
//   - Lots: county parcels, checked against the street centerline and the neighbors' outlines (measured).
//   - House length 15.85 m, width 5.8 m, 5.5 m back from the lot line: March 2026 aerials (measured, about +-0.5 m).
//   - Heights: scaled from door, stair and fence sizes in photos of November 21, 2026 (estimated, about +-0.4 m).
//   - Ground: 181.3 m NAVD88, 2022 LiDAR (measured). y = 0 is the lots' lawn level.
//   - Assumed: garage doors on the alley, plant positions, the white houses' garages, everything hidden from the photos.
//
//   import { buildTrumbullTwoFlats, TRUMBULL_TWO_FLATS_CENTRE } from "./trumbull-two-flats.js";
//   scene.add(buildTrumbullTwoFlats({ THREE, origin: TRUMBULL_TWO_FLATS_CENTRE }));
//
// Local metres, x east, y up, z south, from `origin` [lon, lat]. Needs a browser: brick, siding, shingles, boards and
// grass are small canvas textures at true scale. 74,566 triangles, 33 materials.
export const TRUMBULL_TWO_FLATS_CENTRE = [-87.71130, 41.86149];
export const TRUMBULL_TWO_FLATS_BBOX = [-87.711585, 41.861128, -87.711030, 41.861850];   // west, south, east, north

// Each lot: the middle of its west line, half its width (w), its house's color, and which shared fences it draws
const LOTS = [
  { id: "1421", at: [-87.7115129, 41.86180385], hw: 3.81, white: true, transom: true, tree: -2.2, north: true },
  { id: "1433", at: [-87.7115027, 41.8614561], hw: 3.81, white: false, north: true },
  { id: "1435", at: [-87.71150065, 41.8613875], hw: 3.81, white: true, north: false },
  { id: "1437", at: [-87.7114986, 41.8613189], hw: 3.81, white: false, north: false },
  { id: "1443", at: [-87.7114944, 41.86117485], hw: 4.57, white: false, tree: 0.6, north: true },
];
// The two graystones that stood between them already, about 1900: the outline of each, (u, w) in its lot, walked with the
// outside on the left hand from the north end of the front. `osm` is OpenStreetMap's outline of it (0.8 m too far south).
const OLD = [
  { id: "1429", at: [-87.7115047, 41.86152505], hw: 3.81, osm: [-87.7114704, 41.8614832, -87.7111054, 41.8615444],
    outline: [[4, -2.95], [2.85, -2.0], [2.85, 0.4], [4, 1.35], [4, 3.65], [11, 3.65], [11, 2.9], [12.9, 2.9], [12.9, 3.65], [18.4, 3.65], [18.4, 2.25], [20.3, 2.25], [20.3, 3.65], [30.9, 3.65], [30.9, -2.95]] },
  { id: "1439", at: [-87.7114966, 41.8612503], hw: 3.81, osm: [-87.7114586, 41.8612081, -87.7112494, 41.8612768],
    outline: [[4, -3.5], [4, -0.7], [2.9, 0.1], [2.9, 2.0], [4, 2.8], [12.6, 2.8], [12.6, 3.55], [18.5, 3.55], [18.5, -2.6], [12.6, -2.6], [12.6, -3.5]] },
];
const SKEW = 0.00675;                              // the street line's lean against the lots' cross line: keeps the sidewalk straight
const DEPTH = 38.0, TILT = 0.0152;                 // lot depth; the lots run 0.87 degrees north of due east
const F = 5.5, B = 21.35, H = 2.9;                 // the house: front wall, back wall, half width
const FLOOR = 1.55, EAVE = 7.05, OVER = 0.2;       // first floor, eave, overhang
const BAY0 = -1.9, BAY1 = 1.45, BAYOUT = 0.65, BAYY = 1.0;
const G0 = 31.3, G1 = 37.4, GH = 2.95;             // the garage: west wall, east wall, half width
const WELL = -0.72;                                // the garden entrance's floor

const toLocal = (o) => { const kx = 111320 * Math.cos(o[1] * Math.PI / 180); return (p) => [(p[0] - o[0]) * kx, (o[1] - p[1]) * 111070]; };
const frame = (origin, lot) => {                   // (u east into the lot, w south across it) -> [x, z]
  const [x, z] = toLocal(origin)(lot.at), c = Math.sqrt(1 - TILT * TILT);
  return (u, w) => [x + u * c + w * TILT, z - u * TILT + w * c];
};
const garageW = (lot) => 2.5 + (lot.hw - 3.81) * 0.6 - GH;   // the garage's middle, leaving the walk on its south side
const ring = (P, u0, u1, w0, w1) => { const r = [P(u0, w0), P(u1, w0), P(u1, w1), P(u0, w1)].flat(); return [...r, r[0], r[1]]; };

// The ground the model covers: each lot, for clearing city buildings and trees
export function trumbullTwoFlatsSite(origin = TRUMBULL_TWO_FLATS_CENTRE) {
  return [...LOTS, ...OLD].map((l) => ring(frame(origin, l), 0, DEPTH, -l.hw, l.hw));
}
// The five houses (with their bays) and five garages; the two graystones, with their back porches; and OpenStreetMap's
// outlines of those two, which it draws 0.8 m off. It has none on the new houses' lots (December 2026).
export function trumbullTwoFlatsBuildingFootprints(origin = TRUMBULL_TWO_FLATS_CENTRE) {
  const L = toLocal(origin), old = OLD.flatMap((l) => {
    const P = frame(origin, l), pts = l.outline.flatMap(([u, w]) => P(u, w)), [w, s, e, n] = l.osm, q = [[w, n], [e, n], [e, s], [w, s], [w, n]].flatMap(L);
    return [[...pts, pts[0], pts[1]], l.id === "1429" ? ring(P, 30.9, 33.0, -2.95, 3.65) : ring(P, 18.5, 21.9, -3.6, 0.9), q];
  });
  return [...LOTS.flatMap((l) => { const P = frame(origin, l), g = garageW(l); return [ring(P, F - BAYOUT, B, -H, H), ring(P, G0, G1, g - GH, g + GH)]; }), ...old];
}

export function buildTrumbullTwoFlats({ THREE, origin = TRUMBULL_TWO_FLATS_CENTRE, mirrored = false }) {
  const root = new THREE.Group(); root.name = "trumbull-two-flats";
  let seed = 1443; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  /* ---- textures: neutral tiles at true scale, tinted by the material ---- */
  const tile = (w, h, draw, k = 1) => {                               // (k: draw it smaller than designed)
    const c = document.createElement("canvas"); c.width = w * k; c.height = h * k; const g = c.getContext("2d"); g.scale(k, k); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const speck = (g, w, h, n, lo, hi, s) => { for (let i = 0; i < n; i++) { const v = lo + rnd() * (hi - lo) | 0; g.fillStyle = `rgba(${v},${v},${v},0.35)`; g.fillRect(rnd() * w, rnd() * h, s, s); } };
  const brickT = tile(512, 480, (g, w, h) => {                       // 8 bricks x 24 courses, 203 x 67.7 mm each
    g.fillStyle = "#aaa093"; g.fillRect(0, 0, w, h);
    const tones = ["#765f50", "#806857", "#8a705d", "#6f594b", "#907664", "#7b6455"];
    for (let r = 0; r < 24; r++) for (let k = -1; k < 8; k++) { g.fillStyle = tones[rnd() * 6 | 0]; g.fillRect(k * 64 + (r % 2) * 32 + 2, r * 20 + 2, 60, 16); if (k === -1 && r % 2) { g.fillRect(k * 64 + 32 + 2 + 512, r * 20 + 2, 60, 16); } }
  });
  const lapT = tile(64, 256, (g, w, h) => {                          // 4 laps of 178 mm; a shadow line under each
    for (let r = 0; r < 4; r++) { const v = 238 + (r * 5) % 9; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, r * 64, w, 64); g.fillStyle = "#8b8b8b"; g.fillRect(0, r * 64 + 59, w, 5); g.fillStyle = "#fff"; g.fillRect(0, r * 64, w, 3); }
  });
  const roofT = tile(512, 256, (g, w, h) => {                        // shingles: 8 courses of 143 mm
    g.fillStyle = "#e4e4e4"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) { for (let k = 0; k < 16; k++) { const v = 200 + rnd() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(k * 32, r * 32, 32, 32); } g.fillStyle = "#a8a8a8"; g.fillRect(0, r * 32 + 29, w, 3); }
  });
  const boardT = tile(512, 64, (g, w, h) => {                        // 8 boards of 140 mm
    for (let k = 0; k < 8; k++) { const v = 222 + rnd() * 32 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 8})`; g.fillRect(k * 64, 0, 64, h); g.fillStyle = "#7d6a50"; g.fillRect(k * 64, 0, 3, h); }
  });
  const grassT = tile(256, 256, (g, w, h) => { g.fillStyle = "#dedede"; g.fillRect(0, 0, w, h); speck(g, w, h, 5000, 150, 255, 3); });
  const concT = tile(256, 256, (g, w, h) => { g.fillStyle = "#f0f0f0"; g.fillRect(0, 0, w, h); speck(g, w, h, 1500, 205, 255, 4); g.fillStyle = "#b9b9b9"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); });

  /* ---- one bucket of triangles, and one mesh, per material ---- */
  const M = {}, mat = (name, color, map = null, su = 1, sv = 1, o = {}) => {
    M[name] = { m: new THREE.MeshStandardMaterial({ color, map, roughness: 0.9, metalness: 0, ...o }), su, sv, p: [], n: [], t: [] }; M[name].m.name = name;
  };
  mat("brick", 0xffffff, brickT, 1.624, 1.625);
  mat("siding-gray", 0x7c7f83, lapT, 1, 0.712); mat("siding-white", 0xeceded, lapT, 1, 0.712);
  mat("panel-gray", 0x9da2a3); mat("panel-white", 0xe9eaea);
  mat("strip-gray", 0xadb2b2); mat("strip-white", 0xf7f7f6);
  mat("black", 0x1f2123, null, 1, 1, { roughness: 0.7 }); mat("glass", 0x53656f, null, 1, 1, { roughness: 0.5, metalness: 0.1 });
  mat("roof", 0x4a4a4d, roofT, 2.4, 1.144); mat("door", 0xf3f3f1, null, 1, 1, { roughness: 0.7 });
  mat("concrete", 0xc3c0b8, concT, 1.5, 1.5); mat("grass", 0x6f9148, grassT, 2.5, 2.5); mat("mulch", 0x4b3a2e, grassT, 1.3, 1.3);
  mat("fence", 0xd3a86a, boardT, 1.12, 1); mat("deck", 0xc89c60);
  mat("evergreen", 0x64804c, grassT, 0.8, 0.8); mat("leaf", 0x748f4a, null, 1, 1, { side: THREE.DoubleSide }); mat("bark", 0x6d5d4e);

  // The graystones' worn materials: each tile holds its own soot, streaks, odd bricks and lost paint
  const keep = seed;                                                  // (so the new houses' plants stay as they were)
  const oldBrick = (tones, mortar, odd) => tile(1024, 960, (g, w, h) => {   // 16 bricks x 48 courses
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 48; r++) for (let k = 0; k < 16; k++) { const x = k * 64 + (r % 2) * 32, c = rnd() < 0.05 ? odd[rnd() * odd.length | 0] : tones[rnd() * tones.length | 0], l = 54 + rnd() * 6; g.fillStyle = c; g.fillRect(x + 3, r * 20 + 3, l, 14); if (x + 62 > w) g.fillRect(x + 3 - w, r * 20 + 3, l, 14); }
    for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * h, q = 50 + rnd() * 130, c = g.createRadialGradient(x, y, 0, x, y, q), v = rnd() < 0.6 ? "38,30,24" : "214,200,176"; c.addColorStop(0, `rgba(${v},${0.12 + rnd() * 0.14})`); c.addColorStop(1, `rgba(${v},0)`); g.fillStyle = c; g.fillRect(x - q, y - q, 2 * q, 2 * q); }
  }, 0.625);
  const stone = (course, w0, dark) => tile(1024, 1024, (g, w, h) => { // a 3.6 m square of limestone
    const row = h / Math.round(3.6 / course);
    for (let y = 0; y < h - 1; y += row) for (let x = 0; x < w - 1;) { const l = Math.min(w - x, w - x < 330 ? w : w0 * (0.7 + rnd() * 0.6)), v = 218 + rnd() * 34; g.fillStyle = `rgb(${v | 0},${v * 0.985 | 0},${v * 0.95 | 0})`; g.fillRect(x, y, l, row); g.fillStyle = "rgba(112,98,76,0.6)"; g.fillRect(x, y, 3, row); g.fillRect(x, y, l, 3); x += l; }
    speck(g, w, h, 9000, 120, 255, 4);
    for (let i = 0; i < 46; i++) { const x = rnd() * w, y = rnd() * h, l = 90 + rnd() * 380, b = 6 + rnd() * 26, c = g.createLinearGradient(0, y, 0, y + l); c.addColorStop(0, `rgba(58,50,40,${dark * (0.5 + rnd() * 0.5)})`); c.addColorStop(1, "rgba(58,50,40,0)"); g.fillStyle = c; g.fillRect(x, y, b, l); }
  }, 0.625);
  const blotch = (base, n, a, b, k = 0.16, streaks = 0) => tile(512, 512, (g, w, h) => {   // a worn, stained flat surface
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const q = 25 + rnd() * 120, x = rnd() * w, y = rnd() * h, v = rnd() < 0.6 ? a : b, o = k * (0.4 + rnd() * 0.6);
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { const c = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, q); c.addColorStop(0, `rgba(${v},${o})`); c.addColorStop(1, `rgba(${v},0)`); g.fillStyle = c; g.fillRect(x + dx - q, y + dy - q, 2 * q, 2 * q); } }
    for (let i = 0; i < streaks; i++) { const x = rnd() * w, y = rnd() * h, l = 50 + rnd() * 260, c = g.createLinearGradient(0, y, 0, y + l); c.addColorStop(0, `rgba(${a},${0.15 + rnd() * 0.25})`); c.addColorStop(1, `rgba(${a},0)`); g.fillStyle = c; g.fillRect(x, y, 3 + rnd() * 14, l); }
    speck(g, w, h, 2500, 130, 255, 2);
  });
  const B3 = [3.248, 3.25];
  mat("common-brick", 0xffffff, oldBrick(["#c39b7b", "#b48c6e", "#9f7761", "#ceaa8a", "#896958", "#d8ae88", "#775b4d"], "#c6baa1", ["#d17655", "#58473f", "#ebcba4"]), ...B3);
  mat("common-red", 0xffffff, oldBrick(["#be7e65", "#c6896c", "#a87059", "#ca9f7e", "#9b6f5a", "#d39e7a", "#b48c6e"], "#cfc1aa", ["#edceae", "#664c42"]), ...B3);
  mat("painted-brick", 0xffffff, oldBrick(["#7c8a94", "#778590", "#818f99", "#72808a", "#7d8b94"], "#6a7780", ["#a89684", "#c3c2ba", "#8b7a6c"]), ...B3);
  mat("stone-1439", 0xdacdb3, stone(0.36, 210, 0.3), 3.6, 3.6); mat("stone-1429", 0xe0d8c1, stone(0.45, 270, 0.42), 3.6, 3.6);
  mat("stone-smooth", 0xd8cdb5, blotch("#ececec", 60, "70,60,48", "255,255,255", 0.14, 34), 2.2, 2.2); mat("stone-soot", 0x847b6b, blotch("#e2e2e2", 60, "40,34,28", "235,230,215", 0.2, 40), 1.6, 1.6);
  mat("render", 0xc9bfa9, blotch("#f0f0f0", 60, "96,84,68", "255,255,255", 0.18, 24), 2.6, 2.6); mat("flat-roof", 0xa9abb0, blotch("#ececec", 70, "62,58,56", "255,255,255", 0.2), 7, 7);
  mat("oldwood-1439", 0x77848c, blotch("#f2f2f2", 60, "84,74,64", "255,255,255"), 1.1, 1.1); mat("oldwood-1429", 0x8d8171, blotch("#f2f2f2", 60, "74,64,54", "255,255,255"), 1.1, 1.1);
  mat("redpaint", 0x84373a, blotch("#ffffff", 22, "255,246,235", "70,36,34"), 1.4, 1.4); mat("sash", 0xdeddd6, blotch("#f8f8f8", 20, "150,140,125", "255,255,255"), 1, 1); mat("oldlawn", 0x74804a, blotch("#e8e8e8", 80, "120,92,62", "210,220,170", 0.22), 5.2, 5.2);
  seed = keep;
  let mir = mirrored, at = null;                                                      // the lot being drawn: (u, w) -> [x, z]
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  // One flat polygon (3 or more corners, counterclockwise from outside), in lot coordinates [u, y, w]
  const poly = (name, ...c) => polyN(name, null, c), polyN = (name, mid, c) => {
    if (mir) c = c.map(([u, y, w]) => [u, y, -w]).reverse();
    const b = M[name], a = sub(c[1], c[0]), d = sub(c[2], c[0]);
    let n = [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]]; const l = Math.hypot(...n); n = n.map((v) => v / l);
    const [ax, ay, az] = n.map(Math.abs), flat = ay > 0.3;            // the texture runs level, and up the wall or slope
    const uv = ([u, y, w]) => { const q = flat ? (ax > az ? [w, u / ay] : [u, w / ay]) : ax > az ? [w, y] : [u, y]; return [q[0] / b.su, q[1] / b.sv]; };
    const v = c.map(([u, y, w]) => { const [x, z] = at(u, w); return [x, y, z]; });
    const o = at(0, 0), ex = at(1, 0).map((q, i) => q - o[i]), ew = at(0, 1).map((q, i) => q - o[i]);   // the lot's axes on the map
    for (let i = 1; i < c.length - 1; i++) for (const k of [0, i, i + 1]) { b.p.push(...v[k]); const q = typeof mid === "function" ? mid(c[k]) : mid ? unit([c[k][0] - mid[0], (c[k][1] - mid[1]) * 0.45 + 0.1, c[k][2] - mid[2]]) : n; b.n.push(q[0] * ex[0] + q[2] * ew[0], q[1], q[0] * ex[1] + q[2] * ew[1]); b.t.push(...uv(c[k])); }
  };
  // A box; `skip` names faces left out: w(est) e(ast) n(orth) s(outh) t(op) b(ottom)
  const box = (m, u0, u1, y0, y1, w0, w1, skip = "") => {
    const S = (f) => !skip.includes(f);
    if (S("w")) poly(m, [u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0]);
    if (S("e")) poly(m, [u1, y0, w1], [u1, y0, w0], [u1, y1, w0], [u1, y1, w1]);
    if (S("n")) poly(m, [u1, y0, w0], [u0, y0, w0], [u0, y1, w0], [u1, y1, w0]);
    if (S("s")) poly(m, [u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1]);
    if (S("t")) poly(m, [u0, y1, w1], [u1, y1, w1], [u1, y1, w0], [u0, y1, w0]);
    if (S("b")) poly(m, [u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1]);
  };
  // A bar sloping along u, `h` tall: a stair's stringer or rail
  const slope = (m, u0, y0, u1, y1, h, w0, w1) => {
    if (u0 > u1) [u0, y0, u1, y1] = [u1, y1, u0, y0];
    poly(m, [u0, y0, w1], [u1, y1, w1], [u1, y1 + h, w1], [u0, y0 + h, w1]); poly(m, [u1, y1, w0], [u0, y0, w0], [u0, y0 + h, w0], [u1, y1 + h, w0]);
    poly(m, [u0, y0 + h, w1], [u1, y1 + h, w1], [u1, y1 + h, w0], [u0, y0 + h, w0]); poly(m, [u0, y0, w0], [u1, y1, w0], [u1, y1, w1], [u0, y0, w1]);
    poly(m, [u0, y0, w0], [u0, y0, w1], [u0, y0 + h, w1], [u0, y0 + h, w0]); poly(m, [u1, y1, w1], [u1, y1, w0], [u1, y1 + h, w0], [u1, y1 + h, w1]);
  };
  // Any part drawn against a wall facing `side`: a from-to along the wall, y0-y1, from d0 to d1 out of it
  const on = (side, plane) => (m, a0, a1, y0, y1, d0, d1) => {
    if (side === "w") box(m, plane - d1, plane - d0, y0, y1, a0, a1, "e"); if (side === "e") box(m, plane + d0, plane + d1, y0, y1, a0, a1, "w");
    if (side === "n") box(m, a0, a1, y0, y1, plane - d1, plane - d0, "s"); if (side === "s") box(m, a0, a1, y0, y1, plane + d0, plane + d1, "n");
  };
  // A window or glass door: a dark frame round a pane set back in it, with upright (v) and level (h) bars
  const windowAt = (W, a0, a1, y0, y1, { v = [], h = [], f = 0.07, g = 0.025 } = {}) => {
    W("glass", a0 + f, a1 - f, y0 + f, y1 - f, 0, g);
    W("black", a0, a0 + f, y0, y1, 0, 0.065); W("black", a1 - f, a1, y0, y1, 0, 0.065);
    W("black", a0 + f, a1 - f, y0, y0 + f, 0, 0.065); W("black", a0 + f, a1 - f, y1 - f, y1, 0, 0.065);
    for (const x of v) W("black", x - 0.03, x + 0.03, y0 + f, y1 - f, 0, 0.05);
    for (const y of h) W("black", a0 + f, a1 - f, y - 0.015, y + 0.015, 0, 0.045);
  };
  const lamp = (W, a, y) => { W("black", a - 0.07, a + 0.07, y, y + 0.32, 0.03, 0.16); W("black", a - 0.05, a + 0.05, y + 0.08, y + 0.24, 0, 0.03); };
  // A level railing or picket fence along u or w
  const rail = (m, along, fix, a0, a1, y0, y1, { gap = 0.115, t = 0.02, post = 0.05, posts = 2, low = 0.1 } = {}) => {
    const put = (a, b, lo, hi, th) => along === "u" ? box(m, a, b, lo, hi, fix - th / 2, fix + th / 2) : box(m, fix - th / 2, fix + th / 2, lo, hi, a, b);
    const n = Math.max(1, Math.round((a1 - a0) / gap));
    put(a0, a1, y1 - 0.05, y1, t * 2); put(a0, a1, y0 + low, y0 + low + 0.04, t * 1.6);
    for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; along === "u" ? box(m, a - t / 2, a + t / 2, y0 + low + 0.04, y1 - 0.05, fix - t / 2, fix + t / 2, "tb") : box(m, fix - t / 2, fix + t / 2, y0 + low + 0.04, y1 - 0.05, a - t / 2, a + t / 2, "tb"); }
    for (let i = 0; i < posts; i++) { const a = a0 + (a1 - a0) * i / (posts - 1); put(a - post / 2, a + post / 2, y0, y1 + 0.04, post); }
  };
  // The railing of a stair from (u0, y0) up to (u1, y1)
  const stairRail = (m, w, u0, y0, u1, y1, { t = 0.02, bar = 0.05, high = 0.92, n = 18 } = {}) => {
    slope(m, u0, y0 + high, u1, y1 + high, bar, w - t, w + t); slope(m, u0, y0 + 0.14, u1, y1 + 0.14, 0.035, w - t * 0.8, w + t * 0.8);
    for (let i = 1; i < n; i++) { const u = u0 + (u1 - u0) * i / n, y = y0 + (y1 - y0) * i / n; box(m, u - t / 2, u + t / 2, y + 0.16, y + high + 0.02, w - t / 2, w + t / 2, "tb"); }
  };

  /* ---- plants ---- */
  const blob = (m, u, y, w, r, ry, rings, seg, prof) => {             // a lumpy round or pointed plant; prof(t) = its width at height t
    const P = [];
    for (let i = 0; i <= rings; i++) { const t = i / rings, row = []; for (let k = 0; k < seg; k++) { const a = (k + (i % 2) * 0.5) / seg * 2 * Math.PI, q = r * prof(t) * (0.78 + 0.44 * rnd()); row.push([u + q * Math.cos(a), y + t * ry, w + q * Math.sin(a)]); } P.push(row); }
    const mid = [u, y + ry * 0.4, w], tri = (...c) => polyN(m, mid, c);
    for (let i = 0; i < rings; i++) for (let k = 0; k < seg; k++) {
      const j = (k + 1) % seg, a = P[i][k], b = P[i][j], c = P[i + 1][k], d = P[i + 1][j];
      if (i % 2) { tri(a, c, b); tri(b, c, d); } else { tri(a, d, b); tri(a, c, d); }
    }
  };
  const evergreen = (u, w, h) => { blob("evergreen", u, 0.03, w, 0.31, h, 14, 11, (t) => 0.03 + 0.97 * Math.min(1, t * 6 + 0.55) * Math.pow(1 - t, 0.7)); };
  const shrub = (u, w, r) => blob("evergreen", u, 0.03, w, r, r * 1.5, 4, 7, (t) => 0.02 + Math.sqrt(Math.max(0, 1 - (t * 2 - 0.8) ** 2 / 1.45)));
  const tree = (u, w, h) => {
    const limb = (a, b, r0, r1) => { const k = 6, d = sub(b, a), l = Math.hypot(...d), e = d.map((v) => v / l), s = Math.abs(e[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const cr = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; let x = cr(s, e); const xl = Math.hypot(...x); x = x.map((v) => v / xl); const y = cr(e, x);
      const pt = (c, r, i) => { const t = i / k * 2 * Math.PI; return c.map((v, j) => v + r * (Math.cos(t) * x[j] + Math.sin(t) * y[j])); };
      for (let i = 0; i < k; i++) poly("bark", pt(a, r0, i), pt(a, r0, i + 1), pt(b, r1, i + 1), pt(b, r1, i)); };
    const top = [u + 0.1, h * 0.42, w]; limb([u, 0, w], top, 0.17, 0.12);
    const tips = [[0, 0.84, 0], [0.4, 0.66, -0.3]];
    for (let i = 0; i < 10; i++) { const a = i * 2.4 + rnd() * 0.4, q = h * (i < 6 ? 0.25 : 0.15); tips.push([Math.cos(a) * q, (i < 6 ? 0.52 : 0.7) + rnd() * 0.1, Math.sin(a) * q]); }
    for (const [du, f, dw] of tips) {
      const tip = [u + du, h * f, w + dw]; limb(top, tip, 0.08, 0.03);
      for (let i = 0; i < 185; i++) {                                 // leaf clusters: small cards on and in a round crown
        const a = rnd() * 6.283, c = rnd() * 2 - 1, q = h * 0.17 * Math.cbrt(0.3 + 0.7 * rnd()), s = Math.sqrt(1 - c * c), p = [tip[0] + q * s * Math.cos(a), tip[1] + q * c * 0.85, tip[2] + q * s * Math.sin(a)];
        const g = 0.17 + rnd() * 0.13, b = rnd() * 6.283, k = (rnd() - 0.5) * 1.3, e1 = [Math.cos(b) * g, k * g, Math.sin(b) * g], e2 = [-Math.sin(b) * g, (rnd() - 0.5) * g, Math.cos(b) * g];
        poly("leaf", p.map((v, j) => v - e1[j]), p.map((v, j) => v + e2[j]), p.map((v, j) => v + e1[j]), p.map((v, j) => v - e2[j]));
      }
    }
  };

  /* ---- one house, its garage and its yard, in lot coordinates ---- */
  function house({ white, transom }) {
    const sid = white ? "siding-white" : "siding-gray", pan = white ? "panel-white" : "panel-gray", strip = white ? "strip-white" : "strip-gray";
    const top = EAVE - 0.17, [Wf, Wb, Wn, Ws] = [on("w", F), on("e", B), on("n", -H), on("s", H)];
    // Walls: brick on the front and round its corners, lap siding on the rest, over a concrete foundation
    const bn = F + 1.2, bs = F + 0.6;
    const west = (m, w0, w1, y0, y1) => poly(m, [F, y0, w0], [F, y0, w1], [F, y1, w1], [F, y1, w0]);
    west("brick", -H, BAY0, 0, top); west("brick", BAY1, H, 0, top); west("brick", BAY0, BAY1, 0, BAYY + 0.05);
    west("brick", 0.3, 2.62, WELL - 0.03, 0);
    poly("brick", [bn, 0, -H], [F, 0, -H], [F, top, -H], [bn, top, -H]); poly("brick", [F, 0, H], [bs, 0, H], [bs, top, H], [F, top, H]);
    box("concrete", bn, B - 0.02, 0, 0.22, -H + 0.02, H - 0.02, "tbwe"); box("concrete", bs, B - 0.02, 0, 0.22, H - 0.05, H - 0.02, "tbwn"); box("concrete", B - 0.3, B - 0.02, 0, 0.22, -H + 0.02, H - 0.02, "tbwns");
    poly(sid, [B, 0.2, -H], [bn, 0.2, -H], [bn, top, -H], [B, top, -H]); poly(sid, [bs, 0.2, H], [B, 0.2, H], [B, top, H], [bs, top, H]);
    poly(sid, [B, 0.2, H], [B, 0.2, -H], [B, top, -H], [B, top, H]);
    // Black trim where brick meets siding and at the back corners; downspouts
    Wn("black", bn - 0.04, bn + 0.05, 0.2, top, 0, 0.03); Ws("black", bs - 0.04, bs + 0.05, 0.2, top, 0, 0.03);
    Wn("black", B - 0.09, B + 0.03, 0.2, top, 0, 0.03); Ws("black", B - 0.09, B + 0.03, 0.2, top, 0, 0.03); Wb("black", -H, -H + 0.09, 0.2, top, 0, 0.03); Wb("black", H - 0.09, H, 0.2, top, 0, 0.03);
    Ws("black", F + 0.12, F + 0.2, 0.1, top, 0.03, 0.1); Ws("black", B - 0.32, B - 0.24, 0.1, top, 0.03, 0.1); Wn("black", F + 0.3, F + 0.38, 0.1, top, 0.03, 0.1); Ws("black", 13.6, 13.68, 0.1, top, 0.03, 0.1); Wn("black", B - 0.32, B - 0.24, 0.1, top, 0.03, 0.1);

    // The roof: a low hip over the house, and the bay's steeper gable running back into it
    const u0 = F - OVER, u1 = B + OVER, h = H + OVER, rise = 1.55, R = EAVE + rise;
    poly("roof", [u0, EAVE, -h], [u0, EAVE, h], [u0 + h, R, 0]); poly("roof", [u1, EAVE, h], [u1, EAVE, -h], [u1 - h, R, 0]);
    poly("roof", [u0, EAVE, h], [u1, EAVE, h], [u1 - h, R, 0], [u0 + h, R, 0]); poly("roof", [u1, EAVE, -h], [u0, EAVE, -h], [u0 + h, R, 0], [u1 - h, R, 0]);
    box("black", u0, u1, EAVE - 0.2, EAVE, -h, h, "t");
    for (const s of [-1, 1]) box("black", u0, u1, EAVE - 0.11, EAVE + 0.02, s > 0 ? h : -h - 0.1, s > 0 ? h + 0.1 : -h);   // side gutters
    box("black", u1, u1 + 0.1, EAVE - 0.11, EAVE + 0.02, -h - 0.1, h + 0.1);
    box("black", u1 - h - 1.2, u1 - h - 1.05, R - 0.3, R + 0.25, 0.5, 0.65, "b"); box("black", u0 + 5.2, u0 + 5.5, R - 0.5, R + 0.02, -0.9, -0.6, "b");   // a plumbing vent and a roof vent

    // The bay: panels, trim strips, six windows in two rows of three, a gabled top
    const f = F - BAYOUT, c = (BAY0 + BAY1) / 2, bh = (BAY1 - BAY0) / 2, bo = bh + 0.2, bR = EAVE + 1.4, k = 1.4 / bo, W = on("w", f), yAt = (w) => bR - Math.abs(w - c) * k - 0.12;
    poly(pan, [f, BAYY, BAY0], [f, BAYY, BAY1], [f, yAt(BAY1), BAY1], [f, bR - 0.12, c], [f, yAt(BAY0), BAY0]);
    box(pan, f, F, BAYY, top + 0.05, BAY0, BAY1, "wetb"); box("black", f, F, BAYY, BAYY + 0.05, BAY0, BAY1, "wnste");
    const e = f - 0.22, back = u0 + 2.88;                             // the gable's front edge, and where it runs into the hip
    poly("roof", [e, EAVE, c + bo], [back, EAVE, c + bo], [back, bR, c], [e, bR, c]); poly("roof", [back, EAVE, c - bo], [e, EAVE, c - bo], [e, bR, c], [back, bR, c]);
    for (const s of [-1, 1]) {                                        // rake boards, the soffit behind them, the gutters
      const A = [c + s * bo, EAVE], T = [c, bR], q = (u, d) => [[u, A[1] - d, A[0]], [u, T[1] - d, T[0]]], face = (m, ...p) => poly(m, ...(s > 0 ? p : p.reverse()));
      const [a0, t0] = q(e, 0), [a1, t1] = q(e, 0.2), [b1, r1] = q(f + 0.04, 0.2);
      face("black", a1, a0, t0, t1); face("black", b1, a1, t1, r1);
      box("black", e, u0, EAVE - 0.2, EAVE, s > 0 ? c + bh - 0.02 : c - bo, s > 0 ? c + bo : c - bh + 0.02, "t");
    }
    const w3 = (BAY1 - BAY0 - 0.1) / 3, posts = [0, 1, 2, 3].map((i) => BAY0 + 0.05 + i * w3);
    posts.forEach((p, i) => W(strip, p - 0.05, p + 0.05, BAYY, i % 3 ? yAt(p + (p > c ? 0.05 : -0.05)) - 0.07 : yAt(p > c ? BAY1 : BAY0) - 0.1, 0, 0.03));
    for (const y of [2.0, 3.92, 4.94]) for (let i = 0; i < 3; i++) W(strip, posts[i] + 0.05, posts[i + 1] - 0.05, y - 0.045, y + 0.045, 0, 0.025);
    W(strip, BAY0, BAY1, BAYY, BAYY + 0.09, 0.0, 0.036);
    for (let i = 0; i < 3; i++) for (const y of [2.08, 5.03]) windowAt(W, posts[i] + 0.09, posts[i + 1] - 0.09, y, y + 1.74, { h: [y + 1.42] });
    for (const [side, w] of [["n", BAY0], ["s", BAY1]]) { const Q = on(side, w); for (const y of [2.0, 3.92, 4.94]) Q(strip, f, F, y - 0.045, y + 0.045, 0, 0.025); Q(strip, f - 0.03, f + 0.07, BAYY, top, 0, 0.03); }
    lamp(on("s", BAY1), F - 0.28, 3.25);
    // Garden windows under the bay
    for (let i = 0; i < 2; i++) windowAt(Wf, -1.75 + i * 1.0, -0.8 + i * 1.0, 0.14, 0.98);

    // The front door (its small window high up; 1421 has a transom over it) and the garden unit's door below
    const D0 = 1.68, D1 = 2.6, dt = FLOOR + 2.06;
    Wf("door", D0 - 0.09, D0, FLOOR, dt + 0.09, 0, 0.06); Wf("door", D1, D1 + 0.09, FLOOR, dt + 0.09, 0, 0.06); Wf("door", D0, D1, dt, dt + 0.09, 0, 0.06);
    Wf("door", D0, D1, FLOOR, dt, 0, 0.025);
    windowAt(Wf, D0 + 0.2, D1 - 0.2, dt - 0.55, dt - 0.2, { f: 0.025, g: 0.048 });
    for (const a of [D0 + 0.14, D0 + 0.52]) Wf("strip-white", a, a + 0.26, FLOOR + 0.22, dt - 0.72, 0, 0.045);
    Wf("black", D0 + 0.05, D0 + 0.1, FLOOR + 0.92, FLOOR + 1.2, 0, 0.07);
    if (transom) { Wf("door", D0 - 0.09, D1 + 0.09, dt + 0.42, dt + 0.5, 0, 0.06); Wf("glass", D0, D1, dt + 0.09, dt + 0.42, 0, 0.025); Wf("door", D0 - 0.09, D0, dt + 0.09, dt + 0.42, 0, 0.06); Wf("door", D1, D1 + 0.09, dt + 0.09, dt + 0.42, 0, 0.06); }
    Wf("concrete", D0 - 0.09, D1 + 0.09, FLOOR - 0.09, FLOOR, 0, 0.1);
    Wf("door", 1.62, 2.5, WELL, 1.24, 0, 0.03); Wf("glass", 1.86, 2.26, 0.55, 1.0, 0, 0.055); Wf("black", 1.68, 1.72, 0.18, 0.42, 0, 0.07);

    // Side and back windows, vents, the patio door
    windowAt(Wn, 12.0, 12.9, 5.0, 6.4, { h: [5.7] }); windowAt(Wn, 12.0, 12.9, 2.3, 3.7, { h: [3.0] }); windowAt(Wn, 17.2, 18.1, 5.0, 6.4, { h: [5.7] });
    windowAt(Ws, 11.8, 12.7, 5.6, 6.4);
    for (const [a, y] of [[15, 6.3], [14.6, 3.9]]) Ws("black", a, a + 0.16, y, y + 0.2, 0, 0.06);
    windowAt(Wb, -2.2, -0.6, 5.05, 6.45, { v: [-1.4], f: 0.1 }); windowAt(Wb, -1.6, 0.4, FLOOR, FLOOR + 2.15, { v: [-0.6], f: 0.1 }); lamp(Wb, -1.95, FLOOR + 1.45);
    Ws("concrete", B - 0.9, B - 0.6, 1.2, 1.7, 0, 0.14);              // the electric meter

    // The front stair: a steel landing, eight concrete treads, black stringers and railings
    const L = F - 1.2, y1 = FLOOR - 0.06, rz = y1 / 9, foot = L - 8 * 0.29, s0 = 1.53, s1 = 2.76;
    box("concrete", L, F, y1 - 0.06, y1, s0, s1, "e"); box("black", L, F, y1 - 0.28, y1 - 0.06, s0, s1, "e");
    for (let i = 0; i < 8; i++) box("concrete", foot + i * 0.29 - 0.02, foot + i * 0.29 + 0.3, (i + 1) * rz - 0.055, (i + 1) * rz, s0 + 0.024, s1 - 0.024);
    for (const w of [s0, s1 - 0.045]) { slope("black", foot - 0.05, 0.05, L, y1 - 0.24, 0.24, w, w + 0.045); }
    for (const w of [s0 + 0.022, s1 - 0.022]) { stairRail("black", w, foot, rz * 0.6, L, y1); box("black", foot - 0.03, foot + 0.03, 0.07, rz * 0.6 + 1.0, w - 0.03, w + 0.03); rail("black", "u", w, L, F - 0.1, y1, y1 + 0.97); }

    // The deck: boards, posts, railings, and a stair down to the walk
    const d1 = B + 2.4, dy = FLOOR - 0.08, a0 = -2.5, a1 = 1.9, st = 0.7;
    for (let i = 0; i < 17; i++) box("deck", B + 0.02 + i * 0.14, B + 0.02 + i * 0.14 + 0.132, dy - 0.035, dy, a0, a1, "w" + (i ? "" : "b"));
    box("deck", B + 0.02, d1 - 0.02, dy - 0.26, dy - 0.036, a0 + 0.03, a1 - 0.03, "w");
    for (const w of [a0 + 0.07, st, a1 - 0.07]) box("deck", d1 - 0.09, d1 + 0.05, 0, dy + 1.12, w - 0.07, w + 0.07, "b");
    const wood = { gap: 0.13, t: 0.035, post: 0.09 };
    rail("deck", "w", d1 - 0.02, a0 + 0.14, st - 0.07, dy, dy + 1.0, wood); rail("deck", "u", a0 + 0.07, B + 0.06, d1 - 0.09, dy, dy + 1.0, wood); rail("deck", "u", a1 - 0.07, B + 0.06, d1 - 0.09, dy, dy + 1.0, wood);
    const n = 8, r2 = dy / n, end = d1 + 0.05 + (n - 1) * 0.27;
    for (let i = 1; i < n; i++) { const u = d1 + 0.05 + (i - 1) * 0.27; box("deck", u - 0.02, u + 0.27, dy - i * r2 - 0.04, dy - i * r2, st + 0.06, a1 - 0.06); box("deck", u + 0.2, u + 0.23, dy - (i + 1) * r2 + 0.001, dy - i * r2 - 0.041, st + 0.06, a1 - 0.06); }
    for (const w of [st, a1 - 0.07]) { slope("deck", d1 + 0.05, dy - r2 - 0.26, end, 0.03, 0.24, w - 0.02, w + 0.02); stairRail("deck", w, d1 + 0.05, dy, end, r2, { t: 0.035, bar: 0.06, n: 14 }); box("deck", end - 0.05, end + 0.04, 0, r2 + 1.08, w - 0.045, w + 0.045, "b"); }
  }

  function garage(lot) {
    const sid = lot.white ? "siding-white" : "siding-gray", c = garageW(lot), a = c - GH, b = c + GH, y = 2.6, k = 0.36, R = y + (GH + 0.25) * k, wall = R - 0.25 * k - 0.1 + 0.01;
    const yw = y + 0.25 * k - 0.1;                                    // where the roof meets the walls
    box(sid, G0, G1, 0.12, yw, a, b, "tbwe"); box("concrete", G0 + 0.02, G1 - 0.02, 0, 0.13, a + 0.02, b - 0.02, "tb");
    poly(sid, [G0, 0.12, a], [G0, 0.12, b], [G0, yw, b], [G0, wall + 0.08, c], [G0, yw, a]); poly(sid, [G1, 0.12, b], [G1, 0.12, a], [G1, yw, a], [G1, wall + 0.08, c], [G1, yw, b]);
    const g0 = G0 - 0.25, g1 = G1 + 0.25, h = GH + 0.25;
    poly("roof", [g0, y, c + h], [g1, y, c + h], [g1, R, c], [g0, R, c]); poly("roof", [g1, y, c - h], [g0, y, c - h], [g0, R, c], [g1, R, c]);
    for (const s of [-1, 1]) {                                        // the edge boards and the soffit
      const face = (...p) => poly("black", ...(s > 0 ? p : p.reverse())), w = c + s * h, d = 0.14;
      face([g0, y - d, w], [g0, y, w], [g0, R, c], [g0, R - d, c]); face([g1, y, w], [g1, y - d, w], [g1, R - d, c], [g1, R, c]);
      face([g0, y - d, w], [g1, y - d, w], [g1, y, w], [g0, y, w]); face([g1, y - d, w], [g0, y - d, w], [g0, R - d, c], [g1, R - d, c]);
    }
    const Wf = on("w", G0), Wb = on("e", G1), Wn = on("n", a), Ws = on("s", b);
    for (const Q of [Wf, Wb]) { Q("black", a, a + 0.08, 0.12, yw - 0.02, 0, 0.03); Q("black", b - 0.08, b, 0.12, yw - 0.02, 0, 0.03); }
    for (const Q of [Wn, Ws]) { Q("black", G0 - 0.03, G0 + 0.08, 0.12, yw - 0.02, 0, 0.03); Q("black", G1 - 0.08, G1 + 0.03, 0.12, yw - 0.02, 0, 0.03); }
    const m = b - 0.95;                                               // the white side door, toward the walk
    Wf("black", m - 0.53, m - 0.45, 0.1, 2.24, 0, 0.05); Wf("black", m + 0.45, m + 0.53, 0.1, 2.24, 0, 0.05); Wf("black", m - 0.45, m + 0.45, 2.16, 2.24, 0, 0.05); Wf("door", m - 0.45, m + 0.45, 0.1, 2.16, 0, 0.025);
    for (const w of [m - 0.33, m + 0.05]) for (const [p, q] of [[0.3, 0.9], [1.05, 1.6], [1.72, 2.0]]) Wf("strip-white", w, w + 0.28, p, q, 0, 0.045);
    lamp(Wf, m - 0.85, 1.75);
    const v = 2.44, dn = lot.white ? "strip-white" : "panel-gray";    // the two-car door on the alley: four rows of panels
    Wb("black", c - v - 0.1, c - v, 0.05, 2.28, 0, 0.05); Wb("black", c + v, c + v + 0.1, 0.05, 2.28, 0, 0.05); Wb("black", c - v, c + v, 2.18, 2.28, 0, 0.05); Wb(dn, c - v, c + v, 0.05, 2.18, 0, 0.022);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const w = c - v + 0.09 + i * 0.795; Wb(dn, w, w + 0.7, 0.12 + r * 0.52, 0.54 + r * 0.52, 0, 0.045); }
  }

  function yard(lot) {
    const hw = lot.hw, gy = 0.03, ky = 0.075, g = garageW(lot), gs = g + GH, F1 = F + 0.05;
    const lawn = (u0, u1, w0, w1, m = "grass", y = gy) => box(m, u0, u1, 0, y, w0, w1, "b"), slab = (u0, u1, w0, w1) => box("concrete", u0, u1, 0, ky, w0, w1, "b");
    // Front lawn, laid round the garden entrance's well: its walk (w 0.3 to 1.4) and the floor under the stair's landing
    const q0 = 2.2, q1 = 4.1, p0 = 0.3, p1 = 1.42, p2 = 2.62;
    lawn(0, F1, -hw, p0 - 0.12); lawn(0, q0 - 0.04, p0 - 0.12, hw); lawn(q0 - 0.04, q1 - 0.12, p1 + 0.12, hw); lawn(q1 - 0.12, F1, p2 + 0.12, hw);
    lawn(F1, DEPTH - 0.03, -hw, hw);
    // The well at its real depth: four steps down, a floor, and curbed concrete walls
    for (let i = 0; i < 4; i++) box("concrete", q0 + i * 0.28, q0 + (i + 1) * 0.28, WELL, ky - (i + 1) * 0.16, p0, p1, "bns");
    box("concrete", q0 + 1.12, F, WELL - 0.05, WELL, p0, p1, "bnsw"); box("concrete", q1, F, WELL - 0.05, WELL, p1, p2, "bnsew");
    const cy = 0.2; box("concrete", q0, F, WELL, cy, p0 - 0.12, p0, "b"); box("concrete", q0, q1, WELL, cy, p1, p1 + 0.12, "b"); box("concrete", q1 - 0.12, q1, WELL, cy, p1 + 0.12, p2 + 0.12, "b"); box("concrete", q1, F, WELL, cy, p2, p2 + 0.12, "bw");
    rail("black", "u", p0 - 0.06, q0 + 0.05, F - 0.75, cy, cy + 0.85, { posts: 3 });
    // Walks: gate to stair, along the south side to the back, and across to the deck and the garage
    const s = H + 0.12, e = hw - 0.12, ds = 23.8 + 1.9;
    slab(0, q0, p0 - 0.12, 2.76); slab(1.0, q0, 2.76, s); slab(1.0, G0 - 1.6, s, e); slab(ds, ds + 1.2, 0.6, s); slab(G0 - 1.6, G0, gs - 1.6, e); slab(G0, G1, gs + 0.12, e); slab(G1, DEPTH, g - 2.6, g + 2.6);
    // Planting beds
    lawn(F - 1.15, F, -hw + 0.12, p0 - 0.14, "mulch", 0.055); lawn(F + 0.0, B + 2.3, -hw + 0.12, -H + 0.0, "mulch", 0.055); lawn(B, B + 2.3, -H, H + 0.1, "mulch", 0.055);
    for (const w of [-1.55, -0.75, 0.0]) shrub(F - 0.95, w, 0.21 + rnd() * 0.06);
    for (const u of [1.0, 2.0, 3.0]) evergreen(u, -hw + 0.5, 1.55 + rnd() * 0.35);
    if (hw > 4) for (const u of [0.55, 1.6, 2.7, 3.8]) evergreen(u, hw - 0.45, 1.6 + rnd() * 0.35); else evergreen(0.5, hw - 0.5, 1.55);
    // The black metal fence and gate; the wood fences from the front of the house to the garage
    const iron = { gap: 0.12, t: 0.018, post: 0.06, low: 0.08 }, x = 0.06, h = 1.3, k0 = 0.85, k1 = 2.05;
    rail("black", "w", x, -hw + 0.05, k0, 0, h, { ...iron, posts: 3 }); rail("black", "w", x, k1, hw - 0.05, 0, h, iron); rail("black", "w", x, k0 + 0.06, k1 - 0.06, 0.08, h - 0.04, { ...iron, post: 0.035, low: 0.04 });
    const wood0 = F + 0.7, wood1 = G0 + 0.2, sides = lot.north ? [-1, 1] : [1];
    for (const d of sides) {
      const w = d * (hw - 0.075); rail("black", "u", w, 0.1, wood0 - 0.06, 0, h, { ...iron, posts: 4 });
      box("fence", wood0 + 0.02, wood1 - 0.02, 0.05, 1.83, w - 0.012, w + 0.012);
      for (const y of [0.35, 1.0, 1.6]) box("deck", wood0, wood1, y, y + 0.085, d > 0 ? w - 0.05 : w + 0.012, d > 0 ? w - 0.012 : w + 0.05);
      for (let i = 0; i <= 10; i++) { const u = wood0 + 0.045 + (wood1 - wood0 - 0.09) * i / 10; box("deck", u - 0.045, u + 0.045, 0, 1.87, w - 0.048, w + 0.048, "b"); }
    }
    // The public strip in front: sidewalk, grass parkway, curb
    if (lot.id !== "1421") { const P = at; at = (u, w) => P(u + w * SKEW, w); }
    box("concrete", -1.85, lot.id === "1421" ? 0 : 0.03, 0, lot.id === "1421" ? ky : 0.07, -hw, hw, "b"); lawn(-5.25, -1.85, -hw, hw); box("concrete", -5.4, -5.25, 0, 0.1, -hw, hw, "b");
    if (lot.tree !== undefined) { tree(-3.6, lot.tree, 9.5); lawn(-4.2, -3.0, lot.tree - 0.6, lot.tree + 0.6, "mulch", 0.06); }
  }

  /* ---- the two graystones ---- */
  // Draw with a turned frame: (u, w) then runs u along `dir` from `o`, w to its right
  const turned = (o, dir, draw) => { const P = at, l = Math.hypot(...dir), [a, b] = [dir[0] / l, dir[1] / l]; at = (u, w) => P(o[0] + u * a - w * b, o[1] + u * b + w * a); draw(l); at = P; };
  // Draw on the wall from a to b (left to right, seen from outside): in it, u goes into the wall and w along it
  const facing = (a, b, draw) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d); turned(a, [d[1], -d[0]], () => draw(on("w", 0), l)); };
  // The outline moved out by d (in, if negative), with mitred corners
  const offset = (pts, d, closed) => pts.map((p, i) => {
    const n = pts.length, prev = i || closed ? pts[(i + n - 1) % n] : null, next = i < n - 1 || closed ? pts[(i + 1) % n] : null;
    const nor = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return [-y / l, x / l]; }, A = prev && nor(prev, p), Z = next && nor(p, next);
    if (!A || !Z) { const q = A || Z; return [p[0] + q[0] * d, p[1] + q[1] * d]; }
    const k = d / (1 + A[0] * Z[0] + A[1] * Z[1]); return [p[0] + (A[0] + Z[0]) * k, p[1] + (A[1] + Z[1]) * k];
  });
  // A moulding or coping along walls: from y0 to y1, `out` proud at the top (`low` at the foot), reaching `inn` in over the wall
  const band = (m, pts, y0, y1, out, { inn = 0, low = out, closed = false } = {}) => {
    const T = offset(pts, out, closed), L = offset(pts, low, closed), I = offset(pts, -inn, closed), J = low > 0 ? pts : I, n = pts.length;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, V = (a, y) => [a[0], y, a[1]];
      poly(m, V(L[i], y0), V(L[j], y0), V(T[j], y1), V(T[i], y1)); poly(m, V(T[i], y1), V(T[j], y1), V(I[j], y1), V(I[i], y1)); poly(m, V(J[i], y0), V(J[j], y0), V(L[j], y0), V(L[i], y0));
      if (inn) poly(m, V(I[j], y0), V(I[i], y0), V(I[i], y1), V(I[j], y1));
    }
    if (!closed) for (const [i, s] of [[0, 1], [n - 1, -1]]) { const c = [[...L[i]], [...T[i]], [...I[i]]], q = [[c[0][0], y0, c[0][1]], [c[1][0], y1, c[1][1]], [c[2][0], y1, c[2][1]], [J[i][0], y0, J[i][1]]]; poly(m, ...(s > 0 ? q : q.reverse())); }
  };
  // The inside face of a parapet
  const inside = (m, pts, y0, y1, t, closed) => { const I = offset(pts, -t, closed), n = pts.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = I[i], b = I[(i + 1) % n]; poly(m, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]]); } };
  const floorOf = (m, pts, y) => { for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([u, w]) => new THREE.Vector2(u, w)), [])) { const [a, b, c] = t.map((i) => pts[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0; poly(m, ...(up ? [a, b, c] : [a, c, b]).map(([u, w]) => [u, y, w])); } };
  // A wall of length l, from y0 to y1, cut round its openings [a0, a1, y0, y1, fill]; `fill` names a patch laid flush instead.
  // With `rough`, every piece is faced in pillowed blocks
  const wall = (m, l, y0, y1, holes = [], rough = 0) => {
    const xs = [...new Set([0, l, ...holes.flatMap((h) => [h[0], h[1]])])].sort((a, b) => a - b), piece = (n, a, b, c, d) => {
      if (d - c < 0.01) return; poly(n, [0, c, a], [0, c, b], [0, d, b], [0, d, a]); if (!rough || n !== m || b - a < 0.12) return;
      const rows = Math.max(1, Math.round((d - c) / 0.36)), rh = (d - c) / rows;
      for (let r = 0; r < rows; r++) { const k = Math.max(1, Math.round((b - a) / 0.72)), cut = [a]; for (let i = 1; i < k; i++) cut.push(a + (b - a) * (i + (r % 2 ? 0.22 : -0.2) + (rnd() - 0.5) * 0.2) / k); cut.push(b);
        for (let i = 0; i < k; i++) { const p = cut[i] + 0.012, q = cut[i + 1] - 0.012, e = c + r * rh + 0.012, f = c + (r + 1) * rh - 0.012, t = () => 0.022 + rnd() * 0.04, z = Math.min(0.045, (q - p) / 4), A = [[0, e, p], [0, e, q], [0, f, q], [0, f, p]], Z = [[-t(), e + z, p + z], [-t(), e + z, q - z], [-t(), f - z, q - z], [-t(), f - z, p + z]], mid = [-t() - 0.004, (e + f) / 2, (p + q) / 2 + (rnd() - 0.5) * 0.1];
          for (let j = 0; j < 4; j++) { const g = (j + 1) % 4; poly(m, A[j], A[g], Z[g]); poly(m, A[j], Z[g], Z[j]); poly(m, Z[j], Z[g], mid); } } }
    };
    for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1]; if (b - a < 0.005) continue; let y = y0; for (const h of holes.filter((h) => h[0] < b - 0.002 && h[1] > a + 0.002).sort((p, q) => p[2] - q[2])) { piece(m, a, b, y, h[2]); if (h[4] && a === h[0]) poly(h[4], [0, h[2], a], [0, h[2], h[1]], [0, h[3], h[1]], [0, h[3], a]); y = h[3]; } piece(m, a, b, y, y1); }
  };
  // A sash window set back in its opening; `arch` gives it a brick segmental head; `door` a paneled door under a transom
  const D = 0.14;
  const sash = (W, m, [a, b, c, d], { frame = "sash", trim = "black", arch = null, sill = "stone-smooth", lintel = null, door = null } = {}) => {
    poly(m, [0, c, a], [0, d, a], [D, d, a], [D, c, a]); poly(m, [0, d, b], [0, c, b], [D, c, b], [D, d, b]); poly(m, [0, d, a], [0, d, b], [D, d, b], [D, d, a]); poly(m, [0, c, b], [0, c, a], [D, c, a], [D, c, b]);
    poly("glass", [D, c, a], [D, c, b], [D, d, b], [D, d, a]);
    const f = 0.055, i = 0.05, y = c + (d - c) * 0.5, bar = (n, p, q, e, g, t) => W(n, p, q, e, g, -D, t);
    bar(trim, a - 0.02, a + f, c - 0.02, d + 0.02, -0.04); bar(trim, b - f, b + 0.02, c - 0.02, d + 0.02, -0.04); bar(trim, a + f, b - f, d - f, d + 0.02, -0.04); bar(trim, a + f, b - f, c - 0.02, c + f, -0.04);
    if (door) { const t = d - 0.5; bar(door, a + f, b - f, c + f, t, -0.09); bar(trim, a + f, b - f, t, t + 0.07, -0.04); bar("glass", a + f + 0.14, b - f - 0.14, c + 1.0, t - 0.16, -0.065); }
    else { bar(frame, a + f, a + f + i, c + f, d - f, -0.075); bar(frame, b - f - i, b - f, c + f, d - f, -0.075); bar(frame, a + f + i, b - f - i, d - f - i, d - f, -0.075); bar(frame, a + f + i, b - f - i, c + f, c + f + i, -0.075); bar(frame, a + f + i, b - f - i, y - 0.03, y + 0.03, -0.06); }
    if (sill) W(sill, a - 0.1, b + 0.1, c - 0.13, c, 0, 0.09);
    if (lintel) W(lintel, a - 0.16, b + 0.16, d, d + 0.3, 0, 0.1);
    if (arch) {                                                       // the curve is cut in brick below the opening's square top
      const n = 8, R = 0.16, yy = (x) => d - R * (2 * (x - a) / (b - a) - 1) ** 2, p = -0.028, e = 0.24;
      for (let k = 0; k < n; k++) { const x = a + (b - a) * k / n, z = a + (b - a) * (k + 1) / n, s = yy(x), t = yy(z);
        poly(arch, [p, s, x], [p, t, z], [p, t + e, z], [p, s + e, x]); poly(arch, [p, s + e, x], [p, t + e, z], [0, t + e, z], [0, s + e, x]); poly(arch, [D, s, x], [D, t, z], [p, t, z], [p, s, x]); }
      poly(arch, [0, d - R, a], [p, d - R, a], [p, d - R + e, a], [0, d - R + e, a]); poly(arch, [p, d - R, b], [0, d - R, b], [0, d - R + e, b], [p, d - R + e, b]);
    }
  };
  // Round stone: a stack of [height, radius] rings
  const turning = (m, u, w, rings, seg = 24) => { for (let i = 0; i < rings.length - 1; i++) { const [y0, r0] = rings[i], [y1, r1] = rings[i + 1]; if (y1 - y0 < 0.001 && Math.abs(r1 - r0) < 0.001) continue;
    const l = Math.hypot(y1 - y0, r0 - r1), nr = (y1 - y0) / l, ny = (r0 - r1) / l, N = ([x, , z]) => { const q = Math.hypot(x - u, z - w) || 1; return [(x - u) / q * nr, ny, (z - w) / q * nr]; };
    for (let k = 0; k < seg; k++) { const p = (r, y, j) => [u + r * Math.cos(j / seg * 2 * Math.PI), y, w + r * Math.sin(j / seg * 2 * Math.PI)]; polyN(m, N, r1 > 0.001 ? [p(r0, y0, k + 1), p(r0, y0, k), p(r1, y1, k), p(r1, y1, k + 1)] : [p(r0, y0, k + 1), p(r0, y0, k), p(0, y1, k)]); } } };
  // A scroll: a drum lying along w, stepped at its ends like a volute
  const scroll = (m, u, y, w0, w1, r) => { const n = 14, P = (q, w, j) => [u + q * Math.cos(j / n * 2 * Math.PI), y + q * Math.sin(j / n * 2 * Math.PI), w];
    for (let j = 0; j < n; j++) { poly(m, P(r, w0, j), P(r, w0, j + 1), P(r, w1, j + 1), P(r, w1, j)); for (const [w, s] of [[w0, -1], [w1, 1]]) { const o = (q, z, e) => P(q, z, e), a = [o(r, w, j), o(r, w, j + 1), o(r * 0.62, w, j + 1), o(r * 0.62, w, j)], b = [o(r * 0.62, w, j), o(r * 0.62, w, j + 1), [u, y, w + s * 0.045]]; poly(m, ...(s > 0 ? a : a.reverse())); poly(m, ...(s > 0 ? b : b.reverse())); } } };
  const column = (u, w, y0, y1, r) => {
    box("stone-smooth", u - r * 1.45, u + r * 1.45, y0, y0 + 0.14, w - r * 1.45, w + r * 1.45, "b");
    turning("stone-smooth", u, w, [[y0 + 0.14, r * 1.32], [y0 + 0.2, r * 1.38], [y0 + 0.26, r * 1.3], [y0 + 0.29, r * 1.1], [y0 + 0.35, r], [(y0 + y1) / 2, r * 0.97], [y1 - 0.34, r * 0.86], [y1 - 0.3, r * 1.0], [y1 - 0.26, r * 0.9], [y1 - 0.12, r * 1.05]]);
    scroll("stone-smooth", u - r * 1.05, y1 - 0.2, w - r * 1.1, w + r * 1.1, 0.115); scroll("stone-smooth", u + r * 1.05, y1 - 0.2, w - r * 1.1, w + r * 1.1, 0.115);
    box("stone-smooth", u - r * 1.5, u + r * 1.5, y1 - 0.1, y1, w - r * 1.5, w + r * 1.5, "t");
  };
  // A straight flight rising from y0 to y1 along `dir`; o is its foot, on its left side
  const flight = (m, o, dir, width, y0, y1, { run = 0.27, open = true, rails = [0, 1], railing = m, thin = 0.035 } = {}) => turned(o, dir, () => {
    const n = Math.max(2, Math.round((y1 - y0) / 0.185)), h = (y1 - y0) / n, L = (n - 1) * run;
    for (let i = 0; i < n - 1; i++) open ? box(m, i * run - 0.02, (i + 1) * run + 0.01, y0 + (i + 1) * h - 0.045, y0 + (i + 1) * h, 0.03, width - 0.03) : box(m, i * run, L, y0 + i * h, y0 + (i + 1) * h, 0, width, "be");
    if (open) for (const w of [0, width - 0.045]) slope(m, 0, y0 + 0.01, L, y1 - h - 0.02, 0.22, w, w + 0.045);
    for (const k of rails) { const w = k ? width - 0.03 : 0.03; stairRail(railing, w, 0, y0 + h, L, y1, { t: thin, bar: 0.055, n: Math.max(6, Math.round(L / 0.14)) }); box(railing, -0.04, 0.04, y0, y0 + h + 1.0, w - 0.035, w + 0.035, "b"); }
  });
  const chimney = (m, u, w, a, b, y0, y1) => { box(m, u, u + a, y0, y1, w, w + b, "b"); box("stone-soot", u - 0.05, u + a + 0.05, y1, y1 + 0.1, w - 0.05, w + b + 0.05); for (const k of [0.27, 0.73]) turning("render", u + a * k, w + b / 2, [[y1 + 0.1, 0.11], [y1 + 0.36, 0.09], [y1 + 0.361, 0]], 12); };
  const pipe = (u, w, y, h) => turning("stone-soot", u, w, [[y, 0.05], [y + h, 0.05], [y + h + 0.001, 0]], 10);
  const hatch = (u, w, y) => { box("stone-soot", u, u + 1.2, y, y + 0.3, w, w + 0.8, "b"); box("flat-roof", u - 0.05, u + 1.25, y + 0.3, y + 0.36, w - 0.05, w + 0.85); };
  const downpipe = (W, a, y0, y1) => W("stone-soot", a, a + 0.09, y0, y1, 0.03, 0.12);

  function graystone1439({ outline: O }) {
    const S = "stone-1439", smooth = "stone-smooth", C = "common-brick", [f0, f1, b1, b2, f2, s1, s2, k1, k2, n1, n2] = O;
    const front = [f0, f1, b1, b2, f2], PF = 1.25, R1 = 8.25, R2 = 7.85, T1 = 8.68, T2 = 8.2, base = 1.12;
    // The rough limestone front: basement, first and second floors, between smooth bands; its windows and door
    const lo = (a, b) => [a, b, 1.72, 3.86], up = (a, b) => [a, b, 5.12, 7.0], cel = (a, b) => [a, b, 0.32, 0.92];
    front.slice(0, -1).forEach((a, i) => facing(a, front[i + 1], (W, l) => {
      const c = l / 2, h = i === 2 ? 0.6 : 0.42, holes = i ? [cel(c - h * 0.8, c + h * 0.8), lo(c - h, c + h), up(c - h, c + h)] : [[0.5, 1.6, PF, 3.8], up(0.75, 1.65)];
      if (i === 1) holes.shift();                                     // (the porch covers the basement here)
      wall(S, l, 0, 7.5, holes, 1);
      holes.forEach((q, k) => sash(W, smooth, q, !i && !k ? { sill: null, door: "stone-soot", trim: "black" } : i > 1 && !k ? { sill: null } : { sill: null, lintel: smooth }));
      wall(smooth, l, 7.5, T1 + 0.05);
    }));
    band(smooth, front, base, base + 0.2, 0.13); band(smooth, front.slice(1), 1.58, 1.72, 0.12); band(smooth, front, 4.94, 5.12, 0.13); band("stone-soot", front, 7.42, 7.56, 0.16, { low: 0.12 });
    band("stone-soot", front, 7.56, 7.8, 0.36, { low: 0.17 }); band(smooth, front, 7.8, 7.87, 0.38);   // the cornice
    // The sides: mottled common brick, patched, with the rendered strip along the top; stone returned round the corner
    const y1 = 7.98, seg = { arch: "common-red" }, blind = (p) => [...p, "render"];
    facing(f2, s1, (W, l) => { wall(S, 0.45, 0, y1, [], 1); turned([0, 0.45], [1, 0], () => wall(C, l - 0.45, 0, y1, [[2.1, 3.5, 5.6, 6.6, "common-red"], [5.2, 6.1, 1.4, 3.1, "common-red"], [6.9, 7.8, 6.9, 7.5, "common-red"]])); wall("render", l, y1, T1 + 0.05); W("black", 3.6, 3.63, 2.4, 6.2, 0.02, 0.045); });
    facing(s1, s2, (W, l) => { wall(C, l, 0, R2); wall("render", l, R2, T2 + 0.05); });
    const side = [[1.0, 1.9, 5.0, 6.7], [1.0, 1.9, 1.7, 3.4], [3.9, 4.8, 5.0, 6.7], [3.9, 4.8, 1.7, 3.4]];
    facing(s2, k1, (W, l) => { wall(C, l, 0, 7.5, [...side, [2.4, 3.3, 2.0, 3.2, "common-red"]]); wall("render", l, 7.5, T2 + 0.05); side.forEach((q) => sash(W, C, q, seg)); });
    facing(k2, n1, (W, l) => { wall(C, l, 0, 7.5, side); wall("render", l, 7.5, T2 + 0.05); side.forEach((q) => sash(W, C, q, seg)); });
    facing(n1, n2, (W, l) => { wall(C, l, 0, y1); wall("render", l, y1, T1 + 0.05); });
    facing(n2, f0, (W, l) => { const h = [[1.6, 2.5, 5.0, 6.7], [1.6, 2.5, 1.7, 3.4]]; wall(C, l - 0.45, 0, y1, [...h, [4.6, 5.9, 3.6, 4.7, "common-red"]]); turned([0, l - 0.45], [1, 0], () => wall(S, 0.45, 0, y1, [], 1)); wall("render", l, y1, T1 + 0.05); h.forEach((q) => sash(W, C, q, seg)); });
    // The back: gray paint over the brick, segmental heads, a gutter and no parapet
    const hb = [[0.85, 1.85, 5.15, 7.0], [2.9, 3.75, 4.55, 6.95], [4.45, 4.95, 5.5, 6.9], [0.85, 1.85, 1.75, 3.6], [2.9, 3.75, PF, 3.65], [4.45, 4.95, 2.3, 3.6]], P = "painted-brick";
    facing(k1, k2, (W, l) => { wall(P, l, 0, R2 - 0.02, hb); hb.forEach((q, i) => sash(W, P, q, { arch: P, sill: i % 3 === 1 ? null : P, door: i % 3 === 1 ? "black" : null, trim: i % 3 ? "black" : "sash" }));
      for (const q of [hb[2], hb[5]]) for (let i = 1; i < 5; i++) W("black", q[0] + i * 0.1 - 0.008, q[0] + i * 0.1 + 0.008, q[2] + 0.05, q[3] - 0.18, -0.03, -0.01);
      W("stone-soot", -0.02, l + 0.02, R2 - 0.13, R2 + 0.05, 0, 0.16); downpipe(W, 0.2, 0.1, R2 - 0.13); });
    // Roofs: worn gray, the back one lower; parapets with tile copings
    const A = [f0, f1, b1, b2, f2, s1, n2], E = [s1, s2, k1, k2, n1, n2], In = offset(A, -0.01, true);
    floorOf("flat-roof", In, R1); inside(C, A, R1, T1 + 0.05, 0.27, true); poly(C, [12.6, R2, 2.8], [12.6, R2, -2.6], [12.6, T1 + 0.05, -2.6], [12.6, T1 + 0.05, 2.8]);
    band("stone-soot", [f2, s1, n2, f0], T1 + 0.05, T1 + 0.13, 0.04, { inn: 0.3 }); band(smooth, front, T1 + 0.05, T1 + 0.2, 0.07, { inn: 0.32 });
    floorOf("flat-roof", E, R2 + 0.02); for (const s of [[s1, s2, k1], [k2, n1]]) { inside(C, s, R2, T2 + 0.05, 0.27); band("stone-soot", s, T2 + 0.05, T2 + 0.13, 0.04, { inn: 0.3 }); }
    for (const [u, w] of [[4.02, -3.48], [4.02, 2.42]]) { box(smooth, u, u + 0.44, T1 + 0.21, 9.1, w, w + 0.36, "b"); box("stone-soot", u - 0.06, u + 0.5, 9.1, 9.2, w - 0.06, w + 0.42); }
    for (const [w, h] of [[0.1, 9.02], [1.7, 9.02]]) box(smooth, 2.86, 3.16, T1 + 0.21, h, w, w + 0.3, "b");
    chimney(C, 11.5, 2.02, 0.75, 0.5, R1 - 0.02, 9.5); hatch(8.2, 1.2, R1); pipe(9.4, -1.6, R1, 0.6); pipe(15.5, 0.8, R2, 0.55); pipe(16.6, -1.4, R2, 0.4);
    // The porch: stone floor on a rough base, one round column at the outer corner and a scrolled bracket on the bay,
    // a carved balcony front, stone steps between cheek blocks, iron handrails
    const U0 = 2.35, N = -3.45, M = 0.05, L0 = 3.86, L1 = 4.3;
    turned([U0, N], [1, 0], () => wall(S, M - N, 0, PF - 0.12, [], 1)); facing([4, N], [U0, N], (W, l) => wall(S, l, 0, PF - 0.12, [], 1)); facing([U0, M], [2.97, M], (W, l) => wall(S, l, 0, PF - 0.12));
    box(smooth, U0 - 0.06, 4, PF - 0.12, PF, N - 0.05, M + 0.02, "e");
    column(U0 + 0.3, N + 0.33, PF, L0, 0.2); box(smooth, 3.86, 4, PF, L0, N + 0.05, N + 0.45, "e");
    box(smooth, U0, 4, L0, L1, N, M, "e"); box("stone-soot", U0 - 0.1, 4, L1, L1 + 0.1, N - 0.1, M + 0.06, "e");
    box(smooth, 2.62, 3.1, L0 - 0.26, L0, M - 0.3, M, "t"); scroll(smooth, 2.76, L0 - 0.27, M - 0.33, M + 0.03, 0.17); scroll(smooth, 2.95, L0 - 0.47, M - 0.27, M - 0.02, 0.11);
    const y0 = L1 + 0.1, yt = 5.08;
    box(smooth, U0 + 0.1, U0 + 0.24, y0, yt, N + 0.3, M - 0.2, "b"); box(smooth, U0 + 0.34, 3.99, y0, yt, N + 0.08, N + 0.22, "b");
    for (const w of [N, M - 0.3]) box(smooth, U0, U0 + 0.34, y0, yt, w, w + 0.32, "b"); box("stone-soot", U0 - 0.06, U0 + 0.4, yt, yt + 0.12, N - 0.06, M + 0.05); box("stone-soot", U0 + 0.4, 3.99, yt, yt + 0.12, N - 0.04, N + 0.32, "w");
    for (let i = 0; i < 7; i++) { const w = N + 0.56 + i * 0.39; leafy(U0 + 0.1, y0 + 0.31, w, i % 2 ? 0.75 : 1); }
    const e0 = -2.95, e1 = -1.35; flight(smooth, [U0 - 0.06 - 6 * 0.29, e0], [1, 0], e1 - e0, 0, PF, { run: 0.29, open: false, railing: "black", thin: 0.018 });
    for (const w of [e0 - 0.36, e1 + 0.03]) { box(S, 1.2, U0 - 0.02, 0, 0.62, w, w + 0.33, "b"); box(smooth, 1.55, U0 - 0.03, 0.62, 1.16, w + 0.02, w + 0.31, "b"); }
    // The wood back porches: a deck at each floor, and stairs that turn on a landing past the house's north side
    const Q = "oldwood-1439", rl = { gap: 0.13, t: 0.032, post: 0.09, low: 0.12 }, X = 18.52, Y2 = 4.5, Y1 = PF - 0.05, Ym = 2.7;
    const deck = (u0, u1, w0, w1, y) => { box(Q, u0, u1, y - 0.05, y, w0, w1); box(Q, u0 + 0.05, u1 - 0.05, y - 0.27, y - 0.052, w0 + 0.05, w1 - 0.05, "t"); };
    const post = (u, w, y) => box(Q, u - 0.06, u + 0.06, 0, y, w - 0.06, w + 0.06, "b");
    deck(X, 20.05, -2.5, 1.0, Y2); deck(20.06, 20.95, 0.1, 1.0, Y2); deck(X, 20.05, -2.5, 1.0, Y1); deck(20.06, 21.95, -3.6, -2.4, Ym);
    for (const [u, w, y] of [[19.98, -2.42, Y2 + 1.05], [19.98, 0.05, Y2 + 1.05], [20.88, 0.92, Y2 + 1.05], [18.62, 0.92, Y2 + 1.05], [20.14, -3.52, Ym + 1.05], [21.87, -3.52, Ym + 1.05], [21.87, -2.42, Ym + 1.05]]) post(u, w, y);
    rail(Q, "w", 20.0, -2.36, 0.0, Y2, Y2 + 0.98, rl); rail(Q, "u", 0.92, 18.68, 20.82, Y2, Y2 + 0.98, rl); rail(Q, "u", -2.42, 18.56, 19.92, Y2, Y2 + 0.98, rl); rail(Q, "w", 20.88, 0.16, 0.86, Y2, Y2 + 0.98, rl);
    rail(Q, "w", 20.0, -2.36, 0.94, Y1, Y1 + 0.98, rl); rail(Q, "u", -2.42, 18.56, 19.92, Y1, Y1 + 0.98, rl); rail(Q, "u", -3.52, 20.2, 21.8, Ym, Ym + 0.98, rl); rail(Q, "w", 21.87, -3.46, -2.48, Ym, Ym + 0.98, rl);
    flight(Q, [20.95, -2.4], [0, 1], 0.86, Ym, Y2, { run: 0.275 }); flight(Q, [21.05, 1.24], [0, -1], 0.86, 0, Ym, { run: 0.26 }); flight(Q, [18.7, 2.36], [0, -1], 1.1, 0, Y1, { run: 0.27 });
  }
  // One carved leaf of the balcony front: a boss with lobes round it (a simple pattern, not a copy)
  function leafy(u, y, w, k) {
    const lobe = (dy, dw, r) => { const n = 10, c = [u - 0.13 * k, y + dy, w + dw], N = ([a, b, d]) => unit([(a - u - 0.02), (b - y - dy) * 1.2, (d - w - dw) * 1.2]); for (let j = 0; j < n; j++) { const p = (q, x, i) => [x, y + dy + q * Math.sin(i / n * 6.2832), w + dw + q * Math.cos(i / n * 6.2832)]; polyN("stone-smooth", N, [p(r * 0.72, u - 0.08 * k, j + 1), p(r * 0.72, u - 0.08 * k, j), p(r, u + 0.02, j), p(r, u + 0.02, j + 1)]); polyN("stone-smooth", N, [c, p(r * 0.72, u - 0.08 * k, j), p(r * 0.72, u - 0.08 * k, j + 1)]); } };
    lobe(0, 0, 0.09); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.2832 + (k < 1 ? 0.6 : 1.57); lobe(Math.sin(a) * 0.155 * (0.9 + k * 0.1), Math.cos(a) * 0.14, 0.078); }
  }

  function graystone1429({ outline: O }) {
    const S = "stone-1429", smooth = "stone-smooth", C = "common-brick", front = O.slice(0, 5), PF = 1.6, R = 12.08, T = 12.42;
    // The front, three stories over a raised basement: the angled bay, the entrance beside it, a rough strip at the corner
    const rows = [[2.35, 4.35], [5.75, 7.7], [9.05, 10.95]];
    front.slice(0, -1).forEach((a, i) => facing(a, front[i + 1], (W, l) => {
      const c = l / 2, door = i === 3, h = i === 1 ? 0.6 : 0.42, x = door ? [0.75, 1.6] : [c - h, c + h], holes = rows.map(([p, q]) => [...x, p, q]);
      if (door) { holes[0] = [0.62, 1.72, PF, 4.15]; wall(S, l - 0.42, 0, PF); wall("redpaint", l - 0.42, PF, 4.35, [holes[0]]); wall(S, l - 0.42, 4.35, 11.4, holes.slice(1)); turned([0, l - 0.42], [1, 0], () => wall(S, 0.42, 0, 11.4, [], 1)); }
      else { holes.unshift([c - h * 0.8, c + h * 0.8, 0.45, 1.15]); wall(S, l, 0, 11.4, holes); }
      holes.forEach((q, k) => sash(W, door && !k ? "redpaint" : smooth, q, { sill: null, trim: "sash", door: door && !k ? "stone-soot" : null, lintel: (door ? k : k > 0) ? smooth : null }));
      wall(smooth, l, 11.4, T + 0.05); if (!door && l > 1.5) W(smooth, 0.25, l - 0.25, 11.95, 12.3, 0, 0.035);
    }));
    band(smooth, front, 1.42, 1.6, 0.12); for (const y of [5.75, 9.05]) { band(smooth, front, y - 0.2, y - 0.06, 0.1); band("stone-soot", front, y - 0.06, y, 0.16); }
    band(smooth, front, 11.3, 11.42, 0.1, { low: 0.06 }); band("stone-soot", front, 11.42, 11.68, 0.36, { low: 0.13 }); band(smooth, front, 11.68, 11.75, 0.38);
    // The sides: common brick, redder and patched near the top, a rendered edge; windows in the light wells and on the north
    const yr = 9.7, ye = 11.75;
    const brickSide = (l, holes, patch = []) => { const cut = (y0, y1) => [...holes, ...patch].filter((h) => h[2] < y1 && h[3] > y0); wall(C, l, 0, yr, cut(0, yr)); wall("common-red", l, yr, ye, cut(yr, ye)); wall("render", l, ye, T + 0.05); };
    const lev = [[2.5, 4.2], [5.9, 7.6], [9.75, 11.35]], side = (xs) => xs.flatMap((x) => lev.map(([p, q]) => [x, x + 0.9, p, q])), seg = { arch: "common-red" };
    // [corner to start at, a window column's place, patches]
    const south = [[4, null, [[2.2, 3.9, 6.2, 7.4, "common-red"]]], [5, null, []], [6, 0.5, []], [7, null, []], [8, null, [[1.0, 2.3, 3.0, 4.6, "common-red"]]], [9, null, []], [10, 0.5, []], [11, null, []], [12, null, [[1.6, 3.4, 4.4, 5.6, "common-red"], [6.2, 7.0, 7.8, 9.0, "render"]]]];
    for (const [i, x, patch] of south) facing(O[i], O[i + 1], (W, l) => { const h = x === null ? [] : side([x]); brickSide(l, h, patch); h.forEach((q) => sash(W, C, q, seg)); });
    facing(O[14], O[0], (W, l) => { const h = side([3.4, 8.6, 14.2, 20.4]); brickSide(l, h, [[11.0, 12.8, 5.0, 6.4, "common-red"], [17.0, 18.6, 8.0, 9.3, "common-red"]]); h.forEach((q) => sash(W, C, q, seg)); downpipe(W, 6.6, 0.1, 11.9); });
    facing(O[12], O[13], (W) => downpipe(W, 5.2, 0.1, 11.9));
    // The back: plain brick, a door and a window at each floor onto the wood porches
    const fl = [PF, 5.0, 8.3], hb = fl.flatMap((y) => [[1.1, 2.1, y + 0.75, y + 2.5], [3.9, 4.8, y, y + 2.45]]);
    facing(O[13], O[14], (W, l) => { wall(C, l, 0, ye, hb); wall("render", l, ye, T + 0.05); hb.forEach((q, i) => sash(W, C, q, { arch: "common-red", door: i % 2 ? "redpaint" : null, sill: i % 2 ? null : smooth })); });
    // The roof: worn silver-gray, with its parapet, stepped front, chimney, hatch and pipes
    floorOf("flat-roof", offset(O, -0.01, true), R); inside(C, O, R, T + 0.05, 0.25, true); band("stone-soot", [...O.slice(4), O[0]], T + 0.05, T + 0.13, 0.04, { inn: 0.28 }); band(smooth, front, T + 0.05, T + 0.22, 0.07, { inn: 0.3 });
    for (const [u, w, h] of [[4.02, -2.93, 13.0], [2.88, -1.98, 12.9], [2.88, 0.02, 12.9], [4.02, 0.98, 13.0], [4.02, 3.28, 13.1]]) { box(smooth, u, u + 0.4, T + 0.23, h, w, w + 0.36, "b"); box("stone-soot", u - 0.06, u + 0.46, h, h + 0.1, w - 0.06, w + 0.42); }
    chimney("common-red", 20.9, 2.75, 0.95, 0.6, R - 0.02, 13.9); hatch(8.4, 2.0, R); for (const [u, w, h] of [[7.5, -1.2, 0.5], [14.6, 0.8, 0.6], [16.8, -1.0, 0.4], [22.6, -0.9, 0.6], [27.0, 1.2, 0.45]]) pipe(u, w, R, h);
    // The porch: two round columns, a plain stone balcony front, steps between stone cheeks
    const U0 = 2.25, N = 1.42, M = 3.6, L0 = 4.05, L1 = 4.5;
    turned([U0, N], [1, 0], () => wall(S, M - N, 0, PF - 0.12, [], 1)); facing([3.98, N], [U0, N], (W, l) => wall(S, l, 0, PF - 0.12)); facing([U0, M], [4, M], (W, l) => wall(S, l, 0, PF - 0.12, [], 1));
    box(smooth, U0 - 0.06, 4, PF - 0.12, PF, N - 0.03, M + 0.03, "e"); for (const w of [N + 0.27, M - 0.27]) column(U0 + 0.28, w, PF, L0, 0.18);
    box(smooth, U0, 4, L0, L1, N, M, "e"); box("stone-soot", U0 - 0.16, 4, L1, L1 + 0.13, N - 0.05, M + 0.12, "e");
    box(smooth, U0 + 0.02, U0 + 0.22, L1 + 0.13, 5.3, N + 0.02, M - 0.02, "b"); for (const w of [N + 0.02, M - 0.2]) box(smooth, U0 + 0.22, 3.98, L1 + 0.13, 5.3, w, w + 0.18, "bw"); box("stone-soot", U0 - 0.04, U0 + 0.28, 5.3, 5.4, N - 0.03, M + 0.03); for (const w of [N - 0.03, M - 0.25]) box("stone-soot", U0 + 0.28, 3.98, 5.3, 5.4, w, w + 0.28, "w");
    const e0 = 1.95, e1 = 3.1; flight(smooth, [U0 - 0.06 - 8 * 0.26, e0], [1, 0], e1 - e0, 0, PF, { run: 0.26, open: false, railing: "black", thin: 0.018 });
    for (const w of [e0 - 0.36, e1 + 0.03]) { box(S, 1.0, U0 - 0.02, 0, 0.7, w, w + 0.33, "b"); box(smooth, 1.5, U0 - 0.03, 0.7, 1.4, w + 0.02, w + 0.31, "b"); }
    // The wood back porches: three decks on posts, with stairs between
    const Q = "oldwood-1429", X = 30.92, Z = 33.0, rl = { gap: 0.15, t: 0.032, post: 0.08, low: 0.12 };
    const K = -0.1;                                                    // decks north of K; south of it, a strip by the wall and the stairs outside it
    for (const [i, y] of fl.entries()) { const d = y - 0.06, e = i ? K : 3.55;
      box(Q, X, Z, d - 0.05, d, -2.85, e); box(Q, X + 0.05, Z - 0.05, d - 0.29, d - 0.052, -2.8, e - 0.05, "t"); if (i) box(Q, X, X + 1.0, d - 0.05, d, e + 0.005, 3.55);
      rail(Q, "w", Z - 0.08, -2.75, i ? K - 0.1 : 2.4, d, d + 1.0, rl); rail(Q, "u", -2.78, X + 0.1, Z - 0.15, d, d + 1.0, rl); if (i) { rail(Q, "w", X + 0.95, K + 0.1, i > 1 ? 3.45 : 2.9, d, d + 1.0, rl); rail(Q, "u", 3.48, X + 0.08, i > 1 ? X + 0.9 : Z - 0.15, d, d + 1.0, rl); }
      if (i === 1) box(Q, X + 1.005, Z, d - 0.05, d, 3.12, 3.55);
      if (i) flight(Q, [X + 1.05, 3.1], [0, -1], 0.86, fl[i - 1] - 0.06, d, { run: 3.1 / (Math.round((d - fl[i - 1] + 0.06) / 0.185) - 1) }); }
    for (const w of [-2.78, K, 3.48]) box(Q, Z - 0.15, Z - 0.01, 0, 9.3, w - 0.07, w + 0.07, "b"); box(Q, X + 0.9, X + 1.0, 0, 8.2, 3.41, 3.55, "b"); box(Q, Z - 0.13, Z - 0.03, 9.05, 9.2, -2.71, 3.41);
    flight(Q, [Z + 8 * 0.27, 3.5], [-1, 0], 1.0, 0, fl[0] - 0.06, { run: 0.27 });
  }

  // Their yards: worn grass, the walk and steps, the back walk; the same sidewalk, parkway and curb as next door
  function oldYard(lot) {
    const hw = lot.hw, g = (m, u0, u1, w0, w1, y = 0.03) => box(m, u0, u1, 0, y, w0, w1, "b"), a = lot.id === "1439";
    g("oldlawn", 0, DEPTH - 0.03, -hw, hw); const [w0, w1] = a ? [-2.95, -1.35] : [1.95, 3.1]; g("concrete", 0, 0.62, w0 - 0.05, w1 + 0.05, 0.078);
    if (a) { g("concrete", 21.98, 36.0, 0.8, 1.7, 0.07); g("concrete", 18.5, 21.98, 2.75, 3.6, 0.07);
      rail("oldwood-1429", "w", 36.0, -hw + 0.1, 0.72, 0.0, 1.5, { gap: 0.17, t: 0.05, post: 0.1, posts: 4 }); rail("oldwood-1429", "w", 36.0, 1.78, hw - 0.1, 0.0, 1.5, { gap: 0.17, t: 0.05, post: 0.1, posts: 2 }); for (const w of [0.6, 2.0]) shrub(2.2, w, 0.3); }
    else { g("concrete", 33.02, DEPTH - 0.03, 2.4, 3.6, 0.07); for (const w of [-1.7, -0.4]) shrub(2.1, w, 0.3); }
    const P = at; at = (u, w) => P(u + w * SKEW, w); g("concrete", -1.85, 0.03, -hw, hw, 0.07); g("grass", -5.25, -1.85, -hw, hw); box("concrete", -5.4, -5.25, 0, 0.1, -hw, hw, "b"); at = P;
  }

  for (const lot of LOTS) { at = frame(origin, lot); house(lot); garage(lot); yard(lot); }
  mir = false; for (const lot of OLD) { at = frame(origin, lot); (lot.id === "1439" ? graystone1439 : graystone1429)(lot); oldYard(lot); }
  for (const [name, b] of Object.entries(M)) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, b.m); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  return root;
}
