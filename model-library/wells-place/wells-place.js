/*
Wells Place, 837-839 S. Wells St., Chicago: 84 apartments in two four-story blocks joined in the middle, opened about 2017.
Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the red and tan brick walls with pale bands, the cream walls of the recessed balconies, windows, the two courts at the middle, the
roof decks with their walks, light wells and condensers, the stair and lift houses; and (option `landscape`) the sidewalks and trees.

Coordinates: local metres about WELLS_PLACE_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.45 degrees with the
building. y = 0 is the sidewalk, about 180.5 m NAVD88.

MEASURED (2022 LiDAR, 2025 Cook County aerial): walls, courts, balcony recesses, roof 15.2 m, lift house 19.3 m; the north block's decks.
FROM PHOTOS (Steven Vance's drone photos from the south-west, February 2022): the order of red, tan and cream, the bands, the south end.
ASSUMED: the ground floor and entrances; the east side, drawn like the west; the south block's decks, drawn as a mirror of the north's.
Signs are left off. Not named: an architect, who wasn't found.

Tier M: 23,884 triangles, 17 materials. Options: `landscape` (on).
 */
export const WELLS_PLACE_CENTRE = [-87.633230, 41.871261];
export const WELLS_PLACE_BBOX = [-87.633497, 41.870804, -87.632963, 41.871718];

const [LON0, LAT0] = WELLS_PLACE_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (1.45 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outline at the ground, [u, w]: two blocks with a narrower link between two courts
const LOT = [[-16, -50.2], [16, -50.2], [16, -1.9], [10.2, -1.9], [10.2, 1.9], [16, 1.9], [16, 50.2], [-16, 50.2], [-16, 1.9], [-4.9, 1.9], [-4.9, -1.9], [-16, -1.9]];
// with the sidewalks on Wells St. and Financial Pl.
const SITE = [[-20.9, -50.2], [20.9, -50.2], [20.9, 50.2], [-20.9, 50.2]];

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

export function buildWellsPlace({ THREE, origin = WELLS_PLACE_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `wpl-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const reds = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(5), c = ["#b9745a", "#ad684f", "#c27f65", "#a36049"]; g.fillStyle = "#b39a8a"; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  const buffs = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(7), c = ["#c3a07c", "#b8946f", "#cbaa87", "#ad8a67"]; g.fillStyle = "#c6b39b"; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  const triple = canvas(THREE, 128, 128, (g, w, h) => { g.fillStyle = "#e4e2da"; g.fillRect(0, 0, w, h); const n = 3, p = w / n; for (let i = 0; i < n; i++) { g.fillStyle = "#7f939b"; g.fillRect(i * p + 4, 5, p - 8, h * 0.3 - 8); g.fillRect(i * p + 4, h * 0.3 + 2, p - 8, h * 0.70 - 8); g.fillStyle = "#a9babf"; g.fillRect(i * p + 7, 9, (p - 8) * 0.4, h * 0.3 - 18); } });
  const single = canvas(THREE, 128, 128, (g, w, h) => { g.fillStyle = "#e4e2da"; g.fillRect(0, 0, w, h); const n = 1, p = w / n; for (let i = 0; i < n; i++) { g.fillStyle = "#7f939b"; g.fillRect(i * p + 4, 5, p - 8, h * 0.3 - 8); g.fillRect(i * p + 4, h * 0.3 + 2, p - 8, h * 0.70 - 8); g.fillStyle = "#a9babf"; g.fillRect(i * p + 7, 9, (p - 8) * 0.4, h * 0.3 - 18); } });
  const boards = canvas(THREE, 128, 128, (g, w, h) => { const r = seeded(6); for (let i = 0; i < 16; i++) { g.fillStyle = ["#94704c", "#9d7853", "#8b6845"][Math.floor(r() * 3)]; g.fillRect((i * w) / 16, 0, w / 16 - 1, h); } });
  const M = {
    red: mat("red-brick", 0xffffff, { map: reds }),
    tan: mat("tan-brick", 0xffffff, { map: buffs }),
    cream: mat("cream-walls", 0xded7c3),
    band: mat("pale-bands", 0xd9d1bd),
    tri3: mat("triple-windows", 0xffffff, { map: triple, roughness: 0.5 }),
    sash: mat("single-windows", 0xffffff, { map: single, roughness: 0.5 }),
    glass: mat("glass", 0x7d929a, { roughness: 0.5 }),
    frame: mat("frames-and-rails", 0x2f3130),
    slab: mat("balcony-slabs", 0x8b8a84),
    roof: mat("white-roof", 0xdadbd8),
    deck: mat("roof-decks", 0xffffff, { map: boards, roughness: 1 }),
    well: mat("light-wells", 0x3a3d3e),
    ac: mat("condensers", 0x8f9496),
    seat: mat("deck-furniture", 0x77797a),
    walk: mat("concrete", 0xc9c5ba, { roughness: 1 }),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { frame: [] }; // straight members: [from, to, width, depth]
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

  const win = (f, a0, a1, y0, y1, s = B.sash, o = 0.03) => quad(s, f.at(a0, y0, o), f.at(a1, y0, o), f.at(a1, y1, o), f.at(a0, y1, o), f.n, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  // glass in dark frames: panes `step` wide, rails at the heights given
  const glazed = (f, a0, a1, y0, y1, step, rails = [], o = 0.03) => { rect(B.glass, f, a0, a1, y0, y1, o); const n = Math.max(1, Math.round((a1 - a0) / step)); for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; bar("frame", f.at(a, y0, o + 0.03), f.at(a, y1, o + 0.03), 0.08); } for (const y of [y0 + 0.04, ...rails, y1 - 0.04]) bar("frame", f.at(a0, y, o + 0.03), f.at(a1, y, o + 0.03), 0.08); };
  // a balcony: a slab and a dark rail
  const balcony = (f, a0, a1, y, d, sides = true) => { strip(B.slab, f, a0, a1, y - 0.2, y, d); const e = d - 0.06; for (const h of [0.15, 1.05]) { bar("frame", f.at(a0 + 0.05, y + h, e), f.at(a1 - 0.05, y + h, e), 0.05); if (sides) for (const a of [a0 + 0.05, a1 - 0.05]) bar("frame", f.at(a, y + h, 0.05), f.at(a, y + h, e), 0.05); } const n = Math.round((a1 - a0) / 0.45); for (let i = 0; i <= n; i++) { const a = a0 + 0.05 + ((a1 - a0 - 0.1) * i) / n; bar("frame", f.at(a, y, e), f.at(a, y + 1.05, e), 0.035); } };
  // the back of a parapet round a closed outline (clockwise from above), and its coping
  const around = (pts, y0, y1, deep, back, cope) => pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], f = wallOf(p, q); rect(back, { n: f.n.map((v) => -v), at: (a, y, o = 0) => f.at(a, y, -deep - o) }, 0, f.l, y0, y1); const [A, C2, D, E2] = [f.at(0, y1, 0.04), f.at(f.l, y1, 0.04), f.at(f.l, y1, -deep), f.at(0, y1, -deep)]; quad(cope, A, C2, D, E2, [0, 1, 0]); rect(cope, f, 0, f.l, y1 - 0.14, y1, 0.04); });

  const ROOF = 15.2, PAR = 15.7, FL = 3.7, IN = 1.05;
  // ======== the long sides: [from, to, kind] in metres from each block's far end; r red, t tan, b balconies between ========
  const RUNS = [[0, 4.3, "t"], [4.3, 10, "b"], [10, 13.1, "t"], [13.1, 16, "b"], [16, 24.7, "r"], [24.7, 31.1, "b"], [31.1, 40, "r"], [40, 42.9, "b"], [42.9, 48.3, "t"]];
  const wall = (f, a0, a1, s) => { rect(s, f, a0, a1, 0, PAR); for (let k = 1; k < 4; k++) strip(B.band, f, a0, a1, k * FL - 0.1, k * FL + 0.12, 0.05); strip(B.band, f, a0, a1, PAR - 0.75, PAR, 0.09); strip(B.band, f, a0, a1, 0, 0.5, 0.06); };
  const cols = (f, list, w, s) => { for (const a of list) for (let k = 0; k < 4; k++) win(f, a - w / 2, a + w / 2, k * FL + 0.95, k * FL + 2.85, s, 0.05); };
  const side = (p, q, flip) => { // one block's wall from p to q; flip: the far end is at q
    const f = wallOf(p, q), L = f.l, k4 = [0, 1, 2, 3];
    for (const [r0, r1, kind] of RUNS) { const a0 = flip ? L - r1 : r0, a1 = flip ? L - r0 : r1, n = a1 - a0;
      if (kind !== "b") { wall(f, a0, a1, kind === "r" ? B.red : B.tan); if (n > 6) cols(f, [a0 + n * 0.27, a0 + n * 0.73], 2.5, B.tri3); else if (n > 4) cols(f, [(a0 + a1) / 2], 2.5, B.tri3); else cols(f, [(a0 + a1) / 2], 1.3, B.sash); continue; }
      const g = { l: n, n: f.n, at: (a, y, o = 0) => f.at(a0 + a, y, o - IN) }, two = n > 4; rect(B.cream, g, 0, n, 0, PAR);
      const turn = (a, sgn) => { const e = f.at(1, 0), z = f.at(0, 0); quad(B.cream, f.at(a, 0), f.at(a, PAR), f.at(a, PAR, -IN), f.at(a, 0, -IN), [(e[0] - z[0]) * sgn, 0, (e[2] - z[2]) * sgn]); }; turn(a0, 1); turn(a1, -1);
      for (const c of two ? [n * 0.25, n * 0.75] : [n / 2]) for (const k of k4) { const y = k * FL; glazed(g, c - 1, c + 1, y + 0.1, y + 2.5, 1); if (k) balcony(g, c - 1.25, c + 1.25, y + 0.06, IN + 0.75); }
    }
  };
  const CZ = 1.9, E = 50.2;
  side([-16, -CZ], [-16, -E], true); side([-16, E], [-16, CZ], false); side([16, -E], [16, -CZ], false); side([16, CZ], [16, E], true);
  // the ends and the courts
  { const s = wallOf([16, E], [-16, E]); wall(s, 0, 11.5, B.tan); wall(s, 11.5, 14.2, B.red); wall(s, 14.2, 32, B.tan); cols(s, [2.6, 6, 9.4, 17, 20.4, 23.8, 27.2, 30.2], 1.3, B.sash); const n = wallOf([-16, -E], [16, -E]); wall(n, 0, 32, B.tan); }
  for (const [p, q] of [[[16, -CZ], [10.2, -CZ]], [[10.2, CZ], [16, CZ]], [[-4.9, -CZ], [-16, -CZ]], [[-16, CZ], [-4.9, CZ]]]) { const f = wallOf(p, q); rect(B.cream, f, 0, f.l, 0, PAR); cols(f, f.l > 8 ? [3, 8] : [3], 1.3, B.sash); }
  for (const [p, q] of [[[10.2, -CZ], [10.2, CZ]], [[-4.9, CZ], [-4.9, -CZ]]]) { const f = wallOf(p, q); rect(B.cream, f, 0, f.l, 0, PAR); glazed(f, 0.6, f.l - 0.6, 0.05, 2.9, 1.3, [2.3]); cols(f, [], 1); for (const k of [1, 2, 3]) win(f, 1.1, 2.7, k * FL + 0.95, k * FL + 2.85, B.sash, 0.05); }

  // ======== the roof, and a parapet following the recesses ========
  const R = [[-16 + IN, 16 - IN, -E, -CZ], [-16 + IN, 16 - IN, CZ, E], [-4.9, 10.2, -CZ, CZ]]; for (const r of R) lid(B.roof, ...r, ROOF);
  for (const s of [-1, 1]) for (const [r0, r1, kind] of RUNS) if (kind !== "b") { const w0 = s < 0 ? -E + r0 : E - r1, w1 = s < 0 ? -E + r1 : E - r0; for (const [a, b] of [[-16, -16 + IN], [16 - IN, 16]]) lid(B.roof, a, b, w0, w1, PAR); }
  const edge = (a, b, c, d) => box(B.band, a, b, ROOF, PAR + 0.02, c, d, B.roof, true); edge(-14.9, 14.9, -E + 0.02, -E + 0.3); edge(-14.9, 14.9, E - 0.3, E - 0.02); for (const s of [-1, 1]) { edge(-14.9, -4.9, Math.min(s * CZ, s * 2.2), Math.max(s * CZ, s * 2.2)); edge(10.2, 14.9, Math.min(s * CZ, s * 2.2), Math.max(s * CZ, s * 2.2)); }
  const D = ROOF + 0.25, P = (x, y) => [(x - 105 - (y - 100) * 0.03) / 35 - 16, (y - 100) / 35 - E]; // from the aerial's pixels
  const DECKS = [[645, 310, 705, 1640], [410, 155, 605, 285], [565, 285, 645, 350], [180, 250, 300, 455], [300, 390, 520, 455], [500, 345, 645, 390], [815, 150, 1025, 285], [730, 285, 815, 350], [1025, 210, 1150, 420], [865, 365, 1025, 420], [705, 345, 865, 385], [245, 600, 445, 725], [445, 670, 645, 715], [905, 580, 1115, 705], [705, 655, 905, 705], [255, 900, 460, 1025], [460, 895, 655, 940], [920, 875, 1120, 1005], [710, 885, 920, 935], [260, 1130, 465, 1255], [465, 1125, 660, 1170], [920, 1110, 1130, 1235], [715, 1120, 920, 1170], [265, 1430, 470, 1555], [470, 1490, 645, 1555], [705, 1410, 1000, 1470], [800, 1470, 1000, 1535], [1000, 1420, 1135, 1630], [275, 1600, 475, 1730], [475, 1640, 640, 1725]];
  const WELLS = [[475, 510], [880, 500], [475, 810], [900, 800], [488, 1335], [915, 1325]], units = [];
  for (const s of [1, -1]) {
    const put = (a, b, c, d) => (s > 0 ? [a, b, c, d] : [a, b, -d, -c]);
    DECKS.forEach(([x0, y0, x1, y1], i) => { const [a, c] = P(x0, y0), [b, d] = P(x1, y1), [A, A2, C, C2] = put(a, b, c, d), y = D + (i % 4) * 0.015; box(B.deck, A, A2, ROOF, y, C, C2, B.deck, true);
      if (x1 - x0 > 110 && y1 - y0 > 100 && i) { const cu = (A + A2) / 2, cw = (C + C2) / 2; box(B.seat, cu - 0.6, cu + 0.6, y, y + 0.4, cw - 0.4, cw + 0.4, B.cream, true); for (const e of [-1, 1]) box(B.seat, cu - 1, cu + 1, y, y + 0.65, cw + e * 1.3 - 0.35, cw + e * 1.3 + 0.35); } });
    for (const [x, y] of WELLS) { const [u, w0] = P(x, y), w = w0 * s; box(B.ac, u - 1.3, u + 1.3, ROOF, ROOF + 0.6, w - 1.3, w + 1.3, B.ac, true); lid(B.well, u - 1.1, u + 1.1, w - 1.1, w + 1.1, ROOF + 0.63); for (const e of [-0.9, 0, 0.9]) units.push([u + e, w - s * 1.9]); for (const e of [-1, 1]) units.push([u + e * 1.9, w - 0.5], [u + e * 1.9, w + 0.5]); }
  }
  for (const [u, w] of units) box(B.ac, u - 0.36, u + 0.36, ROOF, ROOF + 0.85, w - 0.36, w + 0.36);
  const house = (a, b, c, d, y, s) => { box(s, a, b, ROOF, y, c, d, B.roof, true); box(B.band, a - 0.05, b + 0.05, y, y + 0.25, c - 0.05, d + 0.05, B.roof, true); };
  house(-1.57, 1.69, -49.8, -44.4, 18, B.red); house(-1.57, 1.69, 44.4, 49.8, 18, B.red); house(0.2, 7.4, -5.4, 5.6, 19.1, B.red);

  const trees = [];
  if (landscape) { lid(B.walk, -20.9, -16, -50.2, 50.2, 0.05); lid(B.walk, 16, 20.9, -50.2, 50.2, 0.05); lid(B.walk, -16, -4.9, -CZ, CZ, 0.06); lid(B.walk, 10.2, 16, -CZ, CZ, 0.06); for (const [w, h] of [[-38, 7.5], [-21, 8.5], [-11, 8], [14, 7], [34, 7]]) trees.push([-19.7, w, h]); for (const [w, h] of [[-45, 5], [-21, 7], [-14, 6.5], [15, 7.5], [22, 8.5], [30, 7], [38, 7], [46, 6.5]]) trees.push([19.7, w, h]); }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "wells-place"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `wpl-${name}`; im.castShadow = im.receiveShadow = true;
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

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the sidewalks as drawn, and the building.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
export function wellsPlaceSite(origin = WELLS_PLACE_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function wellsPlaceBuildingFootprints(origin = WELLS_PLACE_CENTRE) {
  return [LOT].map((r) => place(r, shift(origin)));
}
