/*
 * 231 S LaSalle St, Chicago (Wintrust; also 230 S Clark St), as it stands today. Public exterior only: outside walls and roof.
 * Built in 1923-1924 for the Illinois Merchants Bank, later the Continental Illinois Bank; Graham, Anderson, Probst & White.
 *
 * It fills the block between LaSalle, Quincy, Clark and Jackson: all four sides are street fronts, with no party walls. Two storeys
 * of rooftop additions and a light court don't show from the street.
 *
 * Measured: the outline and center (OpenStreetMap way 64888155); the wall top, sloped roof edges, every rooftop volume and the
 *   court floor (2022 LiDAR); roof volumes, terraces and equipment in plan (2025 aerial).
 * Scaled from photos with cameras fitted to the outline: bays, window rows, columns, entablature, belts (Clark St front, about 0.2 m);
 *   the LaSalle St portico (about 0.5 m); the top two floors (a 1968 photo, about 0.7 m).
 * Assumed: how many columns stand on Jackson Blvd; fire escape positions; court walls and floor finish; penthouse details; aging.
 * Replaces OpenStreetMap way 64888155. Sources and licenses: 231-s-lasalle.md. 58,706 triangles, 25 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs along Jackson
 * Blvd and v along LaSalle St, turned TURN from true east and south.
 */
export const LASALLE_231_CENTRE = [-87.631521, 41.878486];
export const LASALLE_231_BBOX = [-87.632150, 41.878222, -87.630925, 41.878750];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.878486 * Math.PI / 180);
const TURN = 0.0158;                                               // the street grid's turn, radians
/* OpenStreetMap's outline, metres round the center. */
const OUTLINE = [[-47,27.77],[0.52,27.06],[7.04,26.96],[18.57,26.78],[48.06,26.33],[47.87,16.21],[47.83,11.74],[47.71,3.68],[47.63,-1.02],[47.57,-5.35],[47.43,-14.65],[47.36,-18.98],[47.22,-27.86],[-48.06,-26.28],[-47.92,-19.53],[-47.87,-16.88],[-47.63,-4.71],[-47.53,0.74],[-47.43,5.8],[-47.19,18.34]];
/* The four street walls at the base; the upper walls stand BACK behind them. */
const W = -47.54, E = 47.65, N = -27.08, S = 27.06, BACK = 0.35;
/* Bays: 11 on LaSalle and Clark, 20 on Jackson and Quincy. The first bay's center is END from the corner; pairs of windows sit GAP either side. */
const END = 3.87, SHORT = 4.64, LONG = (E - W - 2 * END) / 19, GAP = 1;
/* Rows: 14 equal floors above the key-pattern belt, then the tall top floor. */
const FLOOR = 3.698, sill = (i) => 22.2 + i * FLOOR, WIN_H = 2, WIN_W = 1.3, TALL = 73.97, HEAD = 79.3, EDGE = 80.3, TOP = 80.9;
/* The big order: columns, architrave, carved band, frieze, cornice. */
const CAP = 13.3, BAND = 14.85, FRIEZE = 15.2, CORN = 16.05, CTOP = 17.4, IN = 1.9;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle231BuildingFootprints(origin = LASALLE_231_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_231_CENTRE;
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildLaSalle231({ THREE, origin = LASALLE_231_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const rgb = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Courses of stone or brick in slightly different tones, with thin joints and faint streaks. */
  const masonry = (base, spread, cols, rows, joint) => canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const x = (c + (r % 2) / 2) * w / cols, y = r * h / rows;
      g.fillStyle = rgb(base, (hash(((c + cols) % cols) * 7 + r * 31) - 0.5) * spread); g.fillRect(x, y, w / cols + 1, h / rows + 1);
      g.fillStyle = joint; g.fillRect(x, y, 2, h / rows); g.fillRect(x, y, w / cols, 2);
    }
    for (let i = 0; i < 500; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(80,66,48,0.05)" : "rgba(255,248,235,0.08)"; g.fillRect(hash(i + 0.3) * w, hash(i + 0.7) * h, 4, 3); }
    for (let i = 0; i < 22; i++) { g.fillStyle = "rgba(86,74,58,0.045)"; g.fillRect(hash(i + 40) * w, hash(i + 11) * h * 0.4, 4 + hash(i + 90) * 14, h * (0.2 + hash(i + 60) * 0.4)); }
  });
  /* Eight double-hung windows in a row: pale frames, a shade part way down, glass that catches some sky. */
  const sashes = canvas(1024, 256, (g) => {
    const blind = [0.3, 0.46, 0.18, 0.4, 0.62, 0.3, 0.12, 0.46];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 50, 256);
      s.addColorStop(0, "#71828e"); s.addColorStop(0.5, i % 3 ? "#56646e" : "#7f95a4"); s.addColorStop(1, "#363f46"); g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "#a3a69f"; g.fillRect(x, 0, 128, 256 * blind[i]); g.fillStyle = "rgba(40,44,48,0.4)"; g.fillRect(x, 0, 128, 26); g.fillRect(x + 108, 0, 20, 256);
      g.fillStyle = "#b4b2a8"; g.fillRect(x, 0, 9, 256); g.fillRect(x + 119, 0, 9, 256); g.fillRect(x, 0, 128, 9); g.fillRect(x, 244, 128, 12); g.fillRect(x, 122, 128, 11);
    }
  });
  /* The tall top-floor windows: a wide middle light and two narrow ones under a transom, in pale frames. */
  const tall = canvas(512, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#74848f"); s.addColorStop(0.5, "#505d67"); s.addColorStop(1, "#38424a"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#b9bab2"; g.fillRect(0, 0, w, 120); g.fillStyle = "rgba(40,44,48,0.45)"; g.fillRect(0, 0, w, 40);
    g.fillStyle = "#c3c0b4"; for (const [x, k] of [[0, 14], [w / 2 - 12, 24], [w - 14, 14], [w * 0.25 - 3, 6], [w * 0.75 - 3, 6]]) g.fillRect(x, 0, k, h); for (const [y, k] of [[0, 12], [150, 20], [330, 8], [h - 16, 16]]) g.fillRect(0, y, w, k);
  });
  /* One light, four panes tall, of the banking hall's big dark windows. */
  const hall = canvas(128, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#23282c"); s.addColorStop(0.5, "#2e353a"); s.addColorStop(1, "#1b1f22"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(150,165,175,0.10)"; g.fillRect(0, 128, w, 90); g.fillStyle = "#4d5050"; for (let i = 0; i <= 4; i++) g.fillRect(0, i * 128 - 4, w, 8); g.fillRect(0, 0, 5, h); g.fillRect(w - 5, 0, 5, h);
  });
  /* A shop window or door: bronze frame, a transom, a warm interior. */
  const shop = canvas(256, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 100, w, h); s.addColorStop(0, "#5d5c52"); s.addColorStop(0.5, "#3c3e3c"); s.addColorStop(1, "#2a2a28"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#7c6a45"; g.fillRect(0, 0, w, 14); g.fillRect(0, 120, w, 14); g.fillRect(0, h - 40, w, 40); g.fillRect(0, 0, 16, h); g.fillRect(w - 16, 0, 16, h); g.fillRect(w / 2 - 5, 134, 10, h);
  });
  /* The key pattern in the belt over the mezzanine: light ribbon on a shaded ground, four repeats. */
  const key = canvas(512, 128, (g) => {
    g.fillStyle = "#8f8778"; g.fillRect(0, 0, 512, 128); g.fillStyle = "#c9c1b1"; g.fillRect(0, 0, 512, 12); g.fillRect(0, 116, 512, 12); g.strokeStyle = "#c9c1b1"; g.lineWidth = 11; g.lineJoin = "miter";
    for (let i = -1; i < 5; i++) { const x = i * 128; g.beginPath(); [[0, 100], [0, 28], [100, 28], [100, 82], [44, 82], [44, 54], [74, 54]].forEach(([a, b], j) => (j ? g.lineTo(x + a, b) : g.moveTo(x + a, b))); g.stroke(); g.beginPath(); g.moveTo(x, 100); g.lineTo(x + 128, 100); g.stroke(); }
  });
  /* A carved molding: a row of upright leaves. */
  const leaves = canvas(512, 128, (g, w, h) => {
    g.fillStyle = "#8a7f6c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { const x = i * 64 + 32; g.fillStyle = "#b9ae9a"; g.beginPath(); g.ellipse(x, 70, 25, 52, 0, 0, 7); g.fill(); g.fillStyle = "#73684f"; g.fillRect(x - 2, 30, 4, 80); g.fillStyle = "#a89d88"; g.fillRect(x + 29, 26, 6, 90); }
    g.fillStyle = "#c2b8a5"; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 10, w, 10);
  });
  /* Column flutes: 24 round a shaft, so 6 a tile and 4 tiles round. */
  const flutes = canvas(384, 64, (g, w, h) => {
    for (let i = 0; i < 6; i++) { const s = g.createLinearGradient(i * 64, 0, i * 64 + 64, 0); s.addColorStop(0, "#d2c9b9"); s.addColorStop(0.16, "#cbc2b2"); s.addColorStop(0.24, "#7d7466"); s.addColorStop(0.55, "#a79d8d"); s.addColorStop(0.84, "#c6bdac"); s.addColorStop(1, "#d2c9b9"); g.fillStyle = s; g.fillRect(i * 64, 0, 64, h); }
  });
  /* The white roof membrane, with seams and faint water marks. */
  const membrane = canvas(512, 512, (g, w) => {
    g.fillStyle = "#e4e2da"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 70; i++) { const r = 10 + hash(i + 7) * 40; g.fillStyle = hash(i) > 0.4 ? "rgba(120,112,96,0.05)" : "rgba(255,255,252,0.2)"; g.beginPath(); g.ellipse(60 + hash(i + 70) * (w - 120), 60 + hash(i + 170) * (w - 120), r * 1.4, r, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(130,126,114,0.3)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 2);
  });
  /* Gray terrace pavers. */
  const pavers = canvas(256, 256, (g, w) => { for (let i = 0; i < 64; i++) { g.fillStyle = rgb([176, 177, 175], (hash(i * 5) - 0.5) * 22); g.fillRect((i % 8) * 32, Math.floor(i / 8) * 32, 32, 32); } g.fillStyle = "#8d8f8e"; for (let i = 0; i < 8; i++) { g.fillRect(i * 32, 0, 1.5, w); g.fillRect(0, i * 32, w, 1.5); } });
  /* Light court walls: pale brick with a window pair to each bay and floor. */
  const court = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#c9c4b6"; g.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { g.fillStyle = "rgba(100,92,76," + (0.04 + hash(i) * 0.05).toFixed(2) + ")"; g.fillRect(0, i * 11, w, 2); }
    for (const x of [36, 144]) { g.fillStyle = "#5a666e"; g.fillRect(x, 60, 76, 136); g.fillStyle = "#a5a69d"; g.fillRect(x, 60, 76, 44); g.fillStyle = "#dedace"; g.fillRect(x, 126, 76, 5); g.fillRect(x - 4, 196, 84, 8); }
  });
  /* The skylight over the court floor: small panes in pale bars. */
  const sky = canvas(256, 256, (g, w) => { for (let i = 0; i < 64; i++) { g.fillStyle = rgb([92, 106, 110], (hash(i * 3) - 0.5) * 24); g.fillRect((i % 8) * 32, Math.floor(i / 8) * 32, 32, 32); } g.fillStyle = "#b8bab3"; for (let i = 0; i < 8; i++) { g.fillRect(i * 32, 0, i % 4 ? 3 : 7, w); g.fillRect(0, i * 32, w, i % 4 ? 3 : 7); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(masonry([199, 192, 178], 11, 5, 5, "rgba(112,102,84,0.25)"), 0xffffff, 0.9), base: mat(masonry([191, 183, 168], 10, 4, 4, "rgba(104,94,76,0.34)"), 0xffffff, 0.9), trim: mat(null, 0xc9c0ae, 0.9), shade: mat(null, 0x8b8271, 0.95),
    key: mat(key, 0xffffff, 0.92), leaves: mat(leaves, 0xffffff, 0.92), flutes: mat(flutes, 0xffffff, 0.9), sash: mat(sashes, 0xffffff, 0.5, 0.05), tall: mat(tall, 0xffffff, 0.5, 0.05), hall: mat(hall, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.1),
    buff: mat(masonry([196, 172, 132], 9, 8, 14, "rgba(120,98,66,0.25)"), 0xffffff, 0.92), roof: mat(membrane, 0xffffff, 0.95), coping: mat(null, 0xa7a196, 0.85), paver: mat(pavers, 0xffffff, 0.92), court: mat(court, 0xffffff, 0.85), sky: mat(sky, 0xffffff, 0.6, 0.05),
    iron: mat(null, 0x24282b, 0.8, 0.1), bronze: mat(null, 0x8d7443, 0.6, 0.2), unit: mat(null, 0xa5b0b6, 0.7, 0.1), dark: mat(null, 0x54544e, 0.9), white: mat(null, 0xe6e5df, 0.8), green: mat(null, 0x5d6b3a, 0.95), seat: mat(null, 0x5f7083, 0.85), wood: mat(null, 0x86694a, 0.85),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [6, FLOOR], base: [6, 4.4], leaves: [2.4, 0.6], key: [4, 0.72], roof: [16, 16], buff: [6, 4.5], flutes: [1, 4], paver: [4.8, 4.8], court: [4.6, FLOOR], sky: [6, 6] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  const bin = (m) => heap[m] ??= { pos: [], nor: [], uv: [] };
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = bin(m);
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /*
   * A wall's own frame, for a wall that faces n, s, e or w: plane is its u or v, lo and hi its ends along the other axis.
   * at(s, y, d): s metres from the left as seen from outside, y up, d metres out. pos(c) turns a u or v into s.
   */
  const side = (dir, plane, lo, hi) => {
    const [x, z, dx, dz] = { n: [hi, plane, -1, 0], s: [lo, plane, 1, 0], w: [plane, lo, 0, 1], e: [plane, hi, 0, -1] }[dir];
    return { L: hi - lo, at: (s, y, d = 0) => [x + dx * s - dz * d, y, z + dz * s + dx * d], pos: (c) => (dir === "n" || dir === "e" ? hi - c : c - lo) };
  };
  /* Texture coordinates by distance, with stone courses lined up to the window rows. */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1], o = 0; return [[s0 / w, (y0 - o) / h], [s1 / w, (y0 - o) / h], [s1 / w, (y1 - o) / h], [s0 / w, (y1 - o) / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1)); };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A convex shape on a wall, standing out from d0 to d1. pts are [s, y], counterclockwise. */
  const plate = (F, m, pts, d0, d1) => {
    const [w, h] = TILE[m] ?? [1, 1];
    face(m, pts.map(([s, y]) => F.at(s, y, d1)), pts.map(([s, y]) => [s / w, y / h]));
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; face(m, [F.at(...a, d1), F.at(...a, d0), F.at(...b, d0), F.at(...b, d1)], [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]]); });
  };
  const round = (s, y, r, n = 28, sy = 1) => Array.from({ length: n }, (_, i) => [s + Math.cos(i * 2 * Math.PI / n) * r, y + Math.sin(i * 2 * Math.PI / n) * r * sy]);
  /* A level rectangle facing up, or down. */
  const flat = (m, u0, u1, v0, v1, y, down = false, uv) => down
    ? face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], span(m, u0, u1, v0, v1))
    : face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? span(m, u0, u1, -v1, -v0));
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
  /* A round shape turned from a profile of [radius, height], centered at (u, v). wrap is how many texture tiles go round. */
  const turned = (m, u, v, profile, n = 16, wrap = 1) => {
    for (let j = 0; j + 1 < profile.length; j++) {
      const [r0, y0] = profile[j], [r1, y1] = profile[j + 1];
      for (let i = 0; i < n; i++) {
        const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, p = (t, r, y) => [u + Math.sin(t) * r, y, v + Math.cos(t) * r];
        face(m, [p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1)], [[i / n * wrap, y0 / 4], [(i + 1) / n * wrap, y0 / 4], [(i + 1) / n * wrap, y1 / 4], [i / n * wrap, y1 / 4]]);
      }
    }
  };
  /* A free-standing box with its own top; no bottom face. */
  const block = (m, u0, u1, y0, y1, v0, v1, top = m) => {
    rect(side("n", v0, u0, u1), m, 0, u1 - u0, y0, y1); rect(side("s", v1, u0, u1), m, 0, u1 - u0, y0, y1);
    rect(side("w", u0, v0, v1), m, 0, v1 - v0, y0, y1); rect(side("e", u1, v0, v1), m, 0, v1 - v0, y0, y1); flat(top, u0, u1, v0, v1, y1);
  };
  let serial = 0;
  /* Texture coordinates of one of the eight painted windows, and of a whole texture. */
  const pane = () => { const i = Math.floor(hash(serial++) * 8) / 8; return [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]; };
  const whole = (n = 1) => [[0, 0], [n, 0], [n, 1], [0, 1]];

  /* ---------- the big order ---------- */
  /* An Ionic column on a wall's frame, centered s along it and d out, from the pavement block up to the architrave. */
  const column = (F, s, d) => {
    const [u, , v] = F.at(s, 0, d);
    turned("trim", u, v, [[1.0, 0], [1.0, 0.75], [0.86, 0.86], [0.9, 1.0], [0.79, 1.1]], 18);
    turned("flutes", u, v, [[0.79, 1.1], [0.77, 5], [0.66, 12.1]], 20, 4);
    turned("trim", u, v, [[0.7, 12.1], [0.7, 12.22], [0.92, 12.55], [0.8, 12.72]], 18);
    /* Scrolls: a rolled bolster each side, with a sunk ring and an eye on the street face. */
    for (const k of [-1, 1]) { plate(F, "trim", round(s + k * 0.8, 12.52, 0.43, 14), d - 0.85, d + 0.85); face("shade", round(s + k * 0.8, 12.52, 0.33, 12).map(([a, y]) => F.at(a, y, d + 0.9))); face("trim", round(s + k * 0.8, 12.52, 0.19, 10).map(([a, y]) => F.at(a, y, d + 0.95))); }
    box(F, "trim", s - 0.86, s + 0.86, 12.72, 12.98, d - 0.82, d + 0.82, "flr"); box(F, "trim", s - 0.98, s + 0.98, 12.98, CAP, d - 0.95, d + 0.95);
  };
  /*
   * The entablature from s0 to s1: three architrave steps, a carved band, a plain frieze, dentils, the cornice and its leaf crest.
   * out is the distance of its plain face from the wall; lead and tail say whether each layer grows round that end's corner.
   */
  const entablature = (F, s0, s1, lead, tail, out = 0, back = -BACK - 0.02) => {
    const run = (m, y0, y1, d, faces = "flrtb") => box(F, m, s0 - lead * d, s1 + tail * d, y0, y1, back, out + d, faces);
    run("trim", CAP, 13.75, 0.06); run("trim", 13.75, 14.3, 0.12); run("trim", 14.3, BAND, 0.18); run("leaves", BAND, FRIEZE, 0.3); run("trim", FRIEZE, CORN, 0.08); run("leaves", CORN, 16.3, 0.28);
    run("trim", 16.3, 16.42, 0.7); run("trim", 16.42, 16.8, 0.76); run("leaves", 16.8, CTOP - 0.08, 0.9); run("trim", CTOP - 0.08, CTOP, 0.95);
  };
  /* A flat pilaster with a small carved cap. */
  const pilaster = (F, s, w = 1.56) => { box(F, "base", s - w / 2, s + w / 2, 1.0, 12.6, 0, 0.14, "flrt"); box(F, "leaves", s - w / 2 - 0.05, s + w / 2 + 0.05, 12.6, 13.02, 0, 0.22); box(F, "trim", s - w / 2 - 0.12, s + w / 2 + 0.12, 13.02, CAP, 0, 0.3); };
  /* A base bay in a wall: a big window n lights wide over a shop window with a bracketed hood. Returns its two openings. */
  const bay = (F, s, n, w, hood) => {
    const big = { s0: s - w / 2, s1: s + w / 2, y0: 5.95, y1: 12.75 }, low = { s0: s - 0.9, s1: s + 0.9, y0: 0.35, y1: 4.1 };
    jambs(F, "base", big, 0.42); rect(F, "hall", big.s0, big.s1, big.y0, big.y1, -0.42, whole(n)); box(F, "trim", big.s0 - 0.12, big.s1 + 0.12, 5.75, 5.95, 0, 0.14);
    jambs(F, "base", low, 0.42); rect(F, "shop", low.s0, low.s1, low.y0, low.y1, -0.42, whole());
    if (hood) { box(F, "trim", s - 1.5, s + 1.5, 5.0, 5.35, 0, 0.5); for (const k of [-1, 1]) { box(F, "trim", s + k * 1.25 - 0.17, s + k * 1.25 + 0.17, 4.15, 5.0, 0, 0.34); plate(F, "trim", round(s + k * 1.3, 5.45, 0.18, 10), 0.05, 0.42); } } else box(F, "leaves", s - 1.3, s + 1.3, 4.75, 5.45, 0, 0.1);
    return [big, low];
  };

  /* ---------- one street front ---------- */
  /* dir and plane place it, pitch spaces n bays; kind is "colonnade", "portico" or "pilasters". */
  const front = (dir, plane, lo, hi, n, pitch, kind) => {
    const F = side(dir, plane, lo, hi), L = F.L, at = (i) => END + i * pitch, all = Array.from({ length: n }, (_, i) => i), mid = L / 2;
    /* Base wall: end bays, or every bay, with openings cut. */
    if (kind === "colonnade") {
      const r = { s0: at(0) + pitch / 2 + 0.78, s1: at(n - 1) - pitch / 2 - 0.78, y0: 0.12, y1: CAP - 0.03 }, holes = [r];
      for (const i of [0, n - 1]) { holes.push(...bay(F, at(i), 2, 2.05, true)); }
      wall(F, "base", 0, L, 0, CTOP, holes); jambs(F, "base", r, IN);
      const inner = { n: 1, s: -1, w: 1, e: -1 }[dir], B = side(dir, plane + inner * IN, lo, hi), cut = [];
      for (const i of all.slice(1, -1)) cut.push(...bay(B, at(i), 3, 2.75, false));
      wall(B, "base", r.s0, r.s1, r.y0, r.y1, cut);
      for (const i of all.slice(1, -2)) column(F, at(i) + pitch / 2, -1.03);
      for (const s of [at(0) + pitch / 2, at(n - 1) - pitch / 2]) pilaster(F, s, 1.5);
      /* Jackson Blvd has bronze shopfronts standing between the columns: a canted bay with a molded cornice. */
      if (n > 11) for (const i of all.slice(1, -1)) { const s = at(i), o = [[-1.42, -1.1], [-0.95, -0.5], [0.95, -0.5], [1.42, -1.1]];
        for (let j = 0; j < 3; j++) { const [a, d] = o[j], [b, e] = o[j + 1], q = (y0, y1, m, uv) => face(m, [F.at(s + a, y0, d), F.at(s + b, y0, e), F.at(s + b, y1, e), F.at(s + a, y1, d)], uv); q(0.12, 0.7, "bronze"); q(0.7, 3.9, "shop", j === 1 ? whole() : [[0, 0], [0.5, 0], [0.5, 1], [0, 1]]); q(3.9, 4.05, "bronze"); }
        for (const k of [-1, 1]) plate(F, "bronze", [[s + k * 1.42 - 0.04, 0.12], [s + k * 1.42 + 0.04, 0.12], [s + k * 1.42 + 0.04, 4.05], [s + k * 1.42 - 0.04, 4.05]], -1.9, -1.1);
        box(F, "bronze", s - 1.32, s + 1.32, 4.05, 4.4, -1.95, -0.38); }
    } else {
      const holes = all.flatMap((i) => bay(F, at(i), kind === "portico" && i > 2 && i < 8 ? 3 : 2, kind === "portico" && i > 2 && i < 8 ? 2.6 : 2.05, !(kind === "portico" && i > 2 && i < 8)));
      wall(F, "base", 0, L, 0, CTOP, holes);
      for (const i of all.slice(1)) if (kind !== "portico" || i < 3 || i > 8) pilaster(F, at(i) - pitch / 2);
    }
    for (const s of [0.95, L - 0.95]) pilaster(F, s, 1.88);
    const gaps = kind === "colonnade" ? [[0, at(0) + pitch / 2 + 0.78], [at(n - 1) - pitch / 2 - 0.78, L]] : kind === "portico" ? [[0, mid - 12.2], [mid + 12.2, L]] : [[0, L]];
    gaps.forEach(([a, b], i) => { let s = a - (i ? 0 : 0.2); for (const j of all) { const q = at(j); if (q > a && q < b) { box(F, "trim", s, q - 0.9, 0, 0.9, 0, 0.2); s = q + 0.9; } } box(F, "trim", s, b + (i === gaps.length - 1 ? 0.2 : 0), 0, 0.9, 0, 0.2); });
    if (kind === "portico") { entablature(F, 0, mid - 12.2, 1, -1); entablature(F, mid + 12.2, L, -1, 1); } else entablature(F, 0, L, 1, 1);

    /* Upper wall, BACK behind the base: a sill course, the mezzanine, the key-pattern belt, 14 rows of pairs, the top floor. */
    const inn = { n: 1, s: -1, w: 1, e: -1 }[dir] * BACK, U = side(dir, plane + inn, lo + BACK, hi - BACK), l = U.L, x = (i) => at(i) - BACK, low = [], up = [], high = [];
    const open = (s, w, y0, y1) => ({ s0: s - w / 2, s1: s + w / 2, y0, y1 });
    for (const i of all) {
      for (const k of [-GAP, GAP]) { if (kind !== "portico" || i < 3 || i > 7) low.push(open(x(i) + k, WIN_W, 17.9, 20.15)); for (let j = 0; j < 14; j++) up.push(open(x(i) + k, WIN_W, sill(j), sill(j) + WIN_H)); }
      high.push(open(x(i), 2.95, TALL, HEAD));
    }
    wall(U, "stone", 0, l, CTOP, TOP, [...low, ...up, ...high]);
    for (const q of [...low, ...up]) { jambs(U, "stone", q, 0.3); rect(U, "sash", q.s0, q.s1, q.y0, q.y1, -0.3, pane()); }
    for (const q of high) { jambs(U, "stone", q, 0.45); rect(U, "tall", q.s0, q.s1, q.y0, q.y1, -0.45, whole()); }
    const run = (m, y0, y1, d) => box(U, m, -d, l + d, y0, y1, 0, d);
    run("trim", 17.55, 17.85, 0.16); run("trim", 20.6, 20.85, 0.08); run("trim", 20.85, 21.15, 0.16); run("key", 21.15, 21.87, 0.1); run("trim", 21.87, 22.05, 0.24);
    /* The last regular row reads as a frieze: a ledge above and below it, and dark panels between its windows. */
    run("trim", sill(13) - 0.5, sill(13) - 0.12, 0.2); run("trim", TALL - 0.75, TALL - 0.45, 0.14); run("trim", TALL - 0.45, TALL - 0.1, 0.26);
    for (const i of all) { box(U, "shade", x(i) - 0.32, x(i) + 0.32, sill(13) + 0.1, sill(13) + WIN_H - 0.1, 0, 0.06); if (i < n - 1) box(U, "shade", x(i) + pitch / 2 - 0.5, x(i) + pitch / 2 + 0.5, sill(13) + 0.1, sill(13) + WIN_H - 0.1, 0, 0.06); }
    /* Top floor: flat piers between the tall windows, and a thin molding under the coping. */
    for (let i = 0; i < n - 1; i++) box(U, "trim", x(i) + pitch / 2 - 0.55, x(i) + pitch / 2 + 0.55, TALL - 0.1, HEAD + 0.25, 0, 0.1);
    run("trim", HEAD + 0.25, HEAD + 0.45, 0.16); run("coping", TOP - 0.22, TOP, 0.2);
    /* The coping's roof side. */
    box(U, "coping", 0, l, TOP - 0.22, TOP, -0.5, 0, "t"); face("coping", [U.at(l - 0.5, EDGE - 0.4, -0.5), U.at(0.5, EDGE - 0.4, -0.5), U.at(0.5, TOP, -0.5), U.at(l - 0.5, TOP, -0.5)]);
    return { F, U, at, x };
  };
  const clark = front("e", E, N, S, 11, (S - N - 2 * END) / 10, "colonnade"), jackson = front("s", S, W, E, 20, LONG, "colonnade");
  const lasalle = front("w", W, N, S, 11, (S - N - 2 * END) / 10, "portico"), quincy = front("n", N, W, E, 20, LONG, "pilasters");

  /* ---------- the LaSalle St portico ---------- */
  {
    const F = lasalle.F, mid = F.L / 2, H = 12.2, D = 2.75, wide = H + 0.95;
    box(F, "trim", mid - H - 0.3, mid + H + 0.3, 0, 0.12, 0.2, D + 0.55, "flrt");
    for (let i = 0; i < 6; i++) column(F, mid + (i - 2.5) * 4.45, 1.85);
    /* Flat piers on the wall behind the end columns. */
    for (const k of [-1, 1]) box(F, "base", mid + k * 11.12 - 0.75, mid + k * 11.12 + 0.75, 0.95, CAP, 0, 0.16, "flrt");
    entablature(F, mid - H, mid + H, 1, 1, D, 0);
    /* Pediment: a sunk triangle under two sloping cornices whose tops are its roof. */
    face("base", [F.at(mid - wide + 0.6, CTOP, D), F.at(mid + wide - 0.6, CTOP, D), F.at(mid, 19.6, D)], [[0, 0], [4, 0], [2, 0.5]]);
    for (const k of [-1, 1]) for (const [m, y, h, d] of [["trim", 0, 0.3, D + 0.5], ["leaves", 0.3, 0.34, D + 0.85], ["trim", 0.64, 0.08, D + 0.95]]) {
      const a = [mid + k * wide, CTOP + 0.0 + y], b = [mid, 19.45 + y], pts = k < 0 ? [a, b, [b[0], b[1] + h], [a[0], a[1] + h]] : [b, a, [a[0], a[1] + h], [b[0], b[1] + h]];
      plate(F, m, pts, -BACK - 0.02, d);
    }
    /* A plain shield with leaf panels in the middle of the pediment, and palm-leaf ornaments on its three corners. */
    plate(F, "trim", round(mid, 18.12, 0.52, 18, 1.35), D, D + 0.22); plate(F, "shade", round(mid, 18.12, 0.36, 16, 1.4), D + 0.22, D + 0.28);
    for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const s = mid + k * (0.75 + i * 0.42), t = 18.25 - i * 0.2; plate(F, i % 2 ? "trim" : "shade", round(s, (17.5 + t) / 2, 0.22, 8, (t - 17.5) / 0.44), D, D + 0.14); }
    for (const [s, y] of [[mid - H - 0.1, 18.15], [mid, 20.1], [mid + H + 0.1, 18.15]]) {
      box(F, "trim", s - 0.8, s + 0.8, y - (s === mid ? 0.2 : 0.45), y + 0.2, D - 0.5, D + 0.6);
      for (let i = -3; i <= 3; i++) { const a = i * 0.42, r = 1.75 - Math.abs(i) * 0.26, q = (t, w) => [s + Math.sin(a) * t + Math.cos(a) * w, y + 0.2 + Math.cos(a) * t - Math.sin(a) * w]; plate(F, "trim", [q(0, 0.08), q(r * 0.7, 0.2), q(r, 0), q(r * 0.7, -0.2), q(0, -0.08)], D - 0.1 - Math.abs(i % 2) * 0.05, D + 0.22 - Math.abs(i % 2) * 0.07); }
      for (const k of [-1, 1]) plate(F, "trim", round(s + k * 0.62, y + 0.36, 0.2, 10), D - 0.15, D + 0.32);
    }
    /* The blank wall over the portico has one long outlined panel. */
    const U = lasalle.U, a = mid - BACK - 11, b = mid - BACK + 11; for (const [s0, s1, y0, y1] of [[a, b, 20.2, 20.32], [a, a + 0.12, 18.2, 20.2], [b - 0.12, b, 18.2, 20.2]]) box(U, "trim", s0, s1, y0, y1, 0, 0.06);
  }

  /* ---------- fire escapes on Quincy St ---------- */
  /* Four stacks of iron landings and stairs, a landing to each floor from the mezzanine to the top. */
  for (const i of [2, 7, 12, 17]) {
    const U = quincy.U, s = quincy.x(19 - i), a = s - 2.3, b = s + 2.3, d = 1.15;
    const bar = (s0, s1, y, d0, d1) => box(U, "iron", s0, s1, y, y + 0.05, d0, d1, "ftb");
    for (let j = -1; j <= 14; j++) {
      const y = j < 0 ? 18.1 : j === 14 ? TALL + 0.2 : sill(j) - 0.1, next = j < 0 ? sill(0) - 0.1 : j === 13 ? TALL + 0.2 : y + FLOOR, k = j % 2 ? 1 : -1;
      box(U, "iron", a, b, y - 0.08, y, 0.02 + (j < 0 ? 0.3 : 0), d + 0.1);
      for (const h of [0.5, 0.98]) { bar(a, b, y + h, d + 0.05, d + 0.1); for (const e of [a, b - 0.05]) box(U, "iron", e, e + 0.05, y + h, y + h + 0.05, 0, d + 0.05, "lrt"); }
      for (let p = 0; p <= 4; p++) { const q = a + p * (b - a - 0.05) / 4; box(U, "iron", q, q + 0.05, y, y + 1.03, d + 0.03, d + 0.08, "flr"); }
      for (const e of [a + 0.2, b - 0.3]) plate(U, "iron", [[e, y - 0.9], [e + 0.08, y - 0.9], [e + 0.08, y - 0.08], [e, y - 0.08]], 0, 0.08);
      if (j === 14) continue;
      /* One flight up to the next landing, with a rail on its outer side. */
      const p0 = s - k * 1.5, p1 = s + k * 1.5, lo = Math.min(p0, p1), hi = Math.max(p0, p1), y0 = p0 < p1 ? y : next, y1 = p0 < p1 ? next : y;
      plate(U, "iron", [[lo, y0 - 0.12], [hi, y1 - 0.12], [hi, y1 + 0.04], [lo, y0 + 0.04]], 0.35, 0.95); plate(U, "iron", [[lo, y0 + 0.85], [hi, y1 + 0.85], [hi, y1 + 0.9], [lo, y0 + 0.9]], 0.93, 0.98);
    }
  }

  /* ---------- roof ---------- */
  /* Aerial metres to u and v. The aerial and LiDAR sit about 2.1 m east and 1.1 m south of OpenStreetMap's outline, taken off here. */
  const U = (ax, az = 0) => ax - 2.1 - TURN * (az - 1.1), V = (az, ax = 0) => az - 1.1 + TURN * (ax - 2.1);
  const w0 = W + BACK + 0.5, e0 = E - BACK - 0.5, n0 = N + BACK + 0.5, s0 = S - BACK - 0.5, FOOT = 79.7;
  /* Break lines shared by neighboring volumes, so they meet without gaps. */
  const X = { a: U(-34.4), b: U(-38.4), c: U(-28.8), d: U(-24.4), e: U(-18.7), f: U(-3.3), g: U(5.6), h: U(18.3), i: U(23), j: U(28.6), k: U(33), l: U(42), m: U(-20.6), n: U(8.6), o: U(6.6) };
  const Z = { a: V(-17), b: V(-5.2), c: V(-7.8), d: V(9.8), e: V(18.2), f: V(4.2), g: V(-0.7), h: V(2.6), i: V(13.4), j: V(-20) };
  /* A rooftop volume of buff brick with a white roof and a thin rim. rim lists the sides that get one. */
  const volume = (u0, u1, v0, v1, y, { top = "roof", m = "buff", rim = "nsew", foot = FOOT } = {}) => {
    block(m, u0, u1, foot, y, v0, v1, top); const r = 0.35, h = 0.28, i = 0.05;
    if (rim.includes("n")) block("coping", u0 + i, u1 - i, y, y + h, v0 + i, v0 + r); if (rim.includes("s")) block("coping", u0 + i, u1 - i, y, y + h, v1 - r, v1 - i);
    if (rim.includes("w")) block("coping", u0 + i, u0 + r, y, y + h, v0 + r, v1 - r); if (rim.includes("e")) block("coping", u1 - r, u1 - i, y, y + h, v0 + r, v1 - r);
  };
  /* A roof plane given as [u, y, v] corners, counterclockwise from above. */
  const slope = (pts) => face("roof", pts, pts.map(([u, , v]) => [u / 16, -v / 16]));
  /* Old roof round the edges: it climbs from the parapet to 83.5 m. Northwest, southwest and southeast corners. */
  slope([[w0, EDGE, Z.b], [X.b, 82.9, Z.b], [X.b, 82.9, n0], [w0, EDGE, n0]]); block("buff", X.b, X.m, FOOT, 83.5, n0 + 0.05, Z.a, "roof");
  slope([[w0, EDGE, s0], [w0 + 6.5, EDGE, s0], [w0 + 6.5, 82.6, Z.e], [w0, EDGE, Z.e]]); slope([[w0 + 6.5, EDGE, s0], [X.d, EDGE, s0], [X.d, 83.6, Z.e], [w0 + 6.5, 82.6, Z.e]]);
  slope([[X.g, EDGE, s0], [e0, EDGE, s0], [e0 - 6, 83.55, V(17)], [X.g, 83.55, V(17)]]); slope([[e0, EDGE, s0], [e0, EDGE, Z.i], [e0 - 6, 83.55, Z.i], [e0 - 6, 83.55, V(17)]]);
  block("buff", X.g, X.i, FOOT, 83.55, Z.d, V(17), "roof"); block("buff", X.i, X.j, FOOT, 83.55, V(9.4), V(17), "roof"); block("buff", X.j, X.l, FOOT, 83.55, Z.h, V(17), "roof"); flat("roof", X.l, e0 - 6 > X.l ? e0 - 6 : X.l + 0.01, Z.i, V(17), 83.55);
  /* The rooftop volumes, heights from LiDAR. */
  volume(X.m, X.l, n0 + 0.5, Z.a, 87.2, { rim: "nw" }); volume(X.l, e0 + 0.1, n0 + 0.5, Z.i, 87.3, { rim: "nse" });
  volume(X.b, X.c, Z.a, Z.b, 97.8); volume(X.c, X.f, Z.a, Z.c, 91.2, { rim: "ns" }); volume(X.f, X.h, Z.a, Z.c, 93.6); volume(X.n, X.h, Z.j, Z.a, 93.5, { foot: 87.2, rim: "new" });
  volume(X.h, X.k, Z.a, Z.c, 91.1, { rim: "ns" }); volume(X.k, X.l, Z.a, Z.g, 89.7, { rim: "nsew" });
  volume(X.d, X.e, Z.c + 0.02, V(10.3), 97.05); volume(X.i, X.j, Z.c + 0.02, V(9.4), 97);
  volume(w0 - 0.05, X.a, Z.b, Z.e, 87.4, { top: "paver" }); volume(X.a, X.d, Z.b, Z.f, 91.9); volume(X.a, X.d, Z.f, Z.e, 83.9, { top: "paver", rim: "s" }); block("buff", X.c, X.d, FOOT, 87.2, Z.c, Z.b, "roof");
  volume(X.d, X.g, V(10.3), s0 + 0.1, 87.65, { rim: "nsew" }); block("buff", X.e, X.g, FOOT, 87.4, Z.d, V(10.3), "roof");
  /* The slot by the east court wall, with cooling equipment, and the notch south of the northeast penthouse. */
  flat("dark", X.j, X.k, Z.c, Z.h, 83.7); flat("roof", X.k, X.l, Z.g, Z.h, 83.7);
  for (const [z, h] of [[-5.5, 2.3], [-2.8, 1.8]]) block("unit", X.j + 0.7, X.k - 1.4, 83.7, 83.7 + h, V(z), V(z + 2));
  block("dark", X.k - 1.0, X.k - 0.4, 83.7, 85.4, V(-5), V(1)); block("buff", U(39.6), X.l, 83.55, 86.4, V(2.7), V(7.2), "roof");

  /* ---------- the light court ---------- */
  {
    const c0 = X.e, c1 = X.i, d0 = Z.c, d1 = Z.d, y = 23.8, h = FOOT;
    /* Its four walls face inward, so each is drawn as the opposite side. */
    for (const [dir, p, a, b] of [["s", d0, c0, c1], ["n", d1, c0, c1], ["e", c0, d0, d1], ["w", c1, d0, d1]]) rect(side(dir, p, a, b), "court", 0, b - a, y, h);
    flat("dark", c0, c1, d0, d1, y); block("coping", c0 + 3.2, c1 - 3, y, 28.3, d0 + 0.8, d1 - 0.8, "roof"); block("coping", c0 + 5, U(-4.5), 28.3, 28.8, d0 + 2.6, d1 - 2.6, "sky"); block("coping", U(8), c1 - 5, 28.3, 28.8, d0 + 2.6, d1 - 2.6, "sky");
    /* Mid-court stubs north and south, joined by a white steel frame. */
    const m0 = X.f, m1 = X.o, a = V(-4.2), b = V(5.3); block("court", m0, m1, 28.3, 93.4, d0, a, "roof"); block("court", m0 + 0.7, m1, 28.3, 87.3, b, d1, "roof");
    for (const u of [U(-0.6), U(1.4), U(2.6), U(4.4)]) block("white", u - 0.12, u + 0.12, 83.6, 83.95, a, b); for (const v of [a + 3, a + 6.2]) block("white", U(-0.6), U(4.4), 83.95, 84.2, v - 0.12, v + 0.12);
    block("unit", U(1.4) + 0.12, U(2.6) - 0.12, 83.6, 83.8, a, b); for (const u of [U(-0.6), U(4.4)]) for (const v of [a + 3, a + 6.2]) block("white", u - 0.1, u + 0.1, 28.8, 83.6, v - 0.1, v + 0.1);
  }

  /* ---------- terraces and rooftop equipment, from the 2025 aerial ---------- */
  /* A box on a roof, centered at aerial metres (ax, az). */
  const put = (m, ax, az, w, d, y, h, top) => { const u = U(ax, az), v = V(az, ax); block(m, u - w / 2, u + w / 2, y, y + h, v - d / 2, v + d / 2, top); };
  const tub = (m, ax, az, r, y, h, n = 12) => turned(m, U(ax, az), V(az, ax), [[r, y], [r, y + h], [0, y + h]], n);
  /* LaSalle St terrace: planted edges, tables and stools, a stair house, five curved booths at the south end. */
  for (const [x, z, w, d] of [[-44.7, 1.4, 0.8, 4.4], [-44.7, 12.6, 0.8, 4], [-39.6, -4.4, 3.4, 0.8], [-35.2, 11.4, 0.7, 4]]) { put("wood", x, z, w, d, 87.4, 0.55); put("green", x, z, w - 0.2, d - 0.2, 87.95, 0.45); }
  for (const [x, z] of [[-41.2, -1.2], [-43.4, -0.6], [-42.2, 11.6], [-40.2, 11.6], [-42.2, 13.6], [-40.2, 13.6]]) { tub("dark", x, z, 0.5, 87.4, 0.75); }
  for (const [x, z] of [[-39.9, 3.8], [-42, 5.6], [-39.9, 7.4], [-41.6, 9]]) { put("wood", x, z, 1.6, 0.5, 87.4, 0.72); put("wood", x, z, 0.5, 1.6, 87.4, 0.78); }
  for (const z of [3.6, 4.8, 6, 7.2, 8.4]) put("white", -43.7, z, 1.3, 0.35, 87.4, 0.45);
  tub("coping", -38, 11.8, 0.85, 87.4, 0.5, 16); tub("dark", -38, 11.8, 0.45, 87.9, 0.06, 12);
  for (let i = 0; i < 5; i++) { const x = -43.6 + i * 2.1, z = 15.4 + (i % 4 ? 0.5 : 0); put("seat", x, z + 0.55, 1.9, 0.4, 87.4, 0.95); for (const k of [-0.78, 0.78]) put("seat", x + k, z - 0.25, 0.32, 1.2, 87.4, 0.95); }
  put("buff", -36.4, 6.4, 3.6, 4.6, 87.4, 2.9, "roof");
  /* Lower terrace behind it: planters, seating, a white beam. */
  for (const [x, z, w, d] of [[-32, 5.9, 2.6, 3], [-26.8, 5.9, 2.2, 3]]) put("coping", x, z, w, d, 83.9, 0.5, "roof"); for (const [x, z] of [[-31, 11.6], [-28.6, 11.4], [-31.8, 14.2]]) { tub("white", x, z, 0.7, 83.9, 0.45); } put("dark", -31.3, 8.8, 1, 0.8, 83.9, 0.8); put("dark", -32.4, 10.1, 0.7, 1.1, 83.9, 0.8); put("white", -29, 16.6, 8.2, 0.5, 85.7, 0.35); for (const x of [-32.8, -25.2]) put("white", x, 16.6, 0.3, 0.3, 83.9, 1.8);
  /* Quincy St terrace: gray pavers, planters, a trellis, tables, a square lounge with a fire pit. */
  put("coping", -5.8, -22.3, 20, 6.4, 87.2, 0.12, "paver"); put("wood", -5.8, -25.2, 19.4, 0.6, 87.32, 0.5); put("green", -5.8, -25.2, 19.2, 0.4, 87.82, 0.4); for (const x of [-15.6, 3.9]) put("dark", x, -22.2, 0.15, 6.2, 87.32, 1.1);
  for (const z of [-22.8, -21.5, -20.2]) put("wood", -12.9, z, 1.7, 0.8, 87.32, 0.75); for (const [x, z] of [[-7.8, -22.7], [-6.2, -21.9], [-8, -21.1], [-6.4, -23.3]]) tub("white", x, z, 0.55, 87.32, 0.7, 10);
  put("green", -10.1, -21.6, 1.1, 2.2, 87.32, 0.9); put("white", -3, -21, 0.9, 3.4, 87.32, 0.9); put("wood", 1.5, -22.9, 3, 0.6, 87.32, 0.8); put("wood", 3, -21, 0.6, 3.2, 87.32, 0.8); tub("dark", 1.3, -21, 0.65, 87.32, 0.45);
  /* Air handler and crossed ducts on the north penthouse; ducts on the west one. */
  put("unit", -8.8, -12.6, 2.2, 3.8, 91.2, 1.7); put("unit", -5.3, -11.8, 1.2, 3.2, 91.2, 1.4); put("unit", -8.2, -15.6, 6.4, 0.8, 91.2, 0.8); put("unit", -5.6, -14.4, 0.8, 1.9, 91.2, 1); put("dark", -8.8, -11.3, 1.6, 0.6, 92.9, 0.1); tub("dark", -13.1, -10.2, 0.35, 91.2, 0.9);
  put("unit", -32.8, -1.4, 0.8, 4.6, 91.9, 0.8); put("unit", -30.4, 0.9, 3.8, 0.8, 91.9, 0.8); put("unit", -26.9, -4, 1.9, 1.7, 91.9, 1.5); put("coping", -29.6, 0.9, 1.4, 1.4, 92.7, 0.5);
  /* Skylight group, hatch and vents on the southeast roof; vents and the flue on the northeast. */
  for (const x of [12, 15.4]) for (const z of [10.8, 13]) put("coping", x, z, 2.1, 1.6, 83.55, 0.35, "sky"); put("unit", 33.6, 16.1, 2, 1.7, 83.3, 0.9);
  tub("dark", 38.9, -19.1, 0.55, 87.2, 4.6, 14); put("buff", 39.6, -19.2, 5, 3.2, 87.2, 1.7, "roof"); for (const z of [-15.6, -14.4, -13.2]) tub("dark", 42.8, z, 0.28, 87.3, 0.8, 10); for (const z of [-10, 9.6]) tub("unit", 45.5, z, 0.3, 87.3, 0.6, 10);
  for (const [x, z] of [[-23.4, -2.6], [-23.4, -0.4], [-21.4, -3.5]]) tub("dark", x, z, 0.25, 97.05, 0.6, 8); put("wood", -31.6, -15.2, 0.9, 1, 97.8, 0.8); put("coping", -36.8, -23, 2.6, 2.4, 82.6, 2.4, "roof"); for (const x of [-20, -8, 3]) put("coping", x, 21.6, 1.2, 1.2, 87.65, 0.4);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "231 S LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_231_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
