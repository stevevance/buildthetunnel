/*
Hotel Florence, 11111 S. Forrestville Ave., Pullman, Chicago: Solon S. Beman's red-brick hotel of 1881, its low rear wing and
the 1914 annex, as they stand, closed to the public. Made for Chicago Cityscape's Real-Time Development Map; standalone, not
in the film.

Drawn: the corner tower, the two south pavilions, the middle gable, every dormer and chimney, the slate roofs with their
copper hips and flat deck, the stone bands, the long porch with its arched frieze, railings and three flights of steps, the
fire escapes, the access ramp, the rear wing, the annex with its boarded windows and light court; and (option `landscape`)
the lawns, walks, low stone walls with their gate piers, trees and shrubs up to the curbs.

NOT DRAWN: the plastic sheeting over two second-floor windows and the rubbish bins; the slogans chalked on the annex's boards;
carved ornament; signs; the streets; Arcade Park; the repairs planned for 2027-28.

Coordinates: local metres, x east, y up, z south, about HOTEL_FLORENCE_CENTRE; correct for any origin. y = 0 is 179.85 m
NAVD88, the lawn. Not turned: the walls run within half a degree of north.

MEASURED (USGS Cook County LiDAR, flown April-May 2017)
  - Hotel: main eaves 12.7, flat deck 17.4, pavilion and tower eaves 10.2, pavilion ridges 16.2, tower 17.4, middle gable 19.4;
    chimneys 17.1-18.1 and 20.4 m. Porch roof 5.7 m.
  - Rear wing: eaves 5.9, west part's ridge 10.7, east part's deck 10.8, chimneys 15.2 and 14.5 m. Link 5.7 m.
  - Annex: x 20.7 to 39.6, z -16.8 to 7.8; parapet 14.6 m falling to 13.8; light court 1.7 by 12.7 m.
FROM THE AERIAL (Cook County, 2025): roof lines, dormers, deck, walks, ramp, yard and where trees are.
FROM PHOTOS (Flickr, openly licensed: Eden, Janine and Jim; Paul Sableman; Matthew Dillon; Richie Diesterheft; Mike; David Wilson;
  Sheila Scarborough, and one of Steven Vance's): windows, gables, porch, chimneys, colours, the annex's north and west sides.
ASSUMED: the annex's east and south walls, like its west; the rear wing's north and east walls; the exact height of each window;
  the porch's post spacing; the fire escapes' exact shape; tree species.

Tier M: 18,794 triangles, 30 materials. Options: `landscape` (on).
 */
export const HOTEL_FLORENCE_CENTRE = [-87.609, 41.6925];
export const HOTEL_FLORENCE_BBOX = [-87.609286, 41.691972, -87.608473, 41.692713];

const [LON0, LAT0] = HOTEL_FLORENCE_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (0 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outlines at the ground, [x, z]
const PORCH = [[12.3, 7], [7.6, 7], [6.3, 5.7], [-0.2, 5.7], [-2.1, 7.6], [-2.1, 12.4], [0, 14.5], [2.1, 14.5], [2.1, 29.2], [0.9, 29.2], [0.9, 37.6], [12.4, 37.6], [12.4, 41.5], [-3, 41.5], [-3, 20], [-1.9, 20], [-1.9, 17], [-6, 13.1], [-6, 5.3], [-1.9, 1.4], [12.3, 1.4]];
const ANNEX = [[20.7, -14.7], [22.9, -16.8], [37.5, -16.8], [39.6, -14.7], [39.6, 7.8], [20.7, 7.8]];
const HOTEL = [[12.3, 1.4], [12.3, 7], [22.4, 7], [22.4, 15.3], [17.1, 15.3], [17.1, 29.2], [18.4, 29.2], [18.4, 37.6], [12.4, 37.6], [12.4, 41.5], [-3, 41.5], [-3, 20], [-1.9, 20], [-1.9, 17], [-6, 13.1], [-6, 5.3], [-1.9, 1.4]];
const REAR = [[22.4, 10.2], [29.6, 10.2], [29.6, 8.6], [40.1, 8.6], [40.1, 21.4], [29.4, 21.4], [29.4, 19.9], [22.2, 19.9], [22.2, 19.3], [17.1, 19.3], [17.1, 15.3], [22.4, 15.3]];
const FRONT = [[-1.2, -18.75], [-2.8, -18.6], [-5.8, -17.6], [-10, -14.8], [-13.2, -10], [-13.6, -5], [-12.5, 0.8], [-10.7, 8.6], [-9.2, 17], [-8.8, 24], [-9.2, 32], [-11, 41], [-10.8, 47], [-8, 54], [-5.4, 58]]; // the walk along the front
// the ground as drawn, to the curbs
const SITE = [[-23.8, -10.5], [-23.4, -16.1], [-19.2, -19.3], [-7.9, -21.2], [-0.8, -22.9], [7.6, -23.7], [39.4, -23.7], [42.6, -22.1], [43.5, -18.9], [43.5, -0.6], [43.8, 58.6], [-13.2, 58.6], [-16.9, 50.2], [-18.1, 41.1], [-16.9, 32.6], [-15.1, 27.6], [-15.1, 13.5], [-17.4, 8.2], [-21.3, -1.3]];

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

export function buildHotelFlorence({ THREE, origin = HOTEL_FLORENCE_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `htfl-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // brick: one repeat = 4 x 4 m
  const bricks = (base, other) => canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(5); g.fillStyle = base; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = other[Math.floor(r() * other.length)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  // slate: one repeat = 4 x 4 m
  const slates = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(9); g.fillStyle = "#565d63"; g.fillRect(0, 0, w, h); for (let j = 0; j < 20; j++) for (let i = 0; i < 16; i++) { g.fillStyle = ["#737b82", "#7b838a", "#6c747c", "#80878c"][Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 16 + 1, (j * h) / 20 + 1, w / 16 - 2, h / 20 - 3); } });
  // a sash window: dark red frame, small panes round the top sash
  const sash = canvas(THREE, 128, 256, (g, w, h) => { g.fillStyle = "#5c2c29"; g.fillRect(0, 0, w, h); g.fillStyle = "#39434b"; g.fillRect(10, 10, w - 20, 112); g.fillRect(10, 132, w - 20, 114); g.fillStyle = "#5c2c29"; for (const x of [34, 91]) g.fillRect(x, 10, 3, 112); g.fillRect(10, 34, w - 20, 3); g.fillStyle = "#55626b"; g.fillRect(14, 140, 30, 98); });
  // porch frieze (one bay of two arches) and railing, both cut out
  const frieze = canvas(THREE, 256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#4a5049"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "destination-out"; for (const x of [64, 192]) { g.beginPath(); g.arc(x, 92, 46, Math.PI, 0); g.lineTo(x + 46, 104); g.lineTo(x - 46, 104); g.fill(); } g.globalCompositeOperation = "source-over"; });
  const rails = canvas(THREE, 256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#8b8a68"; for (let i = 0; i < 10; i++) g.fillRect((i * w) / 10 + 4, 0, 15, h); g.fillStyle = "#4a5049"; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 14, w, 14); });
  const M = {
    brick: mat("red-brick", 0xffffff, { map: bricks("#8e5646", ["#a9503a", "#a24a35", "#b0573f", "#9a4632"]) }),
    annex: mat("annex-brick", 0xffffff, { map: bricks("#704238", ["#843f33", "#7a392f", "#8d4638", "#74352c"]) }),
    slate: mat("slate", 0xffffff, { map: slates }),
    stone: mat("limestone", 0xcdb98f),
    base: mat("stone-base", 0xb9ab8b, { roughness: 1 }),
    terra: mat("annex-stone", 0xc9a594),
    win: mat("sash-windows", 0xffffff, { map: sash, roughness: 0.5 }),
    board: mat("window-boards", 0x8d8b74),
    black: mat("black-boards", 0x33363b),
    trim: mat("dark-trim", 0x4a5049),
    eave: mat("eaves", 0x8c8b66),
    gable: mat("gable-panels", 0xa5695a),
    copper: mat("copper-hips", 0x86ab98),
    frieze: mat("porch-frieze", 0xffffff, { map: frieze, alphaTest: 0.5, side: THREE.DoubleSide }),
    rail: mat("porch-railing", 0xffffff, { map: rails, alphaTest: 0.5, side: THREE.DoubleSide }),
    porch: mat("porch-roof", 0x6d6866),
    floor: mat("porch-floor", 0x6b6f66),
    lattice: mat("porch-lattice", 0x3c3f38),
    deck: mat("roof-deck", 0xc9cac6),
    tar: mat("annex-roof", 0x6f6a66),
    grey: mat("rear-roof", 0xb5b1a8),
    door: mat("doors", 0x8f8d73),
    cap: mat("chimney-caps", 0xb9b4a8),
    iron: mat("fire-escapes", 0x2b2c2e, { roughness: 0.7, metalness: 0.1 }),
    white: mat("white-rails", 0xe6e7e5),
    walk: mat("concrete", 0xcfc8b8, { roughness: 1 }),
    yard: mat("yard", 0xbfb29f, { roughness: 1 }),
    lawn: mat("lawn", 0x7d8f55, { roughness: 1 }),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { trim: [], copper: [], iron: [], white: [], stone: [], base: [], eave: [], brick: [], terra: [], cap: [] }; // straight members: [from, to, width, depth]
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
  // the wall from p to q, outside on the left hand going p to q (north walls run west to east); `a` runs from p
  const wallOf = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [d[1], 0, -d[0]]; return { l, n, at: (a, y, o = 0) => [p[0] + d[0] * a + n[0] * o, y, p[1] + d[1] * a + n[2] * o] }; };
  // a sloping polygon with slates in world scale
  const slope = (s, pts) => {
    let n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))); if (n[1] < 0) { pts = [...pts].reverse(); n = n.map((v) => -v); }
    const h = unit(Math.hypot(n[0], n[2]) < 1e-3 ? [1, 0, 0] : [n[2], 0, -n[0]]), g = cross(n, h), uv = (p) => [(p[0] * h[0] + p[2] * h[2]) / 4, (p[0] * g[0] + p[1] * g[1] + p[2] * g[2]) / 4];
    for (let i = 1; i < pts.length - 1; i++) tri(s, pts[0], pts[i], pts[i + 1], n, [uv(pts[0]), uv(pts[i]), uv(pts[i + 1])]);
  };
  const hip = (a, b, w = 0.15) => bar("copper", [a[0], a[1] + 0.04, a[2]], [b[0], b[1] + 0.04, b[2]], w);
  // a hipped roof over a rectangle, ridge from r0 to r1 ([x, z]); axis "z" or "x"
  const hipped = (x0, x1, z0, z1, y0, r0, r1, y1, skip = "") => {
    const A = [x0, y0, z0], C = [x1, y0, z0], D = [x1, y0, z1], E = [x0, y0, z1], P = [r0[0], y1, r0[1]], Q = [r1[0], y1, r1[1]], alongZ = r0[0] === r1[0];
    for (const f of alongZ ? [[A, C, P], [C, D, Q, P], [D, E, Q], [E, A, P, Q]] : [[A, C, Q, P], [C, D, Q], [D, E, P, Q], [E, A, P]]) slope(B.slate, f);
    for (const [k, a, b] of alongZ ? [["a", A, P], ["c", C, P], ["d", D, Q], ["e", E, Q]] : [["a", A, P], ["c", C, Q], ["d", D, Q], ["e", E, P]]) if (!skip.includes(k)) hip(a, b);
    hip(P, Q, 0.2);
  };
  const eaveBox = (x0, x1, z0, z1, y) => box(B.eave, x0, x1, y - 0.35, y, z0, z1, B.eave, true);
  // one window: glass and sash, arched or flat head, sill
  const glaze = (s, f, a, w, y0, y1, o) => { const P = [f.at(a - w / 2, y0, o), f.at(a + w / 2, y0, o), f.at(a + w / 2, y1, o), f.at(a - w / 2, y1, o)]; quad(s, ...P, f.n); };
  const win = (f, a, y0, y1, w = 1.05, head = "arch") => {
    glaze(B.win, f, a, w, y0, y1, 0.08); strip(B.stone, f, a - w / 2 - 0.1, a + w / 2 + 0.1, y0 - 0.17, y0, 0.13);
    if (head === "arch") hood(f, a, y1, w);
    else if (head === "flat") strip(B.stone, f, a - w / 2 - 0.12, a + w / 2 + 0.12, y1, y1 + 0.24, 0.09);
  };
  const hood = (f, a, y1, w) => { const r = w / 2 + 0.2, pts = [[a - r, y1 + 0.1]], up = []; for (let i = 0; i <= 4; i++) { const q = -1 + i / 2; pts.push([a + r * q, y1 + 0.32 + 0.2 * (1 - q * q)]); } pts.push([a + r, y1 + 0.1]); for (let i = 4; i >= 0; i--) { const q = -1 + i / 2; up.push([a + (r - 0.16) * q, y1 + 0.02 + 0.2 * (1 - q * q)]); } shape(B.gable, f, [...pts, ...up], 0.13); };
  const pair = (f, a, y0, y1, w = 0.95, head) => { for (const q of [-1, 1]) win(f, a + q * (w / 2 + 0.08), y0, y1, w, head === undefined ? "" : head); };
  const band = (f, a0, a1, y, h = 0.28) => strip(B.stone, f, a0, a1, y, y + h, 0.05);
  // a gabled dormer on a wall frame: front at `o`, running back `deep`
  const dormer = (f, a, w, y0, y1, yp, deep, o = 0, { front = "trim", n = 2, sill = y0 + 0.35, over = 0.25, timber = true, hw } = {}) => {
    const h = w / 2, e = h + over, drop = ((yp - y1) * over) / h, P = (q, y, d = 0) => f.at(a + q, y, o - d);
    shape(B[front], f, [[a - h, y0], [a + h, y0], [a + h, y1], [a - h, y1]], o); shape(timber ? B.gable : B[front], f, [[a - h, y1], [a + h, y1], [a, yp]], o);
    const s = sub(P(1, 0), P(0, 0));
    for (const q of [-1, 1]) {
      quad(B.slate, P(q * h, y0), P(q * h, y0, deep), P(q * h, y1, deep), P(q * h, y1), s.map((v) => v * q), [[0, 0], [deep / 4, 0], [deep / 4, (y1 - y0) / 4], [0, (y1 - y0) / 4]]);
      slope(B.slate, [P(q * e, y1 - drop + 0.1, -0.25), P(0, yp + 0.1, -0.25), P(0, yp + 0.1, deep), P(q * e, y1 - drop + 0.1, deep)]);
      bar("trim", P(q * e, y1 - drop - 0.06, -0.16), P(0, yp - 0.06, -0.16), 0.22, 0.14);
      if (timber && w > 2) bar("trim", P(q * h * 0.5, y1 + 0.05, -0.04), P(q * h * 0.18, y1 + (yp - y1) * 0.62, -0.04), 0.1);
    }
    bar("trim", P(-e, y1, -0.1), P(e, y1, -0.1), 0.22);
    const ww = hw || Math.min(1.05, (w - 0.4) / n - 0.1), fo = { n: f.n, at: (q, y, d = 0) => f.at(q, y, d + o) };
    for (let i = 0; i < n; i++) { const c = a + (i - (n - 1) / 2) * (ww + (front === "brick" ? 0.45 : 0.1)); glaze(B.win, fo, c, ww, sill, y1 - 0.15, 0.05); if (front === "brick") strip(B.stone, fo, c - ww / 2 - 0.1, c + ww / 2 + 0.1, sill - 0.17, sill, 0.13); }
  };
  // a brick chimney, corbelled near the top
  const chimney = (x, z, a, b, y0, y1) => { const q = (d, p0, p1, s = B.brick) => box(s, x - a / 2 - d, x + a / 2 + d, p0, p1, z - b / 2 - d, z + b / 2 + d, s, true); q(0, y0, y1 - 0.25); q(0.1, y1 - 1.7, y1 - 1.5); q(0.1, y1 - 0.85, y1 - 0.6); q(0.2, y1 - 0.6, y1 - 0.25); q(0.26, y1 - 0.25, y1, B.cap); };

  // ======== hotel walls ========
  const STY = [[1.95, 4.35], [5.95, 8.35], [9.45, 11.6]]; // sills and heads
  const walls = (ring, y1, closed = true) => { for (let i = 0; i < ring.length - (closed ? 0 : 1); i++) { const f = wallOf(ring[i], ring[(i + 1) % ring.length]); rect(B.brick, f, 0, f.l, 1.15, y1); strip(B.base, f, -0.06, f.l + 0.06, 0, 1.15, 0.07); for (const y of [4.05, 7.85]) band(f, 0, f.l, y); } };
  const TW = [[-0.2, 5.7], [6.3, 5.7], [7.6, 7], [7.6, 14.5], [0, 14.5], [-2.1, 12.4], [-2.1, 7.6]], TE = 10.2;
  walls(TW, TE);
  walls([[7.6, 7], [22.4, 7], [22.4, 15.3], [17.1, 15.3]], TE, false);
  walls([[17.1, 15.3], [17.1, 29.2]], 12.6, false); walls([[2.1, 29.2], [2.1, 14.5]], 12.6, false);
  walls([[17.1, 29.2], [18.4, 29.2], [18.4, 37.6], [0.9, 37.6], [0.9, 29.2], [2.1, 29.2]], TE, false);
  for (const f of [wallOf([17.1, 15.3], [17.1, 29.2]), wallOf([2.1, 29.2], [2.1, 14.5])]) band(f, 0, f.l, 11.25);

  // ======== hotel roofs ========
  const W = (x) => wallOf([x, 60], [x, 0]), E = (x) => wallOf([x, 0], [x, 60]), N = (z) => wallOf([0, z], [60, z]), S = (z) => wallOf([60, z], [0, z]); // a = 60 - z, z, x, 60 - x
  {
    // main: steep to 14.5, easier to the flat deck
    const R = [[1.75, 17.45, 10.3, 37.7, 12.7], [3, 16.2, 10.3, 36.6, 14.5], [7.6, 11.5, 12.3, 31, 17.4]], K = R.map(([a, b, c, d, y]) => [[a, y, c], [b, y, c], [b, y, d], [a, y, d]]);
    for (const [i, x0, x1] of [[3, 1.75, 3], [1, 17.45, 16.2]]) { // the steep part stops at the pavilions, where a slate cheek closes it
      slope(B.slate, [[x0, 12.7, 10.3], [x1, 14.5, 10.3], [x1, 14.5, 29.25], [x0, 12.7, 29.25]]);
      const w = x1 + Math.sign(x0 - x1) * -0.3, f = i === 3 ? W(3.05) : E(16.15), m = (z) => (i === 3 ? 60 - z : z);
      slope(B.slate, [[x1, 14.5, 10.3], K[2][i === 3 ? 0 : 1], K[2][i === 3 ? 3 : 2], [w, 14, 34.6], [w, 14, 30.8], [x1, 14.5, 29.25]]); shape(B.slate, f, [[m(29.25), 10], [m(29.25), 14.5], [m(30.8), 14], [m(31.4), 10]]);
    }
    shape(B.slate, S(29.25), [[60 - 17.1, 10], [60 - 2.1, 10], [60 - 2.1, 12.6], [60 - 1.75, 12.7], [60 - 3, 14.5], [60 - 16.2, 14.5], [60 - 17.45, 12.7], [60 - 17.1, 12.6]]);
    slope(B.slate, [K[1][0], K[1][1], K[2][1], K[2][0]]); slope(B.slate, [[3.3, 14, 34.6], [15.9, 14, 34.6], K[2][2], K[2][3]]); rect(B.slate, S(34.6), 60 - 15.2, 60 - 4, 10.5, 14);
    for (const i of [0, 1, 2, 3]) hip(K[2][i], K[2][(i + 1) % 4], 0.22); for (const i of [0, 1]) hip(K[1][i], K[2][i]);
    lid(B.deck, 7.6, 11.5, 12.3, 31, 17.42);
    eaveBox(1.7, 2.5, 14.6, 29.2, 12.72); eaveBox(16.7, 17.5, 15.4, 29.2, 12.72);
    for (const [x, z, a, b, h] of [[8.9, 13.4, 1.9, 0.8, 0.3], [9.3, 21.6, 1, 1.8, 0.5], [9.8, 25.6, 1, 1, 0.3]]) box(B.trim, x - a / 2, x + a / 2, 17.4, 17.4 + h, z - b / 2, z + b / 2);
    // brackets under the long eaves
    for (let z = 15; z < 29; z += 0.8) { if (Math.abs(z - 21.7) > 2.4) bar("eave", [1.85, 12.2, z], [2.1, 12.2, z], 0.16, 0.34); bar("eave", [17.1, 12.2, z], [17.35, 12.2, z], 0.16, 0.34); }
    // north wing
    hipped(5, 22.8, 6.6, 15.7, TE, [8.5, 10.5], [18.9, 10.5], 15.7, "ae"); eaveBox(7.6, 15.08, 6.6, 7.1, TE); eaveBox(17.92, 22.8, 6.6, 7.1, TE); eaveBox(22.3, 22.8, 6.6, 15.7, TE); eaveBox(17.1, 22.8, 15.2, 15.7, TE);
    // south pavilions
    hipped(0.5, 8.8, 28.9, 38, TE, [4.7, 31.9], [4.7, 33.5], 16.3, "cd"); hipped(10.6, 18.8, 28.9, 38, TE, [14.7, 31.9], [14.7, 33.5], 16.2, "ae");
    for (const [a, b] of [[0.5, 7.4], [12.6, 18.8]]) eaveBox(a, b, 37.5, 38, TE); eaveBox(0.5, 1, 28.9, 38, TE); eaveBox(18.3, 18.8, 28.9, 38, TE); eaveBox(0.5, 2.1, 28.9, 29.4, TE); eaveBox(17.1, 18.8, 28.9, 29.4, TE);
    // corner tower
    const e = 0.4, T = [[-0.4, 5.3], [6.5, 5.3], [8, 6.8], [8, 14.9], [-0.2, 14.9], [-2.5, 12.6], [-2.5, 7.4]].map(([x, z]) => [x, TE, z]), p = [2.5, 17.4, 9.7], q = [4.2, 17.4, 9.7];
    for (const f of [[T[0], T[1], q, p], [T[1], T[2], q], [T[2], T[3], q], [T[3], T[4], p, q], [T[4], T[5], p], [T[5], T[6], p], [T[6], T[0], p]]) slope(B.slate, f);
    for (const i of [0, 4, 5, 6]) hip(T[i], p); for (const i of [1, 2]) hip(T[i], q); hip(p, q, 0.25); void e;
    T.forEach((a, i) => { const b = T[(i + 1) % 7]; if (i === 2 || i === 3) return; const m = (k) => [k[0], TE - 0.17, k[2]]; bar("eave", m(a), m(b), 0.4, 0.34); });
  }

  // ======== hotel gables, dormers, windows, chimneys ========
  const floors = (f, a, n, w, skip = -1) => { for (let i = 0; i < n; i++) if (i !== skip) win(f, a, STY[i][0], STY[i][1], w); };
  // west front
  for (const z of [16.2, 18.5, 25, 27.4]) floors(W(2.1), 60 - z, 3);
  {
    const f = W(1.9), c = 60 - 21.7;
    shape(B.brick, f, [[c - 2.1, 5.6], [c + 2.1, 5.6], [c + 2.1, 12.7], [c + 1.55, 15.8], [c - 1.55, 15.8], [c - 2.1, 12.7]]); for (const q of [-1, 1]) { quad(B.brick, f.at(c + q * 2.1, 5.6), f.at(c + q * 2.1, 5.6, -0.3), f.at(c + q * 2.1, 12.7, -0.3), f.at(c + q * 2.1, 12.7), [0, 0, -q]); slope(B.slate, [f.at(c + q * 2.1, 12.7), f.at(c + q * 1.55, 15.8), f.at(c + q * 1.55, 15.8, -4.5), f.at(c + q * 2.1, 12.7, -1.2)]); bar("stone", f.at(c + q * 2.15, 12.7, 0.05), f.at(c + q * 1.6, 15.8, 0.05), 0.16); }
    band(f, c - 2.1, c + 2.1, 7.85); band(f, c - 2.05, c + 2.05, 13.3, 0.2); pair(f, c, ...STY[1], 0.8); pair(f, c, 9.5, 11.5, 0.8); hood(f, c, 11.5, 1.9); for (let i = 0; i < 4; i++) glaze(B.win, f, c - 1.05 + i * 0.7, 0.5, 14.2, 15.4, 0.05);
    hipped(1.5, 7.2, 19.8, 23.6, 15.8, [3.9, 21.7], [5.9, 21.7], 19.4); for (const x of [3.9, 5.9]) bar("stone", [x, 19.3, 21.7], [x, 20, 21.7], 0.22);
  }
  for (const z of [16.9, 26.3]) dormer(W(2.45), 60 - z, 2.2, 12.9, 15, 15.9, 4);
  // south-west pavilion, south end, south-east pavilion
  { const f = W(0.9); for (const z of [32.5, 34.7]) { win(f, 60 - z, ...STY[0]); win(f, 60 - z, STY[1][0], STY[1][1], 1.15, "flat"); } dormer(f, 60 - 33.6, 4.3, TE - 1, 12.4, 14.3, 4, 0.12, { front: "brick", sill: 10.4 }); strip(B.stone, f, 60 - 35.7, 60 - 31.5, 12.15, 12.4, 0.2); win(f, 60 - 30.3, ...STY[1], 0.8); }
  { const f = S(37.6); for (const x of [2.6, 5.4, 14.1, 17]) for (const i of [0, 1]) win(f, 60 - x, ...STY[i]); for (const x of [4, 15.6]) dormer(f, 60 - x, 2.2, TE - 1, 12, 13.1, 3, 0.1, { front: "brick", n: 1, sill: 10.4 }); dormer(f, 60 - 10, 2.5, 8.6, 12.6, 13.8, 4, 0.1, { front: "brick", sill: 9.4, hw: 0.9 }); pair(f, 50, ...STY[1], 0.9); hood(f, 50, STY[1][1], 2); dormer(S(36.2), 60 - 9.9, 2.7, 13.2, 16.1, 17.3, 5, 0, { sill: 14.4 }); strip(B.door, f, 48.6, 51.4, 1.1, 4, 0.1); }
  { const f = E(18.4); for (const z of [32, 34.6]) { win(f, z, ...STY[0]); win(f, z, STY[1][0], STY[1][1], 1.15, "flat"); } dormer(f, 33.3, 4.2, TE - 1, 12.4, 14.4, 4, 0.12, { front: "brick", sill: 10.4 }); strip(B.stone, f, 31.2, 35.4, 12.15, 12.4, 0.2); }
  // east side
  for (const z of [17, 19.7, 22.3, 24.9, 27.4]) floors(E(17.1), z, 3, 1, z < 19.5 ? 0 : -1);
  for (const z of [16.3, 19.2, 22.1, 25, 27.9]) dormer(E(16.75), z, 1.9, 12.9, 14.7, 15.5, 2.6);
  // corner tower
  { const f = W(-2.1); pair(f, 50, ...STY[0]); pair(f, 50, ...STY[1]); dormer(f, 50, 3, TE - 1, 12.9, 14.4, 3.2, 0.1, { front: "brick", sill: 10.4, hw: 0.9 }); }
  for (const [a, b] of [[TW[4], TW[5]], [TW[6], TW[0]], [TW[1], TW[2]]]) { const f = wallOf(a, b); for (const i of [0, 1]) win(f, f.l / 2, STY[i][0], STY[i][1], 1.05, "flat"); }
  { const f = N(5.7); pair(f, 3.2, ...STY[0]); pair(f, 3.2, ...STY[1]); dormer(f, 3.2, 2.7, TE - 1, 12.9, 14.2, 3.2, 0.12, { front: "brick", sill: 10.4, hw: 0.9 }); dormer(N(7.1), 3.2, 1.8, 14.2, 16.1, 17, 2.4, 0, { timber: false }); dormer(W(0.1), 50.3, 1.5, 14.2, 15.5, 16.3, 1.8, 0, { timber: false }); }
  // north side
  { const f = N(7); pair(f, 9.7, ...STY[0]); pair(f, 9.7, ...STY[1]); pair(f, 12.6, ...STY[0]); pair(f, 12.6, ...STY[1]);
    dormer(f, 11.1, 5.6, TE - 1, 12, 13.9, 3.6, 0.1, { front: "brick", sill: 10.4, hw: 1.5 }); dormer(N(8.1), 8.3, 2.2, 12.9, 14.8, 15.7, 3, 0); dormer(N(8.1), 14.1, 2.2, 12.9, 14.8, 15.7, 3, 0);
    pair(f, 20, ...STY[0]); win(f, 20, ...STY[1]); dormer(f, 20, 2.5, TE - 1, 12.2, 13.4, 3, 0.1, { front: "brick", n: 1, sill: 10.4, hw: 1.2 });
    strip(B.door, f, 7.9, 8.9, 1.1, 3.6, 0.1);
    // the chimney that grows out of the wall, a window in its breast
    shape(B.brick, f, [[15.1, 1.15], [17.9, 1.15], [17.9, 11.2], [17.3, 12.4], [15.7, 12.4], [15.1, 11.2]], 0.35); for (const x of [15.1, 17.9]) quad(B.brick, [x, 1.15, 7], [x, 1.15, 6.65], [x, 11.2, 6.65], [x, 11.2, 7], [x < 16 ? -1 : 1, 0, 0]); for (const y of [4.05, 7.85]) strip(B.stone, f, 15.05, 17.95, y, y + 0.28, 0.4);
    const g = { n: f.n, at: (a, y, o = 0) => f.at(a, y, o + 0.35) }; win(g, 16.5, STY[0][0], STY[0][1], 1); win(g, 16.5, STY[1][0], STY[1][1], 1); win(g, 16.5, 9.6, 11.2, 0.75); strip(B.base, f, 15.05, 17.95, 0, 1.15, 0.42); }
  { const f = S(15.3); win(f, 60 - 19.7, ...STY[1]); dormer(f, 60 - 19.8, 2.5, TE - 1, 12, 13, 3, 0.1, { front: "brick", sill: 10.4, hw: 0.8 }); dormer(S(13.6), 60 - 19, 1.5, 12.6, 13.9, 14.7, 2, 0, { timber: false }); }
  for (const [x, z, a, b, y0, y1] of [[1.3, 6, 1.5, 1, 9, 17.2], [5.1, 6, 1.5, 1, 9, 17.2], [2.9, 13.4, 1.5, 1.2, 9, 18.1], [16.5, 7.25, 1.6, 1, 10, 17.1], [22.2, 11.2, 1, 1.5, 0, 17], [3, 30.1, 1.5, 1.2, 9, 18.1], [8.3, 37.3, 1.4, 1, 0, 17.3], [11.7, 37.3, 1.4, 1, 0, 17.3], [11, 20, 1, 1.9, 15, 20.4]]) chimney(x, z, a, b, y0, y1);

  // ======== porch ========
  {
    const FL = 1.18, TOP = 5.7;
    cap(THREE, B.porch, PORCH, TOP); { const low = bucket(); cap(THREE, low, PORCH, TOP - 0.35); for (let i = 0; i < low.p.length; i += 9) tri(B.floor, low.p.slice(i, i + 3), low.p.slice(i + 3, i + 6), low.p.slice(i + 6, i + 9), [0, -1, 0]); } cap(THREE, B.floor, PORCH.map(([x, z]) => [x, z]), FL);
    const gaps = [[[7.9, 1.4], [11.1, 1.4]], [[-3, 23.9], [-3, 20.4]], [[11.4, 41.5], [7.9, 41.5]], [[12.4, 38.9], [12.4, 40.9]]]; // steps north, west and south, and the ramp
    for (let i = 11; i < PORCH.length; i++) { // the open sides; the first 11 run along the hotel
      const p = PORCH[i], q = PORCH[(i + 1) % PORCH.length], f = wallOf(p, q); if (f.l < 1.3) { rect(B.trim, f, 0, f.l, TOP - 0.35, TOP); continue; }
      strip(B.trim, f, -0.1, f.l + 0.1, TOP - 0.4, TOP + 0.06, 0.12); rect(B.lattice, f, 0, f.l, 0, FL - 0.15, -0.1); strip(B.trim, f, 0, f.l, FL - 0.2, FL + 0.02, 0.04);
      const n = Math.max(1, Math.round(f.l / 3.2)), d = f.l / n, g = gaps.find(([a, b]) => Math.abs((a[0] - p[0]) * f.n[0] + (a[1] - p[1]) * f.n[2]) < 0.2 && Math.abs((b[0] - p[0]) * f.n[0] + (b[1] - p[1]) * f.n[2]) < 0.2), al = (k) => Math.hypot(k[0] - p[0], k[1] - p[1]), cut = g ? [al(g[0]), al(g[1])].sort((a, b) => a - b) : [1e9, 1e9];
      for (let k = 0; k <= n; k++) { const a = k * d, c = f.at(a, 0, -0.12); if (a > cut[0] + 0.1 && a < cut[1] - 0.1) continue; bar("trim", [c[0], FL, c[2]], [c[0], TOP - 0.3, c[2]], 0.17); bar("brick", [c[0], 0, c[2]], [c[0], FL - 0.2, c[2]], 0.5); for (const s of [-1, 1]) if ((s > 0 && k < n) || (s < 0 && k)) bar("trim", f.at(a + s * 0.06, 3.9, -0.12), f.at(a + s * 0.5, 4.65, -0.12), 0.12); }
      if (cut[0] < 1e8) for (const a of cut) { const c = f.at(a, 0, -0.12); bar("trim", [c[0], 0, c[2]], [c[0], TOP - 0.3, c[2]], 0.17); }
      const u = Math.max(1, Math.round(f.l / 1.6)); quad(B.frieze, f.at(0, TOP - 1.1, -0.12), f.at(f.l, TOP - 1.1, -0.12), f.at(f.l, TOP - 0.34, -0.12), f.at(0, TOP - 0.34, -0.12), f.n, [[0, 0], [u, 0], [u, 1], [0, 1]]);
      for (const [a, b] of cut[0] > 1e8 ? [[0, f.l]] : [[0, cut[0]], [cut[1], f.l]]) if (b - a > 0.2) quad(B.rail, f.at(a, FL + 0.08, -0.12), f.at(b, FL + 0.08, -0.12), f.at(b, FL + 0.95, -0.12), f.at(a, FL + 0.95, -0.12), f.n, [[0, 0], [(b - a) / 1.6, 0], [(b - a) / 1.6, 1], [0, 1]]);
    }
    const flight = (x0, x1, z0, z1, dx, dz) => { for (let i = 0; i < 6; i++) { const k = (i + 1) * 0.32, y = FL - i * 0.19; box(B.floor, dx < 0 ? x0 - k : x0, x1, 0, y - 0.1, dz < 0 ? z0 - k : z0, dz > 0 ? z1 + k : z1); } };
    flight(7.9, 11.1, 1.4, 1.5, 0, -1); flight(-3, -2.9, 20.4, 23.9, -1, 0); flight(7.9, 11.4, 41.4, 41.5, 0, 1);
    for (const [a, b] of [[[7.9, 1.4], [7.9, -0.6]], [[11.1, 1.4], [11.1, -0.6]], [[-3, 20.4], [-5, 20.4]], [[-3, 23.9], [-5, 23.9]], [[7.9, 41.5], [7.9, 43.5]], [[11.4, 41.5], [11.4, 43.5]]]) { bar("eave", [a[0], FL + 0.9, a[1]], [b[0], 0.95, b[1]], 0.14); bar("eave", [b[0], 0, b[1]], [b[0], 1.2, b[1]], 0.26); }
    // the front doors
    { const f = W(2.1); strip(B.door, f, 36.9, 39.7, FL, 4.1, 0.9); rect(B.win, f, 37.6, 39, 1.6, 3.8, 0.93); }
  }
  // fire escapes: [frame, landings [a0, a1, y], flights [a, y, a, y]]
  const escape = (f, lands, flights, wide = 1) => {
    for (const [a0, a1, y] of lands) { for (const o of [0.1, wide]) bar("iron", f.at(a0, y, o), f.at(a1, y, o), 0.09); for (let a = a0; a <= a1 + 0.01; a += 0.5) bar("iron", f.at(a, y, 0), f.at(a, y, wide), 0.05); for (const h of [0.5, 1]) { bar("iron", f.at(a0, y + h, wide), f.at(a1, y + h, wide), 0.05); for (const a of [a0, a1]) bar("iron", f.at(a, y + h, 0), f.at(a, y + h, wide), 0.05); } for (let a = a0; a <= a1 + 0.01; a += (a1 - a0) / 3) bar("iron", f.at(a, y, wide), f.at(a, y + 1, wide), 0.05); for (const a of [a0, a1]) bar("iron", f.at(a, y, wide), f.at(a, y - 0.9, 0), 0.06); }
    for (const [a, y, b, z] of flights) { for (const o of [0.3, 0.85]) { bar("iron", f.at(a, y, o), f.at(b, z, o), 0.07, 0.14); bar("iron", f.at(a, y + 0.9, o), f.at(b, z + 0.9, o), 0.05); } const n = Math.round(Math.abs(z - y) / 0.4); for (let i = 1; i < n; i++) { const t = i / n; bar("iron", f.at(a + (b - a) * t, y + (z - y) * t, 0.3), f.at(a + (b - a) * t, y + (z - y) * t, 0.85), 0.05); } }
  };
  escape(N(7), [[8.8, 13.6, 9.2], [12.5, 13.9, 5.65]], [[9, 9.2, 12.5, 5.65]]); escape(N(5.6), [[1.9, 4.6, 9.2]], [[2.2, 9.2, 0, 5.75]]);
  escape(S(37.7), [[48.6, 56.4, 9.2], [41.8, 47.5, 5.65]], [[48.8, 9.2, 46.6, 5.65], [56, 9.2, 58, 5.75]]);

  // ======== rear wing ========
  {
    const low = (ring) => { for (let i = 0; i < ring.length - 1; i++) { const f = wallOf(ring[i], ring[i + 1]); rect(B.brick, f, 0, f.l, 0.9, 5.9); strip(B.base, f, 0, f.l, 0, 0.9, 0.06); band(f, 0, f.l, 3.9); } };
    low([[17.1, 15.2], [17.1, 15.3]]); { const f = S(19.3); rect(B.brick, f, 38, 42.9, 0.9, 5.5); rect(B.base, f, 38, 42.9, 0, 0.9, 0.05); band(f, 38, 42.9, 3.9); win(f, 40.5, 1.7, 3.8, 1); lid(B.grey, 17.1, 22.2, 15.3, 19.4, 5.6); strip(B.eave, f, 38, 42.9, 5.35, 5.65, 0.2); }
    low([[40.1, 8.6], [40.1, 21.4], [29.4, 21.4], [29.4, 19.9], [22, 19.9], [22, 15]]); low([[22.4, 10.2], [29.6, 10.2], [29.6, 8.6], [40.1, 8.6]]); rect(B.brick, N(10.2), 22.4, 29.6, 5.9, 7.7);
    // west part: gabled, steeper at the south eaves
    slope(B.slate, [[21.9, 7.7, 10], [29.8, 7.7, 10], [29.8, 10.7, 14.8], [21.9, 10.7, 14.8]]); slope(B.slate, [[21.9, 10.7, 14.8], [29.8, 10.7, 14.8], [29.8, 8.1, 19], [21.9, 8.1, 19]]); slope(B.slate, [[21.9, 8.1, 19], [29.8, 8.1, 19], [29.8, 5.9, 20.2], [21.9, 5.9, 20.2]]); shape(B.brick, W(22), [[40, 5.9], [41, 8.1], [45.2, 10.7], [50, 7.7], [50, 5.9]]);
    eaveBox(21.8, 29.5, 19.8, 20.3, 5.9); for (const x of [23.5, 25.8, 28.1]) dormer(S(20.0), 60 - x, 1.2, 6.2, 7.7, 8.25, 1.6, 0, { front: "eave", n: 1, timber: false, sill: 6.5, hw: 0.75, over: 0.18 });
    box(B.eave, 25.7, 27.3, 10.3, 11, 14, 15.6); hipped(25.4, 27.6, 13.7, 15.9, 11, [26.4, 14.8], [26.6, 14.8], 11.8);
    // east part: steep slates round a flat deck
    const K = [[[29, 8.3], [40.4, 8.3], [40.4, 21.7], [29, 21.7]].map(([x, z]) => [x, 5.9, z]), [[29.6, 10.7], [38.2, 10.7], [38.2, 19.3], [29.6, 19.3]].map(([x, z]) => [x, 10.8, z])];
    for (let i = 0; i < 4; i++) { slope(B.slate, [K[0][i], K[0][(i + 1) % 4], K[1][(i + 1) % 4], K[1][i]]); hip(K[0][i], K[1][i]); } lid(B.grey, 29.6, 38.2, 10.7, 19.3, 10.82);
    for (const a of [[29, 40.4, 8.3, 8.8], [29, 40.4, 21.2, 21.7], [39.9, 40.4, 8.3, 21.7]]) eaveBox(...a, 5.9);
    const small = { front: "eave", timber: false }; dormer(S(21.3), 60 - 31.4, 1.3, 6.3, 7.9, 8.5, 1.8, 0, { ...small, n: 1, sill: 6.6, hw: 0.8 }); dormer(S(21.3), 60 - 35.4, 2.5, 6.3, 7.9, 8.1, 1.8, 0, { ...small, sill: 6.6 }); dormer(S(20.6), 60 - 35.4, 1.5, 7.9, 9.4, 10.1, 1.6, 0, { ...small, n: 1, sill: 8.3, hw: 0.9 });
    for (const x of [33, 36.6]) dormer(N(8.9), x, 1.9, 6.4, 9.3, 10.4, 2.4, 0, { ...small, sill: 7.4 }); for (const z of [11.8, 18.2]) dormer(E(39.9), z, 1.5, 6.3, 7.9, 8.6, 1.8, 0, { ...small, n: 1, sill: 6.6, hw: 0.9 });
    for (const [x, z, a, b, h] of [[35.2, 12, 2.2, 1, 1.3], [33.4, 15, 1.2, 1.2, 0.8], [31.6, 17, 0.7, 0.7, 0.6]]) box(B.deck, x - a / 2, x + a / 2, 10.8, 10.8 + h, z - b / 2, z + b / 2);
    for (const x of [24, 27]) win(S(19.9), 60 - x, 1.7, 3.8, 1, "flat"); for (const x of [33.3, 35.6, 38.2]) win(S(21.4), 60 - x, 1.7, 3.8, 1, "flat"); win(S(21.4), 60 - 30.1, 2.9, 3.7, 0.7, "flat"); for (const z of [11, 13.4, 17, 19.4]) win(E(40.1), z, 1.7, 3.8, 1, "flat"); for (const x of [31.5, 34, 36.5]) win(N(8.6), x, 1.7, 3.8, 1, "flat");
    strip(B.door, S(21.4), 60 - 32.2, 60 - 31.1, 1.1, 4.4, 0.08); box(B.walk, 30.7, 32.9, 0, 1.1, 21.45, 23); for (let i = 0; i < 4; i++) box(B.walk, 30.7 - (i + 1) * 0.3, 30.7 - i * 0.3, 0, 0.88 - i * 0.22, 21.45, 23);
    chimney(30.9, 15.2, 1.1, 1.5, 8, 15.2); chimney(39.5, 15.1, 1, 1.5, 0, 14.5);
  }

  // ======== annex of 1914 ========
  {
    const RING = ANNEX, top = (z) => 14.6 - ((z + 16.8) * 0.8) / 24.6, WELL = [29.4, 31.1, -10.5, 2.2], rf = (z) => top(z) - 0.45, FLO = [[4.95, 6.75], [8, 9.8], [11, 12.5]];
    RING.forEach((p, i) => {
      const q = RING[(i + 1) % RING.length], f = wallOf(p, q), l = f.l, y = (a) => top(p[1] + ((q[1] - p[1]) * a) / l);
      shape(B.annex, f, [[0, 0.5], [l, 0.5], [l, y(l)], [0, y(0)]]); strip(B.terra, f, 0, l, 0, 0.5, 0.06); strip(B.terra, f, 0, l, 3.95, 4.3, 0.08);
      const c = f.at(0, y(0) + 0.05, -0.12), d = f.at(l, y(l) + 0.05, -0.12); bar("cap", c, d, 0.36, 0.14); { const s = (o, dy, w, h) => bar("terra", f.at(0, y(0) + dy, o), f.at(l, y(l) + dy, o), w, h); s(0.03, -1.05, 0.1, 0.16); }
      quad(B.annex, f.at(0, y(0), -0.25), f.at(l, y(l), -0.25), f.at(l, y(l) - 0.5, -0.25), f.at(0, y(0) - 0.5, -0.25), f.n.map((v) => -v));
      const wd = (a, w, k) => { const [s, h] = FLO[k]; rect(B.board, f, a - w / 2, a + w / 2, s, h, 0.03); strip(B.terra, f, a - w / 2 - 0.1, a + w / 2 + 0.1, s - 0.18, s, 0.12); strip(B.terra, f, a - w / 2 - 0.12, a + w / 2 + 0.12, h, h + 0.26, 0.08); };
      const dia = (a) => { const h = y(a) - 0.6; shape(B.terra, f, [[a - 0.2, h], [a, h - 0.2], [a + 0.2, h], [a, h + 0.2]], 0.05); };
      if (l < 4) { // corner doorways
        for (const k of [0, 1, 2]) wd(l / 2, 1.3, k); dia(l / 2); strip(B.door, f, l / 2 - 0.6, l / 2 + 0.6, 0.2, 2.5, 0.08); rect(B.board, f, l / 2 - 0.75, l / 2 + 0.75, 2.5, 3, 0.05); strip(B.terra, f, l / 2 - 1.05, l / 2 + 1.05, 3.05, 3.25, 0.4); for (const e of [-0.95, 0.95]) strip(B.terra, f, l / 2 + e - 0.1, l / 2 + e + 0.1, 2.3, 3.05, 0.25); rect(B.board, f, l / 2 - 0.75, l / 2 + 0.75, 3.25, 3.9, 0.05);
      } else {
        const south = i === 4, n = l > 20 ? 10 : 6; // windows in pairs
        for (let j = 0; j < n; j++) { const a = (l * (Math.floor(j / 2) + 0.5)) / (n / 2) + (j % 2 ? 1 : -1) * (l > 20 ? 1.05 : 1.15); for (const k of south ? [1, 2] : [0, 1, 2]) wd(a, 1.25, k); if (!south && j % 2) dia((l * (Math.floor(j / 2) + 0.5)) / (n / 2)); if (l > 20) { rect(B.board, f, a - 0.6, a + 0.6, 1.9, 3, 0.03); strip(B.terra, f, a - 0.7, a + 0.7, 1.72, 1.9, 0.1); } }
        if (i === 1) for (let j = 0; j < 4; j++) { const a = (l * (j + 0.5)) / 4; rect(B.black, f, a - 1.45, a + 1.45, 0.55, 2.5, 0.04); rect(B.board, f, a - 1.45, a + 1.45, 2.5, 3.9, 0.04); } // old shop windows
      }
    });
    // roof round the light court
    const pc = (pts) => slope(B.tar, pts.map(([x, z]) => [x, rf(z), z])); const [a, b, c, d] = WELL;
    pc([[20.95, -14.6], [23, -16.55], [a, -16.55], [a, 7.6], [20.95, 7.6]]); pc([[b, -16.55], [37.4, -16.55], [39.35, -14.6], [39.35, 7.6], [b, 7.6]]); pc([[a, -16.55], [b, -16.55], [b, c], [a, c]]); pc([[a, d], [b, d], [b, 7.6], [a, 7.6]]);
    for (const [p, q] of [[[a, d], [a, c]], [[b, c], [b, d]], [[a, c], [b, c]], [[b, d], [a, d]]]) { const f = wallOf(q, p); shape(B.annex, f, [[0, 0], [f.l, 0], [f.l, rf(p[1]) + 0.3], [0, rf(q[1]) + 0.3]]); bar("cap", [p[0], rf(p[1]) + 0.3, p[1]], [q[0], rf(q[1]) + 0.3, q[1]], 0.25, 0.1); if (f.l > 5) for (let j = 0; j < 5; j++) for (const [s, h] of FLO) rect(B.board, f, 1.2 + j * 2.4, 2.3 + j * 2.4, s, h, 0.03); } lid(B.yard, a, b, c, d, 0.06);
    for (let z = -15; z < 7.4; z += 1.05) for (const [x0, x1] of z > WELL[2] && z < WELL[3] ? [[21.2, 29.2], [31.3, 39.1]] : [[21.2, 39.1]]) bar("cap", [x0, rf(z) + 0.02, z], [x1, rf(z) + 0.02, z], 0.05, 0.03);
    // the fire escape on the west side
    escape(W(20.7), [[63.5, 69.5, 4.6], [63.5, 69.5, 7.7], [63.5, 69.5, 10.8]], [[69, 7.7, 65, 4.6], [64, 10.8, 68.6, 7.7]], 1.2); for (const q of [66.3, 66.8]) bar("iron", W(20.7).at(q, 10.8, 1), W(20.7).at(q, 15.6, 0.9), 0.06);
  }

  // ======== access ramp ========
  box(B.walk, 12.2, 21.4, 0, 0.55, 38.6, 40.4); box(B.walk, 19.4, 21.4, 0, 0.35, 28.5, 38.6); box(B.walk, 12.4, 14, 0, 1.1, 38.6, 41.2);
  for (const [p, q, y] of [[[12.3, 40.3], [21.3, 40.3], 0.55], [[14, 38.7], [19.5, 38.7], 0.55], [[21.3, 40.3], [21.3, 28.6], 0.4], [[19.5, 38.7], [19.5, 28.6], 0.4]]) { const n = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.5); for (const h of [0.5, 1]) bar("white", [p[0], y + h, p[1]], [q[0], y + h, q[1]], 0.06); for (let i = 0; i <= n; i++) { const x = p[0] + ((q[0] - p[0]) * i) / n, z = p[1] + ((q[1] - p[1]) * i) / n; bar("white", [x, y, z], [x, y + 1, z], 0.06); } }

  // ======== grounds ========
  const trees = [], shrubs = [];
  if (landscape) {
    cap(THREE, B.lawn, SITE, 0.02);
    const way = (pts, w, y = 0.07) => { for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]], m = (k) => { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(-(b[1] - a[1]) / l) * w / 2, ((b[0] - a[0]) / l) * w / 2]; }, a = m(i), b = m(i + 1); quad(B.walk, [p[0] + a[0], y, p[1] + a[1]], [q[0] + b[0], y, q[1] + b[1]], [q[0] - b[0], y, q[1] - b[1]], [p[0] - a[0], y, p[1] - a[1]], [0, 1, 0]); } };
    way(FRONT, 2.1); lid(B.walk, -1.2, 42.9, -20, -17.5, 0.08); lid(B.walk, 8.4, 10.8, -17.5, 0, 0.09); lid(B.walk, -10, -4.9, 20.3, 24.1, 0.09); lid(B.walk, 8, 11.2, 43.4, 58.6, 0.09); lid(B.walk, 11.2, 21.6, 40.5, 42.8, 0.09); lid(B.walk, 39.9, 42, 30.8, 58.6, 0.08); lid(B.walk, 9, 11, -23.2, -20, 0.08);
    cap(THREE, B.yard, [[22.9, 25.5], [26, 23.4], [30.5, 23.2], [36, 25.4], [43.4, 27.6], [42, 31], [23.2, 31.3]], 0.06);
    // low limestone walls, and the gate piers
    const low = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]]; bar("base", [p[0], 0.25, p[1]], [q[0], 0.25, q[1]], 0.5, 0.5); bar("stone", [p[0], 0.54, p[1]], [q[0], 0.54, q[1]], 0.62, 0.1); } };
    low([[11.8, -17.1], [20.6, -17.1]]); low([[7.4, -17.1], [0, -17.1], [-5, -16], [-9, -13.5], [-11.9, -9.5]]); low([[-10.9, 1.5], [-9.2, 8.6], [-7.7, 16], [-7.4, 19.4]]); low([[-7.4, 25], [-7.7, 32], [-9.5, 41], [-9.3, 47], [-6.5, 54], [-3.6, 58.2], [7, 58.2]]); low([[12.2, 58.2], [39.5, 58.2], [39.5, 31.2]]);
    for (const [x, z] of [[7.8, -17.1], [11.4, -17.1], [-7.5, 19.9], [-7.5, 24.5], [7.4, 58.2], [11.8, 58.2]]) { box(B.base, x - 0.42, x + 0.42, 0, 0.85, z - 0.42, z + 0.42); box(B.stone, x - 0.48, x + 0.48, 0.85, 0.97, z - 0.48, z + 0.48); const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]], k = (i, r, y) => [x + P[i % 4][0] * r, y, z + P[i % 4][1] * r]; for (let i = 0; i < 4; i++) slope(B.stone, [k(i, 0.42, 0.97), k(i + 1, 0.42, 0.97), k(i + 1, 0.2, 1.4), k(i, 0.2, 1.4)]); lid(B.stone, x - 0.2, x + 0.2, z - 0.2, z + 0.2, 1.4); }
    for (const t of [[-15, -12, 13], [-6, -9.5, 14], [-10.5, 1, 11], [2.5, -21.6, 12], [-12.5, 36, 13], [-5, 47, 20], [-12, 52, 15], [42.4, 24.5, 12], [43.2, 33, 10]]) trees.push(t);
    for (const s of [[1, -5, 2.2], [10.9, -2.3, 2.4], [14.7, 45.3, 1.3], [19, 47, 1], [21.5, 47.2, 1], [20, 50, 1.1], [24, 52.8, 1], [30.5, 46.6, 1.1], [34.2, 46.2, 1.1], [34, 52, 1.2], [31, 55, 1.1], [34, 55.6, 1], [25, 44.5, 1.4], [4.5, 43.3, 1], [-6, 29, 0.9]]) shrubs.push(s);
  }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "hotel-florence"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `htfl-${name}`; im.castShadow = im.receiveShadow = true;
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
  inst("shrubs", new THREE.IcosahedronGeometry(0.5, 1), M.plant, shrubs, ([u, w, r], m, i) => m.compose(pos.set(u, r * 0.45, w), q0.setFromAxisAngle(up, i), sc.set(r * 1.15, r, r * 1.15)), (_, i) => col.set(i % 3 ? "#56703c" : "#68803f"));

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the grounds as drawn, and the hotel with its porch, the rear wing and the annex.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
export function hotelFlorenceSite(origin = HOTEL_FLORENCE_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function hotelFlorenceBuildingFootprints(origin = HOTEL_FLORENCE_CENTRE) {
  return [HOTEL, REAR, ANNEX].map((r) => place(r, shift(origin)));
}
