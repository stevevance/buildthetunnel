/*
 * Dearborn Station, 47 W Polk St, Chicago: the 1883-85 railroad head house by Cyrus L. W. Eidlitz at the foot of Dearborn St, as it
 * stands today, with the glassier shopping gallery put up behind it in the 1980s where the tracks began. It replaces OpenStreetMap way
 * 148261314. For Chicago Cityscape's Development Map.
 *
 * Old: the three-story front range on Polk St with its two corner pavilions and clock tower, the brick wing down Plymouth Ct, and the
 * end of the west wing under a dark tile roof. The steep roofs burned in 1922; flat ones replaced them. The train shed came down in 1976.
 * Newer: the low green metal roofs, the skylit nave, the glass gable ends and the glass room with a faceted roof at the south end.
 *
 * Where the numbers come from (sources: dearborn-station.md):
 *   - Measured, the State's 2022 LiDAR above the street: roofs 15.0 m (pavilions), 13.9 m (front range), 14.1 m and 10.0 m (east wing),
 *     every ridge and valley of the green roofs, the canopies, the tower's deck at 39.9 m and its parapet at 42.5 m, the chimney.
 *   - Measured, LiDAR and the 2025 county aerial: the plan and its 1.26 degree turn. It sits about 1 m east of OpenStreetMap's outline.
 *   - Counted and scaled (+-0.4 m) from photos of 2006 to 2026: windows, arches, courses and the tower's stages.
 * Assumed: the west wall south of the tiled roof, the window rhythm of the middle of the east wing, the wall behind the shopfronts, which
 *   parts of the glass walls are clear, small pipes, grime, the clock's time. No numerals, lettering, figures or signs.
 * About 49,000 triangles, 31 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in donohue-building up the street.
 */
export const DEARBORN_STATION_CENTRE = [-87.629124, 41.871847];
export const DEARBORN_STATION_BBOX = [-87.62952, 41.871502, -87.628673, 41.872173];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.871847 * Math.PI / 180);
const TURN = 0.022;                        // the walls' turn from the compass, radians
/* OpenStreetMap way 148261314, metres east and south of the center. */
const OUTLINE = [[-32.68, -30.52], [-23.25, -30.63], [-23.23, -29.3], [-7.52, -29.5], [-7.56, -32.52], [1.01, -32.62], [1.04, -29.79], [16.89, -29.99],
  [16.87, -31.6], [31.76, -31.64], [31.97, 36.66], [19.89, 36.44], [19.65, 22.72], [3.5, 23.06], [3.27, 26.92], [1.63, 33.12], [-3.8, 38.02],
  [-10.37, 38.12], [-15.48, 34.11], [-16.75, 30.39], [-21.04, 30.52], [-21.44, 24.28], [-31.96, 24.46], [-32.68, -30.52]];

/* The green roofs from west to east, as [u, height] points: two gables, the tall nave, two more gables. */
const WEST = [[-30.2, 6.6], [-25.7, 9.5], [-21.4, 7.3], [-17.1, 9.4], [-13, 7.5]], NAVE = [[-12.9, 8.3], [-6, 11.15], [1.1, 8.2]], EAST = [[1.2, 7.5], [4.8, 9.4], [9.4, 7.3], [14.3, 9.4], [19.2, 7]];
const SOUTH = 23.9, BACK = -15.3;          // the south ends of the green roofs, and the back wall of the front range

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function dearbornStationBuildingFootprints(origin = DEARBORN_STATION_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = DEARBORN_STATION_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildDearbornStation({ THREE, origin = DEARBORN_STATION_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Pressed brick in thin courses, with faint soot; striped adds the head house's pairs of darker courses. One tile is 3.4 x 1.7 m. */
  const bricks = (r0, g0, b0, spread, seed, striped) => canvas(512, 512, (g, w, h) => {
    g.fillStyle = "rgb(" + [r0 - 18, g0 - 12, b0 - 10].join() + ")"; g.fillRect(0, 0, w, h);
    const bh = h / 24;
    for (let j = 0; j < 24; j++) for (let i = 0; i < 17; i++) {
      const t = (hash(seed + (i % 16) * 13 + j * 71) - 0.5) * spread, k = striped && j % 12 < 2 ? 0.7 : 1;
      g.fillStyle = "rgb(" + [r0 + t, g0 + t * 0.7, b0 + t * 0.6].map((v) => Math.round(v * k)).join() + ")"; g.fillRect(i * 32 - (j % 2) * 16, j * bh, 31, bh - 1.5);
    }
    for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(40,18,16,0.02)"; g.beginPath(); g.ellipse(100 + hash(i + seed) * 310, 90 + hash(i + 50) * 330, 60, 90, 0, 0, 7); g.fill(); }
  });
  /* Rough granite blocks in courses, lit from above. One tile is 2.6 x 1.8 m. */
  const rough = canvas(512, 384, (g, w, h) => {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
      const x = i * 128 - (j % 2) * 64, y = j * 96, t = (hash(17 + (i % 4) * 7 + j * 31) - 0.5) * 34;
      g.fillStyle = "rgb(" + [142 + t, 104 + t, 90 + t].map(Math.round).join() + ")"; g.fillRect(x, y, 128, 96);
      g.fillStyle = "rgba(255,225,205,0.14)"; g.fillRect(x + 6, y + 6, 112, 20); g.fillStyle = "rgba(30,15,12,0.22)"; g.fillRect(x + 6, y + 70, 116, 20);
      g.fillStyle = "rgba(35,18,15,0.55)"; g.fillRect(x, y, 128, 4); g.fillRect(x, y, 4, 96);
    }
    for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? "rgba(40,20,15,0.14)" : "rgba(255,220,200,0.10)"; g.fillRect(hash(i + 11) * w, hash(i + 400) * h, 9, 6); }
  });
  /* Eight double-hung windows side by side: dark glass, sky, and blinds at different heights. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.3, 0, 0.45, 0, 0.6, 0.2, 0];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#8496a1" : "#55646f"); s.addColorStop(0.5, "#4d5c67"); s.addColorStop(1, "#2d3841");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256); g.fillStyle = "#8f918b"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.strokeStyle = "#54231f"; g.lineWidth = 15; g.strokeRect(x, 0, 128, 256);
    }
  });
  /* Large glass: a dark room behind a soft reflection of the sky. */
  const wide = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 90, h); s.addColorStop(0, "#8fa0a6"); s.addColorStop(0.45, "#5a6a70"); s.addColorStop(1, "#38444a");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(220,228,230,0.12)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(120, 0); g.lineTo(30, h); g.lineTo(0, h); g.lineTo(0, 100); g.fill();
  });
  /* Standing-seam metal: eight ribs a tile, 3.6 m wide, running down the slope. */
  const seams = (base, dark, light) => canvas(512, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(0,0,0," + hash(i + 7) * 0.05 + ")"; g.fillRect(i * 64, 0, 64, h); g.fillStyle = dark; g.fillRect(i * 64 + 4, 0, 5, h); g.fillStyle = light; g.fillRect(i * 64, 0, 4, h); }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(70,80,60,0.05)"; g.fillRect(hash(i) * w, hash(i + 90) * h * 0.6, 7, 90); }
  });
  /* Gravel on tar, blotched by puddles. One tile is 8 x 8 m. */
  const gravel = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#b9ad9c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3500; i++) { g.fillStyle = i % 2 ? "rgba(90,78,65,0.16)" : "rgba(235,228,215,0.18)"; g.fillRect(hash(i) * w, hash(i + 5000) * h, 3, 3); }
  });
  /* The skylight's panes in white bars; one tile is 1.7 m along the ridge. */
  const lights = canvas(256, 256, (g, w, h) => { g.fillStyle = "#6f8795"; g.fillRect(0, 0, w, h); g.fillStyle = "#8ea5b0"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#586f7d"; g.fillRect(128, 128, 128, 128); g.fillStyle = "#dfe4e2"; for (const x of [0, 128]) { g.fillRect(x, 0, 14, h); g.fillRect(0, x, w, 12); } });
  /* Horizontal louvers. */
  const slats = canvas(64, 256, (g, w, h) => { g.fillStyle = "#a9adab"; g.fillRect(0, 0, w, h); g.fillStyle = "#666c6c"; for (let i = 0; i < 16; i++) g.fillRect(0, i * 16, w, 7); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(bricks(162, 90, 75, 22, 5, true), 0xffffff, 0.9), plain: mat(bricks(168, 96, 80, 22, 60, false), 0xffffff, 0.9), rear: mat(bricks(154, 102, 88, 26, 90, false), 0xffffff, 0.9),
    stone: mat(rough, 0xffffff, 0.9), pale: mat(null, 0xa98a78, 0.85), trim: mat(null, 0x96584b, 0.85), deep: mat(null, 0x6f3f37, 0.9), pink: mat(null, 0xb87260, 0.85),
    glass: mat(panes, 0xffffff, 0.5, 0.05), wide: mat(wide, 0xffffff, 0.5, 0.05), sash: mat(null, 0x54231f, 0.75), door: mat(null, 0x8a2b26, 0.7), dark: mat(null, 0x262523, 0.9),
    cope: mat(null, 0x70554b, 0.85), stonecap: mat(null, 0xb9ab97, 0.9), roof: mat(gravel, 0xffffff, 0.95), white: mat(null, 0xe4e4df, 0.8), metal: mat(null, 0xb0b4b2, 0.7, 0.15), rust: mat(null, 0x8b6242, 0.9),
    green: mat(seams("#a3b7a5", "#7f9684", "#bccbbb"), 0xffffff, 0.7, 0.1), edge: mat(null, 0x4c6f5c, 0.7), tile: mat(seams("#4b3a34", "#342824", "#5d4a42"), 0xffffff, 0.85), awning: mat(seams("#626b71", "#474f55", "#7f888d"), 0xffffff, 0.65, 0.15),
    sky: mat(lights, 0xffffff, 0.5, 0.05), iron: mat(null, 0x34413e, 0.7, 0.15), spandrel: mat(null, 0x354641, 0.6), band: mat(null, 0x7c3b35, 0.7), silver: mat(null, 0xc6cac9, 0.6, 0.2), louver: mat(slats, 0xffffff, 0.75),
    dial: mat(null, 0xf0eee4, 0.6), dome: mat(null, 0xb8402f, 0.8),
  };
  M.dome.side = THREE.DoubleSide;
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { brick: [3.4, 1.7], plain: [3.4, 1.7], rear: [3.4, 1.7], stone: [2.6, 1.8], wide: [3.4, 3.4], roof: [8, 8], green: [3.6, 6], tile: [2.4, 6], awning: [3.2, 6], sky: [1.7, 1.8], louver: [0.6, 2.4] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat four-sided face, corners counterclockwise from outside; uv lists four [u, v] pairs. */
  const quad = (m, a, b, c, d, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    const p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    if (Math.hypot(...n) < 1e-9) { const r = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [p[1] * r[2] - p[2] * r[1], p[2] * r[0] - p[0] * r[2], p[0] * r[1] - p[1] * r[0]]; }
    const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const [v, t] of [[a, uv[0]], [b, uv[1]], [c, uv[2]], [a, uv[0]], [c, uv[2]], [d, uv[3]]]) { h.pos.push(...v); h.nor.push(...n); h.uv.push(...t); }
  };
  /* A wall's own frame: s metres along it, y up, d metres out from it. dir is the direction of s in plan; out is to its right-hand side. */
  const frame = (x, z, dx, dz) => ({
    at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d],
    sub: (s0, d0, s1, d1) => { const l = Math.hypot(s1 - s0, d1 - d0), a = (s1 - s0) / l, b = (d1 - d0) / l; return [frame(x + dx * s0 - dz * d0, z + dz * s0 + dx * d0, dx * a - dz * b, dz * a + dx * b), l]; },
  });
  /* Texture coordinates by distance for a face from (s0, y0) to (s1, y1). */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), span(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), span(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), span(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  /* An upright shaft with n sides at (s, d) on a wall; r1 is its radius at the top. */
  const shaft = (F, m, s, d, r, y0, y1, n = 6, r1 = r, cap = false) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, at = (t, q, y) => F.at(s + Math.sin(t) * q, y, d + Math.cos(t) * q);
      quad(m, at(a, r, y0), at(b, r, y0), at(b, r1, y1), at(a, r1, y1), span(m, i * 0.2, i * 0.2 + 0.2, y0, y1));
      if (cap) quad(m, at(a, r1, y1), at(b, r1, y1), F.at(s, y1, d), F.at(s, y1, d));
    }
  };
  /* A raised band between two lines of [s, y] points (inner and outer), from depth d0 out to d1: front, outer and inner edges. */
  const ribbon = (F, m, inner, outer, d0, d1) => {
    let run = 0;
    for (let i = 0; i + 1 < inner.length; i++) {
      const [a, b, c, e] = [inner[i], outer[i], outer[i + 1], inner[i + 1]], l = Math.hypot(c[0] - b[0], c[1] - b[1]), w = TILE[m]?.[0] ?? 1;
      const p = (q, d) => F.at(q[0], q[1], d);
      quad(m, p(a, d1), p(e, d1), p(c, d1), p(b, d1), [[run / w, 0], [(run + l) / w, 0], [(run + l) / w, 0.9], [run / w, 0.9]]);
      quad(m, p(b, d1), p(c, d1), p(c, d0), p(b, d0)); quad(m, p(a, d0), p(e, d0), p(e, d1), p(a, d1));
      run += l;
    }
  };
  /* Points of a half circle from the left side over the top to the right side. */
  const half = (cs, cy, r, n, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [cs + Math.cos(a) * r, cy + Math.sin(a) * ry]; });
  const arcBand = (F, m, cs, cy, r0, r1, d0, d1, n = 12, ry = 1) => ribbon(F, m, half(cs, cy, r0, n, r0 * ry), half(cs, cy, r1, n, r1 * ry), d0, d1);
  /* A wall panel from s0 to s1 and cy to y1 with a round-headed opening, its curved underside, and glass set back in it. */
  const archWall = (F, m, s0, s1, cy, y1, cs, r, d, back, glass, n = 12, ry = 1) => {
    const pts = half(cs, cy, r, n, r * ry), p = F.at, face = (a, b) => quad(m, p(a[0], a[1], d), p(b[0], b[1], d), p(b[0], y1, d), p(a[0], y1, d), [[a[0], a[1]], [b[0], b[1]], [b[0], y1], [a[0], y1]].map(([s, y]) => [s / (TILE[m]?.[0] ?? 1), y / (TILE[m]?.[1] ?? 1)]));
    if (cs - r - s0 > 0.01) face([s0, cy], pts[0]); if (s1 - cs - r > 0.01) face(pts[n], [s1, cy]);
    for (let i = 0; i < n; i++) {
      face(pts[i], pts[i + 1]);
      quad(m, p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
      quad(glass, p(pts[i][0], cy, back), p(pts[i + 1][0], cy, back), p(...pts[i + 1], back), p(...pts[i], back), [[0.03, 0.3], [0.1, 0.3], [0.1, 0.6], [0.03, 0.6]]);
    }
  };

  /* A straight square bar between two [s, y, d] points on a wall. */
  const bar = (F, m, a, b, w = 0.05) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ns = -(b[1] - a[1]) / l * w / 2, ny = (b[0] - a[0]) / l * w / 2, h = w / 2;
    const c = (p, i, j) => F.at(p[0] + ns * i, p[1] + ny * i, p[2] + h * j);
    for (const [i, j, k, q] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) quad(m, c(a, i, j), c(b, i, j), c(b, k, q), c(a, k, q));
  };

  /* ---------- window parts ---------- */
  let serial = 0;
  /* The top edge of an opening from a to b: flat, a shallow segmental arch, or a round one. top is its highest point. */
  const crown = (a, b, top, kind) => {
    if (kind === "flat") return [[a, top], [b, top]];
    const c = (a + b) / 2, w = (b - a) / 2, rise = kind === "round" ? w : 0.26, R = (w * w + rise * rise) / (2 * rise), n = kind === "round" ? 8 : 5, t = kind === "round" ? Math.PI / 2 : Math.asin(w / R);
    return Array.from({ length: n + 1 }, (_, i) => { const q = -t + 2 * t * i / n; return [c + Math.sin(q) * R, top - R + Math.cos(q) * R]; });
  };
  /*
   * One panel of wall from (s0, y0) to (s1, y1) with a window from a to b, y0 + 0.02 up to top: the wall round it, its reveals, the
   * double-hung sash behind. d is how far the wall face stands out.
   */
  const opening = (F, m, s0, s1, y0, y1, a, b, top, kind, d = 0, back = -0.3) => {
    const pts = crown(a, b, top, kind), p = F.at, k = Math.floor(hash(++serial) * 8), foot = y0 + 0.02;
    const face = (q0, q1, r1, r0) => { const c = [q0, q1, r1, r0]; quad(m, ...c.map(([s, y]) => p(s, y, d)), c.map(([s, y]) => [s / TILE[m][0], y / TILE[m][1]])); };
    if (a - s0 > 0.01) face([s0, y0], [a, y0], [a, y1], [s0, y1]); if (s1 - b > 0.01) face([b, y0], [s1, y0], [s1, y1], [b, y1]);
    for (let i = 0; i + 1 < pts.length; i++) {
      face(pts[i], pts[i + 1], [pts[i + 1][0], y1], [pts[i][0], y1]);
      quad("sash", p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
    }
    const e = pts[0][1], f = pts[pts.length - 1][1];
    quad(m, p(a, foot, d), p(a, foot, back), p(a, e, back), p(a, e, d)); quad(m, p(b, foot, back), p(b, foot, d), p(b, f, d), p(b, f, back));
    quad("glass", p(a, y0, back), p(b, y0, back), p(b, top, back), p(a, top, back), [[k / 8, 0], [(k + 1) / 8, 0], [(k + 1) / 8, 1], [k / 8, 1]]);
    const mid = (foot + top) / 2; box(F, "sash", a, b, mid - 0.05, mid + 0.05, back, back + 0.08, "ftb");
  };
  /* A row of windows at the given centers across a wall panel, all of one width and one head. */
  const row = (F, m, s0, s1, y0, y1, centers, w, top, kind, d = 0, hood = null) => centers.forEach((c, i) => {
    const l = i ? (centers[i - 1] + c) / 2 : s0, r = i + 1 < centers.length ? (c + centers[i + 1]) / 2 : s1;
    opening(F, m, l, r, y0, y1, c - w / 2, c + w / 2, top, kind, d);
    /* A raised brick label over an arched head. */
    if (hood) { const A = crown(c - w / 2 - 0.02, c + w / 2 + 0.02, top + 0.02, kind); ribbon(F, hood, A, A.map(([s, y]) => [c + (s - c) * 1.13, y + 0.17]), d, d + 0.07); }
  });
  const spread = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + 0.5) / n);

  /* ---------- parts used all over the building ---------- */
  /* Plan axes: u runs east and v runs south, along the walls. */
  const P = frame(0, 0, 1, 0);
  const north = (u, v) => frame(u, v, -1, 0), south = (u, v) => frame(u, v, 1, 0), west = (u, v) => frame(u, v, 0, 1), east = (u, v) => frame(u, v, 0, -1);
  /* A block on the plan. Faces: f south, k north, l west, r east, t top, b bottom. */
  const block = (m, u0, u1, v0, v1, y0, y1, faces = "fklrt") => {
    box(P, m, u0, u1, y0, y1, v0, v1, faces.replace("k", "")); if (faces.includes("k")) quad(m, P.at(u1, y0, v0), P.at(u0, y0, v0), P.at(u0, y1, v0), P.at(u1, y1, v0), span(m, u0, u1, y0, y1));
  };
  /* A band round a rectangle, out metres outside it and inn metres inside. sides picks from n, s, w, e. */
  const rim = (m, [u0, u1, v0, v1], y0, y1, out, inn, sides = "nswe") => {
    const a = sides.includes("w") ? u0 - out : u0, b = sides.includes("e") ? u1 + out : u1, n = sides.includes("n") ? inn : 0, s = sides.includes("s") ? inn : 0;
    if (n) block(m, a, b, v0 - out, v0 + inn, y0, y1, "fklrtb"); if (s) block(m, a, b, v1 - inn, v1 + out, y0, y1, "fklrtb");
    if (sides.includes("w")) block(m, u0 - out, u0 + inn, v0 + n, v1 - s, y0, y1, "fklrtb"); if (sides.includes("e")) block(m, u1 - inn, u1 + out, v0 + n, v1 - s, y0, y1, "fklrtb");
  };
  /* A row of small blocks along a wall. */
  const teeth = (F, m, s0, s1, y0, y1, d, step, w) => { for (const s of spread(s0, s1, Math.max(1, Math.round((s1 - s0) / step)))) box(F, m, s - w / 2, s + w / 2, y0, y1, 0, d, "flrb"); };
  /*
   * One story of wall: windows listed as [center, width, top, kind], all from the same sill y0, with the wall split midway between them.
   * Round heads get a molded brick hood, flat ones a toothed lintel under pink blocks.
   */
  const story = (F, m, s0, s1, y0, y1, list, hood = "trim") => {
    if (!list.length) return box(F, m, s0, s1, y0, y1, 0, 0, "f");
    list = [...list].sort((a, b) => a[0] - b[0]);
    list.forEach(([c, w, top, kind = "flat"], i) => {
      opening(F, m, i ? (list[i - 1][0] + c) / 2 : s0, i + 1 < list.length ? (c + list[i + 1][0]) / 2 : s1, y0, y1, c - w / 2, c + w / 2, top, kind, 0, -0.38);
      if (kind === "round") { const r = w / 2; arcBand(F, m, c, top - r, r + 0.02, r + 0.26, 0, 0.05, 10); arcBand(F, hood, c, top - r, r + 0.26, r + 0.4, 0, 0.13, 10); }
      else if (kind === "flat" && w > 0.6) { box(F, "pink", c - w / 2 - 0.12, c + w / 2 + 0.12, top + 0.16, top + 0.46, 0, 0.03); teeth(F, "trim", c - w / 2 - 0.06, c + w / 2 + 0.06, top, top + 0.16, 0.12, 0.17, 0.1); }
    });
  };
  /* A band that runs between arched windows at their springing. */
  const impost = (F, s0, s1, y0, y1, list) => { let s = s0; for (const [c, w] of [...list].sort((a, b) => a[0] - b[0])) { if (c - w / 2 - s > 0.05) box(F, "trim", s, c - w / 2, y0, y1, 0, 0.09, "flrtb"); s = c + w / 2; } if (s1 - s > 0.05) box(F, "trim", s, s1, y0, y1, 0, 0.09, "flrtb"); };
  /* Pairs of windows about each center. */
  const pairs = (centers, gap, w, top, kind) => centers.flatMap((c) => [[c - gap / 2, w, top, kind], [c + gap / 2, w, top, kind]]);
  /* A round-headed doorway: red doors under a fanlight. jamb is the wall below the arch. */
  const portal = (F, m, s0, s1, y1, c, r, spring, ring, jamb = m) => {
    archWall(F, m, s0, s1, spring, y1, c, r, 0, -0.6, "wide", 14); box(F, jamb, s0, c - r, 0, spring, -0.6, 0, "fr"); box(F, jamb, c + r, s1, 0, spring, -0.6, 0, "fl");
    box(F, "door", c - r, c + r, 0, spring, -0.7, -0.55, "f"); box(F, "sash", c - r, c + r, spring - 0.12, spring + 0.08, -0.55, -0.42, "ftb");
    const n = Math.max(2, Math.round(r * 2 / 0.95)), w = 2 * r / n; for (let i = 0; i < n; i++) { const a = c - r + i * w; box(F, "wide", a + 0.18, a + w - 0.18, 1.05, spring - 0.35, -0.55, -0.5, "f"); box(F, "sash", a - 0.04, a + 0.04, 0, spring, -0.55, -0.46, "flr"); }
    if (ring) { arcBand(F, "pale", c, spring, r + 0.02, r + 0.5, 0, 0.12, 14); arcBand(F, "deep", c, spring, r + 0.5, r + 0.64, 0, 0.18, 14); } else { arcBand(F, "trim", c, spring, r + 0.02, r + 0.2, 0, 0.08, 14); arcBand(F, "deep", c, spring, r + 0.2, r + 0.34, 0, 0.14, 14); }
  };
  /* A flat roof inside a parapet, and the parapet's inner faces. */
  const deck = ([u0, u1, v0, v1], y, top, t = 0.5) => {
    quad("roof", [u0 + t, y, v1 - t], [u1 - t, y, v1 - t], [u1 - t, y, v0 + t], [u0 + t, y, v0 + t], span("roof", u0, u1, v0, v1));
    const i = [[north(u1, v1 - t), u1 - u0], [south(u0, v0 + t), u1 - u0], [west(u1 - t, v0), v1 - v0], [east(u0 + t, v1), v1 - v0]]; for (const [F, l] of i) box(F, "rear", t, l - t, y, top, 0, 0, "f");
  };
  /* Rooftop machinery: a curbed gray box with fans on it. */
  const unit = (u0, u1, v0, v1, y, top, fans = 2) => {
    block("metal", u0, u1, v0, v1, y + 0.35, top, "fklrtb"); for (const u of [u0 + 0.15, u1 - 0.25]) block("iron", u, u + 0.1, v0 + 0.1, v1 - 0.1, y, y + 0.35, "fklr");
    block("louver", u0 - 0.06, u1 + 0.06, v0 + 0.3, v1 - 0.3, y + 0.6, top - 0.25, "lr"); for (let i = 0; i < fans; i++) { const lng = u1 - u0 > v1 - v0, k = (i + 0.5) / fans, u = lng ? u0 + (u1 - u0) * k : (u0 + u1) / 2, v = lng ? (v0 + v1) / 2 : v0 + (v1 - v0) * k; shaft(P, "iron", u, v, 0.5, top, top + 0.14, 10, 0.5, true); }
  };

  /* ---------- the head house: pavilions and front range ---------- */
  const NW = [-30.7, -22.3, -30, -14.6], NE = [19.3, 34.1, -30.3, -9.6], RANGE = [-22.3, 19.3, -28.6, BACK];
  /* What both pavilions share: courses, the corbel table under the third floor, and the deep cornice. */
  const pavilion = (R, sides, walls) => {
    rim("trim", R, 5.85, 6.0, 0.1, 0.02, sides); rim("deep", R, 6.0, 6.22, 0.2, 0.02, sides);
    rim("trim", R, 10.55, 10.8, 0.24, 0.02, sides); rim("trim", R, 14.05, 14.22, 0.12, 0.02, sides);
    rim("trim", R, 14.62, 14.8, 0.14, 0.02, "nswe"); rim("deep", R, 15.08, 15.3, 0.34, 0.4, "nswe"); rim("cope", R, 15.3, 15.72, 0.55, 0.5, "nswe");
    for (const [F, l] of walls) { teeth(F, "trim", 0, l, 10.12, 10.55, 0.2, 0.56, 0.3); teeth(F, "deep", 0, l, 13.9, 14.05, 0.09, 0.2, 0.1); teeth(F, "trim", 0, l, 14.8, 15.08, 0.28, 0.3, 0.17); }
    deck(R, 15, 15.3);
  };
  /* The north-west pavilion. s runs west on Polk St and south on the west side. */
  { const F = north(-22.3, -30), G = west(-30.7, -30), l = 8.4, k = 15.4;
    /* Polk St: a slim arched window and a wide arched doorway, a narrow and a wide pair, three round arches. */
    box(F, "stone", 0, 2.1, 0, 0.8, 0, 0.12, "flrt"); box(F, "stone", 7.55, l, 0, 0.8, 0, 0.12, "flrt");
    box(F, "brick", 0, 2.3, 0, 0.8, 0, 0, "f"); story(F, "brick", 0, 2.3, 0.8, 5.95, [[1.0, 0.95, 4.1, "round"]]); portal(F, "brick", 2.3, l, 5.95, 5.1, 2.0, 2.75, false);
    box(F, "brick", 0, l, 5.95, 6.6, 0, 0, "f"); story(F, "brick", 0, l, 6.6, 10.6, [[1.55, 0.62, 8.95], [2.55, 0.62, 8.95], [4.9, 1.02, 8.95], [6.55, 1.02, 8.95]]);
    const top = [[1.75, 1, 13.1, "round"], [4.2, 1, 13.1, "round"], [6.65, 1, 13.1, "round"]]; box(F, "brick", 0, l, 10.6, 10.95, 0, 0, "f"); story(F, "brick", 0, l, 10.95, 15.1, top); impost(F, 0, l, 12.42, 12.62, top);
    /* The west side: five tall arches, two pairs of windows round a single one, three round arches. */
    const low = [[2.6, 1.05, 4.15, "round"], [4.35, 1.05, 4.15, "round"], [7.8, 1.05, 4.15, "round"], [11.2, 1.05, 4.15, "round"], [12.95, 1.05, 4.15, "round"]];
    box(G, "stone", 0, k, 0, 0.8, 0, 0.12, "flrt"); story(G, "brick", 0, k, 0.8, 5.95, low); impost(G, 0, k, 3.3, 3.6, low);
    box(G, "brick", 0, k, 5.95, 6.6, 0, 0, "f"); story(G, "brick", 0, k, 6.6, 10.6, [...pairs([3.5, 12.0], 1.7, 1.05, 8.95), [7.8, 1.1, 8.95]]);
    const up = [3.4, 7.8, 12.1].map((c) => [c, 1.05, 13.15, "round"]); box(G, "brick", 0, k, 10.6, 10.95, 0, 0, "f"); story(G, "brick", 0, k, 10.95, 15.1, up); impost(G, 0, k, 12.42, 12.62, up);
    box(south(-30.7, -14.6), "rear", 0, l, 0, 15.1, 0, 0, "f"); box(east(-22.3, -14.6), "rear", 0.7, 13.96, 13.8, 15.1, 0, 0, "f"); box(east(-22.3, -28.6), "brick", 0, 1.4, 0, 15.1, 0, 0, "f"); box(east(-22.3, -14.6), "rear", 0, 0.7, 7, 15.1, 0, 0, "f");
    pavilion(NW, "nswe", [[F, l], [G, k]]); }
  /* The north-east pavilion, on a rough granite first floor. s runs west on Polk St and north on Plymouth Ct. */
  { const F = north(34.1, -30.3), G = east(34.1, -9.6), l = 14.8, k = 20.7;
    for (const [H, w, list, r] of [[F, l, [2.7, 7.4, 12.1], 1.45], [G, k, spread(0.2, k - 0.2, 5), 1.3]]) {
      /* The arches stand in brick, with pale stone rings, above the granite. */
      list.forEach((c, i) => portal(H, "brick", i ? (list[i - 1] + c) / 2 : 0, i + 1 < list.length ? (list[i + 1] + c) / 2 : w, 5.95, c, r, 3.0, true, "stone"));
      box(H, "brick", 0, w, 5.95, 6.6, 0, 0, "f"); box(H, "brick", 0, w, 10.6, 10.95, 0, 0, "f");
      const pc = H === F ? [2.7, 7.4, 12.1] : spread(0.4, k - 0.4, 4), up = spread(H === F ? 1.2 : 0.8, w - (H === F ? 1.2 : 0.8), H === F ? 6 : 8).map((c) => [c, 1.0, 13.1, "round"]);
      story(H, "brick", 0, w, 6.6, 10.6, pairs(pc, 1.75, 1.05, 8.95)); story(H, "brick", 0, w, 10.95, 15.1, up); impost(H, 0, w, 12.42, 12.62, up);
    }
    box(west(19.3, -30.3), "brick", 0, 1.7, 0, 15.1, 0, 0, "f"); box(west(19.3, -28.6), "rear", 0, 13.3, 13.8, 15.1, 0, 0, "f"); box(west(19.3, BACK), "rear", 0, 5.7, 6, 15.1, 0, 0, "f"); box(south(19.3, -9.6), "brick", 0, l, 0, 15.1, 0, 0, "f");
    pavilion(NE, "nswe", [[F, l], [G, k]]); }
  /* The front range either side of the tower. */
  { const A = north(-5.8, -28.6), l = 16.5, single = 6.2, pair = [9.65, 11.05], last = 14.3;
    box(A, "stone", 3.9, l, 0, 0.8, 0, 0.12, "flrt"); portal(A, "brick", 0, 4.4, 5.95, 2.1, 1.35, 2.9, false);
    const low = [single, ...pair, last].map((c) => [c, 1.05, 4.15, "round"]); box(A, "brick", 4.4, l, 0, 0.8, 0, 0, "f"); story(A, "brick", 4.4, l, 0.8, 5.95, low); impost(A, 4.4, l, 3.3, 3.6, low);
    /* Second floor: a small high window by the tower, then tall ones; the wall under the small one is filled in. */
    box(A, "brick", 0, l, 5.95, 6.6, 0, 0, "f"); box(A, "brick", 0, 4, 6.6, 7.85, 0, 0, "f"); story(A, "brick", 0, 4, 7.85, 10.0, [[2.1, 0.95, 8.7]]); story(A, "brick", 4, l, 6.6, 10.0, [single, ...pair, last].map((c) => [c, 1.08, 8.95]));
    box(A, "brick", 0, l, 10, 10.55, 0, 0, "f"); story(A, "brick", 0, l, 10.55, 14.1, [1.4, 2.8, single, ...pair, last].map((c) => [c, 1.0, 12.65]));
    const B = north(19.3, -28.6), k = 17.8, c4 = [2.15, 6.6, 11.1, 15.5]; box(B, "brick", 0, k, 0, 6.6, 0, 0, "f"); story(B, "brick", 0, k, 6.6, 10.0, pairs(c4, 1.6, 1.05, 8.95)); box(B, "brick", 0, k, 10, 10.55, 0, 0, "f"); story(B, "brick", 0, k, 10.55, 14.1, pairs(c4, 1.6, 1.0, 12.65));
    for (const [F, w] of [[A, l], [B, k]]) {
      box(F, "trim", 0, w, 5.85, 6.0, 0, 0.1, "ftb"); box(F, "deep", 0, w, 6.0, 6.22, 0, 0.2, "ftb");
      box(F, "trim", 0, w, 9.72, 9.86, 0, 0.08, "ftb"); teeth(F, "trim", 0, w, 9.86, 10.12, 0.2, 0.3, 0.17); box(F, "deep", 0, w, 10.12, 10.45, 0, 0.32, "ftb"); box(F, "trim", 0, w, 13.6, 13.75, 0, 0.07, "ftb");
      box(F, "trim", 0, w, 13.95, 14.1, 0, 0.12, "ftb"); box(F, "cope", 0, w, 14.1, 14.38, -0.5, 0.26, "ftb"); quad("cope", F.at(w, 13.8, -0.5), F.at(0, 13.8, -0.5), F.at(0, 14.38, -0.5), F.at(w, 14.38, -0.5));
    }
    box(south(-22.3, BACK), "rear", 0, 41.6, 6.5, 14.2, 0, 0, "f"); block("cope", -22.3, 19.3, BACK - 0.4, BACK + 0.06, 14.1, 14.32, "fkt");
    quad("roof", [-22.3, 13.9, BACK - 0.3], [19.3, 13.9, BACK - 0.3], [19.3, 13.9, -28.15], [-22.3, 13.9, -28.15], span("roof", 0, 41.6, 0, 13)); }

  /* ---------- the clock tower ---------- */
  { const CU = -2.15, CV = -27.9, a = 3.65, b = 3.95, L = 2 * a, W = 2 * b;
    /* The four faces at half-width h; the first one looks north up Dearborn St. */
    const faces = (h) => [north(CU + h, CV - h), west(CU - h, CV - h), south(CU - h, CV + h), east(CU + h, CV + h)];
    const sq = (h) => [CU - h, CU + h, CV - h, CV + h], c = a;
    faces(a + 0.15).forEach((F, i) => {
      const w = L + 0.3, m = w / 2; if (i) { box(F, "stone", 0, w, 0, 8.5, 0, 0, "f"); return; }
      /* The door, and one slim arched window over it. */
      opening(F, "stone", 0, w, 0, 4.6, m - 0.75, m + 0.75, 2.75, "flat", 0, -0.5); box(F, "door", m - 0.7, m + 0.7, 0.02, 2.2, -0.5, -0.4); box(F, "pale", m - 1.0, m + 1.0, 2.75, 3.15, 0, 0.1);
      box(F, "stone", 0, w, 4.6, 5.0, 0, 0, "f"); opening(F, "stone", 0, w, 5.0, 8.5, m - 0.32, m + 0.32, 6.9, "round", 0, -0.4);
    });
    rim("cope", sq(a), 8.5, 8.78, 0.26, 0.02);
    faces(a).forEach((F, i) => {
      /* The shaft: a tall arched window in rough stone on the north side, then three pairs of slits. */
      if (i) box(F, "brick", 0, L, 8.6, 16.2, 0, 0, "f");
      else { box(F, "brick", 0, L, 8.6, 10.4, 0, 0, "f"); opening(F, "brick", 0, L, 10.4, 16.2, c - 0.62, c + 0.62, 12.7, "round", 0, -0.4); arcBand(F, "stone", c, 12.08, 0.64, 1.12, 0, 0.16, 12); box(F, "stone", c - 1.0, c + 1.0, 10.1, 10.4, 0, 0.18);
        for (const s of [-1, 1]) { const k = c + s * 0.82; box(F, "stone", k - 0.18, k + 0.18, 10.4, 12.08, 0, 0.12); for (const y of [10.9, 11.7]) { const q = c + s * 1.13; box(F, "stone", q - 0.13, q + 0.13, y, y + 0.36, 0, 0.12); } } }
      [16.2, 20.3, 24.1].forEach((y, j) => { const y1 = [20.3, 24.1, 28.2][j]; [2.1, 5.35].forEach((s, q) => { opening(F, "brick", q ? c : 0, q ? L : c, y, y1, s - 0.21, s + 0.21, y + 1.3, "flat", 0, -0.35); box(F, "pink", s - 0.36, s + 0.36, y + 1.3, y + 1.62, 0, 0.04); }); });
      /* Three arched belfry windows under stone hoods, on stone columns. */
      const w3 = [c - 1.62, c, c + 1.62]; w3.forEach((s, q) => { opening(F, "plain", q ? s - 0.81 : 0, q < 2 ? s + 0.81 : L, 28.2, 31.65, s - 0.46, s + 0.46, 30.0, "round", 0, -0.4); arcBand(F, "stone", s, 29.54, 0.48, 0.79, 0, 0.12, 10); arcBand(F, "deep", s, 29.54, 0.8, 0.92, 0, 0.18, 10); });
      for (const s of [c - 2.43, c - 0.81, c + 0.81, c + 2.43]) { shaft(F, "pale", s - 0.14, 0.08, 0.09, 28.2, 29.3, 6); shaft(F, "pale", s + 0.14, 0.08, 0.09, 28.2, 29.3, 6); box(F, "pale", s - 0.27, s + 0.27, 29.3, 29.54, 0, 0.2); }
      box(F, "cope", c - 2.85, c + 2.85, 27.95, 28.2, 0, 0.24);
      box(F, "trim", 0, L, 31.0, 31.1, 0, 0.07, "ftb"); teeth(F, "pink", 0, L, 31.1, 31.38, 0.09, 0.33, 0.19); box(F, "trim", 0, L, 31.38, 31.5, 0, 0.13, "ftb");
      /* The corbelled arcade that carries the clock stage: battered piers with small arches between them. */
      const n = 7, step = W / n; box(F, "deep", 0, L, 31.65, 34, 0, 0.07, "f");
      const G = faces(b)[i];
      for (let q = 0; q <= n; q++) { const s = Math.min(W - 0.2, Math.max(0.2, q * step)), p = G.at; box(G, "plain", s - 0.2, s + 0.2, 32.3, 33.35, -0.3, 0, "flr"); const t = s + (q === 0 ? 0.32 : q === n ? -0.32 : 0); quad("plain", p(t - 0.17, 31.6, -0.28), p(t + 0.17, 31.6, -0.28), p(s + 0.2, 32.3, 0), p(s - 0.2, 32.3, 0), span("plain", 0, 0.4, 0, 0.7)); quad("plain", p(t - 0.17, 31.6, -0.28), p(s - 0.2, 32.3, 0), p(s - 0.2, 32.3, -0.3), p(s - 0.2, 32.3, -0.3)); quad("plain", p(s + 0.2, 32.3, 0), p(t + 0.17, 31.6, -0.28), p(s + 0.2, 32.3, -0.3), p(s + 0.2, 32.3, -0.3)); }
      for (let q = 0; q < n; q++) archWall(G, "plain", q * step, (q + 1) * step, 33.35, 34.05, (q + 0.5) * step, step / 2 - 0.2, 0, -0.28, "dark", 8);
    });
    rim("trim", sq(b), 34.05, 34.2, 0.12, 0.3); faces(b).forEach((F) => teeth(F, "deep", 0, W, 34.2, 34.42, 0.26, 0.3, 0.17)); rim("cope", sq(b), 34.42, 34.68, 0.36, 0.3);
    /* Plain stone spouts at the corners. */
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const F = frame(CU, CV, z / Math.SQRT2, -x / Math.SQRT2); box(F, "cope", -0.17, 0.17, 34.3, 34.66, b * 1.414, b * 1.414 + 1.15); box(F, "cope", -0.12, 0.12, 34.0, 34.3, b * 1.414, b * 1.414 + 0.62); }
    /* The clock stage. */
    const CY = 36.95, R = 1.5;
    faces(b).forEach((F, i) => {
      const m = b, p = F.at; box(F, "plain", 0, W, 34.2, CY - R - 0.02, 0, 0, "f");
      /* The wall round the clock: an arch over it and the same half circle upside down under it. */
      archWall(F, "plain", 0, W, CY, 40.4, m, R, 0, -0.5, "dark", 20);
      const under = half(m, CY, R, 20, -R); for (let q = 0; q < 20; q++) { const [s0, t0] = under[q], [s1, t1] = under[q + 1], y = CY - R - 0.02; quad("plain", p(s0, y, 0), p(s1, y, 0), p(s1, t1, 0), p(s0, t0, 0), [[s0, y], [s1, y], [s1, t1], [s0, t0]].map(([s, v]) => [s / 3.4, v / 1.7])); quad("plain", p(s0, t0, 0), p(s1, t1, 0), p(s1, t1, -0.5), p(s0, t0, -0.5)); }
      for (const [s0, s1] of [[0, m - R], [m + R, W]]) box(F, "plain", s0, s1, CY - R - 0.02, CY, 0, 0, "f");
      /* The dial: plain bars for the hours, and two hands at ten past ten. */
      const ring = (m1, r0, r1, d) => { for (let q = 0; q < 32; q++) { const f = (e, r) => p(m + Math.cos(e) * r, CY + Math.sin(e) * r, d), e0 = q / 32 * 2 * Math.PI, e1 = (q + 1) / 32 * 2 * Math.PI; quad(m1, f(e0, r0), f(e0, r1), f(e1, r1), f(e1, r0)); } };
      ring("dark", 1.27, R, -0.42); ring("dial", 0, 1.27, -0.42);
      const hand = (turn, r0, r1, w) => { const e = Math.PI / 2 - turn * 2 * Math.PI, C = Math.cos(e), S = Math.sin(e), f = (r, t) => p(m + C * r - S * t, CY + S * r + C * t, -0.36); quad("dark", f(r0, -w), f(r1, -w), f(r1, w), f(r0, w)); };
      for (let q = 0; q < 12; q++) hand(q / 12, 0.88, 1.17, 0.045); hand(10.17 / 12, -0.15, 0.72, 0.065); hand(1 / 6, -0.2, 1.08, 0.045);
      /* The molded arch, its short columns, the string course beside it and the coffered brick above. */
      arcBand(F, "trim", m, CY - 0.1, R + 0.04, R + 0.5, 0, 0.1, 20); arcBand(F, "deep", m, CY - 0.1, R + 0.5, R + 0.68, 0, 0.2, 20);
      for (const s of [-1, 1]) { shaft(F, "trim", m + s * 1.72, 0.06, 0.13, 35.5, 36.55, 8); box(F, "deep", m + s * 1.72 - 0.2, m + s * 1.72 + 0.2, 36.55, 36.85, 0, 0.2); box(F, "deep", m + s * 1.72 - 0.2, m + s * 1.72 + 0.2, 35.32, 35.5, 0, 0.2); box(F, "pink", m + s * 2.95 - 0.24, m + s * 2.95 + 0.24, 35.3, 35.78, 0, 0.06); }
      for (const [s0, s1] of [[0, m - 2.2], [m + 2.2, W]]) { box(F, "deep", s0, s1, 36.55, 36.85, 0, 0.17, "flrtb"); teeth(F, "trim", s0, s1, 36.36, 36.55, 0.11, 0.24, 0.13); }
      for (let q = 0; q < 14; q++) for (let j = 0; j < 5; j++) { const s = 0.42 + q * (W - 0.84) / 13, y = 37.3 + j * 0.53; if (Math.hypot(s - m, y - CY + 0.1) < 2.55) continue; box(F, "trim", s - 0.21, s + 0.21, y - 0.21, y + 0.21, 0, 0.07, "flrtb"); box(F, "deep", s - 0.12, s + 0.12, y - 0.12, y + 0.12, 0.07, 0.11, "flrtb"); }
      /* The parapet: corner blocks, notches, and a low gable in the middle, all with pale stone caps. */
      const G = faces(b + 0.12)[i], t = 0.45, w = W + 0.24, o = i % 2 ? t : 0, h = w / 2, g = G.at;
      box(G, "plain", 0, w, 40.4, 41.45, -t, 0, "fb"); quad("plain", g(w - o, 39.8, -t), g(o, 39.8, -t), g(o, 41.45, -t), g(w - o, 41.45, -t), span("plain", 0, w, 0, 1.6));
      box(G, "trim", 0, w, 40.4, 40.55, 0, 0.07, "ftb");
      for (const [s0, s1, e0, e1] of [[0, 1, o, 1], [w - 1, w, w - 1, w - o]]) { box(G, "plain", e0, e1, 41.45, 42.05, -t, 0, "flr"); quad("plain", g(e1, 41.45, -t), g(e0, 41.45, -t), g(e0, 42.05, -t), g(e1, 42.05, -t)); box(G, "stonecap", o ? e0 : s0 - 0.05, o ? e1 : s1 + 0.05, 42.05, 42.17, -t - 0.05, 0.06); }
      for (const [s0, s1] of [[1, 1.5], [w - 1.5, w - 1]]) box(G, "stonecap", s0, s1, 41.45, 41.53, -t, 0.04, "ft");
      const pts = [[1.5, 42], [2.6, 42.1], [h, 42.42], [w - 2.6, 42.1], [w - 1.5, 42]];
      for (let q = 0; q < 4; q++) { const [s0, y0] = pts[q], [s1, y1] = pts[q + 1], cap = 0.1; quad("plain", g(s0, 41.45, 0), g(s1, 41.45, 0), g(s1, y1, 0), g(s0, y0, 0), [[s0 / 3.4, 0], [s1 / 3.4, 0], [s1 / 3.4, 0.3], [s0 / 3.4, 0.3]]); quad("plain", g(s1, 41.45, -t), g(s0, 41.45, -t), g(s0, y0, -t), g(s1, y1, -t)); quad("stonecap", g(s0, y0 + cap, 0.05), g(s1, y1 + cap, 0.05), g(s1, y1 + cap, -t - 0.05), g(s0, y0 + cap, -t - 0.05)); quad("stonecap", g(s0, y0, 0.05), g(s1, y1, 0.05), g(s1, y1 + cap, 0.05), g(s0, y0 + cap, 0.05)); quad("stonecap", g(s1, y1, -t - 0.05), g(s0, y0, -t - 0.05), g(s0, y0 + cap, -t - 0.05), g(s1, y1 + cap, -t - 0.05)); }
      box(G, "plain", 1.5, 1.5, 41.45, 42.1, -t, 0, "l"); box(G, "plain", w - 1.5, w - 1.5, 41.45, 42.1, -t, 0, "r");
    });
    /* The deck: white membrane, a rusted grating and a hatch. */
    block("white", CU - b, CU + b, CV - b, CV + b, 39.6, 39.9, "t"); block("rust", CU - 1.9, CU + 2.0, CV - 2.7, CV - 1.6, 39.9, 40.05); for (let q = 0; q < 6; q++) block("iron", CU - 1.7 + q * 0.62, CU - 1.62 + q * 0.62, CV - 2.65, CV - 1.65, 40.05, 40.12); block("edge", CU - 0.7, CU + 0.7, CV - 0.6, CV + 0.7, 39.9, 40.2); }

  /* ---------- the east wing on Plymouth Ct ---------- */
  /* The middle block, three floors, set back a little from the pavilion. s runs north. */
  { const R = [19.6, 32.8, -9.6, 10.3], E = east(32.8, 10.3), l = 19.9, c5 = spread(0.6, l - 0.6, 5);
    box(E, "stone", 0, l, 0, 0.8, 0, 0.1, "flrt"); box(E, "brick", 0, l, 0, 0.8, 0, 0, "f"); story(E, "brick", 0, l, 0.8, 5.9, pairs(c5, 1.8, 1.15, 4.5)); box(E, "brick", 0, l, 5.9, 6.6, 0, 0, "f"); story(E, "brick", 0, l, 6.6, 10.1, pairs(c5, 1.55, 1.05, 8.95)); box(E, "brick", 0, l, 10.1, 10.6, 0, 0, "f"); story(E, "brick", 0, l, 10.6, 14.2, pairs(c5, 1.55, 1.05, 12.6));
    box(E, "deep", 0, l, 5.95, 6.2, 0, 0.18, "flrtb"); box(E, "deep", 0, l, 10.12, 10.42, 0, 0.26, "flrtb"); teeth(E, "trim", 0, l, 9.88, 10.12, 0.17, 0.3, 0.17); teeth(E, "trim", 0, l, 13.72, 13.98, 0.22, 0.3, 0.17); box(E, "trim", 0, l, 13.55, 13.72, 0, 0.11, "flrtb");
    /* The entrance under a small round red canopy. */
    { const s = 6.0, r = 1.45, n = 12, Q = (e, f) => E.at(s + Math.cos(e) * Math.cos(f) * r, 2.75 + Math.sin(f) * r, 0.1 + Math.sin(e) * Math.cos(f) * r * 1.5); for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) { const e0 = i / n * Math.PI, e1 = (i + 1) / n * Math.PI, f0 = j / 10 * Math.PI, f1 = (j + 1) / 10 * Math.PI; quad("dome", Q(e1, f0), Q(e0, f0), Q(e0, f1), Q(e1, f1)); } box(E, "door", s - 0.95, s + 0.95, 0.05, 2.6, 0, 0.14); box(E, "wide", s - 0.75, s - 0.08, 0.9, 2.35, 0.14, 0.18, "f"); box(E, "wide", s + 0.08, s + 0.75, 0.9, 2.35, 0.14, 0.18, "f"); }
    const F = south(19.6, 10.3); box(F, "plain", 0, 13.2, 6, 11.3, 0, 0, "f"); story(F, "plain", 0, 13.2, 11.3, 14.2, [[8.2, 1.15, 13.05], [10.9, 1.15, 13.05]]); box(F, "trim", 0, 13.2, 13.55, 13.72, 0, 0.11, "ftb");
    box(west(19.6, -9.6), "rear", 0, l, 6, 14.2, 0, 0, "f"); rim("cope", R, 14.2, 14.7, 0.34, 0.5, "swe"); deck(R, 14.1, 14.2);
    unit(23, 27.4, -4.2, -1.0, 14.1, 17); unit(23.4, 27.2, 2.6, 8.2, 14.1, 17.3, 1); for (const v of [-7.5, -5.2, -0.4]) block("rust", 23.5, 27, v, v + 0.12, 14.35, 14.5); block("metal", 29.3, 30.0, 3.0, 3.7, 14.1, 14.6); }
  /* The two-story end, with the long freight canopy. */
  { const R = [21.5, 33.2, 10.3, 38.1], E = east(33.2, 38.1), F = south(21.5, 38.1), G = west(21.5, 10.3), l = 27.8, w = 11.7;
    const low = [1.5, 3.2, 7.0, 8.6, 11.6, 13.2, 16.2, 17.8, 20.8, 22.4, 25.0, 26.6]; box(E, "plain", 0, l, 0, 1.15, 0, 0, "f"); story(E, "plain", 0, l, 1.15, 5.8, low.map((c) => [c, 1.0, 4.35, "seg"])); box(E, "plain", 0, l, 5.8, 6.55, 0, 0, "f");
    story(E, "plain", 0, l, 6.55, 10.25, [[1.9, 1.25, 8.6], ...pairs([5.4, 10, 14.6, 19.2, 23.8], 1.02, 0.94, 8.6)]);
    for (const c of low) { box(E, "cope", c - 0.62, c + 0.62, 0.98, 1.15, 0, 0.12); arcBand(E, "plain", c, 0.32, 0.42, 0.56, 0, 0.07, 8); box(E, "louver", c - 0.4, c + 0.4, 0.05, 0.62, 0, 0.04); }
    /* The round window of the south wall. */
    box(F, "plain", 0, w, 0, 10.25, 0, 0, "f"); { const c = w / 2, y = 7.75, p = F.at; for (let i = 0; i < 28; i++) { const f = (q, r, d) => { const e = q / 28 * 2 * Math.PI; return p(c + Math.cos(e) * r, y + Math.sin(e) * r, d); }; quad("wide", p(c, y, 0.05), f(i, 1.36, 0.05), f(i + 1, 1.36, 0.05), f(i + 1, 1.36, 0.05), [[0.5, 0.5], [0.5 + Math.cos(i / 28 * 6.283) / 2, 0.5 + Math.sin(i / 28 * 6.283) / 2], [0.5 + Math.cos((i + 1) / 28 * 6.283) / 2, 0.5 + Math.sin((i + 1) / 28 * 6.283) / 2], [0.5, 0.5]]); quad("trim", f(i, 1.34, 0.14), f(i, 1.6, 0.14), f(i + 1, 1.6, 0.14), f(i + 1, 1.34, 0.14)); quad("trim", f(i, 1.6, 0.14), f(i, 1.6, 0), f(i + 1, 1.6, 0), f(i + 1, 1.6, 0.14)); quad("dark", f(i, 1.34, 0.05), f(i, 1.34, 0.14), f(i + 1, 1.34, 0.14), f(i + 1, 1.34, 0.05)); } box(F, "sash", c - 0.04, c + 0.04, y - 1.34, y + 1.34, 0.05, 0.1, "flr"); }
    /* The side toward the lot: doors and tall windows below, four pairs of windows above. */
    box(G, "plain", 0, 13.6, 6.4, 10.25, 0, 0, "f"); box(G, "plain", 13.6, l, 0, 0.4, 0, 0, "f"); story(G, "plain", 13.6, l, 0.4, 5.8, [15.2, 17.6, 20.0, 22.6, 25.2].map((c) => [c, 1.15, 3.2, "seg"])); box(G, "plain", 13.6, l, 5.8, 6.55, 0, 0, "f"); story(G, "plain", 13.6, l, 6.55, 10.25, [...pairs([15.6, 19.2, 22.8], 1.02, 0.94, 8.5), [26, 1.0, 8.5]]);
    for (const [H, a, b] of [[E, 0, l], [F, 0, w]]) { teeth(H, "trim", a, b, 9.82, 10.05, 0.17, 0.3, 0.17); box(H, "trim", a, b, 9.66, 9.82, 0, 0.09, "flrtb"); } teeth(F, "trim", 0, w, 4.45, 4.65, 0.07, 0.3, 0.16); rim("cope", [21.54, 33.2, 13.6, 38.1], 0.75, 0.95, 0.09, 0.02, "s");
    rim("cope", R, 10.25, 10.7, 0.26, 0.45, "swe"); deck(R, 9.95, 10.25, 0.45); block("roof", 23.2, 30.2, 10.6, 15.9, 9.9, 11.1); block("cope", 23.1, 30.3, 15.9, 16.15, 9.9, 11.35); block("metal", 22.6, 23.2, 35.8, 36.4, 9.95, 10.5); block("metal", 23.3, 27.8, 11, 15.4, 11.1, 11.25, "fklrt");
    /* The canopy: brown metal on iron brackets. */
    const s0 = 5.0, s1 = 27.6, p = E.at; quad("tile", p(s0, 4.5, 3.4), p(s1, 4.5, 3.4), p(s1, 5.75, 0.05), p(s0, 5.75, 0.05), [[0, 0], [9.4, 0], [9.4, 0.6], [0, 0.6]]); quad("dark", p(s1, 4.4, 3.35), p(s0, 4.4, 3.35), p(s0, 5.6, 0.05), p(s1, 5.6, 0.05)); box(E, "dark", s0, s1, 4.3, 4.52, 3.3, 3.42);
    for (const s of spread(s0, s1, 8)) { const [H] = E.sub(s, 0.02, s, 3.3); bar(H, "iron", [0, 2.7, 0], [2.6, 4.55, 0], 0.13); bar(H, "iron", [0, 4.35, 0], [3.25, 4.35, 0], 0.13); bar(H, "iron", [0.06, 2.5, 0], [0.061, 4.4, 0], 0.13); } }

  /* ---------- the west wing's old end, and the wall south of it ---------- */
  { const G = west(-30.5, -14.6), l = 10, low = spread(0.3, l - 0.1, 5).map((c) => [c, 1.05, 4.15, "round"]); box(G, "stone", 0, l, 0, 0.8, 0, 0.12, "flrt"); story(G, "brick", 0, l, 0.8, 5.3, low); impost(G, 0, l, 3.3, 3.6, low);
    /* The tiled roof, its gutter, the dormer and the tall chimney. */
    const v0 = -14.55, v1 = -4.5, p = P.at, e = [-31.3, 4.7], r = [-25.7, 9.58]; quad("tile", p(e[0], e[1], v0), p(e[0], e[1], v1), p(r[0], r[1], v1), p(r[0], r[1], v0), [[0, 0], [4.2, 0], [4.2, 1.2], [0, 1.2]]); block("cope", e[0] - 0.12, e[0] + 0.03, v0, v1 + 0.05, 4.52, 4.74, "fklrtb"); quad("trim", p(e[0], 4.55, v1), p(-30.5, 4.6, v1), p(-30.5, 5.35, v1), p(e[0], 4.7, v1)); quad("dark", p(e[0], 4.55, v1), p(e[0], 4.55, v0), p(-30.5, 5.1, v0), p(-30.5, 5.1, v1));
    quad("trim", p(-30.5, 5.35, v1), p(-30.2, 6.5, v1 + 0.01), p(r[0], r[1] - 0.05, v1), p(r[0], r[1], v1)); quad("brick", p(-30.5, 0, -4.6), p(-30, 0, -4.6), p(-30, 5.6, -4.6), p(-30.5, 5.3, -4.6));
    { const c = -9.9, w = 0.75, u0 = -29.1, y0 = 6.6, D = west(u0, c - w); box(D, "tile", 0, 2 * w, y0, 8.4, 0, 0, "f"); box(D, "glass", 0.3, 2 * w - 0.3, 7.0, 8.25, 0, 0.05, "f"); block("tile", u0, -26.6, c - w, c + w, 6.7, 8.4, "fk"); quad("tile", p(u0, 8.4, c - w), p(u0, 8.4, c + w), p(u0, 9.35, c), p(u0, 9.35, c)); quad("tile", p(u0 - 0.35, 8.2, c + w + 0.2), p(-26.9, 8.2, c + w + 0.2), p(-26, 9.42, c), p(u0 - 0.35, 9.42, c)); quad("tile", p(-26.9, 8.2, c - w - 0.2), p(u0 - 0.35, 8.2, c - w - 0.2), p(u0 - 0.35, 9.42, c), p(-26, 9.42, c)); }
    const Q = [-27.0, -25.4, -4.9, -3.6]; block("brick", ...Q, 7, 14.6, "fklr"); rim("trim", Q, 14.6, 14.85, 0.1, 0.1); rim("trim", Q, 14.85, 15.2, 0.2, 0.1); block("brick", Q[0] - 0.1, Q[1] + 0.1, Q[2] - 0.1, Q[3] + 0.1, 15.2, 15.65, "fklr"); block("cope", Q[0] - 0.18, Q[1] + 0.18, Q[2] - 0.18, Q[3] + 0.18, 15.65, 15.85, "fklrtb"); for (const u of [-26.6, -25.8]) block("dark", u - 0.2, u + 0.2, -4.5, -4.0, 15.85, 15.92);
    /* Assumed: plain brick piers with broad windows down to the south end. */
    const H = west(-30, -4.6), k = 28.5, c = spread(0, k, 9); box(H, "stone", 0, k, 0, 0.8, 0, 0.1, "flrt"); story(H, "plain", 0, k, 0.8, 6.3, c.map((s) => [s, 1.9, 4.2, "seg"])); for (const s of c) for (const q of [-0.32, 0.32]) box(H, "sash", s + q - 0.04, s + q + 0.04, 0.82, 4.0, -0.38, -0.28, "flr"); box(H, "trim", 0, k, 5.1, 5.3, 0, 0.09, "flrtb"); }

  /* ---------- the newer part: green roofs, skylit nave and glass ends ---------- */
  const height = (line, u) => { for (let i = 0; i + 1 < line.length; i++) if (u <= line[i + 1][0]) { const [a, b] = [line[i], line[i + 1]]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); } return line[line.length - 1][1]; };
  /*
   * A glass wall from s0 to s1 in n bays under a top edge given by top(s): clear glass, a dull red band, dark green panels or louvers,
   * a rail, and glass again to the roof, in white bars.
   */
  const curtain = (F, s0, s1, n, top, vents = 0) => {
    const w = (s1 - s0) / n, p = F.at, rows = [["spandrel", 0, 0.25], ["wide", 0.25, 2.25], ["band", 2.25, 2.7], ["spandrel", 2.7, 4.55]];
    for (let i = 0; i < n; i++) {
      const a = s0 + i * w, b = a + w; for (const [m, y0, y1] of rows) { const k = m === "spandrel" && y0 > 1 && i % 5 < vents ? "louver" : m; box(F, k, a, b, y0, y1, -0.1, -0.1, "f"); }
      quad("wide", p(a, 4.55, -0.1), p(b, 4.55, -0.1), p(b, top(b), -0.1), p(a, top(a), -0.1), [[i * 0.37, 0], [i * 0.37 + 0.5, 0], [i * 0.37 + 0.5, 0.9], [i * 0.37, 0.9]]);
    }
    for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.04, Math.max(s0 + 0.04, s0 + i * w)); box(F, "white", s - 0.04, s + 0.04, 0.25, top(s) - 0.05, -0.1, 0, "flr"); }
    for (const y of [2.25, 2.7, 4.55]) box(F, "white", s0, s1, y - 0.035, y + 0.035, -0.1, -0.02, "ftb");
  };
  /* One roof slope between two profile points, from v0 to v1. */
  const slope = (a, b, v0, v1) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 6, w = (v1 - v0) / 3.6, up = b[1] > a[1], uv = [[0, up ? 0 : l], [w, up ? 0 : l], [w, up ? l : 0], [0, up ? l : 0]]; quad("green", P.at(a[0], a[1], v0), P.at(a[0], a[1], v1), P.at(b[0], b[1], v1), P.at(b[0], b[1], v0), uv); };
  for (const line of [WEST, EAST]) {
    const F = south(0, SOUTH);
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]], v0 = line === WEST && i < 2 ? -14.55 : -13.6; slope(a, b, line === WEST && i === 0 ? -4.5 : v0, SOUTH + 0.55);
      /* The glass gable, the green edge of the roof over it, and the plain north end. */
      curtain(F, a[0] + (i ? 0 : 0.26), b[0], 3, (s) => height(line, s) - 0.1, i % 2 ? 0 : 2);
      const p = P.at, z = SOUTH + 0.55; quad("edge", p(a[0], a[1] - 0.38, z), p(b[0], b[1] - 0.38, z), p(b[0], b[1] + 0.04, z), p(a[0], a[1] + 0.04, z)); quad("edge", p(a[0], a[1] - 0.38, SOUTH - 0.1), p(b[0], b[1] - 0.38, SOUTH - 0.1), p(b[0], b[1] - 0.38, z), p(a[0], a[1] - 0.38, z));
      quad("rear", p(b[0], 6, v0), p(a[0], 6, v0), p(a[0], a[1], v0), p(b[0], b[1], v0));
      if (i % 2 && i + 2 < line.length) { block("metal", b[0] - 0.4, b[0] + 0.4, v0 + 0.05, SOUTH + 0.5, b[1], b[1] + 0.16, "fkt"); for (let q = 0; q < 5; q++) if (hash(q + b[0]) > 0.45) block("rust", b[0] - 0.2, b[0] + 0.2, v0 + 3 + q * 7, v0 + 6 + q * 7, b[1] + 0.16, b[1] + 0.21, "fklrt"); }
      else if (i % 2 === 0) block("edge", b[0] - 0.14, b[0] + 0.14, line === WEST && !i ? -4.5 : v0, z, b[1] - 0.02, b[1] + 0.09, "fklrt");
    }
    line.forEach(([u], i) => { if (i % 2 === 0 && (line === EAST ? u > 2 : u < -14)) shaft(P, "silver", Math.min(19, Math.max(-29.9, u)), SOUTH + 0.12, 0.2, 0, height(line, u) - 0.35, 10); });
  }
  /* The eave over the west wall, the gutter strip behind the front range, and the low roof beside the east wing. */
  block("edge", -31.14, -30.98, -4.4, SOUTH + 0.55, 5.94, 6.14, "fklrtb"); quad("green", P.at(-31.0, 6.09, -4.4), P.at(-31.0, 6.09, SOUTH + 0.55), P.at(-30.2, 6.6, SOUTH + 0.55), P.at(-30.2, 6.6, -4.4), [[0, 0], [8.02, 0], [8.02, 0.16], [0, 0.16]]); quad("dark", P.at(-31.0, 6.05, SOUTH + 0.55), P.at(-31.0, 6.05, -4.4), P.at(-30, 6.3, -4.4), P.at(-30, 6.3, SOUTH + 0.55));
  block("roof", -22.3, -12.9, BACK, -13.6, 6.9, 7.2, "ft"); block("roof", 1.1, 19.3, BACK, -13.6, 6.9, 7.2, "ft"); for (const [u, w] of [[4.2, 0.7], [6.8, 0.9], [9.4, 0.8], [11.3, 1.1], [13.6, 0.8], [15.8, 1.0], [-20.6, 0.9]]) block(hash(u) > 0.5 ? "metal" : "rust", u, u + w, -15.0, -14.1, 7.2, 8.3);
  block("roof", 19.2, 21.5, -9.6, SOUTH, 6.4, 6.7, "ft"); box(south(19.2, SOUTH - 0.3), "rear", 0, 2.3, 0, 6.4, 0, 0, "f"); quad("rear", P.at(19.26, 6.4, SOUTH), P.at(19.26, 6.4, -13.6), P.at(19.26, 7.0, -13.6), P.at(19.26, 7.0, SOUTH));
  /* The nave. Its slopes run on over the glass room at the south end, down to wider eaves. */
  const AP = [-6, 11.15, 28.2], W0 = -15.9, E0 = 4.4, LOW = 7.25, ROOMV = 28.2;
  for (const [a, b] of [[NAVE[0], NAVE[1]], [NAVE[1], NAVE[2]]]) slope(a, b, BACK, SOUTH);
  slope([W0, LOW], NAVE[1], SOUTH, ROOMV); slope(NAVE[1], [E0, LOW], SOUTH, ROOMV);
  for (const [u, y0, y1, F] of [[-12.9, 7.2, 8.3, west(-12.9, BACK)], [1.1, 7.2, 8.2, east(1.1, SOUTH)]]) { box(F, "edge", 0, SOUTH - BACK, y0, y1, 0, 0, "f"); block("edge", u - 0.12, u + 0.12, BACK, SOUTH, y1 - 0.18, y1 + 0.05, "fklrtb"); }
  { const p = P.at; quad("edge", p(W0, LOW, SOUTH), p(NAVE[1][0], LOW, SOUTH), p(NAVE[1][0], 11.15, SOUTH), p(W0, LOW, SOUTH)); quad("edge", p(NAVE[1][0], LOW, SOUTH - 0.02), p(W0, LOW, SOUTH - 0.02), p(W0, LOW, SOUTH - 0.02), p(NAVE[1][0], 11.1, SOUTH - 0.02)); quad("edge", p(E0, LOW, SOUTH - 0.02), p(NAVE[1][0], LOW, SOUTH - 0.02), p(NAVE[1][0], 11.1, SOUTH - 0.02), p(E0, LOW, SOUTH - 0.02)); }
  /* The skylight along the ridge, its end frames, ridge cap and two white boxes. */
  for (const s of [-1, 1]) { const g = s < 0 ? (11.15 - 8.3) / 6.9 : (11.15 - 8.2) / 7.1, p = P.at, a = -6 + s * 1.85, y = 11.15 - 1.85 * g + 0.12, z0 = -14.9, z1 = 23.2, uv = [[0, 0], [22.4, 0], [22.4, 1], [0, 1]]; if (s < 0) quad("sky", p(a, y, z0), p(a, y, z1), p(-6, 11.3, z1), p(-6, 11.3, z0), uv); else quad("sky", p(a, y, z1), p(a, y, z0), p(-6, 11.3, z0), p(-6, 11.3, z1), uv); block("white", Math.min(a, a + s * 0.1), Math.max(a, a + s * 0.1), z0, z1, y - 0.2, y + 0.05, "fklrt"); block("white", a + s * 0.35 - 0.6, a + s * 0.35 + 0.6, 5.2, 6.5, y - 0.3, y + 0.22); }
  block("white", -6.07, -5.93, -14.9, 23.2, 11.25, 11.38, "fklrt");
  /* The glass room: five sides on silver columns under a faceted roof. */
  const ROOM = [[W0, SOUTH], [W0, ROOMV], [-13.9, 33.9], [-8.6, 37.7], [-2.4, 37.7], [2.5, 34.2], [E0, ROOMV], [E0, SOUTH]];
  for (let i = 0; i + 1 < ROOM.length; i++) {
    const [a, b] = [ROOM[i], ROOM[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, O = frame(a[0], a[1], dx, dz), F = frame(a[0] + dz * 0.55, a[1] - dx * 0.55, dx, dz), side = i === 0 || i === 6;
    /* The walls stand 0.55 m inside the eaves. */
    const t0 = i === 0 ? 0 : 0.27, t1 = i === 6 ? l : l - 0.27; curtain(F, t0, t1, side ? 2 : 3, () => 7.0, i === 1 ? 1 : 0);
    if (i === 3) { box(F, "white", l / 2 - 1.0, l / 2 + 1.0, 0.05, 2.25, -0.1, 0.04); for (const s of [-0.48, 0.48]) box(F, "wide", l / 2 + s - 0.4, l / 2 + s + 0.4, 0.2, 2.1, 0.04, 0.08, "f"); }
    box(O, "edge", 0, l, 6.98, LOW + 0.05, -0.1, 0.04, "flrtb"); { const q = O.at; quad("edge", q(0, 6.98, -0.62), q(l, 6.98, -0.62), q(l, 6.98, -0.1), q(0, 6.98, -0.1)); }
    if (i && i < 7) { const n = [ROOM[i - 1], a, b], d = Math.hypot(a[0] + 5.7, a[1] - 28.2) || 1, k = 0.62; shaft(P, "silver", a[0] + (-5.7 - a[0]) / d * k, a[1] + (28.2 - a[1]) / d * k, 0.2, 0, 6.98, 10); }
    if (!side) { const len = Math.hypot(l / 2, 9.5) / 6; quad("green", P.at(a[0], LOW, a[1]), P.at(b[0], LOW, b[1]), P.at(AP[0], AP[1], AP[2]), P.at(AP[0], AP[1], AP[2]), [[0, 0], [l / 3.6, 0], [l / 7.2, len], [l / 7.2, len]]); }
    /* A green cap on each hip. */
    if (i && i < 7) { const l2 = Math.hypot(AP[0] - a[0], AP[2] - a[1]), ux = (AP[0] - a[0]) / l2, uz = (AP[2] - a[1]) / l2, w = 0.13, q = (t, e, y) => P.at(a[0] + ux * l2 * t - uz * e, y, a[1] + uz * l2 * t + ux * e); quad("edge", q(0, -w, LOW + 0.09), q(1, -w, 11.24), q(1, w, 11.24), q(0, w, LOW + 0.09)); quad("edge", q(0, w, LOW + 0.09), q(1, w, 11.24), q(1, -w, 11.24), q(0, -w, LOW + 0.09)); }
  }
  /* The low flat-roofed bay between the glass room and the west gables. */
  { const F = south(-18.6, 30.6), G = west(-18.6, SOUTH); curtain(F, 0, 3.2, 2, () => 6.3, 1); curtain(G, 0, 6.7, 4, () => 6.3, 0); block("white", -18.8, -15.3, SOUTH, 30.8, 6.3, 6.62, "fklrtb"); shaft(P, "silver", -18.5, 30.5, 0.17, 0, 6.3, 10); block("metal", -17.6, -16.3, 24.6, 26.0, 6.62, 8.4); block("louver", -17.65, -16.25, 24.7, 25.9, 6.9, 8.2, "lr"); box(east(-15.35, 30.6), "wide", 0, 2.4, 0.2, 6.3, 0, 0, "f"); }

  /* Small skylights and vents on the green roofs, placed from the 2025 aerial as [u, v]. */
  const roofAt = (u) => u < -13 ? height(WEST, u) : u > 1.2 ? height(EAST, u) : height(NAVE, u);
  for (const [u, v] of [[-17.7, -2.4], [-15.5, -2.4], [-17.6, 3.7], [-15.4, 3.5], [-17.7, 6.8], [-15.5, 6.8], [-17.8, 10.7], [-15.5, 10.6], [-17.6, 21.2], [-15.3, 21.2], [-24.4, -11.1]]) block("metal", u - 0.45, u + 0.45, v - 0.42, v + 0.42, roofAt(u) - 0.4, roofAt(u) + 0.22, "fklr"), block("wide", u - 0.42, u + 0.42, v - 0.39, v + 0.39, roofAt(u), roofAt(u) + 0.24, "t"), rim("white", [u - 0.38, u + 0.38, v - 0.35, v + 0.35], roofAt(u) + 0.1, roofAt(u) + 0.3, 0.08, 0.04);
  [[-20, -9.8], [-22.0, -3.3], [-13.6, -1.1], [-24.5, 1.0], [-22.7, 4.8], [-22.9, 12.7], [-22.9, 20.0], [-19.4, 12.3], [-15, 12.2], [-14.4, 15.3], [-14.4, 19.9], [1.7, 0.6], [6.0, -5.6], [12.1, -10.8], [12.9, 2.6], [7.5, 10.2], [16.6, 5.8], [7.7, 16.7], [10.9, 16.0], [16.9, 16.8], [-8.5, 26.6], [-3.5, 26.6]].forEach(([u, v], i) => { const y = roofAt(u); shaft(P, i % 4 ? "metal" : "rust", u, v, 0.2, y - 0.2, y + 0.45, 8); shaft(P, i % 4 ? "metal" : "rust", u, v, 0.33, y + 0.45, y + 0.7, 8, 0.12, true); });

  /* ---------- canopies and shopfronts on Polk St ---------- */
  /* A sloping metal roof from height yw at the wall to yf at the front, on iron posts with curved brackets and latticed ends. */
  const canopy = (F, s0, s1, yw, yf, d0, d, posts) => {
    const p = F.at, w = (s1 - s0) / 3.2; quad("awning", p(s0, yf, d), p(s1, yf, d), p(s1, yw, d0), p(s0, yw, d0), [[0, 0], [w, 0], [w, 0.8], [0, 0.8]]); quad("iron", p(s1, yf - 0.1, d), p(s0, yf - 0.1, d), p(s0, yw - 0.1, d0), p(s1, yw - 0.1, d0));
    box(F, "iron", s0, s1, yf - 0.42, yf + 0.03, d - 0.08, d + 0.02); for (const s of [s0, s1]) box(F, "iron", s - 0.05, s + 0.05, yf - 0.42, yf - 0.1, d0, d - 0.08);
    for (const s of [s0 + 0.06, s1 - 0.06]) { const [H, l] = F.sub(s, d0, s, d), n = 4; for (let i = 0; i < n; i++) { const a = l * i / n, b = l * (i + 1) / n, y = (t) => yw - 0.12 + (yf - yw) * t / l; bar(H, "iron", [a + 0.01, yf - 0.15, 0], [b, y(b), 0], 0.05); bar(H, "iron", [a + 0.01, y(a), 0], [b, yf - 0.15, 0], 0.05); bar(H, "iron", [a + 0.02, yf - 0.2, 0], [a + 0.021, y(a), 0], 0.06); } }
    for (const s of posts) { shaft(F, "iron", s, d - 0.35, 0.1, 0, yf - 0.4, 8); box(F, "iron", s - 0.17, s + 0.17, 0, 0.5, d - 0.52, d - 0.18); for (const e of [-1, 1]) { bar(F, "iron", e < 0 ? [s - 0.8, yf - 0.42, d - 0.35] : [s, yf - 1.3, d - 0.35], e < 0 ? [s, yf - 1.3, d - 0.35] : [s + 0.8, yf - 0.42, d - 0.35], 0.08); } const [H] = F.sub(s, d - 0.35, s, 0); bar(H, "iron", [0, yf - 1.3, 0], [0.85, yf - 0.42, 0], 0.08); }
  };
  canopy(north(-22.3, -30), 1.2, 6.7, 5.55, 4.35, 0.05, 5.1, [1.6, 6.3]);
  canopy(north(-6.1, -28.6), 0, 4.0, 6.75, 4.6, 0.05, 7.4, [0.3, 3.7]);
  canopy(north(34.1, -30.3), 1.4, 13.4, 5.5, 4.3, 0.05, 5.0, [1.8, 5.6, 9.4, 13.0]);
  /* The enclosed shopfronts between the tower and the north-east pavilion, under a long lean-to roof. */
  { const F = north(19.25, -28.6), l = 17.4, d = 2.4, n = 11, w = l / n, p = F.at;
    quad("awning", p(0, 4.25, d + 0.4), p(l, 4.25, d + 0.4), p(l, 5.65, 0.05), p(0, 5.65, 0.05), [[0, 0], [5.4, 0], [5.4, 0.5], [0, 0.5]]); box(F, "iron", 0, l, 3.75, 4.27, d - 0.05, d + 0.42, "flrb"); box(F, "iron", 0, l, 0, 0.45, d - 0.1, d + 0.05, "ft"); quad("wide", p(0, 0.4, d), p(l, 0.4, d), p(l, 3.8, d), p(0, 3.8, d), span("wide", 0, l, 0.4, 3.8));
    for (let i = 0; i <= n; i++) { const s = Math.min(l - 0.06, Math.max(0.06, i * w)); box(F, "iron", s - 0.06, s + 0.06, 0.4, 3.78, d - 0.02, d + 0.1, "flr"); } box(F, "iron", 0, l, 2.6, 2.72, d - 0.02, d + 0.07, "ftb"); for (const i of [2, 5, 8]) { box(F, "iron", i * w + 0.12, (i + 1) * w - 0.12, 0.05, 2.6, d + 0.05, d + 0.1, "flr"); box(F, "wide", i * w + 0.26, (i + 1) * w - 0.26, 0.4, 2.45, d + 0.1, d + 0.13, "f"); } }

  /* ---------- machinery on the front range ---------- */
  unit(-5.8, -3.2, -22.4, -17.8, 13.9, 16, 2); unit(15.6, 17.1, -25.6, -22.6, 13.9, 15.8, 2); unit(13.4, 14.7, -24.6, -22.4, 13.9, 15.2, 1); block("metal", 16.2, 17, -22.6, BACK, 14.3, 14.75, "fklrtb"); block("brick", 18.0, 19.2, -16.2, -14.9, 13, 16, "fklr"); block("cope", 17.95, 19.25, -16.25, -14.85, 16, 16.15); block("stone", -12.4, -10.0, -19.4, -17.0, 13.9, 14.15); block("rust", -11.7, -10.9, -18.6, -17.9, 14.15, 14.4);
  for (const v of [-20.0, -17.4]) for (const [a, b] of [[-9.6, -6], [-3, 0.4]]) block("iron", a, b, v, v + 0.12, 13.88, 14.05); for (const [u, v] of [[-14.4, -21.3], [-13.6, -21.0], [-13.0, -21.4], [11.2, -20.4], [11.6, -19.2]]) block("iron", u, u + 0.5, v, v + 0.5, 13.9, 14.5);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Dearborn Station, 47 W Polk St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = DEARBORN_STATION_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
