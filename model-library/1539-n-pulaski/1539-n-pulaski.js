/*
 * 1539 N Pulaski Rd, Chicago (Humboldt Park): six storeys and 61 affordable homes for older people, joined to the front of the
 * Pioneer Arcade (1535-1545 N Pulaski, 1925, Jens J. Jensen, a Chicago Landmark), as both will look when finished (building
 * permit 101064943, issued 2025-12-10). Hispanic Housing Development Corporation, developer; UrbanWorks, architect; Leopardo,
 * general contractor. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in a film.
 *
 * WHICH DESIGN: UrbanWorks' west elevation, site plan and floor plans, published July 2025, which match the permit (6 floors, 61
 * homes, 26 parking spaces). The colours follow the architect's all-tan rendering (dated 2024-07-23 in the contractor's file
 * name), the one the developer and contractor published last, in January and August 2026; the 2025 elevation shows the north half
 * in light grey.
 *
 * DRAWN: the arcade's front 33 ft 8 in, which is all of it that stays, with its terra cotta front; its roof and three skylights;
 * the new building window by window, its terra cotta fins and screen; the entrance court, front garden and fence; behind, the
 * columns under the overhang, planted corners, raised beds, dog run and fence.
 * NOT DRAWN: the parking lot behind (left as plain map), neighbours, people, cars, signs. The arcade's old sign isn't in the design.
 *
 * Coordinates: local metres, x east, y up, z south, about PULASKI_1539_CENTRE; right for any origin. y = 0 is the sidewalk.
 * Laid out in feet in the lot's own frame: u south along Pulaski from the lot's north-west corner, v east from the front lot line.
 *
 * MEASURED
 *   - Lot: Cook County parcels 16-02-100-006 to -010 (2025), 192 by 124 ft. The arcade fills the front of -006, as the 2022 LiDAR shows.
 *   - The arcade: 96 ft wide, 46 ft 3 in to the crest (Historic Illinois Building Survey CK-2025-2; LiDAR 46.8 ft, main cornice 38 ft);
 *     every part of its front scaled from that survey's measured elevation (to about 0.2 ft).
 *   - The new building, written on the drawings: 188 ft long, wing 74 ft wide and 10 ft 2 in back, court 18 ft, floors at 13, 26, 36,
 *     46 and 56 ft, parapets 69 ft 6 in and 73 ft, overhang 23 ft 6 in.
 *   - Scaled from the drawings (to about 0.5 ft): windows, fins, coloured strips, screen, garden.
 * ASSUMED: panel joints on the sides and back, the back's window heights, roof, rooftop units, doors, plants, depths of the ornament.
 * No source shows the back or the roof; the north and south walls are known only from plans (no windows).
 *
 * Sources and notes: model-library/1539-n-pulaski/1539-n-pulaski.md
 * About 95,300 triangles, 11 materials.
 */

export const PULASKI_1539_CENTRE = [-87.726154, 41.90914];
export const PULASKI_1539_BBOX = [-87.72641, 41.90884, -87.72590, 41.90939];

const FT = 0.3048, KZ = 111070;
const NW = [-87.7263864, 41.9093699], SW = [-87.7263727, 41.9089081];   // the lot's two corners on Pulaski
const K0 = 111320 * Math.cos(PULASKI_1539_CENTRE[1] * Math.PI / 180);
const CX = (NW[0] - PULASKI_1539_CENTRE[0]) * K0, CZ = (PULASKI_1539_CENTRE[1] - NW[1]) * KZ;
const DX = (SW[0] - NW[0]) * K0, DZ = (NW[1] - SW[1]) * KZ, LEN = Math.hypot(DX, DZ), UX = DX / LEN, UZ = DZ / LEN;
// (u, v) feet to local metres [x, z] round the centre
const toLocal = (u, v) => [CX + (u * UX + v * UZ) * FT, CZ + (u * UZ - v * UX) * FT];
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(PULASKI_1539_CENTRE[0] - origin[0]) * k, (origin[1] - PULASKI_1539_CENTRE[1]) * KZ];
}

// Plan lines, feet
const F0 = 1;                                                    // the arcade's wall face; its ornament comes forward to the lot line
const AW = 96, AV = 33.8;                                        // the arcade: width, and depth kept
const WU0 = 114, WU1 = 188, WV = 10.17, BACK = 64.17;            // the wing by the garden, and the back wall
const OVER = 87.7, STEP = 103.3;                                 // the overhang behind, and where it and the tall roof stop
const TALL = 73, LOW = 69.5, ROOF = 66, BASE = 14.2;
const FLOORS = [0, 13, 26, 36, 46, 56, 66];
const SILL = [2.9, 15.6, 28, 37.9, 47.9, 57.9], HEAD = [11.4, 24.5, 34.6, 44.6, 54.7, 64.7];

// Windows along each wall, [from, to] in u
const WIN = {
  wing: [[118.8, 123], [129, 135], [144.1, 150.2], [156.1, 160.5], [166.5, 170.7], [176.6, 182.9]],
  north: [[16, 20.6], [29.2, 35.6], [44.3, 48.9], [57.6, 62.1], [69, 75.4]],
  backNorth: [[4.5, 9.1], [15.7, 22.3], [28.7, 34.9], [41.8, 46.7], [55.2, 59.6], [66.7, 73.3], [80.8, 87.3], [94.1, 98.7]],
  backSouth: [[107.8, 112], [118.9, 125.5], [131.7, 138.2], [145.1, 149.9], [157.6, 162.1], [168.6, 175.2]],
};

// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* ---- small canvas textures; none in Node, where the materials keep their plain colours ---- */
function canvas(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}
const speckle = (THREE, seed, lo, n, base = "#ececec", size = 4) => canvas(THREE, 256, 256, (g) => {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < n; i++) { const s = lo + Math.round(r() * (255 - lo)); g.fillStyle = `rgba(${s},${s},${s},.7)`; g.fillRect(r() * 256, r() * 256, size, size); }
});
const masonry = (THREE, rows, cols, joint, seed, low) => canvas(THREE, 256, 256, (g, w, h) => {
  const r = rng(seed); g.fillStyle = joint; g.fillRect(0, 0, w, h);
  for (let y = 0; y < rows; y++) for (let x = -1; x < cols; x++) {
    const s = low + Math.round(r() * (255 - low)), bw = w / cols, bh = h / rows;
    g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect((x + (y % 2) / 2) * bw + 1, y * bh + 1, bw - 2, bh - 2);
  }
});
/*
 * The diaper pattern between the windows: raised bands crossing on the diagonal round flat square tiles, 4 by 4 diamonds to a tile
 * of the texture. Painted, light from above, so it fades with distance instead of shimmering.
 */
const diaper = (THREE) => canvas(THREE, 1024, 1024, (g) => {
  const r = rng(1925), N = 4, S = 1024 / N;
  g.fillStyle = "#e4dac5"; g.fillRect(0, 0, 1024, 1024);
  const at = (x, y, s) => { g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y); g.lineTo(x, y + s); g.lineTo(x - s, y); g.closePath(); };
  const shade = Array.from({ length: 2 * N * N }, () => r());
  for (let j = 0; j <= 2 * N; j++) for (let i = 0; i <= 2 * N; i++) {
    if ((i + j) % 2) continue;                                    // tile centres
    const x = i * S / 2, y = j * S / 2, k = shade[((j % (2 * N)) * N + ((i % (2 * N)) >> 1)) % shade.length];
    at(x, y, S * 0.36); g.fillStyle = `rgb(${218 + k * 24 | 0},${200 + k * 26 | 0},${170 + k * 32 | 0})`; g.fill();
    g.lineWidth = 7; g.strokeStyle = "rgba(92,76,56,.75)"; g.beginPath(); g.moveTo(x - S * .36, y); g.lineTo(x, y - S * .36); g.lineTo(x + S * .36, y); g.stroke();          // shadow under the bands above it
    g.lineWidth = 5; g.strokeStyle = "rgba(255,250,236,.95)"; g.beginPath(); g.moveTo(x - S * .37, y); g.lineTo(x, y + S * .37); g.lineTo(x + S * .37, y); g.stroke();     // light on the bands below
  }
  for (let j = 0; j <= 2 * N; j++) for (let i = 0; i <= 2 * N; i++) if ((i + j) % 2) { at(i * S / 2, j * S / 2, S * 0.1); g.fillStyle = "#f7f0e0"; g.fill(); }
});
/*
 * Carved foliage, for the bands and the wall over the arches: scrolls with leaves, lit from above, on a ground in shade. Painted
 * under the larger pieces, which are modelled.
 */
const carving = (THREE) => canvas(THREE, 512, 512, (g) => {
  const r = rng(77); g.fillStyle = "#d3c7b2"; g.fillRect(0, 0, 512, 512);
  const curl = (x, y, q, a, s) => { for (const [dx, dy, w, c] of [[2, 4, 17, "#a8987f"], [0, 0, 13, "#f3ebda"], [-1, -3, 5, "#ffffff"]]) { g.lineWidth = w; g.lineCap = "round"; g.strokeStyle = c; g.beginPath(); for (let i = 0; i <= 26; i++) { const t = a + s * i * 0.27, k = q * (1 - i / 32); const X = x + dx + Math.cos(t) * k, Y = y + dy + Math.sin(t) * k; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); } };
  const leaf = (x, y, a, l) => { for (const [d, c] of [[3, "#a8987f"], [0, "#f0e7d5"]]) { g.save(); g.translate(x, y + d); g.rotate(a); g.fillStyle = c; g.beginPath(); g.ellipse(l / 2, 0, l / 2, l / 5, 0, 0, 7); g.fill(); g.restore(); } };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 128 + 64, y = j * 128 + 64, s = (i + j) % 2 ? 1 : -1; for (let k = 0; k < 7; k++) leaf(x + Math.cos(k * 0.9) * 40, y + Math.sin(k * 0.9) * 40, k * 0.9 + s * 0.5, 22 + r() * 12); curl(x, y, 40, s > 0 ? 0 : Math.PI, s); }
});
// A precast panel: its joint at the left and foot of the tile (8 by 16 ft), so every joint is the same width whatever the panel's size
const panels = (THREE) => canvas(THREE, 256, 512, (g, w, h) => {
  const r = rng(61); g.fillStyle = "#f4f4f4"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) { const s = 225 + Math.round(r() * 30); g.fillStyle = `rgba(${s},${s},${s},.6)`; g.fillRect(r() * w, r() * h, 5, 5); }
  g.fillStyle = "#6d665c"; g.fillRect(0, 0, 4, h); g.fillRect(0, h - 4, w, 4);
});
// The ribbed base: vertical ribs of uneven width, 8 ft to a tile
const ribs = (THREE) => canvas(THREE, 512, 64, (g, w, h) => {
  const r = rng(14); g.fillStyle = "#f0f0f0"; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w;) { const q = 14 + Math.round(r() * 24); g.fillStyle = "#8d867c"; g.fillRect(x, 0, 5, h); g.fillStyle = "#ffffff"; g.fillRect(x + 5, 0, 4, h); x += q; }
});
/*
 * Panes, 8 across and 2 rows: below, a fixed pane; above, one with an opening light at its foot. Frames are painted. Rooms,
 * curtains and blinds differ from pane to pane.
 */
const PW = 8, PH = 2;
const panes = (THREE) => canvas(THREE, 1024, 512, (g) => {
  const r = rng(1539);
  for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) {
    const x = i * 128, y = j * 256, k = 0.88 + r() * 0.24, c = (a, b, d) => `rgb(${[a, b, d].map((q) => Math.min(255, Math.round(q * k))).join()})`;
    const s = g.createLinearGradient(0, y, 0, y + 256);
    s.addColorStop(0, c(150, 172, 186)); s.addColorStop(0.55, c(118, 136, 146)); s.addColorStop(1, c(92, 104, 110));
    g.fillStyle = s; g.fillRect(x, y, 128, 256);
    if (i % 4 === 1) { g.fillStyle = "rgba(226,222,206,.62)"; g.fillRect(x, y, 128, 256); for (let q = 0; q < 8; q++) { g.fillStyle = "rgba(110,112,100,.18)"; g.fillRect(x + q * 16, y, 6, 256); } }
    if (i % 4 === 2) { g.fillStyle = "rgba(38,44,48,.35)"; g.beginPath(); g.moveTo(x, y + 70); g.lineTo(x + 128, y + 160); g.lineTo(x + 128, y + 256); g.lineTo(x, y + 256); g.fill(); }
    if (i === 3) { g.fillStyle = "rgba(230,228,216,.5)"; g.fillRect(x, y, 128, 96); }
    g.fillStyle = "#6c6f7a"; g.fillRect(x, y, 6, 256); g.fillRect(x + 122, y, 6, 256); g.fillRect(x, y, 128, 6); g.fillRect(x, y + 250, 128, 6);
    if (j === 0) { g.fillRect(x, y + 176, 128, 9); g.lineWidth = 6; g.strokeStyle = "#7d808b"; g.strokeRect(x + 8, y + 187, 112, 60); }
  }
});

export function buildPulaski1539({ THREE, origin = PULASKI_1539_CENTRE, landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(39);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const tint = (a, f) => a.map((x) => x * f), mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.8, metalness: 0, ...o });
  const MAT = {
    terra: std({ roughness: 0.7, map: speckle(THREE, 8, 214, 1600, "#f2f0ea", 6) }),
    diaper: std({ roughness: 0.7, map: diaper(THREE) }),
    carve: std({ roughness: 0.7, map: carving(THREE) }),
    panel: std({ map: panels(THREE) }),
    rib: std({ map: ribs(THREE) }),
    glass: std({ roughness: 0.5, metalness: 0.1, map: panes(THREE) }),
    metal: std({ roughness: 0.65, metalness: 0.1 }),
    brick: std({ roughness: 0.95, map: masonry(THREE, 12, 4, "#a39b92", 3, 170) }),
    ground: std({ roughness: 1, map: speckle(THREE, 6, 200, 1500) }),
    paver: std({ roughness: 0.95, map: masonry(THREE, 4, 3, "#b5b2ac", 5, 222) }),
    leaf: std({ roughness: 1 }),
  };
  const UV = { terra: [1 / 6, 1 / 6], carve: [1 / 6, 1 / 6], diaper: [1 / 8.8, 1 / 8.8], rib: [1 / 8, 1 / 8], brick: [1 / 3, 1 / 3], ground: [1 / 16, 1 / 16], paver: [1 / 8, 1 / 8] };
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));
  const TC = col("#f0e3c8"), TC2 = tint(TC, 0.86), DARK = tint(TC, 0.62), TAN = col("#e9d2ae"), OCHRE = col("#d2a64e"), GREY = col("#77807f"), WHITE = col("#efece4");
  const PALE = col("#fffcf4"), SPAN_N = col("#77727b"), SPAN_W = col("#5f6b66"), TRIM = col("#5a5d66"), BRICK = col("#cda98b"), ROOFC = col("#dcdad4"), CONC = col("#cbc7be");
  const SOIL = col("#5a4636"), LEAVES = ["#5f8a3c", "#6f9a45", "#527a35", "#7da650", "#618f41"].map(col), BARK = col("#6b5a49"), FLOWER = ["#d8506a", "#e58aa0", "#f0e4e6"].map(col);

  /* ---- geometry: points are [u, h, v] in feet, a right-handed set turned with the lot ---- */
  const turn = (n) => [n[0] * UX + n[2] * UZ, n[1], n[0] * UZ - n[2] * UX];
  function vert(b, p, n, c, t) { const [x, z] = toLocal(p[0], p[2]); b.p.push(x, p[1] * FT, z); b.n.push(...turn(n)); b.c.push(c[0], c[1], c[2]); b.t.push(t[0], t[1]); return b.p.length / 3 - 1; }
  const cross = (a, b, c) => { const e = b.map((x, i) => x - a[i]), f = c.map((x, i) => x - a[i]); return [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; };
  // A triangle wound to face `out` (this frame, u south, h up, v east, is left-handed against x, y, z: hence the reversed test)
  function tri(b, i, j, k, a, q, s, out) { const n = cross(a, q, s); if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] > 0 === MIRROR) b.i.push(i, k, j); else b.i.push(i, j, k); }
  // Is (u, h, v) mirrored against (x, y, z)?
  const MIRROR = (() => { const a = turn([1, 0, 0]), b = turn([0, 1, 0]), c = turn([0, 0, 1]); return (a[1] * b[2] - a[2] * b[1]) * c[0] + (a[2] * b[0] - a[0] * b[2]) * c[1] + (a[0] * b[1] - a[1] * b[0]) * c[2] < 0; })();
  const texOf = (mat, p, n) => { const s = UV[mat] || [0.1, 0.1]; return Math.abs(n[1]) > 0.7 ? [p[0] * s[0], p[2] * s[1]] : [(Math.abs(n[0]) > Math.abs(n[2]) ? p[2] : p[0]) * s[0], p[1] * s[1]]; };
  // A flat four-sided face, corners in order; `round` gives a normal per corner, `uv` texture corners, `c` one colour or four
  function quad(mat, P, out, c, { round = null, uv = null } = {}) {
    let n = cross(P[0], P[1], P[2]); if (Math.hypot(...n) < 1e-9) n = cross(P[0], P[2], P[3]); const l = Math.hypot(...n) || 1, b = BUF[mat];
    n = n.map((x) => x / l); if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) n = n.map((x) => -x);
    const k = P.map((p, i) => vert(b, p, round ? round[i] : n, Array.isArray(c[0]) ? c[i] : c, uv ? uv[i] : texOf(mat, p, n)));
    tri(b, k[0], k[1], k[2], P[0], P[1], P[2], n); tri(b, k[0], k[2], k[3], P[0], P[2], P[3], n);
  }
  // A box; `skip` names the faces left off: n s (along u), w e (along v), t b
  function box(mat, u0, u1, h0, h1, v0, v1, c, skip = "b") {
    const f = (k, P, o) => { if (!skip.includes(k)) quad(mat, P, o, c); };
    f("t", [[u0, h1, v0], [u1, h1, v0], [u1, h1, v1], [u0, h1, v1]], [0, 1, 0]); f("b", [[u0, h0, v0], [u1, h0, v0], [u1, h0, v1], [u0, h0, v1]], [0, -1, 0]);
    f("w", [[u0, h0, v0], [u1, h0, v0], [u1, h1, v0], [u0, h1, v0]], [0, 0, -1]); f("e", [[u0, h0, v1], [u1, h0, v1], [u1, h1, v1], [u0, h1, v1]], [0, 0, 1]);
    f("n", [[u0, h0, v0], [u0, h0, v1], [u0, h1, v1], [u0, h1, v0]], [-1, 0, 0]); f("s", [[u1, h0, v0], [u1, h0, v1], [u1, h1, v1], [u1, h1, v0]], [1, 0, 0]);
  }
  // A flat shape with holes. `lift` places a point [a, b] of the shape in space; `out` is the way it faces
  function shape(mat, pts, holes, lift, out, c) {
    const V = (q) => q.map(([a, b]) => new THREE.Vector2(a, b)), A = V(pts), H = holes.map(V);
    if (THREE.ShapeUtils.area(A) < 0) A.reverse(); H.forEach((q) => { if (THREE.ShapeUtils.area(q) > 0) q.reverse(); });
    const all = [...A, ...H.flat()].map((q) => lift(q.x, q.y)), b = BUF[mat], k = all.map((p) => vert(b, p, out, c, texOf(mat, p, out)));
    for (const t of THREE.ShapeUtils.triangulateShape(A, H)) tri(b, k[t[0]], k[t[1]], k[t[2]], all[t[0]], all[t[1]], all[t[2]], out);
  }
  const flat = (mat, pts, h, c, holes = []) => shape(mat, pts, holes, (a, b) => [a, h, b], [0, 1, 0], c);
  // A raised slab: a walk, bed or curb
  function slab(mat, pts, h, c, edge = c, edgeMat = mat, h0 = 0) {
    flat(mat, pts, h, c); const s = THREE.ShapeUtils.area(pts.map(([a, b]) => new THREE.Vector2(a, b))) > 0 ? 1 : -1;
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; quad(edgeMat, [[p[0], h0, p[1]], [q[0], h0, q[1]], [q[0], h, q[1]], [p[0], h, p[1]]], [s * (q[1] - p[1]), 0, -s * (q[0] - p[0])], edge); });
  }
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  /*
   * Work on the front: d is feet out from the arcade's wall face. A shape in (u, h) pushed out from d0 to d1, with its edges;
   * `soft` shades the edges as one curve.
   */
  function prism(mat, pts, d0, d1, c, { back = false, edge = c, soft = false } = {}) {
    shape(mat, pts, [], (a, b) => [a, b, F0 - d1], [0, 0, -1], c); if (back) shape(mat, pts, [], (a, b) => [a, b, F0 - d0], [0, 0, 1], c);
    const s = THREE.ShapeUtils.area(pts.map(([a, b]) => new THREE.Vector2(a, b))) > 0 ? 1 : -1, N = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [s * (q[1] - p[1]) / l, -s * (q[0] - p[0]) / l, 0]; });
    pts.forEach((p, i) => { const j = (i + 1) % pts.length, q = pts[j], g = (a, b) => { const m = N[a].map((x, k) => x + N[b][k]), l = Math.hypot(...m) || 1; return m[0] * N[i][0] + m[1] * N[i][1] > 1.6 * l * 0.6 ? m.map((x) => x / l) : N[i]; };
      const a = soft ? g((i + pts.length - 1) % pts.length, i) : N[i], b = soft ? g(i, j) : N[i];
      quad(mat, [[p[0], p[1], F0 - d0], [q[0], q[1], F0 - d0], [q[0], q[1], F0 - d1], [p[0], p[1], F0 - d1]], N[i], edge, { round: [a, b, b, a] }); });
  }
  // Turned work: a profile [[radius, height]...] round a post at (u, v); `sq` squeezes it in v
  function lathe(mat, u, v, prof, c, seg = 8, sq = 1) {
    const b = BUF[mat], ids = prof.map(([q, h], i) => { const a = prof[Math.max(0, i - 1)], z = prof[Math.min(prof.length - 1, i + 1)], dr = z[0] - a[0], dh = z[1] - a[1], l = Math.hypot(dr, dh) || 1;
      return Array.from({ length: seg + 1 }, (_, j) => { const t = j / seg * 2 * Math.PI, n = [Math.cos(t) * dh / l, -dr / l, Math.sin(t) * dh / l], p = [u + Math.cos(t) * q, h, v + Math.sin(t) * q * sq]; return { p, n, k: vert(b, p, n, Array.isArray(c[0]) ? c[i] : c, [j / seg, h / 6]) }; }); });
    for (let i = 0; i < ids.length - 1; i++) for (let j = 0; j < seg; j++) { const [A, B, C, D] = [ids[i][j], ids[i][j + 1], ids[i + 1][j + 1], ids[i + 1][j]], m = [0, 1, 2].map((q) => A.n[q] + B.n[q] + C.n[q] + D.n[q]);
      if (prof[i][0] > 1e-6) tri(b, A.k, B.k, C.k, A.p, B.p, C.p, m); if (prof[i + 1][0] > 1e-6) tri(b, A.k, C.k, D.k, A.p, C.p, D.p, m); }
  }
  // An egg shape: leaves, shells, shields
  function blob(mat, u, h, v, a, b_, c, colr, seg = 7, rows = 4) {
    const b = BUF[mat], id = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= seg; j++) { const f = Math.PI * (i / rows - 0.5), t = 2 * Math.PI * j / seg, d = [Math.cos(f) * Math.cos(t), Math.sin(f), Math.cos(f) * Math.sin(t)], p = [u + d[0] * a, h + d[1] * b_, v + d[2] * c];
      const n = [d[0] / a, d[1] / b_, d[2] / c], l = Math.hypot(...n); id.push({ p, n: n.map((x) => x / l), k: vert(b, p, n.map((x) => x / l), tint(colr, 0.84 + 0.16 * d[1]), [t, f]) }); }
    for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) { const w = seg + 1, A = id[i * w + j], B = id[i * w + j + 1], C = id[(i + 1) * w + j + 1], D = id[(i + 1) * w + j], m = [0, 1, 2].map((q) => A.n[q] + C.n[q]);
      if (i) tri(b, A.k, B.k, C.k, A.p, B.p, C.p, m); if (i < rows - 1) tri(b, A.k, C.k, D.k, A.p, C.p, D.p, m); }
  }
  // A rope-twisted column: three strands winding up a shaft
  function twist(u, v, h0, h1, rad, turns, c, seg = 18, rows = 64) {
    const b = BUF.terra, id = [], R = (h, t) => rad * (1 + 0.17 * Math.sin(3 * t + (h - h0) / (h1 - h0) * turns * 2 * Math.PI));
    const at = (h, t) => { const q = R(h, t); return [u + Math.cos(t) * q, h, v + Math.sin(t) * q]; };
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= seg; j++) { const h = h0 + (h1 - h0) * i / rows, t = 2 * Math.PI * j / seg, p = at(h, t), e = 0.02, n0 = cross(p, at(h, t + e), at(h + e, t)), s = n0[0] * Math.cos(t) + n0[2] * Math.sin(t) < 0 ? -1 : 1, l = s * Math.hypot(...n0), dip = 0.72 + 0.28 * (R(h, t) / rad - 0.83) / 0.34;
      id.push({ p, n: n0.map((x) => x / l), k: vert(b, p, n0.map((x) => x / l), tint(c, dip), [j / seg, h / 6]) }); }
    for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) { const w = seg + 1, A = id[i * w + j], B = id[i * w + j + 1], C = id[(i + 1) * w + j + 1], D = id[(i + 1) * w + j]; tri(b, A.k, B.k, C.k, A.p, B.p, C.p, A.n); tri(b, A.k, C.k, D.k, A.p, C.p, D.p, A.n); }
  }

  /* ---- walls: W faces Pulaski, E the alley behind, N and S the sides ---- */
  const OUT = { W: [0, 0, -1], E: [0, 0, 1], N: [-1, 0, 0], S: [1, 0, 0] };
  // A point on a wall: x along it, height h, d out from its plane
  const on = (side, at, x, h, d = 0) => (side === "W" ? [x, h, at - d] : side === "E" ? [x, h, at + d] : side === "N" ? [at - d, h, x] : [at + d, h, x]);
  const face = (mat, side, at, a, b, h0, h1, c, d = 0, uv = null) => { if (b - a > 0.01 && h1 - h0 > 0.01) quad(mat, [on(side, at, a, h0, d), on(side, at, b, h0, d), on(side, at, b, h1, d), on(side, at, a, h1, d)], OUT[side], c, { uv }); };
  // A bar standing out from a wall, from d0 to d1
  function bar(mat, side, at, a, b, h0, h1, d0, d1, c, skip = "") {
    const g = side === "W" || side === "N" ? [at - d1, at - d0] : [at + d0, at + d1], back = { W: "e", E: "w", N: "s", S: "n" }[side] + skip;
    if (side === "W" || side === "E") box(mat, a, b, h0, h1, g[0], g[1], c, back); else box(mat, g[0], g[1], h0, h1, a, b, c, back);
  }
  // One pane from the atlas
  function pane(side, at, a, b, h0, h1, opens, d, light = [1, 1, 1]) {
    const i = Math.floor(r() * PW), f = r() < 0.5, k = 0.9 + r() * 0.2, j = opens ? 1 : 0, e = 0.002, x0 = (i + (f ? 1 : 0)) / PW + (f ? -e : e), x1 = (i + (f ? 0 : 1)) / PW + (f ? e : -e), y0 = j / PH + e, y1 = (j + 1) / PH - e;
    face("glass", side, at, a, b, h0, h1, tint(light, k), d, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  }
  const DEEP = 0.55;
  // The four sides of an opening, wall face back to the glass
  function reveal(mat, side, at, a, b, h0, h1, c, deep = DEEP, foot = true) {
    const P = (x, h, d) => on(side, at, x, h, d), al = side === "W" || side === "E" ? (s) => [s, 0, 0] : (s) => [0, 0, s];
    quad(mat, [P(a, h0, 0), P(a, h0, -deep), P(a, h1, -deep), P(a, h1, 0)], al(1), tint(c, 0.85)); quad(mat, [P(b, h0, 0), P(b, h0, -deep), P(b, h1, -deep), P(b, h1, 0)], al(-1), tint(c, 0.85));
    quad(mat, [P(a, h1, 0), P(b, h1, 0), P(b, h1, -deep), P(a, h1, -deep)], [0, -1, 0], tint(c, 0.7)); if (foot) quad(mat, [P(a, h0, 0), P(b, h0, 0), P(b, h0, -deep), P(a, h0, -deep)], [0, 1, 0], c);
  }
  /*
   * A stretch of precast between a and b for one floor, cut into panels of uneven width; now and then a narrow strip is ochre,
   * grey or white, as in the renderings. `strips` places the ones the elevation shows.
   */
  function precast(side, at, a, b, h0, h1, strips = [], free = 0.16) {
    const cuts = []; let x = a;
    const mine = strips.filter((s) => s[0] > a && s[1] < b).sort((p, q) => p[0] - q[0]);
    const plain = (to) => { const w = to - x; if (w < 0.05) return; const n = Math.max(1, Math.round(w / (2.7 + r() * 1.2))), k = Array.from({ length: n }, () => 0.7 + r() * 0.6), t = k.reduce((p, q) => p + q);
      k.forEach((q) => { const e = x + w * q / t; if (free && w * q / t > 2.4 && r() < free) { cuts.push([x, e - 0.8, null], [e - 0.8, e, [OCHRE, GREY, WHITE, OCHRE][Math.floor(r() * 4)]]); } else cuts.push([x, e, null]); x = e; }); x = to; };
    for (const [p, q, c] of mine) { plain(p); cuts.push([p, q, c]); x = q; } plain(b);
    const flip = side === "E" || side === "N";
    for (const [p, q, c] of cuts) { const w = (q - p) / 8, g = (h1 - h0) / 16; face("panel", side, at, p, q, h0, h1, c || tint(TAN, 0.95 + r() * 0.08), 0, flip ? [[w, 0], [0, 0], [0, g], [w, g]] : [[0, 0], [w, 0], [w, g], [0, g]]); }
  }
  /*
   * One wall of the new building: precast piers between columns of windows. In a column, metal panels fill between the windows.
   * `from` and `to` are floor numbers; `top` is the parapet.
   */
  function wall(side, at, a, b, wins, from, to, top, span, strips = [], free = 0.16) {
    const edges = [a, ...wins.flat(), b];
    for (let f = from; f < to; f++) {
      const h0 = f === 0 ? 0 : f === 1 ? BASE : FLOORS[f], h1 = f === 0 ? BASE : f === to - 1 && to === 6 ? ROOF : FLOORS[f + 1], own = strips.filter((s) => s[2] === f).map((s) => [s[0], s[1], s[3]]);
      for (let i = 0; i < edges.length; i += 2) if (edges[i + 1] - edges[i] > 0.02) { if (f === 0) face("rib", side, at, edges[i], edges[i + 1], h0, h1, tint(TAN, 0.98)); else precast(side, at, edges[i], edges[i + 1], h0, f === 5 ? top : h1, own, free); }
      for (const [p, q] of wins) {
        const bot = f === from ? h0 : FLOORS[f], lid = f === 5 ? ROOF : FLOORS[f + 1], s = SILL[f], t = HEAD[f], m = p + (q - p) * (q - p > 5.5 ? 0.6 : 0.52);
        if (f === 0) { face("rib", side, at, p, q, 0, s, tint(TAN, 0.98)); quad("metal", [on(side, at, p, s, 0), on(side, at, q, s, 0), on(side, at, q, s, -DEEP), on(side, at, p, s, -DEEP)], [0, 1, 0], TAN); }
        else face("metal", side, at, p, q, bot, s, span, -DEEP + 0.12);
        face("metal", side, at, p, q, t, lid, span, -DEEP + 0.12);
        if (f) quad("metal", [on(side, at, p, s, 0.12 - DEEP), on(side, at, q, s, 0.12 - DEEP), on(side, at, q, s, -DEEP), on(side, at, p, s, -DEEP)], [0, 1, 0], span);
        pane(side, at, p, m, s, t, false, -DEEP); pane(side, at, m, q, s, t, true, -DEEP); bar("metal", side, at, m - 0.12, m + 0.12, s, t, -DEEP, -DEEP + 0.1, TRIM, "tb");
      }
    }
    // the sides of each column of windows, and its head
    for (const [p, q] of wins) { const h0 = from === 0 ? SILL[0] : FLOORS[from], P = (x, h, d) => on(side, at, x, h, d), al = side === "W" || side === "E" ? (s) => [s, 0, 0] : (s) => [0, 0, s], hi = to === 6 ? ROOF : FLOORS[to];
      quad("metal", [P(p, h0, 0), P(p, h0, -DEEP), P(p, hi, -DEEP), P(p, hi, 0)], al(1), tint(TAN, 0.8)); quad("metal", [P(q, h0, 0), P(q, h0, -DEEP), P(q, hi, -DEEP), P(q, hi, 0)], al(-1), tint(TAN, 0.8));
      if (to === 6) { quad("metal", [P(p, hi, 0), P(q, hi, 0), P(q, hi, -DEEP), P(p, hi, -DEEP)], [0, -1, 0], tint(TAN, 0.6)); precast(side, at, p, q, hi, top, [], 0); } }
  }
  const strip = (u, f, c, w = 0.9) => [u, u + w, f, c];

  // A door of one or more leaves in the ribbed base, and the wall above it
  const doors = (side, at, a, b, h, leaves, c = TRIM) => { face("metal", side, at, a, b, h, BASE, tint(TAN, 0.9)); for (let i = 0; i < leaves; i++) { const w = (b - a) / leaves; face("metal", side, at, a + i * w + 0.08, a + (i + 1) * w - 0.08, 0.3, h - 0.08, c, -0.18); } reveal("metal", side, at, a, b, 0, h, TAN, 0.18, false); face("metal", side, at, a, b, 0, h, tint(TRIM, 0.7), -0.2); };

  /* ---- the new building ---- */
  // the wing: its front on the garden, with the elevation's strips and fins
  wall("W", WV, WU0, WU1, WIN.wing, 0, 6, LOW, SPAN_W, [strip(126.2, 5, WHITE), strip(165.2, 5, WHITE, 0.8), strip(140.4, 4, WHITE), strip(151.6, 4, GREY), strip(171.8, 4, WHITE, 0.7), strip(139.4, 2, GREY), strip(163.6, 2, GREY), strip(153.2, 2, WHITE), strip(139.4, 1, WHITE), strip(161, 1, WHITE), strip(127.2, 2, OCHRE, 1.1)], 0.1);
  const fin = (u, h0, h1) => box("metal", u, u + 0.55, h0, h1, WV - 1.25, WV + 0.05, OCHRE, "e");
  for (const u of [135.2, 160.6, 183.1]) fin(u, 46.3, 65.8); for (const u of [150.4, 170.9]) fin(u, 26.2, 45.8); for (const u of [123.2, 135.2, 183.1]) fin(u, 0.7, 25.8);
  wall("N", WU0, WV, AV, [], 0, 6, LOW, SPAN_W); wall("S", WU1, WV, BACK, [], 0, 6, LOW, SPAN_W);
  // the north half: above the arcade's roof in front, the alley side, the overhang behind
  wall("W", AV, 0, AW, WIN.north, 3, 6, TALL, SPAN_N, [strip(3.2, 4, WHITE, 0.7), strip(15, 4, GREY, 0.8), strip(7.4, 5, OCHRE), strip(36.6, 5, OCHRE), strip(27.6, 4, OCHRE), strip(39, 4, OCHRE), strip(43.4, 4, WHITE, 0.7), strip(77.4, 5, OCHRE), strip(92, 5, OCHRE, 1.6), strip(82, 4, OCHRE), strip(93.2, 4, GREY), strip(79.6, 3, WHITE, 0.7), strip(85, 3, OCHRE)], 0.03);
  face("rib", "N", 0, AV, 34.6, 0, BASE, tint(TAN, 0.98)); doors("N", 0, 34.6, 38, 7.2, 1); face("rib", "N", 0, 38, BACK, 0, BASE, tint(TAN, 0.98));
  wall("N", 0, AV, OVER, [], 1, 6, TALL, SPAN_N);
  wall("E", OVER, 0, STEP, WIN.backNorth, 1, 6, TALL, SPAN_N); wall("S", STEP, BACK, OVER, [], 1, 6, TALL, SPAN_N);
  face("panel", "S", STEP, AV, BACK, LOW - 3.5, TALL, TAN);
  // the overhang's underside and its edge, and the columns that carry it
  quad("metal", [[0, BASE, BACK], [STEP, BASE, BACK], [STEP, BASE, OVER], [0, BASE, OVER]], [0, -1, 0], tint(WHITE, 0.8));
  for (const u of [1.2, 25.5, 50.7, 76.8, 102.2]) lathe("metal", u, 83.8, [[0.8, 0], [0.8, BASE]], tint(CONC, 0.9), 14);
  // behind: the south half with its ground-floor homes; the service rooms, back entrance and its recess under the overhang
  wall("E", BACK, STEP, WU1 - 4.8, WIN.backSouth, 0, 6, LOW, SPAN_W);
  for (let f = 1; f < 6; f++) precast("E", BACK, WU1 - 4.8, WU1, f === 1 ? BASE : FLOORS[f], f === 5 ? LOW : FLOORS[f + 1], [], 0);
  const service = (a, b, list) => { let x = a; for (const [p, q, h, n, c] of list) { face("rib", "E", BACK, x, p, 0, BASE, TAN); doors("E", BACK, p, q, h, n, c); x = q; } face("rib", "E", BACK, x, b, 0, BASE, TAN); };
  service(0, 43.5, [[8.2, 13.9, 7.4, 2], [34, 37.4, 7.2, 1]]); service(76, STEP, []); service(WU1 - 4.8, WU1, [[WU1 - 4.4, WU1 - 1, 7.2, 1]]);
  const IN = 58.3; face("rib", "S", 43.5, IN, BACK, 0, BASE, TAN); face("rib", "N", 76, IN, BACK, 0, BASE, TAN);
  face("rib", "E", IN, 43.5, 44.6, 0, BASE, TAN); face("rib", "E", IN, 51.4, 57.6, 0, BASE, TAN); face("rib", "E", IN, 63.4, 76, 0, BASE, TAN); doors("E", IN, 57.6, 63.4, 7.2, 2);
  for (let i = 0; i < 2; i++) pane("E", IN, 44.6 + i * 3.4, 48 + i * 3.4, 0.2, 8.6, false, -0.3); reveal("metal", "E", IN, 44.6, 51.4, 0.2, 8.6, TRIM, 0.3, false); face("metal", "E", IN, 44.6, 51.4, 8.6, BASE, TAN);
  quad("metal", [[43.5, BASE, IN], [76, BASE, IN], [76, BASE, BACK], [43.5, BASE, BACK]], [0, -1, 0], tint(WHITE, 0.8));

  // the glass link at the back of the court, behind its screen of terra cotta tubes
  { const a = AW, b = WU0, n = 5, w = (b - a) / n;
    for (let f = 0; f < 6; f++) { const h0 = f ? FLOORS[f] + 0.9 : 0.3, h1 = f === 5 ? 65.4 : FLOORS[f + 1] - 0.9; for (let i = 0; i < n; i++) pane("W", AV, a + i * w, a + (i + 1) * w, h0, h1, false, -0.4, [1.04, 1, 0.92]); face("metal", "W", AV, a, b, h1, f === 5 ? ROOF : FLOORS[f + 1] + 0.9, SPAN_W, -0.3); }
    face("metal", "W", AV, a, b, 0, 0.3, SPAN_W, -0.3); precast("W", AV, a, STEP, ROOF, TALL, [], 0); precast("W", AV, STEP, b, ROOF, LOW, [], 0);
    quad("metal", [[a, ROOF, AV], [b, ROOF, AV], [b, ROOF, AV + 0.4], [a, ROOF, AV + 0.4]], [0, -1, 0], tint(TAN, 0.7));
    for (let i = 0; i < 13; i++) { const u = a + 0.75 + i * (b - a - 1.5) / 12; box("metal", u - 0.17, u + 0.17, BASE, 75.2, AV - 1.6, AV - 0.95, i % 3 === 1 ? tint(OCHRE, 1.12) : OCHRE, ""); }
    for (const h of [14.6, 26, 36, 46, 56, 66]) box("metal", a + 0.1, b - 0.1, h - 0.12, h + 0.12, AV - 0.95, AV - 0.7, tint(OCHRE, 0.7), "");
    for (const h of [26, 46, 66]) for (const u of [a + 3, b - 3]) box("metal", u - 0.1, u + 0.1, h - 0.1, h + 0.1, AV - 0.7, AV + 0.3, TRIM, "");
    bar("metal", "W", AV, a + 3.4, a + 3.7, 0.3, 11.6, -0.4, -0.2, TRIM); bar("metal", "W", AV, a + 6.9, a + 7.2, 0.3, 11.6, -0.4, -0.2, TRIM); }

  /* ---- roofs: parapets with metal caps, a white membrane, and the units a building this size needs ---- */
  // Along each edge [from, to], the inside is to the left walking round the roof; the cap overlaps the wall by an inch
  function parapet(pts, h, deck) {
    const s = THREE.ShapeUtils.area(pts.map(([a, b]) => new THREE.Vector2(a, b))) > 0 ? 1 : -1, T = 1, n = pts.length;
    const nor = pts.map((p, i) => { const q = pts[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-s * (q[1] - p[1]) / l, s * (q[0] - p[0]) / l]; });
    const off = (d) => pts.map((p, i) => { const a = nor[(i + n - 1) % n], b = nor[i]; return [p[0] + (a[0] + b[0]) * d, p[1] + (a[1] + b[1]) * d]; }), O = off(-0.1), I = off(T);
    pts.forEach((_, i) => { const j = (i + 1) % n, m = nor[i];
      quad("metal", [[O[i][0], h + 0.25, O[i][1]], [O[j][0], h + 0.25, O[j][1]], [I[j][0], h + 0.25, I[j][1]], [I[i][0], h + 0.25, I[i][1]]], [0, 1, 0], TRIM);
      quad("metal", [[O[i][0], h - 0.15, O[i][1]], [O[j][0], h - 0.15, O[j][1]], [O[j][0], h + 0.25, O[j][1]], [O[i][0], h + 0.25, O[i][1]]], [-m[0], 0, -m[1]], TRIM);
      quad("metal", [[I[i][0], deck, I[i][1]], [I[j][0], deck, I[j][1]], [I[j][0], h + 0.25, I[j][1]], [I[i][0], h + 0.25, I[i][1]]], [m[0], 0, m[1]], tint(ROOFC, 0.94)); });
    flat("ground", I, deck, ROOFC);
  }
  parapet([[0, AV], [STEP, AV], [STEP, OVER], [0, OVER]], TALL, 67.2);
  parapet([[STEP + 0.12, AV], [WU0, AV], [WU0, WV], [WU1, WV], [WU1, BACK], [STEP + 0.12, BACK]], LOW, 66.6);
  const unit = (u, v, a, b, h, z, fans = 1) => { box("metal", u, u + a, z + 0.6, z + h, v, v + b, col("#c9ccce"), ""); box("metal", u + 0.3, u + a - 0.3, z, z + 0.6, v + 0.3, v + b - 0.3, TRIM); for (let i = 0; i < fans; i++) lathe("metal", u + a * (i + 0.5) / fans, v + b / 2, [[Math.min(a / fans, b) * 0.4, z + h], [Math.min(a / fans, b) * 0.4, z + h + 0.3], [0, z + h + 0.3]], TRIM, 14); };
  box("metal", 78, 95, 67.2, 72, 34.9, 43, tint(TAN, 0.92)); box("metal", 1.2, 9.5, 67.2, 72.4, 36, 52, tint(TAN, 0.92));          // over the lifts and the north stair
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) unit(20 + i * 6.4, 62 + j * 7, 3, 3, 3.4, 67.2);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) unit(126 + i * 6.4, 40 + j * 7, 3, 3, 3.4, 66.6);
  unit(60, 45, 13, 7, 5.6, 67.2, 2); unit(150, 22, 12, 7, 5.6, 66.6, 2); for (const [u, v, z] of [[30, 48, 67.2], [44, 80, 67.2], [90, 74, 67.2], [122, 24, 66.6], [178, 52, 66.6]]) lathe("metal", u, v, [[0.5, z], [0.5, z + 1.6], [0.9, z + 1.6], [0.9, z + 2.1], [0, z + 2.4]], TRIM, 10);

  /* ---- the Pioneer Arcade ---- */
  const MID = 48, mir = (f) => { f((x) => x); f((x) => AW - x); }, seg = (a, b) => [Math.min(a, b), Math.max(a, b)];
  // A bar on the front between two u's, in either order
  const strap = (a, b, h0, h1, d0, d1, c = TC, skip = "") => { const [p, q] = seg(a, b); box("terra", p, q, h0, h1, F0 - d1, F0 - d0, c, "e" + skip); };
  const arc = (cu, ch, rad, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cu + Math.cos(t) * rad, ch + Math.sin(t) * rad]; });
  // side walls in brick with a terra cotta return at the front, coped with tile
  for (const [side, at] of [["N", 0], ["S", AW]]) { face("terra", side, at, F0, 3.2, 0, 37.8, TC2); if (side === "N") face("brick", side, at, 3.2, AV, 0, 37.2, BRICK); else { face("brick", side, at, 3.2, 14.2, 0, 37.2, BRICK); face("brick", side, at, 17.8, AV, 0, 37.2, BRICK); face("brick", side, at, 14.2, 17.8, 7.4, 37.2, BRICK); reveal("brick", side, at, 14.2, 17.8, 0, 7.4, BRICK, 0.4, false); face("metal", side, at, 14.2, 17.8, 0, 7.4, TRIM, -0.4); } }
  for (const u of [0, AW - 1.1]) { box("terra", u - 0.1, u + 1.2, 37.2, 37.7, 3.2, AV - 0.1, TC2); box("brick", u, u + 1.1, 35.4, 37.2, 3.2, AV - 0.05, tint(BRICK, 0.9), u ? "bst" : "bnt"); }
  // the roof, and its three skylights, each a glass gable of eight panes
  flat("ground", rect(1.1, AW - 1.1, 2.6, AV), 36.2, ROOFC);
  for (const u of [18.3, 41.2, 63.8]) { const a = u, b = u + 13.4, v0 = 18.9, v1 = 30, m = (v0 + v1) / 2; box("metal", a - 0.3, b + 0.3, 36.2, 37.2, v0 - 0.3, v1 + 0.3, tint(ROOFC, 0.8));
    for (const [p, q, s] of [[v0, m, -1], [v1, m, 1]]) for (let i = 0; i < 4; i++) { const x = a + i * (b - a) / 4, y = x + (b - a) / 4, j = 1 + i % 2 * 4; quad("glass", [[x, 37.2, p], [y, 37.2, p], [y, 39.6, q], [x, 39.6, q]], [0, 1, s], [1.05, 1.05, 1.05], { uv: [[(j - 1) / 8 + .002, .002], [j / 8 - .002, .002], [j / 8 - .002, .498], [(j - 1) / 8 + .002, .498]] }); }
    for (const [x, s] of [[a, -1], [b, 1]]) quad("metal", [[x, 37.2, v0], [x, 37.2, v1], [x, 39.6, m], [x, 39.6, m]], [s, 0, 0], TRIM); box("metal", a, b, 39.5, 39.75, m - 0.2, m + 0.2, TRIM); }

  // ground floor: nine glazed bays between eight-sided columns, under a lintel and cornice
  const bays = []; mir((X) => bays.push([...seg(X(62.4), X(72.9)), 0], [...seg(X(74.1), X(82.1)), 0], [...seg(X(83.4), X(93.7)), 0], ...(X(0) === 0 ? [[38.1, 43.9, 1], [45.1, 50.9, 1], [52.1, 57.9, 1]] : [])));
  bays.sort((p, q) => p[0] - q[0]);
  { let x = 0; const top = 12.6;
    for (const [a, b, door] of bays) {
      face("terra", "W", F0, x, a, 0, top, TC2); x = b; const foot = door ? 0.2 : 1.3, deep = door ? 1.8 : 1, n = door ? 2 : b - a > 9 ? 3 : 2;
      if (!door) face("terra", "W", F0, a, b, 0, foot, tint(TC2, 0.92)); reveal("terra", "W", F0, a, b, foot, top, TC2, deep);
      for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n; pane("W", F0, p, q, foot, 8.6, false, -deep, [1.12, 1.12, 1.1]); pane("W", F0, p, q, 8.6, top, false, -deep, [1.05, 1.08, 1.1]); }
      if (door) for (const u of [(a + b) / 2 - 0.5, (a + b) / 2 + 0.38]) box("metal", u, u + 0.12, 3, 4.6, F0 + deep - 0.25, F0 + deep - 0.1, WHITE, "e");
    }
    face("terra", "W", F0, x, AW, 0, top, TC2); }
  // the band of ornament over the shopfronts, its rosettes, and the cornice
  strap(0.02, AW - 0.02, 12.6, 14.1, 0, 0.35, TC, "w"); face("carve", "W", F0, 0.02, AW - 0.02, 12.6, 14.1, PALE, 0.35); strap(-0.35, AW + 0.35, 14.1, 14.7, 0, 0.95, TC); strap(-0.2, AW + 0.2, 13.8, 14.1, 0, 0.6, TC2, "t");
  for (const [a, b] of bays) { for (let i = 0, n = Math.round((b - a) / 1.7); i < n; i++) blob("terra", a + (b - a) * (i + 0.5) / n, 13.2, F0 - 0.35, 0.62, 0.36, 0.16, i % 2 ? TC : TC2, 8, 4);
    mirrorCorner(a, 1); mirrorCorner(b, -1); }
  function mirrorCorner(u, s) { prism("terra", [[u, 12.62], [u, 11.5], [u + s * 0.35, 11.5], [u + s * 1.2, 12.62]], -0.9, -0.1, TC2, { back: true }); }
  const post = (u, q = 0.52) => { lathe("terra", u, F0 - 0.12, [[q * 1.25, 0], [q * 1.25, 1], [q, 1.25], [q, 10.6], [q * 1.15, 10.75], [q * 1.05, 11], [q * 1.65, 12.5], [q * 1.65, 12.6]], [TC2, TC2, TC, TC, TC, DARK, TC, TC], 8); };
  mir((X) => { for (const u of [73.5, 82.75, 61.9, 94.2]) post(X(u)); }); post(44.5); post(51.5); post(37.6); post(58.4);
  mir((X) => strap(X(58.95), X(61.3), 0, 12.6, 0, 0.45, TC));                                                                    // the two broad piers

  // upstairs, the side bays: diaper wall, window, balcony, frieze of little arches, cornice and torches
  mir((X) => {
    const c = X(78.05), [e0, e1] = seg(X(61.3), X(94.6)), hole = [[c - 4, 17.3], [c + 4, 17.3], [c + 4, 26.5], [c - 4, 26.5]];
    shape("diaper", [[e0, 17.3], [c - 4, 17.3], [c - 4, 26.5], [c + 4, 26.5], [c + 4, 17.3], [e1, 17.3], [e1, 33.8], [e0, 33.8]], [], (a, b) => [a, b, F0], [0, 0, -1], [1, 1, 1]);
    reveal("terra", "W", F0, c - 4, c + 4, 17.3, 26.5, TC, 1.1); void hole;
    const W = [c - 4, c - 1.62, c + 1.62, c + 4]; for (let i = 0; i < 3; i++) { pane("W", F0, W[i], W[i + 1], 17.3, 23.7, false, -1.1); pane("W", F0, W[i], W[i + 1], 23.7, 26.5, false, -1.1); }
    for (const u of W.slice(1, 3)) bar("metal", "W", F0, u - 0.18, u + 0.18, 17.3, 26.5, -1.1, -0.75, TRIM, "tb"); bar("metal", "W", F0, c - 4, c + 4, 23.5, 23.9, -1.1, -0.8, TRIM, "ns");
    // the wall band under it, with medallions
    strap(e0 - 0.05, e1 + 0.05, 14.7, 16.7, 0, 0.45, TC2, "tw"); face("carve", "W", F0, e0 - 0.05, e1 + 0.05, 14.7, 16.7, PALE, 0.45); strap(e0 - 0.15, e1 + 0.15, 16.7, 17.3, 0, 0.85, TC);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const u = c + s * (6.6 + i * 1.75); if (u > e0 + 0.6 && u < e1 - 0.6) blob("terra", u, 15.75, F0 - 0.45, i % 2 ? 0.62 : 0.55, i % 2 ? 0.42 : 0.55, 0.2, i % 2 ? TC2 : TC, 10, 4); }
    // the balcony, with planting, as in the renderings
    strap(c - 5.4, c + 5.4, 14.7, 15.1, 0.45, 1.75, TC, "b"); strap(c - 5.4, c + 5.4, 16.8, 17.32, 0.85, 1.85, TC, ""); for (const s of [-1, 1]) strap(c + s * 4.7, c + s * 5.35, 15.1, 16.8, 0.45, 1.7, TC, "tb");
    for (let i = 0; i < 9; i++) lathe("terra", c - 4 + i, F0 - 1.35, [[0.2, 15.1], [0.14, 15.3], [0.27, 15.8], [0.12, 16.4], [0.22, 16.8]], TC, 7);
    for (let i = 0; i < 12; i++) blob("leaf", c - 4.4 + i * 0.8, 17.5 + r() * 0.35, F0 - 1.15 - r() * 0.3, 0.7, 0.55 + r() * 0.3, 0.55, LEAVES[i % 5], 7, 4);
    // engaged columns, twisted at the foot, then entablature, cornice, torches and cartouche
    for (const s of [-1, 1]) { const u = c + s * 4.65; twist(u, F0 - 0.6, 17.7, 20.2, 0.48, 3, TC, 12, 18); lathe("terra", u, F0 - 0.6, [[0.66, 17.32], [0.66, 17.6], [0.5, 17.7]], TC, 10); lathe("terra", u, F0 - 0.6, [[0.55, 20.2], [0.55, 20.45], [0.46, 20.55], [0.42, 26.2], [0.5, 26.4], [0.46, 26.6], [0.78, 27.5]], TC, 10); strap(u - 0.75, u + 0.75, 27.5, 28.5, 0, 1.3, TC, "b");
      lathe("terra", c + s * 4.6, F0 - 0.9, [[0.42, 29.3], [0.42, 29.6], [0.25, 29.7], [0.42, 30.1], [0.3, 30.9], [0.12, 31.4], [0, 31.5]], TC, 8); lathe("terra", c + s * 1.7, F0 - 0.7, [[0.36, 29.3], [0.2, 29.6], [0.36, 30], [0.24, 30.7], [0, 31.3]], TC2, 8);
      blob("terra", c + s * 1.05, 30, F0 - 0.6, 0.55, 0.62, 0.35, TC2, 9, 5); }
    strap(c - 4.7, c + 4.7, 26.5, 27.5, 0, 0.35, TC2, ""); strap(c - 4.1, c + 4.1, 27.5, 28.5, 0, 0.8, TC, ""); for (let i = 0; i < 9; i++) strap(c - 3.7 + i * 0.86, c - 3.2 + i * 0.86, 27.65, 28.3, 0.8, 0.98, TC2);
    strap(c - 5.8, c + 5.8, 28.5, 28.9, 0, 1.45, TC, ""); strap(c - 6.2, c + 6.2, 28.9, 29.3, 0, 1.95, TC, "");
    prism("terra", [[c - 1.7, 29.3], ...arc(c, 29.1, 1.7, 5, 175, 12).map(([a, b]) => [a, 29.3 + (b - 29.1) * 0.35]).reverse().reverse(), [c + 1.7, 29.3]].filter((p, i) => i !== 0), 0, 1.5, TC, { soft: true });
    blob("terra", c, 30.9, F0 - 0.7, 0.85, 1.2, 0.4, TC, 12, 7); blob("terra", c, 30.9, F0 - 1, 0.45, 0.7, 0.3, TC2, 10, 5); lathe("terra", c, F0 - 0.7, [[0.3, 31.8], [0.42, 32.1], [0.26, 32.8], [0, 33.3]], TC, 8);
    // frieze: a row of small arches cut in a band; the wall behind is in shade
    const n = 18, w = (e1 - e0) / n, low = 33.8, high = 35.75; strap(e0, e1, 33.5, 33.8, 0, 0.3, TC2);
    const saw = [[e0, high], [e0, low]]; for (let i = 0; i < n; i++) { const m = e0 + (i + 0.5) * w; saw.push([m - 0.62, low], ...arc(m, 34.55, 0.62, 180, 0, 8), [m + 0.62, low]); } saw.push([e1, low], [e1, high]);
    face("terra", "W", F0, e0, e1, low, high, tint(DARK, 0.85)); shape("terra", saw, [], (a, b) => [a, b, F0 - 0.5], [0, 0, -1], TC);
    for (let i = 0; i < n; i++) { const m = e0 + (i + 0.5) * w, A = [[m - 0.62, low], ...arc(m, 34.55, 0.62, 180, 0, 8), [m + 0.62, low]]; for (let k = 0; k < A.length - 1; k++) quad("terra", [[A[k][0], A[k][1], F0 - 0.5], [A[k + 1][0], A[k + 1][1], F0 - 0.5], [A[k + 1][0], A[k + 1][1], F0], [A[k][0], A[k][1], F0]], [m - (A[k][0] + A[k + 1][0]) / 2, 34.3 - (A[k][1] + A[k + 1][1]) / 2 - 0.01, 0], TC2); blob("terra", m, 34.5, F0, 0.34, 0.4, 0.2, TC2, 7, 4); }
    // the cornice, and torches along the parapet
    const o0 = Math.min(X(61.2), X(96.9)), o1 = Math.max(X(61.2), X(96.9)); for (const [h0, h1, d, k] of [[35.75, 36.25, 0.6, 0], [36.25, 36.75, 0.95, 1], [36.75, 37.2, 1.35, 0], [37.2, 37.8, 1.7, 0]]) { const t = 0.9 - (1.7 - d) * 0.5; strap(X(61.2), X(96) + (X(1) > X(0) ? t : -t), h0, h1, 0, d, k ? TC2 : TC, ""); } void o0; void o1;
    for (let i = 0; i < Math.floor((e1 - e0) / 0.95); i++) strap(e0 + 0.2 + i * 0.95, e0 + 0.65 + i * 0.95, 36.3, 36.72, 0.95, 1.2, TC, "b");
    strap(X(61.2), X(96), 37.8, 38.2, -1.6, 0.5, TC2); box("terra", ...seg(X(61.2), X(96)), 36.2, 37.8, F0 + 1, F0 + 1.6, TC2, "tbw");
    for (let i = 0; i < 17; i++) lathe("terra", X(62.3 + i * 2.01), F0 - 0.1, [[0.5, 38.2], [0.5, 38.4], [0.3, 38.5], [0.46, 38.8], [0.44, 39.1], [0.24, 39.3], [0.28, 39.55], [0, 39.95]], TC, 8);
    // the corner: a slim twisted shaft, and a taller torch on a block
    twist(X(95.3), F0 - 0.25, 17.4, 33.4, 0.5, 13, TC, 14, 70); strap(X(94.6), X(96), 33.4, 35.75, 0, 0.55, TC, ""); face("terra", "W", F0, ...seg(X(94.6), X(96)), 14.7, 33.4, TC2); strap(X(94.7), X(96), 38.2, 40, -1, 0.35, TC); lathe("terra", X(95.35), F0 + 0.3, [[0.55, 40], [0.36, 40.2], [0.55, 40.6], [0.4, 41.3], [0, 41.9]], TC, 9);
  });

  // the middle bay, a foot forward: three tall arched windows between twisted columns
  { const D = 0.9, V = F0 - D, CU = [40.58, 48, 55.42], g = 2.45, o = 3.15, sp = 30.2, sill = 17.3, lift = (a, b) => [a, b, V];
    const open = CU.map((c) => [[c - o, sill], [c + o, sill], ...arc(c, sp, o, 0, 180, 24)]);
    shape("carve", [[36.6, 14.7], [59.4, 14.7], [59.4, 37.2], [36.6, 37.2]], open, lift, [0, 0, -1], PALE); strap(36.6, 59.4, 14.7, 15.2, D, D + 0.3, TC2); strap(36.6, 59.4, 16.7, 17.3, D, D + 0.5, TC, "");
    for (const s of [36.6, 59.4]) quad("terra", [[s, 14.7, V], [s, 14.7, F0], [s, 37.2, F0], [s, 37.2, V]], [s < 48 ? -1 : 1, 0, 0], TC2);
    CU.forEach((c) => {
      // the splayed, leafy jamb from the wall face back to the frame, then the glass and its transom
      const A = [[c + o, sill], ...arc(c, sp, o, 0, 180, 24), [c - o, sill]], B = [[c + g, sill], ...arc(c, sp, g, 0, 180, 24), [c - g, sill]], G = V + 1.5;
      for (let i = 0; i < A.length - 1; i++) { const m = [c - (A[i][0] + A[i + 1][0]) / 2, i === 0 || i === A.length - 2 ? 0 : sp - (A[i][1] + A[i + 1][1]) / 2, -1.4], k = i % 2 ? tint(TC2, 0.8) : tint(TC2, 0.92); quad("terra", [[...A[i], V], [...A[i + 1], V], [...B[i + 1], G], [...B[i], G]], m, k); }
      for (const s of [-1, 1]) for (let i = 0; i < 11; i++) blob("terra", c + s * (g + o) / 2, 18 + i * 1.15, V + 0.75, 0.18, 0.42, 0.3, TC2, 6, 4);
      quad("terra", [[c - o, sill, V], [c + o, sill, V], [c + g, sill, G], [c - g, sill, G]], [0, 1, 0], TC2);
      const up = (p) => [(p[0] - c + g) / (2 * g) / 8 + 0.0, (p[1] - 26.9) / 5.8 * 0.44 + 0.03], b = BUF.glass, P = [[c - g, 26.9], [c + g, 26.9], ...arc(c, sp, g, 0, 180, 24)], ids = P.map((p) => vert(b, [p[0], p[1], G], [0, 0, -1], [1.05, 1.08, 1.12], up(p)));
      for (let i = 1; i < P.length - 1; i++) tri(b, ids[0], ids[i], ids[i + 1], [...P[0], G], [...P[i], G], [...P[i + 1], G], [0, 0, -1]);
      pane("W", G, c - g, c + g, sill, 26.4, false, 0, [1, 1.03, 1.06]); box("metal", c - g, c + g, 26.4, 26.9, G - 0.4, G, TRIM, "e"); box("metal", c - g, c + g, sill, sill + 0.3, G - 0.25, G, TRIM, "e");
      // the moulding round the arch
      const M = [...arc(c, sp, 3.68, 4, 176, 24), ...arc(c, sp, o, 176, 4, 24)]; prism("terra", M, D, D + 0.32, TC, { soft: false });
    });
    for (const u of [36.95, 44.29, 51.71, 59.05]) strap(u - 0.24, u + 0.24, sill, 30.4, D, D + 0.3, TC);
    // carving over the arches: scrolled keystones, shields and the band behind them
    for (const c of [40.58, 55.42]) { blob("terra", c, 34.2, V - 0.4, 0.55, 0.85, 0.5, TC, 9, 6); blob("terra", c, 35.3, V - 0.35, 0.85, 0.5, 0.45, TC, 10, 5); for (const s of [-1, 1]) blob("terra", c + s * 1.2, 34.9, V - 0.1, 0.5, 0.42, 0.3, TC2, 8, 4); }
    for (const c of [44.29, 51.71]) { blob("terra", c, 34, V - 0.3, 0.95, 1.35, 0.42, TC, 11, 6); blob("terra", c, 34.05, V - 0.55, 0.55, 0.85, 0.35, tint(TC, 1.04), 9, 5); for (const s of [-1, 1]) blob("terra", c + s * 1.25, 34.9, V - 0.05, 0.42, 0.7, 0.3, TC2, 8, 4); }
    for (let i = 0; i < 26; i++) { const u = 37.5 + i * 0.84; if (Math.abs(u - 48) > 2.3) strap(u - 0.2, u + 0.2, 36.35, 36.74, D, D + 0.35, i % 2 ? TC : TC2, "b"); }
    blob("terra", 48, 34.6, V - 0.55, 0.62, 1.15, 0.55, tint(DARK, 0.9), 10, 6);                                                     // the dark shield under the shell
    // columns, their capitals and the blocks above
    mir((X) => { const u = X(35.5); twist(u, F0 - 0.75, 16, 31.8, 0.82, 6.5, TC, 20, 100); lathe("terra", u, F0 - 0.75, [[1.15, 14.7], [1.15, 15.3], [0.9, 15.5], [1, 15.8], [0.82, 16]], TC, 14); lathe("terra", u, F0 - 0.75, [[0.82, 31.8], [0.95, 32], [0.85, 32.2], [1.2, 33.3], [1.3, 33.5]], TC, 14); for (const s of [-1, 1]) blob("terra", u + s * 0.95, 33.1, F0 - 1.35, 0.42, 0.42, 0.35, TC, 9, 5);
      face("terra", "W", F0, ...seg(X(34.7), X(36.6)), 14.7, 37.2, TC2); strap(X(34.3), X(36.75), 33.5, 36.75, 0, 1.75, TC, ""); prism("terra", [[u, 36.2], [u + 0.8, 35.1], [u, 34], [u - 0.8, 35.1]], 1.75, 1.95, TC2); });
    // the cornice breaks forward and rises over the centre as a shell
    for (const [a, b] of [[33.9, 45.7], [50.3, 62.1]]) { strap(a, b, 36.75, 37.2, 0, 2.15, TC2, ""); strap(a - 0.1, b + 0.1, 37.2, 37.8, 0, 2.6, TC, ""); }
    const sh = (q, k) => arc(48, 35.6, q, k, 180 - k, 20); prism("terra", [...sh(3.05, 38), ...sh(2.5, 30).reverse()], 0, 2.9, TC, { soft: false }); prism("terra", [...sh(2.55, 34)], 0, 1.1, TC2, {});
    for (let i = 0; i < 9; i++) { const t = (40 + i * 12.5) * Math.PI / 180; blob("terra", 48 + Math.cos(t) * 1.75, 35.6 + Math.sin(t) * 1.75, V - 0.65, 0.24, 0.6, 0.4, i % 2 ? TC : TC2, 6, 4); }
    // the parapet: end blocks with urns, a balustrade, and the niche with its broken pediment
    const P0 = -0.7, P1 = 1.1; strap(34.4, 61.6, 37.8, 38.3, P0, P1 + 0.2, TC); strap(34.4, 45.78, 40, 40.5, P0, P1 + 0.3, TC, ""); strap(50.22, 61.6, 40, 40.5, P0, P1 + 0.3, TC, ""); strap(36.8, 45.78, 38.3, 40, P0, 0.35, TC2, "tb"); strap(50.22, 59.2, 38.3, 40, P0, 0.35, TC2, "tb"); box("terra", 34.4, 61.6, 36.2, 40, F0 + 0.7, F0 + 1.3, TC2, "bw");
    mir((X) => { strap(X(34.5), X(36.9), 38.3, 40, P0, P1 + 0.15, TC, "tb"); for (let i = 0; i < 9; i++) lathe("terra", X(37.5 + i * 0.83), F0 - 0.78, [[0.27, 38.3], [0.18, 38.5], [0.32, 38.95], [0.15, 39.6], [0.28, 40]], TC, 7);
      lathe("terra", X(35.6), F0 - 0.3, [[0.75, 40.5], [0.75, 40.8], [0.35, 41], [0.45, 41.3], [1.15, 41.9], [1.25, 42.15], [0.7, 42.4], [0.35, 42.7], [0.5, 43], [0.36, 43.5], [0, 44]], TC, 12);
      // scrolled shoulders
      const Q = [[X(45.9), 40.5], [X(43.9), 40.5], [X(44), 41.4], [X(44.7), 41.9], [X(44.9), 42.9], [X(45.2), 43.9], [X(45.9), 44.1]]; prism("terra", Q, -0.3, 0.8, TC2, { back: true }); for (const [a, b, k] of [[44.55, 41.15, 0.55], [45.1, 41.9, 0.5], [45.3, 42.7, 0.42], [45.5, 43.4, 0.34]]) { blob("terra", X(a), b, F0 - 0.8, k, k * 1.15, 0.28, TC, 9, 5); blob("terra", X(a), b, F0 - 1, k * 0.45, k * 0.5, 0.18, TC2, 7, 4); }
      // half of the broken pediment
      prism("terra", [[X(45.3), 44.6], [X(47.1), 45.75], [X(46.9), 46.25], [X(44.9), 45], [X(44.9), 44.6]], -0.8, 1.7, TC, { back: true }); });
    const nr = 1.35, nh = 42.2, N0 = [[48 - nr, 38.9], [48 + nr, 38.9], ...arc(48, nh, nr, 0, 180, 16)], nv = F0 - 1.3;
    shape("terra", [[45.8, 38.3], [50.2, 38.3], [50.2, 44.2], [45.8, 44.2]], [N0], (a, b) => [a, b, nv], [0, 0, -1], TC); for (const [u, s] of [[45.8, -1], [50.2, 1]]) quad("terra", [[u, 38.3, nv], [u, 38.3, F0 + 0.9], [u, 44.2, F0 + 0.9], [u, 44.2, nv]], [s, 0, 0], TC); quad("terra", [[45.8, 38.3, F0 + 0.9], [50.2, 38.3, F0 + 0.9], [50.2, 44.2, F0 + 0.9], [45.8, 44.2, F0 + 0.9]], [0, 0, 1], TC2);
    strap(45.3, 50.7, 44.2, 44.6, -1, 1.65, TC, "");
    // the niche: half a drum with a ribbed half dome
    const cyl = (t, h) => [48 - Math.cos(t) * nr, h, nv + Math.sin(t) * nr]; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10, m = (a + b) / 2, k = i % 2 ? TC2 : tint(TC2, 0.85); quad("terra", [cyl(a, 38.9), cyl(b, 38.9), cyl(b, nh), cyl(a, nh)], [Math.cos(m), 0, -Math.sin(m)], k);
      for (let j = 0; j < 4; j++) { const S = (t, f) => [48 - Math.cos(t) * Math.cos(f) * nr, nh + Math.sin(f) * nr, nv + Math.sin(t) * Math.cos(f) * nr], f0 = Math.PI / 2 * j / 4, f1 = Math.PI / 2 * (j + 1) / 4; quad("terra", [S(a, f0), S(b, f0), S(b, f1), S(a, f1)], [Math.cos(m), -0.5, -Math.sin(m)], tint(k, 0.85)); } }
    flat("terra", Array.from({ length: 11 }, (_, i) => { const p = cyl(Math.PI * i / 10, 0); return [p[0], p[2]]; }), 38.9, TC); prism("terra", [...arc(48, nh, 1.62, 0, 180, 16), ...arc(48, nh, nr, 180, 0, 16)], 1.3, 1.5, TC, {});
    blob("terra", 48, 44.1, F0 - 1.6, 0.42, 0.75, 0.45, TC, 9, 6); lathe("terra", 48, F0 - 0.4, [[0.4, 44.6], [0.4, 45.1], [0.2, 45.3], [0.36, 45.7], [0, 46.1]], TC, 8);
  }

  /* ---- the ground: court, front garden and fence; behind, the corners, raised beds and dog run (site plan) ---- */
  if (landscape) {
    const inset = (a, b, c, d) => rect(a, b, c, d);
    function tree(u, v, h, w, seed) { const q = rng(seed); lathe("leaf", u, v, [[0.32, 0.4], [0.22, h * 0.45], [0.12, h * 0.8]], BARK, 7);
      for (let i = 0; i < 78; i++) { const y = 1 - 2 * (i + 0.5) / 78, a = i * 2.39996, k = Math.sqrt(1 - y * y) * (y < 0 ? 1 : 0.86) * (0.8 + q() * 0.3), s = w * (0.21 + q() * 0.13); blob("leaf", u + Math.cos(a) * k * w * 0.82, h * 0.64 + y * h * 0.31, v + Math.sin(a) * k * w * 0.8, s, s * 0.85, s, tint(LEAVES[i % 5], 0.82 + 0.13 * (y + 1)), 7, 4); } }
    function shrubs(a, b, c, d, step, h, s, seed) { const q = rng(seed); for (let u = a + step / 2; u < b; u += step) for (let v = c + step / 2; v < d; v += step) blob("leaf", u + (q() - 0.5) * step * 0.6, h + s * 0.25, v + (q() - 0.5) * step * 0.6, s * (0.7 + q() * 0.4), s * (0.6 + q() * 0.4), s * (0.7 + q() * 0.4), LEAVES[Math.floor(q() * 5)], 6, 4); }
    const bed = (P, h = 0.45) => { slab("ground", P, h, CONC); };
    // window boxes along the shopfronts, on the sidewalk side, as in the renderings
    for (const [a, b, door] of bays) if (!door) { box("metal", a + 0.4, b - 0.4, 0, 0.8, F0 - 1.45, F0 - 0.65, SOIL); for (let u = a + 0.8; u < b - 0.5; u += 0.75) { blob("leaf", u, 1, F0 - 1.05, 0.5, 0.45, 0.45, LEAVES[Math.floor(r() * 5)], 6, 4); if (r() < 0.6) blob("leaf", u + 0.2, 1.4, F0 - 1.2, 0.22, 0.2, 0.22, FLOWER[Math.floor(r() * 3)], 5, 3); } }
    // the court: pavers, a bed by the back wall, benches
    slab("paver", inset(AW + 0.02, 113.9, 4, AV - 0.3), 0.25, col("#d3cdc0")); bed(inset(107.5, 113.6, 23.5, 33)); flat("leaf", inset(107.9, 113.2, 23.9, 32.6), 0.5, SOIL); shrubs(107.9, 113.2, 23.9, 32.6, 1.6, 0.5, 1, 4); tree(109.6, 29.2, 15, 4.2, 71);
    bed(inset(97, 103, 5, 9.8)); flat("leaf", inset(97.4, 102.6, 5.4, 9.4), 0.5, SOIL); shrubs(97.4, 102.6, 5.4, 9.4, 1.5, 0.5, 0.95, 5); for (const [u, v, a, b] of [[111.6, 13.6, 1.6, 6], [98.6, 12, 1.6, 4.5], [104.6, 6, 5.5, 1.6]]) { box("metal", u, u + a, 1.4, 1.65, v, v + b, col("#a5814f"), ""); box("metal", u + 0.25, u + a - 0.25, 0.25, 1.4, v + 0.3, v + b - 0.3, TRIM); }
    // the front garden: groundcover and three trees
    slab("ground", inset(WU0 + 0.02, 187.6, 0.9, WV - 0.05), 0.4, SOIL); shrubs(WU0 + 0.3, 187.4, 1.2, WV - 1.6, 2.05, 0.4, 1.25, 6); for (const [i, u] of [126, 151, 176].entries()) tree(u, 5, 26, 4.6, 11 + i);
    // the slatted fence, ochre like the fins, with vines over it
    const slats = (side, at, a, b, h, w, c, mat = "metal") => { const n = Math.round((b - a) / w), q = (b - a) / n; for (let i = 0; i < n; i++) bar(mat, side, at, a + i * q + q * 0.09, a + (i + 1) * q - q * 0.09, 0.25, h, 0, 0.12, tint(c, i % 7 === 3 ? 0.8 : i % 3 ? 1 : 0.92), "b"); for (const y of [0.8, h - 0.8]) face(mat, side, at, a, b, y, y + 0.3, tint(c, 0.6), -0.02); if (side === "W") for (const y of [0.8, h - 0.8]) face(mat, "E", at, a, b, y, y + 0.3, tint(c, 0.6), 0.03); };
    slats("W", 0.7, AW + 0.3, 187.8, 5, 0.62, tint(OCHRE, 0.82)); for (let u = AW + 0.5; u < 188; u += 7.6) box("metal", u - 0.12, u + 0.12, 0, 5.1, 0.72, 0.98, TRIM);
    for (const c of [122, 143, 163, 181]) for (let i = 0; i < 16; i++) blob("leaf", c + (r() - 0.5) * 10, 5 - r() * r() * 2, 0.5, 0.55, 0.42, 0.3, LEAVES[Math.floor(r() * 5)], 6, 4);
    slab("ground", inset(188, 191.8, 0.9, 71), 0.2, CONC);
    // behind: the walk along the back wall, and the planted corner and island of the parking lot
    slab("ground", inset(13, 187.4, BACK + 0.02, 68), 0.25, CONC); slab("ground", [[5.5, 123.6], [25, 123.6], [25, 117.4], [0.5, 117.4], [0.5, 118.6]], 0.5, CONC); shrubs(2.5, 24.5, 118, 123, 2, 0.5, 1.1, 7); tree(7.5, 119.8, 20, 5, 21); tree(20.5, 119.8, 20, 5, 22);
    bed(inset(103.4, 111.4, 106.4, 123.6), 0.5); shrubs(104, 111, 107, 123, 2, 0.5, 1.1, 8); tree(107.4, 110.8, 21, 5.4, 23);
    // the garden: raised beds, a shed, the generator's enclosure, the dog run
    slab("paver", inset(156, 180, 71.8, 109.6), 0.25, col("#cfc8b8")); const pot = (u, v, a, b) => { box("metal", u, u + a, 0.25, 2, v, v + b, col("#9a7a52")); flat("leaf", inset(u + 0.15, u + a - 0.15, v + 0.15, v + b - 0.15), 2.03, SOIL); shrubs(u + 0.2, u + a - 0.2, v + 0.2, v + b - 0.2, 1.25, 2.03, 0.7, Math.round(u * 7 + v)); };
    for (const v of [75.4, 81, 86.6, 92.2, 97.8, 103.4]) pot(172.4, v, 6.1, 2.5); for (const v of [73, 82, 91.2, 100.6]) pot(164.6, v, 2.5, 6.1);
    box("panel", 156.6, 161.4, 0.25, 7.6, 73, 78, TAN); prism2(156.2, 161.8, 72.6, 78.4, 7.6, 9.4); tree(158.4, 82.4, 18, 4.8, 24);
    function prism2(a, b, c, d, h0, h1) { const m = (c + d) / 2; quad("metal", [[a, h0, c], [b, h0, c], [b, h1, m], [a, h1, m]], [0, 1, -1], TRIM); quad("metal", [[a, h0, d], [b, h0, d], [b, h1, m], [a, h1, m]], [0, 1, 1], TRIM); for (const [u, s] of [[a, -1], [b, 1]]) quad("metal", [[u, h0, c], [u, h0, d], [u, h1, m], [u, h1, m]], [s, 0, 0], tint(TAN, 0.9)); }
    { const w = [[157.4, 111, 179.2, 111.5], [157.4, 122.8, 179.2, 123.3], [157.4, 111.5, 157.9, 122.8], [178.7, 111.5, 179.2, 122.8]]; for (const [a, c, b, d] of w) box("rib", a, b, 0, 8, c, d, TAN); slab("ground", inset(157.9, 178.7, 111.5, 122.8), 0.2, CONC); box("metal", 161, 175.5, 0.2, 6.8, 114, 120.4, col("#8f979a")); for (let i = 0; i < 6; i++) box("metal", 162 + i * 2.2, 163.4 + i * 2.2, 2, 5.6, 113.92, 114, TRIM, "e"); lathe("metal", 173, 117.2, [[0.4, 6.8], [0.4, 8.6], [0, 8.6]], TRIM, 10); }
    slab("ground", inset(180.6, 191.8, 71.8, 123.4), 0.3, col("#c9bba2")); const open = (side, at, a, b) => { for (const y of [0.7, 4.7]) bar("metal", side, at, a, b, y, y + 0.16, 0, 0.12, TRIM, ""); for (let x = a; x <= b + 0.01; x += (b - a) / Math.round((b - a) / 0.8)) bar("metal", side, at, x - 0.05, x + 0.05, 0.3, 5, 0.02, 0.1, TRIM, "b"); };
    open("N", 180.6, 71.8, 110); open("S", 191.7, 71.8, 123.4); open("W", 71.8, 180.7, 191.6);
    // the seven-foot plank fence along the alley
    { const c = col("#a07d55"), a = 25.6, b = 191.7, n = 260, q = (b - a) / n; for (let i = 0; i < n; i++) box("metal", a + i * q + 0.02, a + (i + 1) * q - 0.02, 0.15, 6.85 + (i % 2) * 0.15, 123.7, 123.8 + (i % 2) * 0.06, tint(c, 0.86 + r() * 0.2), "b"); for (const y of [1.4, 5.4]) box("metal", a, b, y, y + 0.35, 123.55, 123.7, tint(c, 0.8), "e"); }
  }

  /* ---- one mesh to a material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "1539-n-pulaski";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([u, v]) => { const [x, z] = toLocal(u, v); return [x + ox, z + oz]; }); };

// The lot, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function pulaski1539Site(origin = PULASKI_1539_CENTRE) {
  return ring([[0, 0], [192, 0], [192, 124], [5, 124], [0, 119]], origin);
}
/*
 * What the map should hide, as flat closed rings [x, z, x, z, ...] of local metres round origin: the whole old arcade, front and
 * back (OpenStreetMap way 162392220), and the empty lots beside it. Kept 2 ft inside the lot so no neighbour is touched.
 */
export function pulaski1539BuildingFootprints(origin = PULASKI_1539_CENTRE) {
  const q = [[2, 2], [94, 2], [94, 12], [186, 12], [186, 62], [102, 62], [102, 118], [2, 118]];
  return [ring([...q, q[0]], origin).flat()];
}
