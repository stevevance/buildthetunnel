/*
 * West Side Community Church, 1937 W. Adams St., Chicago, at the old corner of Winchester Ave. (built 1886 as St. Paul's Reformed
 * Episcopal Church, Gothic Revival, stone; West Side Community Church since 1950; architect not found). An existing building,
 * as it stands. Malcolm X College (its own model) wraps the lot on three sides. Made for Chicago Cityscape's Real-Time
 * Development Map; standalone, not in the film.
 *
 * Drawn: the nave under one steep roof with three shed dormers a side; the front gable with its rose window, coping and finial;
 * the lean-to front porch, its gabled doorway and the flat canopy before it; the gabled doorway on the east; the east transept;
 * the flat-topped block and chimney on the south-west; the apse; the flat annex behind with its roof equipment; the lawns and
 * walks of the lot, and one street tree (option `landscape`).
 *
 * NOT DRAWN: the signs, the fence, the parked cars, the utility poles, Adams St. and the closed street on the east.
 *
 * Coordinates: local metres, x east, y up, z south, about WEST_SIDE_COMMUNITY_CHURCH_CENTRE; correct for any origin. y = 0 is
 * Adams St. and the lawn in front, 180.8 m NAVD88. Built in the building's frame, turned 1.43 degrees:
 * x = u cos + w sin, z = -u sin + w cos.
 *
 * MEASURED (USGS Cook County LiDAR, flown April-May 2017, about 30 points a square metre; refs/lidar-heights.png)
 *   - Nave: ridge 16.4 m at u -0.95, eaves 5.4 m, 8.1 m out; front wall w -17.2, rear gable w 2.5. Finial 18.3 m.
 *   - Dormers: faces at 6.1 m from the ridge line, 9.8 m high, 3.2 m wide, w -14.6, -10.4 and -6.1.
 *   - Front porch: u -5.3 to 4.0, out to w -19.2; its gable 7.6 m; the canopy 4.0 m. East doorway: to u 9.7, ridge 7.1 m at w -15.05.
 *   - East transept: to u 8.6, ridge 9.9 m at w -1. South-west block: 10.3 m, parapet 10.7 m; the chimney 15 m.
 *   - Apse roof: 12.1 m, half-cone to 5.9 m at 4.25 m. Annex: u -11 to 11.3, w 2.4 to 16.75, roof 5.85 falling to 5.2 m.
 *   OSM way 209829260's outline agrees within about 0.5 m.
 * FROM THE AERIAL (Cook County, 2025): roof colours, the annex's roof boxes, lawns and walks; one of 2017's trees on Adams is left.
 * FROM A PHOTO (postcard, about 1927, Wikimedia Commons, public domain; from the north-east): the stone, copings, finial, rose
 *   window, the doors and lancets on the front and the east, the dormers' windows.
 * ASSUMED: that the windows and doors are still as in 1927 (no newer open photo was found) and their exact sizes; the stone's
 *   colour (the photo is sepia); the west side, like the east; the plain back of the annex.
 *
 * Tier S: @@TRIS@@ triangles, @@MATS@@ materials. Options: `landscape` (on).
 */
export const WEST_SIDE_COMMUNITY_CHURCH_CENTRE = [-87.6756, 41.878472];
// [west, south, east, north]
export const WEST_SIDE_COMMUNITY_CHURCH_BBOX = [-87.675761, 41.878304, -87.675419, 41.878713];

const [LON0, LAT0] = WEST_SIDE_COMMUNITY_CHURCH_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (1.43 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// the nave: ridge line, half-widths of wall and eave, heights, front and rear walls
const RIDGE = -0.95, HALF = 7.75, EAVE = 8.1, YR = 16.4, YE = 5.4, FRONT = -17.2, REAR = 2.5;
const SLOPE = (YR - YE) / EAVE;
const DORMERS = [-14.6, -10.4, -6.1];
const PORCH = { u0: -5.3, u1: 4.0, w: -19.0, gable: -0.9, half: 1.9, out: -19.35 };
const ANNEX = { u0: -11.0, u1: 11.3, w0: 2.4, w1: 16.75 };
const BLOCK = { u0: -11.1, u1: -4.4, w0: -1.2, w1: 7.7, y: 10.7 };
// the outline at the ground, clockwise from the front door
const OUTLINE = [[-2.8, -19.35], [1.0, -19.35], [1.0, -19.0], [4.0, -19.0], [4.0, FRONT], [9.7, FRONT], [9.7, -12.7], [RIDGE + HALF, -12.7],
  [RIDGE + HALF, -4.3], [8.6, -4.3], [8.6, 2.4], [11.3, 2.4], [11.3, 16.75], [-11.0, 16.75], [-11.1, -4.0], [RIDGE - HALF, -4.0], [RIDGE - HALF, FRONT],
  [-5.3, FRONT], [-5.3, -19.0], [-2.8, -19.0]];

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
// ---- textures ----
function canvas(THREE, w, h, draw) {
  const c = typeof document !== "undefined" ? document.createElement("canvas") : new OffscreenCanvas(w, h);
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

export function buildWestSideCommunityChurch({ THREE, origin = WEST_SIDE_COMMUNITY_CHURCH_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `wsc-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // rock-faced ashlar: one repeat = 4 x 4 m, ten courses
  const ashlar = canvas(THREE, 512, 512, (g, w, h) => {
    const r = seeded(19);
    g.fillStyle = "#8f8672"; g.fillRect(0, 0, w, h);
    const c = h / 10;
    for (let j = 0; j < 10; j++) {
      let x = -r() * 50;
      while (x < w) {
        const l = 48 + r() * 62, v = r();
        for (const k of [0, -w]) { // wraps round
          g.fillStyle = v < 0.2 ? "#a0947b" : v < 0.45 ? "#b0a58c" : v < 0.8 ? "#a99d84" : "#bab096"; g.fillRect(x + k + 1.5, j * c + 1.5, l - 3, c - 3);
          g.fillStyle = "rgba(255,248,228,0.16)"; g.fillRect(x + k + 1.5, j * c + 1.5, l - 3, 6);
          g.fillStyle = "rgba(60,52,40,0.16)"; g.fillRect(x + k + 1.5, j * c + c - 9, l - 3, 7);
        }
        x += l;
      }
    }
  });
  // shingles: one repeat = 3 x 3 m
  const shingle = canvas(THREE, 256, 256, (g, w, h) => {
    const r = seeded(5);
    g.fillStyle = "#59605b"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) {
      g.fillStyle = `rgba(${r() > 0.5 ? "150,160,150" : "30,36,34"},${0.05 + r() * 0.1})`; g.fillRect((i + (j % 2) / 2) * (w / 12), j * 16, w / 12, 16);
    }
    g.fillStyle = "rgba(25,30,28,0.4)"; for (let j = 0; j < 16; j++) g.fillRect(0, j * 16, w, 2);
  });
  // the rose window: dark glass, pale tracery
  const rose = canvas(THREE, 256, 256, (g, w) => {
    const c = w / 2;
    g.fillStyle = "#2c3036"; g.fillRect(0, 0, w, w); g.strokeStyle = "#8d8570"; g.lineWidth = 7;
    const ring = (x, y, q) => { g.beginPath(); g.arc(x, y, q, 0, 7); g.stroke(); };
    ring(c, c, 32);
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; ring(c + Math.cos(a) * 80, c + Math.sin(a) * 80, 30); g.beginPath(); g.moveTo(c + Math.cos(a + 0.39) * 32, c + Math.sin(a + 0.39) * 32); g.lineTo(c + Math.cos(a + 0.39) * 124, c + Math.sin(a + 0.39) * 124); g.stroke(); }
    ring(c, c, 122);
  });
  const M = {
    stone: mat("stone", 0xffffff, { map: ashlar, roughness: 0.97 }),
    trim: mat("trim", 0xc9c0a8),
    roof: mat("shingles", 0xffffff, { map: shingle }),
    glass: mat("glass", 0x2c3138, { roughness: 0.5 }),
    rose: mat("rose-window", 0xffffff, { map: rose, roughness: 0.6 }),
    door: mat("door", 0x4d2f22, { roughness: 0.8 }),
    flat: mat("annex-roof", 0xd9d6ca),
    metal: mat("roof-box", 0x8f9491, { roughness: 0.7, metalness: 0.1 }),
    dark: mat("canopy", 0x2f3532),
    lawn: mat("lawn", 0x66763f, { roughness: 1 }),
    walk: mat("walk", 0xc2bdae, { roughness: 1 }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
    leaf: mat("leaves", 0x55703a, { roughness: 1, flatShading: true }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));

  // An upright plane: N, S face front and back at w = d; E, W at u = d. `at(a, y, o)`: along, up, out.
  const plane = (side, d) => ({
    N: { at: (a, y, o = 0) => [a, y, d - o], n: [0, 0, -1] }, S: { at: (a, y, o = 0) => [a, y, d + o], n: [0, 0, 1] },
    E: { at: (a, y, o = 0) => [d + o, y, a], n: [1, 0, 0] }, W: { at: (a, y, o = 0) => [d - o, y, a], n: [-1, 0, 0] },
  })[side];
  // a flat shape on a plane, [[along, up], ...], with world-scale uv (or uv fitted to `fit` = [a0, y0, size])
  const shape = (s, f, pts, o = 0, fit) => {
    const tri = THREE.ShapeUtils.triangulateShape(pts.map(([a, y]) => new THREE.Vector2(a, y)), []);
    for (const t of tri) {
      let q = t.map((i) => pts[i]), P = q.map(([a, y]) => f.at(a, y, o));
      const m = cross(sub(P[1], P[0]), sub(P[2], P[0]));
      if (m[0] * f.n[0] + m[2] * f.n[2] < 0) { q = [q[0], q[2], q[1]]; P = [P[0], P[2], P[1]]; }
      P.forEach((p, i) => { s.p.push(...p); s.n.push(...f.n); s.t.push(...(fit ? [(q[i][0] - fit[0]) / fit[2], (q[i][1] - fit[1]) / fit[2]] : [q[i][0] / 4, q[i][1] / 4])); });
    }
  };
  const rect = (s, f, a0, a1, y0, y1, o = 0) => shape(s, f, [[a0, y0], [a1, y0], [a1, y1], [a0, y1]], o);
  // a sloping roof quad, uv in metres along and up the slope
  const slope = (a, b, c, d, n) => {
    const l = Math.hypot(...sub(b, a)) / 3, h = Math.hypot(...sub(d, a)) / 3;
    quad(B.roof, a, b, c, d, n, [[0, 0], [l, 0], [l, h], [0, h]]);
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
  // a pointed arch from the sill up: half-width h, springing y1, radius 2h
  const arch = (a, h, y0, y1, n = 5) => {
    const p = [[a - h, y0]];
    for (let i = 0; i <= n; i++) { const t = (Math.PI / 3) * (i / n); p.push([a + h - 2 * h * Math.cos(t), y1 + 2 * h * Math.sin(t)]); }
    for (let i = n - 1; i >= 0; i--) { const t = (Math.PI / 3) * (i / n); p.push([a - h + 2 * h * Math.cos(t), y1 + 2 * h * Math.sin(t)]); }
    p.push([a + h, y0]);
    return p;
  };
  const lancet = (f, a, h, y0, y1, s = B.glass) => {
    shape(s, f, arch(a, h, y0, y1), 0.02);
    ring(B.trim, f, arch(a, h + 0.16, y0, y1 + 0.02), arch(a, h, y0, y1), 0.07);
    if (s === B.glass) { rect(B.trim, f, a - h - 0.2, a + h + 0.2, y0 - 0.16, y0, 0.1); rect(B.trim, f, a - 0.04, a + 0.04, y0, y1 + h * 1.6, 0.04); } else rect(B.dark, f, a - 0.025, a + 0.025, y0, y1 + h * 1.6, 0.035);
  };
  const window = (f, a0, a1, y0, y1) => { rect(B.glass, f, a0, a1, y0, y1, 0.02); rect(B.trim, f, a0 - 0.15, a1 + 0.15, y1, y1 + 0.22, 0.05); rect(B.trim, f, a0 - 0.15, a1 + 0.15, y0 - 0.16, y0, 0.07); };
  // a parapet coping down a gable's two slopes: `pts` eave, peak, eave; across the wall from o0 (in) to o1 (out)
  const coping = (f, pts, t = 0.3, o0 = -0.45, o1 = 0.12) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], P = (q, e, o) => f.at(q[0], q[1] + e, o);
      quad(B.trim, P(a, t, o0), P(b, t, o0), P(b, t, o1), P(a, t, o1), [0, 1, 0]);
      for (const [o, k] of [[o1, 1], [o0, -1]]) quad(B.trim, P(a, -0.05, o), P(b, -0.05, o), P(b, t, o), P(a, t, o), f.n.map((v) => v * k));
    }
    for (const [q, k] of [[pts[0], pts[1][0] - pts[0][0]], [pts[pts.length - 1], pts[0][0] - pts[1][0]]]) {
      const e = sub(f.at(-Math.sign(k), 0), f.at(0, 0));
      quad(B.trim, f.at(q[0], q[1] - 0.05, o0), f.at(q[0], q[1] - 0.05, o1), f.at(q[0], q[1] + t, o1), f.at(q[0], q[1] + t, o0), e);
    }
  };
  const roofAt = (d) => YR - SLOPE * d; // the nave roof, d metres from the ridge line

  // --- nave ---
  const gableShape = (half) => [[RIDGE - half, 0], [RIDGE + half, 0], [RIDGE + half, roofAt(half)], [RIDGE, YR], [RIDGE - half, roofAt(half)]];
  const front = plane("N", FRONT), rear = plane("S", REAR);
  shape(B.stone, front, gableShape(HALF)); shape(B.stone, rear, gableShape(HALF));
  coping(front, [[RIDGE - HALF - 0.3, roofAt(HALF + 0.3)], [RIDGE, YR], [RIDGE + HALF + 0.3, roofAt(HALF + 0.3)]]);
  coping(rear, [[BLOCK.u1, roofAt(RIDGE - BLOCK.u1)], [RIDGE, YR], [RIDGE + 7, roofAt(7)]], 0.25, -0.4, 0.06);
  for (const k of [-1, 1]) {
    const e = RIDGE + k * EAVE, f = plane(k > 0 ? "E" : "W", RIDGE + k * HALF);
    slope([e, YE, FRONT], [e, YE, REAR], [RIDGE, YR, REAR], [RIDGE, YR, FRONT], [k, 1, 0]);
    rect(B.stone, f, FRONT, REAR, 0, roofAt(HALF));
    quad(B.trim, [e, YE, FRONT], [e, YE, REAR], [e, YE - 0.22, REAR], [e, YE - 0.22, FRONT], [k, 0, 0]);
    quad(B.trim, [e, YE - 0.22, FRONT], [e, YE - 0.22, REAR], [RIDGE + k * HALF, YE - 0.22, REAR], [RIDGE + k * HALF, YE - 0.22, FRONT], [0, -1, 0]);
    for (const w of k > 0 ? [-10.9, -8.5, -6.1] : [-15, -12.4, -9.8, -7.2]) lancet(f, w, 0.42, 1.5, 3.3);
    // shed dormers
    const d0 = 6.1, y1 = 9.75, d1 = 4.35, yb = roofAt(d1), fd = plane(k > 0 ? "E" : "W", RIDGE + k * d0), half = 1.6;
    for (const w of DORMERS) {
      rect(B.trim, fd, w - half, w + half, roofAt(d0) - 0.05, y1);
      for (let i = 0; i < 4; i++) { const a = w - half + 0.18 + i * 0.73; rect(B.glass, fd, a, a + 0.65, roofAt(d0) + 0.3, y1 - 0.22, 0.02); }
      const o = RIDGE + k * (d0 + 0.3), b = RIDGE + k * d1, yo = y1 - 0.12;
      slope([o, yo, w - half - 0.15], [o, yo, w + half + 0.15], [b, yb, w + half + 0.15], [b, yb, w - half - 0.15], [k, 2, 0]);
      quad(B.trim, [o, yo, w - half - 0.15], [o, yo, w + half + 0.15], [o, yo - 0.16, w + half + 0.15], [o, yo - 0.16, w - half - 0.15], [k, 0, 0]);
      for (const q of [-1, 1]) { const z = w + q * half, a = RIDGE + k * d0; quad(B.roof, [a, roofAt(d0), z], [a, y1, z], [b, yb, z], [b, yb, z], [0, 0, q]); }
    }
  }
  // the rose window and the finial
  const circle = (r, n = 24) => Array.from({ length: n }, (_, i) => [RIDGE + r * Math.cos((i * 2 * Math.PI) / n), 10 + r * Math.sin((i * 2 * Math.PI) / n)]);
  shape(B.rose, front, circle(1.9), 0.02, [RIDGE - 1.9, 8.1, 3.8]); ring(B.trim, front, circle(2.2), circle(1.9), 0.1, true);
  lancet(front, RIDGE, 0.2, 13.1, 13.9);
  box(B.trim, RIDGE - 0.3, RIDGE + 0.3, YR, YR + 0.75, FRONT - 0.15, FRONT + 0.45);
  box(B.trim, RIDGE - 0.12, RIDGE + 0.12, YR + 0.75, 18.3, FRONT + 0.03, FRONT + 0.27);
  box(B.trim, RIDGE - 0.42, RIDGE + 0.42, 17.55, 17.8, FRONT + 0.03, FRONT + 0.27, B.trim, true);
  for (const u of [-7.1, 4.95]) lancet(front, u, 0.45, 1.5, 3.4);

  // a small gabled wing: face plane `f`, ridge at `a`, from depth 0 back `deep`
  const wing = (f, a, half, y1, ye, deep, over = 0.2) => {
    const k = (y1 - ye) / half;
    shape(B.stone, f, [[a - half, 0], [a + half, 0], [a + half, ye], [a, y1], [a - half, ye]]);
    for (const q of [-1, 1]) {
      const e = a + q * (half + over), yo = ye - k * over, side = sub(f.at(q, 0), f.at(0, 0));
      slope(f.at(e, yo, -0.2), f.at(e, yo, -deep), f.at(a, y1, -deep), f.at(a, y1, -0.2), [side[0], 1, side[2]]);
      quad(B.stone, f.at(a + q * half, 0, 0), f.at(a + q * half, 0, -deep), f.at(a + q * half, ye, -deep), f.at(a + q * half, ye, 0), side, [[0, 0], [deep / 4, 0], [deep / 4, ye / 4], [0, ye / 4]]);
    }
    coping(f, [[a - half - over, ye - k * over], [a, y1], [a + half + over, ye - k * over]], 0.24, -0.4, 0.1);
  };
  const steps = (f, a, half) => { for (let i = 0; i < 3; i++) { const P = f.at(a - half, 0, 0), Q = f.at(a + half, 0, 1.05 - i * 0.35); box(B.trim, Math.min(P[0], Q[0]), Math.max(P[0], Q[0]), 0, 0.15 * (i + 1), Math.min(P[2], Q[2]), Math.max(P[2], Q[2])); } };

  // --- front porch: lean-to, gabled doorway, canopy ---
  const lean = plane("N", PORCH.w), yw = 5.7, yo = 3.9;
  rect(B.stone, lean, PORCH.u0, PORCH.u1, 0, yo);
  slope([PORCH.u0, yo, PORCH.w - 0.2], [PORCH.u1, yo, PORCH.w - 0.2], [PORCH.u1, yw, FRONT], [PORCH.u0, yw, FRONT], [0, 1, -1]);
  for (const [side, u] of [["W", PORCH.u0], ["E", PORCH.u1]]) {
    const f = plane(side, u);
    shape(B.stone, f, [[PORCH.w, 0], [FRONT, 0], [FRONT, yw], [PORCH.w, yo]]);
    for (const [o, k] of [[0.1, 1], [-0.3, -1]]) quad(B.trim, f.at(PORCH.w - 0.25, yo - 0.15, o), f.at(FRONT, yw, o), f.at(FRONT, yw + 0.3, o), f.at(PORCH.w - 0.25, yo + 0.15, o), f.n.map((v) => v * k));
    quad(B.trim, f.at(PORCH.w - 0.25, yo + 0.15, -0.3), f.at(FRONT, yw + 0.3, -0.3), f.at(FRONT, yw + 0.3, 0.1), f.at(PORCH.w - 0.25, yo + 0.15, 0.1), [0, 1, 0]);
    quad(B.trim, f.at(PORCH.w - 0.25, yo - 0.15, -0.3), f.at(PORCH.w - 0.25, yo + 0.15, -0.3), f.at(PORCH.w - 0.25, yo + 0.15, 0.1), f.at(PORCH.w - 0.25, yo - 0.15, 0.1), [0, 0, -1]);
  }
  for (const u of [-4.1, 2.4]) window(lean, u - 0.35, u + 0.35, 1.6, 2.9);
  const door = plane("N", PORCH.out);
  wing(door, PORCH.gable, PORCH.half, 7.5, 4.9, FRONT - PORCH.out);
  lancet(door, PORCH.gable, 0.85, 0.45, 2.3, B.door); steps(door, PORCH.gable, 1.3);
  box(B.dark, -2.7, 0.9, 3.95, 4.08, -21.3, PORCH.out, B.dark, true);
  for (const u of [-2.6, 0.72]) box(B.dark, u, u + 0.08, 0, 3.95, -21.25, -21.17);

  // --- east doorway and transept ---
  const east = plane("E", 9.7), W = -15.05;
  wing(east, W, 2.3, 7.0, 3.85, 9.7 - 5.6);
  lancet(east, W, 0.75, 0.45, 2.5, B.door); steps(east, W, 1.2);
  window(plane("N", -17.35), 7.6, 8.1, 1.6, 2.7);
  const tr = plane("E", 8.6);
  wing(tr, -1, 3.3, 9.9, 5.8, 8.6 - 3.6);
  lancet(tr, -1.9, 0.5, 2.0, 5.0); lancet(tr, -0.1, 0.5, 2.0, 5.0);

  // --- south-west block, its sloping north side, the chimney ---
  const pier = (u0, u1, y0, y1, w0, w1) => { // four stone walls with world-scale courses
    rect(B.stone, plane("N", w0), u0, u1, y0, y1); rect(B.stone, plane("S", w1), u0, u1, y0, y1);
    rect(B.stone, plane("W", u0), w0, w1, y0, y1); rect(B.stone, plane("E", u1), w0, w1, y0, y1);
  };
  pier(BLOCK.u0, BLOCK.u1, 0, BLOCK.y, BLOCK.w0, BLOCK.w1);
  quad(B.trim, [BLOCK.u0, BLOCK.y, BLOCK.w0], [BLOCK.u1, BLOCK.y, BLOCK.w0], [BLOCK.u1, BLOCK.y, BLOCK.w1], [BLOCK.u0, BLOCK.y, BLOCK.w1], [0, 1, 0]);
  quad(B.flat, [BLOCK.u0 + 0.35, BLOCK.y + 0.03, BLOCK.w0 + 0.35], [BLOCK.u1 - 0.35, BLOCK.y + 0.03, BLOCK.w0 + 0.35], [BLOCK.u1 - 0.35, BLOCK.y + 0.03, BLOCK.w1 - 0.35], [BLOCK.u0 + 0.35, BLOCK.y + 0.03, BLOCK.w1 - 0.35], [0, 1, 0]);
  const wf = plane("W", BLOCK.u0), wn = -4.0;
  shape(B.stone, wf, [[wn, 0], [BLOCK.w0, 0], [BLOCK.w0, 10.4], [wn, 6.4]]);
  slope([BLOCK.u0, 6.4, wn - 0.01], [-4.6, 6.4, wn - 0.01], [-4.6, 10.4, BLOCK.w0], [BLOCK.u0, 10.4, BLOCK.w0], [0, 1, -1]);
  rect(B.stone, plane("N", wn), BLOCK.u0, RIDGE - HALF + 0.2, 0, 6.4);
  lancet(wf, 1.2, 0.5, 2.0, 5.0); lancet(wf, 3.2, 0.5, 2.0, 5.0);
  pier(-5.2, -3.4, 5, 14.7, 6.2, 7.9); box(B.trim, -5.35, -3.25, 14.7, 15.0, 6.05, 8.05, B.trim, true);

  // --- apse: a half-cone with a short straight part against the rear gable ---
  const AU = -0.75, AW = 3.6, AR = 4.25, AY = 5.5, AT = 12.1, n = 14;
  for (const k of [-1, 1]) slope([AU + k * AR, AY, REAR], [AU + k * AR, AY, AW], [AU, AT, AW], [AU, AT, REAR], [k, 1, 0]);
  for (let i = 0; i < n; i++) {
    const a = (i * Math.PI) / n, b = ((i + 1) * Math.PI) / n, P = (t) => [AU + AR * Math.cos(t), AY, AW + AR * Math.sin(t)], m = (a + b) / 2;
    const l = (AR * Math.PI) / n / 3;
    quad(B.roof, P(a), P(b), [AU, AT, AW], [AU, AT, AW], [Math.cos(m), 1, Math.sin(m)], [[i * l, 0], [(i + 1) * l, 0], [(i + 0.5) * l, 2.6], [(i + 0.5) * l, 2.6]]);
  }

  // --- annex ---
  const A = ANNEX, hA = (w) => 5.85 - ((w - A.w0) / (A.w1 - A.w0)) * 0.65, RIM = 0.3;
  const aE = plane("E", A.u1), aW = plane("W", A.u0), aS = plane("S", A.w1);
  for (const [f, w0] of [[aE, A.w0], [aW, BLOCK.w1]]) shape(B.stone, f, [[w0, 0], [A.w1, 0], [A.w1, hA(A.w1) + RIM], [w0, hA(w0) + RIM]]);
  rect(B.stone, aS, A.u0, A.u1, 0, hA(A.w1) + RIM); rect(B.stone, plane("N", A.w0), 8.4, A.u1, 0, hA(A.w0) + RIM);
  quad(B.flat, [A.u0, hA(A.w0), A.w0], [A.u1, hA(A.w0), A.w0], [A.u1, hA(A.w1), A.w1], [A.u0, hA(A.w1), A.w1], [0, 1, 0]);
  const rim = (u0, w0, u1, w1, iu, iw) => { // coping along an edge, inside face included; (iu, iw) points inward
    const y0 = hA(w0) + RIM, y1 = hA(w1) + RIM, a = [u0, y0, w0], b = [u1, y1, w1], i = (p, d = 0) => [p[0] + iu * 0.35, p[1] - d, p[2] + iw * 0.35];
    quad(B.trim, a, b, i(b), i(a), [0, 1, 0]); quad(B.trim, i(a), i(b), i(b, RIM), i(a, RIM), [iu, 0, iw]);
  };
  rim(A.u1, A.w0, A.u1, A.w1, -1, 0); rim(A.u0, BLOCK.w1, A.u0, A.w1, 1, 0); rim(A.u0, A.w1, A.u1, A.w1, 0, -1); rim(8.6, A.w0, A.u1, A.w0, 0, 1);
  lancet(aE, 4.2, 0.7, 0.25, 2.3, B.door);
  for (const w of [6.9, 7.9, 12.6, 13.6]) lancet(aE, w, 0.35, 1.5, 2.9);
  lancet(aE, 10.3, 0.5, 0.25, 2.2, B.door);
  for (const w of [10, 13]) window(aW, w - 0.45, w + 0.45, 1.6, 3.0);
  box(B.metal, 5.4, 7.6, 5.4, 6.7, 2.9, 4.3); box(B.metal, 3.0, 4.3, 5.4, 6.5, 4.5, 6.2); box(B.metal, -9.4, -7.9, BLOCK.y, BLOCK.y + 0.9, 2.0, 3.0);

  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "west-side-community-church"; group.add(inner);
  const counts = { triangles: 0 };
  const emit = (keys, parent) => {
    for (const k of keys) {
      const s = B[k]; if (!s.p.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
      const m = new THREE.Mesh(g, M[k]); m.name = M[k].name; m.castShadow = m.receiveShadow = true; parent.add(m);
      counts.triangles += s.p.length / 9;
    }
  };
  // --- the lot, in map axes: the 2025 aerial ---
  if (landscape) {
    const G = (s, x0, x1, z0, z1, y) => quad(s, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, 1, 0]);
    G(B.lawn, -9.3, 10.7, -22.9, 16.9, 0.04);
    G(B.walk, -13.3, -9.3, -22.9, -3.6, 0.06);
    G(B.walk, -13.3, 15, -24.8, -22.9, 0.07); G(B.walk, 10.7, 12.6, -22.9, 18.4, 0.07);
    G(B.lawn, -13.3, 15, -26.7, -24.8, 0.05); G(B.lawn, 12.6, 15, -22.9, 18.4, 0.05);
    G(B.walk, -2.9, 1.1, -26.7, -24.8, 0.08); G(B.walk, -2.9, 1.1, -22.9, -20.4, 0.08); G(B.walk, 9.6, 10.7, -16.6, -13.8, 0.08); G(B.walk, 12.6, 15, -16.6, -14.6, 0.08);
    const at = [4.6, -25.8];
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 5, 7), M.bark); trunk.position.set(at[0], 2.5, at[1]);
    group.add(trunk); counts.triangles += trunk.geometry.index.count / 3;
    const r = seeded(77), crown = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), M.leaf, 9), mx = new THREE.Matrix4();
    for (let i = 0; i < 9; i++) { const a = i * 2.4, d = i ? 1.3 + r() * 1.3 : 0, q = 1.5 + r() * 0.7; mx.makeScale(q, q * 0.85, q); mx.setPosition(at[0] + Math.cos(a) * d, 5.6 + (i / 9) * 4, at[1] + Math.sin(a) * d); crown.setMatrixAt(i, mx); }
    crown.name = "crown"; crown.castShadow = true; group.add(crown); counts.triangles += 9 * 80;
  }
  const ground = ["lawn", "walk"];
  emit(Object.keys(B).filter((k) => !ground.includes(k)), inner); emit(ground, group);
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the lot (what the model replaces) and the building.
export function westSideCommunityChurchSite(origin = WEST_SIDE_COMMUNITY_CHURCH_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-13.3, -26.7, 15, -26.7, 15, 18.4, -13.3, 18.4, -13.3, -26.7].map((v, i) => v + (i % 2 ? oz : ox))];
}
export function westSideCommunityChurchBuildingFootprints(origin = WEST_SIDE_COMMUNITY_CHURCH_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; })];
}
