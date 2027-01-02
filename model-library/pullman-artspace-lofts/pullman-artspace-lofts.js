/*
Pullman Artspace Lofts, 11127-11149 S. Langley Ave., Pullman, Chicago: 38 homes for artists, by Stantec for Artspace, Chicago
Neighborhood Initiatives and PullmanArts, opened in 2021. Two three-story brick block houses of the 1880s, restored, at the north
and south ends, and a new three-story building between them. Made for Chicago Cityscape's Real-Time Development Map; standalone,
not in the film.

Drawn: the block houses' stepped parapets, piers, slate-look mansards with wide dormers, arched sash windows, dark brick courses,
basement windows and wooden porches; the new building's four brick bays and the mansards between them, its arched entrance, stoops,
rear oriels and roof machinery; and (option `landscape`) the lawns, walks and trees up to the curbs.

NOT DRAWN: the parking lot behind, signs, lamps, the streets.

Coordinates: local metres about PULLMAN_ARTSPACE_LOFTS_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 0.65
degrees with the buildings. y = 0 is 179.75 m NAVD88, the lawn on Langley; the ground behind is 0.4 m higher and drawn flat.

MEASURED (Cook County LiDAR, spring 2022, Illinois State Geological Survey's 2022 surface model)
  - North block house: u 15.6 to 39.9, w 6.7 to 17.0; roof 11.0, piers 12.1 m. South: u 15.8 to 40.1, w 83.7 to 94.1; the same heights.
  - New building: u 16.55 to 35.0 and w 23.0 to 77.6; roof 11.45, parapets 11.8, lift house 13.0 m. Porch decks 1.3 and 1.5 m.
FROM THE PLANS (Artspace's leasing plans): bays, oriels, stoops, notches, doors, and where each window is on the ground floors.
FROM PHOTOS (Artspace's, all rights reserved, for reference only): the south block house's south and west sides; the new building's
  west front; colours and materials.
FROM THE AERIALS (Cook County, 2021 to 2025): roofs, machinery, walks, trees.
ASSUMED: the north block house is taken to match the south one; the upper windows of every north and east side; the new building's
  rear openings in detail; the block houses' east ends, like their west ends.

Tier M: 17,519 triangles, 21 materials. Options: `landscape` (on).
 */
export const PULLMAN_ARTSPACE_LOFTS_CENTRE = [-87.606, 41.692];
export const PULLMAN_ARTSPACE_LOFTS_BBOX = [-87.605931, 41.691062, -87.605489, 41.692000];

const [LON0, LAT0] = PULLMAN_ARTSPACE_LOFTS_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (0.65 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outlines at the ground, [u, w]
const NORTH = [[15.6, 6.7], [39.9, 6.7], [39.9, 17.05], [15.6, 17.05]];
const SOUTH = [[15.8, 83.7], [40.1, 83.7], [40.1, 94.05], [15.8, 94.05]];
const NEW = [[17.25, 23], [35, 23], [35, 77.6], [17.25, 77.6], [17.25, 73.2], [16.55, 73.2], [16.55, 65.26], [17.25, 65.26], [17.25, 61], [16.55, 61], [16.55, 53.1], [17.25, 53.1], [17.25, 47.6], [16.55, 47.6], [16.55, 39.63], [17.25, 39.63], [17.25, 35.1], [16.55, 35.1], [16.55, 27.43], [17.25, 27.43]];
// the ground as drawn: to the curbs of Langley Ave. and 112th St., and to the parking lot behind, which is not drawn
const SITE = [[5.7, 0.5], [41.3, 0.5], [41.3, 22], [37.8, 22], [37.8, 79], [41.3, 82.5], [41.3, 104.3], [5.7, 104.3]];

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

export function buildPullmanArtspaceLofts({ THREE, origin = PULLMAN_ARTSPACE_LOFTS_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `pal-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // brick: one repeat = 4 x 4 m
  const bricks = (base, other) => canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(5); g.fillStyle = base; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = other[Math.floor(r() * other.length)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  const shingles = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(9); g.fillStyle = "#2f3236"; g.fillRect(0, 0, w, h); for (let j = 0; j < 18; j++) for (let i = 0; i < 16; i++) { g.fillStyle = ["#4a4d52", "#53565b", "#44474b", "#5a5c60"][Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 16 + 1, (j * h) / 18 + 1, w / 16 - 2, h / 18 - 3); } });
  // windows: red-framed sashes in the block houses, bronze casements with a row of small panes above in the new building
  const sashes = (frame, glass, rows) => canvas(THREE, 128, 256, (g, w, h) => { g.fillStyle = frame; g.fillRect(0, 0, w, h); g.fillStyle = glass; if (rows) { for (const y of [0, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.fillRect(10 + i * 37, 10 + y * 122 + j * 57, 34, 54); } else { for (let i = 0; i < 4; i++) g.fillRect(10 + i * 27.5, 10, 24, 44); g.fillRect(10, 62, w - 20, h - 72); g.fillStyle = "#9db2bc"; g.fillRect(14, 70, 40, 90); } });
  const rails = canvas(THREE, 256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#5d5c49"; for (let i = 0; i < 10; i++) g.fillRect((i * w) / 10 + 8, 0, 9, h); g.fillRect(0, 0, w, 14); g.fillRect(0, h - 12, w, 12); });
  const M = {
    old: mat("old-brick", 0xffffff, { map: bricks("#b7a488", ["#c9a67c", "#b98f68", "#d2b58a", "#a98162", "#c49a78", "#94745c"]) }),
    brick: mat("new-brick", 0xffffff, { map: bricks("#c4a084", ["#cf8a62", "#c8805a", "#d6946c", "#c07a56"]) }),
    roof: mat("shingles", 0xffffff, { map: shingles }),
    dark: mat("dark-brick-courses", 0x3f3c3e),
    grey: mat("grey-brick-courses", 0x8a8078),
    stone: mat("limestone", 0xcfc4ac),
    sash: mat("red-sashes", 0xffffff, { map: sashes("#6e2b27", "#3b4750", true), roughness: 0.5 }),
    win: mat("bronze-windows", 0xffffff, { map: sashes("#3a352f", "#8199a6", false), roughness: 0.5 }),
    glass: mat("entry-glass", 0x42505a, { roughness: 0.5 }),
    green: mat("green-trim", 0x6a6c4c),
    olive: mat("porch-wood", 0x5d5c49),
    lattice: mat("porch-lattice", 0x3d3c32),
    rail: mat("porch-railing", 0xffffff, { map: rails, alphaTest: 0.5, side: THREE.DoubleSide }),
    red: mat("red-doors", 0x6f2a28),
    bronze: mat("bronze-frames", 0x3a352f),
    white: mat("white-roof", 0xd9dad6),
    ac: mat("roof-units", 0xa3a6a6),
    walk: mat("concrete", 0xcfcbc0, { roughness: 1 }),
    lawn: mat("lawn", 0x7d8f55, { roughness: 1 }),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { green: [], olive: [], old: [], bronze: [], white: [] }; // straight members: [from, to, width, depth]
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

  const pane = (s, f, a, w, y0, y1, o) => { const n = s === B.win && w > 1.5 ? 3 : 1; quad(s, f.at(a - w / 2, y0, o), f.at(a + w / 2, y0, o), f.at(a + w / 2, y1, o), f.at(a - w / 2, y1, o), f.n, [[0, 0], [n, 0], [n, 1], [0, 1]]); };
  // a brick wall standing up as a parapet: outline [[a, y]...] counted round, `deep` thick, stone on its level tops above `from`
  const slab = (s, f, pts, deep, from, cop = B.stone) => {
    const way = Math.sign(pts.reduce((t, [a, y], i) => { const [b, z] = pts[(i + 1) % pts.length]; return t + a * z - b * y; }, 0));
    shape(s, f, pts); shape(s, { n: f.n.map((v) => -v), at: (a, y, o = 0) => f.at(a, y, -deep - o) }, pts);
    for (let i = 0; i < pts.length; i++) { const [a, y] = pts[i], [b, z] = pts[(i + 1) % pts.length]; if (y < from && z < from) continue; const d = f.at(1, 0), e = f.at(0, 0), side = [d[0] - e[0], 0, d[2] - e[2]];
      if (a === b) quad(s, f.at(a, Math.max(from, Math.min(y, z))), f.at(a, Math.max(y, z)), f.at(a, Math.max(y, z), -deep), f.at(a, Math.max(from, Math.min(y, z)), -deep), side.map((v) => v * way * (z > y ? 1 : -1)));
      else { const q0 = Math.min(a, b), q1 = Math.max(a, b), P = (q, h, o) => f.at(q, h, o); for (const [o, n] of [[0.06, f.n], [-deep - 0.04, f.n.map((v) => -v)]]) quad(cop, P(q0, y, o), P(q1, y, o), P(q1, y + 0.12, o), P(q0, y + 0.12, o), n); quad(cop, P(q0, y + 0.12, 0.06), P(q1, y + 0.12, 0.06), P(q1, y + 0.12, -deep - 0.04), P(q0, y + 0.12, -deep - 0.04), [0, 1, 0]); for (const [q, k] of [[q0, -1], [q1, 1]]) quad(cop, P(q, y, 0.06), P(q, y + 0.12, 0.06), P(q, y + 0.12, -deep - 0.04), P(q, y, -deep - 0.04), side.map((v) => v * k)); }
    }
  };
  // a steep roof round a rectangle from y0 to y1, `d` in
  const mansard = (u0, u1, w0, w1, y0, y1, d) => { const k = (e, y) => [[u0 + e, y, w0 + e], [u1 - e, y, w0 + e], [u1 - e, y, w1 - e], [u0 + e, y, w1 - e]], a = k(0, y0), b = k(d, y1); for (let i = 0; i < 4; i++) slope(B.roof, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]]); };
  // a flat-topped dormer with a green frame: n windows
  const dormer = (f, a, w, y0, y1, deep, o, s, n, ww) => {
    const g = { n: f.n, at: (q, y, e = 0) => f.at(q, y, e + o) }, side = (k) => { const d = f.at(1, 0), e = f.at(0, 0); return [(d[0] - e[0]) * k, 0, (d[2] - e[2]) * k]; };
    rect(B.green, g, a - w / 2, a + w / 2, y0, y1); for (const k of [-1, 1]) quad(B.green, g.at(a + (k * w) / 2, y0), g.at(a + (k * w) / 2, y1), g.at(a + (k * w) / 2, y1, -deep), g.at(a + (k * w) / 2, y0, -deep), side(k));
    strip(B.green, g, a - w / 2 - 0.15, a + w / 2 + 0.15, y1 - 0.05, y1 + 0.16, 0.2); { const P = (q, e) => g.at(q, y1 + 0.18, e); quad(B.roof, P(a - w / 2 - 0.15, 0.2), P(a + w / 2 + 0.15, 0.2), P(a + w / 2 + 0.15, -deep), P(a - w / 2 - 0.15, -deep), [0, 1, 0]); }
    for (let i = 0; i < n; i++) pane(s, g, a + (i - (n - 1) / 2) * (ww + 0.1), ww, y0 + 0.2, y1 - 0.2, 0.04);
  };
  const rail = (p, q, y) => { const f = wallOf(p, q), n = f.l / 1.6; for (const y1 of [y]) quad(B.rail, f.at(0, y1 + 0.08), f.at(f.l, y1 + 0.08), f.at(f.l, y1 + 1), f.at(0, y1 + 1), f.n, [[0, 0], [n, 0], [n, 1], [0, 1]]); };
  const post = (u, w, y0, y1) => bar("olive", [u, y0, w], [u, y1, w], 0.16);
  // stairs down from a deck along direction (du, dw): centre of the top edge, half width, deck height
  const stairs = (c, du, dw, hw, y, n = 7) => {
    const run = 0.3, P = (t, s) => [c[0] + du * t - dw * s, c[1] + dw * t + du * s]; for (let i = 0; i < n; i++) { const a = P(i * run, -hw), b = P((i + 1) * run, hw), h = y - ((i + 1) * y) / (n + 1); box(B.olive, Math.min(a[0], b[0]), Math.max(a[0], b[0]), h - 0.14, h, Math.min(a[1], b[1]), Math.max(a[1], b[1]), B.olive, true); }
    for (const s of [-hw, hw]) { const a = P(0, s), b = P(n * run, s); for (const [h, w] of [[1, 0.1], [0.3, 0.07], [-0.12, 0.2]]) bar("olive", [a[0], y + h, a[1]], [b[0], h + 0.1, b[1]], 0.08, w); for (let t = 0.3; t < n * run; t += 0.22) { const q = P(t, s), h = y + ((0.1 - y) * t) / (n * run); bar("olive", [q[0], h + 0.3, q[1]], [q[0], h + 1, q[1]], 0.04); } post(a[0], a[1], 0, y + 1.15); post(b[0], b[1], 0, 1.25); }
  };
  const deck = (u0, u1, w0, w1, y) => { box(B.olive, u0, u1, y - 0.2, y, w0, w1, B.olive, true); box(B.lattice, u0 + 0.06, u1 - 0.06, 0, y - 0.2, w0 + 0.06, w1 - 0.06); };

  // ======== the two block houses ========
  // windows of the 1880s: a red sash under a segmental arch, the arch's head filled with green
  const arched = (f, a, y0, y1, w = 0.92, o = 0) => {
    const g = { n: f.n, at: (q, y, e = 0) => f.at(q, y, e + o) }, top = (t) => 0.26 * (1 - t * t), up = [], lo = []; for (let i = 0; i <= 4; i++) { const t = -1 + i / 2; lo.push([a + (w / 2) * t, y1 + 0.02 + top(t)]); up.push([a + (w / 2 + 0.16) * t, y1 + 0.14 + top(t)]); }
    pane(B.sash, g, a, w, y0, y1, 0.07); shape(B.green, g, [[a - w / 2, y1], [a + w / 2, y1], ...[...lo].reverse()], 0.07); shape(B.dark, g, [...lo, ...up.reverse()], 0.06); strip(B.stone, g, a - w / 2 - 0.08, a + w / 2 + 0.08, y0 - 0.14, y0, 0.12);
  };
  const F1 = [1.95, 3.75], F2 = [5.05, 6.85], F3 = [8.35, 9.95], EAVE = 8.2, L = 24.3, D = 10.35;
  const house = (u0, w0, south) => {
    const u1 = u0 + L, w1 = w0 + D, N = wallOf([u0, w0], [u1, w0]), So = wallOf([u1, w1], [u0, w1]), E = wallOf([u1, w0], [u1, w1]), W = wallOf([u0, w1], [u0, w0]), both = (q) => [q, L - q];
    const half = [[4.95, EAVE], [4.95, 9.2], [5.35, 9.2], [5.35, 10.05], [5.75, 10.05], [5.75, 10.9], [6.95, 10.9], [6.95, 12.1], [7.85, 12.1], [7.85, 11.45]], mir = (h, l) => [...h, ...h.map(([a, y]) => [l - a, y]).reverse()];
    for (const f of [N, So]) {
      const front = (f === So) === south; slab(B.old, f, [[0, 0], [0, EAVE], ...mir(half, L), [L, EAVE], [L, 0]], 0.9, EAVE + 0.01);
      for (const y of [1.3, 3.55, 4.75, 6.65]) strip(B.dark, f, 0, L, y, y + 0.1, 0.03);
      for (const a of [0, 1]) { const q = a ? L - 4.95 : 0; strip(B.green, f, q - (a ? 0 : 0.2), q + 4.95 + (a ? 0.2 : 0), EAVE - 0.28, EAVE, 0.22); dormer(f, a ? L - 2.6 : 2.6, 2.5, EAVE + 0.15, 10.55, 1, -0.05, B.sash, 2, 1); bar("green", f.at(a ? L - 0.15 : 0.15, 0, 0.1), f.at(a ? L - 0.15 : 0.15, EAVE, 0.1), 0.11); }
      for (const q of both(7.4)) { strip(B.old, f, q - 0.4, q + 0.4, 4.3, 11.7, 0.16); strip(B.old, f, q - 0.28, q + 0.28, 7.4, 11.3, 0.28); }
      for (let a = 8.2; a < L - 8; a += 0.42) bar("old", f.at(a, 10.35, 0.07), f.at(a, 11.05, 0.07), 0.14, 0.2); strip(B.old, f, 7.85, L - 7.85, 11.05, 11.4, 0.15);
      for (const a of [1.1, 3.6, 6.05, 8.75].flatMap(both)) { if (front || a < 8 || a > L - 8) arched(f, a, ...F1); arched(f, a, ...F2); pane(B.sash, f, a, 0.8, 0.3, 0.95, 0.05); }
      for (const a of both(10.75)) { arched(f, a, ...F2); if (!front) arched(f, a, ...F1, 0.7); }
      for (const a of [6.05, 8.75, 10.75].flatMap(both)) { pane(B.sash, f, a, 0.88, ...F3, 0.07); strip(B.stone, f, a - 0.52, a + 0.52, F3[0] - 0.14, F3[0], 0.12); }
      const P = (a, o) => { const p = f.at(a, 0, o); return [p[0], p[2]]; }, sq = (a0, a1, o0, o1, y) => { const p = P(a0, o0), q = P(a1, o1); deck(Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[1], q[1]), y); }, out = f.n;
      const door = (a) => { rect(B.red, f, a - 0.48, a + 0.48, 1.4, 3.45, 0.08); rect(B.glass, f, a - 0.48, a + 0.48, 3.5, 3.85, 0.08); strip(B.dark, f, a - 0.65, a + 0.65, 3.9, 4.02, 0.06); rect(B.glass, f, a - 0.25, a + 0.25, 2.4, 3.2, 0.1); };
      if (front) { const y = 1.38; for (const a of both(10.9)) door(a); sq(L / 2 - 2.5, L / 2 + 2.5, 0.02, 2.1, y); stairs(P(L / 2, 2.1), out[0], out[2], 1.8, y); bar("olive", f.at(L / 2, y + 1, 2.1), f.at(L / 2, 1.1, 4.2), 0.08, 0.1); for (const k of [-1, 1]) { rail(P(L / 2 + k * 2.5, 0), P(L / 2 + k * 2.5, 2.1), y); rail(P(L / 2 + k * 2.5, 2.1), P(L / 2 + k * 1.8, 2.1), y); post(...P(L / 2 + k * 2.45, 2.05), 0, y + 1.15); } }
      else for (const k of [-1, 1]) { const y = 1.45, c = L / 2 + k * 3.55; door(c); sq(c - 1.05, c + 1.05, 0.02, 2.7, y); const e = c + k * 1.05, d = f.at(1, 0), b = f.at(0, 0), s = k * (d[0] - b[0]); stairs(P(e, 1.85), s, 0, 0.75, y, 6); rail(P(c - 1.05, 2.7), P(c + 1.05, 2.7), y); rail(P(c - k * 1.05, 0), P(c - k * 1.05, 2.7), y); rail(P(e, 0), P(e, 1.05), y); for (const q of [-1, 1]) post(...P(c + q * 1, 2.65), 0, y + 1.15); }
    }
    const end = [[3.2, EAVE], [3.2, 9.2], [3.6, 9.2], [3.6, 10.05], [4, 10.05], [4, 10.9], [4.75, 10.9], [4.75, 12]];
    for (const f of [W, E]) {
      slab(B.old, f, [[0, 0], [0, EAVE], ...mir(end, D), [D, EAVE], [D, 0]], 0.9, EAVE + 0.01); for (const y of [1.3, 3.55, 4.75, 6.65]) strip(B.dark, f, 0, D, y, y + 0.1, 0.03); strip(B.old, f, D / 2 - 0.3, D / 2 + 0.3, 4.3, 11.6, 0.16);
      for (const q of [0, D - 3.2]) strip(B.green, f, q - (q ? 0 : 0.2), q + 3.2 + (q ? 0.2 : 0), EAVE - 0.28, EAVE, 0.22);
      for (const a of [1.55, D / 2 - 0.75, D / 2 + 0.75, D - 1.55]) { const w = Math.abs(a - D / 2) < 1 ? 0.7 : 0.92; arched(f, a, ...F1, w); arched(f, a, ...F2, w); if (w < 0.8) { pane(B.sash, f, a, 0.65, ...F3, 0.07); strip(B.stone, f, a - 0.4, a + 0.4, F3[0] - 0.14, F3[0], 0.12); } }
    }
    mansard(u0, u1, w0, w1, EAVE, 10.95, 0.88); lid(B.white, u0 + 0.86, u1 - 0.86, w0 + 0.86, w1 - 0.86, 10.97); box(B.ac, (u0 + u1) / 2 - 0.15, (u0 + u1) / 2 + 0.15, 10.97, 11.25, w0 + 0.95, w1 - 0.95); // the party wall
    for (const k of [4, 20.2]) box(B.ac, u0 + k - 0.5, u0 + k + 0.5, 10.97, 11.5, w0 + 4.8, w0 + 5.3);
  };
  house(15.6, 6.7, false); house(15.8, 83.7, true);

  // ======== the new building ========
  {
    const X0 = 16.55, XR = 17.25, X1 = 35, Z0 = 23, Z1 = 77.6, TOP = 11.75, EV = 7.95, RF = 11.45, BAYS = [[27.43, 35.1], [39.63, 47.6], [53.1, 61], [65.26, 73.2]], ROWS = [[1.8, 3.7], [5.05, 6.95], [8.2, 10.1]];
    const Wr = wallOf([XR, Z1], [XR, Z0]), at = (w) => Z1 - w, Ea = wallOf([X1, Z0], [X1, Z1]), er = (w) => w - Z0, No = wallOf([XR, Z0], [X1, Z0]), So = wallOf([X1, Z1], [XR, Z1]);
    const one = (f, a, w, r, s = B.win) => { pane(s, f, a, w, ...ROWS[r], 0.06); strip(B.stone, f, a - w / 2 - 0.05, a + w / 2 + 0.05, ROWS[r][0] - 0.1, ROWS[r][0], 0.09); strip(B.grey, f, a - w / 2 - 0.12, a + w / 2 + 0.12, ROWS[r][1] + 0.2, ROWS[r][1] + 0.3, 0.02); };
    const courses = (f, a0, a1, top) => { for (const y of [1.45, 4.75, 7.72]) if (y < top) strip(B.grey, f, a0, a1, y, y + 0.08, 0.02); };
    // west front: brick bays
    for (const [w0, w1] of BAYS) {
      const f = wallOf([X0, w1], [X0, w0]); slab(B.brick, f, [[0, 0], [f.l, 0], [f.l, TOP], [0, TOP]], 1.65, EV, B.bronze); courses(f, 0, f.l, TOP); for (const [p, q] of [[[X0, w0], [XR, w0]], [[XR, w1], [X0, w1]]]) rect(B.brick, wallOf(p, q), 0, XR - X0, 0, EV);
      const c = [0.155, 0.38, 0.61, 0.835].map((q) => q * f.l); for (const r of [1, 2]) for (const a of c) one(f, a, 0.93, r); one(f, c[0], 0.93, 0); one(f, c[3], 0.93, 0);
      const m = (w0 + w1) / 2; for (const a of [c[1], c[2]]) { rect(B.bronze, f, a - 0.5, a + 0.5, 1.35, 3.7, 0.05); rect(B.glass, f, a - 0.36, a + 0.36, 1.6, 2.95, 0.08); rect(B.glass, f, a - 0.4, a + 0.4, 3.1, 3.6, 0.08); }
      const y = 1.32; deck(X0 - 1.95, X0 - 0.02, m - 1.95, m + 1.95, y); stairs([X0 - 1.95, m], -1, 0, 1.2, y); for (const k of [-1, 1]) { rail([X0, m + k * 1.95], [X0 - 1.95, m + k * 1.95], y); rail([X0 - 1.95, m + k * 1.95], [X0 - 1.95, m + k * 1.2], y); post(X0 - 1.9, m + k * 1.9, 0, y + 1.15); }
      for (const w of [w0 - 0.1, w1 + 0.1]) bar("green", [XR - 0.1, 0, w], [XR - 0.1, EV, w], 0.11);
    }
    // between them: brick below, a steep roof with a wide dormer above
    const gaps = [[Z0, BAYS[0][0]], [BAYS[0][1], BAYS[1][0]], [BAYS[1][1], BAYS[2][0]], [BAYS[2][1], BAYS[3][0]], [BAYS[3][1], Z1]];
    gaps.forEach(([w0, w1], i) => {
      const a0 = at(w1), a1 = at(w0), m = (a0 + a1) / 2, ww = i === 2 ? 2.4 : 1.8; rect(B.brick, Wr, a0, a1, 0, EV); courses(Wr, a0, a1, EV - 0.3); strip(B.green, Wr, a0 - (i === 4 ? 0.2 : 0), a1 + (i ? 0 : 0.2), EV - 0.25, EV, 0.2);
      one(Wr, m, ww, 1); if (i !== 2) one(Wr, m, ww, 0); dormer(Wr, m, ww + 0.85, EV + 0.05, 10.45, 1, -0.05, B.win, 1, ww);
      if (i === 1 || i === 2 || i === 3) slope(B.roof, [[XR, EV, w0], [XR, EV, w1], [XR + 0.95, RF + 0.1, w1], [XR + 0.95, RF + 0.1, w0]]);
    });
    { // the arched entrance
      const c = at(50.35), R = 1.2, arc = (r, y = 2.2) => Array.from({ length: 13 }, (_, i) => [c + r * Math.cos((Math.PI * i) / 12), y + r * Math.sin((Math.PI * i) / 12)]), ring = [...arc(R + 0.3), ...arc(R).reverse()];
      shape(B.grey, Wr, ring, 0.05); shape(B.glass, Wr, [[c - R, 0.05], [c + R, 0.05], ...arc(R)], 0.05); for (const q of [-R, -0.45, 0.45, R]) bar("bronze", Wr.at(c + q, 0, 0.08), Wr.at(c + q, 2.2, 0.08), 0.1); for (const q of [-0.45, 0.45]) bar("bronze", Wr.at(c + q, 2.2, 0.08), Wr.at(c + q, 3.3, 0.08), 0.06); bar("bronze", Wr.at(c - R, 2.2, 0.08), Wr.at(c + R, 2.2, 0.08), 0.12); for (const q of [-1.75, 1.75]) bar("white", Wr.at(c + q, 2.3, 0.12), Wr.at(c + q, 2.55, 0.12), 0.22);
    }
    // ends: the steep roof turns the corner, then brick, with a notch at the corridor
    const NU = [25.1, 26.9], TU = 22.4;
    for (const [f, north] of [[No, true], [So, false]]) {
      const a = (u) => (north ? u - XR : X1 - u), span = (u0, u1) => [Math.min(a(u0), a(u1)), Math.max(a(u0), a(u1))], z = north ? Z0 : Z1, s = north ? 1 : -1;
      const [p, q] = span(XR, TU); rect(B.brick, f, p, q, 0, EV); strip(B.green, f, p - (north ? 0.2 : 0), q + (north ? 0 : 0.2), EV - 0.25, EV, 0.2); dormer(f, a(19.9), 2.5, EV + 0.05, 10.45, 1, -0.05, B.win, 1, 1.7);
      for (const [u0, u1] of [[TU, NU[0]], [NU[1], X1]]) { const [b, c] = span(u0, u1); slab(B.brick, f, [[b, 0], [c, 0], [c, TOP], [b, TOP]], 0.95, EV, B.bronze); courses(f, b, c, TOP); } courses(f, p, q, EV - 0.3);
      { const g = { n: f.n, at: (b, y, o = 0) => f.at(b, y, o - 0.75) }, [b, c] = span(...NU); slab(B.brick, g, [[b, 0], [c, 0], [c, TOP - 0.15], [b, TOP - 0.15]], 0.3, RF, B.bronze); for (const r of [1, 2]) one(g, (b + c) / 2, 1.1, r); rect(B.bronze, g, (b + c) / 2 - 0.55, (b + c) / 2 + 0.55, 0.3, 2.6, 0.05); rect(B.glass, g, (b + c) / 2 - 0.4, (b + c) / 2 + 0.4, 0.5, 2.4, 0.07); for (const [u, k] of [[NU[0], 1], [NU[1], -1]]) quad(B.brick, [u, 0, z], [u, TOP, z], [u, TOP, z + s * 0.75], [u, 0, z + s * 0.75], [k, 0, 0]); }
      for (const r of [0, 1]) one(f, a(19.9), 0.95, r); for (const r of [0, 1, 2]) one(f, a(31.8), 0.95, r);
      const A = [XR, EV, z], C = [TU, EV, z], I = XR + 0.95, zi = z + s * 0.95, end = north ? BAYS[0][0] : BAYS[3][1]; slope(B.roof, [A, C, [TU, RF + 0.1, zi], [I, RF + 0.1, zi]]); slope(B.roof, [A, [I, RF + 0.1, zi], [I, RF + 0.1, end], [XR, EV, end]]);
    }
    // east side: oriels hang from the second floor
    slab(B.brick, Ea, [[0, 0], [Ea.l, 0], [Ea.l, TOP], [0, TOP]], 0.3, RF, B.bronze); courses(Ea, 0, Ea.l, TOP);
    const OR = [[27.1, 30.6], [35.3, 38.8], [44.5, 47.95], [52.65, 56.1], [61.8, 65.25], [70, 73.5]];
    for (const [w0, w1] of OR) { const f = wallOf([X1 + 0.75, w0], [X1 + 0.75, w1]); box(B.brick, X1, X1 + 0.75, 4.35, TOP, w0, w1, B.bronze, true); strip(B.grey, f, 0, f.l, 7.72, 7.82, 0.02); for (const r of [1, 2]) one(f, f.l / 2, 2.4, r); }
    for (const w of [25, 32.9, 41.6, 50.3, 58.9, 67.6, 75.6]) for (const r of [1, 2]) one(Ea, er(w), 0.95, r);
    for (const w of [25, 29, 36, 39.5, 45.5, 49, 71.5, 75.6]) one(Ea, er(w), 1.1, 0);
    for (const [w, d] of [[32.8, 1], [55, 1.9], [68.9, 1]]) { rect(B.bronze, Ea, er(w) - d / 2, er(w) + d / 2, 0.35, 2.7, 0.05); } rect(B.ac, Ea, er(57.7), er(60.5), 0.35, 3.1, 0.05);
    // roof
    lid(B.white, XR + 0.9, X1 - 0.28, Z0 + 0.9, Z1 - 0.9, RF); for (const z of [[Z0 + 0.28, Z0 + 0.9], [Z1 - 0.9, Z1 - 0.28]]) lid(B.white, NU[1], X1 - 0.28, ...z, RF); box(B.white, 21.9, 25.5, RF, 13, 50, 53.6);
    for (const w of [32.6, 35.7, 38.3, 41.5, 44.8, 48.6, 57.1, 61.7, 67.2, 70.5]) { for (const u of [29, 30.5, 32]) box(B.ac, u - 0.4, u + 0.4, RF + 0.12, RF + 0.85, w - 0.35, w + 0.35); bar("bronze", [28.4, RF + 0.08, w], [32.6, RF + 0.08, w], 0.1); }
    for (const [u, w] of [[26.2, 30.3], [26.2, 43.3], [26.2, 56.4], [26.2, 65.3]]) box(B.ac, u - 0.4, u + 0.4, RF, RF + 0.45, w - 0.4, w + 0.4);
  }

  // ======== grounds ========
  const trees = [], shrubs = [];
  if (landscape) {
    cap(THREE, B.lawn, SITE, 0.02);
    const Y = 0.07; lid(B.walk, 9.45, 11.3, 0.5, 104.3, Y); lid(B.walk, 11.3, 41.3, 100.4, 102.4, Y); lid(B.walk, 11.3, 41.3, 19.9, 22, Y); lid(B.walk, 11.3, 37.8, 79, 80.9, Y); lid(B.walk, 26.4, 29.2, 0.5, 2.6, Y); lid(B.walk, 26.2, 29.7, 98.2, 100.4, Y); lid(B.walk, 11.3, 17.2, 49.1, 51.6, Y); lid(B.walk, 36, 37.8, 22, 79, Y);
    for (const m of [31.27, 43.62, 57.05, 69.23]) lid(B.walk, 11.3, 12.6, m - 1.4, m + 1.4, Y); for (const m of [43.6, 57]) lid(B.walk, 6.3, 9.45, m - 1, m + 1, Y);
    for (const t of [[6.9, 6, 14], [7.3, 15.3, 14], [11.9, 80.2, 15.5], [7.5, 97.6, 13], [8.1, 28.6, 4.6], [8.1, 36, 4.6], [8.1, 45.2, 4.6], [8.1, 54.8, 4.6], [8.1, 63.2, 4.6], [8.1, 71.3, 4.6], [14.5, 103.3, 4], [22, 103.3, 4], [30, 103.3, 4], [38, 103.3, 4], [17.5, 96.5, 3.6], [39.6, 21, 4]]) trees.push(t);
    const r = seeded(11); for (const [u0, u1, w0, w1, n] of [[16.5, 25, 94.7, 95.5, 10], [31, 39.5, 94.7, 95.5, 10], [14.6, 15.4, 84.5, 93.5, 9], [14.4, 15.2, 7.5, 16.5, 8], [16, 25, 5.6, 6.3, 9], [30.5, 39.5, 5.6, 6.3, 9], ...[[23.5, 28.6], [34, 41], [46.2, 48.8], [51.9, 54.6], [59.6, 66.6], [72, 77]].map(([a, b]) => [15.3, 16.1, a, b, Math.round(b - a)])]) for (let i = 0; i < n; i++) shrubs.push([u0 + (u1 - u0) * (u1 - u0 > w1 - w0 ? (i + 0.5) / n : r()), w0 + (w1 - w0) * (u1 - u0 > w1 - w0 ? r() : (i + 0.5) / n), 0.6 + r() * 0.4]);
  }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "pullman-artspace-lofts"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `pal-${name}`; im.castShadow = im.receiveShadow = true;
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
  inst("shrubs", new THREE.IcosahedronGeometry(0.5, 0), M.plant, shrubs, ([u, w, r], m, i) => m.compose(pos.set(u, r * 0.4, w), q0.setFromAxisAngle(up, i), sc.set(r * 1.2, r, r * 1.2)), (_, i) => col.set(i % 3 ? "#56703c" : "#7d8f4a"));

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the grounds as drawn, and the three buildings.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
export function pullmanArtspaceLoftsSite(origin = PULLMAN_ARTSPACE_LOFTS_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function pullmanArtspaceLoftsBuildingFootprints(origin = PULLMAN_ARTSPACE_LOFTS_CENTRE) {
  return [NORTH, NEW, SOUTH].map((r) => place(r, shift(origin)));
}
