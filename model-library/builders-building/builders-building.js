/*
 * Builders Building, 222 N LaSalle St, Chicago, at the southwest corner of LaSalle and Wacker, as it stands today. Exterior only.
 * A classical office block of 1927 by Graham, Anderson, Probst & White. Skidmore, Owings & Merrill renovated it in 1980-1986, added the west part out to
 * Wells St with its folded dark glass bays, and put the sloped glass roof over old and new.
 *
 * LaSalle (east), Wacker (north) and Wells (west) are street fronts. The south wall faces an alley and has a light court.
 *
 * Measured: outline and center (OpenStreetMap way 124865436, squared to 90.5 x 45.4 m); stone top 82.3 m, terrace 96.5 m, penthouse roof 101.5 m and the
 * roof slopes (2022 LiDAR); roof layout and the court's width (2025 aerial).
 * Scaled from photos of 2014 and 2016: rows and columns of windows, cornice lines, colonnades, attic, base and glass bays, to about 0.5 m.
 * Assumed: the south walls and court, the court's low roof (12.6 m), the Wells St front below the parts in the photo, doors, reveal depths, small roof parts.
 * Left out: lettering, figures in the carved panels, signs, lamps.
 * Sources and licenses: builders-building.md, which also gives the triangle and material counts.
 * Replaces OpenStreetMap way 124865436 (old and new parts are one outline there).
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east and v south from the center.
 */
export const BUILDERS_BUILDING_CENTRE = [-87.633254, 41.8865121];
export const BUILDERS_BUILDING_BBOX = [-87.633815, 41.8863, -87.632698, 41.886725];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners in metres from the center. */
const RING = [[-45.39, -22.79], [-31.56, -22.75], [20.6, -22.59], [38.33, -22.54], [44.76, -22.74], [45.01, -10.64], [45.24, 0.2], [45.75, 22.61], [-45.5, 22.68], [-45.45, 1.16], [-45.39, -22.79]];

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function buildersBuildingFootprints(origin = BUILDERS_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = BUILDERS_BUILDING_CENTRE;
  return [RING.flatMap(([u, v]) => [u + (C[0] - origin[0]) * k, v + (origin[1] - C[1]) * M_LAT])];
}

export function buildBuildersBuilding({ THREE, origin = BUILDERS_BUILDING_CENTRE } = {}) {
  /* ---------- plan and heights ---------- */
  /* Outer walls; the joint between new (west) and old (east) parts; the south light court. */
  const W = -45.4, E = 45.1, N = -22.7, S = 22.7, J0 = -18.4, J1 = -16.6, C0 = -15.3, C1 = 29.7, CV = 17.2;
  /* Stone top, terrace, penthouse roof, low roof in the court. */
  const TOP = 82.3, DECK = 96.5, PENT = 101.5, LOW = 12.6;
  /* The 13 regular rows of windows: center of the lowest one, floor height, window height. */
  const ROW0 = 18.9, FLOOR = 3.65, WIN = 2.1, BODY = ROW0 - FLOOR / 2, GRIDTOP = BODY + 12 * FLOOR, BODYTOP = BODY + 13 * FLOOR;
  /* Colonnade: floor and ceiling. */
  const COL0 = 65.2, COL1 = 75.9;

  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Fine speckle in two shades. */
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "rgba(70,62,50," + a + ")" : "rgba(255,255,255," + a + ")"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 3, 3); } };
  /* Coursed stone or panels: rows by cols blocks, each a slightly different shade, with joints and faint streaks. */
  const blocks = (base, rows, cols, vary, joint, stagger = true) => canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) { const x = (c - (stagger && r % 2 ? 0.5 : 0)) * w / cols; g.fillStyle = tone(base, (hash(r * 31 + (c % cols) * 7 + base[0]) - 0.5) * vary); g.fillRect(x, r * h / rows, w / cols + 1, h / rows + 1); g.fillStyle = joint; g.fillRect(x, r * h / rows, 2, h / rows); }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * h / rows, w, 2);
    speck(g, w, h, 1400, 0.045); for (let i = 0; i < 10; i++) { g.fillStyle = "rgba(88,76,60,0.035)"; g.fillRect(hash(i + 9) * w, 0, 10 + hash(i) * 40, h); }
  });
  /* 64 sash windows, 8 by 8: dark glass with a frame and a meeting rail, some with blinds or a lit ceiling. */
  const sash = canvas(1024, 1024, (g) => { for (let n = 0; n < 64; n++) {
    const x = (n % 8) * 128, y = Math.floor(n / 8) * 128, t = hash(n + 3) * 22, s = g.createLinearGradient(x, y, x + 40, y + 128);
    s.addColorStop(0, tone([70, 80, 88], t)); s.addColorStop(0.6, tone([44, 52, 58], t)); s.addColorStop(1, tone([56, 62, 64], t)); g.fillStyle = s; g.fillRect(x, y, 128, 128);
    if (hash(n + 40) > 0.62) { g.fillStyle = "rgba(196,190,172,0.5)"; g.fillRect(x, y, 128, 20 + hash(n + 80) * 58); }
    if (hash(n + 17) > 0.9) { g.fillStyle = "rgba(240,208,140,0.55)"; g.fillRect(x + 16, y + 20, 96, 12); }
    g.fillStyle = "#4b4a45"; g.fillRect(x, y, 128, 6); g.fillRect(x, y + 122, 128, 6); g.fillRect(x, y, 8, 128); g.fillRect(x + 120, y, 8, 128); g.fillRect(x, y + 62, 128, 5);
  } });
  /* Dark bay glass: 16 panes with a center bar; the lower half of the picture is the darker spandrel glass. */
  const bay = canvas(512, 512, (g) => { for (let n = 0; n < 16; n++) { const x = (n % 4) * 128, y = Math.floor(n / 4) * 128, low = n > 7, t = (hash(n + 5) - 0.5) * 22, s = g.createLinearGradient(x, y, x + 80, y + 128), b = low ? [58, 59, 61] : [100, 106, 114]; s.addColorStop(0, tone(b, 14 + t)); s.addColorStop(1, tone(b, t - 8)); g.fillStyle = s; g.fillRect(x, y, 128, 128); g.fillStyle = "#34373a"; g.fillRect(x + 62, y, 4, 128); g.fillRect(x, y, 128, 3); g.fillRect(x, y + 125, 128, 3); } });
  /* The sloped roof glass: 8 by 4 panes in slightly different gray-greens. */
  const slopeGlass = canvas(1024, 512, (g) => { for (let n = 0; n < 32; n++) { const x = (n % 8) * 128, y = Math.floor(n / 8) * 128; const s = g.createLinearGradient(x, y, x + 50, y + 128), t = (hash(n + 21) - 0.5) * 22; s.addColorStop(0, tone([134, 132, 120], t + 6)); s.addColorStop(1, tone([112, 111, 103], t)); g.fillStyle = s; g.fillRect(x, y, 128, 128); g.fillStyle = "rgba(168,174,160,0.75)"; g.fillRect(x, y, 128, 5); } });
  /* A carved panel: a frame, a round boss and simple leaf strokes, with no figures. */
  const carve = canvas(256, 256, (g, w) => { g.fillStyle = "#c8bfae"; g.fillRect(0, 0, w, w); speck(g, w, w, 500, 0.06); const ring = (r, a, b) => { g.lineWidth = 9; g.strokeStyle = a; g.beginPath(); g.arc(131, 132, r, 0, 7); g.stroke(); g.strokeStyle = b; g.beginPath(); g.arc(126, 126, r, 0, 7); g.stroke(); }; g.strokeStyle = "#8f8473"; g.lineWidth = 8; g.strokeRect(18, 18, 220, 220); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 11; g.strokeStyle = i % 2 ? "#978c7b" : "#ded6c6"; g.beginPath(); g.moveTo(128 + 62 * Math.cos(a), 128 + 62 * Math.sin(a)); g.lineTo(128 + 98 * Math.cos(a + 0.2), 128 + 98 * Math.sin(a + 0.2)); g.stroke(); } ring(54, "#8b806f", "#e0d8c8"); ring(24, "#8b806f", "#e0d8c8"); });
  /* The spandrel under a window in the grid: a diamond on a flat panel. */
  const spandrel = canvas(256, 256, (g, w) => { g.fillStyle = "#bdb5a6"; g.fillRect(0, 0, w, w); speck(g, w, w, 500, 0.06); g.lineWidth = 9; for (const [o, c] of [[5, "#8e8576"], [0, "#d8d0c0"]]) { g.strokeStyle = c; g.strokeRect(24 + o, 24 + o, 208, 208); g.beginPath(); g.moveTo(128 + o, 52 + o); g.lineTo(204 + o, 128 + o); g.lineTo(128 + o, 204 + o); g.lineTo(52 + o, 128 + o); g.closePath(); g.stroke(); } });
  /* A tall base window: metal bars in three columns with a dark band at the floor line. */
  const tall = canvas(256, 512, (g, w, h) => { const s = g.createLinearGradient(0, 0, 60, h); s.addColorStop(0, "#5d6462"); s.addColorStop(0.5, "#3c4244"); s.addColorStop(1, "#5c5545"); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(230,200,140,0.18)"; g.fillRect(20, 40, 210, 30); g.fillRect(20, 330, 210, 40); g.fillStyle = "#2d2e2b"; for (const x of [0, 80, 168, 246]) g.fillRect(x, 0, 10, h); for (const y of [0, 90, 190, 390, 502]) g.fillRect(0, y, w, 10); g.fillRect(0, 210, w, 62); });
  /* Roof membrane with seams and stains. */
  const roofing = canvas(512, 512, (g, w, h) => { g.fillStyle = "#c9c3b7"; g.fillRect(0, 0, w, h); speck(g, w, h, 1500, 0.07); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(110,104,90,0.06)"; g.beginPath(); g.arc(hash(i + 2) * w, hash(i + 50) * h, 20 + hash(i) * 44, 0, 7); g.fill(); } g.fillStyle = "rgba(120,116,104,0.3)"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h); });
  /* A round fan on a cooling tower. */
  const fan = canvas(256, 256, (g, w) => { const c = w / 2; g.fillStyle = "#e3e4df"; g.fillRect(0, 0, w, w); g.fillStyle = "#474f54"; g.beginPath(); g.arc(c, c, 111, 0, 7); g.fill(); g.strokeStyle = "#d3d8d8"; g.lineWidth = 13; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(c + 20 * Math.cos(a), c + 20 * Math.sin(a)); g.lineTo(c + 103 * Math.cos(a + 0.12), c + 103 * Math.sin(a + 0.12)); g.stroke(); } g.fillStyle = "#aab0b2"; g.beginPath(); g.arc(c, c, 24, 0, 7); g.fill(); });
  const mat = (map, color, roughness = 0.9, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(blocks([206, 198, 183], 8, 4, 9, "rgba(120,108,90,0.28)"), 0xffffff), trim: mat(null, 0xcfc7b8), pier: mat(blocks([211, 203, 189], 8, 1, 8, "rgba(120,108,90,0.25)", false), 0xffffff),
    panel: mat(blocks([190, 179, 167], 3, 2, 9, "rgba(92,82,74,0.55)", false), 0xffffff), panelTrim: mat(null, 0xb9aea2), brick: mat(blocks([184, 171, 148], 32, 12, 18, "rgba(120,106,84,0.25)"), 0xffffff),
    sash: mat(sash, 0xffffff, 0.5, 0.15), bay: mat(bay, 0xffffff, 0.5, 0.2), slope: mat(slopeGlass, 0xffffff, 0.5, 0.15), rib: mat(null, 0x8d948a, 0.65, 0.15), tall: mat(tall, 0xffffff, 0.5, 0.15),
    carve: mat(carve, 0xffffff), spandrel: mat(spandrel, 0xffffff), roof: mat(roofing, 0xffffff, 0.95), cap: mat(null, 0xdedfdc, 0.85), dark: mat(null, 0x3a3d3d, 0.85), unit: mat(null, 0xdcddd9, 0.8, 0.1), fan: mat(fan, 0xffffff, 0.8, 0.1), sky: mat(null, 0x7f95a4, 0.5, 0.15), low: mat(null, 0x8b8a83, 0.95),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv is optional, one per corner. */
  const face = (m, P, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...n); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { stone: [4.8, 4.8], pier: [1.2, 4.8], panel: [3, 3.65], brick: [3, 3], roof: [8, 8] };
  const tile = (m, s, y) => { const [w, h] = TILE[m] ?? [1, 1]; return [s / w, y / h]; };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  const FULL = [[0, 0], [1, 0], [1, 1], [0, 1]];
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [tile(m, s0, y0), tile(m, s1, y0), tile(m, s1, y1), tile(m, s0, y1)]); };
  /* A raised strip from depth d0 out to d1: front, top, underside and ends, less those named in skip: t(op), b(ottom), e(nds). */
  const strip = (F, m, s0, s1, y0, y1, d1, d0 = 0, skip = "", uv = null) => {
    const p = F.at; rect(F, m, s0, s1, y0, y1, d1, uv); if (!skip.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (!skip.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (!skip.includes("e")) { face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)]); face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)]); }
  };
  /* The four sides of an opening, from the wall's face (depth d0) in to depth d1. */
  const jambs = (F, m, a, b, lo, hi, d0, d1) => { const p = F.at; face(m, [p(a, lo, d0), p(a, lo, d1), p(a, hi, d1), p(a, hi, d0)]); face(m, [p(b, lo, d1), p(b, lo, d0), p(b, hi, d0), p(b, hi, d1)]); face(m, [p(a, hi, d1), p(b, hi, d1), p(b, hi, d0), p(a, hi, d0)]); if (lo > 0.01) face(m, [p(a, lo, d0), p(b, lo, d0), p(b, lo, d1), p(a, lo, d1)]); };
  /* A level rectangle seen from above, and a block with six sides, less those named in skip: e, w, n, s, t(op), b(ottom). */
  const flat = (m, u0, u1, v0, v1, y, uv) => { const q = (u, v) => tile(m, u, -v); face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? [q(u0, v1), q(u1, v1), q(u1, v0), q(u0, v0)]); };
  const cub = (m, u0, u1, v0, v1, y0, y1, skip = "b") => {
    if (!skip.includes("s")) rect(seg([u0, v1], [u1, v1]), m, 0, u1 - u0, y0, y1); if (!skip.includes("e")) rect(seg([u1, v1], [u1, v0]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("n")) rect(seg([u1, v0], [u0, v0]), m, 0, u1 - u0, y0, y1); if (!skip.includes("w")) rect(seg([u0, v0], [u0, v1]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("t")) flat(m, u0, u1, v0, v1, y1); if (!skip.includes("b")) face(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]]);
  };
  /* An upright cylinder with a top. */
  const drum = (m, top, u, v, r, y0, y1, n = 24) => { const q = (i, y, k = 1) => [u + r * k * Math.cos(i * 2 * Math.PI / n), y, v - r * k * Math.sin(i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) { face(m, [q(i, y0), q(i + 1, y0), q(i + 1, y1), q(i, y1)]); const t = (j) => [0.5 + 0.45 * Math.cos(j * 2 * Math.PI / n), 0.5 + 0.45 * Math.sin(j * 2 * Math.PI / n)]; face(top, [[u, y1, v], q(i, y1), q(i + 1, y1)], [[0.5, 0.5], t(i), t(i + 1)]); } };
  /* A ledge along a run of walls that turns their corners with clean miters, from the wall out to d metres. path lists corners left to right seen from outside. */
  const ledge = (path, m, y0, y1, d) => {
    const nor = path.slice(1).map((q, i) => { const p = path[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / L, (q[0] - p[0]) / L]; });
    const out = path.map((p, i) => { const n = [nor[i - 1], nor[i]].filter(Boolean); return [p[0] + d * n.reduce((s, q) => s + q[0], 0), p[1] + d * n.reduce((s, q) => s + q[1], 0)]; });
    const P = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i + 1 < path.length; i++) { face(m, [P(out[i], y0), P(out[i + 1], y0), P(out[i + 1], y1), P(out[i], y1)]); face(m, [P(out[i], y1), P(out[i + 1], y1), P(path[i + 1], y1), P(path[i], y1)]); face(m, [P(path[i], y0), P(path[i + 1], y0), P(out[i + 1], y0), P(out[i], y0)]); }
    const a = 0, z = path.length - 1; face(m, [P(path[a], y0), P(out[a], y0), P(out[a], y1), P(path[a], y1)]); face(m, [P(out[z], y0), P(path[z], y0), P(path[z], y1), P(out[z], y1)]);
  };

  /* One picture from the sash atlas, picked by a running count. */
  let pick = 0;
  const pane = () => { const n = Math.floor(hash(++pick + 0.3) * 64), x = (n % 8) / 8, y = 1 - (Math.floor(n / 8) + 1) / 8, w = 1 / 8; return [[x, y], [x + w, y], [x + w, y + w], [x, y + w]]; };
  /* One pane of bay glass: vision glass in the upper half of the picture, spandrel glass in the lower. */
  const bayPane = (low) => { const n = Math.floor(hash(++pick + 0.7) * 8), x = (n % 4) / 4, y = (low ? 0.25 : 0.75) - Math.floor(n / 4) * 0.25; return [[x, y], [x + 0.25, y], [x + 0.25, y + 0.25], [x, y + 0.25]]; };
  /* One band of wall from s0 to s1 and y0 to y1 with openings [left, right] between heights lo and hi, set back by depth, each with a sill. */
  const band = (F, m, s0, s1, y0, y1, holes, lo, hi, { depth = 0.3, glass = "sash", sill = "trim" } = {}) => {
    if (!holes.length) { rect(F, m, s0, s1, y0, y1); return; }
    rect(F, m, s0, s1, y0, lo); rect(F, m, s0, s1, hi, y1); let s = s0;
    for (const [a, b] of holes) { rect(F, m, s, a, lo, hi); jambs(F, sill, a, b, lo, hi, 0, -depth); rect(F, glass, a, b, lo, hi, -depth, glass === "sash" ? pane() : FULL); if (sill && lo > 0.5) strip(F, sill, a - 0.12, b + 0.12, lo - 0.18, lo, 0.1, 0, "b"); s = b; }
    rect(F, m, s, s1, lo, hi);
  };
  /* An opening of width w centered on s. */
  const hole = (s, w) => [s - w / 2, s + w / 2];

  /* ---------- the fronts of 1927 ---------- */
  /* bays pairs of windows between the end windows; p is the distance between windows; doors lists the bays with an entrance. */
  const oldFront = (F, bays, p, doors) => {
    const L = F.L, z0 = (L - 2 * bays * p) / 2, z1 = L - z0, ends = [3, L - 3], mids = Array.from({ length: 2 * bays }, (_, i) => z0 + p * (i + 0.5)), all = [ends[0], ...mids, ends[1]], bay = (i) => z0 + 2 * p * (i + 0.5);
    /* The base: tall openings between pilasters, with paired windows above. */
    band(F, "stone", 0, L, 0, 9.2, [hole(ends[0], 1.6), ...Array.from({ length: bays }, (_, i) => hole(bay(i), 3.1)), hole(ends[1], 1.6)], 0.9, 8.5, { depth: 0.6, glass: "tall" });
    for (const i of doors) { const [a, b] = hole(bay(i), 2.9); strip(F, "dark", a, b, 0, 3.4, 0.06, 0, "b"); strip(F, "trim", a - 0.25, b + 0.25, 3.4, 3.9, 0.4); for (let k = 0; k < 3; k++) rect(F, "tall", a + 0.1 + k * 0.92, a + 0.94 + k * 0.92, 0.1, 3.1, 0.12, [[0.33, 0], [0.63, 0], [0.63, 0.3], [0.33, 0.3]]); }
    band(F, "stone", 0, L, 9.2, 13, [hole(ends[0], 1.2), ...Array.from({ length: bays }, (_, i) => [hole(bay(i) - 0.85, 1.05), hole(bay(i) + 0.85, 1.05)]).flat(), hole(ends[1], 1.2)], 10.1, 12.1);
    for (let i = 0; i <= bays; i++) { const s = z0 + 2 * p * i; strip(F, "pier", s - 0.5, s + 0.5, 0, 12.2, 0.28, 0, "b"); strip(F, "trim", s - 0.62, s + 0.62, 12.2, 12.9, 0.38); strip(F, "trim", s - 0.62, s + 0.62, 0, 0.9, 0.4, 0, "b"); }
    /* The carved row between two cornices, and the attic row: a window, a panel, a window. */
    for (const [y0, y1, lo, hi] of [[13, BODY, 14.1, 16.1], [COL1, TOP, 77.35, 79.35]]) {
      band(F, "stone", 0, L, y0, y1, all.map((s) => hole(s, 1.25)), lo, hi, { sill: "trim" });
      for (let i = 0; i + 1 < all.length; i++) { const mid = (all[i] + all[i + 1]) / 2, w = Math.min(1.9, all[i + 1] - all[i] - 1.45); strip(F, "carve", mid - w / 2, mid + w / 2, lo, hi, 0.08, 0, "", FULL); }
      for (const s of [1.2, L - 1.2]) strip(F, "carve", s - 0.85, s + 0.85, lo, hi, 0.08, 0, "", FULL);
    }
    /* The end piers of the shaft: one window per floor. */
    for (const [a, b, s] of [[0, z0, ends[0]], [z1, L, ends[1]]]) for (let k = 0; k < 12; k++) band(F, "stone", a, b, BODY + k * FLOOR, BODY + (k + 1) * FLOOR, [hole(s, 1.35)], ROW0 + k * FLOOR - WIN / 2, ROW0 + k * FLOOR + WIN / 2);
    /* The grid: continuous piers, with windows and carved spandrels set back between them. */
    const half = (p - 1.4) / 2;
    for (let i = 0; i <= mids.length; i++) { const s = z0 + p * i, a = i ? s - half : s, b = i < mids.length ? s + half : s; rect(F, "pier", a, b, BODY, GRIDTOP); if (i) { const P = F.at; face("trim", [P(a, BODY, -0.35), P(a, BODY, 0), P(a, GRIDTOP, 0), P(a, GRIDTOP, -0.35)]); } if (i < mids.length) { const P = F.at; face("trim", [P(b, BODY, 0), P(b, BODY, -0.35), P(b, GRIDTOP, -0.35), P(b, GRIDTOP, 0)]); } }
    for (const s of mids) { const [a, b] = hole(s, 1.4); for (let k = 0; k <= 12; k++) { const c = ROW0 + k * FLOOR, lo = k ? c - FLOOR + WIN / 2 : BODY, hi = k < 12 ? c - WIN / 2 : GRIDTOP; strip(F, "spandrel", a, b, lo, hi, -0.12, -0.35, "e", k && k < 12 ? FULL : [[0, 0], [1, 0], [1, 0.1], [0, 0.1]]); if (k < 12) rect(F, "sash", a, b, hi, hi + WIN, -0.35, pane()); } }
    /* The single row above it. */
    band(F, "stone", 0, L, GRIDTOP, COL0, all.map((s) => hole(s, 1.35)), ROW0 + 12 * FLOOR - WIN / 2, ROW0 + 12 * FLOOR + WIN / 2);
    strip(F, "trim", z0 - 0.5, z1 + 0.5, GRIDTOP - 0.1, GRIDTOP + 0.35, 0.22);
    /* The colonnade: three windows on each end pier, and columns standing in a deep recess. */
    for (const [a, b, s] of [[0, z0, ends[0]], [z1, L, ends[1]]]) { for (const [y0, y1, c] of [[COL0, 68.7, 67], [68.7, 72.3, 70.5], [72.3, COL1, 74]]) band(F, "stone", a, b, y0, y1, [hole(s, 1.3)], c - 1, c + 1); strip(F, "carve", s - 0.65, s + 0.65, 68.25, 69.1, 0.08, 0, "", [[0.1, 0.4], [0.9, 0.4], [0.9, 0.95], [0.1, 0.95]]); }
    const D = -1.25; jambs(F, "trim", z0, z1, COL0, COL1, 0, D);
    for (let i = 0; i < bays; i++) {
      const c = bay(i), l = c - p, r = c + p;
      rect(F, "trim", l, l + 0.5, COL0, COL1, D); rect(F, "trim", r - 0.5, r, COL0, COL1, D); strip(F, "pier", c - 0.32, c + 0.32, COL0, COL1, D + 0.45, D, "tb");
      for (const [a, b] of [[l + 0.5, c - 0.32], [c + 0.32, r - 0.5]]) for (const y of [COL0, COL0 + 3.57, COL0 + 7.14]) { rect(F, "spandrel", a, b, y, y + 1, D, FULL); rect(F, "sash", a, b, y + 1, y + 3.57, D, pane()); }
    }
    /* Fluted columns read as a 16-sided shaft with a base and an Ionic capital with plain round scrolls. */
    for (let i = 1; i < bays; i++) {
      const s = z0 + 2 * p * i, [u, , v] = F.at(s, 0, -0.62); drum("trim", "trim", u, v, 0.55, COL0 + 0.45, COL1 - 0.75, 16);
      strip(F, "trim", s - 0.72, s + 0.72, COL0 + 0.05, COL0 + 0.45, 0.04, D + 0.02); strip(F, "trim", s - 0.75, s + 0.75, COL1 - 0.35, COL1 - 0.02, 0.05, D + 0.02); strip(F, "trim", s - 0.6, s + 0.6, COL1 - 0.75, COL1 - 0.35, -0.05, D + 0.02);
      for (const o of [-0.62, 0.62]) { const n = 10, q = (j, d) => F.at(s + o + 0.3 * Math.cos(j * 2 * Math.PI / n), COL1 - 0.67 + 0.3 * Math.sin(j * 2 * Math.PI / n), d); for (let j = 0; j < n; j++) { face("trim", [F.at(s + o, COL1 - 0.67, 0.08), q(j, 0.08), q(j + 1, 0.08)]); face("trim", [q(j, -1), q(j + 1, -1), q(j + 1, 0.08), q(j, 0.08)]); } }
    }
  };
  const oldPath = [[E, S], [E, N], [J1, N]];
  oldFront(seg([E, S], [E, N]), 7, 2.46, [2, 3, 4]); oldFront(seg([E, N], [J1, N]), 10, 2.54, [4, 5]);
  for (const [y0, y1, d] of [[12.9, 13.2, 0.4], [13.2, 13.55, 0.62], [16.55, 16.8, 0.22], [16.8, 17.15, 0.42], [64.2, 64.6, 0.3], [64.6, 65.05, 0.62], [75.95, 76.3, 0.18], [76.3, 76.75, 0.5], [81.95, 82.25, 0.12]]) ledge(oldPath, "trim", y0, y1, d);

  /* ---------- the west part of the 1980s ---------- */
  /* The same lines in flat panels, with folded bays of dark glass up the middle. */
  const newFront = (F, bays, p, gap) => {
    const L = F.L, z0 = (L - 2 * bays * p) / 2, z1 = L - z0, ends = [3, L - 3], mids = Array.from({ length: 2 * bays }, (_, i) => z0 + p * (i + 0.5)), all = [ends[0], ...mids, ends[1]], bay = (i) => z0 + 2 * p * (i + 0.5), opt = { sill: "panelTrim" };
    band(F, "panel", 0, L, 0, 9.2, [hole(ends[0], 1.6), ...Array.from({ length: bays }, (_, i) => hole(bay(i), 2 * p - 1.5)), hole(ends[1], 1.6)], 0.5, 8.5, { ...opt, depth: 0.6, glass: "tall" });
    band(F, "panel", 0, L, 9.2, 13, [hole(ends[0], 1.3), ...Array.from({ length: bays }, (_, i) => [hole(bay(i) - 0.8, 1.35), hole(bay(i) + 0.8, 1.35)]).flat(), hole(ends[1], 1.3)], 10.1, 12.1, opt);
    band(F, "panel", 0, L, 13, BODY, all.map((s) => hole(s, 1.3)), 14.1, 16.1, opt);
    for (const [a, b, s] of [[0, z0, ends[0]], [z1, L, ends[1]]]) {
      for (let k = 0; k < 12; k++) band(F, "panel", a, b, BODY + k * FLOOR, BODY + (k + 1) * FLOOR, [hole(s, 1.6)], ROW0 + k * FLOOR - WIN / 2, ROW0 + k * FLOOR + WIN / 2, opt);
      for (const [y0, y1, c] of [[COL0, 68.7, 67], [68.7, 72.3, 70.5], [72.3, COL1, 74]]) band(F, "panel", a, b, y0, y1, [hole(s, 1.6)], c - 1, c + 1, opt);
    }
    /* Each bay folds outward to a point; clear and dark glass alternate floor by floor. */
    rect(F, "panel", z0, z1, BODY, BODY + 0.4); rect(F, "panel", z0, z1, GRIDTOP - 0.4, GRIDTOP); const y0 = BODY + 0.4, y1 = GRIDTOP - 0.4, tip = 0.85;
    for (let i = 0; i <= bays; i++) { const s = z0 + 2 * p * i, a = i ? s - gap / 2 : s, b = i < bays ? s + gap / 2 : s; rect(F, "panel", a, b, y0, y1); }
    for (let i = 0; i < bays; i++) {
      const c = bay(i), a = c - p + gap / 2, b = c + p - gap / 2, P = F.at; face("dark", [P(a, y0, 0), P(b, y0, 0), P(c, y0, tip)]); face("dark", [P(a, y1, 0), P(c, y1, tip), P(b, y1, 0)]);
      for (let k = 0; k <= 12; k++) { const m = ROW0 + k * FLOOR, lo = k ? m - FLOOR + WIN / 2 : y0, hi = k < 12 ? m - WIN / 2 : y1; for (const [e, f, low] of [[lo, hi, true], ...(k < 12 ? [[hi, hi + WIN, false]] : [])]) { face("bay", [P(a, e, 0), P(c, e, tip), P(c, f, tip), P(a, f, 0)], bayPane(low)); face("bay", [P(c, e, tip), P(b, e, 0), P(b, f, 0), P(c, f, tip)], bayPane(low)); } }
      strip(F, "rib", c - 0.05, c + 0.05, y0, y1, tip + 0.06, tip - 0.06, "tb");
    }
    band(F, "panel", 0, L, GRIDTOP, COL0, all.map((s) => hole(s, 1.35)), ROW0 + 12 * FLOOR - WIN / 2, ROW0 + 12 * FLOOR + WIN / 2, opt);
    /* Tall dark openings answer the old colonnade, with square piers for columns. */
    { let s = z0; for (let i = 0; i < bays; i++) { const [a, b] = hole(bay(i), 2 * p - 1.2); rect(F, "panel", s, a, COL0, COL1); jambs(F, "panelTrim", a, b, COL0, COL1, 0, -0.8); for (let k = 0; k < 3; k++) { const y = COL0 + k * 3.567; for (const [e, f] of [[a, (a + b) / 2], [(a + b) / 2, b]]) { rect(F, "bay", e, f, y, y + 1.1, -0.8, bayPane(true)); rect(F, "bay", e, f, y + 1.1, y + 3.567, -0.8, bayPane(false)); } } s = b; } rect(F, "panel", s, z1, COL0, COL1); }
    band(F, "panel", 0, L, COL1, TOP, all.map((s) => hole(s, 1.35)), 77.35, 79.35, opt);
  };
  newFront(seg([J0, N], [W, N]), 4, 2.12, 0.1); newFront(seg([W, N], [W, S]), 7, 2.46, 1.1);
  for (const [y0, y1, d] of [[12.95, 13.45, 0.3], [16.7, 17.05, 0.2], [64.3, 64.6, 0.15], [64.6, 65, 0.32], [76, 76.7, 0.25]]) ledge([[J0, N], [W, N], [W, S]], "panelTrim", y0, y1, d);
  /* The recessed joint between old and new on Wacker. */
  { const v = N + 0.8; rect(seg([J1, v], [J0, v]), "panel", 0, J1 - J0, 0, TOP); rect(seg([J1, N], [J1, v]), "stone", 0, 0.8, 0, TOP); rect(seg([J0, v], [J0, N]), "panel", 0, 0.8, 0, TOP); flat("trim", J0, -17.5, v, -21.7, TOP); flat("trim", -17.5, J1, v, -21.1, TOP); }

  /* ---------- the alley side and the light court ---------- */
  /* Plain walls with single windows on every floor, from height from. */
  const CENTERS = [15.1, ...Array.from({ length: 13 }, (_, k) => ROW0 + k * FLOOR), 67, 70.5, 74, 78.3];
  const plain = (F, m, cols, from) => { rect(F, m, 0, F.L, from, 13.2); CENTERS.forEach((c, i) => band(F, m, 0, F.L, i ? (c + CENTERS[i - 1]) / 2 : 13.2, i + 1 < CENTERS.length ? (c + CENTERS[i + 1]) / 2 : TOP, cols.map((s) => hole(s, 1.35)), c - 1, c + 1, { depth: 0.22, sill: m === "panel" ? "panelTrim" : "trim" })); };
  const even = (L, n, edge) => Array.from({ length: n }, (_, i) => edge + (L - 2 * edge) * i / (n - 1));
  const SW = seg([W, S], [C0, S]), SE = seg([C1, S], [E, S]), BACK = seg([C0, CV], [C1, CV]), SIDE1 = seg([C0, S], [C0, CV]), SIDE2 = seg([C1, CV], [C1, S]), DOCK = seg([C0, S], [C1, S]);
  plain(SW, "panel", even(SW.L, 10, 2.8), 0); plain(SE, "brick", even(SE.L, 5, 2.4), 0); plain(BACK, "brick", even(BACK.L, 15, 2), LOW); plain(SIDE1, "brick", [2.8], LOW); plain(SIDE2, "brick", [2.8], LOW);
  /* The low base that closes the court: doors and louvers on the alley, a dark roof with a few units. */
  rect(DOCK, "brick", 0, DOCK.L, 0, LOW); strip(DOCK, "trim", 0, DOCK.L, LOW, LOW + 0.5, 0, -0.35, "eb"); flat("low", C0, C1, CV, S, LOW);
  for (const [F, a, b, h] of [[DOCK, 3, 7, 4.2], [DOCK, 9, 13, 4.2], [DOCK, 17, 18.2, 2.3], [DOCK, 24, 30, 3.6], [DOCK, 38, 39.2, 2.3], [SW, 5, 9, 4.2], [SW, 14, 15.2, 2.3], [SE, 6, 7.2, 2.3]]) { strip(F, "dark", a, b, 0, h, 0.06, 0, "b"); strip(F, "trim", a - 0.15, b + 0.15, h, h + 0.2, 0.12); }
  for (const u of [-8, 4, 17]) cub("unit", u, u + 3, 18.6, 20.6, LOW, LOW + 1.4);

  /* ---------- the stone top and the sloped glass ---------- */
  const GN = -21.1, GM = -21.7, GE = 43.3, GS = 21.3, GW = -44, GC = 16.7;   // foot of the glass: old north, new north, east, south, west, court
  const TN = -15.7, TM = -16.3, TE = 38.1, TS = 16.3, TW = -39, TC = 12.7, FOLD0 = -17.5, FOLD1 = -23;   // top of the glass, and the fold where old meets new
  for (const r of [[GE, E, N, S], [J1, GE, N, GN], [GW, J0, N, GM], [W, GW, N, S], [GW, C0, GS, S], [C1, GE, GS, S], [C0, C1, GC, CV]]) flat("trim", ...r, TOP);
  /* One glass slope from the line a-b at y0 up to the line c-d at y1, left to right seen from outside, with raised ribs every 1.5 m cut off at the hips. */
  const slope = (a, b, c, d, y0, y1, step = 1.5) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], along = (p) => (p[0] - a[0]) * t[0] + (p[1] - a[1]) * t[1], sc = along(c), sd = along(d), run = Math.abs(t[0] * (c[1] - a[1]) - t[1] * (c[0] - a[0])), rise = y1 - y0, H = Math.hypot(run, rise), out = [-t[1], t[0]], nn = [out[0] * rise / H, run / H, out[1] * rise / H];
    face("slope", [[a[0], y0, a[1]], [b[0], y0, b[1]], [d[0], y1, d[1]], [c[0], y1, c[1]]], [[0, 0], [L / (8 * step), 0], [sd / (8 * step), H / 7.7], [sc / (8 * step), H / 7.7]]);
    const pt = (s, f, w, e) => [a[0] + t[0] * (s + w) - out[0] * run * f + nn[0] * e, y0 + rise * f + nn[1] * e, a[1] + t[1] * (s + w) - out[1] * run * f + nn[2] * e];
    const lo = Math.min(0, sc), hi = Math.max(L, sd);
    for (let s = Math.ceil(lo / step + 0.05) * step; s < hi - 0.05; s += step) {
      let f0 = 0, f1 = 1; if (s < 0) f0 = s / sc; else if (s < sc) f1 = s / sc; if (s > L) f0 = (s - L) / (sd - L); else if (s > sd) f1 = Math.min(f1, (L - s) / (L - sd)); if (f1 - f0 < 0.03) continue;
      const q = (f, w, e) => pt(s, f, w, e), w = 0.05, e = 0.1; face("rib", [q(f0, -w, e), q(f0, w, e), q(f1, w, e), q(f1, -w, e)]); face("rib", [q(f0, -w, 0), q(f0, -w, e), q(f1, -w, e), q(f1, -w, 0)]); face("rib", [q(f0, w, e), q(f0, w, 0), q(f1, w, 0), q(f1, w, e)]);
    }
  };
  slope([GE, GS], [GE, GN], [TE, TS], [TE, TN], TOP, DECK); slope([GE, GN], [FOLD0, GN], [TE, TN], [FOLD1, TN], TOP, DECK); slope([FOLD0, GM], [GW, GM], [FOLD1, TM], [TW, TM], TOP, DECK); slope([GW, GM], [GW, GS], [TW, TM], [TW, TS], TOP, DECK);
  slope([GW, GS], [C0, GS], [TW, TS], [C0, TS], TOP, DECK); slope([C1, GS], [GE, GS], [C1, TS], [TE, TS], TOP, DECK); slope([C0, GC], [C1, GC], [C0, TC], [C1, TC], TOP, DECK);
  /* The narrow return at the fold, and the upright ends of the two south wings. */
  face("rib", [[FOLD0, TOP, GN], [FOLD0, TOP, GM], [FOLD1, DECK, TM], [FOLD1, DECK, TN]]);
  face("cap", [[C0, TOP, GS], [C0, TOP, GC], [C0, DECK, TC], [C0, DECK, TS]]); face("cap", [[C1, TOP, GC], [C1, TOP, GS], [C1, DECK, TS], [C1, DECK, TC]]);

  /* ---------- the terrace, the penthouse and its equipment ---------- */
  for (const r of [[TW, TE, TN, TC], [TW, FOLD1, TM, TN], [TW, C0, TC, TS], [C1, TE, TC, TS]]) flat("roof", ...r, DECK);
  /* A pale curb along every edge of the terrace. */
  for (const [u0, u1, v0, v1] of [[TW, TW + 0.35, TM, TS], [TE - 0.35, TE, TN, TS], [TW + 0.35, FOLD1, TM, TM + 0.35], [FOLD1, TE - 0.35, TN, TN + 0.35], [TW + 0.35, C0, TS - 0.35, TS], [C1, TE - 0.35, TS - 0.35, TS], [C0 - 0.35, C0, TC, TS - 0.35], [C1, C1 + 0.35, TC, TS - 0.35], [C0, C1, TC - 0.35, TC]]) cub("cap", u0, u1, v0, v1, DECK, DECK + 0.25);
  const a0 = -34.8, a1 = 34.2, b0 = -10.7, b1 = 11.15, u0 = -33.1, u1 = 32.5, v0 = -8.95, v1 = 9.1, w0 = -4.7, w1 = 5.5;
  slope([a1, b1], [a1, b0], [u1, v1], [u1, v0], DECK, PENT); slope([a1, b0], [a0, b0], [u1, v0], [u0, v0], DECK, PENT); slope([a0, b0], [a0, b1], [u0, v0], [u0, v1], DECK, PENT); slope([a0, b1], [a1, b1], [u0, v1], [u1, v1], DECK, PENT);
  /* Roof on both sides of an open well for the cooling towers. */
  flat("roof", u0, w0, v0, v1, PENT); flat("roof", w1, u1, v0, v1, PENT); flat("low", w0, w1, v0, v1, DECK + 0.1);
  rect(seg([w0, v1], [w0, v0]), "cap", 0, v1 - v0, DECK + 0.1, PENT); rect(seg([w1, v0], [w1, v1]), "cap", 0, v1 - v0, DECK + 0.1, PENT); rect(seg([w0, v0], [w1, v0]), "cap", 0, w1 - w0, DECK + 0.1, PENT); rect(seg([w1, v1], [w0, v1]), "cap", 0, w1 - w0, DECK + 0.1, PENT);
  for (const [a, b, c, d] of [[u0, u0 + 0.3, v0, v1], [u1 - 0.3, u1, v0, v1], [u0 + 0.3, u1 - 0.3, v0, v0 + 0.3], [u0 + 0.3, u1 - 0.3, v1 - 0.3, v1], [w0 - 0.3, w0, v0 + 0.3, v1 - 0.3], [w1, w1 + 0.3, v0 + 0.3, v1 - 0.3]]) cub("cap", a, b, c, d, PENT, PENT + 0.25, "");
  /* Four fans on two cooling towers, with louvers and side pipes. */
  for (const [c, d, fans] of [[-7.7, -0.15, [-5.6, -2.05]], [0.15, 7.85, [2.25, 5.8]]]) { cub("unit", -1.75, 4.85, c, d, DECK + 0.7, 100.6, ""); for (const F of [seg([4.85, d], [4.85, c]), seg([-1.75, c], [-1.75, d])]) for (let i = 0; i < 4; i++) strip(F, "rib", 0.3, F.L - 0.3, 97.7 + i * 0.6, 98 + i * 0.6, 0.07); for (const v of fans) { drum("unit", "fan", 1.55, v, 1.55, 100.6, 101.2, 24); for (const u of [-2.6, 4.9]) cub("unit", u, u + (u < 0 ? 0.85 : 0.5), v - 0.15, v + 0.15, 100, 100.3, ""); } }
  for (const v of [-5, 5]) cub("dark", -1.2, 4.3, v - 0.2, v + 0.2, DECK + 0.1, DECK + 0.7, "tb"); cub("dark", -4.2, -2.9, -1, 6, DECK + 0.1, 98.2);
  /* The long pale lid beside the well, eight small glass pyramids, a raised roof panel and hatches. */
  cub("unit", 5.95, 8.1, -6.65, 6.6, PENT, PENT + 0.6);
  cub("cap", 9.2, 19.5, -2.7, 2.6, PENT, PENT + 0.35);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const u = 9.4 + i * 2.48, v = -2.5 + j * 2.5, q = [[u, v + 2.38], [u + 2.38, v + 2.38], [u + 2.38, v], [u, v]].map(([x, z]) => [x, PENT + 0.42, z]), t = [u + 1.19, PENT + 1.3, v + 1.19]; for (let k = 0; k < 4; k++) face("sky", [q[k], q[(k + 1) % 4], t]); }
  cub("roof", -26, -16.4, -6.1, 6.3, PENT, PENT + 0.3); cub("cap", -16, -15.2, -0.9, -0.1, PENT, PENT + 0.45); cub("unit", -10.4, -8.7, 0.4, 1.7, PENT, PENT + 0.5); cub("cap", 25.8, 26.7, -0.1, 0.8, PENT, PENT + 0.4);
  for (const [u, v] of [[-12, 0.6], [-10.7, 3.6], [13.6, -3.8], [13.6, 3.7], [-26.3, 4.5]]) cub("dark", u, u + 0.3, v, v + 0.3, PENT, PENT + 0.7);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Builders Building, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = BUILDERS_BUILDING_CENTRE;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
