/*
 * Monadnock Building, 53 W Jackson Blvd, Chicago, as it stands today. The north half, by Burnham and Root (1891), is 16 stories and an
 * attic on load-bearing brick walls. The south half, by Holabird and Roche (1893), has a metal frame, terra-cotta trim and a heavy cornice.
 * It replaces OpenStreetMap way 73671128. For Chicago Cityscape's Development Map.
 *
 * All four sides are street fronts: Jackson Blvd (north), Dearborn St (east), Van Buren St (south) and Federal St (west).
 *
 * Where the numbers come from (sources: monadnock-building.md):
 *   - Measured, OpenStreetMap: the place, the turn and the length, 121.7 m.
 *   - Measured, the State's 2022 LiDAR above the street: north half 61.5 m, south half 63.7 m, the line between them, the roof houses.
 *   - Scaled from the floor plan published by the National Park Service in 1989 (+-0.3 m): every bay, pier and window along all four walls.
 *   - Counted in photos: floors, windows per bay, arches, brackets.
 *   - Scaled from photos (+-0.5 m): floor heights, the base, the curves at the foot and the top, the corner radius.
 *   - The County's 2025 aerial: what stands on the roof.
 * Assumed: the Federal St ground floor, relief depths, roof-house walls, blinds, grime.
 * About 57,000 triangles, 21 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in federal-plaza and fisher-building.
 * No lettering, figures, signs or L tracks: ornament is plain relief.
 */
export const MONADNOCK_BUILDING_CENTRE = [-87.629552, 41.877539];
export const MONADNOCK_BUILDING_BBOX = [-87.629710, 41.876980, -87.629394, 41.878098];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877539 * Math.PI / 180);
const TURN = 0.0209;                                    // the long walls' turn from north, radians
const HU = 10, NORTH = -60.15, SPLIT = 0.15, SOUTH = 60.2;   // half the width; the north face, the line between the halves, the south face
const LN = SPLIT - NORTH, LS = SOUTH - SPLIT;           // the length of each half
/* OpenStreetMap way 73671128, metres east and south of the center */
const OUTLINE = [[8.62, -60.96], [-11.16, -60.73], [-9.03, 60.97], [11.58, 60.71], [8.62, -60.96]];

/* Heights. North half: the plinth's ledge, floor 3, the floor height, the top of the bays, the top. */
const LEDGE = 4.4, N3 = 8.9, NP = 3.69, BAY_TOP = N3 + 13 * NP, N_TOP = 61.5;
/* South half: floor 4 (over the three-story base), the floor height, the top of the bays, the top of the cornice. */
const S4 = 12.3, SP = 3.633, S_BAY_TOP = S4 + 12 * SP, S_TOP = 63.7;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function monadnockBuildingFootprints(origin = MONADNOCK_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = MONADNOCK_BUILDING_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildMonadnockBuilding({ THREE, origin = MONADNOCK_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Courses of blocks or bricks in slightly different tones: cols x rows to a tile, joints of width j, and faint soot. */
  const courses = (rgb, spread, cols, rows, j, seed, joint = "rgba(25,14,12,0.40)") => canvas(512, 512, (g, w, h) => {
    const bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const t = (hash(seed + (c + cols) % cols * 13 + r * 71) - 0.5) * spread, x = c * bw + (r % 2) * bw / 2;
      g.fillStyle = "rgb(" + rgb.map((v) => Math.round(v + t)).join() + ")"; g.fillRect(x, r * bh, bw + 1, bh + 1);
      g.fillStyle = joint; g.fillRect(x, r * bh, j, bh);
    }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, w, j);
    for (let i = 0; i < 160; i++) { g.fillStyle = hash(i + seed) > 0.5 ? "rgba(30,18,16,0.07)" : "rgba(220,180,165,0.05)"; const r = 10 + hash(i + 9) * 34; g.fillRect(hash(i + 3) * w, hash(i + 500) * h, r * 1.6, r * 0.6); }
  });
  /* A running wave and leaf pattern, lit from above, for the terra-cotta bands. */
  const relief = (back, dark, mid, light) => canvas(256, 128, (g, w, h) => {
    g.fillStyle = back; g.fillRect(0, 0, w, h);
    for (const [o, c, l] of [[4, dark, 13], [0, mid, 10], [-3, light, 3]]) {
      g.strokeStyle = c; g.lineWidth = l; g.lineCap = "round";
      for (let i = -1; i < 5; i++) { const x = i * 64 + 32; g.beginPath(); g.arc(x, h / 2 + o, 20, 0.4, 5.6); g.stroke(); g.beginPath(); g.moveTo(x + 18, h / 2 + 10 + o); g.quadraticCurveTo(x + 32, h - 14 + o, x + 48, h / 2 + 16 + o); g.stroke(); g.beginPath(); g.arc(x, h / 2 + o, 5, 0, 7); g.stroke(); }
    }
    g.fillStyle = light; g.fillRect(0, 2, w, 5); g.fillStyle = dark; g.fillRect(0, h - 8, w, 8);
  });
  /* Eight double-hung windows side by side: dark glass, sky, and blinds at different heights, in dark sashes. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.3, 0.85, 0.5, 0, 0.45, 0.15, 0.5];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#7c8b96" : "#4d5a64"); s.addColorStop(0.5, "#46535d"); s.addColorStop(1, "#272f37");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "#b9b28f"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "#2e1f1c"; g.fillRect(x, 0, 11, 256); g.fillRect(x + 117, 0, 11, 256); g.fillRect(x, 0, 128, 12); g.fillRect(x, 240, 128, 16); g.fillRect(x, 121, 128, 11);
    }
  });
  /* Shop glass: a dark room with warm lamps behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 80, h); s.addColorStop(0, "#66727a"); s.addColorStop(0.5, "#3d464c"); s.addColorStop(1, "#23292d");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,215,140,0.55)"; for (const x of [50, 130, 210]) { g.beginPath(); g.ellipse(x, 74, 9, 6, 0, 0, 7); g.fill(); }
  });
  /* The roof: strips of weathered gray felt. */
  const felt = courses([124, 124, 116], 20, 4, 12, 2, 60, "rgba(70,68,60,0.35)");
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(courses([113, 91, 87], 16, 8, 24, 1.6, 5), 0xffffff, 0.88),
    plinth: mat(courses([106, 77, 71], 14, 8, 24, 1.6, 31), 0xffffff, 0.88),
    brickS: mat(courses([99, 84, 81], 16, 8, 24, 1.6, 77), 0xffffff, 0.9),
    granite: mat(courses([166, 131, 120], 13, 3, 4, 2, 12, "rgba(60,30,25,0.30)"), 0xffffff, 0.75),
    stone: mat(courses([116, 96, 90], 15, 2, 4, 9, 45, "rgba(28,18,16,0.62)"), 0xffffff, 0.85),
    trim: mat(null, 0x6a5550, 0.8), leaf: mat(relief("#574540", "#2f2421", "#786259", "#988078"), 0xffffff, 0.85),
    glass: mat(panes, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05),
    sash: mat(null, 0x2e1f1c, 0.7), iron: mat(null, 0x2b2726, 0.7, 0.1), oak: mat(null, 0xb07a34, 0.65),
    copper: mat(null, 0x66534d, 0.7, 0.1), soffit: mat(null, 0x3f4a40, 0.85), coping: mat(null, 0x8f9a8d, 0.8),
    roof: mat(felt, 0xffffff, 0.95), white: mat(null, 0xd6d7d3, 0.95), house: mat(courses([150, 104, 82], 18, 8, 24, 1.6, 9), 0xffffff, 0.9),
    metal: mat(null, 0xa3a7a6, 0.7, 0.15), fan: mat(null, 0x33302d, 0.8), skylight: mat(null, 0x7d9298, 0.55, 0.05),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { brick: [1.76, 1.68], plinth: [1.76, 1.68], brickS: [1.76, 1.68], house: [1.76, 1.68], granite: [4.2, 4], stone: [2.6, 3.4], leaf: [1.3, 0.62], shop: [3.4, 3.4], roof: [8, 6] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One four-sided face, corners counterclockwise from outside. uv lists four pairs; normals, when given, one per corner. */
  const quad = (m, a, b, c, d, uv, normals) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    if (!normals) {
      const p = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], q = [d[0] - b[0], d[1] - b[1], d[2] - b[2]];
      const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) || 1;
      const k = n.map((v) => v / l); normals = [k, k, k, k];
    }
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]]; const pts = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) { h.pos.push(...pts[i]); h.nor.push(...normals[i]); h.uv.push(...uv[i]); }
  };
  /* A wall's own frame: s metres along it from the left as seen from outside, y up, d metres out from it. */
  const frame = (x, z, dx, dz) => ({
    at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d],
    dir: (s, y, d) => { const l = Math.hypot(s, y, d) || 1; return [(dx * s - dz * d) / l, y / l, (dz * s + dx * d) / l]; },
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
  /* Points of a half circle from the left side over the top to the right side. */
  const half = (cs, cy, r, n) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [cs + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  /* A raised arch between radii r0 and r1, from depth d0 out to d1: its front, outer edge and underside. */
  const arcBand = (F, m, cs, cy, r0, r1, d0, d1, n = 8) => {
    const a = half(cs, cy, r0, n), b = half(cs, cy, r1, n), p = (q, d) => F.at(q[0], q[1], d);
    for (let i = 0; i < n; i++) {
      quad(m, p(a[i], d1), p(a[i + 1], d1), p(b[i + 1], d1), p(b[i], d1), span(m, i * 0.4, i * 0.4 + 0.4, 0, 0.55));
      quad(m, p(b[i], d1), p(b[i + 1], d1), p(b[i + 1], d0), p(b[i], d0)); quad(m, p(a[i], d0), p(a[i + 1], d0), p(a[i + 1], d1), p(a[i], d1));
    }
  };
  /* A wall panel from s0 to s1 and cy to y1 with a round-headed opening, its curved underside, and glass set back in it. */
  const archWall = (F, m, s0, s1, cy, y1, cs, r, d, back, glass, n = 8) => {
    const pts = half(cs, cy, r, n), p = F.at, [w, h] = TILE[m] ?? [1, 1];
    const face = (a, b) => quad(m, p(a[0], a[1], d), p(b[0], b[1], d), p(b[0], y1, d), p(a[0], y1, d), [[a[0] / w, a[1] / h], [b[0] / w, b[1] / h], [b[0] / w, y1 / h], [a[0] / w, y1 / h]]);
    if (cs - r - s0 > 0.01) face([s0, cy], pts[0]); if (s1 - cs - r > 0.01) face(pts[n], [s1, cy]);
    for (let i = 0; i < n; i++) {
      face(pts[i], pts[i + 1]); quad(m, p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
      quad(glass, p(pts[i][0], cy, back), p(pts[i + 1][0], cy, back), p(...pts[i + 1], back), p(...pts[i], back), [[0.03, 0.2], [0.09, 0.2], [0.09, 0.4], [0.03, 0.4]]);
    }
  };
  let serial = 0;
  /* Texture coordinates of the next window in the row of eight. */
  const pane = () => { const i = Math.floor(hash(serial++) * 8) / 8; return [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]; };

  /* ---------- the north half: one curved brick skin ---------- */
  /* How far the wall stands out at height y: a curve at the foot, and another in place of a cornice. */
  const FOOT = 9.5, NECK = 58.2;
  const out = (y) => y < FOOT ? 0.72 * ((FOOT - y) / (FOOT - LEDGE)) ** 2.1 : y > NECK ? 0.8 * ((y - NECK) / (N_TOP - NECK)) ** 2 : 0;
  /* The corner's radius: small at the foot, wide at the top. */
  const radius = (y) => 0.4 + 1.25 * (y - LEDGE) / (N_TOP - LEDGE);
  /* The bays grow out of the wall over a rounded underside. */
  const B0 = 7.95, B1 = 8.9, grow = (y) => y <= B0 ? 0 : y >= B1 ? 1 : Math.sqrt(1 - ((B1 - y) / (B1 - B0)) ** 2);
  const slope = (f, y) => (f(y + 0.01) - f(y - 0.01)) / 0.02;
  /*
   * A skin over one wall. profile lists the plan's points {s, d, k}: distance along, projection, and slope. ys are the heights where the curve
   * needs a row; holes are openings {s0, s1, y0, y1, back, n}: the glass sits back behind the plan line, in n panes. ends says which ends turn a
   * rounded corner. lean and turn give the wall's offset and corner radius at a height.
   */
  const skin = (F, m, L, profile, ys, holes, ends, lean = out, turn = radius) => {
    const place = (s) => { for (let i = 0; i + 1 < profile.length; i++) { const a = profile[i], b = profile[i + 1]; if (s >= a.s - 1e-6 && s <= b.s + 1e-6) { const t = (s - a.s) / (b.s - a.s || 1); return { s, d: a.d + (b.d - a.d) * t, k: Math.abs(a.k - b.k) < 1e-6 ? a.k : a.k + (b.k - a.k) * t }; } } return { s, d: 0, k: 0 }; };
    const marks = [...new Set([0, L, ...profile.map((p) => p.s), ...holes.flatMap((h) => [h.s0, h.s1])].map((s) => +s.toFixed(4)))].sort((a, b) => a - b), cols = marks.map(place);
    const along = (c, y) => c.s === 0 && ends[0] ? turn(y) - lean(y) : c.s === marks[marks.length - 1] && ends[1] ? L - turn(y) + lean(y) : c.s;
    const at = (c, y, e = 0) => F.at(along(c, y), y, lean(y) + c.d * grow(y) + e), [w, h] = TILE[m];
    const normal = (c, y) => F.dir(-c.k * grow(y), -Math.max(-6, Math.min(6, slope(lean, y) + c.d * slope(grow, y))), 1);
    for (let i = 0; i + 1 < cols.length; i++) {
      const a = cols[i], b = cols[i + 1], mine = holes.filter((q) => q.s0 <= a.s + 1e-3 && q.s1 >= b.s - 1e-3);
      const rows = mine.length ? [...new Set([...ys, ...mine.flatMap((q) => [q.y0, q.y1])])].sort((p, q) => p - q) : ys;
      for (let j = 0; j + 1 < rows.length; j++) {
        const y0 = rows[j], y1 = rows[j + 1]; if (mine.some((q) => q.y0 <= y0 + 1e-3 && q.y1 >= y1 - 1e-3)) continue;
        const sa = along(a, y0) / w, sb = along(b, y0) / w;
        quad(m, at(a, y0), at(b, y0), at(b, y1), at(a, y1), [[sa, y0 / h], [sb, y0 / h], [sb, y1 / h], [sa, y1 / h]], [normal(a, y0), normal(b, y0), normal(b, y1), normal(a, y1)]);
      }
    }
    /* Each opening: brick sides that follow the curve, head and foot, the glass, dark posts between panes, and a thin sill. */
    for (const q of holes) {
      const a = place(q.s0), b = place(q.s1), l = Math.hypot(b.s - a.s, b.d - a.d), ns = -(b.d - a.d) / l, nd = (b.s - a.s) / l;
      const back = (c, y) => F.at(c.s - ns * q.back, y, c.d - nd * q.back), rows = [q.y0, ...ys.filter((y) => y > q.y0 && y < q.y1 && (y < FOOT || y > NECK)), q.y1];
      for (let j = 0; j + 1 < rows.length; j++) { const [y0, y1] = [rows[j], rows[j + 1]]; quad(m, at(a, y0), back(a, y0), back(a, y1), at(a, y1), span(m, 0, q.back + lean(y0), y0, y1)); quad(m, back(b, y0), at(b, y0), at(b, y1), back(b, y1), span(m, 0, q.back + lean(y0), y0, y1)); }
      quad(m, back(a, q.y1), back(b, q.y1), at(b, q.y1), at(a, q.y1), span(m, q.s0, q.s1, 0, q.back)); quad(m, at(a, q.y0), at(b, q.y0), back(b, q.y0), back(a, q.y0), span(m, q.s0, q.s1, 0, q.back));
      const n = q.n ?? 1, mix = (p, r, t) => p.map((v, i) => v + (r[i] - v) * t), lo = [back(a, q.y0), back(b, q.y0)], hi = [back(a, q.y1), back(b, q.y1)];
      for (let i = 0; i < n; i++) { const [t0, t1] = [i / n, (i + 1) / n]; quad(q.m ?? "glass", mix(...lo, t0), mix(...lo, t1), mix(...hi, t1), mix(...hi, t0), q.m ? undefined : pane()); }
      if (q.y0 > 1) {
        const o = (c, e, y) => F.at(c.s + ns * e, y, lean(q.y0) + c.d + nd * e), y = q.y0;
        quad("trim", o(a, 0.07, y - 0.1), o(b, 0.07, y - 0.1), o(b, 0, y + 0.02), o(a, 0, y + 0.02));
      }
    }
  };
  /* The plan of one bay from a to b, w wide on each slanted side, D deep, with every angle rounded. */
  const bayPlan = (a, b, w, D) => {
    const v = [[a - 1, 0], [a, 0], [a + w, D], [b - w, D], [b, 0], [b + 1, 0]], pts = [];
    for (let i = 1; i < 5; i++) {
      const [p, q, r] = [v[i - 1], v[i], v[i + 1]], cut = i === 1 || i === 4 ? 0.22 : 0.3, to = (e) => { const l = Math.hypot(e[0] - q[0], e[1] - q[1]); return [q[0] + (e[0] - q[0]) / l * cut, q[1] + (e[1] - q[1]) / l * cut]; };
      const A = to(p), B = to(r);
      for (let j = 0; j <= 3; j++) { const t = j / 3, x = (g) => (1 - t) ** 2 * A[g] + 2 * t * (1 - t) * q[g] + t * t * B[g], dx = (g) => 2 * (1 - t) * (q[g] - A[g]) + 2 * t * (B[g] - q[g]); pts.push({ s: x(0), d: x(1), k: dx(1) / dx(0) }); }
    }
    return pts;
  };
  /* Bays and single windows measured from the north corner (long walls) and from the left end (Jackson Blvd). */
  const longBays = [[8.45, 14.15], [19.95, 25.65], [31.45, 37.35], [42.85, 48.75], [54.45, 59.75]], longWindows = [[1.65, 3.1], [4.85, 6.3], [16.35, 17.8], [27.75, 29.3], [39.35, 40.85], [50.85, 52.35]];
  const frontBays = [[3.85, 8.15], [11.85, 16.15]], frontWindows = [[1.8, 2.9], [9.45, 10.55], [17.1, 18.2]];
  const flip = (list, L) => list.map(([a, b, ...x]) => [L - b, L - a, ...x]).reverse();
  const FRONT = frame(HU, NORTH, -1, 0), FED_N = frame(-HU, NORTH, 0, 1), DEAR_N = frame(HU, SPLIT, 0, -1);
  const ramp = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  const northWall = (F, L, bays, singles, ends, panesFront, doors) => {
    const flat = [{ s: 0, d: 0, k: 0 }, { s: L, d: 0, k: 0 }], w = 1.22, D = 0.72;
    const plan = [flat[0], ...bays.flatMap(([a, b]) => bayPlan(a, b, w, D)), flat[1]];
    /* The plinth: square-cut openings, shop windows under the bays, and a lighter ledge on top. */
    const holes = singles.filter((q) => !doors.some((d) => q[0] < d[1] && q[1] > d[0])).map(([a, b]) => ({ s0: a, s1: b, y0: 1.02, y1: 3.35, back: 0 }));
    for (const [a, b] of bays) holes.push({ s0: a + 0.75, s1: b - 0.75, y0: 0.45, y1: 3.3, back: -0.3, m: "shop", n: 2 });
    for (const [a, b] of doors) holes.push({ s0: a, s1: b, y0: 0.02, y1: 2.85, back: 0, m: "shop" });
    skin(F, "plinth", L, flat, [0, LEDGE], holes, ends, () => 0.8, () => 0.4);
    /* Granite round the doors, oak doors, and dark frames in the shop windows */
    for (const [a, b] of doors) {
      box(F, "granite", a - 0.55, a, 0, 2.85, 0.8, 0.9); box(F, "granite", b, b + 0.55, 0, 2.85, 0.8, 0.9); box(F, "granite", a - 0.7, b + 0.7, 2.85, 3.85, 0.8, 0.94);
      for (const k of [0, 1]) { const x = a + (b - a) * k / 2; box(F, "oak", x + 0.08, x + (b - a) / 2 - 0.08, 0.05, 2.2, 0.05, 0.12, "ftlr"); box(F, "glass", x + 0.2, x + (b - a) / 2 - 0.2, 0.5, 2.0, 0.12, 0.13, "f"); }
    }
    for (const [a, b] of bays) { const p = a + 0.75, q = b - 0.75; for (const x of [p, (p + q) / 2 - 0.05, q - 0.1]) box(F, "iron", x, x + 0.1, 0.45, 3.3, 0.3, 0.4, "flr"); box(F, "iron", p, q, 2.55, 2.65, 0.3, 0.4, "ftb"); box(F, "iron", p, q, 0.45, 0.75, 0.3, 0.42, "ft"); }
    /* The second floor, where the wall sweeps in: narrow windows, and wide ones under the bays */
    const wide = bays.map(([a, b]) => ({ s0: a + 0.9, s1: b - 0.9, y0: 4.75, y1: 7.55, back: 0.22, n: panesFront + 1 })), slim = singles.map(([a, b]) => ({ s0: a, s1: b, y0: 4.75, y1: 7.55, back: 0.4 }));
    skin(F, "brick", L, flat, [LEDGE, 4.75, 5.2, 5.8, 6.5, 7.55, B0], [...wide, ...slim], ends);
    /* The bays' rounded undersides, then floors 3 to 15 */
    skin(F, "brick", L, plan, [B0, 7.97, 8.04, 8.17, 8.36, 8.6, B1, FOOT], [], ends);
    const upper = [];
    for (let f = 0; f < 13; f++) {
      const y0 = N3 + f * NP + (f ? 0.68 : 0.72), y1 = N3 + f * NP + 2.92;
      for (const [a, b] of singles) upper.push({ s0: a, s1: b, y0, y1, back: 0.55 });
      for (const [a, b] of bays) {
        for (const s of [a + w * 0.24, b - w * 0.76]) upper.push({ s0: s, s1: s + w * 0.52, y0, y1, back: 0.14 });
        const p = a + w + 0.34, q = b - w - 0.34, g = 0.26; if (panesFront === 1) upper.push({ s0: p, s1: q, y0, y1, back: 0.14 }); else { const h = (q - p - g) / 2; upper.push({ s0: p, s1: p + h, y0, y1, back: 0.14 }, { s0: q - h, s1: q, y0, y1, back: 0.14 }); }
      }
    }
    skin(F, "brick", L, plan, [FOOT, BAY_TOP], upper, ends);
    /* Small windows of the 16th floor, and the outward curve */
    const top = singles.map(([a, b]) => ({ s0: a, s1: b, y0: 56.1, y1: 57.8, back: 0.5 }));
    for (const [a, b] of bays) { const n = panesFront === 1 ? 3 : 4, p = a + 0.35, u = (b - a - 0.7) / n; for (let i = 0; i < n; i++) top.push({ s0: p + u * i + 0.22, s1: p + u * (i + 1) - 0.22, y0: 56.1, y1: 57.8, back: 0.5 }); }
    skin(F, "brick", L, flat, [BAY_TOP, NECK, ...ramp(NECK, N_TOP, 7).slice(1)], top, ends);
    /* A thin projecting cap on each bay, following its plan */
    for (const [a, b] of bays) {
      const pts = [[a - 0.12, 0], ...bayPlan(a, b, w, D).slice(2, 14).map((q) => [q.s, q.d + 0.14]), [b + 0.12, 0]], y = BAY_TOP;
      for (let i = 0; i + 1 < pts.length; i++) {
        const [p, q] = [pts[i], pts[i + 1]], P = (k, h) => F.at(k[0], h, k[1]), Z = (k, h) => F.at(k[0], h, -0.02);
        quad("trim", P(p, y - 0.1), P(q, y - 0.1), P(q, y + 0.14), P(p, y + 0.14)); quad("trim", P(p, y + 0.14), P(q, y + 0.14), Z(q, y + 0.24), Z(p, y + 0.24)); quad("trim", Z(p, y - 0.1), Z(q, y - 0.1), P(q, y - 0.1), P(p, y - 0.1));
      }
    }
    /* The plinth's ledge and the thin metal coping */
    const A = ends[0] ? -0.35 : 0, B = ends[1] ? L + 0.35 : L; box(F, "granite", A, B, LEDGE - 0.02, LEDGE + 0.05, 0.6, 0.85, "ft");
    box(F, "coping", ends[0] ? 0.85 : 0, ends[1] ? L - 0.85 : L, N_TOP - 0.02, N_TOP + 0.1, 0.25, 0.84, "ftb");
  };
  northWall(FRONT, 2 * HU, frontBays, frontWindows, [1, 1], 1, [[9.3, 10.7]]);
  northWall(FED_N, LN, longBays, longWindows, [1, 0], 2, [[50.85, 52.35]]);
  northWall(DEAR_N, LN, flip(longBays, LN), flip(longWindows, LN), [0, 1], 2, flip([[16.35, 17.8], [39.35, 40.85]], LN));
  /* Granite across the Jackson Blvd entrance and its two shops */
  for (const [a, b] of [[3.9, 4.6], [7.4, 8.75], [11.25, 12.6], [15.4, 16.1]]) box(FRONT, "granite", a, b, 0, 3.3, 0.8, 0.92);
  box(FRONT, "granite", 3.75, 16.25, 3.3, 4.08, 0.8, 0.98);

  /* The two rounded corners on Jackson Blvd, from the sidewalk to the top */
  for (const right of [0, 1]) for (const [m, ys, lean, turn] of [["plinth", [0, LEDGE], () => 0.8, () => 0.4], ["brick", [LEDGE, 4.75, 5.2, 5.8, 6.5, 7.55, 8.6, FOOT, NECK, ...ramp(NECK, N_TOP, 7).slice(1)], out, radius]]) {
    const n = 9, [w, h] = TILE[m];
    const spot = (i, y, e = 0) => { const a = i / n * Math.PI / 2, o = lean(y), r = turn(y), x = right ? Math.sin(a) : -Math.cos(a), z = right ? Math.cos(a) : Math.sin(a); return [FRONT.at((right ? 2 * HU + o - r : r - o) + x * (r + e), y, o - r + z * (r + e)), FRONT.dir(x, -slope(lean, Math.min(y, N_TOP - 0.02)), z)]; };
    for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i < n; i++) {
      const c = [spot(i, ys[j]), spot(i + 1, ys[j]), spot(i + 1, ys[j + 1]), spot(i, ys[j + 1])], u = (k) => (k * 0.16) / w;
      quad(m, ...c.map((q) => q[0]), [[u(i), ys[j] / h], [u(i + 1), ys[j] / h], [u(i + 1), ys[j + 1] / h], [u(i), ys[j + 1] / h]], c.map((q) => q[1]));
    }
    if (m === "brick") for (let i = 0; i < n; i++) { const lift = (k, e, dy) => { const q = spot(k, N_TOP, e)[0]; return [q[0], N_TOP + dy, q[2]]; }; quad("coping", lift(i, 0.04, -0.02), lift(i + 1, 0.04, -0.02), lift(i + 1, 0.04, 0.1), lift(i, 0.04, 0.1)); quad("coping", lift(i, 0.04, 0.1), lift(i + 1, 0.04, 0.1), lift(i + 1, -0.6, 0.1), lift(i, -0.6, 0.1)); }
  }
  /* The curved foot and top end square against the south half: close their ends. */
  for (const [F, s, left] of [[FED_N, LN, 0], [DEAR_N, 0, 1]]) for (const ys of [[0, LEDGE], [LEDGE, 5.2, 6, 7.2, FOOT], ramp(NECK, N_TOP, 5)]) for (let i = 0; i + 1 < ys.length; i++) {
    const o = (y) => (ys[1] === LEDGE ? 0.8 : out(y)), a = F.at(s, ys[i], 0), b = F.at(s, ys[i], o(ys[i])), c = F.at(s, ys[i + 1], o(ys[i + 1])), d = F.at(s, ys[i + 1], 0);
    if (left) quad("brick", a, b, c, d); else quad("brick", b, a, d, c);
  }

  /* ---------- the south half ---------- */
  const FED_S = frame(-HU, SPLIT, 0, 1), DEAR_S = frame(HU, SOUTH, 0, -1), VAN = frame(-HU, SOUTH, 1, 0);
  /* Bays from the left: [start, end, kind, windows]. "o" projects; "f" is a flat strip set back between its piers. Arches over each. */
  const fedBays = [[1.4, 4.1, "f", 1, 2], [5.4, 11.1, "o", 2, 4], [12.8, 18.3, "o", 2, 4], [20.0, 22.2, "f", 1, 2], [24.2, 29.8, "o", 2, 4], [31.2, 36.9, "o", 2, 4], [38.4, 41.0, "f", 1, 2], [42.4, 48.2, "o", 2, 4], [49.6, 55.2, "o", 2, 4], [56.7, 58.9, "f", 1, 2]];
  const dearBays = flip(fedBays, LS), vanBays = [[1.4, 6.0, "f", 2, 3], [7.35, 12.65, "o", 2, 3], [14.0, 18.6, "f", 2, 3]];
  const SILL = 0.72, HEAD = 2.86;
  /* A stack of 12 floors of n windows between s0 and s1, set d out from frame F, with brick between floors and a ledge at each sill. */
  const stack = (F, s0, s1, n, d, deep) => {
    const p = F.at, g = 0.2, w = (s1 - s0 - g * (n - 1)) / n;
    for (let f = 0; f <= 12; f++) {
      const y = S4 + f * SP, lo = f ? y - (SP - HEAD) : y, hi = f < 12 ? y + SILL : y; box(F, "brickS", s0, s1, lo, hi, d - deep, d, f < 12 ? "ftb" : "fb"); if (f === 12) break;
      box(F, "trim", s0 - 0.1, s1 + 0.1, hi - 0.13, hi + 0.02, d, d + 0.09, "ftb");
      const y0 = hi, y1 = y + HEAD;
      for (let i = 0; i < n; i++) {
        const a = s0 + i * (w + g), b = a + w; quad("glass", p(a, y0, d - deep), p(b, y0, d - deep), p(b, y1, d - deep), p(a, y1, d - deep), pane());
        if (i) { box(F, "trim", a - g, a, y0, y1, d - deep, d - 0.02, "flr"); box(F, "leaf", a - g - 0.03, a + 0.03, y1 - 0.3, y1, d - 0.02, d + 0.05, "fb"); }
      }
      for (const [s, side] of [[s0, "r"], [s1, "l"]]) box(F, "brickS", s, s, y0, y1, d - deep, d, side);
    }
  };
  /* The three-sided bay: each face is a frame of its own, brick at the angles. */
  const D_BAY = 1.0, SPLAY = 1.45;
  const bayFaces = (F, s0, s1, e = 0) => [[s0, -0.12, s0 + SPLAY, D_BAY], [s0 + SPLAY, D_BAY, s1 - SPLAY, D_BAY], [s1 - SPLAY, D_BAY, s1, -0.12]].map((q) => F.sub(...q));
  const oriel = (F, s0, s1) => {
    bayFaces(F, s0, s1).forEach(([G, l], i) => {
      const e = i === 1 ? 0.2 : 0.38, n = i === 1 ? 2 : 1;
      stack(G, e, l - e, n, 0, 0.16); for (const [a, b] of [[0, e], [l - e, l]]) box(G, "brickS", a, b, S4, S_BAY_TOP, 0, 0, "f");
    });
  };
  /* A flat outline of points [s, d] raised as a molding from y0 to y1, flat on top and bottom, back to depth back. */
  const molding = (F, m, pts, y0, y1, back) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], p = (q, y, d = q[1]) => F.at(q[0], y, d), l = Math.hypot(b[0] - a[0], b[1] - a[1]); quad(m, p(a, y0), p(b, y0), p(b, y1), p(a, y1), span(m, a[0], a[0] + l, y0, y1)); if (b[0] - a[0] > 0.01) { quad(m, p(a, y1), p(b, y1), p(b, y1, back), p(a, y1, back)); quad(m, p(a, y0, back), p(b, y0, back), p(b, y0), p(a, y0)); } } };

  const A_SILL = 56.35, A_BAND = 59.35;
  const southWall = (F, L, bays, arches, dear) => {
    let from = 0;
    /* A box that turns the corners cleanly: on Van Buren St it runs past each end by its own depth; on the long walls it stops there. */
    const wrap = (m, s0, s1, y0, y1, d0, d1, faces) => { const van = L < 30, l = s0 <= 0.01, r = s1 >= L - 0.01; box(F, m, l ? (van ? -d1 : 0) : s0, r ? (van ? L + d1 : L) : s1, y0, y1, d0, d1, faces + (l && !faces.includes("l") ? "l" : "") + (r && !faces.includes("r") ? "r" : "")); };
    for (const [s0, s1, kind, n, k] of [...bays, [L, L, null]]) {
      /* The brick pier, with narrow bead moldings up its edges */
      box(F, "brickS", from, s0, S4, A_BAND, -0.45, 0, from === 0 ? "fr" : kind ? "flr" : "fl");
      if (from > 0) box(F, "leaf", from + 0.02, from + 0.13, S4 + 0.1, S_BAY_TOP + 0.2, 0, 0.06, "flr"); if (kind) box(F, "leaf", s0 - 0.13, s0 - 0.02, S4 + 0.1, S_BAY_TOP + 0.2, 0, 0.06, "flr");
      from = s1; if (!kind) break;
      const c = (s0 + s1) / 2;
      if (kind === "o") {
        oriel(F, s0, s1);
        /* The bay's own small cornice, stepped once, with a sloping top */
        for (const [e, y0, y1] of [[0.08, S_BAY_TOP - 0.22, S_BAY_TOP - 0.02], [0.2, S_BAY_TOP - 0.02, S_BAY_TOP + 0.2]]) molding(F, "trim", [[s0 - e, -0.05], [s0 + SPLAY - e * 0.4, D_BAY + e], [s1 - SPLAY + e * 0.4, D_BAY + e], [s1 + e, -0.05]], y0, y1, -0.4);
      } else { stack(F, s0 + (n > 1 ? 0.12 : 0.22), s1 - (n > 1 ? 0.12 : 0.22), n, -0.28, 0.14); for (const [a, b] of n > 1 ? [[s0, s0 + 0.12], [s1 - 0.12, s1]] : [[s0, s0 + 0.22], [s1 - 0.22, s1]]) box(F, "brickS", a, b, S4, S_BAY_TOP, -0.4, -0.28, "f"); box(F, "trim", s0 - 0.02, s1 + 0.02, S_BAY_TOP - 0.18, S_BAY_TOP, -0.4, 0.05, "fb"); }
      /* The arched 16th floor */
      const w = (s1 - s0) / k, r = w / 2 - 0.13, spring = 58.05 - (r > 0.6 ? 0.1 : 0);
      box(F, "brickS", s0, s1, S_BAY_TOP, A_SILL, -0.45, 0, "ft"); box(F, "trim", s0 - 0.15, s1 + 0.15, A_SILL - 0.16, A_SILL, 0, 0.16);
      for (let i = 0; i < k; i++) {
        const a = s0 + w * i, m = a + w / 2, p = F.at; quad("glass", p(a + 0.1, A_SILL, -0.35), p(a + w - 0.1, A_SILL, -0.35), p(a + w - 0.1, spring, -0.35), p(a + 0.1, spring, -0.35), pane());
        archWall(F, "brickS", a, a + w, spring, A_BAND, m, r, 0, -0.35, "glass", 7); arcBand(F, "leaf", m, spring, r, r + 0.125, 0, 0.1, 7); box(F, "sash", m - r, m + r, 57.2, 57.28, -0.35, -0.29, "ft");
        for (const x of i ? [a - 0.13, a] : [a]) if (x === a || !i) box(F, "trim", i ? a - 0.13 : a, a + 0.13, A_SILL, spring, -0.3, i ? 0.02 : -0.01, "flr"); if (i === k - 1) box(F, "trim", a + w - 0.13, a + w, A_SILL, spring, -0.3, -0.01, "fl");
        if (i) box(F, "leaf", a - 0.17, a + 0.17, spring - 0.32, spring, -0.3, 0.08, "flrb");
      }
    }
    /* The band over the arches, the attic windows between tall brackets, and the cornice */
    wrap("trim", 0, L, A_BAND, A_BAND + 0.25, -0.3, 0.14, "ftb"); box(F, "brickS", 0, L, A_BAND + 0.25, 62.5, -0.4, -0.02, "f");
    const n = Math.round(L / 1.84), u = L / n;
    for (let i = 0; i < n; i++) { const a = u * i + 0.42, b = u * (i + 1) - 0.42; quad("glass", F.at(a, A_BAND + 0.42, 0.03), F.at(b, A_BAND + 0.42, 0.03), F.at(b, 61.15, 0.03), F.at(a, 61.15, 0.03), pane()); box(F, "sash", a - 0.06, b + 0.06, 61.15, 61.27, -0.02, 0.08, "fb"); }
    for (let i = 0; i <= n; i++) {
      const s = Math.min(L - 0.28, Math.max(0.28, u * i));
      box(F, "trim", s - 0.24, s + 0.24, A_BAND + 0.25, 61.4, -0.02, 0.28, "flr"); box(F, "leaf", s - 0.2, s + 0.2, A_BAND + 0.45, 60.7, 0.28, 0.36, "flrb");
      /* The scroll that leans out under the cornice */
      const q = [[0.28, 60.85], [0.5, 61.2], [0.95, 61.55], [1.12, 62.0], [1.12, 62.45]];
      for (let j = 0; j + 1 < q.length; j++) { const [d0, y0] = q[j], [d1, y1] = q[j + 1], p = F.at; quad("trim", p(s - 0.2, y0, d0), p(s + 0.2, y0, d0), p(s + 0.2, y1, d1), p(s - 0.2, y1, d1)); quad("trim", p(s - 0.2, y0, -0.02), p(s - 0.2, y0, d0), p(s - 0.2, y1, d1), p(s - 0.2, y1, -0.02)); quad("trim", p(s + 0.2, y0, d0), p(s + 0.2, y0, -0.02), p(s + 0.2, y1, -0.02), p(s + 0.2, y1, d1)); }
    }

    /* ---------- the granite base, three stories ---------- */
    /* Drawn 11.5 m tall and stretched to the height of floor 4 */
    const TALL = S4 / 11.52, F0 = F; F = { at: (s, y, d) => F0.at(s, y * TALL, d) };
    from = 0;
    for (const [i, [s0, s1, kind]] of [...bays, [L, L, null]].entries()) {
      const a = from, b = s0;
      wrap("stone", a, b, 0, 9.2, -0.5, 0.35, "flr"); wrap("stone", a - 0.08, b + 0.08, 0, 0.9, -0.4, 0.45, "flrt");
      wrap("trim", a - 0.04, b + 0.04, 9.2, 9.34, -0.4, 0.42, "flrtb"); wrap("stone", a, b, 9.34, 9.7, -0.4, 0.38, "flr"); wrap("trim", a - 0.12, b + 0.12, 9.7, 10.02, -0.4, 0.55, "flrtb");
      from = s1; if (!kind) break;
      const p = F.at, w = s1 - s0, big = w > 3, door = arches.includes(i);
      const show = (y0, y1, bars) => { quad("shop", p(s0, y0, -0.2), p(s1, y0, -0.2), p(s1, y1, -0.2), p(s0, y1, -0.2), [[0, 0], [big ? 2 : 0.8, 0], [big ? 2 : 0.8, 1], [0, 1]]); for (const k of bars) box(F, "sash", s0 + (w - 0.1) * k, s0 + (w - 0.1) * k + 0.1, y0, y1, -0.2, -0.08, "flr"); box(F, "sash", s0, s1, y1 - 0.12, y1, -0.2, -0.08, "fb"); };
      const thirds = big ? [0, 0.17, 0.5, 0.83, 1] : [0, 1];
      show(7.55, 9.9, thirds); box(F, "sash", s0, s1, 9.0, 9.07, -0.2, -0.1, "ftb"); box(F, "stone", s0, s1, 9.9, 10.02, -0.25, 0.1, "fb");
      box(F, "trim", s0, s1, 6.95, 7.55, -0.25, 0.02, "ftb"); box(F, "leaf", s0 + 0.05, s1 - 0.05, 7.02, 7.4, 0.02, 0.08, "ftb"); box(F, "trim", s0, s1, 7.44, 7.58, 0.02, 0.16, "ftb");
      if (door) {
        /* A two-story arch: molded edge, deep underside, fanlight, a plain panel over the doors, and round bosses in the corners */
        const c = (s0 + s1) / 2, r = w / 2 - 0.32, y = 3.85;
        archWall(F, "stone", s0, s1, y, 6.95, c, r, 0.05, -0.85, "shop", 18); arcBand(F, "leaf", c, y, r + 0.02, r + 0.3, 0.05, 0.2, 18);
        for (const [x0, x1, side] of [[s0, c - r, "fr"], [c + r, s1, "fl"]]) box(F, "stone", x0, x1, 0, y, -0.85, 0.05, side);
        quad("shop", p(c - r, 0, -0.85), p(c + r, 0, -0.85), p(c + r, 2.95, -0.85), p(c - r, 2.95, -0.85)); box(F, "trim", c - r, c + r, 2.95, 3.95, -0.85, -0.6, "ftb"); box(F, "trim", c - r, c + r, 3.82, 4.05, -0.6, -0.45, "ftb");
        for (const k of [-0.45, 0.45]) box(F, "sash", c + k * r - 0.07, c + k * r + 0.07, 4.05, y + r * 0.87, -0.85, -0.72, "flr"); box(F, "sash", c - r * 0.98, c + r * 0.98, 4.75, 4.86, -0.85, -0.74, "ftb");
        for (const k of [0, 1, 2, 3]) { const x = c - r * 0.35 + k * (r * 1.3 / 4); box(F, "oak", x + 0.04, x + r * 1.3 / 4 - 0.04, 0.03, 2.25, -0.85, -0.76, "ftlr"); box(F, "shop", x + 0.16, x + r * 1.3 / 4 - 0.16, 0.45, 2.05, -0.76, -0.75, "f"); }
        for (const k of [-1, 1]) { const x = c + k * (r - 0.02), yy = 6.42, m = 12; for (let j = 0; j < m; j++) { const t = (v) => v / m * 2 * Math.PI, q = (v, R, d) => F.at(x + Math.sin(-t(v)) * R, yy + Math.cos(t(v)) * R, d); quad("trim", q(j, 0.3, 0.05), q(j + 1, 0.3, 0.05), q(j + 1, 0.26, 0.17), q(j, 0.26, 0.17)); quad("trim", q(j, 0.26, 0.17), q(j + 1, 0.26, 0.17), q(j, 0, 0.21), q(j, 0, 0.21)); } }
      } else {
        show(4.1, 6.95, thirds); box(F, "trim", s0, s1, 3.5, 4.1, -0.25, 0.02, "ftb"); box(F, "leaf", s0 + 0.05, s1 - 0.05, 3.62, 3.95, 0.02, 0.07, "ftb");
        show(0.45, 3.5, thirds); box(F, "stone", s0, s1, 0, 0.45, -0.25, 0, "ft"); box(F, "sash", s0, s1, 2.6, 2.7, -0.2, -0.1, "ftb");
        if (dear && !big) { box(F, "oak", s0 + 0.35, s0 + 1.35, 0.05, 2.4, -0.15, -0.05, "fltr"); box(F, "shop", s0 + 0.53, s0 + 1.17, 0.45, 2.2, -0.05, -0.03, "f"); }
      }
    }
    /* Frieze, dentils and the wave molding, which steps out with brackets under each bay */
    wrap("trim", 0, L, 10.02, 11.05, -0.4, 0.3, "fb"); wrap("leaf", 0, L, 10.62, 10.78, 0.3, 0.42, "fb"); if (L > 30) { const s = dear ? L : 0; box(F, "trim", s, s, 11, 11.34, -0.2, 0.6, dear ? "r" : "l"); box(F, "trim", s, s, 11.34, 11.52, -0.2, 0.68, dear ? "r" : "l"); }
    const e0 = 0.6, line = [[-0.6, e0]];
    for (const [s0, s1, kind] of bays) if (kind === "o") { line.push([s0 + 0.35, e0], [s0 + SPLAY - 0.1, D_BAY + 0.25], [s1 - SPLAY + 0.1, D_BAY + 0.25], [s1 - 0.35, e0]); for (let i = 0; i < 4; i++) { const x = s0 + SPLAY + 0.1 + (s1 - s0 - 2 * SPLAY - 0.2) * i / 3; box(F, "trim", x - 0.13, x + 0.13, 10.5, 11.0, 0.3, 1.0, "flrb"); } }
    line.push([L + 0.6, e0]); if (L > 30) { if (dear) line[line.length - 1][0] = L; else line[0][0] = 0; }
    molding(F, "leaf", line, 11.0, 11.34, -0.2); molding(F, "trim", line.map(([s, d]) => [s < 0 ? s - 0.08 : s > L ? s + 0.08 : s, d + 0.08]), 11.34, 11.52, -0.2);
  };
  southWall(FED_S, LS, fedBays, [], 0); southWall(DEAR_S, LS, dearBays, [4, 5], 1); southWall(VAN, 2 * HU, vanBays, [1], 0);
  /* The copper cornice: a green-black soffit and three steps, round three sides */
  const P = frame(0, 0, 1, 0);
  const block = (m, u0, u1, v0, v1, y0, y1, sides = "flrtk") => { box(P, m, u0, u1, y0, y1, v0, v1, sides.replace("k", "")); if (sides.includes("k")) box(frame(u1, v0, -1, 0), m, 0, u1 - u0, y0, y1, 0, 0, "f"); };
  for (const [o, y0, y1, m] of [[0.42, 62.2, 62.5, "leaf"], [1.25, 62.45, 62.72, "copper"], [1.4, 62.72, 63.2, "copper"], [1.62, 63.2, 63.55, "copper"], [1.7, 63.55, S_TOP, "coping"]]) block(m, -HU - o, HU + o, SPLIT + 0.14 - o * 0.05, SOUTH + o, y0, y1, "flrk");
  for (const [F, L] of [[FED_S, LS], [DEAR_S, LS], [VAN, 2 * HU]]) { const p = F.at, e = F === VAN ? 1.25 : 0; quad("soffit", p(F === DEAR_S ? -1.25 : -e, 62.44, 0), p(F === FED_S ? L + 1.25 : L + e, 62.44, 0), p(F === FED_S ? L + 1.25 : L + e, 62.44, 1.25), p(F === DEAR_S ? -1.25 : -e, 62.44, 1.25)); for (const [d0, d1, y] of [[1.25, 1.4, 62.72], [1.4, 1.62, 63.2], [1.62, 1.7, 63.55]]) { const a = F === FED_S ? 0 : -d1, b = F === DEAR_S ? L : L + d1; quad("copper", p(a, y, d0), p(b, y, d0), p(b, y, d1), p(a, y, d1)); } }

  /* ---------- roofs ---------- */
  /* North: flat felt inside the coping. */
  block("roof", -HU - 0.3, HU + 0.3, NORTH - 0.3, SPLIT + 0.02, 60.4, N_TOP - 0.28, "t");
  for (const [F, a, b] of [[FED_N, 0.8, LN], [DEAR_N, 0, LN - 0.8], [FRONT, 0.8, 2 * HU - 0.8]]) { const p = F.at; quad("coping", p(b, 61.1, 0.27), p(a, 61.1, 0.27), p(a, N_TOP + 0.1, 0.27), p(b, N_TOP + 0.1, 0.27)); }
  /* The brick step up to the south half */
  box(frame(HU, SPLIT - 0.03, -1, 0), "brickS", 0, 2 * HU, 57, 63.6, 0, 0.0, "f");
  /* South: a low hipped roof inside a wide metal edge */
  const EDGE = 1.0, EAVE = 63.45, RIDGE = 65.6, r0 = [-HU - 1.7 + EDGE, SPLIT + 0.5], r1 = [HU + 1.7 - EDGE, SOUTH + 1.7 - EDGE], reach = r1[0];
  const high = (u, v) => EAVE + (RIDGE - EAVE) * Math.max(0, Math.min(1, (reach - Math.abs(u)) / reach, (v - r0[1]) / 17, (r1[1] - v) / 13));
  { const cr = [0, r0[1] + 17], cs = [0, r1[1] - 13], c = [[r0[0], r0[1]], [r1[0], r0[1]], [r1[0], r1[1]], [r0[0], r1[1]]], q = ([u, v], y = EAVE) => [u, y, v], uv = (l) => l.map(([u, v]) => [v / 8, u / 6]);
    quad("roof", q(c[3]), q(c[2]), q(cs, RIDGE), q(cs, RIDGE), uv([c[3], c[2], cs, cs])); quad("roof", q(c[1]), q(c[0]), q(cr, RIDGE), q(cr, RIDGE), uv([c[1], c[0], cr, cr]));
    quad("roof", q(c[2]), q(c[1]), q(cr, RIDGE), q(cs, RIDGE), uv([c[2], c[1], cr, cs])); quad("roof", q(c[0]), q(c[3]), q(cs, RIDGE), q(cr, RIDGE), uv([c[0], c[3], cs, cr]));
    const o = [[-HU - 1.7, SPLIT + 0.02], [HU + 1.7, SPLIT + 0.02], [HU + 1.7, SOUTH + 1.7], [-HU - 1.7, SOUTH + 1.7]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad("coping", q(o[j], S_TOP), q(o[i], S_TOP), q(c[i], EAVE + 0.02), q(c[j], EAVE + 0.02)); } }
  /* Aerial pixels to plan: the 2025 photo is 14.9 px to the metre, turned so that east is up. */
  const sky = (x0, y0, x1, y1) => { const v = (x) => (x - 50) / 1830 * 121.7 - 60.85, mid = 280.6 - 0.0298 * (x0 + x1) / 2; return [(mid - y1) / 14.9, (mid - y0) / 14.9, v(x0), v(x1)]; };
  const onRoof = (m, px, y0, y1, top) => { const q = sky(...px); block(m, ...q, y0, y1); if (top) { const [a, b, c, d] = q; block(top, a - 0.12, b + 0.12, c - 0.12, d + 0.12, y1 - 0.12, y1 + 0.14); } };
  const D = 61.1;
  onRoof("white", [108, 160, 203, 300], D, 65.3); onRoof("white", [126, 304, 217, 386], D, 64.8); onRoof("white", [203, 157, 400, 247], D, 65.5); onRoof("metal", [402, 150, 584, 240], D, 65.2, "white"); onRoof("white", [588, 150, 642, 192], D, 62.0);
  onRoof("house", [210, 270, 396, 340], D, 66.9, "metal"); onRoof("house", [507, 264, 580, 327], D, 69.2, "metal"); onRoof("house", [581, 264, 694, 327], D, 67.0, "metal"); onRoof("house", [460, 317, 505, 366], D, 68.0, "metal");
  onRoof("white", [344, 347, 456, 396], D, 63.2); onRoof("white", [563, 337, 646, 392], D, 62.7); onRoof("white", [762, 336, 830, 374], D, 62.9); onRoof("metal", [822, 145, 875, 178], D, 61.7);
  onRoof("house", [606, 216, 640, 260], D, 62.3, "white"); onRoof("metal", [922, 302, 940, 338], D, 65.0);
  /* Two glazed roofs over the open stairs */
  for (const px of [[404, 258, 503, 300], [698, 238, 780, 290]]) { const [a, b, c, d] = sky(...px), y = 62.3, h = 63.3, m = (a + b) / 2; block("metal", a, b, c, d, D, y, "flrk"); quad("skylight", [b, y, d], [b, y, c], [m, h, c], [m, h, d]); quad("skylight", [a, y, c], [a, y, d], [m, h, d], [m, h, c]); quad("skylight", [a, y, d], [b, y, d], [m, h, d], [m, h, d]); quad("skylight", [b, y, c], [a, y, c], [m, h, c], [m, h, c]); for (let i = 1; i < 6; i++) { const v = c + (d - c) * i / 6; for (const e of [a, b]) { const g = (t, w) => [e + (m - e) * t, y + (h - y) * t + 0.06, v + w]; e === b ? quad("metal", g(0, 0.04), g(0, -0.04), g(1, -0.04), g(1, 0.04)) : quad("metal", g(0, -0.04), g(0, 0.04), g(1, 0.04), g(1, -0.04)); } } }
  /* Three cooling units with a fan each */
  for (const [y0, y1] of [[182, 233], [238, 288], [292, 343]]) { const [a, b, c, d] = sky(796, y0, 880, y1); block("fan", a + 0.2, b - 0.2, c + 0.2, d - 0.2, D, 62.6, "flrk"); block("metal", a, b, c, d, 62.6, 65.9, "flrtk"); block("fan", a + 0.1, b - 0.1, d, d + 0.06, 63.1, 65.4, "f");
    const m = [(a + b) / 2, (c + d) / 2 - 0.4], R = 1.25; for (let i = 0; i < 18; i++) { const t = (k) => k / 18 * 2 * Math.PI, q = (k, r, y) => [m[0] + Math.sin(t(k)) * r, y, m[1] + Math.cos(t(k)) * r]; quad("white", q(i, R, 65.9), q(i + 1, R, 65.9), q(i + 1, R, 66.2), q(i, R, 66.2)); quad("fan", q(i, R - 0.02, 66.12), q(i + 1, R - 0.02, 66.12), [m[0], 66.12, m[1]], [m[0], 66.12, m[1]]); if (i % 3 === 0) quad("white", q(i, 0.2, 66.19), q(i + 0.8, R - 0.08, 66.19), q(i + 1.6, R - 0.08, 66.19), q(i + 0.8, 0.2, 66.19)); } }
  /* The south roof: a brick elevator house, stair heads, low hatches, and white membrane laid over the slope */
  onRoof("house", [1235, 190, 1406, 294], 64, 69.1, "metal"); onRoof("white", [1246, 296, 1276, 330], 63.5, 70.6); onRoof("metal", [1277, 297, 1378, 330], 63.5, 67.5, "roof"); onRoof("white", [1380, 292, 1418, 338], 63.5, 69.2); onRoof("white", [1546, 286, 1582, 324], 63.5, 67.8);
  onRoof("metal", [1157, 306, 1215, 352], 63.5, 65.4); onRoof("metal", [941, 304, 958, 336], D, 65.2);
  for (const [px, h] of [[[1128, 190, 1220, 298], 0.9], [[1027, 224, 1080, 270], 0.6]]) { const [a, b, c, d] = sky(...px), y = 65.75, m = [(a + b) / 2, y + h, (c + d) / 2]; block("metal", a, b, c, d, 64, y, "flrk"); for (const [p, q] of [[[a, y, d], [b, y, d]], [[b, y, d], [b, y, c]], [[b, y, c], [a, y, c]], [[a, y, c], [a, y, d]]]) quad("metal", p, q, m, m); }
  const membrane = (px) => { const [a, b, c, d] = sky(...px), us = [...new Set([a, 0, b])].sort((p, q) => p - q), vs = [c, d]; for (let i = 0; i + 1 < us.length; i++) { const [p, q] = [us[i], us[i + 1]], y = (u, v) => high(u, v) + 0.09; if (p >= a && q <= b) quad("white", [p, y(p, d), d], [q, y(q, d), d], [q, y(q, c), c], [p, y(p, c), c]); } };
  membrane([1409, 90, 1690, 330]); membrane([1583, 331, 1680, 352]);

  /* ---------- the three iron fire escapes on Federal St ---------- */
  const escape = (F, s0, s1, floors, y0, pitch, last) => {
    const p = F.at, d0 = 0.35, d1 = 1.35;
    for (let f = 0; f < floors; f++) {
      const y = y0 + f * pitch; box(F, "iron", s0, s1, y - 0.07, y, d0, d1, "ftblr");
      for (const h of [0.5, 1.0]) box(F, "iron", s0, s1, y + h, y + h + 0.05, d1 - 0.05, d1, "ftb"); for (const s of [s0, (s0 + s1) / 2, s1 - 0.05]) box(F, "iron", s, s + 0.05, y, y + 1.05, d1 - 0.05, d1, "flr"); for (const s of [s0, s1 - 0.05]) box(F, "iron", s, s + 0.05, y + 1.0, y + 1.05, d0, d1, "lrtb");
      if (f === floors - 1) break;
      /* The flight up to the next landing: treads as one sloping plate, and its two rails */
      const a = s0 + 0.8, b = s1 - 0.5, e0 = d0 + 0.3, e1 = d1 - 0.12, up = pitch - 0.05;
      quad("iron", p(a, y, e1), p(b, y + up, e1), p(b, y + up, e0), p(a, y, e0)); quad("iron", p(a, y - 0.05, e0), p(b, y + up - 0.05, e0), p(b, y + up - 0.05, e1), p(a, y - 0.05, e1));
      for (const e of [e1]) for (const h of [-0.12, 0.85]) { quad("iron", p(a, y + h, e), p(b, y + up + h, e), p(b, y + up + h + 0.14, e), p(a, y + h + 0.14, e)); quad("iron", p(b, y + up + h, e - 0.03), p(a, y + h, e - 0.03), p(a, y + h + 0.14, e - 0.03), p(b, y + up + h + 0.14, e - 0.03)); }
    }
    for (const s of [s0 + 0.02, s1 - 0.08]) box(F, "iron", s, s + 0.06, y0, last, d0, d0 + 0.06, "flr");
  };
  escape(FED_N, 26.2, 30.9, 14, N3 + 0.55, NP, 57); escape(FED_S, 18.8, 23.5, 13, S4 + 0.6, SP, 56.5); escape(FED_S, 37.3, 42.0, 13, S4 + 0.6, SP, 56.5);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Monadnock Building, 53 W Jackson Blvd";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = MONADNOCK_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
