/*
 * Pullman National Historical Park, 610 E. 111th St., Chicago: the Administration Clock Tower Building (Solon S. Beman, 1880;
 * burned 1998, rebuilt by 2005; visitor center since 2021), the North Wing of the Front Erecting Shops, the roofless Rear
 * Erecting Shop, and the grounds between them (landscape by Site Design Group). As it stands. Made for Chicago Cityscape's
 * Real-Time Development Map; standalone, not in the film.
 *
 * Drawn: the clock tower with its four dials, belfry, spire and mast; the two pavilions, chimneys, mansard and dormers; the
 * freestanding arched wall; the North Wing with its roof monitors and corner pavilion; the Rear Erecting Shop's four walls,
 * dividing wall and standing steel; and (option `landscape`) the Front Yard, the Transfer Pit, the "ghost frames", the slab of
 * the lost south wing, the east plaza and lawn, the 111th St. entrance, the trees.
 *
 * NOT DRAWN: the 2025 repair scaffolding and brick pallets at the Rear Erecting Shop; the parking lot and service drive; the
 * wooded corner on the north-east; the Front Yard's dip (a detention pond 1.4 m deep: the map's ground is flat); the park's
 * signs; the streets; Hotel Florence, south of 111th St.
 *
 * Coordinates: local metres, x east, y up, z south, about PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE; correct for any origin. y = 0
 * is 180.4 m NAVD88, the lawn and courts round the buildings. Built in the buildings' frame, turned 0.75 degrees:
 * x = u cos + w sin, z = -u sin + w cos.
 *
 * MEASURED (USGS Cook County LiDAR, flown April-May 2017; refs/lidar-heights.png)
 *   - Tower: centre u -29.55, w -87.5, 6 m square; brick to 25.7, belfry 32.3-33.8, spire to 40.9, mast 48.9 m.
 *   - Pavilions: eaves 13.2, ridges 21.0 m. Links: 16.6 and 20.1. Rear part: eaves 12.2, flat roof 16.7, dormers 15.6 m.
 *   - Chimneys: 23.8 m by the tower, 21.3 on the pavilions, 18.5 at the east.
 *   - North Wing: u -26.5 to -0.1, w -193.3 to -102.8; eaves 7.1, flat top 11.0, monitors about 13; corner pavilion 9.9, 14.1, 17.1 m.
 *   - Rear Erecting Shop: u 23.9 to 81.4, w -42.6 to 17.4, dividing wall w -12.6; west wall 7.4, 5.0 and 9.4, east 8.9, gables 9.5-11.8 m;
 *     a steel frame every 5.8 m, trusses at 7-11 m.
 *   The ghost frames' line and height (x 21.3, up to 4.7 m) and the entrance frame (5.2 m) are the 2022 county surface model's.
 * FROM THE AERIALS (Cook County, 2021-2025): every walk, bed, paver strip and slab; roof colours and boxes; the boulders; where trees are.
 * FROM PHOTOS (Wikimedia Commons: Atonarks 2024, Matthew Dillon 2019, Jillmurtagh 2014 and 2016, Loco Steve 2010): windows, hoods, entrance, corbels,
 *   clock stage, belfry, colours; the North Wing's boarded bays; the Rear Erecting Shop's south wall; PULLMAN by the entrance.
 * ASSUMED: the east and north walls' windows and doors, like the south's (no open photo); the Rear Erecting Shop's openings on the
 *   north, east and west; the ghost frames' exact pattern; the design of the entrance frame, posts and wall; the plant species.
 *   The Rear Erecting Shop is drawn as it stood in spring 2025: emergency stabilization was under way and nothing newer was found.
 *
 * Tier M: 58,924 triangles, 31 materials. Options: `landscape` (on).
 */
export const PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE = [-87.6085, 41.6935];
// [west, south, east, north]
export const PULLMAN_NATIONAL_HISTORICAL_PARK_BBOX = [-87.60972, 41.69286, -87.60746, 41.69549];

const [LON0, LAT0] = PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (0.75 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];
const toFrame = ([x, z]) => [x * Math.cos(ROT) - z * Math.sin(ROT), x * Math.sin(ROT) + z * Math.cos(ROT)];

// outlines at the ground, [u, w]
const ADMIN = [[-31.5, -72.4], [-0.1, -72.4], [-0.1, -102.8], [-31.5, -102.8], [-31.5, -95.2], [-32, -95.2], [-32, -90.5], [-33.3, -90.5], [-33.3, -84.5], [-32, -84.5], [-32, -79.8], [-31.5, -79.8]];
const NORTH_WING = [[-26.5, -102.8], [-0.1, -102.8], [-0.1, -193.3], [-27.3, -193.3], [-27.3, -187.5], [-28.2, -187.5], [-28.2, -180], [-27.3, -180], [-27.3, -175.5], [-26.5, -175.5]];
const REAR_SHOP = [[23.9, -42.6], [81.4, -42.6], [81.4, 17.4], [23.9, 17.4]];
const ARCH_WALL = [[-1.3, -72.4], [-0.7, -72.4], [-0.7, -59.8], [-1.3, -59.8]];
// the park as drawn, [x, z]
const PARK = [[-52.5, -209], [66, -209], [80, -202], [80, -132], [66, -132], [66, -59], [86, -59], [86, 24], [66, 62], [66, 70], [-100, 70], [-96, 38.7], [-92, 20], [-89, 0], [-86, -20], [-83, -40], [-79.5, -60], [-75.5, -82.5], [-71.4, -105], [-66.5, -131], [-61.6, -157.5], [-58, -180]];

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

export function buildPullmanNationalHistoricalPark({ THREE, origin = PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `pnhp-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // brick: one repeat = 4 x 4 m, 48 courses
  const brickwork = (base, tones, joint, seed) => canvas(THREE, 768, 768, (g, w, h) => {
    const r = seeded(seed), c = h / 48, l = w / 18;
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 48; j++) for (let i = 0; i < 18; i++) {
      const v = r(), x = (i + (j % 2) / 2) * l;
      g.fillStyle = tones[Math.floor(v * tones.length)]; g.globalAlpha = 0.25 + r() * 0.4; g.fillRect(x, j * c, l, c); g.fillRect(x - w, j * c, l, c);
    }
    g.globalAlpha = 1; g.fillStyle = joint;
    for (let j = 0; j < 48; j++) { g.fillRect(0, j * c, w, 2); for (let i = 0; i < 18; i++) g.fillRect((i + (j % 2) / 2) * l, j * c, 2, c); }
  });
  // slate: one repeat = 3 x 3 m
  const slates = (base, a, b, seed) => canvas(THREE, 384, 384, (g, w, h) => {
    const r = seeded(seed), n = 14, c = h / n;
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let j = 0; j < n; j++) for (let i = 0; i < 12; i++) {
      const x = (i + (j % 2) / 2) * (w / 12);
      g.fillStyle = r() > 0.5 ? a : b; g.globalAlpha = 0.15 + r() * 0.4; g.fillRect(x, j * c, w / 12, c); g.fillRect(x - w, j * c, w / 12, c);
    }
    g.globalAlpha = 1; g.fillStyle = "rgba(20,24,30,0.5)"; for (let j = 0; j < n; j++) g.fillRect(0, j * c, w, 3);
  });
  const clock = canvas(THREE, 256, 256, (g, w) => {
    const c = w / 2; g.fillStyle = "#8b876f"; g.fillRect(0, 0, w, w);
    g.fillStyle = "#f1f1ec"; g.beginPath(); g.arc(c, c, 124, 0, 7); g.fill();
    g.strokeStyle = g.fillStyle = "#20242b";
    for (const [q, l] of [[121, 4], [106, 2], [66, 2]]) { g.lineWidth = l; g.beginPath(); g.arc(c, c, q, 0, 7); g.stroke(); }
    const N = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    g.font = "bold 30px serif"; g.textAlign = "center"; g.textBaseline = "middle";
    N.forEach((t, i) => { g.save(); g.translate(c, c); g.rotate((i * Math.PI) / 6); g.fillText(t, 0, -86); g.restore(); });
    for (const [a, l, b] of [[1.02, 52, 9], [2.95, 88, 6]]) { g.lineWidth = b; g.beginPath(); g.moveTo(c - Math.sin(a) * 14, c + Math.cos(a) * 14); g.lineTo(c + Math.sin(a) * l, c - Math.cos(a) * l); g.stroke(); }
  });
  const letters = canvas(THREE, 1024, 128, (g, w, h) => {
    g.fillStyle = "#5c7a39"; g.fillRect(0, 0, w, h); g.fillStyle = "#eeece2"; g.font = "bold 112px serif"; g.textAlign = "center"; g.textBaseline = "middle";
    [..."PULLMAN"].forEach((t, i) => g.fillText(t, 84 + i * 143, h / 2 + 6));
  });
  const M = {
    brick: mat("brick", 0xffffff, { map: brickwork("#b25a43", ["#9a4833", "#c26a50", "#a5523b", "#b96247"], "rgba(92,58,48,0.35)", 11) }),
    cream: mat("common-brick", 0xffffff, { map: brickwork("#cdb592", ["#b99c78", "#dccaab", "#c9a883", "#d6c1a0"], "rgba(150,130,105,0.35)", 23) }),
    weathered: mat("shop-brick", 0xffffff, { map: brickwork("#ab6750", ["#8d4b38", "#c48369", "#9c5844", "#b8775f"], "rgba(110,86,74,0.35)", 31), side: THREE.DoubleSide }),
    stone: mat("limestone", 0xcdc2a3),
    slate: mat("slate", 0xffffff, { map: slates("#5f6a78", "#8793a2", "#434c59", 7) }),
    shingle: mat("shingles", 0xffffff, { map: slates("#888b85", "#a3a59e", "#6d706b", 9) }),
    trim: mat("painted-wood", 0x8d8a70),
    ridge: mat("ridge-metal", 0xb3ab94),
    glass: mat("glass", 0x343d4a, { roughness: 0.5 }),
    board: mat("boards", 0x6c6a4c),
    pale: mat("pale-boards", 0xb9b196),
    dark: mat("dark-trim", 0x33312e),
    clock: mat("clock-face", 0xffffff, { map: clock, roughness: 0.6 }),
    white: mat("membrane-roof", 0xe6e6e0),
    flat: mat("flat-roof", 0x64605f),
    unit: mat("roof-box", 0x9a9d9b, { roughness: 0.7 }),
    rust: mat("old-steel", 0x5d4438),
    ghost: mat("ghost-frames", 0x9c4631),
    lawn: mat("lawn", 0x66793f, { roughness: 1 }),
    walk: mat("concrete", 0xd3cec0, { roughness: 1 }),
    slab: mat("slab", 0xe1ddd2, { roughness: 1 }),
    paver: mat("pavers", 0xa4a5a4, { roughness: 1 }),
    paver2: mat("dark-pavers", 0x777b7b, { roughness: 1 }),
    tie: mat("ties", 0x5f5d55, { roughness: 1 }),
    warm: mat("plaza-pavers", 0xb8aea0, { roughness: 1 }),
    earth: mat("planting-bed", 0x5d5638, { roughness: 1 }),
    gravel: mat("yard", 0x9b917e, { roughness: 1 }),
    letters: mat("letters", 0xffffff, { map: letters, roughness: 1 }),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
    rock: mat("boulders", 0xcfc8b6, { roughness: 1, flatShading: true }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { rust: [], ghost: [], dark: [] }; // steel members: [from, to, width, depth]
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
  // a raised frame round an outline: face, and its outer and inner edges
  const ring = (s, f, out, inn, o, closed = false) => {
    const k = out.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (let i = 0; i < (closed ? k : k - 1); i++) {
      const j = (i + 1) % k, P = (q, e) => f.at(q[0], q[1], e);
      quad(s, P(out[i], o), P(out[j], o), P(inn[j], o), P(inn[i], o), f.n);
      const dir = sub(P(mid(out[i], out[j]), 0), P(mid(inn[i], inn[j]), 0));
      quad(s, P(out[i], 0), P(out[j], 0), P(out[j], o), P(out[i], o), dir);
      quad(s, P(inn[i], 0), P(inn[j], 0), P(inn[j], o), P(inn[i], o), dir.map((v) => -v));
    }
  };
  // a roof quad or triangle, uv in metres along the eave (a to b) and up the slope
  const roof = (s, a, b, c, d, n) => {
    const e = unit(sub(b, a)), m = unit(cross(sub(b, a), sub(c, a))), v = cross(m, e), T = (p) => { const q = sub(p, a); return [(q[0] * e[0] + q[1] * e[1] + q[2] * e[2]) / 3, Math.abs(q[0] * v[0] + q[1] * v[1] + q[2] * v[2]) / 3]; };
    if (d) quad(s, a, b, c, d, n, [a, b, c, d].map(T)); else tri(s, a, b, c, n, [a, b, c].map(T));
  };
  // a frustum between two rectangles [u0, u1, w0, w1]
  const frustum = (s, A, y0, C, y1, sides = "NSEW") => {
    const P = (R, y) => [[R[0], y, R[2]], [R[1], y, R[2]], [R[1], y, R[3]], [R[0], y, R[3]]], a = P(A, y0), c = P(C, y1);
    for (const [k, i, j, n] of [["N", 0, 1, [0, 0.5, -1]], ["E", 1, 2, [1, 0.5, 0]], ["S", 2, 3, [0, 0.5, 1]], ["W", 3, 0, [-1, 0.5, 0]]]) {
      if (!sides.includes(k)) continue;
      const d = Math.hypot(...sub(c[i], c[j])) < 0.01;
      roof(s, a[i], a[j], c[j], d ? null : c[i], n);
    }
  };
  const about = (u, w, h) => [u - h, u + h, w - h, w + h];
  // arches, from the sill up. round(a, h, y0, y1): springing y1, half-width h; seg: a flatter arch of rise r
  const seg = (a, h, y0, y1, r = h, n = 8) => {
    const R = (h * h + r * r) / (2 * r), t = r >= h ? Math.PI / 2 : Math.asin(h / R), p = [[a - h, y0]];
    for (let i = 0; i <= n; i++) { const q = -t + (2 * t * i) / n; p.push([a + R * Math.sin(q), y1 + r - R + R * Math.cos(q)]); }
    p.push([a + h, y0]);
    return p;
  };
  // the arch's curve only, for hoods
  const curve = (...k) => seg(...k).slice(1, -1);
  const hood = (f, a, h, y1, r, t = 0.22, o = 0.12, n = 10) => ring(B.stone, f, curve(a, h + t, 0, y1, r + t, n), curve(a, h, 0, y1, r, n), o);
  // windows: `arched` has a round head; frames, meeting rail, stone sill
  const win = (f, a, h, y0, y1, { arched = true, glass = B.glass, sill = true, o = 0, mull = false } = {}) => {
    const p = arched ? seg(a, h, y0, y1 - h, h, 6) : [[a - h, y0], [a - h, y1], [a + h, y1], [a + h, y0]], t = 0.07;
    const q = arched ? seg(a, h - t, y0 + t, y1 - h, h - t, 6) : [[a - h + t, y0 + t], [a - h + t, y1 - t], [a + h - t, y1 - t], [a + h - t, y0 + t]];
    shape(glass, f, p, o + 0.02); ring(B.trim, f, p, q, o + 0.07, true);
    const m = y0 + (y1 - y0) * 0.5; rect(B.trim, f, a - h + t, a + h - t, m - 0.04, m + 0.04, o + 0.05);
    if (mull) rect(B.trim, f, a - 0.03, a + 0.03, y0 + t, y1 - t - (arched ? 0.02 : 0), o + 0.045);
    if (sill) strip(B.stone, f, a - h - 0.12, a + h + 0.12, y0 - 0.2, y0, o + 0.13);
  };
  // corbel table: a row of brick teeth under a cornice
  const corbels = (f, a0, a1, y0, y1, o = 0.14, step = 0.5) => {
    strip(B.brick, f, a0, a1, y1 - 0.2, y1, o);
    for (let a = a0 + step / 2; a < a1; a += step) { rect(B.brick, f, a - step * 0.27, a + step * 0.27, y0, y1 - 0.2, o * 0.8); rect(B.dark, f, a + step * 0.27, a + step * 0.4, y0 + 0.05, y1 - 0.2, 0.02); }
  };
  const cornice = (f, a0, a1, y, h = 0.45, o = 0.42, s = B.trim) => strip(s, f, a0, a1, y - h, y, o);
  // an octagonal chimney: fluted shaft flaring out to a stone cap
  const stack = (u, w, r, y0, y1) => {
    const oct = (q) => Array.from({ length: 8 }, (_, i) => [u + q * Math.cos(((i + 0.5) * Math.PI) / 4), w + q * Math.sin(((i + 0.5) * Math.PI) / 4)]);
    const lev = [...(y0 ? [[r * 0.3, y0 - 1.1]] : []), [r * 1.12, y0], [r, y0 + 2], [r, y1 - 3.2], [r * 1.22, y1 - 1.5], [r * 1.22, y1 - 0.8], [r * 0.92, y1 - 0.25]];
    const band = (s, q0, a, q1, b) => { const P = oct(q0), Q = oct(q1); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, m = ((i + 1) * Math.PI) / 4, l = (2 * r * Math.sin(Math.PI / 8)) / 4; quad(s, [P[i][0], a, P[i][1]], [P[j][0], a, P[j][1]], [Q[j][0], b, Q[j][1]], [Q[i][0], b, Q[i][1]], [Math.cos(m), 0, Math.sin(m)], [[i * l, a / 4], [(i + 1) * l, a / 4], [(i + 1) * l, b / 4], [i * l, b / 4]]); } };
    for (let i = 0; i < lev.length - 1; i++) band(B.brick, lev[i][0], lev[i][1], lev[i + 1][0], lev[i + 1][1]);
    band(B.stone, r, y1 - 0.25, r, y1); cap(THREE, B.stone, oct(r), y1); cap(THREE, B.dark, oct(r * 0.55), y1 + 0.04);
  };
  const ridge = (a, b, t = 0.09) => { // a pale roll along a hip or ridge
    const d = unit(sub(b, a)), s = unit(cross(d, [0, 1, 0])), v = cross(s, d).map((c) => c * (cross(s, d)[1] < 0 ? -1 : 1)), P = (p, i, j) => [p[0] + s[0] * i * t + v[0] * j * t, p[1] + s[1] * i * t + v[1] * j * t, p[2] + s[2] * i * t + v[2] * j * t];
    quad(B.ridge, P(a, -1.3, 0), P(b, -1.3, 0), P(b, 0, 1.2), P(a, 0, 1.2), P([0, 0, 0], -1, 1)); quad(B.ridge, P(a, 1.3, 0), P(b, 1.3, 0), P(b, 0, 1.2), P(a, 0, 1.2), P([0, 0, 0], 1, 1));
  };

  // ======== Administration Clock Tower Building ========
  const MID = -87.6, mirror = (w) => 2 * MID - w; // the front is symmetrical about the tower
  const [US, UN] = [-72.4, -102.8]; // south and north walls
  const TU = -29.55, TH = 3.0; // tower centre, half-width
  const EAVE = 13.2, LINK = 16.6, FLAT = 16.7;
  for (const k of [1, -1]) { // south pavilion and link, then their mirror images
    const Z = (w) => (k > 0 ? w : mirror(w)), sN = k > 0 ? "S" : "N", span = (a, b) => [Math.min(Z(a), Z(b)), Math.max(Z(a), Z(b))];
    const fw = plane("W", -31.5), fs = plane(sN, Z(US)), fl = plane("W", -32);
    // --- pavilion walls ---
    rect(B.brick, fw, ...span(US, -79.8), 0, EAVE); rect(B.brick, fs, -31.5, -21.5, 0, EAVE);
    rect(B.brick, plane(k > 0 ? "N" : "S", Z(-79.8)), -32, -24, EAVE - 0.3, LINK); rect(B.brick, plane(k > 0 ? "S" : "N", Z(-79.8)), -32, -24, EAVE - 0.3, LINK);
    strip(B.stone, fw, ...span(US, -79.8), 0, 0.55, 0.14); strip(B.stone, fs, -31.5, -26.8, 0, 0.55, 0.14);
    const c = Z(-75.95);
    for (const [d, h] of [[-2.05, 0.5], [0, 0.72], [2.05, 0.5]]) {
      win(fw, c + d, h, 1.5, 5.95, { arched: false, sill: false, mull: true }); win(fw, c + d, h, 7.3, d ? 10.5 : 10.95, { sill: false });
      shape(B.stone, fw, [[c + d - 0.16, (d ? 10.5 : 10.95) + 0.1], [c + d + 0.16, (d ? 10.5 : 10.95) + 0.1], [c + d + 0.22, (d ? 10.5 : 10.95) + 0.6], [c + d - 0.22, (d ? 10.5 : 10.95) + 0.6]], 0.06);
    }
    strip(B.stone, fw, c - 2.85, c + 2.85, 6.0, 6.45, 0.12); strip(B.stone, fw, c - 2.85, c + 2.85, 7.0, 7.28, 0.14); strip(B.stone, fw, c - 2.85, c + 2.85, 1.25, 1.48, 0.12);
    hood(fw, c, 2.8, 9.7, 2.3, 0.24, 0.16, 14); for (const q of [-1, 1]) strip(B.stone, fw, c + q * 2.92 - 0.12, c + q * 2.92 + 0.12, 8.9, 9.7, 0.16);
    corbels(fw, ...span(US, -79.8), 12.1, 12.75); corbels(fs, -31.5, -21.5, 12.1, 12.75);
    cornice(fw, ...span(US + 0.42, -79.6), EAVE); cornice(fs, -31.5, -21.5, EAVE);
    // side: two bays of paired windows, a chimney between
    for (const [u, low] of [[-28.95, true], [-23.35, false]]) {
      for (const d of [-0.68, 0.68]) { win(fs, u + d, 0.47, 7.3, 10.5, { sill: false }); if (low) win(fs, u + d, 0.47, 1.5, 5.95, { arched: false, sill: false, mull: true }); }
      hood(fs, u, 1.45, 9.9, 1.45, 0.22, 0.14); strip(B.stone, fs, u - 1.4, u + 1.4, 7.0, 7.28, 0.14); strip(B.stone, fs, u - 0.16, u + 0.16, 9.8, 10.3, 0.05);
      if (low) { strip(B.stone, fs, u - 1.4, u + 1.4, 6.0, 6.45, 0.12); strip(B.stone, fs, u - 1.4, u + 1.4, 1.25, 1.48, 0.12); }
    }
    stack(-26.05, Z(US + 0.15), 0.78, 0, 21.3);
    // brick dormers either side of that chimney
    for (const [a0, a1] of [[-28.3, -26.9], [-25.2, -23.8]]) {
      const back = Z(US - 2.3), f = plane(sN, Z(US - 0.05)), y = 16.2;
      rect(B.brick, f, a0, a1, EAVE - 0.2, y); win(f, (a0 + a1) / 2 + (a0 < -26 ? -0.1 : 0.1), 0.38, 13.7, 15.8, { arched: false, sill: false, mull: true }); strip(B.stone, f, a0, a1, 13.2, 13.5, 0.1);
      for (const [u, s] of [[a0, "W"], [a1, "E"]]) shape(B.slate, plane(s, u), [[Z(US - 0.05), EAVE - 0.2], [Z(US - 0.05), y], [back, y + 0.25], [Z(US - 0.4), EAVE - 0.2]]);
      roof(B.slate, f.at(a0 - 0.15, y, 0.2), f.at(a1 + 0.15, y, 0.2), [a1 + 0.15, y + 0.35, back], [a0 - 0.15, y + 0.35, back], [0, 1, 0]); strip(B.trim, f, a0 - 0.15, a1 + 0.15, y - 0.18, y, 0.2);
    }
    // --- pavilion roof: a steep hip, with the low louvered eyebrow on the west ---
    const E0 = [-31.9, -21.6, ...span(US + 0.4, -81.2)], top = [-28.3, -24.9, ...span(-76.9, -77.4)];
    frustum(B.slate, E0, EAVE, top, 21.0); quad(B.ridge, [top[0], 21, top[2]], [top[1], 21, top[2]], [top[1], 21, top[3]], [top[0], 21, top[3]], [0, 1, 0]);
    const corner = [-31.9, EAVE, Z(US + 0.4)], pk = [-28.3, 21, Z(-77.1)];
    ridge(corner, pk); ridge(pk, [-24.9, 21, Z(-77.1)]); ridge([-24.9, 21, Z(-77.1)], [-22.6, FLAT, Z(-74.2)]);
    const eb = plane("W", -31.35), [e0, e1] = span(-74.0, -79.3); // eyebrow
    rect(B.trim, eb, e0, e1, 13.55, 15.0); for (const d of [-1.3, 1.3]) { const m = (e0 + e1) / 2 + d; shape(B.dark, eb, seg(m, 1.05, 13.95, 14.25, 0.5, 6), 0.03); ring(B.pale, eb, curve(m, 1.2, 0, 14.25, 0.62, 6), curve(m, 1.05, 0, 14.25, 0.5, 6), 0.07); }
    for (const a of [e0, (e0 + e1) / 2, e1]) strip(B.trim, eb, a - 0.14, a + 0.14, 13.45, 15.0, 0.22);
    roof(B.slate, [-31.95, 14.85, e0 - 0.25], [-31.95, 14.85, e1 + 0.25], [-30.2, 16.95, e1 + 0.25], [-30.2, 16.95, e0 - 0.25], [-1, 1, 0]); quad(B.trim, [-31.95, 14.85, e0 - 0.25], [-31.95, 14.85, e1 + 0.25], [-31.95, 14.6, e1 + 0.25], [-31.95, 14.6, e0 - 0.25], [-1, 0, 0]);
    for (const [a, q] of [[e0 - 0.02, -1], [e1 + 0.02, 1]]) tri(B.slate, [-31.35, 13.5, a], [-31.35, 15.1, a], [-30.3, 16.5, a], [0, 0, q]);
    // --- link between pavilion and tower ---
    rect(B.brick, fl, ...span(-79.8, MID + TH), 0, LINK); strip(B.stone, fl, ...span(-79.8, MID + TH), 0, 0.55, 0.14);
    const l = Z(-82.45);
    win(fl, l, 0.35, 1.4, 4.1); win(fl, l, 0.55, 7.3, 10.6, { arched: false }); strip(B.stone, fl, l - 0.75, l + 0.75, 10.6, 10.95, 0.1); win(fl, l, 0.55, 12.1, 14.9); hood(fl, l, 0.95, 14.35, 0.95, 0.2, 0.14); hood(fl, l, 0.5, 3.75, 0.5, 0.14, 0.1, 6);
    strip(B.stone, fl, ...span(-80.9, MID + TH), 13.2, 13.42, 0.1); corbels(fl, ...span(-80.9, MID + TH), 15.5, 16.05); cornice(fl, ...span(-79.6, MID + TH), LINK);
    const le = Z(-79.55), lr = Z(-77.85), lt = Z(MID + TH - 0.1); // the links run into the pavilions in a valley
    roof(B.slate, [-32.35, LINK, le], [-32.35, LINK, lt], [-28.6, 20.1, lt], [-28.6, 20.1, lr], [-1, 1, 0]); roof(B.slate, [-26, FLAT, le], [-26, FLAT, lt], [-28.6, 20.1, lt], [-28.6, 20.1, lr], [1, 1, 0]);
    roof(B.slate, [-32.35, LINK, le], [-30, LINK, le], [-28.6, 20.1, lr], null, [-0.3, 0.3, k]);
    ridge([-28.6, 20.1, lr], [-28.6, 20.1, lt]);
    // pale stepped flashing up the tower's side
    const fx = plane(sN, Z(MID + TH)); for (let i = 0; i < 9; i++) { const u = -32.4 + i * 0.42; strip(B.stone, fx, u, u + 0.42, LINK + i * 0.42, LINK + 0.6 + i * 0.42, 0.06); }
    stack(-31.55, Z(-80.35), 0.82, 0, 23.8);
    // --- rear part: side wall ---
    const fr = plane(sN, Z(US)), base = k > 0 ? 7.0 : 7.6;
    rect(B.brick, fr, -21.5, -0.1, base, 12.2); rect(B.cream, fr, -25.2, -0.1, 0, base, 0.06); strip(B.stone, fr, -25.2, -0.1, base - 0.15, base + 0.05, 0.2);
    for (let i = 0; i < 8; i++) { const a = -19.9 + i * 2.52; if (i === 6 && k < 0) continue; shape(B.glass, fr, seg(a, 0.5, 8.6, 9.85, 0.2, 4), 0.02); ring(B.trim, fr, seg(a, 0.5, 8.6, 9.85, 0.2, 4), seg(a, 0.43, 8.68, 9.82, 0.16, 4), 0.06, true); strip(B.stone, fr, a - 0.6, a + 0.6, 8.42, 8.6, 0.1); }
    corbels(fr, -21.5, -0.1, 11.2, 11.75); cornice(fr, -21.5, 0.3, 12.2);
    stack(-4.9, Z(US + 0.05), 0.74, 8.1, 18.5);
  }
  // --- rear part: east wall, mansard, flat roof ---
  const fe = plane("E", -0.1);
  rect(B.brick, fe, UN, US, 7.0, 12.2); rect(B.cream, fe, UN, US, 0, 7.0, 0.04); strip(B.stone, fe, UN, US, 6.85, 7.05, 0.16);
  for (const w of [-100, -96.9, -93.8, -90.6, -84.6, -81.4, -78.3, -75.2]) { shape(B.glass, fe, seg(w, 0.5, 8.6, 9.85, 0.2, 4), 0.02); ring(B.trim, fe, seg(w, 0.5, 8.6, 9.85, 0.2, 4), seg(w, 0.43, 8.68, 9.82, 0.16, 4), 0.06, true); strip(B.stone, fe, w - 0.6, w + 0.6, 8.42, 8.6, 0.1); }
  for (const w of [-97, -87.6, -78.2]) { shape(B.board, fe, seg(w, 1.5, 0, 3.6, 0.7), 0.06); ring(B.brick, fe, curve(w, 1.85, 0, 3.6, 1.05), curve(w, 1.5, 0, 3.6, 0.7), 0.16); }
  corbels(fe, UN, US, 11.2, 11.75); cornice(fe, UN - 0.3, US + 0.3, 12.2);
  frustum(B.slate, [-21.6, 0.3, UN - 0.35, US + 0.35], 12.2, [-21.6, -2.3, UN + 2.6, US - 2.6], 16.9, "NSE");
  ridge([0.3, 12.2, US + 0.35], [-2.3, 16.9, US - 2.6]); ridge([0.3, 12.2, UN - 0.35], [-2.3, 16.9, UN + 2.6]);
  quad(B.white, [-26.2, FLAT, UN + 2.6], [-2.6, FLAT, UN + 2.6], [-2.6, FLAT, US - 2.6], [-26.2, FLAT, US - 2.6], [0, 1, 0]);
  box(B.ridge, -2.7, -2.25, FLAT - 0.3, 17.05, UN + 2.55, US - 2.55); for (const w of [UN + 2.55, US - 2.95]) box(B.ridge, -22, -2.7, FLAT - 0.3, 17.0, w, w + 0.4);
  box(B.white, -26, -2.7, FLAT - 0.2, 17.5, -91.2, -90.7); // the fire wall across the roof
  for (const [u, w, a, b, h] of [[-11.6, -96.8, 1.3, 1.6, 0.9], [-5.3, -97.6, 0.5, 2.6, 0.6], [-22.9, -85.2, 1.5, 1.9, 1.0], [-18.7, -84.9, 1.9, 1.1, 0.8]]) box(B.unit, u - a / 2, u + a / 2, FLAT, FLAT + h, w - b / 2, w + b / 2);
  for (const [u, w] of [[-16.5, -97.5], [-7.2, -97.3], [-16, -78.5], [-6.5, -78.7], [-9.5, -76.4], [-21, -89]]) box(B.unit, u - 0.22, u + 0.22, FLAT, FLAT + 0.5, w - 0.22, w + 0.22);
  // gabled dormers with an arched window: face plane, centre, peak height, half-width
  const dormer = (f, a, peak, h = 0.78, y0 = 12.35, glass = B.glass) => {
    const ye = peak - h * 1.35, back = (y) => -((y - 12.2) / 4.7) * 2.65 - 0.35, side = sub(f.at(1, 0), f.at(0, 0));
    shape(B.trim, f, [[a - h, y0], [a + h, y0], [a + h, ye], [a, peak], [a - h, ye]], -0.3); win(f, a, h * 0.62, y0 + 0.3, ye + 0.25, { glass, sill: false, o: -0.28, mull: true });
    for (const q of [-1, 1]) {
      const e = a + q * (h + 0.16), yo = ye - 0.2;
      roof(B.slate, f.at(e, yo, 0), f.at(e, yo, back(yo)), f.at(a, peak + 0.06, back(peak)), f.at(a, peak + 0.06, 0), side.map((v) => v * q + 0).map((v, i) => (i === 1 ? 1 : v)));
      tri(B.slate, f.at(a + q * h, y0, -0.3), f.at(a + q * h, ye, -0.3), f.at(a + q * h, ye, back(ye)), side.map((v) => v * q));
      quad(B.trim, f.at(e, yo, 0), f.at(a, peak + 0.06, 0), f.at(a, peak - 0.18, 0), f.at(e, yo - 0.22, 0), f.n);
    }
    strip(B.trim, f, a - h, a + h, y0 - 0.12, y0 + 0.05, 0.02);
  };
  for (const f of [plane("S", US), plane("N", UN)]) { for (const u of [-20.5, -17.6, -14.7, -11.75, -8.8]) dormer(f, u, 15.6); for (const u of [-6.6, -2.9]) dormer(f, u, 15.5, 0.7); }
  for (const w of [-100.2, -97, -93.8, -82.4, -79.4, -76.3]) dormer(fe, w, 15.3); dormer(fe, -88.1, 15.9, 1.5);

  // --- the tower ---
  const T = about(TU, MID, TH), face = { W: plane("W", T[0]), E: plane("E", T[1]), N: plane("N", T[2]), S: plane("S", T[3]) }, mid = { W: MID, E: MID, N: TU, S: TU };
  for (const k of "NSEW") {
    const f = face[k], a = mid[k], low = k === "E" ? LINK : 0;
    rect(B.brick, f, a - TH, a + TH, low, 25.7);
    strip(B.stone, f, a - TH, a + TH, 19.1, 19.35, 0.08);
    shape(B.stone, f, [[a - 0.95, 20.75], [a + 0.95, 20.75], [a + 0.95, 21.0], [a - 0.95, 21.0]], 0.08); strip(B.stone, f, a - 0.95, a + 0.95, 22.1, 22.5, 0.08);
    for (const d of [-0.5, 0, 0.5]) shape(B.dark, f, seg(a + d, 0.13, 21.0, 22.0, 0.13, 4), 0.03);
    corbels(f, a - TH, a + TH, 23.1, 24.9, 0.22, 0.42); strip(B.stone, f, a - TH - 0.25, a + TH + 0.25, 25.45, 25.75, 0.27);
    // clock storey: brick corners, a framed dial, a small slate roof over it
    const C = 2.75, g = plane(k, { W: TU - C, E: TU + C, N: MID - C, S: MID + C }[k]);
    rect(B.brick, g, a - C, a + C, 25.7, 28.9); rect(B.dark, g, a - 1.5, a + 1.5, 25.75, 29.3, 0.1); strip(B.trim, g, a - 1.75, a - 1.35, 25.75, 29.4, 0.42); strip(B.trim, g, a + 1.35, a + 1.75, 25.75, 29.4, 0.42); strip(B.trim, g, a - 1.75, a + 1.75, 29.0, 29.5, 0.5);
    const dial = (r) => Array.from({ length: 24 }, (_, i) => [a + r * Math.cos((i * Math.PI) / 12), 27.35 + r * Math.sin((i * Math.PI) / 12)]);
    shape(B.clock, g, dial(1.2), 0.3, [a - 1.2, 26.15, 2.4, hand[k]]); ring(B.trim, g, dial(1.36), dial(1.2), 0.36, true);
    const s = sub(g.at(1, 0), g.at(0, 0));
    roof(B.slate, g.at(a - 1.85, 29.5, 0.62), g.at(a + 1.85, 29.5, 0.62), g.at(a + 1.3, 30.9, -0.35), g.at(a - 1.3, 30.9, -0.35), [g.n[0], 1, g.n[2]]);
    for (const q of [-1, 1]) tri(B.slate, g.at(a + q * 1.85, 29.5, 0.62), g.at(a + q * 1.85, 29.5, -0.3), g.at(a + q * 1.3, 30.9, -0.35), s.map((v) => v * q + 0.01));
    // belfry: open arches in each side
    const Q = 2.0, h = plane(k, { W: TU - Q, E: TU + Q, N: MID - Q, S: MID + Q }[k]), back = { ...plane({ W: "E", E: "W", N: "S", S: "N" }[k], { W: TU - Q + 0.25, E: TU + Q - 0.25, N: MID - Q + 0.25, S: MID + Q - 0.25 }[k]) };
    const arcade = [[a - Q, 32.35]]; for (const c of [-0.98, 0.98]) arcade.push([a + c - 0.72, 32.35], ...curve(a + c, 0.72, 0, 33.0, 0.55, 6), [a + c + 0.72, 32.35]);
    arcade.push([a + Q, 32.35], [a + Q, 33.95], [a - Q, 33.95]); shape(B.trim, h, arcade); shape(B.trim, back, arcade);
    for (const d of [-Q + 0.13, 0, Q - 0.13]) strip(B.pale, h, a + d - 0.12, a + d + 0.12, 32.35, 33.8, 0.1);
  }
  const SL = (h0, y0, h1, y1, s = B.slate) => frustum(s, about(TU, MID, h0), y0, about(TU, MID, h1), y1);
  const deck = (s, h, y, up = true) => quad(s, [TU - h, y, MID - h], [TU + h, y, MID - h], [TU + h, y, MID + h], [TU - h, y, MID + h], [0, up ? 1 : -1, 0]);
  SL(3.3, 28.75, 2.75, 30.3); SL(2.75, 30.3, 2.15, 32.0); deck(B.trim, 3.3, 28.75, false);
  box(B.trim, TU - 2.4, TU + 2.4, 32.0, 32.35, MID - 2.4, MID + 2.4, B.trim, true);
  deck(B.trim, 2.5, 33.85, false); SL(2.55, 33.85, 1.25, 36.5); SL(1.25, 36.5, 0.62, 37.9); SL(0.62, 37.9, 0.5, 39.0);
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (const [h0, y0, h1, y1] of [[3.3, 28.75, 2.75, 30.3], [2.75, 30.3, 2.15, 32.0], [2.55, 33.85, 1.25, 36.5], [1.25, 36.5, 0.62, 37.9], [0.62, 37.9, 0.5, 39]]) ridge([TU + a * h0, y0, MID + b * h0], [TU + a * h1, y1, MID + b * h1], 0.07);
  box(B.trim, TU - 0.62, TU + 0.62, 39.0, 39.3, MID - 0.62, MID + 0.62, B.trim, true); box(B.pale, TU - 0.85, TU + 0.85, 39.3, 39.65, MID - 0.85, MID + 0.85, B.pale, true); SL(0.6, 39.65, 0.3, 40.6, B.pale); box(B.trim, TU - 0.4, TU + 0.4, 40.6, 40.9, MID - 0.4, MID + 0.4, B.trim, true);
  bar("dark", [TU, 40.8, MID], [TU, 48.9, MID], 0.16); bar("dark", [TU - 0.7, 48.2, MID], [TU + 0.7, 48.2, MID], 0.07); bar("dark", [TU, 47.5, MID - 0.5], [TU, 47.5, MID + 0.5], 0.06); rect(B.dark, plane("S", MID + 0.02), TU + 0.15, TU + 0.7, 48.0, 48.5); rect(B.dark, plane("N", MID - 0.02), TU + 0.15, TU + 0.7, 48.0, 48.5);
  // tower front: paired windows, the big arched window, the entrance
  const fW = face.W;
  for (const d of [-0.58, 0.58]) { win(fW, MID + d, 0.5, 7.9, 10.6, { arched: false, sill: false }); win(fW, MID + d, 0.5, 11.9, 15.2, { arched: false, sill: false }); }
  strip(B.stone, fW, MID - 1.25, MID + 1.25, 10.6, 10.9, 0.1); strip(B.stone, fW, MID - 1.25, MID + 1.25, 11.65, 11.9, 0.14); strip(B.stone, fW, MID - 1.25, MID + 1.25, 15.2, 15.55, 0.1); win(fW, MID, 0.85, 16.0, 17.7); hood(fW, MID, 1.35, 16.85, 1.35, 0.22, 0.16);
  for (const q of [-1, 1]) strip(B.stone, fW, MID + q * 2.2 - 0.78, MID + q * 2.2 + 0.78, 13.2, 13.42, 0.08);
  const PF = -33.3, fp = plane("W", PF), ph = 3.05; // portal block
  for (const [k, w] of [["N", MID - ph], ["S", MID + ph]]) rect(B.brick, plane(k, w), PF, T[0], 0, 7.2);
  shape(B.brick, fp, [[MID - ph, 0], ...seg(MID, 1.45, 0, 2.9), [MID + ph, 0], [MID + ph, 7.2], [MID - ph, 7.2]]);
  const jamb = seg(MID, 1.45, 0, 2.9); for (let i = 0; i < jamb.length - 1; i++) { const [p, q] = [jamb[i], jamb[i + 1]], m = [0, 2 - (p[1] + q[1]) / 2, MID - (p[0] + q[0]) / 2]; quad(B.stone, fp.at(...p, 0), fp.at(...q, 0), fp.at(...q, -0.75), fp.at(...p, -0.75), m); }
  shape(B.glass, fp, jamb, -0.72); strip(B.ridge, fp, MID - 1.4, MID + 1.4, 2.75, 2.92, -0.6); for (const a of [-1.38, -0.72, 0, 0.72, 1.38]) rect(B.ridge, fp, MID + a - 0.05, MID + a + 0.05, 0.1, 2.8, -0.66);
  { const o = curve(MID, 2.35, 0, 2.9, 2.35, 11), i = curve(MID, 1.55, 0, 2.9, 1.55, 11); for (let j = 0; j < 11; j++) ring(j % 2 ? B.brick : B.stone, fp, [o[j], o[j + 1]], [i[j], i[j + 1]], j % 2 ? 0.06 : 0.1); hood(fp, MID, 2.35, 2.9, 2.35, 0.18, 0.18, 11); }
  for (const q of [-1, 1]) for (const y of [0, 1.1, 2.55]) strip(B.stone, fp, MID + q * 2.3 - 0.76, MID + q * 2.3 + 0.76, y, y + (y ? 0.25 : 0.7), 0.12);
  corbels(fp, MID - ph, MID + ph, 6.25, 6.8, 0.14); box(B.stone, PF - 0.3, T[0], 6.95, 7.25, MID - ph - 0.2, MID + ph + 0.2, B.stone, true);

  // --- freestanding arched wall, left from the lost south wing ---
  const AW = [[-72.34, 0]]; for (const c of [-69.2, -63]) AW.push([c - 2.2, 0], ...curve(c, 2.2, 0, 3.4, 1.5), [c + 2.2, 0]); AW.push([-59.8, 0], [-59.8, 6.6], [-72.34, 6.6]);
  for (const f of [plane("E", -0.7), plane("W", -1.3)]) { shape(B.cream, f, AW); for (const c of [-69.2, -63]) ring(B.brick, f, curve(c, 2.55, 0, 3.4, 1.85), curve(c, 2.2, 0, 3.4, 1.5), 0.05); }
  for (const c of [-69.2, -63]) { const p = seg(c, 2.2, 0, 3.4, 1.5); for (let i = 0; i < p.length - 1; i++) quad(B.cream, [-0.7, p[i][1], p[i][0]], [-0.7, p[i + 1][1], p[i + 1][0]], [-1.3, p[i + 1][1], p[i + 1][0]], [-1.3, p[i][1], p[i][0]], [0, 2 - (p[i][1] + p[i + 1][1]) / 2, c - (p[i][0] + p[i + 1][0]) / 2]); }
  rect(B.cream, plane("S", -59.8), -1.3, -0.7, 0, 6.6); box(B.dark, -1.38, -0.62, 6.6, 6.75, -72.3, -59.7); for (const w of [-71.9, -66.1, -60.3]) box(B.rust, -1.75, -1.45, 0, 6.3, w - 0.15, w + 0.15);

  // ======== North Wing of the Front Erecting Shops ========
  const NW0 = -193.3, NW1 = UN - 0.05, WU = -26.5, WE = -0.1, PARTY = -133, NY = 7.1, NT = 11.0;
  const fwW = plane("W", WU), fwE = plane("E", WE);
  rect(B.brick, fwW, -175.5, NW1, 0, NY); rect(B.brick, fwE, NW0, NW1, 0, NY); rect(B.brick, plane("N", NW0), -19, WE, 0, NY + 0.8);
  const bayAt = (f, a, door = false, h = 1.95) => {
    shape(door ? B.pale : B.board, f, seg(a, h, door ? 0.1 : 1.3, 4.1, 1.35), 0.03); ring(B.brick, f, curve(a, h + 0.35, 0, 4.1, 1.7), curve(a, h, 0, 4.1, 1.35), 0.12);
    if (!door) { for (const d of [-0.72, 0.72]) rect(B.brick, f, a + d - 0.11, a + d + 0.11, 2.95, 5.05, 0.06); rect(B.pale, f, a - h, a + h, 2.75, 2.92, 0.08); strip(B.stone, f, a - h - 0.1, a + h + 0.1, 1.08, 1.3, 0.14); } else strip(B.trim, f, a - h, a + h, 3.9, 4.1, 0.08);
  };
  const pierAt = (f, a, h = NY) => { strip(B.brick, f, a - 0.42, a + 0.42, 0.9, h, 0.34); strip(B.stone, f, a - 0.5, a + 0.5, 0, 0.9, 0.42); };
  const bays = (f, a0, a1, n, doors = []) => { const d = (a1 - a0) / n; for (let i = 0; i < n; i++) { bayAt(f, a0 + (i + 0.5) * d, doors.includes(i)); corbels(f, a0 + i * d + 0.45, a0 + (i + 1) * d - 0.45, 6.1, 6.6, 0.12, 0.6); if (i) pierAt(f, a0 + i * d); } };
  bays(fwW, -175.2, PARTY, 7, [0]); bays(fwW, PARTY, NW1, 5, [2]); bays(fwE, NW0, PARTY, 10, [2, 6]); bays(fwE, PARTY, NW1, 5, [1, 3]);
  for (const a of [PARTY, NW1 - 0.45]) for (const f of [fwW, fwE]) pierAt(f, a, 7.9);
  pierAt(fwE, NW0 + 0.42);
  for (const [u, d] of [[-15.6, 1], [-10.4, 0], [-4.6, 0]]) bayAt(plane("N", NW0), u, d === 1, 1.8); for (const u of [-18.4, -13, -7.4, -0.55]) pierAt(plane("N", NW0), u, 8.4);
  // long roof: two slopes, a flat top, hipped at the south end
  const RW = WU - 0.35, RE = WE + 0.35, FW = -20.9, FE = -5.4;
  roof(B.shingle, [RW, NY, -175.5], [RW, NY, NW1], [FW, NT, -108.2], [FW, NT, -175.5], [-1, 1, 0]); roof(B.shingle, [RE, NY, NW0], [RE, NY, NW1], [FE, NT, -108.2], [FE, NT, NW0], [1, 1, 0]);
  roof(B.shingle, [RW, NY, NW1], [RE, NY, NW1], [FE, NT, -108.2], [FW, NT, -108.2], [0, 1, 1]);
  quad(B.flat, [FW, NT, -187], [FE, NT, -187], [FE, NT, -108.2], [FW, NT, -108.2], [0, 1, 0]);
  for (const [u, n] of [[RW, -1], [RE, 1]]) quad(B.trim, [u, NY, n < 0 ? -175.5 : NW0], [u, NY, NW1], [u, NY - 0.3, NW1], [u, NY - 0.3, n < 0 ? -175.5 : NW0], [n, 0, 0]);
  for (const [a, b] of [[[RW, NY + 0.35], [FW, NT + 0.35]], [[FW, NT + 0.35], [FE, NT + 0.35]], [[FE, NT + 0.35], [RE, NY + 0.35]]]) { // party wall standing above the roof
    const P = (p, y, w) => [p[0], p[1] + y, w]; for (const q of [-1, 1]) quad(B.brick, P(a, -0.6, PARTY + q * 0.22), P(b, -0.6, PARTY + q * 0.22), P(b, 0, PARTY + q * 0.22), P(a, 0, PARTY + q * 0.22), [0, 0, q]);
    quad(B.stone, P(a, 0.02, PARTY - 0.3), P(b, 0.02, PARTY - 0.3), P(b, 0.02, PARTY + 0.3), P(a, 0.02, PARTY + 0.3), [0, 1, 0]);
  }
  // north end: a hipped block over the middle, its back wall on the flat roof; the eave to its east
  frustum(B.shingle, [-18.6, -8.4, NW0 - 0.25, -184], 8.2, [-16.6, -9.6, -184.1, -184], 12.9, "NEW"); rect(B.flat, plane("S", -184), -18.6, -8.4, 10.5, 12.9);
  roof(B.shingle, [-8.6, 8.0, NW0 - 0.25], [RE, NY, NW0 - 0.25], [FE, NT, -187], [-8.6, NT, -187], [0, 1, -1]); quad(B.trim, [-19, 8.1, NW0 - 0.28], [RE, 8.1, NW0 - 0.28], [RE, 7.8, NW0 - 0.28], [-19, 7.8, NW0 - 0.28], [0, 0, -1]);
  // gabled monitors: ridge east-west
  for (const z of [-183.5, -177.5, -171.8, -166, -159.8, -153.6, -147.8]) {
    const w = toFrame([-16, z])[1] + 0.25, a0 = -18.1, a1 = -10.2, h = 2.05, y0 = NT + 0.35, y1 = 13.0;
    if (w < -183) continue;
    for (const [s, u] of [["W", a0], ["E", a1]]) shape(B.unit, plane(s, u), [[w - h, NT], [w + h, NT], [w + h, y0], [w, y1], [w - h, y0]]);
    for (const q of [-1, 1]) { roof(B.shingle, [a0 - 0.2, y0 - 0.08, w + q * (h + 0.1)], [a1 + 0.2, y0 - 0.08, w + q * (h + 0.1)], [a1 + 0.2, y1, w], [a0 - 0.2, y1, w], [0, 1, q]); quad(B.unit, [a0, NT, w + q * h], [a1, NT, w + q * h], [a1, y0, w + q * h], [a0, y0, w + q * h], [0, 0, q]); }
  }
  for (const z of [-131, -127.7, -125.2, -121.8, -119.4, -116, -113.5, -110.2]) { const w = z - 0.2; box(B.walk, -17.1, -9.6, NT, NT + 0.4, w - 0.16, w + 0.16); }
  // --- north-west corner pavilion ---
  const cw = plane("W", -27.3), tw = plane("W", -28.2), cn = plane("N", NW0);
  rect(B.brick, cw, NW0, -175.5, 0, 9.8); rect(B.brick, cn, -27.3, -19, 0, 9.8); rect(B.brick, plane("S", -175.5), -27.3, -19, 0, 9.8); rect(B.brick, plane("E", -19), NW0, -175.5, 7, 9.8);
  rect(B.brick, tw, -187.5, -180, 0, 12.6); rect(B.brick, plane("N", -187.5), -28.2, -20.6, 0, 12.6); rect(B.brick, plane("S", -180), -28.2, -20.6, 0, 12.6); rect(B.brick, plane("E", -20.6), -187.5, -180, 9, 12.6);
  strip(B.stone, tw, -187.5, -180, 0, 0.8, 0.12); strip(B.stone, cw, NW0, -187.5, 0, 0.8, 0.12); strip(B.stone, cw, -180, -175.5, 0, 0.8, 0.12); strip(B.stone, cn, -27.3, -19, 0, 0.8, 0.12);
  const tall = (f, a, h, y1, n) => { shape(B.board, f, seg(a, h, 1.1, y1 - h, h), 0.03); hood(f, a, h + 0.3, y1 - h, h + 0.3, 0.2, 0.14); for (let i = 1; i < n; i++) rect(B.pale, f, a - h + (i * 2 * h) / n - 0.06, a - h + (i * 2 * h) / n + 0.06, 1.1, y1 - h, 0.07); for (const y of [4.7, 6.9]) if (y < y1 - h) rect(B.pale, f, a - h, a + h, y - 0.1, y + 0.1, 0.09); };
  tall(tw, -183.75, 1.55, 10.6, 3); tall(cw, -177.75, 0.95, 7.6, 2); tall(cw, -190.4, 1.3, 7.6, 2); tall(cn, -23.2, 1.6, 7.9, 3);
  corbels(tw, -187.5, -180, 11.5, 12.2); corbels(cn, -27.3, -19, 8.8, 9.35); cornice(tw, -187.9, -179.6, 12.8, 0.35, 0.4);
  for (const k of "NSE") { const f = plane(k, { N: -187.5, S: -180, E: -20.6 }[k]); k === "E" ? cornice(f, -187.9, -179.6, 12.8, 0.35, 0.4) : cornice(f, -28.6, -20.2, 12.8, 0.35, 0.4); }
  cornice(cn, -27.7, -18.7, 9.9, 0.3, 0.35); cornice(cw, NW0 - 0.35, -187.5, 9.9, 0.3, 0.35); cornice(cw, -180, -175.1, 9.9, 0.3, 0.35); cornice(plane("S", -175.5), -27.7, -18.7, 9.9, 0.3, 0.35);
  frustum(B.shingle, [-28.6, -20.2, -187.9, -179.6], 12.8, [-25.3, -23.5, -184.4, -183.1], 17.1); quad(B.flat, [-25.3, 17.1, -184.4], [-23.5, 17.1, -184.4], [-23.5, 17.1, -183.1], [-25.3, 17.1, -183.1], [0, 1, 0]);
  frustum(B.shingle, [-27.7, -18.7, -180.2, -175.1], 9.9, [-24.6, -20.6, -180.1, -179], 14.1, "SWE"); frustum(B.shingle, [-27.7, -18.7, NW0 - 0.35, -187.3], 9.9, [-24.6, -20.6, -190.6, -187.4], 14.1, "NWE");
  quad(B.flat, [-24.6, 14.1, -190.6], [-20.6, 14.1, -190.6], [-20.6, 14.1, -187.4], [-24.6, 14.1, -187.4], [0, 1, 0]); quad(B.flat, [-24.6, 14.1, -180.1], [-20.6, 14.1, -180.1], [-20.6, 14.1, -179], [-24.6, 14.1, -179], [0, 1, 0]);
  for (const [u, w] of [[-26.6, NW0 + 0.5], [-16.8, NW0 + 0.5], [-26.6, -175.9]]) { box(B.brick, u - 0.5, u + 0.5, 7, 11.3, w - 0.45, w + 0.45); box(B.stone, u - 0.58, u + 0.58, 11.3, 11.5, w - 0.53, w + 0.53); }

  // ======== Rear Erecting Shop: roofless walls and standing steel ========
  const RW0 = 23.9, RE0 = 81.4, RT = 0.5;
  // a wall with a shaped top: faces both ways, black capping, boarded arches
  const wall = (out, d, pts, holes, piers = []) => {
    const inn = { N: "S", S: "N", E: "W", W: "E" }[out], sgn = plane(out, 0).n, dd = d - (sgn[0] + sgn[2]) * RT, f = plane(out, d), g = plane(inn, dd), a0 = pts[0][0], a1 = pts[pts.length - 1][0];
    for (const p of [f, g]) { shape(B.weathered, p, [[a0, 0], ...pts, [a1, 0]]); for (const [a, h, y0, y1, pale] of holes) { shape(pale ? B.pale : B.board, p, seg(a, h, y0, y1, h * 0.55), 0.03); ring(B.weathered, p, curve(a, h + 0.3, 0, y1, h * 0.55 + 0.3), curve(a, h, 0, y1, h * 0.55), 0.09); strip(B.stone, p, a - h - 0.1, a + h + 0.1, y0 - 0.2, y0, 0.1); } }
    for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]], P = (k, o, y) => f.at(k[0], k[1] + y, o); quad(B.dark, P(p, 0.12, 0.1), P(q, 0.12, 0.1), P(q, -RT - 0.12, 0.1), P(p, -RT - 0.12, 0.1), [0, 1, 0]); quad(B.dark, P(p, 0.12, -0.35), P(q, 0.12, -0.35), P(q, 0.12, 0.1), P(p, 0.12, 0.1), f.n); quad(B.dark, P(p, -RT - 0.12, -0.35), P(q, -RT - 0.12, -0.35), P(q, -RT - 0.12, 0.1), P(p, -RT - 0.12, 0.1), g.n); }
    for (const a of [a0, a1]) { const y = a === a0 ? pts[0][1] : pts[pts.length - 1][1], n = sub(f.at(a === a0 ? -1 : 1, 0), f.at(0, 0)); quad(B.weathered, f.at(a, 0, 0), f.at(a, 0, -RT), f.at(a, y, -RT), f.at(a, y, 0), n, [[0, 0], [RT / 4, 0], [RT / 4, y / 4], [0, y / 4]]); }
    for (const [a, y] of piers) { strip(B.weathered, f, a - 0.4, a + 0.4, 0, y, 0.3); }
  };
  const SHOP = [[24, 7.6], [27.5, 9], [30.5, 11.2], [36.2, 11.8], [42, 11.2], [45.5, 9], [47.8, 7.9], [57.3, 7.9], [59.8, 9], [63, 11.2], [69, 11.8], [75, 11.2], [78.2, 9], [81.3, 8.2]];
  const SOUTH = [[24, 8.6], [26.4, 8.7], [29.8, 9.9], [31, 9.9], [35.2, 7.1], [38, 7.1], [42, 9.9], [43.3, 9.9], [47.8, 7.1], [56.8, 7.1], [60.5, 8.5], [64.2, 9.5], [65.4, 9.5], [69, 7.1], [72.6, 7.1], [76.9, 9.6], [78.2, 9.6], [81.3, 9.2]];
  const pair = (us, y0, y1, h = 1.15) => us.map((u, i) => [u, h, y0, y1, i % 3 !== 1]);
  wall("N", -42.6, SHOP, [...pair([28.5, 33.6, 38.9, 44, 61.2, 66.4, 71.6, 77], 1.4, 3.6), [50.2, 1.5, 0.1, 3.6, false], [55, 1.5, 0.1, 3.6, false], ...pair([33.6, 38.9, 66.4, 71.6], 6.3, 8.1, 1.05)], [26, 31, 36.2, 41.4, 47.6, 57.5, 63.8, 69, 74.3, 79.6].map((a) => [a, 7.2]));
  wall("S", 17.4, SOUTH, [...pair([28, 32.8, 40.3, 45, 62, 67, 74.6, 79], 1.4, 3.4, 1.1), ...pair([28.2, 32.6, 40.4, 44.9, 62.3, 66.9, 75.2, 79.4], 5.2, 6.6, 1.0), [52.3, 1.7, 0.1, 3.4, false]], [25.6, 30.4, 36.6, 42.7, 48.6, 56, 64.7, 70.8, 77.3].map((a) => [a, 6.8]));
  wall("N", -12.6, SHOP, [[33.6, 1.7, 0.1, 3.4, false], [38.9, 1.7, 0.1, 3.4, true], [52.5, 1.9, 0.1, 3.6, false], [66.4, 1.7, 0.1, 3.4, false], [71.6, 1.7, 0.1, 3.4, true]]);
  const WLINES = [-36.3, -30.5, -24.7, -18.9, -12.6, -6.3, -0.4, 5.3, 11.3];
  const gaps = (a0, a1) => { const L = [a0, ...WLINES.filter((w) => w > a0 + 1 && w < a1 - 1), a1]; return L.slice(1).map((b, i) => [(b + L[i]) / 2, Math.min(1.5, (b - L[i]) / 2 - 0.8), 1.4, 4.1, i % 3 === 1]); };
  wall("W", RW0, [[-42.55, 7.4], [-18.5, 7.4], [-18.49, 5.0], [-7.4, 5.0], [-7.39, 8.2], [-3.5, 9.4], [17.35, 9.4]], gaps(-42.6, 17.4).map((h) => (h[0] > -18.5 && h[0] < -7 ? [h[0], h[1], 1.2, 3.2, h[4]] : h)), WLINES.map((w) => [w, w > -18 && w < -7 ? 4.6 : 7]));
  wall("E", RE0, [[-42.55, 8.7], [-12.7, 8.9], [17.35, 8.9]], [...gaps(-42.6, 17.4), ...gaps(-42.6, 17.4).map(([a, h, , , p]) => [a, h * 0.8, 6.1, 7.4, !p])], WLINES.map((w) => [w, 8.4]));
  for (const [u, w] of [[RW0 + 0.3, -12.35], [RE0 - 0.3, -12.35]]) { box(B.weathered, u - 0.5, u + 0.5, 0, 11.6, w - 0.6, w + 0.6); box(B.dark, u - 0.6, u + 0.6, 11.6, 11.8, w - 0.7, w + 0.7); }
  // steel: a frame every 5.8 m, columns, trusses, long girders
  const COLS = [30.5, 41.6, 49.2, 57.5, 66.8, 74.2], TOPC = [[24.3, 7.8], [30.5, 10.6], [36, 11.1], [41.6, 10.8], [46, 9], [49.2, 7.4]], TOPE = [[57.5, 7.4], [61, 9.2], [66.8, 10.9], [70.5, 11.1], [74.2, 10.9], [78, 10.3], [81, 8.8]];
  for (const w of WLINES) {
    if (w === -12.6) continue;
    for (const [pts, y0] of [[TOPC, 7.05], [TOPE, 7.05]]) {
      for (let i = 0; i < pts.length - 1; i++) { bar("rust", [...pts[i], w], [...pts[i + 1], w], 0.2); bar("rust", [pts[i][0], y0, w], [pts[i + 1][0], y0, w], 0.18); const a = i % 2 ? [pts[i][0], y0, w] : [...pts[i], w], b = i % 2 ? [...pts[i + 1], w] : [pts[i + 1][0], y0, w]; bar("rust", a, b, 0.11); if (i) bar("rust", [pts[i][0], y0, w], [...pts[i], w], 0.13); }
    }
    bar("rust", [49.2, 6.8, w], [57.5, 6.8, w], 0.18); bar("rust", [49.2, 5.2, w], [57.5, 5.2, w], 0.18); for (let i = 0; i < 4; i++) bar("rust", [49.2 + i * 2.08, i % 2 ? 6.8 : 5.2, w], [51.28 + i * 2.08, i % 2 ? 5.2 : 6.8, w], 0.1);
    for (const u of COLS) bar("rust", [u, 0, w], [u, 7.1, w], 0.28);
  }
  for (const u of COLS) for (const [a, b] of [[-42, -13.2], [-12, 16.8]]) { bar("rust", [u, 7.1, a], [u, 7.1, b], 0.22, 0.35); bar("rust", [u, 6.1, a], [u, 6.1, b], 0.14); }
  for (const u of COLS) { bar("rust", [u, 6.1, 11.3], [u, 0.3, 16.6], 0.12); bar("rust", [u, 0.3, 11.3], [u, 6.1, 16.6], 0.12); }
  for (let i = 0; i < 9; i++) { const u = 25.2 + i * 0.68, y = 7.95 + ((u - 24.3) * 2.8) / 6.2 + 0.15; bar("rust", [u, y, -38], [u, y, -18.9], 0.09, 0.15); } // the last of the roof framing

  // ======== the grounds ========
  const clumps = [], trees = [], rocks = [], lamps = [], benches = [];
  if (landscape) {
    const F = (x, z) => toFrame([x, z]), rnd = seeded(42);
    const pad = (s, x0, x1, z0, z1, y) => { const m = F((x0 + x1) / 2, (z0 + z1) / 2), hu = (x1 - x0) / 2, hw = (z1 - z0) / 2; quad(s, [m[0] - hu, y, m[1] - hw], [m[0] + hu, y, m[1] - hw], [m[0] + hu, y, m[1] + hw], [m[0] - hu, y, m[1] + hw], [0, 1, 0]); return [m[0], m[1], hu, hw]; };
    const poly = (s, pts, y) => cap(THREE, s, pts.map((p) => F(...p)), y);
    const sow = ([u, w, hu, hw], dens, kind = 0) => { const n = Math.round(4 * hu * hw * dens); for (let i = 0; i < n; i++) clumps.push([u + (rnd() * 2 - 1) * (hu - 0.3), w + (rnd() * 2 - 1) * (hw - 0.3), 0.35 + rnd() * 0.45, kind + rnd()]); };
    const bed = (x0, x1, z0, z1, dens = 0.45, y = 0.2) => sow(pad(B.earth, x0, x1, z0, z1, y), dens);
    // a ribbon of width `b` along a line of [x, z]
    const ribbon = (s, pts, b, y) => { const P = pts.map((p) => F(...p)), e = P.map((p, i) => { const q = P[Math.max(0, i - 1)], r = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(-(r[1] - q[1]) / l) * (b / 2), ((r[0] - q[0]) / l) * (b / 2)]; }); for (let i = 0; i < P.length - 1; i++) { const j = i + 1, V = (k, q) => [P[k][0] + q * e[k][0], y, P[k][1] + q * e[k][1]]; quad(s, V(i, 1), V(j, 1), V(j, -1), V(i, -1), [0, 1, 0]); } };
    const smooth = (pts, n = 3) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z))); return c.getPoints((pts.length - 1) * n).map((v) => [v.x, v.z]); };
    const disc = (s, x, z, r, y, n = 32) => poly(s, Array.from({ length: n }, (_, i) => [x + r * Math.cos((i * 2 * Math.PI) / n), z + r * Math.sin((i * 2 * Math.PI) / n)]), y);
    poly(B.lawn, PARK, 0.05);
    // --- Front Yard ---
    const edge = [[-53.6, -209], [-57.1, -180], [-60.7, -157.5], [-65.5, -131], [-70.5, -105], [-74.6, -82.5], [-78.5, -60], [-82, -40], [-85, -20], [-88, 0], [-91, 20], [-95, 38.7], [-98.5, 70]];
    ribbon(B.walk, edge, 2.1, 0.1);
    const path = smooth([[-76.5, 43.2], [-67.1, 35.9], [-62.3, 29.7], [-58.9, 19.8], [-55.1, 4.6], [-50.3, -7.8], [-44.4, -18.2], [-39.5, -26], [-36.4, -35.8], [-35.3, -46], [-36.4, -56.1], [-37.9, -65.9], [-38, -80.8], [-38.2, -94.5], [-37.2, -111.1], [-36.2, -126.4], [-37.9, -141.8], [-44.1, -154.2], [-51.2, -164.9], [-57, -177]]);
    ribbon(B.walk, path, 3.3, 0.13); ribbon(B.walk, smooth([[-58.3, 18.6], [-52, 21.6], [-42.3, 23.2], [-30, 23.4], [1, 23.4]], 3), 1.7, 0.1);
    poly(B.walk, [[-94.2, 38.2], [-86, 41.2], [-77.6, 41], [-73.4, 44.5], [-72.3, 53.3], [-69.5, 64.3], [-98, 66], [-97, 52]], 0.16);
    disc(B.lawn, -86.7, 55, 9, 0.22); disc(B.earth, -86.7, 55, 7.1, 0.27); for (let i = 0; i < 110; i++) { const a = i * 2.4, q = 6.8 * Math.sqrt((i + 0.5) / 110), [u, w] = F(-86.7 + q * Math.cos(a), 55 + q * Math.sin(a)); clumps.push([u, w, 0.34 + rnd() * 0.2, q < 3.4 ? 2.2 + rnd() * 0.6 : 1.2 + rnd() * 0.6]); }
    const along = (d) => { let s = 0; for (let i = 0; i < path.length - 1; i++) { const l = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); if (s + l > d) { const t = (d - s) / l, x = (path[i + 1][0] - path[i][0]) / l, z = (path[i + 1][1] - path[i][1]) / l; return [path[i][0] + x * l * t, path[i][1] + z * l * t, x, z]; } s += l; } return null; };
    for (const d of [41, 68, 90, 121, 181, 203, 216]) { // bench bays on the east side
      const [x, z, tx, tz] = along(d), nx = -tz, nz = tx, c = [x + nx * 2.3, z + nz * 2.3], R = (a, b) => [c[0] + tx * a + nx * b, c[1] + tz * a + nz * b];
      poly(B.walk, [R(-3, -1), R(3, -1), R(3, 1), R(-3, 1)], 0.19); for (const q of [-1.3, 1.3]) { const [u, w] = F(...R(q, 0.2)); benches.push([u, w, Math.atan2(-tz, tx) - ROT]); }
    }
    for (let d = 10; d < 240; d += 23) { const [x, z, tx, tz] = along(d); lamps.push(F(x - tz * 2.1, z + tx * 2.1)); }
    for (const x of [-37, -18, 0]) lamps.push(F(x, 24.9)); for (const x of [-37, -20, -4]) lamps.push(F(x, -199.6));
    // planting beds along the walks
    const drift = (pts, k = 0) => { poly(B.earth, pts, 0.09); const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]), inside = (x, z) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if (pts[i][1] > z !== pts[j][1] > z && x < ((pts[j][0] - pts[i][0]) * (z - pts[i][1])) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c; return c; }; for (let x = Math.min(...xs) + 0.5; x < Math.max(...xs); x += 1.15) for (let z = Math.min(...zs) + 0.5; z < Math.max(...zs); z += 1.15) { const a = x + rnd() * 0.6, b = z + rnd() * 0.6; if (inside(a, b)) clumps.push([...F(a, b), 0.3 + rnd() * 0.3, k + rnd()]); } };
    drift([[-38.5, -43], [-42, -41.5], [-43.5, -37], [-44, -25], [-42.5, -24.2], [-39, -31]]); drift([[-76.5, -60], [-71, -60], [-71.5, -55], [-76, -46], [-79, -45]]);
    drift([[-92.5, 34.6], [-86, 36.3], [-81, 35.2], [-76.5, 37], [-74.4, 39.6], [-78, 40], [-86, 40.4], [-92.5, 37.7]]); drift([[-72, 42.6], [-68.5, 45], [-67.3, 52], [-66, 58], [-64, 63.4], [-68.6, 63.4], [-71, 53]], 2);
    drift([[-65.5, -129], [-62.5, -127.5], [-61, -119], [-63, -111], [-67.5, -110]]); drift([[-45, -151.5], [-43, -146], [-41.6, -135], [-39.5, -129.8], [-42.8, -130], [-43.5, -140]]);
    drift([[-54.8, -189], [-52, -186], [-50, -175], [-50.5, -168], [-53, -174]], 2); drift([[-57, -172.5], [-53.5, -165.5], [-58.5, -164.2]]); drift([[-50, -220 + 12], [-46, -208], [-44.5, -205], [-46, -202.5], [-52, -202.3]], 2); drift([[-26, 58.5], [-5, 57.8], [-3.6, 60], [-5, 62.5], [-26, 62.8]], 2);
    // entrance terrace, its low stone wall, PULLMAN in the slope
    const t0 = F(-46.2, -94.7), t1 = F(-36.6, -80.6); quad(B.walk, [t0[0], 0.17, t0[1]], [t1[0] + 2, 0.17, t0[1]], [t1[0] + 2, 0.17, t1[1]], [t0[0], 0.17, t1[1]], [0, 1, 0]); quad(B.walk, [-36.6, 0.18, MID - 2.6], [PF, 0.18, MID - 2.6], [PF, 0.18, MID + 2.6], [-36.6, 0.18, MID + 2.6], [0, 1, 0]);
    box(B.stone, t0[0] - 0.4, t0[0], 0, 0.75, t0[1] - 0.4, t1[1] + 0.4); box(B.stone, t0[0], t0[0] + 7, 0, 0.75, t0[1] - 0.4, t0[1]); box(B.stone, t0[0], t0[0] + 7, 0, 0.75, t1[1], t1[1] + 0.4);
    quad(B.letters, [t0[0] - 2.2, 0.08, t0[1] + 0.6], [t0[0] - 2.2, 0.08, t1[1] - 0.6], [t0[0] - 0.42, 0.5, t1[1] - 0.6], [t0[0] - 0.42, 0.5, t0[1] + 0.6], [-1, 3, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    // --- the lost south wing's slab, the walks round the buildings ---
    const S = (s, u0, u1, w0, w1, y) => quad(s, [u0, y, w0], [u1, y, w0], [u1, y, w1], [u0, y, w1], [0, 1, 0]);
    S(B.slab, -26.8, 0.1, -66.2, 17.3, 0.15); S(B.walk, -36.9, 3.8, -71.9, -66.2, 0.1); S(B.walk, -56, 22, -200.9, -199, 0.1);
    { const q = pad(B.earth, -36.6, -28.2, -71.4, -69.9, 0.16); sow(q, 1.2); const r = [-33, -76.2, 0.9, 3.6]; S(B.earth, -33.9, -32, -79.6, -72.6, 0.12); sow(r, 1.1); }
    // --- Transfer Pit ---
    S(B.walk, -0.3, 21.6, -199, 54.5, 0.09);
    const pv = (s, x0, x1, z0, z1, y = 0.12) => pad(s, x0, x1, z0, z1, y);
    for (const [x0, x1, z0, z1] of [[1.1, 16.4, -192.4, -156.9], [1.7, 16.9, -152.1, -106.6], [5.6, 14.2, -106.6, -97.5], [5.9, 14.3, -79.9, -70.6], [2.7, 18.2, -70.6, 3], [4, 19.6, 3, 35.3]]) pv(B.paver, x0, x1, z0, z1);
    for (const [x0, x1, z0, z1] of [[9.8, 13.6, -166.6, -157.2], [4.5, 8, -164, -157.2], [5.6, 8.1, -151.9, -116.8], [10.2, 14.4, -151.9, -109], [8.1, 10.3, -157.2, -157.1], [7.9, 10.1, 17, 25.3]]) if (z1 - z0 > 1) pv(B.paver2, x0, x1, z0, z1, 0.17);
    S(B.warm, 3.6, 19, -157, -152, 0.14); // the crossing
    for (const [x, z] of [[11.2, -95], [6.7, -93.3], [9.9, -90.9], [14.5, -90.9], [8.8, -84.9], [16.4, -85.7], [6.8, -82.7], [11.4, -82.7]]) pv(B.paver, x - 0.6, x + 0.6, z - 1.1, z + 1.1, 0.13);
    // rails and ties, as lines in the paving
    const ties = [], rail = (x, z0, z1) => { const [u] = F(x, (z0 + z1) / 2), a = F(x, z0)[1], b = F(x, z1)[1]; S(B.tie, u - 0.05, u + 0.05, a, b, 0.21); };
    const row = (x, z0, z1, h = 0.45) => { const [u] = F(x, (z0 + z1) / 2); for (let w = F(x, z0)[1] + 0.4; w < F(x, z1)[1]; w += 1.0) ties.push([u, w, h]); };
    row(1.9, -192, -164); row(15.6, -192, -163); row(5.3, -192, -186); row(13, -192, -170); row(2.6, -150, -107); row(16.2, -147, -107); row(3.7, -70, 3); row(17.3, -70, 3); row(5.2, 3, 35); row(18.7, 3, 35); row(6.3, -106, -97.6); row(9.8, -79.8, -70.7, 0.95); row(6.4, -36, 3); row(9.2, -166.5, -157.2, 0.95); row(9.2, -151.9, -104, 0.95); row(11.4, -15, 3, 0.7); row(11.2, 17, 34, 0.9); row(9.6, -172, -166.6, 0.95);
    for (const [x, a, b] of [[8.3, -166.5, -157.2], [10.1, -166.5, -157.2], [8.3, -151.9, -104], [10.1, -151.9, -104], [13.2, -151.9, -109], [10.3, 17, 33.8], [12.1, 17, 33.8]]) rail(x, a, b);
    for (const [u, w, h] of ties) S(B.tie, u - h, u + h, w - 0.08, w + 0.08, 0.195);
    for (const r of [[7.6, 9.4, -189.7, -185.7], [9.4, 12.5, -188.2, -181.8], [5, 9.7, -181, -172.9], [9.7, 13.5, -177, -170.4], [6.7, 9.5, -67.8, -58], [9.5, 14.2, -65.5, -58], [6.7, 15.7, -58, -52], [9.8, 14.5, -52, -43], [6.8, 10, -43, -36.6], [7, 16, -36.6, -28.5], [10, 12.7, -28.5, -15], [7.3, 10, -20.6, -15.2], [12.7, 14.7, -23, -18], [12, 15, -11.7, 6.7], [7.5, 10.3, -7.8, 2.5], [7.7, 10.6, 9.2, 16.8], [10.6, 16.8, 6.7, 16.8], [12.5, 16.9, 16.8, 20.3], [12.5, 15.4, 20.3, 30.7]]) bed(...r, 0.36);
    for (const [x, z] of [[6, -184], [7, -180], [8.5, -50], [7.7, -26], [8.7, -14.5], [9.5, -12.5], [13.5, 3], [8.3, 18], [13.2, 18], [13.6, 20], [9.8, 24.5]]) rocks.push([...F(x, z), 0.55]);
    // ghost frames: posts and girts with curved tops; the short ones swing out from the line
    for (const [a, b, bays2] of [[-168, -156.9, 3], [-153.8, -136.6, 4]]) {
      const u = F(21.3, (a + b) / 2)[0], w0 = F(21.3, a)[1], w1 = F(21.3, b)[1], d = (w1 - w0) / bays2, hi = 4.7, lo = 3.1;
      for (let i = 0; i < bays2; i++) {
        const c = w0 + i * d, top = (t) => lo + (hi - lo) * Math.sin(Math.PI * t), N = 6;
        for (let j = 0; j < N; j++) bar("ghost", [u, top(j / N), c + (d * j) / N], [u, top((j + 1) / N), c + (d * (j + 1)) / N], 0.1);
        for (const t of [0, 1 / 3, 2 / 3]) bar("ghost", [u, 0, c + d * t], [u, top(t), c + d * t], t ? 0.07 : 0.14);
      }
      bar("ghost", [u, 0, w1], [u, lo, w1], 0.14); for (const y of [0.9, 2, lo]) bar("ghost", [u, y, w0], [u, y, w1], 0.08);
    }
    for (const z of [-157.3, -152, -145]) { const [u, w] = F(21.2, z), e = [u - 2, w - 0.8]; for (const y of [0.5, 1.8, 3.1]) bar("ghost", [u, y, w], [e[0], y, e[1]], 0.08); for (const t of [0.5, 1]) bar("ghost", [u - 2 * t, 0, w - 0.8 * t], [u - 2 * t, 3.1, w - 0.8 * t], 0.09); }
    for (const z of [-185, -175, -124, -112, -100, -79, -62]) lamps.push(F(21.3, z));
    // --- east plaza and lawn ---
    pad(B.warm, 21.8, 66, -97.8, -80.3, 0.1); S(B.walk, F(65.6, -95)[0], F(67.2, -95)[0], -131, -59.5, 0.13);
    for (const [z0, z1] of [[-96.1, -93.4], [-90.6, -87.6], [-84.6, -81.7]]) { const [u, w] = F(35, (z0 + z1) / 2); box(B.walk, u - 8.3, u + 8.3, 0, 0.42, w - (z1 - z0) / 2, w + (z1 - z0) / 2); S(B.earth, u - 8, u + 8, w - (z1 - z0) / 2 + 0.3, w + (z1 - z0) / 2 - 0.3, 0.46); sow([u, w, 8, (z1 - z0) / 2 - 0.3], 0.7); box(B.walk, u - 9.7, u - 8.5, 0, 0.45, w - 1.4, w + 1.4); }
    for (const [x, z, r] of [[54.5, -130.6, 3.1], [37, -166, 2.9], [60, -176, 2.9]]) { disc(B.paver2, x, z, r, 0.09, 20); for (let i = 0; i < 7; i++) { const a = 0.4 + i * 0.8; rocks.push([...F(x + (r - 0.8) * Math.cos(a), z + (r - 0.8) * Math.sin(a)), 0.5]); } }
    for (const [z0, z1] of [[-101, -97.9], [-80.2, -77.4]]) { pad(B.paver2, 46.5, 57, z0, z1, 0.09); for (const x of [46.9, 56.6]) for (const z of [z0 + 0.7, z1 - 0.7]) rocks.push([...F(x, z), 0.5]); }
    // --- Rear Erecting Shop's yard, 111th St. edge ---
    S(B.gravel, 22, 86, -57, 22.5, 0.09); pad(B.walk, -70, 66, 64.3, 66.3, 0.11); pad(B.walk, -3.6, 15.8, 54, 70, 0.14);
    for (const a of [[23, -57.5, 86, -57.5], [86, -57.5, 86, 22.5], [86, 22.5, 22.5, 22.5]]) { const n = Math.round(Math.hypot(a[2] - a[0], a[3] - a[1]) / 6); for (let i = 0; i <= n; i++) { const u = a[0] + ((a[2] - a[0]) * i) / n, w = a[1] + ((a[3] - a[1]) * i) / n; bar("dark", [u, 0, w], [u, 2.1, w], 0.07); } for (const y of [0.2, 1.1, 2.05]) bar("dark", [a[0], y, a[1]], [a[2], y, a[3]], 0.035); }
    // gateway: a low curved wall and a tall steel frame beside the entrance
    { const c = Array.from({ length: 9 }, (_, i) => { const a = (Math.PI / 2) * (i / 8); return F(0.4 - 8.2 * Math.sin(a) * 0.55, 55.8 + 7 * (1 - Math.cos(a))); }); for (let i = 0; i < 8; i++) { const [p, q] = [c[i], c[i + 1]], n = [-(q[1] - p[1]), 0, q[0] - p[0]], l = Math.hypot(n[0], n[2]), o = [(n[0] / l) * 0.22, (n[2] / l) * 0.22], V = (k, y, s) => [k[0] + o[0] * s, y, k[1] + o[1] * s]; quad(B.stone, V(p, 0, 1), V(q, 0, 1), V(q, 0.9, 1), V(p, 0.9, 1), n); quad(B.stone, V(p, 0, -1), V(q, 0, -1), V(q, 0.9, -1), V(p, 0.9, -1), n.map((v) => -v)); quad(B.stone, V(p, 0.9, 1), V(q, 0.9, 1), V(q, 0.9, -1), V(p, 0.9, -1), [0, 1, 0]); } }
    { const [u, w] = F(14, 54); for (const a of [-1.85, 1.85]) for (const b of [-0.85, 0.85]) bar("ghost", [u + a, 0, w + b], [u + a, 5.2, w + b], 0.16); for (const y of [2.6, 5.15]) { for (const b of [-0.85, 0.85]) bar("ghost", [u - 1.85, y, w + b], [u + 1.85, y, w + b], 0.14); for (const a of [-1.85, 1.85]) bar("ghost", [u + a, y, w - 0.85], [u + a, y, w + 0.85], 0.14); } box(B.stone, u - 1.7, u + 1.7, 0, 1, w - 0.7, w + 0.7); for (const x of [2.8, 9.9]) { const [p, q] = F(x, 54.5); box(B.brick, p - 0.4, p + 0.4, 0, 1.9, q - 0.4, q + 0.4); box(B.stone, p - 0.48, p + 0.48, 1.9, 2.05, q - 0.48, q + 0.48); } }
    // --- trees: the old row on 111th, young ones elsewhere [x, z, height] ---
    for (const x of [-81, -74, -67, -58, -49, -37, -26, -14, 30, 49]) trees.push([...F(x, 68.2), 7 + rnd() * 2]);
    for (const [x, z] of [[-33, -27], [-33, -13], [-33, -5.5], [-38, 2], [-36, 9], [-55, 25.5], [-46, 37], [-16, 45], [-20, -207], [-28, -211 + 5], [-7, -206], [-40, -206], [-36, -185], [-43, -168], [-37, -160], [28.5, -130], [35.5, -119], [42.5, -114], [26.5, -112.5], [58, -109], [27.5, -100.5], [34, -101], [41, -100.5], [28, -78.5], [35.5, -71], [44.5, -66.5], [58.5, -75], [61, -78], [30, -150], [48, -155], [66, -150], [72, -170], [45, -190], [28, -185], [66, -195], [31, 42], [44, 50], [57, 38], [-8, 33], [-60, 50], [-78, -12], [-69, -78], [-58, -140]]) trees.push([...F(x, z), 3 + rnd() * 1.6]);
  }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "pullman-national-historical-park"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `pnhp-${name}`; im.castShadow = im.receiveShadow = true;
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
  const TONES = ["#6f7a3c", "#8d8a4a", "#7a5a78", "#a98c4f"]; // green, straw, purple, gold
  inst("clumps", new THREE.IcosahedronGeometry(1, 0), M.plant, clumps, ([u, w, r], m, i) => { m.compose(pos.set(u, r * 0.6, w), q0.setFromAxisAngle(up, i), sc.set(r * 1.1, r * 0.95, r * 1.1)); }, ([, , , k], i) => col.set(k < 0.65 ? TONES[0] : k < 1.1 ? TONES[1] : k < 2 ? TONES[i % 3 ? 2 : 0] : TONES[i % 3 ? 3 : 1]));
  const crowns = trees.flatMap(([u, w, h], t) => Array.from({ length: h > 6 ? 5 : 2 }, (_, i) => { const a = t + i * 2.4, r = h * (h > 6 ? 0.2 : 0.21), d = i ? r * 0.75 : 0; return [u + d * Math.cos(a), h - r * (1 + (i ? 0.5 : 0)), w + d * Math.sin(a), r, t]; }));
  inst("trunks", new THREE.CylinderGeometry(0.018, 0.028, 1, 5, 1, true), M.bark, trees, ([u, w, h], m) => m.compose(pos.set(u, h * 0.35, w), q0.identity(), sc.set(h, h * 0.7, h)));
  inst("crowns", new THREE.IcosahedronGeometry(1, 0), M.plant, crowns, ([u, y, w, r], m, i) => m.compose(pos.set(u, y, w), q0.setFromAxisAngle(up, i), sc.set(r, r * 1.15, r)), ([, , , , t]) => col.set(t % 3 ? "#5b7a3c" : "#6d8444"));
  inst("boulders", new THREE.DodecahedronGeometry(1, 0), M.rock, rocks, ([u, w, r], m, i) => m.compose(pos.set(u, r * 0.7, w), q0.setFromAxisAngle(up, i), sc.set(r * 1.2, r * 0.8, r * 0.8)));
  const post = lamps.map(([u, w]) => [u, w]);
  inst("lamp-posts", new THREE.CylinderGeometry(0.05, 0.09, 3.3, 6), M.dark, post, ([u, w], m) => m.makeTranslation(u, 1.65, w));
  inst("lanterns", new THREE.CylinderGeometry(0.2, 0.12, 0.55, 6), M.pale, post, ([u, w], m) => m.makeTranslation(u, 3.55, w));
  inst("bench-seats", new THREE.BoxGeometry(1.9, 0.4, 0.55), M.dark, benches, ([u, w, a], m) => { m.makeRotationY(a); m.setPosition(u, 0.42, w); });
  inst("bench-backs", new THREE.BoxGeometry(1.9, 0.45, 0.07), M.dark, benches, ([u, w, a], m) => { m.makeRotationY(a); m.setPosition(u - Math.sin(a) * 0.3, 0.85, w - Math.cos(a) * 0.3); });

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the park as drawn, and its buildings.
export function pullmanNationalHistoricalParkSite(origin = PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...PARK, PARK[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}
export function pullmanNationalHistoricalParkBuildingFootprints(origin = PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE) {
  const [ox, oz] = shift(origin);
  return [ADMIN, NORTH_WING, REAR_SHOP, ARCH_WALL].map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; }));
}
