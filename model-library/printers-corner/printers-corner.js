/*
Printers Corner, 733 S. Wells St., Chicago: an 88-unit condominium tower of 17 stories at Wells and Polk Sts., finished about 2008.
FitzGerald Associates, architects. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the six-story base that fills the lot, the white tower of eleven floors with its stepped-back corners, windows, balconies and
green glass strips, the corner terraces, the penthouse, the cooling units; and (option `landscape`) the sidewalks.

Coordinates: local metres about PRINTERS_CORNER_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.4 degrees with
the building. y = 0 is the sidewalk, about 180.5 m NAVD88.

MEASURED (2022 LiDAR, 2025 Cook County aerial): walls, the terraces at 21 m, roof at 57.1 m, penthouse at 61.3 m, the stepped outline.
FROM A PHOTO (Steven Vance's drone photo from the south-west, February 2022): white walls, pale penthouse, glass strips, the south balconies.
ASSUMED: the whole base below 21 m, which no photo showed; the north and east sides, drawn like the south and west; exact windows.

Tier M: 20,472 triangles, 13 materials. Options: `landscape` (on).
 */
export const PRINTERS_CORNER_CENTRE = [-87.633278, 41.872365];
export const PRINTERS_CORNER_BBOX = [-87.633531, 41.872190, -87.633085, 41.872512];

const [LON0, LAT0] = PRINTERS_CORNER_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (1.4 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outlines at the ground, [u, w]
const LOT = [[-15.5, -16], [15.5, -16], [15.5, 16], [-15.5, 16]];
// the tower above the base: a plan stepped at its corners
const TOWER = [[-7.2, -15.9], [7.2, -15.9], [7.2, -13.3], [13.1, -13.3], [13.1, -8], [15.4, -8], [15.4, 7.8], [13.1, 7.8], [13.1, 13.3], [7.2, 13.3], [7.2, 15.9], [-7.2, 15.9], [-7.2, 13.3], [-13.1, 13.3], [-13.1, 7.8], [-15.4, 7.8], [-15.4, -8], [-13.1, -8], [-13.1, -13.3], [-7.2, -13.3]];
// with the sidewalks on Wells and Polk Sts.
const SITE = [[-20.6, -16], [15.5, -16], [15.5, 18.9], [-20.6, 18.9]];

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

export function buildPrintersCorner({ THREE, origin = PRINTERS_CORNER_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `pcr-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const pairs = canvas(THREE, 128, 128, (g, w, h) => { g.fillStyle = "#3a3f42"; g.fillRect(0, 0, w, h); const n = 2, p = w / n; for (let i = 0; i < n; i++) { g.fillStyle = "#7d929b"; g.fillRect(i * p + 4, 5, p - 8, h * 0.7 - 8); g.fillRect(i * p + 4, h * 0.7 + 2, p - 8, h * 0.30 - 8); g.fillStyle = "#a9bac0"; g.fillRect(i * p + 7, 9, (p - 8) * 0.4, h * 0.7 - 18); } });
  const precast = canvas(THREE, 256, 256, (g, w, h) => { const r = seeded(4); g.fillStyle = "#e2e1da"; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,118,108,${0.05 * r()})`; g.fillRect(r() * w, r() * h, 30, 8); } });
  const M = {
    white: mat("white-concrete", 0xffffff, { map: precast }),
    grey: mat("penthouse", 0xbfc1bf),
    base: mat("base-trim", 0xa9a79f),
    green: mat("green-glass-panels", 0xa9bfae, { roughness: 0.5 }),
    sash: mat("windows", 0xffffff, { map: pairs, roughness: 0.5 }),
    glass: mat("glass", 0x7e949c, { roughness: 0.5 }),
    dark: mat("garage-openings", 0x3b3e40),
    frame: mat("frames-and-rails", 0x34383b),
    slab: mat("balcony-slabs", 0xcfcec8),
    roof: mat("white-roof", 0xdadbd8),
    pave: mat("terrace-paving", 0xb9b2a2, { roughness: 1 }),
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

  const T0 = 21, ROOF = 57.1, PAR = 58, UP = (T0 - 4.5) / 5, FL = (ROOF - T0) / 11;
  // ======== the base: shops and lobby, and five floors over them ========
  {
    lid(B.pave, -15.2, 15.2, -15.7, 15.7, T0); around(LOT, T0, T0 + 1, 0.3, B.base, B.base);
    LOT.forEach((p, i) => { const f = wallOf(p, LOT[(i + 1) % 4]); rect(B.white, f, 0, f.l, 0, T0 + 1); const street = i === 3 || i === 2, n = 6, bay = (f.l - 1) / n;
      strip(B.base, f, 0, f.l, 4.15, 4.4, 0.12);
      for (let b = 0; b < n; b++) { const a = 0.5 + b * bay; if (street) glazed(f, a + 0.35, a + bay - 0.35, 0.35, 3.8, 1.5, [2.9]); else if (b % 2) rect(B.dark, f, a + 0.6, a + bay - 0.6, 0.05, 3.2, 0.03);
        for (let k = 0; k < 5; k++) { const y = 4.5 + k * UP; if (street) win(f, a + 0.9, a + bay - 0.9, y + 0.9, y + 2.5); else { rect(B.dark, f, a + 0.7, a + bay - 0.7, y + 1, y + 2.3, 0.03); bar("frame", f.at(a + 0.7, y + 1.65, 0.05), f.at(a + bay - 0.7, y + 1.65, 0.05), 0.06); } } }
    });
  }
  // ======== the tower ========
  {
    for (const [a, b, c, d] of [[-7.2, 7.2, -15.9, -13.3], [-13.1, 13.1, -13.3, -8], [-15.4, 15.4, -8, 7.8], [-13.1, 13.1, 7.8, 13.3], [-7.2, 7.2, 13.3, 15.9]]) lid(B.roof, a, b, c, d, ROOF);
    around(TOWER, ROOF, PAR, 0.25, B.white, B.grey);
    TOWER.forEach((p, i) => {
      const f = wallOf(p, TOWER[(i + 1) % TOWER.length]), L = f.l; rect(B.white, f, 0, L, T0, PAR);
      const tall = (a0, a1) => { rect(B.green, f, a0, a1, T0 + 0.3, ROOF - 0.35, 0.02); };
      if (L > 14) { tall(0.9, 2.5); tall(L - 2.5, L - 0.9); } else if (L > 5.5) tall(L / 2 - 1.1, L / 2 + 1.1);
      for (let k = 0; k < 11; k++) { const y = T0 + k * FL, w = (a0, a1, lo = 0.75) => win(f, a0, a1, y + lo, y + 2.65, B.sash, 0.05);
        if (L > 14) { const m = L / 2; w(0.9, 2.5, 0.35); w(L - 2.5, L - 0.9, 0.35); w(3.4, 5.1); w(L - 5.1, L - 3.4); glazed(f, m - 1.3, m + 1.3, k ? y + 0.1 : y + 1.1, y + 2.65, 1.3); if (k) balcony(f, m - 1.7, m + 1.7, y + 0.05, 1.37); }
        else if (L > 5.5) w(L / 2 - 1.1, L / 2 + 1.1, 0.35); else if (L > 5) w(L / 2 - 1.3, L / 2 + 1.3); }
    });
    // balconies in the angles beside the two end bays
    for (const s of [-1, 1]) for (const e of [-1, 1]) { const f = s < 0 ? wallOf([-13.1, -13.3], [13.1, -13.3]) : wallOf([13.1, 13.3], [-13.1, 13.3]), a = e < 0 ? [2.9, 5.85] : [f.l - 5.85, f.l - 2.9]; for (let k = 1; k < 11; k++) balcony(f, ...a, T0 + k * FL + 0.05, 1.9); }
  }
  // ======== the roof ========
  box(B.grey, -2.7, 5.7, ROOF, 61.3, -2.4, 7.6, B.roof, true); box(B.grey, -8.8, -2.7, ROOF, 61.3, 0, 7.6, B.roof, true); win(wallOf([-2.7, 7.6], [-4.5, 7.6]), 0, 1.5, ROOF + 0.3, ROOF + 2.4, B.sash, 0.05);
  box(B.ac, -13.5, -5, ROOF + 0.3, ROOF + 2, -4.1, -2.1); box(B.ac, -12.9, -10.3, ROOF + 0.3, ROOF + 2.1, 2, 7); for (const u of [-12.2, -11]) for (const w of [2.8, 3.9, 5, 6.1]) box(B.dark, u - 0.4, u + 0.4, ROOF + 2.1, ROOF + 2.18, w - 0.4, w + 0.4);
  box(B.ac, -1.3, 0.9, ROOF, ROOF + 1.4, -5.3, -4.1); for (const [u, w] of [[-3.4, -7.6], [3.1, -7.8], [7, -7.3], [7, -5], [7.3, 1.9], [7.7, 6.8], [-4.8, 9.8], [5.3, 9.3]]) box(B.ac, u - 0.25, u + 0.25, ROOF, ROOF + 0.7, w - 0.25, w + 0.25);
  const trees = [];
  if (landscape) { lid(B.walk, -20.6, -15.5, -16, 18.9, 0.05); lid(B.walk, -15.5, 15.5, 16, 18.9, 0.05); }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "printers-corner"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `pcr-${name}`; im.castShadow = im.receiveShadow = true;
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
export function printersCornerSite(origin = PRINTERS_CORNER_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function printersCornerBuildingFootprints(origin = PRINTERS_CORNER_CENTRE) {
  return [LOT].map((r) => place(r, shift(origin)));
}
