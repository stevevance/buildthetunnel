/*
 * Millennium Park Plaza (Doral Plaza when it opened), 151-155 N Michigan Ave, Chicago: the 40-story apartment and office
 * tower by Martin Reinheimer / Reinheimer and Associates, 1982, with the three-story glass and gray metal shop building
 * (Lamar Johnson Collaborative, 2023-24) added on its Randolph St end. For Chicago Cityscape's Development Map; not in the film.
 *
 * Replaces OpenStreetMap ways 127107026 (the tower) and 228971614 (the addition). Way 234499258, Millennium Station and the
 * Pedway, is underground (layer -1), so it isn't drawn and isn't replaced.
 *
 * MEASURED: both outlines (OpenStreetMap); the main roof at 117.5-118.5 m, the penthouse at 123.5 m and the low north block at
 *   7.5 m (2022 LiDAR); the places and sizes of the roof dome, penthouse, terrace and units (Cook County aerial).
 * SCALED from open photos, with the camera's position worked out from the outline's corners: floor heights (3.48 m for offices,
 *   2.64 m for apartments), the open level between them, the south face's ribs and window strips, the bays on Michigan
 *   Ave, and every level of the addition. Good to about 0.3 m low down and 1 m along the far end of Michigan.
 * ASSUMED: the north face copies the south and the Beaubien side copies Michigan (only its edge shows in a photo); the
 *   Beaubien ground floor; the low north block's walls; the heights of small roof units; blinds and light grime.
 * About 6,400 triangles, 23 materials. Sources and notes: millennium-park-plaza.md.
 *
 * Coordinates: local metres, x east, y up, z south, round origin [lon, lat]. y = 0 is the Michigan Ave and Randolph St sidewalk,
 * the level of the main entrance. The streets under Randolph and Beaubien Ct aren't drawn.
 * Needs a browser: windows, concrete and roofs are painted on canvas.
 */
export const MILLENNIUM_PARK_PLAZA_CENTRE = [-87.624151, 41.885243];
export const MILLENNIUM_PARK_PLAZA_BBOX = [-87.624293, 41.884614, -87.623996, 41.885662];   // west, south, east, north
const KZ = 111070, kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
// OpenStreetMap: the tower, then the addition
const OSM = [
  [[-87.6240359,41.8856557], [-87.624011,41.8848485], [-87.6240357,41.8848351], [-87.624242,41.8848314], [-87.6242648,41.8848508], [-87.6242799,41.8856518], [-87.6240359,41.8856557]],
  [[-87.6242648,41.8848508], [-87.6242567,41.8846216], [-87.6240028,41.8846222], [-87.624011,41.8848485], [-87.6240357,41.8848351], [-87.624242,41.8848314], [-87.6242648,41.8848508]],
];

/** The basemap buildings this model replaces, as flat closed rings of local metres [x, z, x, z, ...] round origin. */
export function millenniumParkPlazaBuildingFootprints(origin = MILLENNIUM_PARK_PLAZA_CENTRE) {
  const k = kx(origin[1]);
  return OSM.map((ring) => ring.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}
export const millenniumParkPlazaSite = millenniumParkPlazaBuildingFootprints;

// ======== the plan, as [x, z] ========
const wx = (z) => -9.43 + ((z - 43.56) * 1.25) / 88.97, ex = (z) => 11.6 + ((z - 43.82) * 2.06) / 89.66;   // the long walls' lines
// The tower's eight corners, walked so each wall runs left to right as seen from outside: Michigan, SW, south, SE, Beaubien, NE, north, NW
const N0 = -36.5, N1 = -38.7;
const T = [[wx(N0), N0], [-9.43, 43.56], [-7.54, 45.72], [9.56, 45.31], [11.6, 43.82], [ex(N0 - 0.4), N0 - 0.4], [ex(N1) - 2, N1 - 0.4], [wx(N1) + 1.9, N1]];
const NB = [[-10.68, -45.41], [wx(N1) - 0.02, N1 + 0.3], [ex(N1) + 0.02, N1 + 0.3], [9.54, -45.84]];   // the low block at the Lake St end

// ======== heights, metres ========
const SOFFIT = 9.3, OFF = 3.48, OFFTOP = 30.6, OFFROWS = 6;   // the shop floors' ceiling; office floors
const RES = 32.8, FL = 2.64, ROWS = 31, BEAM = RES + FL * ROWS; // apartments: 32.8 up to 114.64
const TOPWIN = 115.6, TOPHEAD = 117.5, TOP = 118.4, DECK = 117.5, PENT = 123.5;

export function buildMillenniumParkPlaza({ THREE, origin = MILLENNIUM_PARK_PLAZA_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "millennium-park-plaza";
  const c0 = MILLENNIUM_PARK_PLAZA_CENTRE;
  root.position.set((c0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - c0[1]) * KZ);
  const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /*
   * A wall of windows: cols by rows floors to a tile. Each floor is a brown metal panel with a window over it, in a tan frame.
   * sill is the panel's share of the floor; low is the share of a window under its bar, which only some narrow windows have.
   */
  const windows = (cols, rows, sill, low, every, seed) => paint(1024, 1024, (g, W, H) => {
    const w = W / cols, h = H / rows, f = Math.max(3, w * (cols > 8 ? 0.09 : 0.035));
    g.fillStyle = "#97826f"; g.fillRect(0, 0, W, H);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = c * w + f, y = r * h, ww = w - 2 * f, wh = h * (1 - sill) - 4;
      g.fillStyle = rgb([113, 94, 86], 0.92 + rnd(c, r, seed) * 0.16); g.fillRect(x, y + h * (1 - sill) + 2, ww, h * sill - 4);   // panel
      const q = rnd(c, r, seed + 1), pale = q > 0.92, base = pale ? [146, 144, 134] : q > 0.6 ? [70, 76, 84] : [44, 49, 57];
      const s = g.createLinearGradient(0, y, 0, y + wh); s.addColorStop(0, rgb(base, 1.18)); s.addColorStop(1, rgb(base, 0.82));
      g.fillStyle = s; g.fillRect(x, y + 3, ww, wh - 3);
      if (!pale && rnd(c, r, seed + 2) > 0.55) { g.fillStyle = "rgba(176,170,156,0.5)"; g.fillRect(x, y + 3, ww, wh * (0.15 + 0.4 * rnd(c, r, seed + 3))); }   // a blind partly down
      if (c % every === 0) { g.fillStyle = "#8b7765"; g.fillRect(x, y + wh * (1 - low), ww, Math.max(3, h * 0.03)); }
    }
  });
  const concrete = paint(512, 512, (g, W, H) => {   // one tile is 4 m by one apartment floor, with the panel joint at its foot
    g.fillStyle = "#fdfcfa"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { g.fillStyle = rnd(i, 1) > 0.5 ? "rgba(120,100,76,0.10)" : "rgba(255,255,255,0.2)"; g.fillRect(rnd(i, 2) * W, rnd(i, 3) * H, 3, 3); }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(110,96,80," + (0.02 + rnd(i, 4) * 0.05) + ")"; g.fillRect(rnd(i, 5) * W, 0, 4 + rnd(i, 6) * 26, H); }
    g.fillStyle = "rgba(96,82,66,0.62)"; g.fillRect(0, H - 9, W, 9);
  });
  const metal = paint(512, 512, (g, W, H) => {      // gray panels, 3 m by 1.2 m; one tile is 6 m by 4.8 m
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { g.fillStyle = rgb([250, 250, 250], 0.95 + rnd(r, c, 5) * 0.05); g.fillRect((c * W) / 2, (r * H) / 4, W / 2, H / 4); }
    g.fillStyle = "rgba(20,22,26,0.5)"; for (let r = 0; r < 4; r++) g.fillRect(0, (r * H) / 4, W, 3); for (let c = 0; c < 2; c++) g.fillRect((c * W) / 2, 0, 3, H);
  });
  const glazing = paint(512, 512, (g, W, H) => {    // tall panes 1.5 m by 3 m; one tile is 6 m square
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const s = g.createLinearGradient(0, (r * H) / 2, 0, ((r + 1) * H) / 2), k = 0.86 + rnd(r, c, 8) * 0.2; s.addColorStop(0, rgb([236, 244, 248], k)); s.addColorStop(1, rgb([176, 192, 196], k));
      g.fillStyle = s; g.fillRect((c * W) / 4, (r * H) / 2, W / 4, H / 2);
    }
    g.fillStyle = "rgba(36,42,48,0.85)"; for (let c = 0; c < 4; c++) g.fillRect((c * W) / 4, 0, 6, H); for (let r = 0; r < 2; r++) g.fillRect(0, (r * H) / 2, W, 6);
  });
  const roofing = paint(1024, 1024, (g, W, H) => {  // a pale membrane with seams and stains; one tile is 24 m
    g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 150; i++) { const x = rnd(i, 21) * W, y = rnd(i, 22) * H, r = 14 + rnd(i, 23) * 80, s = g.createRadialGradient(x, y, r * 0.2, x, y, r); s.addColorStop(0, "rgba(116,108,92," + (0.05 + rnd(i, 24) * 0.13) + ")"); s.addColorStop(1, "rgba(116,108,92,0)"); g.fillStyle = s; g.fillRect(0, 0, W, H); }
    g.fillStyle = "rgba(110,106,96,0.3)"; for (let i = 0; i < 12; i++) g.fillRect(0, (i * H) / 12, W, 2);
  });
  const louver = paint(64, 256, (g, W, H) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(24,26,30,0.62)"; g.fillRect(0, i * 32 + 18, W, 14); } });
  const boards = paint(256, 256, (g, W, H) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = rgb([255, 250, 244], 0.86 + rnd(i, j, 3) * 0.14); g.fillRect(i * 32, j * 32, 31, 31); } });

  // ======== materials: [colour, map, metres per tile across and up, extras] ========
  const M = {
    resNarrow: [0xffffff, windows(16, 8, 0.38, 0.3, 3, 1), 16 * 1.12, 8 * FL], resWide: [0xffffff, windows(8, 8, 0.38, 0.24, 1, 11), 1, 8 * FL],
    offNarrow: [0xffffff, windows(16, 4, 0.47, 0.3, 3, 21), 16 * 1.12, 4 * OFF], offWide: [0xffffff, windows(6, 4, 0.47, 0.25, 1, 31), 1, 4 * OFF],
    concrete: [0xd3c9b7, concrete, 4, FL], rib: [0xe0d8c8], pier: [0xa8998a], mullion: [0x8d7a69], panel: [0x6e5d55], dark: [0x23252a], glassTop: [0x46525f],
    metal: [0x6b7178, metal, 6, 4.8], trim: [0x50565e], teal: [0x5a8c99, glazing, 6, 6], shop: [0x5a6a70, glazing, 6, 6], rail: [0x9dbab6],
    roof: [0xdedcd4, roofing, 24, 24], roofDark: [0x85877f, roofing, 24, 24], duct: [0xe9e8e4], unit: [0xc3beb0], louver: [0x6d747b, louver, 1, 1.6], terrace: [0xa8785a, boards, 5, 5], dome: [0x7f9a98, null, 1, 1, { side: THREE.DoubleSide }],
  };
  const bags = {}; for (const k in M) bags[k] = { p: [], n: [], t: [] };

  // ======== geometry: every triangle goes in its material's bag ========
  /** A flat convex polygon of [x, y, z] points, counter-clockwise from the side that shows; uv in metres. */
  const poly = (m, pts, uv) => {
    let nx = 0, ny = 0, nz = 0;
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); });
    const l = Math.hypot(nx, ny, nz); if (l < 1e-6) return;
    const B = bags[m], [, , su = 1, sv = 1] = M[m];
    for (let i = 1; i < pts.length - 1; i++) for (const k of [0, i, i + 1]) { B.p.push(...pts[k]); B.n.push(nx / l, ny / l, nz / l); B.t.push(uv ? uv[k][0] / su : 0, uv ? uv[k][1] / sv : 0); }
  };
  /** A wall's frame from plan point a to b, seen from outside left to right: at(u, y, d) is u metres along, d metres out. */
  const frame = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-e[1], e[0]];
    return { L, at: (u, y, d = 0) => [a[0] + e[0] * u + n[0] * d, y, a[1] + e[1] * u + n[1] * d] };
  };
  const face = (F, m, u0, u1, y0, y1, d = 0, o = [0, 0]) => poly(m, [F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d)], [[u0 + o[0], y0 + o[1]], [u1 + o[0], y0 + o[1]], [u1 + o[0], y1 + o[1]], [u0 + o[0], y1 + o[1]]]);
  /** One wide window per floor: fills the width with column c of a wide-window texture that has n columns. */
  const strip = (F, m, u0, u1, y0, y1, d, c, n, count = 1, oy = 0) => poly(m, [F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d)], [[c / n, y0 + oy], [(c + count) / n, y0 + oy], [(c + count) / n, y1 + oy], [c / n, y1 + oy]]);
  /** A box standing on a wall, from d0 to d1 out; ends picks its faces: f front, l left, r right, t top, b bottom, k back. */
  const box = (F, m, u0, u1, y0, y1, d0, d1, ends = "flrtb", top = m) => {
    const P = (u, y, d) => F.at(u, y, d), has = (c) => ends.includes(c), w = u1 - u0, h = y1 - y0, t = d1 - d0;
    if (has("f")) face(F, m, u0, u1, y0, y1, d1);
    if (has("k")) poly(m, [P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0)], [[0, y0], [w, y0], [w, y1], [0, y1]]);
    if (has("l")) poly(m, [P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0)], [[0, y0], [t, y0], [t, y1], [0, y1]]);
    if (has("r")) poly(m, [P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1)], [[0, y0], [t, y0], [t, y1], [0, y1]]);
    if (has("t")) poly(top, [P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0)], [[0, 0], [w, 0], [w, t], [0, t]]);
    if (has("b")) poly(m, [P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1)], [[0, 0], [w, 0], [w, t], [0, t]]);
  };
  /** A flat convex floor or ceiling over plan points; up picks the side that shows. */
  const flat = (m, ring, y, up = true) => {
    let s = 0; ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; s += a[0] * b[1] - b[0] * a[1]; });
    const r = (s < 0) === up ? ring : [...ring].reverse();
    poly(m, r.map(([x, z]) => [x, y, z]), r.map(([x, z]) => [x, z]));
  };
  const inset = (ring, d) => ring.map((p, i) => {   // move every wall of the ring in by d and find the new corners
    const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length], F = frame(a, p), G = frame(p, c);
    const [x1, , z1] = F.at(0, 0, -d), [x2, , z2] = F.at(1, 0, -d), [x3, , z3] = G.at(0, 0, -d), [x4, , z4] = G.at(1, 0, -d);
    const A = [x2 - x1, z2 - z1], B = [x4 - x3, z4 - z3], k = ((x3 - x1) * B[1] - (z3 - z1) * B[0]) / (A[0] * B[1] - A[1] * B[0]);
    return [x1 + A[0] * k, z1 + A[1] * k];
  });
  const walls = (ring) => ring.map((p, i) => frame(p, ring[(i + 1) % ring.length]));
  /** A plain block on the axis-aligned plan x0..x1, z0..z1. */
  const block = (m, x0, x1, z0, z1, y0, y1, top = m, bottom = "") => box(frame([x0, z1], [x1, z1]), m, 0, x1 - x0, y0, y1, -(z1 - z0), 0, "flrtk" + bottom, top);

  // ======== the tower ========
  const W = walls(T), [Wm, Wsw, Ws, Wse, We, Wne, Wn, Wnw] = W;
  /*
   * A long wall. Four shallow bays stand 0.4 m out from it, each with a one-window slanted end, above an open level that
   * separates the apartments from the six office floors. z of a point u along the wall is zOf(u); positions were read off the 2025 photo.
   */
  const longWall = (F, zOf, uOf, seed) => {
    const D = 0.4, piers = [24, 2, -20], bays = [[26, 33.7], [4, 11.7], [-18, -10.3], [-35.6, -31]];
    face(F, "offNarrow", 0, F.L, SOFFIT, SOFFIT + OFF * OFFROWS, 0, [seed * 5, -SOFFIT]);
    face(F, "panel", 0, F.L, SOFFIT + OFF * OFFROWS, OFFTOP, 0);
    for (const z of piers) { const u = uOf(z); box(F, "pier", u - 0.28, u + 0.28, SOFFIT - 1.1, OFFTOP + 0.05, -0.1, 0.32, "flrtb"); }
    const cuts = bays.map(([a, b]) => [uOf(a), uOf(b)].sort((p, q) => p - q)).sort((p, q) => p[0] - q[0]);
    const spans = []; let last = 0;                 // the flat stretches between the bays
    cuts.forEach(([a, b], i) => { spans.push([last, a - 0.6]); last = b + 0.6; });
    spans.push([last, F.L]);
    spans.forEach(([a, b], i) => {
      if (b - a < 0.3) return;
      face(F, "resNarrow", a, b, RES, BEAM, 0, [seed * 3 + i * 4.48, -RES]);
      for (const e of [a, b]) { if (e < 0.1 || e > F.L - 0.1) continue; const s = e === a ? 1 : -1, w = (e === a) === (seed === 1) ? 2 : 0.5; const [p, q] = [e, e + s * w].sort((x, y) => x - y); box(F, "pier", p, q, OFFTOP, TOPHEAD, -0.3, 0.14, "flrb"); }   // tan piers: wide on each bay's Randolph side, thin on its Lake side
      face(F, "panel", a, b, BEAM, TOPWIN, 0); strip(F, "glassTop", a, b, TOPWIN, TOPHEAD, 0, 0, 1);
      for (let u = a + (seed === 1 ? 2.24 : 1.12); u < b - (seed === 1 ? 0.7 : 2.2); u += 1.12) box(F, "mullion", u - 0.05, u + 0.05, RES, TOPHEAD, 0, 0.09, "flrb");
    });
    cuts.forEach(([a, b], i) => {
      face(F, "resNarrow", a, b, RES, BEAM, D, [seed * 7 + i * 6.72, -RES]);
      face(F, "panel", a, b, BEAM, TOPWIN, D); strip(F, "glassTop", a, b, TOPWIN, TOPHEAD, D, 0, 1);
      // the slanted ends, one window wide
      const el = frame([F.at(a - 0.6, 0)[0], F.at(a - 0.6, 0)[2]], [F.at(a, 0, D)[0], F.at(a, 0, D)[2]]), er = frame([F.at(b, 0, D)[0], F.at(b, 0, D)[2]], [F.at(b + 0.6, 0)[0], F.at(b + 0.6, 0)[2]]);
      for (const [E, c] of [[el, i], [er, i + 4]]) { strip(E, "resWide", 0, E.L, RES, BEAM, 0, c, 8, 1, -RES); face(E, "panel", 0, E.L, BEAM, TOPHEAD); }
      // the bay's underside, dark in every photo
      poly("dark", [F.at(a - 0.6, RES, 0), F.at(b + 0.6, RES, 0), F.at(b, RES, D), F.at(a, RES, D)]);
      for (let u = a + 1.12; u < b - 0.3; u += 1.12) box(F, "mullion", u - 0.05, u + 0.05, RES, TOPHEAD, D, D + 0.09, "flrb");
      box(F, "pier", (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, RES, TOPHEAD, D, D + 0.16, "flrb");
    });
    for (let u = 1.12; u < F.L - 0.3; u += 1.12) if (!piers.some((z) => Math.abs(uOf(z) - u) < 0.4)) box(F, "mullion", u - 0.05, u + 0.05, SOFFIT, OFFTOP, 0, 0.08, "flrtb");
  };
  longWall(Wm, (u) => N0 + u, (z) => (z - N0) * 1.0001, 1);
  longWall(We, (u) => 43.82 - u, (z) => (43.82 - z) * 1.0003, 2);

  // The four cut corners: one window wide; the open level wraps round them, and a small open balcony sits under the top floor
  [Wsw, Wse, Wne, Wnw].forEach((F, i) => {
    strip(F, "offWide", 0, F.L, SOFFIT, SOFFIT + OFF * OFFROWS, 0, i, 6, 1, -SOFFIT); face(F, "panel", 0, F.L, SOFFIT + OFF * OFFROWS, OFFTOP);
    strip(F, "resWide", 0, F.L, RES, BEAM - FL, 0, i * 2, 8, 1, -RES);
    face(F, "dark", 0, F.L, BEAM - FL, BEAM - 0.5, -1.4); poly("panel", [F.at(0, BEAM - FL, 0), F.at(F.L, BEAM - FL, 0), F.at(F.L, BEAM - FL, -1.4), F.at(0, BEAM - FL, -1.4)]);
    poly("dark", [F.at(0, BEAM - 0.5, -1.4), F.at(F.L, BEAM - 0.5, -1.4), F.at(F.L, BEAM - 0.5, 0), F.at(0, BEAM - 0.5, 0)]);
    { const a = BEAM - FL, b = BEAM - 0.5; poly("dark", [F.at(0, a, 0), F.at(0, a, -1.4), F.at(0, b, -1.4), F.at(0, b, 0)]); poly("dark", [F.at(F.L, a, -1.4), F.at(F.L, a, 0), F.at(F.L, b, 0), F.at(F.L, b, -1.4)]); }
    face(F, "panel", 0, F.L, BEAM - 0.5, TOPWIN); strip(F, "glassTop", 0, F.L, TOPWIN, TOPHEAD, 0, 0, 1);
    for (const u of [0.07, F.L - 0.07]) box(F, "mullion", u - 0.07, u + 0.07, SOFFIT, TOPHEAD, -0.02, 0.07, "flrb");
  });

  /*
   * The two ends: concrete with four strips of windows between triangular fins, over a square of office windows. Places
   * are shares of the face's width, read off the 2010 photo.
   */
  const endWall = (F, low) => {
    const at = (px) => ((px - 65) / 475) * F.L, R = -0.35, S0 = 32.4;
    const wins = [[178, 215], [238, 277], [327, 365], [389, 427]], P0 = at(178), P1 = at(427);
    const solid = [[65, 178], [215, 238], [277, 327], [365, 389], [427, 540]];
    solid.forEach(([a, b], i) => { const side = i === 0 || i === 4; face(F, side ? "concrete" : "rib", at(a), at(b), side ? low : S0, TOPHEAD, 0, [0, -RES]); });
    face(F, "rib", P0, P1, OFFTOP - 0.3, S0, 0);
    for (let u = P0 + 0.6; u < P1 - 0.2; u += 0.6) box(F, "pier", u - 0.02, u + 0.02, OFFTOP - 0.25, S0 - 0.02, 0, 0.03, "flr");   // grooves in the pale band
    poly("rib", [F.at(P0, OFFTOP - 0.3, R), F.at(P1, OFFTOP - 0.3, R), F.at(P1, OFFTOP - 0.3, 0), F.at(P0, OFFTOP - 0.3, 0)]);
    wins.forEach(([a, b], i) => {
      const u0 = at(a), u1 = at(b);
      strip(F, "resWide", u0, u1, S0, BEAM, R, i * 2 + (low > 10 ? 1 : 0), 8, 1, -RES); face(F, "rib", u0, u1, BEAM, TOPWIN, -0.05); strip(F, "glassTop", u0, u1, TOPWIN, TOPHEAD, R, 0, 1);
      for (const [y0, y1] of [[S0, BEAM], [TOPWIN, TOPHEAD]]) {   // the sides, foot and head of each opening
        poly("rib", [F.at(u0, y0, 0), F.at(u0, y0, R), F.at(u0, y1, R), F.at(u0, y1, 0)]); poly("rib", [F.at(u1, y0, R), F.at(u1, y0, 0), F.at(u1, y1, 0), F.at(u1, y1, R)]);
        poly("rib", [F.at(u0, y0, 0), F.at(u1, y0, 0), F.at(u1, y0, R), F.at(u0, y0, R)]); poly("rib", [F.at(u0, y1, R), F.at(u1, y1, R), F.at(u1, y1, 0), F.at(u0, y1, 0)]);
      }
    });
    // fins, pointed in plan, with a slanted foot
    const fin = (a, b, d = 0.55) => {
      const u0 = at(a), u1 = at(b), m = (u0 + u1) / 2, A = [u0, S0 + 0.45, 0.01], Bq = [u1, S0 + 0.45, 0.01], C = [m, S0 - 0.35, d], q = ([u, y, z]) => F.at(u, y, z), up = ([u, , z]) => F.at(u, TOPHEAD, z);
      poly("rib", [q(A), q(C), up(C), up(A)]); poly("rib", [q(C), q(Bq), up(Bq), up(C)]); poly("dark", [q(A), q(Bq), q(C)]);
    };
    fin(215, 238); fin(365, 389); fin(277, 291); fin(313, 327);
    for (const [a, b] of [[65, 78], [163, 178], [427, 440], [527, 540]]) box(F, "rib", at(a), at(b) - 0.001, low, TOPHEAD, 0, 0.28, "flrb");
    // six office floors of glass, six windows across
    strip(F, "offWide", P0, P1, low, SOFFIT + OFF * OFFROWS + 0.02, R, 0, 6, 6, -SOFFIT);
    for (const [u, s] of [[P0, 1], [P1, -1]]) { const a = [F.at(u, low, 0), F.at(u, low, R), F.at(u, OFFTOP - 0.3, R), F.at(u, OFFTOP - 0.3, 0)]; poly("rib", s > 0 ? a : a.reverse()); }
    for (let i = 1; i < 6; i++) { const u = P0 + ((P1 - P0) * i) / 6; box(F, "mullion", u - 0.05, u + 0.05, low, OFFTOP - 0.3, R, R + 0.12, "flr"); }
  };
  endWall(Ws, SOFFIT); endWall(Wn, 7.6);

  // The office block's top, the open level behind the tower's edge, and the ceilings over the open level and the shop floors
  const core = inset(T, 1.8); flat("roofDark", T, OFFTOP); walls(core).forEach((F) => face(F, "dark", 0, F.L, OFFTOP, RES));
  flat("dark", T, SOFFIT, false); flat("dark", T, RES, false);
  // Close the open level behind the two end walls, so no sky shows through
  for (const F of [Ws, Wn]) { const a = F.at(0, OFFTOP, -0.45), b = F.at(F.L, OFFTOP, -0.45), c = F.at(F.L, RES, -0.45), d = F.at(0, RES, -0.45); poly("dark", [b, a, d, c]); }
  // The low rail round the open level on the two long sides
  for (const F of [Wm, We, Wsw, Wse, Wne, Wnw]) box(F, "panel", 0, F.L, OFFTOP, OFFTOP + 0.35, -0.2, 0.02, "fkt");

  // ======== the tower's roof ========
  const rim = inset(T, -0.12), inner = inset(T, 0.38);
  walls(rim).forEach((F, i) => {
    face(F, "rib", 0, F.L, TOPHEAD, TOP); const G = walls(inner)[i];
    poly("rib", [F.at(0, TOP, 0), F.at(F.L, TOP, 0), G.at(G.L, TOP, 0), G.at(0, TOP, 0)]);
    poly("rib", [G.at(G.L, DECK, 0), G.at(0, DECK, 0), G.at(0, TOP, 0), G.at(G.L, TOP, 0)]);
    poly("rib", [G.at(0, TOPHEAD, 0), G.at(G.L, TOPHEAD, 0), F.at(F.L, TOPHEAD, 0), F.at(0, TOPHEAD, 0)]);
  });
  flat("roof", inner, DECK);
  // the bays' heads, under the parapet's lip
  for (const [F, uOf] of [[Wm, (z) => z - N0], [We, (z) => 43.82 - z]]) for (const [a, b] of [[26, 33.7], [4, 11.7], [-18, -10.3], [-35.6, -31]]) { const [p, q] = [uOf(a), uOf(b)].sort((x, y) => x - y); box(F, "rib", p - 0.05, q + 0.05, TOPHEAD, TOP - 0.06, 0.1, 0.58, "flrtb"); }
  // the penthouse, with round corners
  {
    const [x0, x1, z0, z1, r] = [-1.3, 5.7, -14.4, 19.9, 1.3], ring = [];
    for (const [cx, cz, s] of [[x0 + r, z0 + r, 180], [x1 - r, z0 + r, 270], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, 90]]) for (let k = 0; k <= 6; k++) { const t = ((s + k * 15) * Math.PI) / 180; ring.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); }
    const R = ring.reverse(); walls(R).forEach((F) => { face(F, "unit", 0, F.L, DECK, PENT - 0.35); face(F, "rib", 0, F.L, PENT - 0.35, PENT, 0.12); poly("rib", [F.at(0, PENT - 0.35, 0), F.at(F.L, PENT - 0.35, 0), F.at(F.L, PENT - 0.35, 0.12), F.at(0, PENT - 0.35, 0.12)]); });
    flat("unit", inset(R, -0.12), PENT - 0.02); flat("roof", inset(R, 0.45), PENT + 0.05);
    const F = frame([x0, z0 + 2], [x0, z1 - 2]); for (const u of [4, 13, 22]) face(F, "louver", u, u + 4, DECK + 1.6, DECK + 4.2, 0.06);
    const G = frame([x0 + 2, z1], [x1 - 2, z1]); face(G, "dark", 1, 2.2, DECK, DECK + 2.2, 0.06);
  }
  block("unit", 0.2, 2.7, -20.4, -14.3, DECK, DECK + 2.2); block("unit", -0.5, 3.6, -25, -20.5, DECK, DECK + 2.9);
  // the terrace beside the dome
  block("terrace", -6.6, 7.8, 20.1, 26.6, DECK, DECK + 0.12);
  // the glass dome: a curb, 32 panes round, and their ribs
  {
    const cx = 0.9, cz = 34.5, R = 7.15, Y = DECK + 0.45, H = 1.75, N = 32, S = 5, at = (i, j, o = 0) => { const a = (i / N) * Math.PI * 2, t = j / S, r = R * (1 - t) + 0.45 * t; return [cx + r * Math.cos(a), Y + H * (1 - ((r - 0.45) / (R - 0.45)) ** 2) + o, cz + r * Math.sin(a)]; };
    const ring = Array.from({ length: N }, (_, i) => { const a = (-i / N) * Math.PI * 2; return [cx + (R + 0.2) * Math.cos(a), cz + (R + 0.2) * Math.sin(a)]; });
    walls(ring).forEach((F) => face(F, "rib", 0, F.L, DECK, Y)); flat("rib", ring, Y);
    for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) {
      poly("dome", [at(i + 1, j, 0.06), at(i, j, 0.06), at(i, j + 1, 0.06), at(i + 1, j + 1, 0.06)]);
      const w = 0.012 + 0.012 * j; poly("rib", [at(i + w, j, 0.13), at(i - w, j, 0.13), at(i - w * 1.4, j + 1, 0.13), at(i + w * 1.4, j + 1, 0.13)]);
    }
    const cap = Array.from({ length: 12 }, (_, i) => { const a = (-i / 12) * Math.PI * 2; return [cx + 0.75 * Math.cos(a), cz + 0.75 * Math.sin(a)]; });
    walls(cap).forEach((F) => face(F, "duct", 0, F.L, Y + H, Y + H + 0.3)); flat("duct", cap, Y + H + 0.3);
  }
  // the two chillers, with three fans each, and other low units seen on the aerial
  const disc = (m, x, z, r, y) => flat(m, Array.from({ length: 16 }, (_, i) => [x + r * Math.cos(i * 0.3927), z + r * Math.sin(i * 0.3927)]), y);
  for (const [x, z] of [[-6.1, -8.4], [-5.7, 14.1]]) { block("unit", x - 1, x + 1, z - 3.2, z + 3.2, DECK + 0.4, DECK + 2.3, "unit", "b"); block("trim", x - 0.8, x + 0.8, z - 3, z + 3, DECK, DECK + 0.4); for (const k of [-2.1, 0, 2.1]) { disc("trim", x, z + k, 0.8, DECK + 2.36); disc("dark", x, z + k, 0.3, DECK + 2.42); } }
  block("duct", -4.1, -2.7, 4.9, 7.6, DECK, DECK + 1.5); block("duct", -7.9, -7.2, 2.8, 7.2, DECK + 0.3, DECK + 0.9, "duct", "b"); block("duct", -7.2, -2.2, 2.8, 3.5, DECK + 0.3, DECK + 0.9, "duct", "b");
  for (const [z0, z1] of [[-37.4, -33], [-32.2, -28.9]]) for (const x of [-7.6, -1.4, 4.2]) block("unit", x, x + 3.6, z0 + 0.4, z1, DECK, DECK + 0.18, "roofDark");
  for (const [x, z] of [[-7.2, 32], [7.6, 29], [8, 41], [-6, 42.5], [6.5, -2], [6.4, 12], [-4.5, -16], [4, -30]]) block("duct", x - 0.3, x + 0.3, z - 0.3, z + 0.3, DECK, DECK + 0.9);

  // ======== the shop floors under the tower, on Michigan and Beaubien ========
  const shop = inset(T, 1.1);
  walls(shop).forEach((F, i) => {
    if (i === 2) return;                             // the addition covers the south end
    const front = i !== 4;                           // Michigan's side is mostly glass; Beaubien's is assumed plainer
    face(F, front ? "shop" : "metal", 0, F.L, 0, SOFFIT, 0, [0.4, 0]);
    box(F, "metal", 0, F.L, 0, 0.45, 0, 0.25, "ft"); box(F, "trim", 0, F.L, 4.1, 4.6, 0, 0.3, "ftb"); box(F, "metal", 0, F.L, 8.5, SOFFIT, 0, 0.3, "fb");
    if (F.L < 20) return;
    for (let k = 0; k < 8; k++) {                    // gray frames either side of each opening
      const u = (F.L * k) / 7, a = Math.max(0, u - 0.8), b = Math.min(F.L, u + 0.8); box(F, "metal", a, b, 0, SOFFIT, 0, 0.55, "flr");
      if (!front && k < 7) { if (k % 3 === 1) box(F, "louver", u + 2.2, u + 7.4, 0.02, 3.9, 0, 0.08, "flrt"); else face(F, "shop", u + 2, u + 8, 4.9, 8.2, 0.06); }
    }
  });
  // round-cornered street columns aren't there: the office floors rest on square piers at the wall line
  for (const [F, uOf] of [[Wm, (z) => z - N0], [We, (z) => 43.82 - z]]) for (const z of [24, 2, -20]) { const u = uOf(z); box(F, "metal", u - 0.45, u + 0.45, 0, SOFFIT, -1.05, -0.12, "flr"); }
  // the entrance on Michigan, by the south corner: a flat canopy over two pairs of glass doors
  { const F = walls(shop)[0], u = F.L - 6.8; box(F, "trim", u - 2.6, u + 2.6, 3.35, 3.75, 0.3, 2.3, "flrtb"); face(F, "dark", u - 2, u + 2, 0.02, 3.3, 0.3); for (const k of [-2, -1, 0, 1, 2]) box(F, "trim", u + k - 0.05, u + k + 0.05, 0.02, 3.3, 0.3, 0.38, "flr"); }

  // the low block at the Lake St end, 7.5 m
  walls(NB).forEach((F, i) => {
    if (i === 1) { face(F, "metal", 0, F.L, 0, 7.45); return; }   // its back, seen under the office floors
    face(F, "shop", 0, F.L, 0, 7.1); box(F, "metal", 0, F.L, 0, 0.45, 0, 0.1, "ft"); box(F, "trim", 0, F.L, 3.9, 4.4, 0, 0.12, "ftb"); box(F, "metal", 0, F.L, 6.5, 7.6, 0, 0.14, "ftb");
    const n = Math.max(1, Math.round(F.L / 6)); for (let k = 0; k <= n; k++) { const u = (F.L * k) / n; box(F, "metal", Math.max(0, u - 0.35), Math.min(F.L, u + 0.35), 0, 7.55, 0, 0.18, "flrt"); }
  });
  flat("roofDark", NB, 7.45);

  // the white flue up the tower's southeast corner
  { const F = Wse; box(F, "duct", 0.1, 1.5, 14.2, 28.6, 0.1, 1.2, "flrtbk"); box(F, "duct", 0.05, 1.55, 28.6, 29.6, -0.05, 1.3, "flrtb"); for (let y = 15.6; y < 28; y += 1.5) box(F, "unit", 0.07, 1.53, y, y + 0.07, 0.07, 1.23, "flrtb"); box(F, "duct", 0.6, 0.85, 29.6, 40, 0.1, 0.35, "flrt"); }

  // ======== the 2023 addition: gray metal and blue-green glass, on Randolph ========
  const A = { nw: [-9.38, 45.95], sw: [-8.76, 69.02], se: [12.28, 68.95], ne: [11.66, 45.95] };
  const Aw = frame(A.nw, A.sw), As = frame(A.sw, A.se), Ae = frame(A.se, A.ne), BOX = 10.8, HEAD = 13.1, CAP = 14.45;
  const s = (x) => x + 8.76;                         // metres along the Randolph front
  // the two-story box at the corner: solid gray round big square windows, with a terrace on top
  const holes = (F, m, L0, L1, y0, y1, list, d) => {  // a wall from L0 to L1 with openings [u0, u1, y0, y1], side by side, set d metres in
    let u = L0;
    for (const u0 of [...new Set(list.map((h) => h[0]))].sort((a, b) => a - b)) {
      const col = list.filter((h) => h[0] === u0).sort((a, b) => a[2] - b[2]), u1 = col[0][1]; face(F, m, u, u0, y0, y1); let y = y0;
      for (const [, , a, b] of col) {
        if (a > y) face(F, m, u0, u1, y, a); y = b; face(F, "shop", u0, u1, a, b, -d, [-u0, 0]);
        poly("trim", [F.at(u0, a, 0), F.at(u0, a, -d), F.at(u0, b, -d), F.at(u0, b, 0)]); poly("trim", [F.at(u1, a, -d), F.at(u1, a, 0), F.at(u1, b, 0), F.at(u1, b, -d)]);
        poly("trim", [F.at(u0, a, 0), F.at(u1, a, 0), F.at(u1, a, -d), F.at(u0, a, -d)]); poly("trim", [F.at(u0, b, -d), F.at(u1, b, -d), F.at(u1, b, 0), F.at(u0, b, 0)]);
      }
      face(F, m, u0, u1, y, y1); u = u1;
    }
    face(F, m, u, L1, y0, y1);
  };
  holes(Aw, "metal", 0, Aw.L, 0, BOX, [[1, 9.8, 0.5, 6], [1, 9.8, 6.75, 9.85], [11.2, 16, 0.5, 6], [11.2, 16, 6.75, 9.85], [17.6, 22, 0.05, 6], [17.6, 22, 6.75, 9.85]], 0.45);
  holes(As, "metal", 0, s(-1.2), 0, BOX, [[s(-6.6), s(-3.7), 0.05, 6], [s(-6.6), s(-3.7), 6.75, 9.85]], 0.45);
  // the tall glass front, set back in a gray frame
  const G = -1.1, g0 = s(-1.2), g1 = s(10.2);
  poly("metal", [As.at(g0, 0, G), As.at(g0, 0, 0), As.at(g0, BOX, 0), As.at(g0, BOX, G)].reverse(), [[0, 0], [1.1, 0], [1.1, BOX], [0, BOX]]);
  face(As, "metal", g0, s(-0.2), 0, HEAD, G); face(As, "teal", s(-0.2), g1, 0, HEAD, G, [-s(-0.2), -HEAD]);
  poly("metal", [As.at(g1, 0, G), As.at(g1, 0, 0), As.at(g1, HEAD, 0), As.at(g1, HEAD, G)], [[0, 0], [1.1, 0], [1.1, HEAD], [0, HEAD]]);
  face(As, "metal", g1, As.L, 0, HEAD);
  for (let k = 0; k <= 7; k++) { const u = s(-0.2) + ((g1 - s(-0.2)) * k) / 7; for (const [y0, y1] of k === 0 || k === 7 ? [[0, HEAD]] : [[0, 7.36], [9.79, HEAD]]) box(As, "trim", u - 0.05, u + 0.05, y0, y1, G, G + 0.14, "flr"); }
  box(As, "trim", s(-0.2), g1, 5.6, 6.4, G, G + 0.1, "ftb"); box(As, "trim", s(-0.2), g1, 11.55, 11.68, G, G + 0.12, "ftb");
  { const a = s(0.48), b = s(9.53), y0 = 7.35, y1 = 9.8, d = G + 0.32; box(As, "metal", a, b, y1 - 0.22, y1, G, d, "flrtb"); box(As, "metal", a, b, y0, y0 + 0.22, G, d, "flrtb"); for (let k = 0; k <= 12; k++) { const u = a + 0.1 + ((b - a - 0.2) * k) / 12; box(As, "metal", u - 0.06, u + 0.06, y0 + 0.2, y1 - 0.2, G, d - 0.04, "flr"); } }   // the row of folding windows
  box(As, "trim", s(3), s(7), 3.1, 3.35, G, -0.15, "flrtb");
  // Beaubien's side: plain, with an upstairs door
  holes(Ae, "metal", 0, Ae.L, 0, HEAD, [[2, 7.5, 0.5, 5.4], [2, 7.5, 7, 12.2], [15.5, 18, 0.05, 3.2]], 0.35);
  face(frame(A.ne, A.nw), "metal", 0, Math.hypot(A.ne[0] - A.nw[0], A.ne[1] - A.nw[1]), 0, BOX - 0.05);   // the back, seen under the office floors
  // the terrace, its glass rail, and the set-back third floor
  flat("roof", [A.nw, A.sw, [-1.2, 69], [-1.2, 45.95]], BOX - 0.1);
  for (const [F, a, b] of [[Aw, 2.6, Aw.L], [As, 0, g0]]) { box(F, "metal", a, b, BOX - 0.1, BOX + 0.02, -0.3, 0, "tk"); box(F, "rail", a + 0.12, b - 0.12, BOX + 0.02, BOX + 0.98, -0.2, -0.14, "flrtk"); for (let u = a + 0.5; u < b; u += 1.5) box(F, "duct", u - 0.03, u + 0.03, BOX + 0.02, BOX + 1.02, -0.22, -0.12, "flrtk"); }
  { const F = frame([-2.7, 48.5], [-2.7, 65.6]), E = frame([-2.7, 65.6], [-1.2, 65.6]), H = frame([-1.2, 65.6], [-1.2, 67.9]); face(F, "shop", 0, F.L, BOX - 0.1, HEAD); face(E, "shop", 0, E.L, BOX - 0.1, HEAD); face(H, "metal", 0, H.L, BOX - 0.1, HEAD); }
  // the big roof slab, reaching over the terrace
  { const ring = [[-4.3, 45.95], [-4.15, 69.06], [12.34, 69], [11.72, 45.95]]; walls(ring).forEach((F, i) => { if (i < 3) face(F, "metal", 0, F.L, HEAD, CAP); }); flat("metal", ring, HEAD, false);
    const inn = inset(ring, 0.35); walls(inn).forEach((F, i) => { poly("metal", [F.at(F.L, CAP - 0.45, 0), F.at(0, CAP - 0.45, 0), F.at(0, CAP, 0), F.at(F.L, CAP, 0)]); const O = walls(ring)[i]; poly("trim", [O.at(0, CAP, 0), O.at(O.L, CAP, 0), F.at(F.L, CAP, 0), F.at(0, CAP, 0)]); }); flat("roof", inn, CAP - 0.45); }
  // stair and lift housings against the tower, and the screened units between them
  const R0 = CAP - 0.45;
  block("metal", -9.15, -1.5, 45.98, 48.5, BOX - 0.1, 17.6, "roof"); block("metal", 5.6, 9.7, 45.98, 52.6, R0, 18.8, "roof");
  { const x0 = -1.45, x1 = 4.7, z0 = 46.3, z1 = 55.8, F = frame([x0, z0], [x0, z1]), E = frame([x0, z1], [x1, z1]), H = frame([x1, z1], [x1, z0]); for (const K of [F, E, H]) box(K, "louver", 0, K.L, R0, 17.05, -0.12, 0, "fkt"); }
  for (const [x, z] of [[0.6, 48.6], [2.9, 48.6], [0.6, 52.6], [2.9, 52.6]]) { block("unit", x - 0.9, x + 0.9, z - 1.4, z + 1.4, R0, R0 + 1.9); disc("trim", x, z, 0.65, R0 + 1.96); }
  for (const [x, z] of [[1.5, 59], [8, 59], [1.5, 66], [8, 66]]) block("unit", x - 0.15, x + 0.15, z - 0.15, z + 0.15, R0, R0 + 0.4);

  // ======== one mesh per material ========
  for (const k in M) {
    const [color, map, , , extra] = M[k], B = bags[k]; if (!B.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(B.t, 2));
    const glassy = ["teal", "shop", "glassTop", "dome"].includes(k), m = new THREE.MeshStandardMaterial({ color, map: map || null, roughness: glassy ? 0.62 : 0.86, metalness: glassy ? 0.1 : 0, ...extra });
    m.name = "mpp-" + k; const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  return root;
}
