/*
Imani Village Senior Residences, 9621 S. Cottage Grove Ave., Chicago: 70 homes for older adults in a five-story building, joined by a
glass passage to a one-story building of shared rooms round a courtyard. Johnson & Lee, architects, for Trinity United Church of
Christ's Imani Village; opened in November 2025. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the silver metal walls with every window and every yellow and black panel, the framed windows and glass slots of the ends, the
glass bay over the passage, the shared building's glass front, courtyard, green roof and trellis, the solar panels and roof machinery,
the brick wall at the corner; and (option `landscape`) the lawns, walks and trees out to Cottage Grove Avenue's curb.

NOT DRAWN: the parking lot, its planned addition, the second building planned behind this one, fences, every sign (the brick wall's
metal name panel included), the street.

Coordinates: local metres about IMANI_VILLAGE_SENIOR_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.06
degrees with the building. y = 0 is the first floor, drawn level with the ground, about 180.9 m NAVD88.

FROM THE CITY'S PLANNED DEVELOPMENT 1533 (drawings by Johnson & Lee, 2021 to 2026): floors 3.05 m apart, parapet 17.2 m, lift and stair
  houses 20.1 m, shared building 5.4 m; the plans; the ground-floor windows; the ends; the roof plan of 2024, with its solar panels.
FROM THE AERIAL (Cook County, April 2025, still a building site): outlines, courtyard, passage, roof units, where the stair house is.
FROM THE BUILDING'S OWN RENDERINGS (December 2024, all rights reserved, for reference only): the pattern of windows and panels, colours,
  the shared building's glass front, the brick wall.
ASSUMED: nobody has checked it against the finished building. Also the second floor's east side behind the shared building, the
  courtyard's furnishings, the shared building's west side, and the planting.

Tier M: 7,984 triangles, 20 materials. Options: `landscape` (on).
 */
export const IMANI_VILLAGE_SENIOR_CENTRE = [-87.603417, 41.719248];
export const IMANI_VILLAGE_SENIOR_BBOX = [-87.603859, 41.718906, -87.602873, 41.719574];

const [LON0, LAT0] = IMANI_VILLAGE_SENIOR_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (1.06 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outlines at the ground, [u, w]
const HOMES = [[-10.4, -30.9], [9.1, -30.9], [9.1, 34.2], [-10.4, 34.2]];
const PASSAGE = [[9.1, -2.2], [18.3, -2.2], [18.3, 1.5], [9.1, 1.5]];
const SHARED = [[18.3, -8.5], [42.9, -8.5], [42.9, 25.6], [18.3, 25.6]];
// the ground as drawn: to Cottage Grove Avenue's curb, and to the parking lot at the north-east, which is not drawn
const SITE = [[-23.7, -36], [12.8, -36], [12.8, -12.5], [44.5, -12.5], [44.5, 37.3], [-37.4, 37.3]];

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

export function buildImaniVillageSenior({ THREE, origin = IMANI_VILLAGE_SENIOR_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `ivs-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // metal panels: one repeat = 4 x 4 m, six courses and one upright joint
  const panels = (base, line) => canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(3); g.fillStyle = base; g.fillRect(0, 0, w, h); for (let j = 0; j < 6; j++) { g.fillStyle = `rgba(255,255,255,${0.1 * r()})`; g.fillRect(0, (j * h) / 6, w, h / 6); g.fillStyle = line; g.fillRect(0, (j * h) / 6, w, 4); } g.fillRect(0, 0, 3, h); });
  const bricks = canvas(THREE, 512, 512, (g, w, h) => { const r = seeded(5), c = ["#9a5a4a", "#8c4d40", "#a56553", "#7e453a"]; g.fillStyle = "#b09a8c"; g.fillRect(0, 0, w, h); for (let j = 0; j < 52; j++) for (let i = 0; i < 20; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(((i + (j % 2) / 2) * w) / 20 + 1, (j * h) / 52 + 1, w / 20 - 2, h / 52 - 2); } });
  // a window: a fixed light beside an opening one over a low panel
  const sash = canvas(THREE, 128, 160, (g, w, h) => { g.fillStyle = "#23262a"; g.fillRect(0, 0, w, h); g.fillStyle = "#8ea3b0"; g.fillRect(7, 7, 54, h - 14); g.fillRect(67, 7, 54, 92); g.fillRect(67, 106, 54, h - 113); g.fillStyle = "#b4c3cb"; g.fillRect(12, 12, 22, h - 24); });
  const green = canvas(THREE, 128, 128, (g, w, h) => { const r = seeded(8); g.fillStyle = "#7f8a52"; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = ["#6e7b46", "#93995d", "#8a7d55"][i % 3]; g.fillRect(r() * w, r() * h, 5, 5); } });
  const cells = canvas(THREE, 64, 128, (g, w, h) => { g.fillStyle = "#9aa3ab"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f2a3d"; for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) g.fillRect(3 + i * 20, 3 + j * 20.6, 18.5, 19); });
  const M = {
    silver: mat("silver-panels", 0xffffff, { map: panels("#c3c5cc", "#85888f") }),
    plain: mat("silver-trim", 0xb4b7bf),
    yellow: mat("yellow-panels", 0xe3b32c),
    black: mat("black-panels", 0x2d2e32),
    sash: mat("windows", 0xffffff, { map: sash, roughness: 0.5 }),
    glass: mat("glass", 0x7f95a1, { roughness: 0.5 }),
    house: mat("roof-houses", 0x5b5c60),
    bronze: mat("dark-frames", 0x2b2e33),
    door: mat("doors", 0x8f939a),
    brick: mat("brick", 0xffffff, { map: bricks }),
    stone: mat("coping", 0x8d8f92),
    white: mat("white-roof", 0xdadbd8),
    sedum: mat("green-roof", 0xffffff, { map: green, roughness: 1 }),
    solar: mat("solar-panels", 0xffffff, { map: cells, roughness: 0.5, side: THREE.DoubleSide }),
    ac: mat("roof-units", 0x9fa3a5),
    wood: mat("trellis-wood", 0x9a7350),
    walk: mat("concrete", 0xcfcbc0, { roughness: 1 }),
    lawn: mat("lawn", 0x7d8f55, { roughness: 1 }),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { bronze: [], wood: [] }; // straight members: [from, to, width, depth]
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

  const win = (f, a0, a1, y0, y1, o = 0.03) => quad(B.sash, f.at(a0, y0, o), f.at(a1, y0, o), f.at(a1, y1, o), f.at(a0, y1, o), f.n, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  // glass in dark frames: panes `step` wide, rails at the heights given
  const glazed = (f, a0, a1, y0, y1, step, rails = [], o = 0.03) => { rect(B.glass, f, a0, a1, y0, y1, o); const n = Math.max(1, Math.round((a1 - a0) / step)); for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; bar("bronze", f.at(a, y0, o + 0.03), f.at(a, y1, o + 0.03), 0.08); } for (const y of [y0 + 0.04, ...rails, y1 - 0.04]) bar("bronze", f.at(a0, y, o + 0.03), f.at(a1, y, o + 0.03), 0.08); };
  // walls round a rectangle up to a parapet, with the roof behind it
  const block = (u0, u1, w0, w1, top, deep, roof) => { lid(roof, u0 + deep, u1 - deep, w0 + deep, w1 - deep, top - 0.55); for (const [p, q] of [[[u0, w0], [u1, w0]], [[u1, w1], [u0, w1]], [[u1, w0], [u1, w1]], [[u0, w1], [u0, w0]]]) { const f = wallOf(p, q); rect(B.plain, { n: f.n.map((v) => -v), at: (a, y, o = 0) => f.at(a, y, -deep - o) }, deep, f.l - deep, top - 0.55, top); } const c = (a, b, d, e) => box(B.bronze, a, b, top, top + 0.1, d, e); c(u0 - 0.05, u1 + 0.05, w0 - 0.05, w0 + deep); c(u0 - 0.05, u1 + 0.05, w1 - deep, w1 + 0.05); c(u0 - 0.05, u0 + deep, w0 + deep, w1 - deep); c(u1 - deep, u1 + 0.05, w0 + deep, w1 - deep); };

  // ======== the five-story building ========
  const U0 = -10.4, U1 = 9.1, W0 = -30.9, W1 = 34.2, L = W1 - W0, TOP = 17.12, ROWS = [0, 0, 4.3, 7.3, 10.3, 13.3], HT = 1.85;
  {
    const We = wallOf([U0, W1], [U0, W0]), Ea = wallOf([U1, W0], [U1, W1]), No = wallOf([U0, W0], [U1, W0]), So = wallOf([U1, W1], [U0, W1]);
    block(U0, U1, W0, W1, TOP, 0.35, B.white);
    rect(B.silver, We, 0, L, 0, TOP); rect(B.silver, So, 0, So.l, 0, TOP);
    // one floor of a long side: runs of windows (w), yellow (y) and black (k) panels, in tenths of a foot-ish: [kind, from, to] in 1/30 m from the far end
    const row = (f, n, runs) => { const y = ROWS[n]; for (const [k, p, q] of runs) { const a0 = L - q / 30, a1 = L - p / 30; if (k === "w") win(f, a0, a1, y, y + HT); else { const s = k === "y" ? B.yellow : B.black; strip(s, f, a0, a1, y - 0.04, y + HT + 0.04, 0.12); } } };
    const w = (...v) => v.map(([p, q]) => ["w", p, q]), y = (...v) => v.map(([p, q]) => ["y", p, q]), k = (...v) => v.map(([p, q]) => ["k", p, q]);
    const W5 = [...w([41, 89], [187, 235], [274, 322], [390, 438], [478, 526], [582, 628], [673, 722], [787, 832], [864, 912], [985, 1030], [1072, 1120], [1198, 1243], [1287, 1335], [1424, 1468], [1507, 1555], [1643, 1687], [1742, 1790], [1877, 1922]), ...y([322, 390], [526, 582], [1120, 1198], [1335, 1424], [1555, 1643]), ...k([438, 478], [722, 787], [912, 985], [1790, 1877])];
    const W4 = [...w([57, 105], [174, 222], [293, 343], [370, 420], [493, 543], [565, 613], [690, 740], [768, 818], [877, 930], [965, 1014], [1088, 1140], [1178, 1228], [1298, 1350], [1403, 1455], [1520, 1575], [1620, 1670], [1752, 1808], [1852, 1898]), ...y([222, 293], [420, 493], [613, 690], [818, 877], [1014, 1088], [1228, 1298], [1455, 1520], [1670, 1752]), ...k([343, 370], [543, 565], [740, 768], [930, 965], [1140, 1178], [1350, 1403], [1575, 1620], [1808, 1852])];
    row(We, 5, W5); row(We, 3, [...W5, ...y([832, 864])]); row(We, 4, W4); row(We, 2, W4);
    const E5 = [...w([80, 137], [262, 322], [405, 473], [515, 570], [623, 680], [760, 820], [850, 903], [958, 1015], [1300, 1348], [1426, 1475], [1522, 1566], [1600, 1645], [1697, 1741], [1766, 1808], [1880, 1923]), ...k([137, 262], [570, 623], [903, 958], [1210, 1300], [1566, 1600], [1808, 1880]), ...y([322, 405], [680, 760], [1348, 1426], [1645, 1697])];
    const E4 = [...w([57, 115], [285, 342], [385, 443], [530, 590], [643, 700], [740, 797], [865, 920], [975, 1033], [1318, 1365], [1410, 1457], [1505, 1551], [1615, 1663], [1682, 1725], [1780, 1822], [1865, 1908]), ...y([115, 285], [443, 530], [700, 740], [920, 975], [1457, 1505], [1822, 1865]), ...k([342, 385], [590, 643], [797, 865], [1365, 1410], [1551, 1615], [1725, 1780])];
    row(Ea, 5, E5); row(Ea, 3, [...E5, ...y([1741, 1766])]); row(Ea, 4, E4); row(Ea, 2, [...E4, ...y([1663, 1682])]);
    // the glass bay over the passage, set back in the east wall
    const g0 = L - 1206 / 30, g1 = L - 1060 / 30, gy = [3.35, 15.2], D = 0.6;
    rect(B.silver, Ea, 0, g0, 0, TOP); rect(B.silver, Ea, g1, L, 0, TOP); rect(B.silver, Ea, g0, g1, 0, gy[0]); rect(B.silver, Ea, g0, g1, gy[1], TOP);
    glazed(Ea, g0, g1, ...gy, 1, [5.95, 6.5, 9, 9.55, 12.05, 12.6], -D); for (const h of [6.22, 9.27, 12.32]) strip(B.plain, { n: Ea.n, at: (a, q, o = 0) => Ea.at(a, q, o - D) }, g0 + 0.06, g1 - 0.06, h - 0.22, h + 0.22, 0.05);
    const jamb = (f, a, dir, y0, y1, d) => { const e = f.at(1, 0), z = f.at(0, 0); quad(B.plain, f.at(a, y0), f.at(a, y1), f.at(a, y1, -d), f.at(a, y0, -d), [(e[0] - z[0]) * dir, 0, (e[2] - z[2]) * dir]); };
    const head = (f, a0, a1, h, d, up) => quad(B.plain, f.at(a0, h), f.at(a1, h), f.at(a1, h, -d), f.at(a0, h, -d), [0, up, 0]);
    jamb(Ea, g0, 1, ...gy, D); jamb(Ea, g1, -1, ...gy, D); head(Ea, g0, g1, gy[1], D, -1); head(Ea, g0, g1, gy[0], D, 1);
    // ground floor
    const low = (f, a) => win(f, a - 0.75, a + 0.75, 0.9, 2.65); for (const a of [21.4, 25.2, 28.5, 31.9, 35.6, 39, 42.7, 46.2, 49.8, 53.2, 59.3, 63.7]) low(We, L - a);
    glazed(We, L - 18.6, L - 14.3, 1.9, 2.65, 1.1); for (const a of [6.4, 8.9]) { rect(B.door, We, L - a - 0.5, L - a + 0.5, 0.05, 2.3, 0.03); strip(B.plain, We, L - a - 0.6, L - a + 0.6, 2.3, 2.4, 0.06); }
    for (const a of [1.4, 5.7, 9.8, 46.7, 57.5, 63.2]) low(Ea, L - a); rect(B.door, Ea, L - 61.5, L - 59.6, 0.05, 2.3, 0.03); rect(B.door, Ea, L - 54, L - 53, 0.05, 2.3, 0.03);
    // a dark reveal between the first floor and the rest
    for (const f of [We, So]) rect(B.bronze, f, 0, f.l, 3.2, 3.33, 0.015); rect(B.bronze, Ea, 0, g0, 3.2, 3.33, 0.015); rect(B.bronze, Ea, g1, L, 3.2, 3.33, 0.015);
    // the ends: a glass slot up the corridor, and a window at each side, yellow outside or black inside by turns
    const sl = [8.3, 10.3], east = (q) => No.l - q; // along the north wall, from the west; the slot is 8.3 to 10.3 m from the east corner
    { const a0 = east(sl[1]), a1 = east(sl[0]); rect(B.silver, No, 0, a0, 0, TOP); rect(B.silver, No, a1, No.l, 0, TOP); rect(B.silver, No, a0, a1, 15.2, TOP); glazed(No, a0, a1, 2.45, 15.2, 1, [3.3, 6.2, 9.25, 12.3], -0.6); rect(B.bronze, No, a0, a1, 0, 2.45, -0.6); rect(B.glass, No, a0 + 0.15, a1 - 0.15, 0.25, 2.3, -0.58); jamb(No, a0, 1, 0, 15.2, 0.6); jamb(No, a1, -1, 0, 15.2, 0.6); head(No, a0, a1, 15.2, 0.6, -1); rect(B.bronze, No, 0, a0, 3.2, 3.33, 0.015); rect(B.bronze, No, a1, No.l, 3.2, 3.33, 0.015); }
    glazed(So, sl[0], sl[1], 3.35, 15.2, 1, [6.2, 9.25, 12.3]); rect(B.bronze, So, sl[0], sl[1], 0.05, 2.45, 0.03); rect(B.glass, So, sl[0] + 0.15, sl[1] - 0.15, 0.25, 2.3, 0.05);
    for (const [f, framed] of [[No, true], [So, false]]) for (const side of [0, 1]) for (const n of [2, 3, 4, 5]) {
      const s = side ? 1 : -1, c = side ? f.l - 2.5 : 2.5, yy = ROWS[n], odd = n % 2, o = framed ? 0.3 : 0.03, x = (p, q) => { const a = c + s * p, b = c + s * q; return [Math.min(a, b), Math.max(a, b)]; }; // p, q: from inside to the corner
      if (framed) { const [a, b] = x(-1.6, 1.6); for (const [a0, a1, y0, y1] of [[a, b, yy + HT, yy + HT + 0.45], [a, b, yy - 0.5, yy]]) strip(B.plain, f, a0, a1, y0, y1, 0.32); const [i0, i1] = x(-1.1, 1.1); strip(B.plain, f, a, i0, yy, yy + HT, 0.32); strip(B.plain, f, i1, b, yy, yy + HT, 0.32); }
      const [v0, v1] = odd ? x(-1.1, 0.5) : x(-0.5, 1.1), [p0, p1] = odd ? x(0.5, 1.1) : x(-1.1, -0.5); win(f, v0, v1, yy, yy + HT); strip(odd ? B.yellow : B.black, f, p0, p1, yy, yy + HT, 0.1);
    }
    for (const f of [No, So]) for (const side of [0, 1]) low(f, side ? f.l - 2.5 : 2.5);
    // roof
    const R = TOP - 0.55; for (const [a, b, c, d] of [[0.5, 3.6, 28.4, 34.1], [0.6, 6, -5.4, -2.3]]) { box(B.house, a, b, R, 20, c, d, B.white, true); box(B.stone, a - 0.06, b + 0.06, 20, 20.12, c - 0.06, d + 0.06, B.stone, true); }
    const tilt = (a, b, c) => quad(B.solar, [a, R + 0.18, c + 1], [b, R + 0.18, c + 1], [b, R + 0.45, c], [a, R + 0.45, c], [0, 0.96, 0.26], [[0, 0], [b - a, 0], [b - a, 1], [0, 1]]);
    for (let s = 2.6; s < 21; s += 1.7) tilt(-8.9, -2.9, W1 - s - 1); for (let s = 56; s < 63; s += 1.7) tilt(-8.9, -2.9, W1 - s - 1); for (const s of [42.6, 44.3]) tilt(-7, -4.4, W1 - s - 1);
    for (let s = 8.2; s < 63; s += 1.7) if (s < 35 || s > 41.5) tilt(1.1, 7.6, W1 - s - 1);
    box(B.ac, -6.3, -3.9, R, R + 2, -3.2, 5); box(B.ac, -6.1, -4.2, R, R + 1.1, 5.2, 8.6); for (const q of [-16.6, -14.9]) for (const a of [-7.8, -6.3, -4.8]) box(B.ac, a - 0.5, a + 0.5, R, R + 1.3, q - 0.5, q + 0.5); box(B.bronze, -8.4, -4.2, R, R + 0.12, -17.4, -14);
  }

  // ======== the passage, and the shared building round its courtyard ========
  {
    const A0 = 18.3, A1 = 42.9, Z0 = -8.5, Z1 = 25.6, T = 5.3, C = [26.4, 34.4, 0.6, 17.6], P = [-2.2, 1.5], R = T - 0.35;
    const n = wallOf([U1, P[0]], [A0, P[0]]), s = wallOf([A0, P[1]], [U1, P[1]]); for (const f of [n, s]) { glazed(f, 0, f.l, 0.05, 3, 1.15, [2.35]); strip(B.bronze, f, 0, f.l, 3, 3.35, 0.06); } lid(B.white, U1, A0, P[0], P[1], 3.36);
    for (const [f, a] of [[n, 2.2], [s, 2.6]]) rect(B.door, f, a - 0.85, a + 0.85, 0.08, 2.3, 0.05);
    // roof: planted, with pale margins
    for (const [a, b, c, d] of [[A0, A1, Z0, C[2]], [A0, A1, C[3], Z1], [A0, C[0], C[2], C[3]], [C[1], A1, C[2], C[3]]]) lid(B.white, a, b, c, d, R); const G = R + 0.06, m = 1.1; for (const [a, b, c, d] of [[A0 + m, A1 - m, Z0 + m, C[2] - m], [A0 + m, A1 - m, C[3] + m, Z1 - m], [A0 + m, C[0] - m, C[2] - m, C[3] + m], [C[1] + m, A1 - m, C[2] - m, C[3] + m]]) lid(B.sedum, a, b, c, d, G);
    for (const [a, b, c, d] of [[21.3, 24.2, -1.3, 0.6], [36.4, 38, -2.2, 0.3], [26.8, 28.8, 19.4, 23.2]]) { box(B.white, a - 0.4, b + 0.4, G, G + 0.05, c - 0.4, d + 0.4); box(B.ac, a, b, G + 0.05, G + 1.15, c, d); }
    const cap2 = (a, b, c, d) => { box(B.plain, a, b, R, T - 0.02, c, d); box(B.bronze, a, b, T - 0.02, T + 0.08, c, d); }; cap2(A0 - 0.04, A1 + 0.04, Z0 - 0.04, Z0 + 0.25); cap2(A0 - 0.04, A1 + 0.04, Z1 - 0.25, Z1 + 0.04); cap2(A0 - 0.04, A0 + 0.25, Z0 + 0.25, Z1 - 0.25); cap2(A1 - 0.25, A1 + 0.04, Z0 + 0.25, Z1 - 0.25);
    const So = wallOf([A1, Z1], [A0, Z1]), Ea = wallOf([A1, Z0], [A1, Z1]), We = wallOf([A0, Z1], [A0, Z0]), No = wallOf([A0, Z0], [A1, Z0]), len = A1 - A0; for (const f of [So, Ea, We]) rect(B.silver, f, 0, f.l, 0, R);
    // north front: a deep porch before the entrance at the west, glass up to the front beside it
    const h = 3.75, p0 = 1, p1 = 16, g1 = 22.3, back = 3.5; rect(B.silver, No, 0, len, h, R); rect(B.silver, No, 0, p0, 0, h); rect(B.silver, No, g1, len, 0, h); glazed(No, p1, g1, 0.05, h, 1.25, [2.4], -0.15);
    glazed(No, p0 + 0.08, p1 - 0.08, 0.05, h, 1.25, [2.4], -back); rect(B.door, No, 8.2, 10.2, 0.08, 2.35, -back + 0.06); quad(B.plain, No.at(p0, h), No.at(p1, h), No.at(p1, h, -back), No.at(p0, h, -back), [0, -1, 0]); lid(B.walk, A0 + p0, A0 + p1, Z0, Z0 + back, 0.08);
    rect(B.silver, wallOf([A0 + p0, Z0 + back], [A0 + p0, Z0]), 0, back, 0, h); rect(B.silver, wallOf([A0 + p0, Z0], [A0 + p0, Z0 + back]), 0, back, 0, h); glazed(wallOf([A0 + p1, Z0 + back], [A0 + p1, Z0]), 0, back, 0.05, h, 1.2, [2.4]);
    // south side: glass and doors, and the trellis
    for (const [a, b] of [[0.75, 5.75], [8.55, 10.5], [14, 15.8], [18.6, 23.8]]) glazed(So, len - b, len - a, 0.25, 2.65, 1.25); for (const [a, b] of [[6.1, 7], [11.2, 13.1], [17.2, 18.1]]) { rect(B.bronze, So, len - b, len - a, 0.05, 2.65, 0.03); rect(B.glass, So, len - b + 0.12, len - a - 0.12, 0.3, 2.1, 0.05); }
    for (const a of [1.85, 4.3, 6.7, 9.8, 13.2, 15.5, 18.3, 20.8]) win(Ea, Ea.l - a - 0.8, Ea.l - a + 0.8, 0.95, 2.75); for (const a of [3, 7, 11, 15, 19]) win(We, a - 0.8, a + 0.8, 0.95, 2.75);
    for (const u of [25.9, 29, 32.2, 35.3]) for (const w of [29.8, 34.4]) bar("wood", [u, 0, w], [u, 2.9, w], 0.2); for (const w of [29.8, 34.4]) bar("wood", [25.4, 3, w], [35.8, 3, w], 0.15, 0.25); for (let u = 25.6; u < 35.9; u += 0.72) bar("wood", [u, 3.22, 29.2], [u, 3.22, 35], 0.08, 0.2);
    // courtyard
    const inn = [[[C[0], C[2]], [C[0], C[3]]], [[C[1], C[3]], [C[1], C[2]]], [[C[1], C[2]], [C[0], C[2]]], [[C[0], C[3]], [C[1], C[3]]]]; for (const [p, q] of inn) { const f = wallOf(p, q); glazed(f, 0, f.l, 0.05, 2.9, 1.3, [2.3]); rect(B.silver, f, 0, f.l, 2.9, R); } for (const v of [[C[0] - 0.25, C[1] + 0.25, C[2] - 0.25, C[2]], [C[0] - 0.25, C[1] + 0.25, C[3], C[3] + 0.25], [C[0] - 0.25, C[0], C[2], C[3]], [C[1], C[1] + 0.25, C[2], C[3]]]) cap2(...v);
    lid(B.walk, C[0], C[1], C[2], C[3], 0.1); for (const [a, b, c, d] of [[27, 28.4, 2, 7], [32.4, 33.8, 2, 7], [27, 28.4, 11, 16], [32.4, 33.8, 11, 16]]) { box(B.stone, a, b, 0.1, 0.5, c, d); lid(B.sedum, a + 0.1, b - 0.1, c + 0.1, d - 0.1, 0.52); }
  }
  // the brick wall at the corner
  box(B.brick, -13.1, -1.3, 0, 1.85, -33.65, -33.3); box(B.brick, -13.1, -12.75, 0, 1.85, -33.3, -28.2); box(B.stone, -13.15, -1.25, 1.85, 1.95, -33.7, -33.25, B.stone, true); box(B.stone, -13.15, -12.7, 1.85, 1.95, -33.25, -28.15, B.stone, true);

  // ======== grounds ========
  const trees = [], shrubs = [];
  if (landscape) {
    cap(THREE, B.lawn, SITE, 0.02); const Y = 0.07, flat = (s, pts) => quad(s, ...pts.map(([u, w]) => [u, Y, w]), [0, 1, 0]);
    const wu = (w) => -14.9 - ((w + 36) * 12.9) / 73.3; flat(B.walk, [[wu(-36) - 1.9, -36], [wu(-36), -36], [wu(37.3), 37.3], [wu(37.3) - 1.9, 37.3]]); // the sidewalk runs askew with the avenue
    lid(B.walk, wu(-35), 12.8, -36, -34.4, Y); lid(B.walk, 10.9, 12.8, -34.4, -12.5, Y); lid(B.walk, -0.9, 1, -34.4, W0, Y); lid(B.walk, 10.9, 44.5, -12.5, -8.5, Y); lid(B.walk, wu(35.9), U1, 35.4, 36.9, Y); lid(B.walk, 25.4, 35.8, 25.6, 35.4, Y); lid(B.walk, U1, 25.4, 33.9, 35.4, Y); lid(B.walk, -1.1, 1, W1, 35.4, Y);
    for (let i = 0; i < 8; i++) { const w = -31 + i * 9; trees.push([wu(w) - 5, w, 7.5]); if (i && i < 8) trees.push([(wu(w - 4) + U0) / 2 - 0.4, w - 4, 6 - (i % 2)]); }
    for (const t of [[14, 8, 5], [13.5, 18, 5.5], [22, 30, 5.5], [39.5, 30.5, 5.5], [43.9, 5, 4], [30.4, 9, 4]]) trees.push(t);
    const r = seeded(11); for (const [u0, u1, w0, w1, n] of [[-9.5, -2, -30.3 - 1.2, -31.5, 7], [1.8, 8.6, -32, -31.5, 7], [-11.7, -11.1, -8, 33, 26], [18.8, 25, 26.3, 26.8, 7], [36.4, 42.4, 26.3, 26.8, 7], [9.7, 10.2, 3, 33, 18]]) for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, lo = u1 - u0 > Math.abs(w1 - w0); shrubs.push([u0 + (u1 - u0) * (lo ? t : r()), w0 + (w1 - w0) * (lo ? r() : t), 0.55 + r() * 0.35]); }
  }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "imani-village-senior"; group.add(inner);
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
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `ivs-${name}`; im.castShadow = im.receiveShadow = true;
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

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the grounds as drawn, and the buildings.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
export function imaniVillageSeniorSite(origin = IMANI_VILLAGE_SENIOR_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function imaniVillageSeniorBuildingFootprints(origin = IMANI_VILLAGE_SENIOR_CENTRE) {
  return [HOMES, PASSAGE, SHARED].map((r) => place(r, shift(origin)));
}
