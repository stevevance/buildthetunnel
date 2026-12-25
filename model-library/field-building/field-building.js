/*
 * The Field Building, 135 S LaSalle St, Chicago (once the LaSalle National Bank and Bank of America building),
 * as it stands today. Exterior only: outside walls and roof. Built 1931-1934; Graham, Anderson, Probst & White. Chicago Landmark, 1994.
 *
 * A 45-story slab stands on a base that fills the lot, with a 22-story tower against each corner. LaSalle, Adams and Clark are street
 * fronts; the north side is an alley. No party walls.
 *
 * Measured: the outline and center (OpenStreetMap way 64888258); every roof height and volume (2022 LiDAR; the slab's roof is 161 m,
 *   against a published 163.1 m / 535 ft); roof equipment in plan (2025 aerial).
 * Scaled from photos with cameras fitted to the outline: window strips, floors, penthouse walls (Clark and Adams fronts, 2018, about
 *   0.5 m); the LaSalle entrance, dark base and lower floors (2013, about 0.3 m).
 * Assumed: the alley walls; the base between the towers on Adams; the Clark entrance, taken to match LaSalle; aging; small roof units.
 * Replaces OpenStreetMap way 64888258. Sources and licenses: field-building.md. 28,712 triangles, 21 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs along Adams St
 * and v along LaSalle St, turned TURN from true east and south.
 */
export const FIELD_BUILDING_CENTRE = [-87.631568, 41.879769];
export const FIELD_BUILDING_BBOX = [-87.632172, 41.879497, -87.630963, 41.880041];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(FIELD_BUILDING_CENTRE[1] * Math.PI / 180);
const TURN = 0.0184;                                               // the street grid's turn, radians
/* OpenStreetMap's outline, metres round the center. */
const OUTLINE = [[-48.26,29.5],[-14.01,28.88],[-3.67,28.69],[0.73,28.6],[5.06,28.52],[14.01,28.36],[15.5,28.33],[29.84,28.06],[44.17,27.81],[49.41,27.71],[49.22,17.54],[49.03,7.41],[48.94,2.25],[48.9,-0.03],[48.86,-2.08],[48.81,-4.3],[48.72,-9.29],[48.41,-26.24],[48.35,-29.44],[33,-29.15],[1.44,-28.57],[-33.39,-27.93],[-49.31,-27.64],[-48.94,-7.33],[-48.85,-2.61],[-48.81,-0.39],[-48.76,1.73],[-48.72,4.05],[-48.62,10.22]];
/* The lot's four edges, and the base roof. */
const W = -48.85, E = 48.86, N = -28.58, S = 28.58, BASE = 18.1;
/* The corner towers: inner edges, roof and wall top. The portals stand between PN and PS on LaSalle and Clark. */
const SWE = -14, SEW = 15.1, PN = -8.25, PS = 9.2, NWE = -33.3, NEW = 32.7, BAR = -25.4, TR = 82, TT = 83;
/* The slab: its wide middle, and the end blocks with cut corners. */
const CU = 21.9, CN = -11.6, CS = 11.2, EV = 8.7, EU = 34.2, CUT = 2.5, TOPU = 31.3, SR = 161, ST = 162.1, ER = 160.2, ET = 161.2, LEDGE = 153.9;
/* Window strips: width, and floor heights in the towers and the slab. Dark panels start at FIRST and repeat each floor. */
const STRIP = 1.55, FIRST = 18.1, TF = 3.5, SF = 3.5275, PANEL = 1.4;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function fieldBuildingFootprints(origin = FIELD_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = FIELD_BUILDING_CENTRE;
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildFieldBuilding({ THREE, origin = FIELD_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const rgb = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Limestone: smooth blocks in slightly different tones, thin joints, faint streaks. */
  const limestone = canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) {
      const x = (c + (r % 2) / 2) * w / 5, y = r * h / 8;
      g.fillStyle = rgb([214, 201, 180], (hash(((c + 5) % 5) * 7 + r * 31) - 0.5) * 13); g.fillRect(x, y, w / 5 + 1, h / 8 + 1);
      g.fillStyle = "rgba(112,102,84,0.2)"; g.fillRect(x, y, 1.5, h / 8); g.fillRect(x, y, w / 5, 1.5);
    }
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(86,74,58,0.04)"; g.fillRect(hash(i + 40) * w, hash(i + 11) * h * 0.5, 4 + hash(i + 90) * 16, h * (0.2 + hash(i + 60) * 0.4)); }
  });
  /*
   * Window strips: eight columns of four floors. Each floor has the dark metal behind its panel at the bottom, then a double-hung window
   * in a thin aluminum frame, some with a pale shade part way down.
   */
  const strips = canvas(1024, 1024, (g) => {
    for (let c = 0; c < 8; c++) for (let f = 0; f < 4; f++) {
      const x = c * 128, y = (3 - f) * 256, top = y, sill = y + 154, k = hash(c * 5 + f * 17), s = g.createLinearGradient(x, top, x + 60, sill);
      g.fillStyle = "#2c2d2e"; g.fillRect(x, y, 128, 256);
      s.addColorStop(0, "#5f6e78"); s.addColorStop(0.5, k > 0.6 ? "#7d919e" : "#4a565f"); s.addColorStop(1, "#30383e"); g.fillStyle = s; g.fillRect(x, top, 128, 154);
      if (k > 0.62) { g.fillStyle = k > 0.86 ? "#bdb9ab" : "#85877f"; g.fillRect(x, top, 128, 154 * (0.2 + hash(c + f * 3 + 2) * 0.5)); }
      g.fillStyle = "rgba(24,26,28,0.5)"; g.fillRect(x, top, 128, 12); g.fillRect(x + 112, top, 16, 154);
      g.fillStyle = "#74787a"; g.fillRect(x, top, 6, 154); g.fillRect(x + 122, top, 6, 154); g.fillRect(x, sill - 8, 128, 8); g.fillRect(x, top + 74, 128, 7);
    }
  });
  /* Upright ribs, for the metal panels, penthouse siding and marble pilasters: base tone, line tones, count. */
  const ribs = (base, lo, hi, n) => canvas(256, 64, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); const p = w / n;
    for (let i = 0; i < n; i++) { g.fillStyle = lo; g.fillRect(i * p, 0, p * 0.28, h); g.fillStyle = hi; g.fillRect(i * p + p * 0.5, 0, p * 0.22, h); }
  });
  /* Polished dark granite: near black with a brown cast, faint joints and soft reflections. */
  const granite = canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = rgb([84, 74, 71], (hash(r * 5 + c * 13) - 0.5) * 9); g.fillRect(c * 128, r * 128, 128, 128); }
    for (let i = 0; i < 900; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(120,104,100,0.16)" : "rgba(10,8,8,0.2)"; g.fillRect(hash(i + 0.3) * w, hash(i + 0.7) * h, 3, 2); }
    g.fillStyle = "rgba(12,10,10,0.6)"; for (let i = 0; i < 4; i++) { g.fillRect(i * 128, 0, 2, h); g.fillRect(0, i * 128, w, 2); }
  });
  /* The zigzag water pattern cut into the marble lintel. */
  const waves = canvas(512, 128, (g, w, h) => {
    g.fillStyle = "#d9d3c9"; g.fillRect(0, 0, w, h); g.lineWidth = 5; g.lineJoin = "round";
    for (let r = 0; r < 4; r++) for (const [o, c] of [[0, "#a59d92"], [5, "#eeeae2"]]) { g.strokeStyle = c; g.beginPath(); for (let i = 0; i <= 16; i++) g.lineTo(i * 32, 26 + r * 23 + (i % 2 ? 6 : -6) + o); g.stroke(); }
    g.fillStyle = "#a59d92"; g.fillRect(0, 8, w, 3); g.fillRect(0, h - 10, w, 3);
  });
  /* The tall glass over each entrance door: big panes with bronze bars below, a dark grille, then two office floors. */
  const lobby = canvas(256, 1024, (g, w, h) => {
    const at = (y) => h - (y - 2.8) / 12.25 * h, s = g.createLinearGradient(0, 0, w, h);
    s.addColorStop(0, "#5a666e"); s.addColorStop(0.5, "#444e55"); s.addColorStop(1, "#5e5a4e"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#17181a"; g.fillRect(0, at(6.9), w, at(5.7) - at(6.9)); g.fillStyle = "#74684c";
    for (let i = 0; i <= 5; i++) g.fillRect(i * w / 5 - 3, at(6.9), 6, h - at(6.9)); for (const y of [2.95, 3.8, 4.7, 5.7, 6.9]) g.fillRect(0, at(y) - 4, w, 8);
    g.fillStyle = "#8c8a82"; for (const x of [0, w / 2 - 4, w - 8]) g.fillRect(x, 0, 8, at(6.9)); for (const y of [9.4, 13.6]) g.fillRect(0, at(y) - 4, w, 8);
  });
  /* A shop window or door: bronze frame, a transom, a dim warm interior. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 40, w, h); s.addColorStop(0, "#66635a"); s.addColorStop(0.5, "#42433f"); s.addColorStop(1, "#2b2a28"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#a08a5c"; g.fillRect(0, 0, w, 14); g.fillRect(0, 52, w, 9); g.fillRect(0, h - 22, w, 22); g.fillRect(0, 0, 15, h); g.fillRect(w - 15, 0, 15, h); g.fillRect(w / 2 - 5, 61, 10, h);
  });
  /* White roof membrane with seams and water marks. */
  const membrane = canvas(512, 512, (g, w) => {
    g.fillStyle = "#e3e2dc"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 80; i++) { const r = 8 + hash(i + 7) * 34; g.fillStyle = hash(i) > 0.45 ? "rgba(122,112,94,0.07)" : "rgba(255,255,252,0.2)"; g.beginPath(); g.ellipse(50 + hash(i + 70) * (w - 100), 50 + hash(i + 170) * (w - 100), r * 1.4, r, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(130,126,114,0.3)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 2);
  });
  /* Pale pavers on the setbacks and the base roof. */
  const pavers = canvas(256, 256, (g, w) => { for (let i = 0; i < 64; i++) { g.fillStyle = rgb([184, 180, 168], (hash(i * 5) - 0.5) * 20); g.fillRect((i % 8) * 32, Math.floor(i / 8) * 32, 32, 32); } g.fillStyle = "rgba(110,106,96,0.6)"; for (let i = 0; i < 8; i++) { g.fillRect(i * 32, 0, 1.5, w); g.fillRect(0, i * 32, w, 1.5); } });
  /* The north link's gray metal roof: broad sheets with seams and stains. */
  const sheet = canvas(512, 512, (g, w) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = rgb([158, 165, 166], (hash(i * 9) - 0.5) * 14); g.fillRect(i * 64, 0, 64, w); g.fillStyle = "rgba(84,90,92,0.55)"; g.fillRect(i * 64, 0, 3, w); }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(92,84,70,0.08)"; g.beginPath(); g.ellipse(50 + hash(i + 3) * (w - 100), 40 + hash(i + 33) * (w - 80), 8 + hash(i) * 26, 6 + hash(i + 9) * 14, 0, 0, 7); g.fill(); }
  });
  /* Louvers. */
  const louver = canvas(64, 128, (g, w, h) => { g.fillStyle = "#26292b"; g.fillRect(0, 0, w, h); g.fillStyle = "#4b5053"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 16, w, 5); g.fillStyle = "#b4b7b6"; g.fillRect(0, 0, 4, h); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(limestone, 0xffffff, 0.9), trim: mat(null, 0xcdc1ac, 0.9), strips: mat(strips, 0xffffff, 0.5, 0.05), panel: mat(ribs("#5a5a5a", "#454546", "#6c6c6b", 12), 0xffffff, 0.6, 0.15), alum: mat(ribs("#b3b0a6", "#96938a", "#c6c3b9", 12), 0xffffff, 0.6, 0.15),
    frame: mat(null, 0xaba99f, 0.6, 0.15), granite: mat(granite, 0xffffff, 0.5, 0.05), marble: mat(ribs("#d6d0c6", "#aca498", "#e8e4dc", 5), 0xffffff, 0.8), waves: mat(waves, 0xffffff, 0.8), lobby: mat(lobby, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.1),
    roof: mat(membrane, 0xffffff, 0.95), paver: mat(pavers, 0xffffff, 0.95), sheet: mat(sheet, 0xffffff, 0.75, 0.1), siding: mat(ribs("#a3a5a5", "#8b8e8f", "#b1b3b3", 10), 0xffffff, 0.75, 0.1), louver: mat(louver, 0xffffff, 0.7, 0.1), clay: mat(null, 0xb08d82, 0.95),
    unit: mat(null, 0xaeb4b6, 0.7, 0.1), dark: mat(null, 0x3c3e3f, 0.85), white: mat(null, 0xdedfdb, 0.8), bronze: mat(null, 0x8d7443, 0.6, 0.2),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [6, 7], panel: [STRIP, 1], alum: [STRIP, 1], granite: [5.6, 5.6], marble: [0.82, 1], waves: [4, 1.05], roof: [16, 16], paver: [4.8, 4.8], sheet: [16, 16], siding: [2.5, 1], louver: [1, 2] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /*
   * A wall's own frame, from its left end a to its right end b as seen from outside. at(s, y, d): s metres from the left, y up, d metres
   * out. pos(u, v) turns a point into s.
   */
  const seg = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { L, at: (s, y, d = 0) => [a[0] + dx * s - dz * d, y, a[1] + dz * s + dx * d], pos: (u, v) => (u - a[0]) * dx + (v - a[1]) * dz };
  };
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1)); };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb", uv) => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A flat wall from s0 to s1 and y0 to y1, cut round every opening {s0, s1, y0, y1}. */
  const wall = (F, m, s0, s1, y0, y1, holes = []) => {
    const hs = holes.filter((q) => q.s1 > s0 && q.s0 < s1 && q.y1 > y0 && q.y0 < y1);
    const ys = [...new Set([y0, y1, ...hs.flatMap((q) => [q.y0, q.y1])].map((v) => Math.min(y1, Math.max(y0, v))))].sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const [c, e] = [ys[i], ys[i + 1]]; let s = s0;
      for (const q of hs.filter((v) => v.y0 <= c + 1e-6 && v.y1 >= e - 1e-6).sort((a, b) => a.s0 - b.s0)) { rect(F, m, s, q.s0, c, e); s = Math.max(s, q.s1); }
      rect(F, m, s, s1, c, e);
    }
  };
  /* The sides, head and foot of an opening, back metres deep. */
  const jambs = (F, m, q, back) => {
    const p = F.at, { s0, s1, y0, y1 } = q, r = -back;
    face(m, [p(s0, y0, 0), p(s0, y0, r), p(s0, y1, r), p(s0, y1, 0)], span(m, 0, back, y0, y1)); face(m, [p(s1, y0, r), p(s1, y0, 0), p(s1, y1, 0), p(s1, y1, r)], span(m, 0, back, y0, y1));
    face(m, [p(s0, y0, 0), p(s1, y0, 0), p(s1, y0, r), p(s0, y0, r)], span(m, s0, s1, 0, back)); face(m, [p(s0, y1, r), p(s1, y1, r), p(s1, y1, 0), p(s0, y1, 0)], span(m, s0, s1, 0, back));
  };
  /* A level convex shape facing up. pts are [u, v], counterclockwise as seen on a map with north up, so v runs down. */
  const deck = (m, pts, y) => { const [w, h] = TILE[m] ?? [1, 1]; face(m, pts.map(([u, v]) => [u, y, v]), pts.map(([u, v]) => [u / w, -v / h])); };
  const quad = (u0, u1, v0, v1) => [[u0, v1], [u1, v1], [u1, v0], [u0, v0]];
  /* A convex shape grown by d on every side (shrunk when d is negative). */
  const grow = (pts, d) => pts.map((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], unit = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(r[0] - q[0]) / l, (r[1] - q[1]) / l]; };
    const e = unit(a, p), f = unit(p, b), n1 = [-e[1], e[0]], n2 = [-f[1], f[0]], k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
  /* The flat ring between two shapes with matching corners, facing up or down. */
  const ring = (m, out, inn, y, down) => out.forEach((a, i) => { const j = (i + 1) % out.length, q = [a, out[j], inn[j], inn[i]].map(([u, v]) => [u, y, v]); face(m, down ? q.reverse() : q, [[0, 0], [1, 0], [1, 0.1], [0, 0.1]]); });
  /* A parapet round a roof: its top, its inner face, and a thin coping that stands out from the wall. */
  const parapet = (pts, y0, y1, t = 0.45) => {
    const inn = grow(pts, -t), out = grow(pts, 0.09), c = y1 - 0.38;
    ring("trim", out, inn, y1); ring("trim", out, pts, c, true);
    pts.forEach((_, i) => { const j = (i + 1) % pts.length; const F = seg(out[i], out[j]), G = seg(inn[j], inn[i]); rect(F, "trim", 0, F.L, c, y1); rect(G, "trim", 0, G.L, y0, y1); });
  };
  /* A box standing on a roof, with its own top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { const q = quad(u0, u1, v0, v1); q.forEach((a, i) => { const F = seg(a, q[(i + 1) % 4]); rect(F, m, 0, F.L, y0, y1); }); deck(top, q, y1); };
  /* An upright cylinder with a top. */
  const tub = (m, u, v, r, y0, h, n = 12) => { const q = Array.from({ length: n }, (_, i) => [u + Math.cos(-i * 2 * Math.PI / n) * r, v + Math.sin(-i * 2 * Math.PI / n) * r]); q.forEach((a, i) => { const F = seg(a, q[(i + 1) % n]); rect(F, m, 0, F.L, y0, y0 + h); }); deck(m, q, y0 + h); };

  /* ---------- window strips ---------- */
  let column = 0;
  /*
   * A limestone wall whose windows run in unbroken upright strips between flat piers: glass set back, a ribbed dark panel at each floor.
   * cs are the strips' centers along the wall; from is where the strips start (a number, or a function of the center), head where they end.
   * street: the wall comes down to a dark granite shopfront, and its lower floors have pale aluminum frames and panels.
   */
  const facade = (F, cs, { y0 = BASE, y1, head, floor = TF, from = y0 + 0.9, street = false, w = STRIP, s0 = 0, s1 = F.L, shops = true }) => {
    const holes = cs.map((c) => ({ s0: c - w / 2, s1: c + w / 2, y0: street ? 4.5 : typeof from === "function" ? from(c) : from, y1: head }));
    wall(F, "stone", s0, s1, street ? 4.1 : y0, y1, holes);
    for (const q of holes) {
      const c = (column = (column + 3) % 8) / 8, up = FIRST - floor, row = Math.floor(hash(column + q.s0) * 4) / 4;
      jambs(F, "stone", q, 0.5);
      /* Glass, with each floor of the texture lined up to the real floors. */
      const glass = (a, b, base, h) => rect(F, "strips", q.s0, q.s1, a, b, -0.48, [[c, (a - base) / h / 4 + row], [c + 0.125, (a - base) / h / 4 + row], [c + 0.125, (b - base) / h / 4 + row], [c, (b - base) / h / 4 + row]]);
      const start = street ? 16.2 : q.y0; glass(start, q.y1, up, floor);
      for (let y = FIRST; y < q.y1 - PANEL; y += floor) if (y + PANEL > q.y0 + 0.2) box(F, "panel", q.s0, q.s1, Math.max(y, q.y0 + 0.02), y + PANEL, -0.48, -0.28, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]);
      if (!street) continue;
      glass(4.5, 16.2, 3.6, 3.73);
      for (const y of [7.33, 11.06, 14.79]) box(F, "alum", q.s0, q.s1, y, y + 1.4, -0.48, -0.14, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]);
      box(F, "frame", q.s0 - 0.05, q.s0 + 0.12, 4.45, 16.2, -0.48, 0.07, "flrt"); box(F, "frame", q.s1 - 0.12, q.s1 + 0.05, 4.45, 16.2, -0.48, 0.07, "flrt"); box(F, "frame", q.s0 + 0.12, q.s1 - 0.12, 16.02, 16.25, -0.48, 0.06, "ftb");
    }
    if (street) {
      /* The dark granite shopfront: a plain projecting band over bronze-framed windows. */
      const doors = shops ? cs.map((c) => ({ s0: c - 1, s1: c + 1, y0: 0.3, y1: 2.55 })) : [];
      wall(F, "granite", s0, s1, 0, 2.7, doors); for (const q of doors) { jambs(F, "bronze", q, 0.3); rect(F, "shop", q.s0, q.s1, q.y0, q.y1, -0.28, [[0, 0], [1, 0], [1, 1], [0, 1]]); }
      box(F, "granite", s0, s1, 2.7, 4.1, 0, 0.14, "flrtb");
    }
  };
  /* n centers, pitch apart, the first at c0. */
  const row = (n, c0, pitch) => Array.from({ length: n }, (_, i) => c0 + i * pitch);
  const tower = { y1: TT, head: 81.1 }, slab = { y1: ST, head: FIRST + 40 * SF, floor: SF };

  /* ---------- the four corner towers ---------- */
  /* Adams St: southwest tower, southeast tower, and the base between them. */
  const south = seg([W, S], [E, S]), at = (u) => south.pos(u, S);
  facade(south, row(11, at(W + 2.35), 3.04), { ...tower, street: true, s0: 0, s1: at(SWE) }); facade(south, row(11, at(E - 2.35 - 29.6), 2.96), { ...tower, street: true, s0: at(SEW), s1: south.L });
  facade(south, row(9, at(0.55 - 12.2), 3.05), { y1: 19.1, head: 16.2, street: true, s0: at(SWE), s1: at(SEW) });
  /* LaSalle St and Clark St: five strips to a tower, either side of the entrance. */
  const west = seg([W, N], [W, S]), east = seg([E, S], [E, N]), south5 = row(5, 12.95, 3.17), north5 = row(5, -24.7, 3.17);
  facade(west, north5.map((v) => west.pos(W, v)), { ...tower, street: true, s0: 0, s1: west.pos(W, PN) }); facade(west, south5.map((v) => west.pos(W, v)), { ...tower, street: true, s0: west.pos(W, PS), s1: west.L });
  facade(east, south5.map((v) => east.pos(E, v)), { ...tower, street: true, s0: 0, s1: east.pos(E, PS) }); facade(east, north5.map((v) => east.pos(E, v)), { ...tower, street: true, s0: east.pos(E, PN), s1: east.L });
  /* The walls that face the courts over the base. */
  let F = seg([SWE, S], [SWE, CS]); facade(F, south5.map((v) => F.pos(SWE, v)), tower); F = seg([SEW, CS], [SEW, S]); facade(F, south5.map((v) => F.pos(SEW, v)), tower);
  for (const [u0, u1] of [[W, -30.6], [30.6, E]]) {
    const cs = u0 < 0 ? row(5, u0 + 2.6, 3.05) : row(5, u1 - 2.6 - 12.2, 3.05);
    F = seg([u1, PS], [u0, PS]); facade(F, cs.map((u) => F.pos(u, PS)), tower); F = seg([u0, PN], [u1, PN]); facade(F, cs.map((u) => F.pos(u, PN)), tower);
  }
  /* The alley: two tower ends, the long north link set back over the base, and the base itself with loading doors. */
  const alley = seg([E, N], [W, N]), al = (u) => alley.pos(u, N);
  facade(alley, row(5, 2.3, 3.04), { ...tower, y0: 0, from: 5, s0: 0, s1: al(NEW) }); facade(alley, row(5, alley.L - 2.3 - 12.16, 3.04), { ...tower, y0: 0, from: 5, s0: al(NWE), s1: alley.L });
  F = seg([NEW, BAR], [NWE, BAR]); facade(F, row(21, F.L / 2 - 30.5, 3.05), tower);
  rect(seg([NWE, BAR], [NWE, N]), "stone", 0, BAR - N, BASE, TT); rect(seg([NEW, N], [NEW, BAR]), "stone", 0, BAR - N, BASE, TT);
  const docks = [-24, -15, -6, 6, 18].map((u) => ({ s0: al(u) - 2, s1: al(u) + 2, y0: 0.05, y1: 4.2 })), lights = row(21, al(0) - 30.5, 3.05).flatMap((c) => [6.6, 10.3, 14].map((y) => ({ s0: c - 0.75, s1: c + 0.75, y0: y, y1: y + 2.1 })));
  wall(alley, "stone", al(NEW), al(NWE), 0, 19.1, [...docks, ...lights]);
  for (const q of docks) { jambs(alley, "stone", q, 0.4); rect(alley, "siding", q.s0, q.s1, q.y0, q.y1, -0.38); }
  lights.forEach((q, i) => { jambs(alley, "stone", q, 0.3); const c = (i % 8) / 8, r = (i % 4) / 4; rect(alley, "strips", q.s0, q.s1, q.y0, q.y1, -0.28, [[c, r + 0.1], [c + 0.125, r + 0.1], [c + 0.125, r + 0.25], [c, r + 0.25]]); });

  /* Setback roofs at 82 m, with parapets, and the base roofs at 18 m. */
  for (const q of [quad(W, SWE, PS, S), quad(SEW, E, PS, S)]) { deck("paver", q, TR); parapet(q, TR, TT); }
  /* The north towers and the link make one shape, so its parapet follows the bends. */
  deck("paver", quad(W, NWE, N, PN), TR); deck("paver", quad(NEW, E, N, PN), TR); deck("paver", quad(NWE, NEW, BAR, CN), TR);
  parapet(quad(W, NWE, N, PN), TR, TT); parapet(quad(NEW, E, N, PN), TR, TT);
  { const G = seg([NEW - 0.1, BAR], [NWE + 0.1, BAR]); box(G, "trim", 0, G.L, TT - 0.38, TT, -0.45, 0.09, "ftb"); rect(seg([NWE + 0.1, BAR + 0.45], [NEW - 0.1, BAR + 0.45]), "trim", 0, G.L, TR, TT - 0.38); }
  deck("paver", quad(SWE, SEW, CS, S), BASE); deck("paver", quad(W, -CU, PN, PS), BASE); deck("paver", quad(CU, E, PN, PS), BASE); deck("sheet", quad(NWE, NEW, N, BAR), BASE);
  box(seg([SWE, S], [SEW, S]), "trim", 0, SEW - SWE, 18.72, 19.1, -0.5, 0.09, "ftb"); rect(seg([SEW, S - 0.5], [SWE, S - 0.5]), "trim", 0, SEW - SWE, BASE, 18.72);
  box(seg([NEW, N], [NWE, N]), "trim", 0, NEW - NWE, 18.72, 19.1, -0.5, 0.09, "ftb"); rect(seg([NWE, N + 0.5], [NEW, N + 0.5]), "trim", 0, NEW - NWE, BASE, 18.72);

  /* ---------- the entrances on LaSalle and Clark ---------- */
  for (const P of [seg([W - 0.12, PN], [W - 0.12, PS]), seg([E + 0.12, PS], [E + 0.12, PN])]) {
    const mid = P.L / 2, half = 5.5, hole = { s0: mid - half + 0.08, s1: mid + half - 0.08, y0: 0, y1: 15.05 }, BACK = 1.7;
    /* The polished dark slab, its ends and its projecting coping. */
    wall(P, "granite", 0, P.L, 0, 18.3, [hole]); box(P, "granite", 0, P.L, 0, 18.3, -0.12, 0, "lr"); box(P, "granite", -0.1, P.L + 0.1, 18.3, 18.75, -0.5, 0.3); rect(P, "granite", hole.s0, hole.s1, 0, 15.05, -BACK - 0.05); rect(seg(P.at(P.L, 0, -0.5).filter((_, i) => i !== 1), P.at(0, 0, -0.5).filter((_, i) => i !== 1)), "granite", 0, P.L, BASE, 18.3);
    /* Five reeded marble pilasters under a marble lintel cut with zigzags. */
    for (let i = 0; i < 5; i++) { const s = mid - half + 0.41 + i * 2.545; box(P, "marble", s - 0.41, s + 0.41, 0, 15.05, -BACK, 0.12, "flr"); box(P, "white", s - 0.45, s + 0.45, 0, 0.35, -0.3, 0.18, "flrt"); }
    box(P, "waves", mid - half - 0.04, mid + half + 0.04, 15.05, 16.15, -BACK, 0.17); box(P, "white", mid - half - 0.09, mid + half + 0.09, 16.15, 16.32, 0, 0.22);
    /* Between them: a bronze door, a dark panel, and tall glass with two ribbed metal panels. */
    for (let i = 0; i < 4; i++) {
      const a = mid - half + 0.82 + i * 2.545, b = a + 1.725, one = [[0, 0], [1, 0], [1, 1], [0, 1]];
      rect(P, "shop", a, b, 0.02, 2.25, -1.15, one); box(P, "granite", a, b, 2.25, 2.8, -BACK, -0.95, "ftb"); rect(P, "lobby", a, b, 2.8, 15.05, -BACK + 0.05, one);
      for (const y of [6.95, 10.7]) box(P, "alum", a + 0.12, b - 0.12, y, y + 1.45, -BACK + 0.05, -BACK + 0.22, "flrtb", one);
    }
  }
  /* The towers' lower inner corners beside the entrances thicken a little. */
  for (const [G, s0, s1] of [[west, west.pos(W, PN) - 1, west.pos(W, PN) - 0.02], [west, west.pos(W, PS) + 0.02, west.pos(W, PS) + 1], [east, east.pos(E, PS) - 1, east.pos(E, PS) - 0.02], [east, east.pos(E, PN) + 0.02, east.pos(E, PN) + 1]]) box(G, "stone", s0, s1, 4.1, 17.7, 0, 0.1, "flrt");

  /* ---------- the slab ---------- */
  /* Its broad south and north fronts; strips start above whatever stands in front of them. */
  F = seg([-CU, CS], [CU, CS]); const fourteen = row(14, CU - 19.7, 39.4 / 13), above = (y) => () => y;
  facade(F, fourteen, { ...slab, from: (c) => (c - CU > SWE + 0.5 && c - CU < SEW - 0.5 ? 19 : 83.6) });
  const bumps = [[-12.4, -5.7], [5.8, 12.6]]; F = seg([CU, CN], [-CU, CN]);
  facade(F, fourteen.filter((c) => !bumps.some(([a, b]) => CU - c > a - 0.9 && CU - c < b + 0.9)), { ...slab, y0: TR, from: above(100.2) });
  /* Shafts on the north side stop at 152 m. */
  for (const [a, b] of bumps) { block("stone", a, b, -14.3, CN - 0.01, 90, 152, "sheet"); }
  for (const s of [-1, 1]) {
    /* The narrow returns beside the end blocks. */
    for (const [v0, v1] of [[EV, CS], [CN, -EV]]) { F = s > 0 ? seg([CU, v1], [CU, v0]) : seg([-CU, v0], [-CU, v1]); facade(F, [F.L / 2], { ...slab, y0: BASE, from: 91, w: 1.2 }); }
    /* The end blocks: three strips on each side, one on each cut corner, four on the end, then a square top story behind a ledge. */
    const pt = (u, v) => [s * u, v], go = (a, b) => (s > 0 ? seg(a, b) : seg(b, a));
    for (const t of [1, -1]) {
      F = s * t > 0 ? seg(pt(s > 0 ? CU : TOPU, t * EV), pt(s > 0 ? TOPU : CU, t * EV)) : seg(pt(s > 0 ? TOPU : CU, t * EV), pt(s > 0 ? CU : TOPU, t * EV));
      if (t > 0) F = s > 0 ? seg([CU, EV], [TOPU, EV]) : seg([-TOPU, EV], [-CU, EV]); else F = s > 0 ? seg([TOPU, -EV], [CU, -EV]) : seg([-CU, -EV], [-TOPU, -EV]);
      facade(F, [23.7, 26.4, 29.1].map((u) => F.pos(s * u, t * EV)), { ...slab, y1: ET, from: 91 });
      const p = pt(TOPU, t * EV), q = pt(EU - CUT, t * EV), r = pt(EU, t * (EV - CUT)), order = (a, b) => (s * t > 0 ? seg(a, b) : seg(b, a));
      F = order(p, q); rect(F, "stone", 0, F.L, BASE, LEDGE); F = order(q, r); facade(F, [F.L / 2], { y1: LEDGE, head: FIRST + 38 * SF, floor: SF, from: 19 });
    }
    F = go(pt(EU, EV - CUT), pt(EU, -EV + CUT)); facade(F, [-4.125, -1.375, 1.375, 4.125].map((c) => F.L / 2 + c), { y1: LEDGE, head: FIRST + 38 * SF, floor: SF, from: 19 });
    /* The ledge, its low curb, and the top story's six square windows. */
    const oct = s > 0 ? [[TOPU, EV], [EU - CUT, EV], [EU, EV - CUT], [EU, -EV + CUT], [EU - CUT, -EV], [TOPU, -EV]] : [[-TOPU, -EV], [-EU + CUT, -EV], [-EU, -EV + CUT], [-EU, EV - CUT], [-EU + CUT, EV], [-TOPU, EV]];
    deck(s > 0 ? "clay" : "sheet", oct, LEDGE - 0.4); for (let i = 1; i < 4; i++) { const G = seg(oct[i], oct[i + 1]); rect(G, "trim", 0, G.L, LEDGE - 0.35, LEDGE + 0.05, 0.08); ring("trim", [G.at(0, 0, 0.08), G.at(G.L, 0, 0.08), G.at(G.L, 0, -0.35), G.at(0, 0, -0.35)].map((a) => [a[0], a[2]]), [G.at(0, 0, 0.08), G.at(G.L, 0, 0.08), G.at(G.L, 0, -0.35), G.at(0, 0, -0.35)].map((a) => [a[0], a[2]]), 0); deck("trim", [G.at(0, 0, 0.08), G.at(G.L, 0, 0.08), G.at(G.L, 0, -0.35), G.at(0, 0, -0.35)].map((a) => [a[0], a[2]]), LEDGE + 0.05 + i * 0.002); }
    F = go(pt(TOPU, EV), pt(TOPU, -EV)); const six = row(6, F.L / 2 - 7, 2.8).map((c) => ({ s0: c - 0.75, s1: c + 0.75, y0: 155.6, y1: 157.8 }));
    wall(F, "stone", 0, F.L, LEDGE - 0.4, ET, six); six.forEach((q, i) => { jambs(F, "stone", q, 0.35); rect(F, "strips", q.s0, q.s1, q.y0, q.y1, -0.33, [[i / 8, 0.1], [i / 8 + 0.125, 0.1], [i / 8 + 0.125, 0.25], [i / 8, 0.25]]); });
    const end = s > 0 ? quad(CU, TOPU, -EV, EV) : quad(-TOPU, -CU, -EV, EV); deck("roof", end, ER); parapet(end, ER, ET); rect(s > 0 ? seg([CU, EV], [CU, -EV]) : seg([-CU, -EV], [-CU, EV]), "stone", 0, 2 * EV, ER, ST);
  }
  const core = quad(-CU, CU, CN, CS); deck("roof", core, SR); parapet(core, SR, ST);

  /* ---------- penthouses and roof equipment ---------- */
  /* Gray ribbed metal penthouses on the corner towers, 82 to 92 m, with louvers on the street sides. */
  const pent = (u0, u1, v0, v1, marks) => {
    block("siding", u0, u1, v0, v1, TR, 91.7, "roof"); const q = quad(u0, u1, v0, v1);
    ring("unit", grow(q, 0.06), grow(q, -0.25), 91.95); for (let i = 0; i < 4; i++) { const G = seg(grow(q, 0.06)[i], grow(q, 0.06)[(i + 1) % 4]), H = seg(grow(q, -0.25)[(i + 1) % 4], grow(q, -0.25)[i]); rect(G, "unit", 0, G.L, 91.5, 91.95); rect(H, "unit", 0, H.L, 91.7, 91.95); }
    for (const [i, c, w, a, b] of marks) { const G = seg(q[i], q[(i + 1) % 4]), s = G.L * c; box(G, "white", s - w / 2 - 0.12, s + w / 2 + 0.12, a - 0.12, b + 0.12, 0, 0.07); rect(G, "louver", s - w / 2, s + w / 2, a, b, 0.13); }
    /* Small vents in rows, as on the aerial. */
    for (let i = 0; i < 10; i++) tub("dark", u0 + 1.6 + i * (u1 - u0 - 3.2) / 9, i % 2 ? v0 + 2 + hash(i) * 2 : v1 - 2 - hash(i + 4) * 2, 0.14, 91.7, 0.4, 6);
  };
  const four = [0.24, 0.48, 0.69, 0.91].map((c) => [0, c, 2, 84.2, 86.4]);
  pent(-44.9, -17.4, 11.6, 25.1, [...four.map(([a, c, ...r]) => [a, 1 - c, ...r]), [3, 0.5, 5.2, 87.6, 89.4]]); pent(18.8, 46.6, 11.6, 24.8, [...four, [1, 0.5, 5.2, 87.6, 89.4]]);
  pent(-46, -27.8, -25.2, -12.4, [[3, 0.5, 5.2, 87.6, 89.4], [2, 0.5, 5, 86, 88.4]]); pent(28.1, 45.9, -25.2, -12.4, [[1, 0.5, 5.2, 87.6, 89.4], [2, 0.5, 5, 86, 88.4]]);
  /* The taller metal house on the north link, with louver bands and cooling equipment behind screens. */
  block("siding", -27.72, 28.02, -24.4, -12.9, TR, 97.6, "sheet"); { const G = seg([28.02, -24.4], [-27.72, -24.4]); for (let i = 0; i < 9; i++) { const c = G.L / 2 + (i - 4) * 5.8; rect(G, "louver", c - 1.9, c + 1.9, 90, 94.5, 0.08); } }
  block("siding", -30.5, -CU - 0.05, -12.8, -8.75, TR, 90, "sheet"); block("siding", CU + 0.05, 30.5, -12.8, -8.75, TR, 90, "sheet"); block("siding", -CU, CU, -12.8, CN - 0.05, TR, 90.2, "sheet");
  block("siding", -30.5, -CU - 0.05, EV + 0.05, 11.5, TR, 90, "roof"); block("siding", CU + 0.05, 30.5, EV + 0.05, 11.5, TR, 90, "roof");
  for (let i = 0; i < 15; i++) block("unit", -10 + i * 1.42, -9.75 + i * 1.42, -23.6, -13.8, 97.62, 99.6); for (const v of [-23.8, -18.8, -13.7]) block("unit", -10.2, 10.4, v, v + 0.2, 98.6, 99.9);
  for (const u of [-6.5, 0.2, 6.9]) for (const v of [-21.2, -16.3]) { tub("unit", u, v, 1.75, 98.4, 1.7, 16); tub("dark", u, v, 1.45, 100.1, 0.08, 14); }
  block("white", 11.6, 14.4, -23.4, -21, 97.6, 100.2); block("unit", -14.6, -12, -23.6, -22, 97.6, 99); for (const [u, v] of [[-20, -20], [-17, -15.5], [18, -21.5], [21.5, -16.5]]) block("dark", u, u + 0.9, v, v + 0.9, 97.6, 98.4);
  /* The slab's roof: the elevator house, stair house, flue, open well, hatches and air units. */
  block("trim", -8.9, 9.2, -4, 2.1, SR, 164, "roof"); block("trim", -8.9, -2.9, 2.12, 10.2, SR, 163.6, "roof"); block("trim", 12.2, 15.2, -8, -2.6, SR, 163.2, "roof");
  block("dark", 9.5, 11.7, -4.2, -0.2, SR, 161.4); for (let i = 0; i < 4; i++) block("unit", 9.6 + i * 0.6, 9.72 + i * 0.6, -4.1, -0.3, 161.42, 161.6);
  block("white", -18.9, -15.1, -3.4, -1.6, SR, 162.6); block("dark", -18.5, -15.5, -3.05, -1.95, 162.62, 162.75); block("unit", -20, -14.5, -9.4, -8.9, 161.3, 161.8); for (const [u, v, a, b] of [[-19.7, 3.5, 1.6, 1.4], [-6, -9.6, 1.8, 1.3], [-2, -8.2, 1.4, 1.4], [2, -9.8, 2.2, 1.6], [14.5, 4.2, 4, 1.5], [9.2, 3.4, 1.4, 1.8], [3.3, 4.6, 1.2, 2], [18.9, -4.5, 1.2, 4.6], [17, -9, 1.6, 1.5]]) block("unit", u, u + a, v, v + b, SR, 162.1);
  for (const [u, v] of [[-12.5, -5], [-11.5, 5], [11.5, 7.5], [5, 8], [-4.5, -6.3], [17.8, 1.5]]) tub("dark", u, v, 0.3, SR, 1, 8); for (const [u, v] of [[-28, -3], [-25.5, 3.5], [-24.5, -5], [26, 1.5], [24.2, -3.5]]) tub("dark", u, v, 0.25, ER, 0.8, 8);
  /* Four thin masts by the south edge. */
  for (const u of [-17.5, -8, 5.5, 20.6]) tub("unit", u, 10.3, 0.07, SR, 8.5, 5);
  /* Drains and hatches on the base roof. */
  for (const [u, v] of [[-10.5, 23.5], [-4, 23.6], [6, 20], [12, 24]]) block("unit", u, u + 0.7, v, v + 0.7, BASE, 18.5);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Field Building, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = FIELD_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
