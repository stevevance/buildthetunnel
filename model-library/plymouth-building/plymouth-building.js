/*
 * The Plymouth Building, 417 S Dearborn St, Chicago: an 11-story steel-frame loft building by Simeon B. Eisendrath, 1899, whose
 * Dearborn St front got its Gothic terra cotta in 1945 (W. Scott Armstrong). Apartments and hotel suites today; a Chicago Landmark (2016).
 * It replaces OpenStreetMap way 73651473. For Chicago Cityscape's Development Map.
 *
 * Streets: Dearborn St (west) and Plymouth Ct (east). The north wall is hidden by the Old Colony Building, and the south wall by the
 * Manhattan Building's wing up to 37.3 m. Both neighbors are finished models: this one stops 1 to 5 cm short of each.
 *
 * Where the numbers come from (sources: plymouth-building.md):
 *   - Measured, OpenStreetMap: the outline, 14.9 x 20.5 m, and its place.
 *   - Measured, the State's 2022 LiDAR above the street: roof 42.6 m, penthouse 46.4 m, its north box 47.9 m, the roof units' tops.
 *   - Scaled from a straight-on photo of Dearborn St (2020), +-0.3 m: every window, band, arch, pinnacle and the gable.
 *   - Photos of 2013 and 2017: the Plymouth Ct front, its iron shopfront and its fire escape. Heights there follow the Dearborn floors.
 *   - The 2025 aerial: the layout of the roof.
 * Assumed: relief depths, the shopfront's small parts, the penthouse walls, blinds, grime.
 * 20,124 triangles, 25 materials.
 * y = 0 is the sidewalk, about 180.77 m NAVD88, as in both neighbors.
 * No lettering, figures, signs or artwork: carved shields and leaves are plain bosses, and the entrance header is blank.
 */
export const PLYMOUTH_BUILDING_CENTRE = [-87.628986, 41.876339];
export const PLYMOUTH_BUILDING_BBOX = [-87.629117, 41.876267, -87.628846, 41.876411];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.876339 * Math.PI / 180);
const TURN = 0.018;                                  // the walls' turn from the compass, radians, halfway between the neighbors' two walls
const XF = 10.2, NZ = 7.42, SZ = 7.46, W = NZ + SZ;  // half the depth; the north and south walls from the center; the width of a street front
/* OpenStreetMap way 73651473, meters east and south of the center */
const OUTLINE = [[10.39, 7.25], [10.38, 6.21], [10.24, -1.77], [10.15, -6.52], [10.14, -7.61], [-10.44, -7.29], [-10.28, 0.2], [-10.12, 7.67], [10.39, 7.25]];

/* Window sills and heads above the sidewalk by floor, 3 to 11; the first three entries are not used. */
const SILL = [0, 0, 0, 8.72, 12.5, 16.45, 20.07, 23.74, 27.2, 30.65, 34.4, 39.45];
const HEAD = [0, 0, 0, 11.2, 15.1, 18.8, 22.45, 26.0, 29.35, 32.75, 36.3, 41.35];
const BAY = [[0.97, 4.7], [5.6, 9.33], [10.23, 13.96]];   // the three window bays, measured along a street front
const BASE = 8.55, ROOF = 42.6, COPE = 43.15, PENT = 46.4;

/* The outline this model replaces, as a closed ring of local meters round origin. */
export function plymouthBuildingFootprints(origin = PLYMOUTH_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = PLYMOUTH_BUILDING_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}
export const plymouthBuildingBuildingFootprints = plymouthBuildingFootprints;   // the name the shared tools look for
export const plymouthBuildingSite = plymouthBuildingFootprints;

export function buildPlymouthBuilding({ THREE, origin = PLYMOUTH_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Flashed brick in running bond: each brick takes one of the given tones. */
  const brick = (tones, nx, ny, joint, seed) => canvas(512, 512, (g, w, h) => {
    const bw = w / nx, bh = h / ny;
    for (let j = 0; j < ny; j++) for (let i = -1; i < nx; i++) {
      g.fillStyle = tones[Math.floor(hash(((i + nx) % nx) * 57.31 + hash(j * 3.7 + seed) * 911) * tones.length)];
      g.fillRect((i + (j % 2) / 2) * bw, j * bh, bw + 1, bh + 1);
      g.fillStyle = joint; g.fillRect((i + (j % 2) / 2) * bw, j * bh, 1.2, bh);
    }
    g.fillStyle = joint; for (let j = 0; j < ny; j++) g.fillRect(0, j * bh, w, 1.4);
  });
  /* Terra-cotta blocks with thin joints and faint soot. */
  const blocks = (color, joint, seed) => canvas(256, 256, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = hash(i + seed) > 0.5 ? "rgba(90,55,30,0.05)" : "rgba(255,245,225,0.08)"; g.fillRect(hash(i + seed + 5) * w, hash(i + seed + 300) * h, 44, 12); }
    g.fillStyle = joint; for (const [x, y, a, b] of [[0, 0, w, 2], [0, 128, w, 2], [0, 0, 2, 128], [128, 128, 2, 128]]) g.fillRect(x, y, a, b);
  });
  /* Eight double-hung windows side by side: dark frames, greenish glass, some with blinds or curtains. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.8, 0.35, 0, 0.55, 0, 0.9, 0.2];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 80, 256);
      s.addColorStop(0, i % 3 ? "#6f8595" : "#4c5c68"); s.addColorStop(0.55, "#3c4a50"); s.addColorStop(1, "#2c3639"); g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = i % 2 ? "rgba(104,112,108,0.75)" : "rgba(140,146,138,0.6)"; g.fillRect(x, 0, 128, 256 * blind[i] * 0.5);
      if (i % 4 === 0) { g.fillStyle = "rgba(150,170,155,0.45)"; g.fillRect(x + 14, 128, 12, 128); g.fillRect(x + 100, 128, 12, 128); }
      g.strokeStyle = "#2b2624"; g.lineWidth = 17; g.strokeRect(x, 0, 128, 256); g.fillStyle = "#2b2624"; g.fillRect(x, 121, 128, 12);
      g.fillStyle = "rgba(255,255,255,0.14)"; g.fillRect(x + 9, 134, 110, 2);
    }
  });
  /* Shop and second-floor glass: a dark room behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 110, h); s.addColorStop(0, "#5d6e70"); s.addColorStop(0.5, "#37444a"); s.addColorStop(1, "#22292b");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(190,215,195,0.16)"; g.fillRect(0, 0, 40, h); g.fillStyle = "#26221f"; g.fillRect(0, 0, w, 7); g.fillRect(0, h - 7, w, 7); g.fillRect(0, 0, 7, h); g.fillRect(w - 7, 0, 7, h);
  });
  /* The rust-red dentil strip over the windows. One tile is 0.32 m wide. */
  const dentil = canvas(128, 64, (g, w, h) => { g.fillStyle = "#a96a4c"; g.fillRect(0, 0, w, h); g.fillStyle = "#6b3b2a"; for (let i = 0; i < 4; i++) g.fillRect(i * 32 + 17, 18, 13, 34); g.fillStyle = "#c58d69"; g.fillRect(0, 0, w, 8); });
  /* Louvers, for vents. One tile is 0.6 m high. */
  const louver = canvas(32, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = "#777873"; g.fillRect(0, i * 16, w, 9); g.fillStyle = "#343533"; g.fillRect(0, i * 16 + 9, w, 7); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(brick(["#dba56a", "#e0ab72", "#d7a066", "#e6b680", "#cf965f", "#dda76d", "#e2ae77"], 9, 26, "rgba(120,78,48,0.35)", 3), 0xffffff, 0.92),
    brickE: mat(brick(["#c98d5c", "#c18353", "#cf9764", "#b97a4d", "#c68a5a"], 9, 26, "rgba(100,60,38,0.38)", 44), 0xffffff, 0.92),
    brickT: mat(brick(["#c08763", "#b97f5b", "#c68e69", "#be8460"], 9, 26, "rgba(95,55,40,0.35)", 91), 0xffffff, 0.92),
    party: mat(brick(["#6b4d3e", "#57413a", "#7d5745", "#614739", "#70503f", "#4d3a33", "#86644f"], 10, 24, "rgba(40,28,24,0.5)", 12), 0xffffff, 0.95),
    tc: mat(blocks("#e8ac76", "rgba(130,80,45,0.35)", 7), 0xffffff, 0.8), pale: mat(blocks("#e3d1b6", "rgba(140,115,85,0.45)", 21), 0xffffff, 0.8),
    paleLt: mat(null, 0xe9d9c0, 0.8), rust: mat(null, 0xa5674a, 0.85), dentil: mat(dentil, 0xffffff, 0.85), shaft: mat(null, 0xc98d74, 0.85), cap: mat(null, 0xd9d3c4, 0.85),
    glass: mat(panes, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05), frame: mat(null, 0x2b2624, 0.7), door: mat(null, 0x7d4a2a, 0.7),
    iron: mat(null, 0x4a4742, 0.75, 0.1), escape: mat(null, 0x2a2a2b, 0.8, 0.1), louver: mat(louver, 0xffffff, 0.8, 0.1),
    coping: mat(null, 0x7f6554, 0.9), roof: mat(null, 0xc6c6c0, 0.95), white: mat(null, 0xe6e5df, 0.95), mat: mat(null, 0x5d605f, 0.95), wall: mat(null, 0xbdb9ae, 0.9),
    unit: mat(null, 0xc9ccca, 0.75, 0.1), fan: mat(null, 0x3b3d3e, 0.85),
  };
  /* The size of one texture tile in meters, for walls mapped by distance. */
  const TILE = { brick: [1.95, 1.95], brickE: [1.95, 1.95], brickT: [1.95, 1.95], party: [1.9, 1.9], tc: [1.1, 0.9], pale: [1.2, 1.1], dentil: [0.32, 0.17], louver: [0.6, 0.9] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat face, corners counterclockwise from outside; uv lists four [u, v] pairs. A corner may repeat to make a triangle. */
  const quad = (m, a, b, c, d, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    let n = cross(sub(c, a), sub(d, b)); const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]];
    const same = (p, q) => Math.hypot(...sub(p, q)) < 1e-6;
    for (const t of [[[a, 0], [b, 1], [c, 2]], [[a, 0], [c, 2], [d, 3]]]) {
      if (same(t[0][0], t[1][0]) || same(t[1][0], t[2][0]) || same(t[0][0], t[2][0])) continue;
      for (const [v, i] of t) { h.pos.push(...v); h.nor.push(...n); h.uv.push(...uv[i]); }
    }
  };
  /* A wall's own frame: s meters along it, y up, d meters out from it. (dx, dz) is the direction of s in plan; out is to its right-hand side. */
  const frame = (x, z, dx, dz) => ({ at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d] });
  /* Texture coordinates by distance for a face from (s0, y0) to (s1, y1). */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom), k (the back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), span(m, s0, s1, y0, y1));
    if (faces.includes("k")) quad(m, p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0), span(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), span(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), span(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  /* An upright shaft with n sides at (s, d); r1 is its radius at the top. */
  const shaft = (F, m, s, d, r, y0, y1, n = 8, r1 = r, cap = false) => {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * 2 * Math.PI, b = ((i + 1.5) / n) * 2 * Math.PI, at = (t, q, y) => F.at(s + Math.sin(t) * q, y, d + Math.cos(t) * q);
      quad(m, at(a, r, y0), at(b, r, y0), at(b, r1, y1), at(a, r1, y1));
      if (cap) quad(m, at(a, r1, y1), at(b, r1, y1), F.at(s, y1, d), F.at(s, y1, d));
    }
  };
  /* A square block that tapers from half-width r to r1. */
  const taper = (F, m, s, d, r, y0, y1, r1) => shaft(F, m, s, d, r * Math.SQRT2, y0, y1, 4, r1 * Math.SQRT2);
  /* A straight bar between two points in a wall's frame, square in section, t thick. */
  const bar = (F, m, [s0, y0, d0], [s1, y1, d1], t) => {
    const a = F.at(s0, y0, d0), b = F.at(s1, y1, d1), v = b.map((q, i) => q - a[i]), l = Math.hypot(...v), u = v.map((q) => q / l);
    const x = Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], c = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    let e = c(u, x); const el = Math.hypot(...e); e = e.map((q) => q / el * t / 2); const f = c(u, e);
    const k = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [0, 1, 2].map((n) => e[n] * i + f[n] * j)), add = (p, q) => p.map((o, i) => o + q[i]);
    for (let i = 0; i < 4; i++) quad(m, add(a, k[i]), add(a, k[(i + 1) % 4]), add(b, k[(i + 1) % 4]), add(b, k[i]));
  };
  /* A wall from s0 to s1 and y0 to y1 at depth d with rectangular holes [s0, s1, y0, y1], and the holes' sides going back by deep. */
  const wall = (F, m, s0, s1, y0, y1, holes, d = 0, deep = 0.3) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let j = 0; j + 1 < ys.length; j++) {
      const mid = (ys[j] + ys[j + 1]) / 2, row = holes.filter((h) => h[2] < mid && h[3] > mid).sort((a, b) => a[0] - b[0]); let s = s0;
      for (const h of [...row, [s1, s1]]) { if (h[0] - s > 1e-4) box(F, m, s, h[0], ys[j], ys[j + 1], d, d, "f"); s = h[1]; }
    }
    for (const [a, b, c, e] of holes) {
      const p = F.at, q = d - deep;
      quad(m, p(a, c, d), p(a, c, q), p(a, e, q), p(a, e, d), span(m, 0, deep, c, e)); quad(m, p(b, c, q), p(b, c, d), p(b, e, d), p(b, e, q), span(m, 0, deep, c, e));
      quad(m, p(a, c, d), p(b, c, d), p(b, c, q), p(a, c, q), span(m, a, b, 0, deep)); quad(m, p(a, e, q), p(b, e, q), p(b, e, d), p(a, e, d), span(m, a, b, 0, deep));
    }
  };
  let serial = 0;
  /* One double-hung window, picked from the eight painted ones. */
  const sash = (F, s0, s1, y0, y1, d) => { const k = Math.floor(hash(++serial) * 8), p = F.at; quad("glass", p(s0, y0, d), p(s1, y0, d), p(s1, y1, d), p(s0, y1, d), [[k / 8, 0], [(k + 1) / 8, 0], [(k + 1) / 8, 1], [k / 8, 1]]); };
  const pane = (F, s0, s1, y0, y1, d) => { const p = F.at; quad("shop", p(s0, y0, d), p(s1, y0, d), p(s1, y1, d), p(s0, y1, d)); };
  /*
   * A pointed ogee arch in relief: a rib along the curve, and a flat field from the curve up to the line at top. The arch springs at y0
   * and peaks at y1 over the span s0 to s1. d0 is the wall behind it, d1 the field's face; the rib stands 5 cm further out.
   */
  const ogee = (F, m, s0, s1, y0, y1, top, d0, d1, n = 6) => {
    const c = (s0 + s1) / 2, r = (s1 - s0) / 2, h = y1 - y0, half = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [t, 0.64 * Math.sin(t * 1.4) / Math.sin(1.4) + 0.36 * t ** 5]; });
    const pts = [...half.map(([t, v]) => [s0 + r * t, y0 + h * v]), ...half.slice(0, -1).reverse().map(([t, v]) => [s1 - r * t, y0 + h * v])], p = F.at, rib = Math.min(0.1, r * 0.26);
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]];
      if (top - Math.min(a[1], b[1]) > 0.02) quad(m, p(...a, d1), p(...b, d1), p(b[0], top, d1), p(a[0], top, d1), [[a[0], a[1]], [b[0], b[1]], [b[0], top], [a[0], top]]);
      quad(m, p(...a, d0), p(...b, d0), p(...b, d1 + 0.05), p(...a, d1 + 0.05));
      quad(m, p(...a, d1 + 0.05), p(...b, d1 + 0.05), p(b[0], b[1] + rib, d1 + 0.05), p(a[0], a[1] + rib, d1 + 0.05)); quad(m, p(a[0], a[1] + rib, d1 + 0.05), p(b[0], b[1] + rib, d1 + 0.05), p(b[0], b[1] + rib, d1), p(a[0], a[1] + rib, d1));
    }
    // the cusps: a small boss either side, low on the curve, and a drop at the peak
    if (r > 0.2) { for (const s of [-1, 1]) box(F, m, c + s * r * 0.62 - 0.04, c + s * r * 0.62 + 0.04, y0 + h * 0.3, y0 + h * 0.52, d0, d1 + 0.02, "flrb"); box(F, m, c - 0.03, c + 0.03, y1 - h * 0.22, y1 + 0.02, d0, d1 + 0.09); }
  };
  /* A row of n ogee arches between s0 and s1 with stiles between them. */
  const arcade = (F, m, s0, s1, n, y0, spring, peak, top, d0, d1, stile = 0.12) => {
    const w = (s1 - s0 - stile) / n;
    for (let i = 0; i <= n; i++) box(F, m, s0 + i * w, s0 + i * w + stile, y0, top, d0, d1, "flr");
    for (let i = 0; i < n; i++) ogee(F, m, s0 + i * w + stile, s0 + (i + 1) * w, spring, peak, top, d0, d1);
  };

  /* ---------- the walls ---------- */
  const DW = frame(-XF, -NZ, 0, 1), PE = frame(XF, SZ, 0, -1), S = frame(-XF, SZ - 0.025, 1, 0), N = frame(XF, -NZ + 0.025, -1, 0);   // Dearborn, Plymouth, south, north
  const PAIR = [[0.08, 1.66], [2.07, 3.65]], TRIO = [[0.04, 1.06], [1.355, 2.375], [2.67, 3.69]], REC = -0.14;         // windows within a bay; how far a bay is set back
  /* The window bays between the piers for floors 3 to 11, the same on both fronts except for the trim. */
  const bays = (F, brickM, west) => {
    const top = west ? 41.62 : COPE;
    for (const [s0, s1] of BAY) {
      const holes = [];
      for (let n = 3; n <= 11; n++) for (const [a, b] of n > 9 ? TRIO : PAIR) {
        if (west && n === 10) continue;
        holes.push([s0 + a, s0 + b, SILL[n], HEAD[n]]); sash(F, s0 + a, s0 + b, SILL[n], HEAD[n], REC - 0.26);
      }
      if (west) holes.push([s0 + 0.04, s1 - 0.04, SILL[10], HEAD[10]]);
      const split = west ? top : 33.6;
      wall(F, brickM, s0, s1, BASE - 0.1, split, holes.filter((h) => h[2] < split), REC, 0.26);
      if (!west) wall(F, "brickT", s0, s1, split, top, holes.filter((h) => h[2] > split), REC, 0.26);
      for (let n = 3; n <= 9; n++) { box(F, "dentil", s0, s1, HEAD[n] + 0.04, HEAD[n] + 0.21, REC, REC + 0.07); if (n > 3) box(F, "rust", s0, s1, SILL[n] - 0.15, SILL[n] - 0.02, REC, REC + 0.11); }
      if (west) {
        // floor 10: windows set well back behind two round shafts with pale caps
        const [a, b] = [s0 + 0.04, s1 - 0.04], q = F.at; quad("frame", q(a, SILL[10], REC - 0.26), q(b, SILL[10], REC - 0.26), q(b, HEAD[10], REC - 0.26), q(a, HEAD[10], REC - 0.26));
        for (const [c, e] of TRIO) sash(F, s0 + c, s0 + e, SILL[10], HEAD[10] - 0.12, REC - 0.2);
        for (const c of [1.21, 2.52]) { shaft(F, "shaft", s0 + c, REC - 0.06, 0.12, SILL[10], HEAD[10] - 0.22, 10); box(F, "cap", s0 + c - 0.17, s0 + c + 0.17, HEAD[10] - 0.22, HEAD[10], REC - 0.19, REC + 0.06); }
      }
    }
    // the pier faces between the bays
    [[0, BAY[0][0]], [BAY[0][1], BAY[1][0]], [BAY[1][1], BAY[2][0]], [BAY[2][1], W]].forEach(([a, b]) => {
      const f = "flr";
      box(F, brickM, a, b, BASE - 0.1, west ? top : 33.6, REC, 0, f); if (!west) box(F, "brickT", a, b, 33.6, top, REC, 0, f);
    });
  };
  bays(DW, "brick", true); bays(PE, "brickE", false);
  /* The side walls: hidden against the neighbors, except the south one above the Manhattan Building's wing. */
  box(N, "party", 0, 2 * XF, 0, ROOF, 0, 0, "f"); box(S, "party", 0.75, 2 * XF - 0.75, 0, 42.72, 0, 0, "f");
  box(S, "brick", 0, 0.75, BASE, 42.72, 0, 0, "f"); box(S, "pale", 0, 0.75, 0, BASE, 0, 0, "f"); box(S, "brickT", 2 * XF - 0.75, 2 * XF, 0, 42.72, 0, 0, "f");
  box(S, "coping", 0.36, 2 * XF - 0.36, 42.72, 42.86, -0.36, 0, "ftk");

  /* ---------- Dearborn St: the 1945 terra cotta ---------- */
  const PIER = [0.44, 5.15, 9.78, W - 0.44];            // the shafts' centers
  {
    const F = DW;
    /* floors 1 and 2, pale terra cotta standing 6 cm proud of the brick */
    const P3 = [[0.05, 0.65], [0.93, 2.8], [3.08, 3.68]], holes = [], D = 0.07, G = -0.3;
    BAY.forEach(([s0], i) => {
      for (const [a, b] of P3) {
        holes.push([s0 + a, s0 + b, 4.8, 7.2]); pane(F, s0 + a, s0 + b, 4.8, 7.2, G);
        if (i !== 1) { holes.push([s0 + a, s0 + b, 0.7, 3.15]); pane(F, s0 + a, s0 + b, 0.7, 3.15, G); }
      }
      for (const [a, b] of [P3[1]]) { box(F, "frame", s0 + a, s0 + a + 0.09, 4.8, 7.2, G, G + 0.08); box(F, "frame", s0 + b - 0.09, s0 + b, 4.8, 7.2, G, G + 0.08); }
    });
    const [d0, d1] = [BAY[1][0] + 0.32, BAY[1][1] - 0.32]; holes.push([d0, d1, 0, 2.05]);
    wall(F, "pale", 0, W, 0, BASE, holes, D, D - G); box(F, "pale", 0, W, 0, BASE, 0, D, "l"); quad("pale", F.at(W, 0, D), F.at(W, 0, 0), F.at(W, BASE, 0), F.at(W, BASE, D));
    // four wood doors with glass, and the blank header over them
    for (let i = 0; i < 4; i++) { const w = (d1 - d0) / 4, a = d0 + i * w; box(F, "door", a, a + w, 0, 2.05, G, G + 0.02, "f"); box(F, "shop", a + 0.17, a + w - 0.17, 0.35, 1.85, G, G + 0.07, "f"); box(F, "door", a - 0.04, a + 0.04, 0, 2.05, G, G + 0.12, "flr"); }
    box(F, "paleLt", d0 - 0.2, d1 + 0.2, 2.1, 3.12, D, 0.22); box(F, "paleLt", d0 - 0.28, d1 + 0.28, 3.12, 3.24, D, 0.32);
    // moldings: under and over the second floor windows, and the belt under the brick
    for (const [a, b, e] of [[4.36, 4.46, 0.17], [4.64, 4.78, 0.15], [7.26, 7.36, 0.16], [8.42, 8.55, 0.24]]) box(F, "paleLt", 0, W, a, b, D, e);
    box(F, "pale", 0, W, 0, 0.35, D, 0.12); quad("paleLt", F.at(0, BASE, 0.24), F.at(W, BASE, 0.24), F.at(W, BASE + 0.12, 0), F.at(0, BASE + 0.12, 0));
    // the two bands of small arches
    BAY.forEach(([s0, s1], i) => { arcade(F, "paleLt", s0 + 0.05, s1 - 0.05, 5, 7.5, 7.75, 8.16, 8.3, D, D + 0.06, 0.09); arcade(F, "paleLt", s0 + 0.05, s1 - 0.05, 5, i === 1 ? 3.9 : 3.5, i === 1 ? 3.95 : 3.72, 4.14, 4.27, D, D + 0.06, 0.09); });
    // slim colonettes on the piers, plain shields under them, small pinnacles on the belt
    PIER.forEach((s, i) => {
      shaft(F, "paleLt", s, D + 0.04, 0.1, i === 1 || i === 2 ? 3.5 : 2.4, 8.42, 6); const y = i === 1 || i === 2 ? 3.5 : 2.4; box(F, "paleLt", s - 0.17, s + 0.17, y - 0.12, y, D, 0.27); taper(F, "paleLt", s, D + 0.05, 0.05, y - 0.55, y - 0.12, 0.14);
      box(F, "paleLt", s - 0.17, s + 0.17, 8.55, 8.72, 0, 0.27); box(F, "paleLt", s - 0.1, s + 0.1, 8.72, 9.2, 0, 0.2); box(F, "paleLt", s - 0.15, s + 0.15, 9.2, 9.27, 0, 0.25); taper(F, "paleLt", s, 0.12, 0.085, 9.27, 9.95, 0.012);
    });
    for (const s of [BAY[1][0] - 0.02, BAY[1][1] + 0.02]) box(F, "iron", s - 0.1, s + 0.1, 1.75, 2.3, D, 0.24);   // the lanterns beside the entrance

    /* floor 10's belt, from which the Gothic top rises */
    box(F, "rust", 0, W, 34.1, 34.28, REC, 0.14); box(F, "tc", 0, W, 33.98, 34.1, REC, 0.08); box(F, "dentil", 0, W, 33.1, 33.27, REC, 0.06);
    for (const [s0, s1] of BAY) {
      /* the tall blind panels between floors 10 and 11 */
      const q = REC; box(F, "tc", s0, s1, 36.45, 36.62, q, q + 0.2); box(F, "tc", s0, s1, 36.62, 36.85, q, q + 0.09, "f");
      arcade(F, "tc", s0, s1, 3, 36.85, 38.2, 38.85, 39.08, q, q + 0.09, 0.17); box(F, "tc", s0, s1, 39.08, 39.22, q, q + 0.12); box(F, "rust", s0, s1, 39.28, 39.42, q, q + 0.24);
      box(F, "tc", s0, s1, 41.45, 41.62, q, q + 0.28);
    }
    /* the parapet: five small arches in each side bay */
    for (const [s0, s1] of [BAY[0], BAY[2]]) {
      box(F, "brick", s0, s1, 41.62, 42.95, REC - 0.2, REC, "f"); arcade(F, "tc", s0 + 0.05, s1 - 0.05, 5, 41.8, 42.35, 42.72, 42.84, REC, REC + 0.09, 0.11); box(F, "tc", s0, s1, 41.62, 41.8, REC, REC + 0.09, "ft");
      box(F, "tc", s0, s1, 42.84, 43.0, REC, REC + 0.14, "flrb"); box(F, "tc", s0, s1, 43.0, COPE, -0.48, REC + 0.22, "flrtbk"); box(F, "brick", s0, s1, ROOF - 0.05, 43.0, -0.42, -0.42, "k");
    }
    /* the middle bay: hanging arches, a molding, and the gable */
    {
      const [s0, s1] = BAY[1], c = (s0 + s1) / 2, y0 = 44.05, y1 = 47.78, p = F.at, q = REC, dF = q + 0.06, bk = -0.5;
      box(F, "brick", s0, s1, 41.62, 43.8, q, q, "f"); arcade(F, "tc", s0 + 0.06, s1 - 0.06, 5, 43.15, 43.2, 43.6, 43.72, q, q + 0.09, 0.1);
      for (let i = 1; i < 5; i++) { const s = s0 + 0.11 + i * 0.722; taper(F, "tc", s, q + 0.06, 0.03, 42.6, 42.85, 0.13); box(F, "tc", s - 0.14, s + 0.14, 42.85, 42.95, q, q + 0.22); taper(F, "tc", s, q + 0.06, 0.05, 42.95, 43.15, 0.07); }
      box(F, "tc", s0, s1, 43.72, 43.88, q, q + 0.2); box(F, "tc", s0, s1, 43.88, y0, bk, q + 0.32, "ftbk"); box(F, "brick", s0 - 0.45, s1 + 0.45, ROOF - 0.05, 43.88, bk + 0.04, bk + 0.04, "k");
      // the gable's field, front and back, and its raking copings
      const e = 0.04, uv = [[s0 / 1.95, 0], [s1 / 1.95, 0], [c / 1.95, 1.9], [c / 1.95, 1.9]];
      quad("brick", p(s0 + e, y0, q), p(s1 - e, y0, q), p(c, y1 - 0.2, q), p(c, y1 - 0.2, q), uv); quad("brick", p(s1 - e, y0, bk), p(s0 + e, y0, bk), p(c, y1 - 0.2, bk), p(c, y1 - 0.2, bk), uv);
      const L = Math.hypot(c - s0, y1 - y0), nx = (y1 - y0) / L, ny = (c - s0) / L;
      for (const k of [-1, 1]) {
        const lo = [c + k * (c - s0), y0], hi = [c, y1], out = (a, r) => [a[0] + k * nx * r, a[1] + ny * r], inn = (a, r) => [a[0] - k * nx * r, a[1] - ny * r];
        /* One raking band: from r0 inside the edge line to r1 outside it, between two depths. */
        const rake = (m, r0, r1, a0, a1) => {
          const A = inn(lo, r0), B = inn(hi, r0), Cc = out(hi, r1), E = out(lo, r1); B[0] = Cc[0] = c; A[1] = Math.max(A[1], y0); E[1] = y0; B[1] = y1 - r0 / ny; Cc[1] = y1 + r1 / ny;
          E[0] = lo[0]; const f = (a, b, d, g) => (k < 0 ? quad(m, a, b, d, g) : quad(m, b, a, g, d));
          f(p(...A, a1), p(...B, a1), p(...Cc, a1), p(...E, a1)); f(p(...B, a0), p(...A, a0), p(...E, a0), p(...Cc, a0)); f(p(...E, a1), p(...Cc, a1), p(...Cc, a0), p(...E, a0)); f(p(...B, a1), p(...A, a1), p(...A, a0), p(...B, a0));
        };
        rake("tc", 0.2, 0.0, bk - 0.02, q + 0.12); rake("tc", 0.0, 0.1, bk - 0.08, q + 0.24);
      }
      // three lancets: a tall one in the middle and a lower one each side, with quarter arches in the corners
      ogee(F, "tc", c - 0.46, c + 0.46, 46.0, 46.75, 46.8, q, dF); for (const k of [-1, 1]) {
        box(F, "tc", c + k * 0.52 - 0.06, c + k * 0.52 + 0.06, y0, 46.05, q, dF, "flr");
        const a = c + k * 0.92; ogee(F, "tc", a - 0.33, a + 0.33, 44.95, 45.5, 45.55, q, dF); box(F, "tc", c + k * 1.31 - 0.05, c + k * 1.31 + 0.05, y0, y0 + 0.75, q, dF, "flrt");
        const b = c + k * 1.5; ogee(F, "tc", b - 0.16, b + 0.16, 44.12, 44.4, 44.42, q, dF, 3);
      }
      // the finial
      box(F, "tc", c - 0.27, c + 0.27, 47.72, 47.92, -0.5, 0.12); box(F, "tc", c - 0.17, c + 0.17, 47.92, 48.12, -0.36, -0.02); taper(F, "tc", c, -0.19, 0.13, 48.12, 48.85, 0.02);
      for (let j = 0; j < 3; j++) for (const [u, v] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) { const r = 0.12 - j * 0.03; box(F, "tc", c + u * r - 0.035, c + u * r + 0.035, 48.2 + j * 0.2, 48.29 + j * 0.2, -0.19 + v * r - 0.035, -0.19 + v * r + 0.035, "flrtbk"); }
    }
    /* the piers' upper parts: corbel, niche, round shaft, cap, block and crocketed pinnacle */
    PIER.forEach((s, i) => {
      const up = i === 1 || i === 2 ? 0.27 : 0, w = 0.42, q = 0.0;
      taper(F, "tc", s, 0.02, 0.05, 32.45, 32.85, 0.2); box(F, "tc", s - 0.25, s + 0.25, 32.85, 33.0, q, 0.3); box(F, "rust", s - 0.33, s + 0.33, 33.0, 33.14, q, 0.36);
      box(F, "tc", s - 0.27, s + 0.27, 33.14, 34.3, q, 0.26, "flr"); ogee(F, "tc", s - 0.17, s + 0.17, 33.8, 34.08, 34.12, 0.26, 0.29, 3); box(F, "tc", s - 0.36, s + 0.36, 34.3, 34.46, q, 0.38); quad("tc", F.at(s - 0.36, 34.46, 0.38), F.at(s + 0.36, 34.46, 0.38), F.at(s + 0.2, 34.7, 0.1), F.at(s - 0.2, 34.7, 0.1));
      shaft(F, "tc", s, 0.08, 0.13, 34.46, 43.25 + up, 8); for (const k of [-1, 1]) box(F, "tc", s + k * 0.24 - 0.05, s + k * 0.24 + 0.05, 34.46, 43.25 + up, q, 0.07, "flr");
      box(F, "brick", s - w, s + w, 41.6, 43.25 + up, -0.5, 0, "flrk"); box(F, "tc", s - 0.43, s + 0.43, 43.25 + up, 43.42 + up, -0.55, 0.24, "flrtbk"); box(F, "tc", s - 0.43, s + 0.43, 43.42 + up, 43.5 + up, -0.55, 0.28, "flrtbk");
      box(F, "tc", s - 0.38, s + 0.38, 43.5 + up, 44.35 + up, -0.5, 0.12, "flrk"); shaft(F, "tc", s, 0.1, 0.1, 43.5 + up, 44.35 + up, 6); box(F, "tc", s - 0.43, s + 0.43, 44.35 + up, 44.5 + up, -0.55, 0.22, "flrtbk");
      box(F, "tc", s - 0.17, s + 0.17, 44.5 + up, 45.05 + up, -0.34, 0.0, "flrtk"); box(F, "tc", s - 0.21, s + 0.21, 45.05 + up, 45.12 + up, -0.38, 0.04, "flrtbk"); taper(F, "tc", s, -0.17, 0.13, 45.12 + up, 45.98 + up, 0.015);
      for (let j = 0; j < 3; j++) for (const [u, v] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) { const r = 0.12 - j * 0.032; box(F, "tc", s + u * r - 0.035, s + u * r + 0.035, 45.22 + up + j * 0.22, 45.31 + up + j * 0.22, -0.17 + v * r - 0.035, -0.17 + v * r + 0.035, "flrtbk"); }
    });
    // the brick behind the pier blocks, where a pier is wider than its block
    [[0.86, 0.97], [4.7, 4.73], [5.57, 5.6], [9.33, 9.36], [10.2, 10.23], [13.96, W - 0.86]].forEach(([a, b]) => box(F, "brick", a, b, 41.6, COPE - 0.03, -0.46, 0, "flrtk"));
  }

  /* ---------- Plymouth Ct ---------- */
  {
    const F = PE, G = -0.34;
    box(F, "rust", 0, W, 34.1, 34.26, REC, 0.12);                                        // the one belt, under floor 10
    for (const [s0, s1] of BAY) box(F, "rust", s0, s1, SILL[11] - 0.14, SILL[11] - 0.02, REC, REC + 0.1);
    box(F, "coping", 0, W, COPE, COPE + 0.14, -0.4, 0.07, "flrtbk"); box(F, "brickT", 0, W, ROOF - 0.05, COPE, -0.35, -0.35, "k"); quad("brickT", F.at(0, ROOF - 0.1, -0.35), F.at(0, ROOF - 0.1, 0), F.at(0, COPE, 0), F.at(0, COPE, -0.35)); quad("brickT", F.at(W, ROOF - 0.1, 0), F.at(W, ROOF - 0.1, -0.35), F.at(W, COPE, -0.35), F.at(W, COPE, 0));
    /* the two-story black iron shopfront: columns at the bay lines, tall second-floor windows, a scalloped band, a cornice */
    const cols = [[0, 0.62], [4.85, 5.45], [9.48, 10.08], [W - 0.62, W]];
    cols.forEach(([a, b], i) => { box(F, "iron", a, b, 0, 8.0, G, 0.06, "flr"); box(F, "iron", a - (i ? 0.05 : 0), b + (i < 3 ? 0.05 : 0), 0, 0.5, G, 0.14); box(F, "iron", a + 0.14, b - 0.14, 0.7, 3.5, 0.06, 0.12); box(F, "iron", a + 0.14, b - 0.14, 4.7, 7.4, 0.06, 0.12); box(F, "iron", a - (i ? 0.06 : 0), b + (i < 3 ? 0.06 : 0), 7.55, 7.75, G, 0.16); });
    for (let i = 0; i < 3; i++) {
      const a = cols[i][1], b = cols[i + 1][0], w = (b - a) / 3;
      pane(F, a, a + w, 4.55, 7.5, G); pane(F, a + w, a + 2 * w, 4.55, 7.5, G); pane(F, a + 2 * w, b, 4.55, 7.5, G);
      for (const k of [1, 2]) box(F, "iron", a + k * w - 0.07, a + k * w + 0.07, 4.55, 7.5, G, -0.16, "flr"); box(F, "iron", a, b, 6.72, 6.82, G, -0.2, "ftb");
      box(F, "iron", a, b, 7.5, 8.0, G, -0.02, "fb"); box(F, "iron", a, b, 3.5, 4.55, G, 0, "ftb"); box(F, "iron", a, b, 4.38, 4.5, 0, 0.1); box(F, "iron", a, b, 3.55, 3.64, 0, 0.08);
      for (let k = 0; k < 7; k++) { const c = a + (k + 0.5) * (b - a) / 7; ogee(F, "iron", c - 0.2, c + 0.2, 3.76, 4.14, 4.16, 0, 0.03, 3); }                     // the scallops, as plain arches
      if (i === 0) { box(F, "louver", a, b, 2.3, 3.5, G, G, "f"); box(F, "iron", a, b, 2.2, 2.34, G, -0.12, "ftb"); box(F, "iron", a, a + 2.4, 0, 2.2, G, G, "f"); box(F, "iron", a + 0.2, a + 1.15, 0.1, 2.1, G, G + 0.06, "flrt"); box(F, "iron", a + 1.25, a + 2.2, 0.1, 2.1, G, G + 0.06, "flrt"); pane(F, a + 2.4, b, 0, 2.2, G); }
      else { box(F, "iron", a, b, 0, 0.55, G, -0.1, "ft"); for (let k = 0; k < 3; k++) { pane(F, a + k * w, a + (k + 1) * w, 0.55, 2.55, G); pane(F, a + k * w, a + (k + 1) * w, 2.62, 3.5, G); if (k) box(F, "iron", a + k * w - 0.05, a + k * w + 0.05, 0.55, 3.5, G, -0.18, "flr"); } box(F, "iron", a, b, 2.5, 2.66, G, -0.16, "ftb"); }
    }
    for (const [a, b, e] of [[8.0, 8.12, 0.12], [8.12, 8.28, 0.3], [8.28, 8.42, 0.46]]) box(F, "iron", 0, W, a, b, REC, e); quad("iron", F.at(0, 8.42, 0.46), F.at(W, 8.42, 0.46), F.at(W, 8.6, 0), F.at(0, 8.6, 0));
    /* the fire escape on the north bay: a grated landing at each floor, and flights that all rise to the north */
    const a = 10.05, b = 14.35, dO = 1.12, dI = 0.12, m = "escape", land = [4.9, ...[3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => SILL[n] - 0.35)];
    land.forEach((y, i) => {
      const lo = i ? dI : 0.5;                                                          // the lowest landing hangs under the cornice, off the shopfront
      for (let k = 0; k <= 4; k++) { const d = lo + (dO - lo) * k / 4; bar(F, m, [a, y, d], [b, y, d], 0.05); }
      for (const s of [a, a + 1.1, a + 2.15, a + 3.2, b]) { bar(F, m, [s, y - 0.05, i ? 0 : 0.08], [s, y - 0.05, dO], 0.06); if (i) bar(F, m, [s, y - 0.8, -0.03], [s, y - 0.06, dO - 0.25], 0.04); }
      for (const h of [0.5, 0.98]) { bar(F, m, [a, y + h, dO], [b, y + h, dO], 0.045); for (const s of [a, b]) bar(F, m, [s, y + h, lo], [s, y + h, dO], 0.045); }
      for (let k = 0; k <= 12; k++) { const s = a + (b - a) * k / 12; bar(F, m, [s, y, dO], [s, y + 0.98, dO], k % 4 ? 0.022 : 0.05); }
      if (i + 1 < land.length) {
        const y1 = land[i + 1], s0 = a + 0.6, s1 = b - 0.75, n = 10;
        for (const d of [0.62, 1.04]) { bar(F, m, [s0, y, d], [s1, y1, d], 0.07); bar(F, m, [s0, y + 0.85, d], [s1, y1 + 0.85, d], 0.035); }
        for (let k = 1; k < n; k++) { const s = s0 + (s1 - s0) * k / n, v = y + (y1 - y) * k / n; box(F, m, s - 0.1, s + 0.1, v - 0.02, v + 0.02, 0.62, 1.04, "flrtb"); }
      }
    });
    { const y = land[9]; for (const s of [b - 0.55, b - 0.15]) { bar(F, m, [s, y, 0.3], [s, COPE + 1.0, 0.3], 0.045); bar(F, m, [s, COPE + 1.0, 0.3], [s, COPE + 1.0, -0.5], 0.045); bar(F, m, [s, COPE + 1.0, -0.5], [s, ROOF, -0.5], 0.045); } for (let k = 1; k < 14; k++) bar(F, m, [b - 0.55, y + k * 0.33, 0.3], [b - 0.15, y + k * 0.33, 0.3], 0.03); }
  }

  /* ---------- the roof ---------- */
  const R = frame(0, 0, 1, 0);                          // plan coordinates: s is east, d is south
  /* A block on the roof from its plan corners, with its own top material. */
  const block = (m, x0, x1, z0, z1, y0, y1, top = m) => { box(R, m, x0, x1, y0, y1, z0, z1, "flrk"); box(R, top, x0, x1, y0, y1, z0, z1, "t"); };
  box(R, "roof", -XF + 0.35, XF - 0.34, 0, ROOF, -NZ, SZ - 0.3, "t"); box(R, "white", -XF + 0.6, XF - 0.6, ROOF, ROOF + 0.06, 5.55, SZ - 0.45, "flrtk");
  /* the penthouse, against the Old Colony's wall */
  const [x0, x1, z0, z1] = [-6.3, 6.2, -NZ + 0.02, 3.8];
  block("wall", x0, x1, z0, z1, ROOF, PENT, "white");
  for (const [a, b, c, d] of [[x0 - 0.06, x1 + 0.06, z1 - 0.2, z1 + 0.06], [x0 - 0.06, x0 + 0.2, z0, z1 - 0.2], [x1 - 0.2, x1 + 0.06, z0, z1 - 0.2]]) block("unit", a, b, c, d, PENT - 0.12, PENT + 0.14, "white");
  box(R, "wall", x0 - 0.06, x1 + 0.06, PENT - 0.12, PENT - 0.12, z0 + 0.03, z1 + 0.06, "b");
  block("wall", -3.7, 2.4, z0, -4.7, PENT, 47.9, "white"); box(R, "unit", 1.1, 1.8, 47.9, 48.15, -6.4, -5.6, "flrtk");
  block("mat", -4.8, 3.0, -4.4, 2.2, PENT, PENT + 0.07);
  block("wall", 4.3, 7.9, -6.75, -4.5, ROOF, 44.85, "white");  /* An air unit with a row of n fans on top, on two rails. */
  const unit = (a, b, c, d, y, h, n) => {
    box(R, "fan", a + 0.1, b - 0.1, y, y + 0.18, c + 0.15, d - 0.15, "flrk"); box(R, "unit", a, b, y + 0.18, y + h, c, d, "flrtbk"); box(R, "louver", a + 0.12, b - 0.12, y + 0.4, y + h - 0.25, d, d + 0.05, "f"); box(R, "louver", a + 0.12, b - 0.12, y + 0.4, y + h - 0.25, c - 0.05, c, "k");
    const alongX = b - a > d - c; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, s = alongX ? a + (b - a) * t : (a + b) / 2, e = alongX ? (c + d) / 2 : c + (d - c) * t, r = Math.min(0.42, (alongX ? (b - a) / n : (d - c) / n) * 0.42); shaft(R, "unit", s, e, r, y + h, y + h + 0.1, 12); shaft(R, "fan", s, e, r * 0.92, y + h, y + h + 0.06, 12, r * 0.92, true); }
  };
  const PY = PENT + 0.07; unit(-4.4, -2.85, -2.45, -0.95, PY, 1.8, 2); unit(-2.25, -0.65, -2.45, -0.95, PY, 1.8, 2); unit(-0.1, 2.45, -2.45, -0.95, PY, 1.8, 3);
  unit(-3.4, -0.75, 0.35, 1.6, PY, 1.75, 3); unit(-0.3, 2.75, 0.35, 1.6, PY, 1.75, 4); unit(4.15, 5.25, 0.2, 2.5, PENT, 1.5, 3);
  box(R, "unit", 3.95, 4.95, PENT, PENT + 0.25, -3.7, -0.9, "flrtk"); box(R, "unit", 3.2, 3.5, PENT + 0.12, PENT + 0.42, -4.4, 2.2, "flrtbk");   // a skylight curb and a duct
  /* small things on the main roof: a hatch, vents, a door on the penthouse's east side */
  block("wall", 7.35, 8.35, -2.65, -1.05, ROOF, ROOF + 0.6, "mat"); box(R, "unit", x1, x1 + 0.05, ROOF, ROOF + 2.1, 1.0, 2.0, "flrtk"); box(R, "louver", x1, x1 + 0.05, ROOF + 0.9, ROOF + 2.4, -1.8, -0.2, "flrtk");
  for (const x of [-4.4, -1.7, 0.7, 3.2, 5.0]) box(R, "unit", x - 0.25, x + 0.25, ROOF, ROOF + 0.45, 4.35, 4.8, "flrtk");
  for (const [x, z] of [[-8.0, 1.9], [7.9, 2.2], [7.0, 4.6], [8.9, 0.6], [-8.6, -5.0]]) { shaft(R, "unit", x, z, 0.11, ROOF, ROOF + 0.7, 8); shaft(R, "unit", x, z, 0.2, ROOF + 0.7, ROOF + 0.82, 8, 0.2, true); }
  block("unit", 7.0, 7.9, 0.4, 1.4, ROOF, ROOF + 0.7); block("unit", 8.6, 9.3, 0.9, 1.9, ROOF, ROOF + 0.5);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "plymouth-building";
  for (const k in heap) {
    const h = heap[k], geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", h.pos, 3], ["normal", h.nor, 3], ["uv", h.uv, 2]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, M[k]); mesh.name = "plymouth-building-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  const C = PLYMOUTH_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
