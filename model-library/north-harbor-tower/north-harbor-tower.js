/*
 * North Harbor Tower, 175 N Harbor Dr, Chicago (1988, Fujikawa Johnson & Associates), as it stands today, with its podium. Exterior only.
 *
 * Measured: outline (OpenStreetMap way 95486955); main roof 150.6 m, upper tier 154.7 m, penthouse 158.6 m and the podium roofs, all above Harbor Dr (2022
 * LiDAR); roof and podium layout (county aerial).
 * Counted from photos: 12 bays on the long faces, 6 on the short ones, 54 rows of windows over a tall lobby.
 * Scaled from photos: window height, pier width, lobby height, the plain bands at top and bottom.
 * Assumed: depth of the glass behind the concrete, lobby fronts, podium walls, planting, small roof units.
 * About 27,500 triangles, 20 materials. Left out: signs, people, vehicles, street trees. Sources and licenses: north-harbor-tower.md.
 * Replaces OpenStreetMap ways 95486955, 284811481, 284811480, 764398444, 764398446, 764398445 and 1178483418.
 *
 * Local metres: x east, y up, z south; y = 0 is Harbor Dr at the entrance, 192.4 m NAVD88. Inside the builder, u runs east and v south from the tower's
 * center, along its own walls, which are turned 0.7 degree from true north.
 */
export const NORTH_HARBOR_TOWER_CENTRE = [-87.61548, 41.88544];
export const NORTH_HARBOR_TOWER_BBOX = [-87.615700, 41.885190, -87.615010, 41.885830];   // west, south, east, north

const M_LAT = 111070, TURN = 0.01215, TOWER = [0.33, -0.5];
/* OpenStreetMap's outlines, in metres east and south of the center: tower, upper tier, penthouse, pool house, its glass end, skylit hall, garage ramp. */
const RINGS = [
  [[12.21,-16.21],[12.84,-14.38],[12.33,-13.16],[11.9,-12.41],[12.83,-10.6],[11.98,-8.54],[12.9,-6.63],[12.07,-4.55],[12.96,-2.65],[12.16,-0.76],[13.03,1.1],[12.25,3.18],[13.09,5.11],[12.33,7.12],[13.17,9.22],[12.42,11.11],[13.23,13.04],[12.51,15.11],[13.32,17.2],[12.61,19.14],[13.37,21.21],[12.57,23.08],[10.56,23.86],[8.76,23.16],[6.56,23.92],[4.86,23.19],[2.55,23.99],[0.76,23.24],[-1.37,24.06],[-3.18,23.27],[-5.23,24.11],[-7.14,23.3],[-9.41,24.19],[-11.32,23.32],[-12.07,21.38],[-11.14,19.44],[-12.12,17.45],[-11.2,15.51],[-12.17,13.52],[-11.27,11.48],[-12.22,9.47],[-11.34,7.54],[-12.27,5.62],[-11.41,3.47],[-12.32,1.58],[-11.47,-0.3],[-12.36,-2.41],[-11.54,-4.35],[-12.41,-6.26],[-11.61,-8.4],[-12.46,-10.4],[-11.68,-12.31],[-12.5,-14.11],[-11.74,-16.11],[-12.55,-18.19],[-11.81,-20.21],[-12.6,-22.26],[-9.88,-24.94],[-8.01,-23.95],[-6.07,-24.97],[-4.04,-23.98],[-1.88,-25],[-0.02,-23.99],[1.82,-25.04],[3.77,-24.05],[5.69,-25.08],[7.96,-24.11],[9.98,-25.11],[11.83,-24.28],[12.61,-22.27],[11.66,-20.36],[12.7,-18.48]],
  [[-8.48,-12.43],[-9.42,-14.22],[-8.83,-16.08],[-7.7,-16.21],[-7.76,-17.39],[-5.83,-18.28],[-3.88,-17.26],[-1.91,-18.29],[0.08,-17.36],[2.01,-18.3],[4.04,-17.47],[6.17,-18.32],[7.84,-17.5],[7.84,-16.41],[8.84,-16.42],[9.51,-14.49],[8.76,-12.6],[9.57,-10.58],[8.83,-8.31],[9.65,-6.58],[8.88,-4.74],[9.72,-2.69],[8.94,-0.56],[9.8,1.22],[8.99,3.24],[9.87,5.39],[9.06,7.31],[9.95,9.32],[9.12,11.37],[10.01,13.13],[9.51,15.18],[8.4,15.22],[8.36,16.42],[6.79,17.32],[4.63,16.39],[2.43,17.36],[0.53,16.48],[-1.6,17.4],[-3.57,16.58],[-5.34,17.44],[-7.16,16.55],[-7.2,15.35],[-8.26,15.28],[-8.94,13.43],[-8.13,11.65],[-9.01,9.6],[-8.19,7.5],[-9.08,5.46],[-8.25,3.59],[-9.15,1.61],[-8.3,-0.41],[-9.22,-2.38],[-8.36,-4.32],[-9.29,-6.32],[-8.42,-8.37],[-9.36,-10.27]],
  [[-3.58,-6.4],[-1.51,-7.08],[0.3,-6.28],[2.42,-7.14],[4.08,-6.53],[4.86,-4.4],[4.1,-2.61],[4.96,-0.56],[4.23,1.46],[4.93,3.53],[4.29,5.3],[2.24,6.26],[0.37,5.51],[-1.82,6.3],[-3.17,5.44],[-4.04,3.94],[-3.3,1.79],[-4.14,-0.44],[-3.36,-2.41],[-4.23,-4.51]],
  [[12.21,-16.21],[19.62,-16.21],[31.26,-16.39],[33.49,-16.43],[33.67,-4.92],[17.21,-4.66],[17.08,-13.23],[12.33,-13.16],[12.84,-14.38]],
  [[19.62,-16.21],[19.48,-23.77],[31.06,-23.99],[31.26,-16.39]],
  [[35.78,-0.97],[35.89,13.42],[16.11,13.62],[15.69,-0.7]],
  [[11.56,-42.13],[11.59,-37.94],[3.78,-37.9],[3.79,-35.86],[3.81,-32.13],[-12.12,-32.04],[-12.14,-37.66],[-0.21,-37.73],[-0.22,-39.69],[-0.23,-42.06]]
];

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function northHarborTowerFootprints(origin = NORTH_HARBOR_TOWER_CENTRE) {
  const C = NORTH_HARBOR_TOWER_CENTRE, k = 111320 * Math.cos(origin[1] * Math.PI / 180), kc = 111320 * Math.cos(C[1] * Math.PI / 180);
  return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [(C[0] + x / kc - origin[0]) * k, (origin[1] - C[1]) * M_LAT + z]));
}

export function buildNorthHarborTower({ THREE, origin = NORTH_HARBOR_TOWER_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v + t)))).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Panels or pavers, each a slightly different shade, with thin joints. */
  const blocks = (base, spread, rows, cols, joint) => canvas(512, 512, (g, w, h) => {
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { g.fillStyle = tone(base, (hash(r * 31 + c) - 0.5) * spread); g.fillRect(c * bw, r * bh, bw + 1, bh + 1); }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, w, 2); for (let c = 0; c < cols; c++) g.fillRect(c * bw, 0, 2, h);
  });
  const speck = (base, a, b, n = 2600) => canvas(256, 256, (g, w) => { g.fillStyle = base; g.fillRect(0, 0, w, w); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(hash(i) * w, hash(i + 0.4) * w, 4, 4); } });
  /*
   * Glass for eight half bays by eight floors. The window is the lower 72% of each cell; the rest sits behind the concrete band. Each window has a low
   * opening pane under a taller fixed one, in dark frames, and a few have pale blinds.
   */
  const panes = canvas(1024, 1024, (g) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const n = r * 8 + c, x = c * 128, y = r * 128, t = (hash(n) - 0.5) * 18, top = y + 36;
    g.fillStyle = "#3d424c"; g.fillRect(x, y, 128, 128);
    g.fillStyle = tone([104, 118, 136], t); g.fillRect(x + 4, top + 3, 120, 60); g.fillStyle = tone([80, 88, 106], t); g.fillRect(x + 4, top + 67, 120, 21);
    if (hash(n + 90) < 0.1) { g.fillStyle = tone([176, 172, 160], t); g.fillRect(x + 4, top + 3, 120, 14 + hash(n + 40) * 40); }
    g.fillStyle = "#3d424c"; g.fillRect(x + (c % 2 ? 44 : 80), top, 4, 92);
  } });
  const lobby = canvas(256, 256, (g) => { g.fillStyle = "#6f7f8c"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#8a9aa5"; g.fillRect(0, 0, 256, 70); g.fillStyle = "#4b5056"; for (let i = 0; i < 2; i++) g.fillRect(i * 128, 0, 7, 256); g.fillRect(0, 70, 256, 7); });
  /* Skylight glass with pale bars. */
  const bars = canvas(128, 128, (g) => { g.fillStyle = "#7f9aa8"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#d3d2c8"; g.fillRect(0, 0, 10, 128); g.fillRect(64, 0, 8, 128); });
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const M = {
    concrete: mat({ map: speck("#e2d7c1", "rgba(150,136,110,0.07)", "rgba(255,252,240,0.12)") }), band: mat({ color: "#e8dec9" }), reveal: mat({ color: "#d3c8b1" }), glass: mat({ map: panes, roughness: 0.55 }), frame: mat({ color: "#454a54" }),
    lobby: mat({ map: lobby, roughness: 0.55 }), soffit: mat({ color: "#c9c2b2" }), pavers: mat({ map: blocks([228, 219, 202], 30, 12, 12, "rgba(150,136,112,0.3)") }), upper: mat({ map: blocks([216, 204, 184], 34, 12, 12, "rgba(150,136,112,0.35)") }),
    track: mat({ color: "#a69c88" }), dark: mat({ color: "#565a5e" }), white: mat({ color: "#eeeeea" }), steel: mat({ color: "#b9bdbf", roughness: 0.6, metalness: 0.1 }), wall: mat({ map: blocks([220, 211, 194], 10, 4, 4, "rgba(140,128,106,0.35)") }),
    sky: mat({ map: bars, roughness: 0.55 }), blue: mat({ color: "#6f8da3", roughness: 0.55 }), paving: mat({ map: blocks([200, 194, 182], 12, 8, 8, "rgba(130,122,108,0.35)") }), drive: mat({ color: "#a5a6a4" }),
    grass: mat({ map: speck("#86a855", "rgba(60,96,34,0.25)", "rgba(170,196,110,0.25)") }), leaf: mat({ map: speck("#6b9a49", "rgba(40,74,26,0.3)", "rgba(160,194,100,0.3)") })
  };
  /* Metres covered by one repeat of each tiled texture, across and up. */
  const SIZE = { concrete: [7, 7], pavers: [9, 9], upper: [9, 9], lobby: [3.96, 4.5], wall: [6, 6], sky: [2.4, 2.4], paving: [8, 8], grass: [6, 6], leaf: [2, 2] };

  /* ---------- drawing helpers: everything is collected per material, then merged ---------- */
  const heap = {}, bin = (m) => heap[m] ||= { pos: [], nor: [], uv: [] };
  /* One triangle, turned to face the way of the hint. Without uvs, its texture is laid out in metres. */
  const tri = (m, p, q, r, hint, uvs) => {
    const a = q.map((v, i) => v - p[i]), b = r.map((v, i) => v - p[i]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((v) => v / l); let pts = [p, q, r], t = uvs;
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { n = n.map((v) => -v); pts = [p, r, q]; if (t) t = [t[0], t[2], t[1]]; }
    const [sx, sy] = SIZE[m] || [4, 4]; if (!t) t = pts.map(([x, y, z]) => Math.abs(n[1]) > 0.9 ? [x / sx, z / sy] : Math.abs(n[0]) > Math.abs(n[2]) ? [z / sx, y / sy] : [x / sx, y / sy]);
    const h = bin(m); for (let i = 0; i < 3; i++) { h.pos.push(...pts[i]); h.nor.push(...n); h.uv.push(...t[i]); }
  };
  const quad = (m, a, b, c, d, hint, uv) => { tri(m, a, b, c, hint, uv && [uv[0], uv[1], uv[2]]); tri(m, a, c, d, hint, uv && [uv[0], uv[2], uv[3]]); };
  /* A flat polygon, cut into triangles. at turns its 2D points into 3D. */
  const flat = (m, ring, at, hint, uv) => { const V = ring.map(([x, y]) => new THREE.Vector2(x, y)); for (const f of THREE.ShapeUtils.triangulateShape(V, [])) tri(m, ...f.map((i) => at(ring[i])), hint, uv && f.map((i) => uv(ring[i]))); };
  /* An upright block on any outline [[u, v], ...]; no underside. */
  const prism = (m, ring, y0, y1, top = m) => {
    const area = ring.reduce((s, [x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; return s + x * Z - X * z; }, 0), sg = Math.sign(area);
    if (top) flat(top, ring, ([x, z]) => [x, y1, z], [0, 1, 0]);
    if (m) ring.forEach(([x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; quad(m, [x, y0, z], [X, y0, Z], [X, y1, Z], [x, y1, z], [sg * (Z - z), 0, -sg * (X - x)]); });
  };
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const box = (m, u0, u1, v0, v1, y0, y1, top = m) => prism(m, rect(u0, u1, v0, v1), y0, y1, top);
  const solid = (m, geo, x, y, z) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, t = g.attributes.uv, h = bin(m); for (let i = 0; i < p.count; i++) { h.pos.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); h.nor.push(n.getX(i), n.getY(i), n.getZ(i)); h.uv.push(t.getX(i), t.getY(i)); } };
  const ringPts = (cx, cz, r, a0 = 0, a1 = 2 * Math.PI, n = 24) => Array.from({ length: n + (a1 - a0 < 6.28 ? 1 : 0) }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
  /* A low rim just inside a rectangle's edges. */
  const rim = (m, u0, u1, v0, v1, y0, y1, t = 0.5) => { box(m, u0, u1, v0, v0 + t, y0, y1); box(m, u0, u1, v1 - t, v1, y0, y1); box(m, u0, u0 + t, v0 + t, v1 - t, y0, y1); box(m, u1 - t, u1, v0 + t, v1 - t, y0, y1); };

  /* An OpenStreetMap ring, turned into the tower's own u and v. */
  const own = (ring) => ring.map(([x, z]) => { const a = x - TOWER[0], b = z - TOWER[1], c = Math.cos(TURN), s = Math.sin(TURN); return [a * c - b * s, a * s + b * c]; });
  /* A flat polygon with one rectangular hole. */
  const holed = (m, ring, hole, y) => { const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [...ring, ...hole]; for (const f of THREE.ShapeUtils.triangulateShape(V(ring), [V(hole)])) tri(m, ...f.map((i) => [all[i][0], y, all[i][1]]), [0, 1, 0]); };

  /* ==================== the tower ==================== */
  const LONG = 12, SHORT = 6, PL = 43.56 / 11, PS = 19.95 / 5, PU = 12.66, PV = 24.52, VU = 11.78, VV = 23.63;   // bays, their spacing, how far out the peaks and valleys reach
  const FLOORS = 54, SILL = 6.6, FL = 2.633, WIN = 1.9, TOP = 150.9, DECK = 150.6, HEAD = 4.5, PIER = 0.48, DEEP = 0.3;
  /* The zigzag outline, clockwise from above: along each side a peak at every bay's middle, a valley between bays, and a valley at each corner. */
  const zig = [];
  const run = (n, at) => { for (let i = 0; i < n; i++) { zig.push({ p: at(i, true), peak: true }); if (i < n - 1) zig.push({ p: at(i + 0.5, false) }); } };
  const L0 = -PL * (LONG - 1) / 2, S0 = -PS * (SHORT - 1) / 2, corner = (a, b) => zig.push({ p: [a * 11.8, b * 23.68] });
  run(LONG, (i, k) => [k ? PU : VU, L0 + i * PL]); corner(1, 1); run(SHORT, (i, k) => [-S0 - i * PS, k ? PV : VV]); corner(-1, 1);
  run(LONG, (i, k) => [k ? -PU : -VU, -L0 - i * PL]); corner(-1, -1); run(SHORT, (i, k) => [S0 + i * PS, k ? -PV : -VV]); corner(1, -1);
  const N = zig.length, normal = (i) => { const [a, b] = zig[i % N].p, [c, d] = zig[(i + 1) % N].p, l = Math.hypot(c - a, d - b); return [(d - b) / l, (a - c) / l, l]; };
  /* The point q metres behind corner i of the outline, measured square to both its walls. */
  const inner = (i, q) => { const a = normal((i + N - 1) % N), b = normal(i % N), k = q / (1 + a[0] * b[0] + a[1] * b[1]), p = zig[i % N].p; return [p[0] - (a[0] + b[0]) * k, p[1] - (a[1] + b[1]) * k]; };
  const wall = (m, a, b, y0, y1, h, uv) => quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [h[0], 0, h[1]], uv);
  const lid = (m, a, b, c, d, y, up) => quad(m, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], [0, up, 0]);
  /*
   * Half a bay at a time: a full-height pier beside the valley, glass set back behind it and folded at the peak, then a concrete band under each window.
   * The bands have real tops and undersides, so each one shades the glass below it.
   */
  for (let i = 0; i < N; i++) {
    const A = zig[i], j = (i + 1) % N, [nx, nz, len] = normal(i), n = [nx, nz], pk = A.peak ? i : j, vl = A.peak ? j : i, P = zig[pk].p, V = zig[vl].p;
    const d = [(P[0] - V[0]) / len, (P[1] - V[1]) / len], E = [V[0] + d[0] * PIER, V[1] + d[1] * PIER], Ei = [E[0] - nx * DEEP, E[1] - nz * DEEP], Pi = inner(pk, DEEP), top = SILL + (FLOORS - 1) * FL + WIN;
    wall("concrete", V, E, HEAD, TOP, n); wall("reveal", E, Ei, SILL, top, d); wall("concrete", E, P, HEAD, SILL, n); wall("concrete", E, P, top, TOP, n);
    const u0 = (i * 3 % 8) / 8, u1 = u0 + 1 / 8, v1 = (top - SILL) / FL / 8; wall("glass", Ei, Pi, SILL, top, n, [[u0, 0], [u1, 0], [u1, v1], [u0, v1]]);
    lid("reveal", E, P, Pi, Ei, SILL, 1); lid("reveal", E, P, Pi, Ei, top, -1);
    for (let f = 1; f < FLOORS; f++) { const y = SILL + f * FL, b = y - FL + WIN; wall("band", E, P, b, y, n); lid("band", E, P, Pi, Ei, y, 1); lid("reveal", E, P, Pi, Ei, b, -1); }
  }
  /* A slim dark post where the two panes meet at each peak. */
  zig.forEach((z, i) => { if (!z.peak) return; const a = inner(i, DEEP - 0.07), b = normal((i + N - 1) % N), c = normal(i), t = 0.09, p = inner(i, DEEP + 0.05); prism("frame", [a, [a[0] - b[1] * -t - b[0] * 0.1, a[1] + b[0] * -t - b[1] * 0.1], p, [a[0] + c[1] * -t - c[0] * 0.1, a[1] - c[0] * -t - c[1] * 0.1]], SILL, SILL + (FLOORS - 1) * FL + WIN, null); });
  /* The ground floor: glass set back under the tower, with a column at every second pier. */
  flat("soffit", zig.map((z) => z.p), ([a, b]) => [a, HEAD, b], [0, -1, 0]); prism("lobby", rect(-10, 10, -21.9, 21.9), 0, HEAD - 0.02, null);
  for (const s of [-1, 1]) {
    for (const k of [-4, -2, 0, 2, 4]) box("concrete", Math.min(s * 10.7, s * 11.7), Math.max(s * 10.7, s * 11.7), k * PL - 0.5, k * PL + 0.5, 0, HEAD, null);
    for (const k of [-1, 1]) { box("concrete", k * PS - 0.5, k * PS + 0.5, Math.min(s * 22.5, s * 23.5), Math.max(s * 22.5, s * 23.5), 0, HEAD, null); const [a, b] = [k * 11, s * 22.9]; box("concrete", a - 0.65, a + 0.65, b - 0.65, b + 0.65, 0, HEAD, null); }
  }

  /* ---------- the roof ---------- */
  const rimIn = zig.map((_, i) => inner(i, 0.35)); flat("pavers", rimIn, ([a, b]) => [a, DECK, b], [0, 1, 0]);
  zig.forEach((z, i) => { const j = (i + 1) % N, n = normal(i); lid("band", z.p, zig[j].p, rimIn[j], rimIn[i], TOP, 1); wall("reveal", rimIn[i], rimIn[j], DECK, TOP, [-n[0], -n[1]]); });
  /* Two low rails run round the roof's edge, with cut corners. */
  for (const [a, b] of [[10.9, 22.8], [10.2, 22.1]]) {
    const o = (q) => { const x = a - q, y = b - q, c = 1.1 - q * 0.6; return [[x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c], [-x + c, -y], [x - c, -y]]; }, O = o(0), I = o(0.22);
    O.forEach((p, i) => { const j = (i + 1) % 8, h = [p[0] + O[j][0], p[1] + O[j][1]]; lid("track", p, O[j], I[j], I[i], DECK + 0.2, 1); wall("track", p, O[j], DECK, DECK + 0.2, h); wall("track", I[i], I[j], DECK, DECK + 0.2, [-h[0], -h[1]]); });
  }
  /* The upper tier and the penthouse, both with the same zigzag walls. */
  const tier = own(RINGS[1]), pent = own(RINGS[2]), T1 = 154.7, T2 = 158.6, W = [4.95, 8.5, -6.4, 6];
  const pull = (ring, q) => ring.map(([a, b]) => { const l = Math.hypot(a, b); return [a - a / l * q, b - b / l * q]; });
  /* A low edge round a zigzag roof. */
  const edge = (ring, y, h) => { const I = pull(ring, 0.35); ring.forEach((p, i) => { const j = (i + 1) % ring.length, o = [p[0] + ring[j][0], p[1] + ring[j][1]]; lid("band", p, ring[j], I[j], I[i], y + h, 1); wall("concrete", p, ring[j], y, y + h, o); wall("reveal", I[i], I[j], y, y + h, [-o[0], -o[1]]); }); };
  prism("concrete", tier, DECK, T1, null); holed("pavers", tier, rect(...W), T1); edge(tier, T1, 0.3);
  prism("concrete", pent, T1, T2, "upper"); edge(pent, T2, 0.3);
  /* The open well east of the penthouse, with a white cooling tower and its two fans. */
  const WF = 152; for (const [a, b, h] of [[[W[0], W[2]], [W[1], W[2]], [0, 1]], [[W[0], W[3]], [W[1], W[3]], [0, -1]], [[W[0], W[2]], [W[0], W[3]], [1, 0]], [[W[1], W[2]], [W[1], W[3]], [-1, 0]]]) wall("reveal", a, b, WF, T1, h);
  flat("dark", rect(...W), ([a, b]) => [a, WF, b], [0, 1, 0]); box("white", 5.2, 8.3, -3.8, 3.6, WF, 155.2);
  for (const v of [-2, 1.8]) { solid("steel", new THREE.CylinderGeometry(1.35, 1.35, 0.5, 20, 1), 6.75, 155.45, v); solid("dark", new THREE.CylinderGeometry(1.15, 1.15, 0.08, 20), 6.75, 155.76, v); for (let k = 0; k < 3; k++) solid("white", new THREE.BoxGeometry(2.1, 0.06, 0.24).rotateY(k * Math.PI / 3 + v), 6.75, 155.86 + k * 0.07, v); solid("steel", new THREE.CylinderGeometry(0.25, 0.25, 0.3, 8), 6.75, 156.1, v); }
  /* Small hatches and vents, placed from the aerial, and two thin aerials on the penthouse. */
  for (const [u, v, a, b, h] of [[-6.6, -9.4, 1.6, 1.4, 0.6], [-1.3, -15.2, 1.2, 1.1, 0.6], [-6.2, 8.2, 1.3, 3, 0.5], [2.5, 12.8, 0.7, 0.7, 0.7], [4.8, -10.2, 0.8, 0.8, 0.7]]) box("steel", u - a / 2, u + a / 2, v - b / 2, v + b / 2, T1, T1 + h);
  for (const [u, v, a, b, h] of [[2.2, -4.2, 1.9, 1.3, 0.8], [-2.4, -2.7, 1.2, 1.2, 0.5], [0.6, 2.2, 1.4, 1, 0.4]]) box("steel", u - a / 2, u + a / 2, v - b / 2, v + b / 2, T2, T2 + h);
  for (const [u, v, h] of [[-2.2, 3.6, 3.6], [1.6, 0, 2.6]]) solid("steel", new THREE.CylinderGeometry(0.05, 0.08, h, 6), u, T2 + h / 2, v);

  /* ==================== the podium and grounds ==================== */
  /* Paving, with the lower court to the south-east left level with the street because the map has no terrain. */
  box("paving", -12.9, 36.4, -25.6, 26.4, -0.3, 0.05, "paving"); box("drive", -12.9, 36.4, -31, -25.6, -0.3, 0.08);
  /* A long glass-roofed pool house joined to the tower by a link. */
  prism("wall", own(RINGS[3]), 0.05, 3.6, "pavers"); box("wall", 20.4, 32.6, -23.2, -6.6, 0.05, 5, "pavers");
  for (let i = 0; i < 3; i++) { const a = -23 + i * 3.6, b = a + 3.3; quad("sky", [20.8, 5.1, b], [32.2, 5.1, b], [32.2, 6, a], [20.8, 6, a], [0, 1, 0.2]); quad("frame", [20.8, 5.02, a], [32.2, 5.02, a], [32.2, 6, a], [20.8, 6, a], [0, 0, -1]); for (const [x, s] of [[20.8, -1], [32.2, 1]]) { tri("blue", [x, 5.02, a], [x, 5.02, b], [x, 6, a], [s, 0, 0]); } }
  for (let i = 0; i < 5; i++) { const x = 21.4 + i * 2.2; quad("lobby", [x, 0.6, -23.26], [x + 1.7, 0.6, -23.26], [x + 1.7, 4.2, -23.26], [x, 4.2, -23.26], [0, 0, -1]); }
  /* The skylit hall south of it: four long glass ridges in a paved roof. */
  prism("wall", own(RINGS[5]), 0.05, 3.1, "pavers"); box("band", 17.9, 33.1, 1.7, 12, 3.1, 3.4);
  for (let i = 0; i < 4; i++) { const a = 18.3 + i * 3.7, b = a + 3.3, c = (a + b) / 2, y = 3.45, r = 4.7, z0 = 2.1, z1 = 11.6; quad("sky", [a, y, z0], [a, y, z1], [c, r, z1 - 1.2], [c, r, z0 + 1.2], [-1, 1, 0], [[0, 0], [3, 0], [2.6, 1], [0.4, 1]]); quad("blue", [b, y, z0], [b, y, z1], [c, r, z1 - 1.2], [c, r, z0 + 1.2], [1, 1, 0]); tri("blue", [a, y, z0], [b, y, z0], [c, r, z0 + 1.2], [0, 1, -1]); tri("blue", [a, y, z1], [b, y, z1], [c, r, z1 - 1.2], [0, 1, 1]); }
  /* The covered garage ramp north of the drive. */
  prism("wall", own(RINGS[6]), -0.3, 2.1, "pavers");
  /* Lawn along Harbor Dr, and beds with low shrubs. */
  const bed = (a, b, c, d, m = "leaf") => { box("wall", a, b, c, d, 0, 0.45, null); box(m, a + 0.01, b - 0.01, c + 0.01, d - 0.01, 0, 0.5); if (m === "leaf") for (let i = 0, n = Math.max(1, Math.round((d - c) / 1.5)); i < n; i++) solid("leaf", new THREE.IcosahedronGeometry(0.65, 1).scale(1, 0.8, 1), (a + b) / 2 + (hash(i + a) - 0.5) * 0.7, 0.75, c + (i + 0.5) * (d - c) / n); };
  box("grass", -16.6, -12.95, -15, 23, -0.3, 0.2); bed(13.3, 15.1, -10.4, -2); bed(13.3, 16.2, -21, -17.6); bed(33.9, 35.3, -13, -3.4); box("grass", -11, 11, 24.9, 26.35, 0, 0.2);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "North Harbor Tower, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the building's own grid and move to the caller's origin. */
  const C = NORTH_HARBOR_TOWER_CENTRE; g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180) + TOWER[0], 0, (origin[1] - C[1]) * M_LAT + TOWER[1]);
  return g;
}
