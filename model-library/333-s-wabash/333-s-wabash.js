/*
 * 333 South Wabash ("The Red"; earlier CNA Plaza, CNA Center, "Big Red"), Wabash Ave and Van Buren St, the Loop, Chicago.
 * Office tower by Graham, Anderson, Probst & White, finished in 1972; 183 m (600-601 ft), published as 44 floors.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 124865485 (the whole 333 S Wabash outline: tower, east annex, south-east canopy) and its
 * building:part ways 1268173392 to 1268173407. It does NOT replace way 147078399, 55 E Jackson (the 1962 Continental
 * Center building, once red, gray since 1999), or that building's parts 1268173408 to 1268173418, which take in the
 * low link between the two (roof 14.4 m).
 *
 * Where the numbers come from (full list in 333-s-wabash.md):
 *   - Measured, OpenStreetMap: the outline, the 1.1 m columns (7 bays on Wabash, 3 on Van Buren), the lobby's glass line.
 *   - Measured, 2022 LiDAR: parapet 183 m, roof 182.7, penthouse 187.5 and 185.9, cooling towers 184.8 in a well with its
 *     floor at 177.8, annex roof 17.95, its two big units 22.2, the canopy deck 6.5.
 *   - Measured from an open aerial photo (camera solved from the tower's corners, +-0.3 m): the 3.665 m floor pitch, every
 *     window row, the louvered floors at 61-72 m and 172-183 m. Counted in photos: 3 windows a bay west, 4 south.
 *   - Measured, Cook County's 2025 orthophoto (+-0.4 m): the roof's rails, penthouse, fans, frames and vents.
 *   - Assumed: the lobby's height (7.6 m) and doors, the annex's walls, recess depths, which blinds are drawn, planting.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level (181.06 m NAVD88).
 * It needs a DOM with <canvas>: the textures are painted in code. No logos or signs.
 */
export const WABASH_333_CENTRE = [-87.625584, 41.877403];
export const WABASH_333_BBOX = [-87.625900, 41.877078, -87.625264, 41.877722];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877403 * Math.PI / 180);
const TURN = 0.0196;                     // the street grid's turn here, radians
const NW = [-26.03, -34.32];             // the tower's north-west corner, metres from the center
/* The outline replaced (way 124865485's corners), metres from the center, x then z. */
const OUTLINE = [[-26.03, -34.32], [25.42, -35.31], [25.89, 14.89], [26.35, 34.65], [-24.53, 35.86], [-26.03, -34.32]];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function wabash333BuildingFootprints(origin = WABASH_333_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OUTLINE.flatMap(([x, z]) => [(WABASH_333_CENTRE[0] + x / M_LON - origin[0]) * k, (origin[1] - (WABASH_333_CENTRE[1] - z / M_LAT)) * M_LAT])];
}

/* The plan in the building's own frame: u east from the west face, v south from the north face. */
const W = 39.3, V = 70.2, E = 51.5;      // the tower is W x V; the annex and canopy reach E
const COL = 1.1;                         // columns are 1.1 m square
const PV = (V - COL) / 7, PU = (W - COL) / 3;   // bay spacing on Wabash and on Van Buren
const ANNEX_V = 5 * PV + COL;            // the annex's south wall
/* Heights */
const PITCH = 3.665, HEAD0 = 16.4, OPEN = 1.95;
const Y = { soffit: 7.6, l2sill: 9.9, l2head: 12.75, topBand: 171.9, cap: 182.45, parapet: 183.2, deck: 182.7, annex: 17.95, canopy: 6.5 };
/* Every row of openings, bottom to top: [sill, head, kind] */
const ROWS = [[Y.l2sill, Y.l2head, "tall"]];
for (let i = 0; i <= 42; i++) { const h = HEAD0 + i * PITCH; ROWS.push([h - OPEN, h, i < 4 ? "transom" : i >= 13 && i <= 15 ? "louver" : "clear"]); }

export function buildWabash333({ THREE, origin = WABASH_333_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A repeating texture that covers w x h metres, painted by paint(context, px). */
  const tile = (px, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = c.height = px; paint(c.getContext("2d"), px);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Horizontal louver blades: a lit red edge over a dark gap. */
  const louvers = (lit, gap) => (g, px) => { g.fillStyle = lit; g.fillRect(0, 0, px, px); g.fillStyle = gap; for (let i = 0; i < 4; i++) g.fillRect(0, (i + 0.52) * px / 4, px, px * 0.12); };
  /* Faint blotches, so big flat surfaces don't look like plastic. */
  const blotch = (base, tones, n, size) => (g, px) => {
    g.fillStyle = base; g.fillRect(0, 0, px, px); g.globalAlpha = 0.22;
    for (let i = 0; i < n; i++) { g.fillStyle = tones[i % tones.length]; g.fillRect(hash(i) * px, hash(i + 900) * px, size * (0.4 + hash(i + 40)), size * (0.4 + hash(i + 77))); }
    g.globalAlpha = 1;
  };
  const flat = (color, roughness = 0.85, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...more });
  const tex = (map, roughness = 0.9) => new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });
  const mats = {
    red: flat("#d2443a", 0.8), redPanel: flat("#c63d34", 0.85), redDeep: flat("#9a2c26", 0.9),
    louver: tex(tile(64, 1, 0.8, louvers("#ab342d", "#5e1c18"))),
    glass: flat("#171c20", 0.5), glassDim: flat("#2b3235", 0.5), blind: flat("#6b6f68", 0.7), curtain: flat("#465654", 0.65),
    lobby: flat("#39454a", 0.5), frame: flat("#22262a", 0.7, { metalness: 0.2 }), panel: flat("#6b3a35", 0.9),
    deck: tex(tile(256, 24, 24, blotch("#d8d2c1", ["#c4bca6", "#e6e1d4", "#b9b19c"], 60, 34))),
    ballast: tex(tile(256, 9, 9, blotch("#8a8b80", ["#74766c", "#9d9e92", "#686a60"], 420, 12))),
    rail: flat("#4b4a46", 0.8), white: flat("#d5d8d4", 0.75), steel: flat("#9da2a1", 0.7), dark: flat("#26292a", 0.9), wellFloor: flat("#6f716c", 0.95),
    yellow: flat("#b8983a", 0.85), paver: tex(tile(256, 6, 6, (g, px) => { blotch("#a9a59b", ["#99958b", "#b7b3a9"], 90, 30)(g, px); g.fillStyle = "#8b877e"; for (let i = 0; i < 4; i++) { g.fillRect(0, i * px / 4, px, 2); g.fillRect(i * px / 4, 0, 2, px); } })),
    grass: tex(tile(128, 4, 4, blotch("#5f7f3f", ["#4d6d33", "#73924c"], 160, 9))), leafA: flat("#4f7036", 0.95), leafB: flat("#64853f", 0.95), trunk: flat("#5b4a3a", 0.95),
  };

  /* ---------- geometry, gathered into one bin per material ---------- */
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [] }]));
  /* One triangle; it is flipped, if need be, to face the way "face" points. */
  const tri = (m, a, b, c, face) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n); if (l < 1e-9) return;
    n = n.map((q) => q / l); if (face && n[0] * face[0] + n[1] * face[1] + n[2] * face[2] < 0) { [b, c] = [c, b]; n = n.map((q) => -q); }
    const g = bins[m], up = Math.abs(n[1]) > 0.7, side = Math.abs(n[0]) > 0.7;
    for (const q of [a, b, c]) { g.p.push(...q); g.n.push(...n); g.t.push(...(up ? [q[0], q[2]] : side ? [q[2], q[1]] : [q[0], q[1]])); }
  };
  const quad = (m, a, b, c, d, face) => { tri(m, a, b, c, face); tri(m, a, c, d, face); };
  /* A flat rectangle at height y. */
  const plate = (m, u0, u1, v0, v1, y, up = true) => quad(m, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], [0, up ? 1 : -1, 0]);
  /* A box; skip names the sides left out (n, s, e, w, t, b). The bottom is drawn only when asked for. */
  const box = (m, u0, u1, y0, y1, v0, v1, { skip = "", bottom = false, top = m } = {}) => {
    if (!skip.includes("w")) quad(m, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0], [-1, 0, 0]);
    if (!skip.includes("e")) quad(m, [u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0], [1, 0, 0]);
    if (!skip.includes("n")) quad(m, [u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0], [0, 0, -1]);
    if (!skip.includes("s")) quad(m, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1], [0, 0, 1]);
    if (!skip.includes("t")) plate(top, u0, u1, v0, v1, y1);
    if (bottom) plate(m, u0, u1, v0, v1, y0, false);
  };
  /* A low wall round a rectangle, t thick, inside its edge. */
  const curb = (m, u0, u1, v0, v1, y0, y1, t) => { box(m, u0, u1, y0, y1, v0, v0 + t); box(m, u0, u1, y0, y1, v1 - t, v1); box(m, u0, u0 + t, y0, y1, v0 + t, v1 - t, { skip: "ns" }); box(m, u1 - t, u1, y0, y1, v0 + t, v1 - t, { skip: "ns" }); };
  /* A round tube or disc on a vertical axis. */
  const drum = (m, u, v, r, y0, y1, top = m, seg = 16) => {
    for (let i = 0; i < seg; i++) { const a = i / seg * 2 * Math.PI, b = (i + 1) / seg * 2 * Math.PI, A = [u + r * Math.cos(a), v + r * Math.sin(a)], B = [u + r * Math.cos(b), v + r * Math.sin(b)];
      quad(m, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); tri(top, [u, y1, v], [A[0], y1, A[1]], [B[0], y1, B[1]], [0, 1, 0]); } };

  /* ---------- the walls ---------- */
  /*
   * A wall is described along "a" (metres along it) and "d" (metres out from the column face; negative is inward).
   * Each side turns (a, y, d) into a point, and knows which way is out and which way a runs.
   */
  const SIDES = {
    w: { at: (a, y, d) => [-d, y, a], out: [-1, 0, 0], run: [0, 0, 1] }, e: { at: (a, y, d) => [W + d, y, a], out: [1, 0, 0], run: [0, 0, 1] },
    n: { at: (a, y, d) => [a, y, -d], out: [0, 0, -1], run: [1, 0, 0] }, s: { at: (a, y, d) => [a, y, V + d], out: [0, 0, 1], run: [1, 0, 0] },
    annexE: { at: (a, y, d) => [E + d, y, a], out: [1, 0, 0], run: [0, 0, 1] }, annexN: { at: (a, y, d) => [a, y, -d], out: [0, 0, -1], run: [1, 0, 0] },
    annexS: { at: (a, y, d) => [a, y, ANNEX_V + d], out: [0, 0, 1], run: [1, 0, 0] },
  };
  /* A flat panel on a wall, and a bar that stands out from depth d0 to d1; ends, over and under say which edges to draw. */
  const panel = (s, m, a0, a1, y0, y1, d) => quad(m, s.at(a0, y0, d), s.at(a1, y0, d), s.at(a1, y1, d), s.at(a0, y1, d), s.out);
  const bar = (s, m, a0, a1, y0, y1, d0, d1, { ends = false, over = false, under = false } = {}) => {
    panel(s, m, a0, a1, y0, y1, d1);
    if (ends) for (const [a, k] of [[a0, -1], [a1, 1]]) quad(m, s.at(a, y0, d0), s.at(a, y0, d1), s.at(a, y1, d1), s.at(a, y1, d0), s.run.map((q) => q * k));
    if (over) quad(m, s.at(a0, y1, d0), s.at(a1, y1, d0), s.at(a1, y1, d1), s.at(a0, y1, d1), [0, 1, 0]);
    if (under) quad(m, s.at(a0, y0, d0), s.at(a1, y0, d0), s.at(a1, y0, d1), s.at(a0, y0, d1), [0, -1, 0]);
  };
  const GLASS = -0.55, SPAN = -0.2, MULL = -0.06, LEDGE = -0.12;
  let seed = 1;
  /*
   * One bay between two columns: n windows across, the rows from y0 up to y1, the sill bands between them.
   * a0 and a1 are the columns' inner edges.
   */
  const bay = (s, a0, a1, n, rows, y0, y1) => {
    const step = (a1 - a0) / n; let below = y0;
    /* each row: the band under it, then its panes */
    for (const [sill, head, kind] of rows) {
      bar(s, "redPanel", a0, a1, below, sill - 0.45, GLASS, SPAN, { under: true });
      bar(s, "red", a0, a1, sill - 0.45, sill, GLASS, LEDGE, { over: true, under: true });
      /* each pane of glass, or louver, in the row */
      for (let i = 0; i < n; i++) { const p0 = a0 + i * step, p1 = p0 + step, r = hash(seed++);
        if (kind === "louver") { panel(s, "louver", p0, p1, sill, head, -0.35); continue; }
        if (kind === "tall") { panel(s, r < 0.7 ? "curtain" : "glassDim", p0, p1, sill, head, GLASS); continue; }
        const low = kind === "transom", drawn = low ? 0.45 : 0.24;
        if (r < drawn) panel(s, low ? "curtain" : "blind", p0, p1, sill, head, GLASS);
        else if (r < drawn + 0.12) { const cut = p0 + step * (0.35 + 0.3 * hash(seed + 5000)); panel(s, "blind", p0, cut, sill, head, GLASS); panel(s, "glass", cut, p1, sill, head, GLASS); }
        else panel(s, r < 0.62 ? "glassDim" : "glass", p0, p1, sill, head, GLASS); }
      if (kind === "transom") bar(s, "red", a0, a1, head - 0.52, head - 0.44, GLASS, -0.44, { under: true, over: true });
      below = head;
    }
    /* the band over the last row */
    bar(s, "redPanel", a0, a1, below, y1, GLASS, SPAN, { under: true, over: true });
    /* the slim uprights between windows run the bay's whole height */
    for (let i = 1; i < n; i++) bar(s, "red", a0 + i * step - 0.12, a0 + i * step + 0.12, y0, y1 + 0.01, GLASS, MULL, { ends: true });
  };
  /* The louvered crown over a bay: no bands across it, only the uprights and two faint joints. */
  const crown = (s, a0, a1, n) => { const step = (a1 - a0) / n;
    panel(s, "louver", a0, a1, Y.topBand, Y.cap, -0.35);
    for (const y of [175.4, 178.95]) bar(s, "redPanel", a0, a1, y, y + 0.14, -0.35, -0.24, { over: true, under: true });
    for (let i = 1; i < n; i++) bar(s, "red", a0 + i * step - 0.12, a0 + i * step + 0.12, Y.topBand, Y.cap, GLASS, MULL, { ends: true }); };
  const above = (y) => ROWS.filter((r) => r[0] > y);
  /* A column on a wall, from y0 to y1. */
  const pier = (s, a, y0, y1) => bar(s, "red", a, a + COL, y0, y1, GLASS - 0.55, 0, { ends: true });

  /* the long sides, 7 bays of 3 windows; the annex hides the east side's five north bays below its roof */
  for (const key of ["w", "e"]) { const s = SIDES[key];
    for (let i = 0; i < 8; i++) { pier(s, i * PV, key === "e" && i < 5 ? Y.annex : 0.1, Y.cap);
      if (i === 7) break; const a0 = i * PV + COL, a1 = (i + 1) * PV, low = key === "e" && i < 5;
      bay(s, a0, a1, 3, low ? above(18) : ROWS, low ? 17.2 : Y.soffit, Y.topBand); crown(s, a0, a1, 3); } }
  /* the short sides, 3 bays of 4 windows */
  for (const key of ["n", "s"]) { const s = SIDES[key];
    for (let i = 0; i < 4; i++) { pier(s, i * PU, 0.1, Y.cap); if (i === 3) break; bay(s, i * PU + COL, (i + 1) * PU, 4, ROWS, Y.soffit, Y.topBand); crown(s, i * PU + COL, (i + 1) * PU, 4); } }
  /* the parapet beam, flush with the columns, and its inner face */
  curb("red", 0, W, 0, V, Y.cap, Y.parapet, 0.4);

  /* ---------- street level: the arcade, the glass lobby set back behind it ---------- */
  plate("paver", 0, E, 0, V, 0.12); box("paver", 0, E, 0, 0.11, 0, V, { skip: "t" });
  plate("redDeep", 0.3, W - 0.3, 0.3, V - 0.3, Y.soffit + 0.02, false);
  const LU = 4.5, LV = 66.8, LE = W - 0.75;
  box("lobby", LU, LE, 0.45, Y.soffit, 0.62, LV, { skip: "t" }); box("frame", LU - 0.08, LE + 0.08, 0.12, 0.45, 0.56, LV + 0.08);
  box("frame", LU - 0.08, LE + 0.08, 3.1, 3.3, 0.62, LV + 0.08, { skip: "n", bottom: true });
  /* the lobby's uprights, and its doors in the middle of the Wabash and Van Buren sides */
  for (let v = 0.62 + PV / 3; v < LV - 0.3; v += PV / 3) box("frame", LU - 0.14, LU, 0.45, Y.soffit, v - 0.06, v + 0.06, { skip: "et" });
  for (let u = LU + PU / 4; u < LE - 0.3; u += PU / 4) box("frame", u - 0.06, u + 0.06, 0.45, Y.soffit, LV, LV + 0.14, { skip: "nt" });
  for (const v of [30.4, 33.2, 36.0]) { drum("lobby", LU, v + 1.1, 1.05, 0.12, 2.75, "frame", 18); drum("frame", LU, v + 1.1, 1.12, 2.75, 3.0, "frame", 18); }
  for (const u of [17.6, 20.4]) { drum("lobby", u + 1, LV, 1.05, 0.12, 2.75, "frame", 18); drum("frame", u + 1, LV, 1.12, 2.75, 3.0, "frame", 18); }

  /* ---------- the annex along the east alley: two floors of the same wall over a plain base ---------- */
  const AR = ROWS.slice(0, 2), ATOP = 17.7;
  const A = SIDES.annexE;
  for (let i = 0; i < 6; i++) { pier(A, i * PV, 0.1, ATOP); if (i === 5) break; const a0 = i * PV + COL, a1 = (i + 1) * PV;
    bay(A, a0, a1, 3, AR, Y.soffit, ATOP); panel(A, "panel", a0, a1, 0.12, Y.soffit, -0.6);
    /* service doors, assumed */
    if (i % 2) { bar(A, "frame", a0 + 1.2, a0 + 5.2, 0.12, 4.2, -0.6, -0.5, { over: true, ends: true }); } else bar(A, "frame", a0 + 3.2, a0 + 4.6, 0.12, 2.5, -0.6, -0.5, { over: true, ends: true }); }
  for (const key of ["annexN", "annexS"]) { const s = SIDES[key]; pier(s, E - COL, 0.1, ATOP); bay(s, W, E - COL, 4, AR, Y.soffit, ATOP); panel(s, "panel", W, E - COL, 0.12, Y.soffit, -0.6); }
  curb("red", W + 0.02, E, 0, ANNEX_V, ATOP, 18.35, 0.35); plate("ballast", W, E - 0.3, 0.3, ANNEX_V - 0.3, Y.annex);
  /* its two big yellow units with louvered ends, a duct, small condensers and red boxes */
  for (const u of [42.0, 46.7]) { box("yellow", u, u + 3.0, Y.annex, 22.2, 28.1, 37.6); box("steel", u + 0.1, u + 2.9, Y.annex, 21.2, 37.6, 39.8, { skip: "n" }); box("dark", u + 1.2, u + 1.8, 22.2, 22.5, 32.2, 32.8);
    for (let i = 0; i < 2; i++) plate("dark", u + 0.3 + i * 1.3, u + 1.4 + i * 1.3, 37.95, 39.5, 21.27); }
  box("steel", 40.4, 47.2, 18.2, 18.75, 41.0, 41.45, { bottom: true }); box("steel", 46.75, 47.2, 18.2, 18.75, 41.45, 45.4, { skip: "n", bottom: true });
  for (const u of [42, 45]) box("dark", u, u + 0.15, Y.annex, 18.2, 41.15, 41.3, { skip: "t" });
  for (const [u, v] of [[40.4, 45.4], [43.1, 43.0], [43.1, 45.6], [48.2, 42.9], [48.2, 45.4]]) { box("white", u, u + 2.1, Y.annex, 19.2, v, v + 1.35); for (const k of [0.62, 1.48]) drum("dark", u + k, v + 0.68, 0.38, 19.2, 19.28, "dark", 10); }
  for (const [u, v] of [[40.6, 42.4], [48.6, 38.4], [50.1, 40.2]]) box("redPanel", u, u + 0.9, Y.annex, 19.5, v, v + 1.6);

  /* ---------- the canopy over the south-east plaza, with a planted deck ---------- */
  const C0 = W + 0.03, CB = 5.0, CT = 6.95;
  curb("red", C0, E, ANNEX_V + 0.02, V, CB, CT, 0.4); plate("redDeep", C0 + 0.05, E - 0.05, ANNEX_V + 0.1, V - 0.05, CB + 0.12, false);
  /* its two columns on the alley side */
  box("red", E - COL, E, 0.1, CB, V - COL, V, { skip: "t" }); box("red", E - COL, E, 0.1, CB, 6 * PV, 6 * PV + COL, { skip: "t" });
  plate("paver", C0 + 0.3, E - 0.3, 63.2, V - 0.3, 6.62); plate("paver", C0 + 0.3, 41.1, ANNEX_V + 0.3, 63.2, 6.62); plate("grass", 41.1, E - 0.3, ANNEX_V + 0.3, 63.2, 6.7);
  box("paver", 44.6, 47.6, 6.5, 6.8, 57.4, 60.4);
  const ico = new THREE.IcosahedronGeometry(1, 1).toNonIndexed().attributes.position;
  /* a rough ball of leaves */
  const ball = (m, u, y, v, r, squash = 0.85) => { const at = (i) => { const x = ico.getX(i), q = ico.getY(i), z = ico.getZ(i), k = r * (0.85 + 0.28 * hash(Math.round(x * 50) * 3 + Math.round(q * 50) * 7 + Math.round(z * 50) * 11 + u * 5)); return [u + x * k, y + q * k * squash, v + z * k]; };
    for (let i = 0; i < ico.count; i += 3) { const p = [at(i), at(i + 1), at(i + 2)]; tri(m, ...p, [p[0][0] + p[1][0] + p[2][0] - 3 * u, p[0][1] + p[1][1] + p[2][1] - 3 * y, p[0][2] + p[1][2] + p[2][2] - 3 * v]); } };
  for (const [u, v, r] of [[42.4, 54.2, 1.25], [43.4, 55.6, 1.0], [49.6, 53.2, 1.1]]) { box("trunk", u - 0.06, u + 0.06, 6.7, 8.0, v - 0.06, v + 0.06, { skip: "t" }); ball("leafA", u, 8.2, v, r); ball("leafB", u + 0.5, 7.7, v + 0.4, r * 0.65); }
  for (let i = 0; i < 12; i++) ball(i % 3 ? "leafB" : "leafA", 41.9 + i * 0.78, 6.8, i % 2 ? 62.5 : 62.2, 0.42 + 0.14 * hash(i + 3), 0.8);

  /* ---------- the main roof ---------- */
  const D = Y.deck, WELL = [26.2, 36.9, 20.2, 66.6];
  /* the deck, in four pieces round the cooling towers' well */
  plate("deck", 0.35, W - 0.35, 0.35, WELL[2], D); plate("deck", 0.35, W - 0.35, WELL[3], V - 0.35, D); plate("deck", 0.35, WELL[0], WELL[2], WELL[3], D); plate("deck", WELL[1], W - 0.35, WELL[2], WELL[3], D);
  /* a rounded rectangle's outline, and a low rail along a path */
  const loop = (u0, u1, v0, v1, r) => { const p = []; for (const [cu, cv, a] of [[u1 - r, v0 + r, -90], [u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180]]) for (let i = 0; i <= 6; i++) { const t = (a + i * 15) * Math.PI / 180; p.push([cu + r * Math.cos(t), cv + r * Math.sin(t)]); } p.push(p[0]); return p; };
  const track = (p, w, y0, y1) => { for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], du = b[0] - a[0], dv = b[1] - a[1], l = Math.hypot(du, dv); if (l < 1e-6) continue; const n = [-dv / l * w / 2, du / l * w / 2], q = (c, k, y) => [c[0] + k * n[0], y, c[1] + k * n[1]];
    quad("rail", q(a, 1, y1), q(b, 1, y1), q(b, -1, y1), q(a, -1, y1), [0, 1, 0]); for (const k of [1, -1]) quad("rail", q(a, k, y0), q(b, k, y0), q(b, k, y1), q(a, k, y1), [n[0] * k, 0, n[1] * k]); } };
  /* the window-washing rig's two rails round the roof, and the spur to the penthouse */
  track(loop(0.95, 38.45, 0.95, V - 1.0, 2.9), 0.2, D, D + 0.32); track(loop(2.4, 37.15, 2.4, V - 2.3, 2.4), 0.2, D, D + 0.32);
  for (const u of [15.4, 17.2]) track([[u, 2.5], [u, 30]], 0.2, D, D + 0.32);
  for (let v = 5; v < 66; v += 3.7) { box("steel", 1.05, 2.3, D, D + 0.18, v - 0.07, v + 0.07, { skip: "ew" }); box("steel", 37.25, 38.35, D, D + 0.18, v - 0.07, v + 0.07, { skip: "ew" }); if (v < 29) box("steel", 15.5, 17.1, D, D + 0.18, v - 0.07, v + 0.07, { skip: "ew" }); }
  for (let u = 5; u < 36; u += 3.7) { box("steel", u - 0.07, u + 0.07, D, D + 0.18, 1.05, 2.3, { skip: "ns" }); box("steel", u - 0.07, u + 0.07, D, D + 0.18, V - 2.2, V - 1.1, { skip: "ns" }); }
  /* the penthouse, its lower south part, and the edges of their roofs */
  box("red", 13.1, 22.4, D, 187.3, 30, 44.5, { top: "deck" }); curb("red", 13.1, 22.4, 30, 44.5, 187.3, 187.55, 0.25);
  box("red", 13.6, 22.4, D, 185.7, 44.5, 49.9, { skip: "n", top: "deck" }); curb("red", 13.6, 22.4, 44.55, 49.9, 185.7, 185.95, 0.25);
  for (const v of [32, 37, 41]) box("louver", 13.0, 13.1, 183.4, 186.2, v, v + 2.4, { skip: "e", bottom: true, top: "redDeep" }); box("dark", 16, 17.1, D, 184.8, 49.9, 50.0, { skip: "n" });
  for (const [u, v] of [[19.2, 46.1], [20.4, 46.1], [18.6, 45.4]]) box("steel", u, u + 0.4, 185.7, 186.3, v, v + 0.4);
  /* the yard south of it: a red screen wall on two sides, with braces, round two chillers with ten fans each */
  box("red", 13.6, 13.85, D, 185.0, 49.9, 59.6, { skip: "n" }); box("red", 13.85, 26.1, D, 185.0, 59.35, 59.6, { skip: "w" });
  for (const v of [51.5, 53.6, 55.7, 57.8]) { quad("redPanel", [13.6, 184.6, v], [13.6, D, v], [11.9, D, v], [13.6, 184.6, v + 0.02], [0, 0, -1]); quad("redPanel", [13.6, 184.6, v + 0.12], [13.6, D, v + 0.12], [11.9, D, v + 0.12], [13.6, 184.6, v + 0.1], [0, 0, 1]); quad("redPanel", [13.6, 184.6, v], [11.9, D, v], [11.9, D, v + 0.12], [13.6, 184.6, v + 0.12], [-1, 1, 0]); }
  for (const v of [50.9, 55.0]) { box("dark", 17.5, 25.0, D, 184.0, v + 0.2, v + 3.2, { skip: "t" }); box("white", 17.3, 25.2, 184.0, 186.9, v, v + 3.4, { bottom: true }); for (let i = 0; i < 5; i++) for (const k of [0.95, 2.45]) drum("steel", 18.4 + i * 1.42, v + k, 0.56, 186.9, 187.1, "dark", 12); }
  box("steel", 14.6, 17.3, 184.2, 184.6, 54.4, 54.8, { bottom: true, skip: "e" }); box("steel", 14.6, 15.0, D, 184.2, 54.4, 54.8, { skip: "t" });
  /* the well: floor, walls seen from above, a red curb */
  const [w0, w1, w2, w3] = WELL, FL = 177.8; plate("wellFloor", w0, w1, w2, w3, FL);
  quad("louver", [w0, FL, w2], [w0, FL, w3], [w0, D, w3], [w0, D, w2], [1, 0, 0]); quad("louver", [w1, FL, w2], [w1, FL, w3], [w1, D, w3], [w1, D, w2], [-1, 0, 0]);
  quad("louver", [w0, FL, w2], [w1, FL, w2], [w1, D, w2], [w0, D, w2], [0, 0, 1]); quad("louver", [w0, FL, w3], [w1, FL, w3], [w1, D, w3], [w0, D, w3], [0, 0, -1]);
  box("red", w0 - 0.3, w0, D, 183.5, w2 - 0.3, w3 + 0.3, { skip: "" }); box("red", w1, w1 + 0.12, D, 183.5, w2 - 0.3, w3 + 0.3); box("red", w0, w1, D, 183.5, w2 - 0.3, w2, { skip: "ew" }); box("red", w0, w1, D, 183.5, w3, w3 + 0.3, { skip: "ew" });
  /* three cooling towers, two fans each */
  for (const v of [30.4, 40.5, 50.4]) { box("dark", 29.2, 35.8, FL, 179.4, v + 0.2, v + 8.4, { skip: "t" }); box("white", 28.9, 36.1, 179.4, 184.2, v, v + 8.7, { bottom: true });
    for (const y of [180.2, 181.0, 181.8, 182.6]) { box("steel", 28.8, 28.9, y, y + 0.3, v + 0.4, v + 8.3, { skip: "e", bottom: true }); }
    for (const k of [2.25, 6.45]) { drum("steel", 32.5, v + k, 1.95, 184.2, 184.75, "dark", 24); drum("white", 32.5, v + k, 0.4, 184.75, 184.95, "white", 10);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + v, p = (r, t) => [32.5 + r * Math.cos(t), 184.85, v + k + r * Math.sin(t)]; quad("white", p(0.35, a - 0.2), p(1.8, a - 0.13), p(1.8, a + 0.17), p(0.35, a + 0.2), [0, 1, 0]); } } }
  /* what stands at the well's two ends */
  box("steel", 28.4, 34.8, FL, 180.4, 23.0, 26.2); box("white", 29.6, 33.0, FL, 181.6, 27.0, 29.2); box("steel", 27.0, 28.0, FL, 180.0, 31, 58); box("white", 27.4, 31.4, FL, 180.8, 60.8, 63.4); box("steel", 32.2, 36.0, FL, 179.6, 60.8, 64.4);
  /* the antenna frame on the west side: posts, rails and white whips */
  for (let v = 18.5; v < 50.1; v += 5.25) for (const u of [4.0, 7.7, 11.4]) { box("redPanel", u - 0.06, u + 0.06, D, D + 2.6, v - 0.06, v + 0.06); box("white", u - 0.05, u + 0.05, D + 2.6, D + 4.6, v - 0.05, v + 0.05); }
  for (const u of [4.0, 7.7, 11.4]) for (const y of [1.3, 2.5]) box("redPanel", u - 0.04, u + 0.04, D + y, D + y + 0.08, 18.5, 50.0, { bottom: true });
  for (let v = 18.5; v < 50.1; v += 10.5) box("redPanel", 4.0, 11.4, D + 2.41, D + 2.49, v - 0.04, v + 0.04, { bottom: true });
  /* three exhaust stacks near the north-east corner, and drains */
  for (const v of [4.1, 7.7, 12.1]) { box("steel", 31.3, 32.4, D, D + 0.7, v - 0.55, v + 0.55); drum("dark", 31.85, v, 0.42, D + 0.7, D + 1.9, "dark", 12); }
  for (const [u, v] of [[4.2, 4.6], [13.6, 4.5], [35.4, 4], [4.2, 65.4], [10, 13], [19.5, 17.2]]) plate("rail", u - 0.25, u + 0.25, v - 0.25, v + 0.25, D + 0.07);

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "333-s-wabash";
  for (const [name, g] of Object.entries(bins)) { if (!g.p.length) continue; const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, mats[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); }
  /* the building's frame: its north-west corner, turned with the street grid */
  const x0 = (WABASH_333_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), z0 = (origin[1] - WABASH_333_CENTRE[1]) * M_LAT;
  group.position.set(x0 + NW[0], 0, z0 + NW[1]); group.rotation.y = TURN;
  return group;
}
