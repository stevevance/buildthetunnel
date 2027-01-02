/*
Paper Place, 801 S. Wells St., Chicago: a ten-story brick loft building at Wells and Polk Sts., built in 1908 by the City's data and now
condominiums. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the red brick street fronts with their piers, pale lintels and sills and triple windows, the smaller paired windows of the top
floor, the plain common brick of the south side with its patched upper floors and tall head house, the roof; and (option `landscape`)
the sidewalks and street trees.

Coordinates: local metres about PAPER_PLACE_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.4 degrees with the
building. y = 0 is the sidewalk, about 180.5 m NAVD88.

MEASURED (2022 LiDAR, 2025 Cook County aerial): walls, main roof 40.1 m, head houses and roof units at 45 m.
FROM PHOTOS (David Wilson, 2004, for the south side; Steven Vance, 2006, for the Wells St. front): bricks, windows, lintels, floor lines.
ASSUMED: the number of bays (eight and six), the ground floor and entrance, the Polk St. and Financial Pl. fronts, drawn like Wells St.
The old painted sign on the head house is left off. Not named: an architect. Some listings say Daniel Burnham; no record was found.

Tier M: 7,524 triangles, 16 materials. Options: `landscape` (on).
 */
export const PAPER_PLACE_CENTRE = [-87.633262, 41.871909];
export const PAPER_PLACE_BBOX = [-87.633518, 41.871714, -87.633007, 41.872135];

const [LON0, LAT0] = PAPER_PLACE_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (1.4 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outline at the ground, [u, w]
const LOT = [[-15.6, -21.15], [15.6, -21.15], [15.6, 21.15], [-15.6, 21.15]];
// with the sidewalks on Wells St., Polk St. and Financial Pl.
const SITE = [[-20.6, -24.6], [20.6, -24.6], [20.6, 21.15], [-20.6, 21.15]];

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

export function buildPaperPlace({ THREE, origin = PAPER_PLACE_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `ppl-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const reds = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(5), c = ["#b9745a", "#ad684f", "#c27f65", "#a36049"]; g.fillStyle = "#b39a8a"; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  const buffs = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(7), c = ["#c3a07c", "#b8946f", "#cbaa87", "#ad8a67"]; g.fillStyle = "#c6b39b"; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  const sooty = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(9), c = ["#8f8272", "#857867", "#9a8d7c", "#7b6f60"]; g.fillStyle = "#a0968a"; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  const triple = canvas(THREE, 128, 128, (g, w, h) => { g.fillStyle = "#33302d"; g.fillRect(0, 0, w, h); const n = 3, p = w / n; for (let i = 0; i < n; i++) { g.fillStyle = "#77858b"; g.fillRect(i * p + 4, 5, p - 8, h * 0.5 - 8); g.fillRect(i * p + 4, h * 0.5 + 2, p - 8, h * 0.50 - 8); g.fillStyle = "#a3afb3"; g.fillRect(i * p + 7, 9, (p - 8) * 0.4, h * 0.5 - 18); } });
  const single = canvas(THREE, 128, 128, (g, w, h) => { g.fillStyle = "#26302f"; g.fillRect(0, 0, w, h); const n = 1, p = w / n; for (let i = 0; i < n; i++) { g.fillStyle = "#6f7f86"; g.fillRect(i * p + 4, 5, p - 8, h * 0.5 - 8); g.fillRect(i * p + 4, h * 0.5 + 2, p - 8, h * 0.50 - 8); g.fillStyle = "#9dabb0"; g.fillRect(i * p + 7, 9, (p - 8) * 0.4, h * 0.5 - 18); } });
  const M = {
    red: mat("red-brick", 0xffffff, { map: reds }),
    buff: mat("common-brick", 0xffffff, { map: buffs }),
    soot: mat("sooty-brick", 0xffffff, { map: sooty }),
    stone: mat("lintels-and-sills", 0xd8d2c4),
    cope: mat("coping", 0x6d5f55),
    tri3: mat("triple-windows", 0xffffff, { map: triple, roughness: 0.5 }),
    sash: mat("single-windows", 0xffffff, { map: single, roughness: 0.5 }),
    glass: mat("glass", 0x6f8188, { roughness: 0.5 }),
    frame: mat("frames-and-rails", 0x2f3130),
    slab: mat("canopy", 0x4a4c4b),
    roof: mat("grey-roof", 0xa3a7a4),
    white: mat("white-roof", 0xd5d6d2),
    ac: mat("roof-units", 0x9fa3a5),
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

  const ROOF = 40.1, PAR = 40.9, MID = (n) => 6.25 + 3.9 * (n - 2); // the middle of floor n's windows
  lid(B.roof, -15.25, 15.25, -20.8, 20.8, ROOF); around(LOT, ROOF, PAR, 0.35, B.soot, B.cope);
  // ======== the street fronts ========
  const front = (f, n, door) => {
    const end = 0.9, bay = (f.l - 2 * end) / n, pier = 0.75; rect(B.red, f, 0, f.l, 0, PAR);
    for (let b = 0; b <= n; b++) { const c = end + b * bay, a0 = b ? c - pier / 2 : 0, a1 = b < n ? c + pier / 2 : f.l; strip(B.red, f, a0, a1, 0, 35.75, 0.22); strip(B.stone, f, a0 - 0.03, a1 + 0.03, 0, 0.9, 0.3); }
    strip(B.stone, f, 0, f.l, 4.35, 4.62, 0.3); strip(B.stone, f, 0, f.l, 35.75, 36.1, 0.3); for (const [y, d] of [[39.2, 0.12], [39.5, 0.2], [39.8, 0.3]]) strip(B.red, f, 0, f.l, y, y + 0.3, d);
    for (let b = 0; b < n; b++) { const a0 = end + b * bay + pier / 2 + 0.25, a1 = end + (b + 1) * bay - pier / 2 - 0.25, m = (a0 + a1) / 2;
      if (b === door) { rect(B.glass, f, a0, a1, 0.05, 4, 0.03); glazed(f, a0, a1, 0.05, 4, 1.2, [2.5], 0.05); strip(B.slab, f, a0 - 0.2, a1 + 0.2, 3, 3.2, 1.6); } else { glazed(f, a0, a1, 1, 4, 1.25, [3.1], 0.04); }
      for (let k = 2; k <= 9; k++) { win(f, a0, a1, MID(k) - 1.15, MID(k) + 1.15, B.tri3, 0.05); strip(B.stone, f, a0 - 0.12, a1 + 0.12, MID(k) + 1.15, MID(k) + 1.42, 0.1); strip(B.stone, f, a0 - 0.12, a1 + 0.12, MID(k) - 1.33, MID(k) - 1.15, 0.14); }
      for (const s of [-1, 1]) { const c = m + (s * (a1 - a0)) / 4; win(f, c - 0.6, c + 0.6, 36.3, 38.5, B.sash, 0.05); } }
  };
  const [NW, NE, SE, SW] = LOT; front(wallOf(SW, NW), 8, 3); front(wallOf(NW, NE), 6, -1); front(wallOf(NE, SE), 8, -1);
  // ======== the south side, [metres from Wells St.] ========
  {
    const f = wallOf(SE, SW), L = f.l, at = (q0, q1) => [L - q1, L - q0], patch = 30.3; rect(B.buff, f, 0, L, 0, patch); rect(B.soot, f, 0, L, patch, PAR); strip(B.red, f, ...at(0, 0.9), 0, patch, 0.05);
    for (const q of [3.2, 18.7, 23.8, 28.5]) for (let k = 2; k <= 10; k++) { if (MID(k) < 16.4) continue; const [a0, a1] = at(q - 0.5, q + 0.5); win(f, a0, a1, MID(k) - 1.1, MID(k) + 1.1); strip(B.stone, f, a0 - 0.08, a1 + 0.08, MID(k) - 1.25, MID(k) - 1.1, 0.08); }
    for (const q of [8.5, 12]) for (const y of [38, 34.2]) rect(B.buff, f, ...at(q - 0.5, q + 0.5), y - 1.1, y + 1.1, 0.02);
    for (const q of [4.9, 9.1, 12, 16.5, 21.4, 26.2]) rect(B.frame, f, ...at(q - 0.06, q + 0.06), 16.2, PAR - 0.2, 0.06);
  }
  // ======== the roof ========
  const head = (a, b, c, d, y, s) => { box(s, a, b, ROOF, y, c, d, B.white, true); box(B.cope, a - 0.06, b + 0.06, y, y + 0.14, c - 0.06, d + 0.06, B.white, true); };
  head(-10.9, 0.7, 15.1, 21.1, 45.3, B.soot); head(4.2, 14, -3.8, 3.6, 45, B.buff); rect(B.frame, wallOf([4.2, 3.6], [4.2, -3.8]), 1, 2, ROOF, ROOF + 2.1, 0.03);
  box(B.ac, -5.6, -0.4, ROOF + 0.4, ROOF + 2.4, -1.2, 2.6); for (const u of [-4.3, -1.7]) for (const w of [-0.2, 1.6]) box(B.frame, u - 0.6, u + 0.6, ROOF + 2.4, ROOF + 2.48, w - 0.6, w + 0.6);
  for (const [u, w] of [[-9, -14], [-3, -15.5], [6, -13], [3.4, -14.3], [12, -9], [-11, 6], [-4, 9], [5, 8], [11, 12], [7, 17], [-12, -4], [2, -8]]) box(B.ac, u - 0.25, u + 0.25, ROOF, ROOF + 0.8, w - 0.25, w + 0.25);
  const trees = [];
  if (landscape) { lid(B.walk, -20.6, -15.6, -24.6, 21.15, 0.05); lid(B.walk, -15.6, 15.6, -24.6, -21.15, 0.05); lid(B.walk, 15.6, 20.6, -24.6, 21.15, 0.05); trees.push([-19.4, 7.5, 8], [-19.4, 17, 5], [19.4, 3.5, 7.5], [19.4, 10.5, 6], [19.4, 18, 7]); }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "paper-place"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `ppl-${name}`; im.castShadow = im.receiveShadow = true;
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
export function paperPlaceSite(origin = PAPER_PLACE_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function paperPlaceBuildingFootprints(origin = PAPER_PLACE_CENTRE) {
  return [LOT].map((r) => place(r, shift(origin)));
}
