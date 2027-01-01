/*
 * The former Pullman Bank tower, 1000 E. 111th St., Chicago (begun 1973; U.S. Bank's until 2021; architect not found), beside the
 * Bishop Ford Freeway. An existing building, as it stands. Made for Chicago Cityscape's Real-Time Development Map; standalone,
 * not in the film.
 *
 * Drawn: the podium on its piers, its two light wells and drive-through canopy; the tower slab with its blank ends, the glass
 * office floors on its north and south, the roof screen and the machinery behind it; and (option `landscape`) the south plaza
 * with its fountain and planters, the flagpoles, lawns, walks and the grove on the west.
 *
 * NOT DRAWN: signs (U.S. Bank's red ones on the screen do not show in the 2023-2025 aerials, and what replaced them was not found); the
 * parking lots and drives; the small service building by 111th St.; the pond; parked cars.
 *
 * Coordinates: local metres, x east, y up, z south, about E_111TH_1000_CENTRE; correct for any origin. y = 0 is the south
 * plaza's surroundings, 181.4 m NAVD88 (the north side is 1.3 m lower; the map's ground is flat). Built in the building's frame, turned 21.75 degrees:
 * x = u cos + w sin, z = -u sin + w cos, with ROT = -21.75 degrees.
 *
 * MEASURED (USGS Cook County LiDAR, flown April-May 2017; refs/lidar-heights.png)
 *   - Podium: u -23.9 to 11.25, w -30.7 to 31.75, roof 9.85 m. Canopy: to u 31.95, w -18.8 to -7.3, 5.15 m.
 *   - Tower slab: u -20.2 to 7.2, w 13.4 to 26.15; roof deck 46 m, screen 50.6 m. Glass boxes: u -16.6 to 3.55, out to w 8.2 and
 *     28.65, 41.8 m. Planters 1.45 m; flagpoles 21.6, 17 and 16.6 m; the trees' places and heights.
 * FROM THE AERIALS (Cook County, 2009-2025; those of 2009-2014 lean enough to show the walls): the blank ends, the curtain wall's
 *   bays and top slots, the piers on the south, the light wells, the toothed screen, the machinery (as of 2025), the plaza, lawns.
 * ASSUMED: nine office floors (31.95 m of glass over the podium, 3.55 m each, which with the podium's two and the screen's one makes the
 *   12 stories OpenStreetMap and a 2015 leasing brochure count); how far the ground floor is set back and what it looks like; the
 *   piers on the other three sides; the canopy's posts; all colours, which come from aerials.
 *
 * Tier S: 10,679 triangles, 15 materials. Options: `landscape` (on).
 */
export const E_111TH_1000_CENTRE = [-87.5991, 41.6944];
export const E_111TH_1000_BBOX = [-87.599815, 41.693838, -87.598611, 41.694992];

const [LON0, LAT0] = E_111TH_1000_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (-21.75 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outlines at the ground, [u, w]
const PODIUM = [[-23.9, -30.7], [11.25, -30.7], [11.25, 31.75], [-23.9, 31.75]];
const CANOPY = [[11.25, -18.8], [31.95, -18.8], [31.95, -7.3], [11.25, -7.3]];
const LAWN_W = [[-55.01, -40.9], [-46.43, -41.17], [-25.46, -40.06], [-24.76, -31.18], [-26.17, 25.44], [-26.96, 29.39], [-48.78, 27.35], [-49.2, 18.37], [-51.47, -3.15], [-48.47, -10.67], [-45.74, -20.44]];
const LAWN_N = [[-20.22, -38.73], [6.12, -40.29], [6.8, -33.6], [-22.91, -33.35]];
const LAWN_SW = [[-30.45, 31.61], [-24.4, 31.51], [-16.75, 31.91], [-15.84, 43.34], [-18.92, 43.91], [-25.73, 43.44]];
const LAWN_SE = [[10.39, 31.02], [11.09, 26.96], [17.79, 27.14], [20.51, 29.5], [22.61, 45.89], [20.04, 50.23], [13.58, 51.48], [12.43, 42.79], [10.68, 33.42]];
const LAWN_E = [[10.94, 2.51], [14.36, 7.44], [20.07, 19.08], [19.25, 20.86], [11.1, 18.68]];
const WALK_N = [[-23.47, -41.4], [-19.99, -41.8], [10.52, -43.7], [10.57, -41.27], [-22.85, -39]];
const WALK_W = [[-38.62, 26.92], [-38.62, 25.26], [-26.05, 26.87], [-24.05, 28.06], [-24.41, 30.99], [-30.61, 31.21]];
// the ground as drawn
const SITE = [[-52, -50], [14, -46], [33, -27], [33, 2], [23, 24], [23, 58], [-27, 50], [-37, 36], [-52, 30]];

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
function tri(s, a, b, c, n, uv = [[0, 0], [1, 0], [0.5, 1]]) {
  let m = unit(cross(sub(b, a), sub(c, a)));
  if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] < 0) { [b, c] = [c, b]; uv = [uv[0], uv[2], uv[1]]; m = m.map((v) => -v); }
  [a, b, c].forEach((p, i) => { s.p.push(...p); s.n.push(...m); s.t.push(...uv[i]); });
}
function box(s, u0, u1, y0, y1, w0, w1, top = s, bottom = false) {
  const q = 4;
  quad(top, [u0, y1, w0], [u1, y1, w0], [u1, y1, w1], [u0, y1, w1], [0, 1, 0], [[u0 / q, w0 / q], [u1 / q, w0 / q], [u1 / q, w1 / q], [u0 / q, w1 / q]]);
  if (bottom) quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], [0, -1, 0]);
  const U = [[u0 / q, y0 / q], [u1 / q, y0 / q], [u1 / q, y1 / q], [u0 / q, y1 / q]], W = [[w0 / q, y0 / q], [w1 / q, y0 / q], [w1 / q, y1 / q], [w0 / q, y1 / q]];
  quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y1, w0], [u0, y1, w0], [0, 0, -1], U);
  quad(s, [u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1], [0, 0, 1], U);
  quad(s, [u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0], [-1, 0, 0], W);
  quad(s, [u1, y0, w0], [u1, y0, w1], [u1, y1, w1], [u1, y1, w0], [1, 0, 0], W);
}
function cap(THREE, s, ring, y) {
  const v = ring.map(([x, z]) => new THREE.Vector2(x, z));
  for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
    let [a, b, c] = t.map((i) => [ring[i][0], y, ring[i][1]]);
    if (cross(sub(b, a), sub(c, a))[1] < 0) [b, c] = [c, b];
    for (const q of [a, b, c]) { s.p.push(...q); s.n.push(0, 1, 0); s.t.push(q[0] / 4, q[2] / 4); }
  }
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

export function buildE111th1000({ THREE, origin = E_111TH_1000_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `ps111-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // light wall panels: one repeat = 4 x 4 m, joints every 2 m across and 4 m up
  const panels = canvas(THREE, 256, 256, (g, w, h) => {
    const r = seeded(5); g.fillStyle = "#cfcec7"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2; i++) { g.fillStyle = r() > 0.5 ? "#d6d5ce" : "#c9c8c0"; g.globalAlpha = 0.6; g.fillRect((i * w) / 2, 0, w / 2, h); }
    g.globalAlpha = 1; g.fillStyle = "#aeada6"; g.fillRect(0, 0, 3, h); g.fillRect(w / 2, 0, 3, h); g.fillRect(0, 0, w, 3);
  });
  // plaza stone: one repeat = 4 x 4 m
  const stones = canvas(THREE, 256, 256, (g, w, h) => {
    const r = seeded(9); g.fillStyle = "#a9a69d"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { g.fillStyle = ["#bdbab0", "#cbc8be", "#b1aea5", "#c4c0b4"][Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 4 + 1, (j * h) / 8 + 1, w / 4 - 2, h / 8 - 2); g.fillRect(((i + (j % 2) / 2) * w) / 4 - w + 1, (j * h) / 8 + 1, w / 4 - 2, h / 8 - 2); }
  });
  const M = {
    wall: mat("light-panels", 0xffffff, { map: panels }),
    edge: mat("podium-concrete", 0xd6d4cc),
    roof: mat("podium-roof", 0xd9d8d3),
    glass: mat("tower-glass", 0x46535a, { roughness: 0.5 }),
    metal: mat("grey-metal", 0x8d9693, { roughness: 0.7, metalness: 0.1 }),
    dark: mat("dark-openings", 0x2b3337),
    unit: mat("roof-machines", 0xa9acaa, { roughness: 0.7 }),
    paving: mat("plaza-stone", 0xffffff, { map: stones, roughness: 1 }),
    ring: mat("dark-paving", 0x86847b, { roughness: 1 }),
    walk: mat("concrete-walk", 0xd6cfbd, { roughness: 1 }),
    water: mat("fountain-water", 0x8fb6c4, { roughness: 0.5 }),
    lawn: mat("lawn", 0x66793f, { roughness: 1 }),
    earth: mat("planting-bed", 0x75604a, { roughness: 1 }),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { metal: [], edge: [] }; // straight members: [from, to, width, depth]
  const bar = (k, a, b, w = 0.15, d = w) => bars[k].push([a, b, w, d]);

  // An upright plane: N, S face front and back at w = d; E, W at u = d. `at(a, y, o)`: along, up, out.
  const plane = (side, d) => ({
    N: { at: (a, y, o = 0) => [a, y, d - o], n: [0, 0, -1] }, S: { at: (a, y, o = 0) => [a, y, d + o], n: [0, 0, 1] },
    E: { at: (a, y, o = 0) => [d + o, y, a], n: [1, 0, 0] }, W: { at: (a, y, o = 0) => [d - o, y, a], n: [-1, 0, 0] },
  })[side];
  // +1 if `along` runs left to right for someone facing the plane from outside
  const hand = { N: -1, S: 1, E: -1, W: 1 };
  // a flat shape on a plane, [[along, up], ...], with world-scale uv (or uv fitted to `fit` = [a0, y0, size, mirror])
  const shape = (s, f, pts, o = 0, fit) => {
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, y]) => new THREE.Vector2(a, y)), [])) {
      let q = t.map((i) => pts[i]), P = q.map(([a, y]) => f.at(a, y, o));
      const m = cross(sub(P[1], P[0]), sub(P[2], P[0]));
      if (m[0] * f.n[0] + m[2] * f.n[2] < 0) { q = [q[0], q[2], q[1]]; P = [P[0], P[2], P[1]]; }
      P.forEach((p, i) => { s.p.push(...p); s.n.push(...f.n); s.t.push(...(fit ? [fit[3] * (q[i][0] - fit[0]) / fit[2] + (fit[3] < 0 ? 1 : 0), (q[i][1] - fit[1]) / fit[2]] : [q[i][0] / 4, q[i][1] / 4])); });
    }
  };
  const rect = (s, f, a0, a1, y0, y1, o = 0) => shape(s, f, [[a0, y0], [a1, y0], [a1, y1], [a0, y1]], o);
  // a raised strip: front face and its four edges
  const strip = (s, f, a0, a1, y0, y1, o) => {
    const P = (a, y, e) => f.at(a, y, e), side = sub(f.at(1, 0), f.at(0, 0));
    rect(s, f, a0, a1, y0, y1, o);
    quad(s, P(a0, y1, 0), P(a1, y1, 0), P(a1, y1, o), P(a0, y1, o), [0, 1, 0]); quad(s, P(a0, y0, 0), P(a1, y0, 0), P(a1, y0, o), P(a0, y0, o), [0, -1, 0]);
    quad(s, P(a0, y0, 0), P(a0, y0, o), P(a0, y1, o), P(a0, y1, 0), side.map((v) => -v)); quad(s, P(a1, y0, 0), P(a1, y0, o), P(a1, y1, o), P(a1, y1, 0), side);
  };

  const lid = (s, u0, u1, w0, w1, y) => quad(s, [u0, y, w0], [u1, y, w0], [u1, y, w1], [u0, y, w1], [0, 1, 0], [[u0 / 4, w0 / 4], [u1 / 4, w0 / 4], [u1 / 4, w1 / 4], [u0 / 4, w1 / 4]]);
  const [PU0, PU1, PW0, PW1] = [-23.9, 11.25, -30.7, 31.75]; // podium
  const [SU0, SU1, SW0, SW1] = [-20.2, 7.2, 13.4, 26.15]; // tower slab
  const [GU0, GU1, GN, GS] = [-16.6, 3.55, 8.2, 28.65]; // glass boxes
  const ROOF = 9.85, DECK = 46, SCREEN = 50.3, GTOP = 41.8;

  // ======== podium ========
  {
    const WN = 8.5, y0 = 7.3; // the wells' north side; underside of the roof edge
    for (const [a, b, c, d] of [[PU0, PU1, PW0, WN], [PU0, SU0, WN, SW0], [SU1, PU1, WN, SW0], [GU0, GU1, WN, SW0], [PU0, PU1, SW0, PW1]]) lid(B.roof, a, b, c, d, ROOF);
    // the deep pale roof edge, its coping and underside
    for (const [side, d, a, b] of [["N", PW0, PU0, PU1], ["S", PW1, PU0, PU1], ["W", PU0, PW0, PW1], ["E", PU1, PW0, PW1]]) rect(B.edge, plane(side, d), a, b, y0, ROOF);
    box(B.edge, PU0, PU1, ROOF, ROOF + 0.2, PW0, PW0 + 0.35); box(B.edge, PU0, PU1, ROOF, ROOF + 0.2, PW1 - 0.35, PW1);
    box(B.edge, PU0, PU0 + 0.35, ROOF, ROOF + 0.2, PW0 + 0.35, PW1 - 0.35); box(B.edge, PU1 - 0.35, PU1, ROOF, ROOF + 0.2, PW0 + 0.35, PW1 - 0.35);
    quad(B.edge, [PU0, y0, PW0], [PU1, y0, PW0], [PU1, y0, PW1], [PU0, y0, PW1], [0, -1, 0]);
    // set-back ground floor
    const r = 2.4;
    for (const [side, d, a, b] of [["N", PW0 + r, PU0 + r, PU1 - r], ["S", PW1 - r, PU0 + r, PU1 - r], ["W", PU0 + r, PW0 + r, PW1 - r], ["E", PU1 - r, PW0 + r, PW1 - r]]) {
      const f = plane(side, d), n = Math.round((b - a) / 2.2); rect(B.dark, f, a, b, 0, y0); strip(B.metal, f, a, b, 3.5, 3.9, 0.08);
      for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; bar("metal", f.at(t, 0, 0.04), f.at(t, y0, 0.04), 0.1); }
    }
    // piers: four a side north and south, seven east and west
    const pier = (u, w, a, b) => box(B.edge, u - a, u + a, 0, y0, w - b, w + b);
    for (const u of [-19.5, -10.7, -1.9, 6.9]) { pier(u, PW0 + 1, 0.7, 1); pier(u, PW1 - 1, 0.7, 1); }
    for (let i = 0; i < 7; i++) { const w = PW0 + 4.46 + i * 8.92; pier(PU0 + 1, w, 1, 0.7); pier(PU1 - 1, w, 1, 0.7); }
    // light wells at the tower's north corners
    for (const [a, b] of [[SU0, GU0], [GU1, SU1]]) {
      const c = WN, d = SW0, q = 0.3;
      for (const [A, D, n] of [[[a, c], [b, c], [0, 0, 1]], [[a, d], [b, d], [0, 0, -1]], [[a, c], [a, d], [1, 0, 0]], [[b, c], [b, d], [-1, 0, 0]]]) quad(B.dark, [A[0], q, A[1]], [D[0], q, D[1]], [D[0], ROOF, D[1]], [A[0], ROOF, A[1]], n);
      lid(B.earth, a, b, c, d, q); box(B.edge, a, b, ROOF, ROOF + 0.25, c - 0.3, c);
    }
    for (const [u, w, a, h] of [[3.1, -20.1, 0.6, 0.35], [-0.4, -25.1, 0.35, 0.8], [-16.4, -23.9, 0.3, 0.7], [-10.5, -17.6, 0.3, 0.5], [-18.5, -21.5, 0.25, 0.7], [0.9, 2.3, 0.35, 0.7], [6.8, 6.4, 0.3, 0.7], [-20.2, 26, 0.35, 0.8], [5.5, 28.3, 0.35, 0.8], [4.4, 29.9, 0.3, 0.6]]) box(B.unit, u - a, u + a, ROOF, ROOF + h, w - a, w + a);
  }

  // ======== tower ========
  for (const [side, d, a, b] of [["W", SU0, SW0, SW1], ["E", SU1, SW0, SW1]]) rect(B.wall, plane(side, d), a, b, ROOF, SCREEN);
  for (const [side, d] of [["N", SW0], ["S", SW1]]) { const f = plane(side, d); rect(B.wall, f, SU0, GU0, ROOF, GTOP); rect(B.wall, f, GU1, SU1, ROOF, GTOP); rect(B.wall, f, SU0, SU1, GTOP, SCREEN); }
  lid(B.roof, SU0, SU1, SW0, SW1, DECK);
  { // the screen's inner faces, top, and the teeth along it
    const t = 0.4, I = [SU0 + t, SU1 - t, SW0 + t, SW1 - t];
    for (const [A, D, n] of [[[I[0], I[2]], [I[1], I[2]], [0, 0, 1]], [[I[0], I[3]], [I[1], I[3]], [0, 0, -1]], [[I[0], I[2]], [I[0], I[3]], [1, 0, 0]], [[I[1], I[2]], [I[1], I[3]], [-1, 0, 0]]]) quad(B.metal, [A[0], DECK, A[1]], [D[0], DECK, D[1]], [D[0], SCREEN, D[1]], [A[0], SCREEN, A[1]], n);
    lid(B.dark, SU0, SU1, SW0, I[2], SCREEN); lid(B.dark, SU0, SU1, I[3], SW1, SCREEN); lid(B.dark, SU0, I[0], I[2], I[3], SCREEN); lid(B.dark, I[1], SU1, I[2], I[3], SCREEN);
    const teeth = (a, b, n, at) => { for (let i = 0; i < n; i++) { const c = a + ((b - a) * (i + 0.5)) / n, h = ((b - a) / n) * 0.37; bar("edge", at(c - h), at(c + h), 0.4, 0.3); } };
    for (const w of [SW0 + 0.2, SW1 - 0.2]) teeth(SU0, SU1, 20, (c) => [c, SCREEN + 0.15, w]);
    for (const u of [SU0 + 0.2, SU1 - 0.2]) teeth(SW0 + 0.5, SW1 - 0.5, 9, (c) => [u, SCREEN + 0.15, c]);
    // ribs on the inside of the screen
    for (let i = 1; i < 14; i++) { const u = SU0 + ((SU1 - SU0) * i) / 14; for (const [w, k] of [[I[2] + 0.12, 1], [I[3] - 0.12, -1]]) { bar("metal", [u, DECK, w], [u, SCREEN, w], 0.14); bar("metal", [u, SCREEN - 0.6, w], [u, DECK, w + k * 1.4], 0.1); } }
  }
  // glass boxes: nine floors, five bays of two
  const glaze = (side, d, a, b, bays) => {
    const f = plane(side, d), top = 40, F = (top - ROOF) / 9, m = (b - a) / bays;
    for (let j = 0; j < 9; j++) { const y = ROOF + j * F; rect(B.metal, f, a, b, y, y + 0.95, 0.02); rect(B.glass, f, a, b, y + 0.95, y + F); bar("metal", f.at(a + 0.04, y + 0.95, 0.05), f.at(b - 0.04, y + 0.95, 0.05), 0.12); bar("metal", f.at(a + 0.04, y + 2.25, 0.03), f.at(b - 0.04, y + 2.25, 0.03), 0.07); }
    rect(B.metal, f, a, b, top, GTOP, 0.02); bar("metal", f.at(a + 0.04, GTOP - 0.07, 0.06), f.at(b - 0.04, GTOP - 0.07, 0.06), 0.2); bar("metal", f.at(a + 0.04, top, 0.05), f.at(b - 0.04, top, 0.05), 0.12);
    for (let i = 0; i <= bays; i++) { const t = a + i * m; bar("metal", f.at(t, ROOF, 0.14), f.at(t, GTOP, 0.14), 0.3); if (i < bays) for (const q of [0.25, 0.5, 0.75]) if (m * 0.25 > 0.5 || q === 0.5) bar("metal", f.at(t + q * m, ROOF, 0.05), f.at(t + q * m, top, 0.05), q === 0.5 ? 0.16 : 0.07); }
    if (bays === 5) for (let i = 0; i < 5; i++) for (const q of [0.36, 0.56]) rect(B.dark, f, a + (i + q) * m, a + (i + q + 0.1) * m, top + 0.35, GTOP - 0.35, 0.05);
  };
  glaze("N", GN, GU0, GU1, 5); glaze("S", GS, GU0, GU1, 5);
  glaze("W", GU0, GN, SW0, 2); glaze("E", GU1, GN, SW0, 2); glaze("W", GU0, SW1, GS, 1); glaze("E", GU1, SW1, GS, 1);
  lid(B.roof, GU0, GU1, GN, SW0, GTOP); lid(B.roof, GU0, GU1, SW1, GS, GTOP);
  // machinery behind the screen
  const disc = (s, u, w, r, y, n = 12) => cap(THREE, s, Array.from({ length: n }, (_, i) => [u + r * Math.cos((i * 2 * Math.PI) / n), w + r * Math.sin((i * 2 * Math.PI) / n)]), y);
  for (const u of [-2.3, 1.7]) {
    box(B.unit, u - 1.2, u + 1.2, DECK + 0.6, DECK + 3, 15.2, 20.6); for (const w of [15.5, 20.3]) for (const k of [-1, 1]) bar("metal", [u + k, DECK, w], [u + k, DECK + 0.6, w], 0.15);
    for (const k of [-0.58, 0.58]) for (let i = 0; i < 4; i++) disc(B.dark, u + k, 15.9 + i * 1.33, 0.5, DECK + 3.03);
  }
  box(B.edge, -13.7, -10.6, DECK, DECK + 3, 20.2, 23); box(B.unit, -6.8, -5.4, DECK, DECK + 0.9, 19.5, 20.9); box(B.unit, -18.6, -17.6, DECK, DECK + 1.2, 17.5, 19.5); box(B.unit, 4.2, 5.4, DECK, DECK + 0.5, 21.8, 23);
  for (const u of [-16, -14.1, -12.2]) { for (const w of [14.6, 17]) bar("metal", [u, DECK, w], [u, DECK + 2.6, w], 0.14); bar("metal", [u, DECK + 2.6, 14.6], [u, DECK + 2.6, 17], 0.14); }
  for (const w of [14.6, 17]) bar("metal", [-16, DECK + 2.6, w], [-12.2, DECK + 2.6, w], 0.14);
  box(B.unit, -6.9, -6.3, DECK, DECK + 4, 14.9, 15.5); box(B.unit, -0.6, 1.4, GTOP, GTOP + 1, 10, 11.4);

  // ======== drive-through canopy ========
  box(B.edge, PU1, 31.95, 4.3, 5.15, -18.8, -7.3, B.roof, true); for (const w of [-18.8, -7.6]) box(B.edge, PU1, 31.95, 5.15, 5.35, w, w + 0.3); box(B.edge, 31.65, 31.95, 5.15, 5.35, -18.5, -7.6);
  for (const u of [15.4, 19.6, 23.8, 28]) { box(B.edge, u - 0.6, u + 0.6, 0, 0.18, -17.8, -8.3); for (const w of [-16.3, -9.8]) box(B.edge, u - 0.3, u + 0.3, 0.18, 4.3, w - 0.3, w + 0.3); box(B.metal, u - 0.3, u + 0.3, 0.18, 1.5, -13.6, -12.4); }

  // ======== grounds ========
  const trees = [], clumps = [];
  if (landscape) {
    const poly = (s, pts, y) => cap(THREE, s, pts, y), rnd = seeded(31);
    poly(B.lawn, LAWN_W, 0.05); poly(B.lawn, LAWN_N, 0.05); poly(B.lawn, LAWN_SW, 0.05); poly(B.lawn, LAWN_SE, 0.05); poly(B.lawn, LAWN_E, 0.05);
    poly(B.walk, WALK_N, 0.1); lid(B.walk, -24.3, -21, -41, PW0, 0.12); lid(B.walk, 7.6, 10.6, -41, PW0, 0.12); poly(B.walk, WALK_W, 0.1);
    poly(B.ring, [[12, -27], [32, -27], [32, 1], [17, 4], [12.6, 2]], 0.05);
    // plaza, fountain, planters
    lid(B.paving, -17.7, 3.1, PW1 - 2.4, 49.2, 0.1); disc(B.ring, -7.3, 38.4, 6, 0.15, 40);
    const tub = (a, b, c, d, h, t, top, s, hi) => { box(B.edge, a, b, 0, h, c, c + t); box(B.edge, a, b, 0, h, d - t, d); box(B.edge, a, a + t, 0, h, c + t, d - t); box(B.edge, b - t, b, 0, h, c + t, d - t); lid(s, a + t, b - t, c + t, d - t, hi); };
    tub(-10.45, -4.05, 35.1, 41.8, 0.85, 0.6, 0, B.water, 0.6);
    for (const [a, b] of [[-25.3, -18.7], [4.5, 11]]) { tub(a, b, 32.9, 39.3, 1.45, 1.1, 0, B.earth, 1.3); for (let i = 0; i < 16; i++) clumps.push([a + 1.5 + rnd() * (b - a - 3), 34.4 + rnd() * 3.4, 0.4, 1.3]); }
    for (const u of [-17.2, 2.6]) box(B.dark, u - 0.25, u + 0.25, 0.1, 0.55, 35, 37.6);
    // beds at the walls, and the hedge on the east
    for (const [a, b, c, d] of [[-23.5, -18, 29.6, 32.4], [3.4, 10.8, 29.6, 32.4]]) { lid(B.earth, a, b, c, d, 0.11); for (let i = 0; i < 22; i++) clumps.push([a + 0.3 + rnd() * (b - a - 0.6), c + 0.3 + rnd() * (d - c - 0.6), 0.3 + rnd() * 0.15, 0.1]); }
    for (let i = 0; i < 26; i++) clumps.push([-14 + rnd() * 12, -35.5 + rnd() * 2, 0.4 + rnd() * 0.3, 0.05]);
    for (let i = 0; i < 9; i++) clumps.push([13 + i * 0.5, 16.8 + Math.abs(i - 4) * 0.12, 0.7, 0.05]);
    lid(B.walk, 11.5, 17, 17.8, 21.6, 0.1); box(B.unit, 12.4, 16, 0.1, 1.8, 18.3, 20.2);
    for (const [u, w, h] of [[19.3, 35.1, 21.6], [18.5, 41, 17], [19.4, 32.5, 16.6]]) bar("metal", [u, 0, w], [u, h, w], 0.16);
    // trees and their heights from the LiDAR
    for (const [u, w, h] of [[-28.7, 3.9, 16.3], [-36.6, -38.2, 15.4], [-31.2, 8.3, 15.3], [-37.3, -29, 14.8], [-30.4, -9.1, 14.7], [-34, -17.9, 14.4], [-36.8, -12.9, 14.3], [-35.4, 3, 13.9], [-41.6, -34.1, 13.9], [-29.4, -14.5, 13.7], [-36.9, 10, 13.6], [-39.7, -17, 13.5], [-31.4, -36.5, 13.5], [-34.5, -43, 13.3], [-36.1, -22.9, 11.6], [-40.2, 6.1, 11.6], [-32.1, -28.4, 10.7], [-36.1, 27.5, 9.8], [14.6, 28.4, 6], [15.5, 33.5, 5.6], [14, 41.5, 5]]) trees.push([u, w, h]);
  }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "1000-e-111th"; group.add(inner);
  const counts = { triangles: 0, instances: 0 };
  for (const k of Object.keys(B)) {
    const s = B[k]; if (!s.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
    const m = new THREE.Mesh(g, M[k]); m.name = M[k].name; m.castShadow = m.receiveShadow = true; inner.add(m);
    counts.triangles += s.p.length / 9;
  }
  const inst = (name, geo, material, list, place, paint) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `ps111-${name}`; im.castShadow = im.receiveShadow = true;
    list.forEach((it, i) => { place(it, m, i); im.setMatrixAt(i, m); if (paint) im.setColorAt(i, paint(it, i)); });
    im.instanceMatrix.needsUpdate = true; inner.add(im);
    counts.triangles += ((geo.index ? geo.index.count : geo.attributes.position.count) / 3) * list.length; counts.instances += list.length;
  };
  const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), ref = new THREE.Vector3();
  for (const k of Object.keys(bars)) inst(`${k}-members`, new THREE.BoxGeometry(1, 1, 1), M[k], bars[k], ([a, b, w, d], m) => {
    Y.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = Y.length(); Y.divideScalar(l);
    ref.set(0, 1, 0); if (Math.abs(Y.y) > 0.97) ref.set(0, 0, 1);
    X.crossVectors(Y, ref).normalize(); Z.crossVectors(X, Y);
    m.makeBasis(X.multiplyScalar(w), Y.multiplyScalar(l), Z.multiplyScalar(d)); m.setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  });
  const col = new THREE.Color(), q0 = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const crowns = trees.flatMap(([u, w, h], t) => Array.from({ length: h > 6 ? 5 : 2 }, (_, i) => { const a = t + i * 2.4, r = h * 0.2, d = i ? r * 0.75 : 0; return [u + d * Math.cos(a), h - r * (1 + (i ? 0.5 : 0)), w + d * Math.sin(a), r, t]; }));
  inst("trunks", new THREE.CylinderGeometry(0.018, 0.028, 1, 5, 1, true), M.bark, trees, ([u, w, h], m) => m.compose(pos.set(u, h * 0.35, w), q0.identity(), sc.set(h, h * 0.7, h)));
  inst("crowns", new THREE.IcosahedronGeometry(1, 0), M.plant, crowns, ([u, y, w, r], m, i) => m.compose(pos.set(u, y, w), q0.setFromAxisAngle(up, i), sc.set(r, r * 1.15, r)), ([, , , , t]) => col.set(t % 3 ? "#5b7a3c" : "#6d8444"));
  inst("shrubs", new THREE.IcosahedronGeometry(1, 0), M.plant, clumps, ([u, w, r, y], m, i) => m.compose(pos.set(u, y + r * 0.7, w), q0.setFromAxisAngle(up, i), sc.set(r * 1.1, r, r * 1.1)), (_, i) => col.set(["#5f7339", "#74823f", "#4f6635"][i % 3]));

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the grounds as drawn, and its buildings.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
export function t1000E111thSite(origin = E_111TH_1000_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function t1000E111thBuildingFootprints(origin = E_111TH_1000_CENTRE) {
  return [PODIUM, CANOPY].map((r) => place(r, shift(origin)));
}
