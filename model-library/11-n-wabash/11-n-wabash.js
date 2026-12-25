/*
 * 11-15 N Wabash Ave, Loop: Holabird & Root, 1931. A low retail building on Wabash (tenants included A. Starr Best) with a much taller
 * Commonwealth Edison substation behind it on Garland Court, in the Jewelers Row landmark district. Shown as it stands today.
 *
 *   import { buildElevenNorthWabash, ELEVEN_NORTH_WABASH_CENTRE } from "./11-n-wabash.js";
 *   scene.add(buildElevenNorthWabash({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at Wabash Ave's sidewalk.
 * Replaces OpenStreetMap way 147476140 only. It fits between 9-n-wabash (south) and shops-building (north).
 *
 * Measured: the outline (OpenStreetMap); every roof level and the plan of each part (2022 LiDAR, 2025 aerial).
 * Scaled: the Wabash front, from the City's 2002 photo squared up on the outline's width and the neighbors' heights; within about 0.4 m.
 * Assumed: the ground floor's divisions, the alley wall and its doors, plain walls on the taller parts, relief depths, small equipment.
 * Not drawn: signs, the blue awnings, floodlights, the 'L'.
 * 2,292 triangles, 20 materials. Sources, licenses and notes: 11-n-wabash.md.
 */
export const ELEVEN_NORTH_WABASH_CENTRE = [-87.625732, 41.882539];
export const ELEVEN_NORTH_WABASH_BBOX = [-87.626032, 41.882480, -87.625423, 41.882597];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(ELEVEN_NORTH_WABASH_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - ELEVEN_NORTH_WABASH_CENTRE[1]) * KZ];
// The basemap outline this model replaces (way 147476140), in meters from the center
const OSM = [[-24.66, -6.41], [-24.58, 0.02], [-24.5, 6.46], [25.54, 6.34], [25.24, -6.26], [-24.66, -6.41]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function elevenNorthWabashBuildingFootprints(origin = ELEVEN_NORTH_WABASH_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [OSM.flatMap(([x, z]) => [x + cx, z + cz])];
}
export const elevenNorthWabashSite = elevenNorthWabashBuildingFootprints;

/*
 * The model is laid out on a rectangle: d = distance east from the Wabash front (0) to Garland Court (LEN), s = distance south from the
 * Shops Building's wall (0) to 7-9 N Wabash (W). plan() stretches it onto the outline, pulled in 3 cm from the neighbors' walls.
 */
const W = 12.7, LEN = 50;
const NW = [-24.66, -6.38], SW = [-24.5, 6.43], SE = [25.54, 6.31], NE = [25.24, -6.23];
const plan = (d, s) => { const u = d / LEN, v = s / W; return [0, 1].map((i) => (1 - u) * ((1 - v) * NW[i] + v * SW[i]) + u * ((1 - v) * NE[i] + v * SE[i])); };

// ---------- roof levels, meters above the sidewalk (LiDAR) ----------
const LOW = 12.75, STEP = 16.75, HUTS = 20.35, SHAFT = 24.65, MID = 30.2, TALL = 35.45, STAIR = 39.2, HOUSE = 38.0;
// ---------- where those parts begin and end, along d ----------
const D1 = 6.2, D2 = 13.9, D3 = 15.4, D4 = 19.2, D5 = 25.2, D6 = 31.8;
const ARM = 9.6;                                                          // the south strip that links the shaft to the middle block
// ---------- the Wabash front ----------
const BAND = [2.8, 4.5], LOWER = [4.5, 7.47], UPPER = [8.83, 12.1];       // gray band over the shops; second- and third-floor windows
const COPE = 13.5, TOP = 13.8, DEEP = 0.4;
const OPEN = 2.06, COLS = [2.9, 6.35, 9.8], BARS = [0.52, 1.54];          // three window columns, each with two uprights

export function buildElevenNorthWabash({ THREE, origin = ELEVEN_NORTH_WABASH_CENTRE } = {}) {
  let seed = 1931;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** A soft-edged blotch. */
  const blot = (g, x, y, rx, ry, color, alpha) => {
    g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    q.addColorStop(0, "rgba(" + color + "," + alpha + ")"); q.addColorStop(1, "rgba(" + color + ",0)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  };
  /** The front as one picture, 13 m by 14 m: smooth cream stone, faint joints, a dirtier strip under the coping and light streaks. */
  const stoneMap = paint(512, 512, (g, w, h) => {
    const X = (s) => s / 13 * w, Y = (y) => h - y / 14 * h;
    g.fillStyle = "#ddd8cd"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(116,108,98,0.16)"; g.fillRect(0, Y(13.5), w, Y(12.85) - Y(13.5));
    g.fillStyle = "rgba(110,102,92,0.3)"; for (const y of [12.85, 12.1, 10.3, 8.4, 6.4]) g.fillRect(0, Y(y), w, 1);
    for (let i = 0; i < 40; i++) blot(g, rnd() * w, rnd() * h, 5 + rnd() * 18, 30 + rnd() * 80, i % 2 ? "250,247,240" : "116,104,90", 0.09);
  });
  /** Rows of brick with slight shades, and soft grime. */
  const bricks = (c, joint) => paint(512, 512, (g, w, h) => {
    g.fillStyle = joint; g.fillRect(0, 0, w, h); const bw = w / 10, bh = h / 32;
    for (let r = 0; r < 32; r++) for (let i = 0; i < 10; i++) { g.fillStyle = rgb(c, 0.955 + rnd() * 0.09); for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + 0.6, r * bh + 0.6, bw - 1.2, bh - 1.2); }
  });
  /** A weathered flat roof: base color, seam color, and patches; 12 m to a repeat. */
  const roofing = (c, seam, spots) => paint(512, 512, (g, w, h) => {
    g.fillStyle = rgb(c); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) blot(g, rnd() * w, rnd() * h, 10 + rnd() * 50, 10 + rnd() * 50, i % 2 ? "255,252,244" : "84,78,68", spots);
    g.fillStyle = seam; for (let i = 0; i < 6; i++) g.fillRect(0, i * h / 6, w, 1.5);
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    stone: mat("cream stone front", 0xffffff, 0.92, stoneMap), trim: mat("cream stone edges and flutes", 0xd3cdc1, 0.92), cope: mat("gray-brown metal coping", 0x84796c, 0.75, null, 0.1),
    brick: mat("tan brick", 0xffffff, 0.95, bricks([174, 156, 131], "#a08d73")), dim: mat("darker weathered brick", 0xffffff, 0.95, bricks([128, 118, 104], "#766b5c")), cap: mat("wall caps", 0xc6c1b5, 0.95),
    frame: mat("dark window frames", 0x3a4148, 0.7), bar: mat("gray metal window bars", 0x9aa0a3, 0.65, null, 0.15), glass: mat("window glass", 0x566470, 0.5, null, 0.1), blind: mat("glass with blinds", 0x8c9294, 0.6),
    span: mat("gray metal spandrels", 0xb9b9b4, 0.75, null, 0.1), panel: mat("gray shopfront band", 0x95989a, 0.75, null, 0.1), show: mat("shop windows", 0x69767a, 0.5, null, 0.1), entry: mat("dark entrances", 0x232528, 0.7),
    pale: mat("pale roof membrane", 0xffffff, 0.97, roofing([216, 214, 205], "rgba(120,116,106,0.3)", 0.1)), tan: mat("tan gravel roof", 0xffffff, 0.97, roofing([158, 149, 130], "rgba(84,78,66,0.35)", 0.13)),
    slate: mat("blue-gray roofs", 0x8d979e, 0.97), unit: mat("roof equipment", 0xc3c5c1, 0.75, null, 0.1), dark: mat("vents, louvers and fans", 0x3d4040, 0.9), steel: mat("steel doors and pipes", 0x6b6c69, 0.8, null, 0.1),
  };
  const TILE = new Map([[M.stone, [13, 14]], [M.brick, [2.4, 2.4]], [M.dim, [2.4, 2.4]], [M.pale, [12, 12]], [M.tan, [12, 12]]]);   // meters for each repeat
  const bins = new Map();                                   // positions and texture coordinates for each material

  // ======== parts, in (d, y, s) ========
  /** A flat face with 3 or 4 corners, turned to face "out"; the texture is laid on in meters. */
  const face = (m, p, out) => {
    const a = [0, 1, 2].map((i) => p[1][i] - p[0][i]), b = [0, 1, 2].map((i) => p[2][i] - p[0][i]);
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    const o = p.length === 3 ? (flip ? [0, 2, 1] : [0, 1, 2]) : (flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const bin = bins.get(m), [tu, tv] = TILE.get(m) || [4, 4], up = Math.abs(n[1]) > Math.max(Math.abs(n[0]), Math.abs(n[2])), ew = Math.abs(n[0]) > Math.abs(n[2]);
    for (const i of o) { const [d, y, s] = p[i], [x, z] = plan(d, s); bin.p.push(x, y, z); bin.t.push((up || !ew ? d : s) / tu, (up ? s : y) / tv); }
  };
  /** An upright box; "skip" names faces to leave out: w, e, n, s, b, t. */
  const box = (m, d0, d1, y0, y1, s0, s1, skip = "") => {
    const has = (f) => !skip.includes(f);
    if (has("w")) face(m, [[d0, y0, s0], [d0, y0, s1], [d0, y1, s1], [d0, y1, s0]], [-1, 0, 0]);
    if (has("e")) face(m, [[d1, y0, s0], [d1, y0, s1], [d1, y1, s1], [d1, y1, s0]], [1, 0, 0]);
    if (has("n")) face(m, [[d0, y0, s0], [d1, y0, s0], [d1, y1, s0], [d0, y1, s0]], [0, 0, -1]);
    if (has("s")) face(m, [[d0, y0, s1], [d1, y0, s1], [d1, y1, s1], [d0, y1, s1]], [0, 0, 1]);
    if (has("t")) face(m, [[d0, y1, s0], [d1, y1, s0], [d1, y1, s1], [d0, y1, s1]], [0, 1, 0]);
    if (has("b")) face(m, [[d0, y0, s0], [d1, y0, s0], [d1, y0, s1], [d0, y0, s1]], [0, -1, 0]);
  };
  /** An upright round post or drum. */
  const post = (m, d, s, y0, y1, r, n = 10, cap = m) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, at = (t, y) => [d + Math.cos(t) * r, y, s + Math.sin(t) * r];
      face(m, [at(a, y0), at(b, y0), at(b, y1), at(a, y1)], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]);
      face(cap, [[d, y1, s], at(a, y1), at(b, y1)], [0, 1, 0]);
    }
  };
  /** A box on the Wabash front: s0 to s1 along it, standing from o0 to o1 out from the wall's face; the back is never drawn. */
  const front = (m, s0, s1, y0, y1, o0, o1, skip = "") => box(m, -o1, -o0, y0, y1, s0, s1, "e" + skip);
  /** Only the street face of such a box. */
  const pane = (m, s0, s1, y0, y1, o) => { if (s1 - s0 > 0.001 && y1 - y0 > 0.001) front(m, s0, s1, y0, y1, o - 0.1, o, "nsbt"); };
  /** A level roof. */
  const flat = (m, d0, d1, s0, s1, y) => face(m, [[d0, y, s0], [d1, y, s0], [d1, y, s1], [d0, y, s1]], [0, 1, 0]);
  /** One wall of brick, on the plane at d or s, facing w, e, n or s. */
  const across = (m, d, s0, s1, y0, y1, out) => face(m, [[d, y0, s0], [d, y0, s1], [d, y1, s1], [d, y1, s0]], [out === "w" ? -1 : 1, 0, 0]);
  const along = (m, s, d0, d1, y0, y1, out) => face(m, [[d0, y0, s], [d1, y0, s], [d1, y1, s], [d0, y1, s]], [0, 0, out === "n" ? -1 : 1]);

  // ======== the Wabash front ========
  const edges = COLS.map((c) => [c - OPEN / 2, c + OPEN / 2]);
  // stone: piers between the window columns, then the plain wall above them
  { let a = 0; for (const [l, r] of [...edges, [W, 0]]) { pane(M.stone, a, l, BAND[1], UPPER[1], 0); a = r; } }
  pane(M.stone, 0, W, UPPER[1], COPE, 0);
  const BACK = -0.24;
  // each column is one tall recess: window, metal spandrel, window
  for (const [a, b] of edges) {
    box(M.trim, 0, -BACK, BAND[1], UPPER[1], a - 0.001, a, "wentb"); box(M.trim, 0, -BACK, BAND[1], UPPER[1], b, b + 0.001, "wesbt");
    face(M.trim, [[0, UPPER[1], a], [-BACK, UPPER[1], a], [-BACK, UPPER[1], b], [0, UPPER[1], b]], [0, -1, 0]);
    pane(M.frame, a, b, BAND[1], UPPER[1], BACK);
    const lights = [[a + 0.06, a + BARS[0] - 0.05], [a + BARS[0] + 0.05, a + BARS[1] - 0.05], [a + BARS[1] + 0.05, b - 0.06]];
    // on each floor: a tall lower pane and a short upper one in all three lights
    for (const [y0, y1, bar] of [[LOWER[0], LOWER[1], 6.8], [UPPER[0], UPPER[1], 11.4]]) {
      for (const [l, r] of lights) { const k = rnd(); pane(k < 0.35 ? M.blind : M.glass, l, r, y0 + 0.08, bar - 0.05, BACK + 0.05); pane(k < 0.35 ? M.blind : M.glass, l, r, bar + 0.05, y1 - 0.06, BACK + 0.05); }
      front(M.bar, a, b, bar - 0.035, bar + 0.035, BACK, BACK + 0.09, "ns");
    }
    for (const [l, r] of lights) pane(M.span, l - 0.05, r + 0.05, LOWER[1], UPPER[0], BACK + 0.08);
    front(M.bar, a, b, UPPER[0] - 0.06, UPPER[0] + 0.04, BACK, BACK + 0.16, "ns"); front(M.bar, a, b, LOWER[1] - 0.04, LOWER[1] + 0.05, BACK, BACK + 0.13, "ns");
    for (const p of BARS) front(M.bar, a + p - 0.04, a + p + 0.04, BAND[1], UPPER[1], BACK, BACK + 0.2, "bt");
    // the small dark square in the middle of the spandrel
    const c = a + (BARS[0] + BARS[1]) / 2; front(M.bar, c - 0.2, c + 0.2, 7.86, 8.46, BACK + 0.08, BACK + 0.13); pane(M.dark, c - 0.13, c + 0.13, 7.93, 8.39, BACK + 0.18);
  }
  // shallow flutes on the two middle piers
  for (const c of [(COLS[0] + COLS[1]) / 2, (COLS[1] + COLS[2]) / 2]) for (let i = -2; i <= 2; i++) front(M.trim, c + i * 0.17 - 0.055, c + i * 0.17 + 0.055, BAND[1], UPPER[1], 0, 0.05, "b");
  // the coping: two metal steps; the downspout in the seam beside 7-9 N Wabash
  front(M.cope, 0, W, COPE, COPE + 0.12, 0, 0.12, "nst"); front(M.cope, 0, W, COPE + 0.12, TOP, -DEEP, 0.2, "ns"); across(M.cope, DEEP, 0, W, COPE + 0.12, TOP, "e");
  across(M.brick, DEEP, 0, W, LOW, COPE + 0.12, "e"); front(M.steel, 12.5, 12.62, BAND[1], COPE, 0, 0.1, "bt");

  // ======== the ground floor ========
  front(M.panel, 0, W, BAND[0], BAND[1], -0.05, 0.08, "ns"); front(M.bar, 0, W, BAND[1], BAND[1] + 0.07, 0, 0.13, "ns");
  for (const s of [2.55, 5.05, 7.6, 10.1]) pane(M.dark, s - 0.012, s + 0.012, BAND[0] + 0.02, BAND[1] - 0.02, 0.11);
  face(M.panel, [[0, BAND[0], 0], [1.6, BAND[0], 0], [1.6, BAND[0], W], [0, BAND[0], W]], [0, -1, 0]);
  /*
   * From north to south: shop windows, a recessed door, more shop windows, and the wide dark entrance beside 7-9 N Wabash. The 2002 and
   * 2020 photos show the two ends; the middle is assumed.
   */
  for (const [a, b, skip] of [[0, 0.35, "n"], [4.0, 4.3, ""], [5.9, 6.2, ""], [9.75, 10.05, ""], [12.25, W, "s"]]) box(M.panel, -0.03, 1.6, 0, BAND[0], a, b, "ebt" + skip);
  for (const [a, b, n] of [[0.35, 4.0, 2], [6.2, 9.75, 2]]) {
    front(M.trim, a, b, 0, 0.5, -0.4, -0.02, "nsb"); pane(M.show, a, b, 0.5, BAND[0], -0.2);
    for (let i = 0; i <= n; i++) { const p = a + 0.04 + i * (b - a - 0.08) / n; front(M.bar, p - 0.04, p + 0.04, 0.5, BAND[0], -0.2, -0.08, "bt"); } front(M.bar, a, b, 2.25, 2.33, -0.2, -0.1, "ns");
  }
  for (const [a, b] of [[4.3, 5.9], [10.05, 12.25]]) {
    pane(M.entry, a, b, 0, BAND[0], -1.55); flat(M.trim, 0, 1.55, a, b, 0.02); const w = (b - a - 0.2) / 2;
    for (let i = 0; i < 2; i++) pane(M.show, a + 0.1 + i * w + 0.07, a + 0.1 + (i + 1) * w - 0.07, 0.2, 2.3, -1.49);
  }

  // ======== the walls, part by part ========
  // up to the lowest roof the building fills the whole lot
  along(M.brick, 0, 0, LEN, 0, LOW, "n"); along(M.brick, W, 0, LEN, 0, LOW, "s"); along(M.brick, 0, 0, DEEP, LOW, TOP, "n"); along(M.brick, W, 0, DEEP, LOW, TOP, "s");
  // the step behind the front
  across(M.brick, D1, 0, W, LOW, STEP, "w"); across(M.brick, D2, 0, W, LOW, STEP, "e"); along(M.brick, 0, D1, D2, LOW, STEP, "n"); along(M.brick, W, D1, D2, LOW, STEP, "s");
  // two joined huts at the south wall, then the shaft
  const HUT = [12.6, 7.7];
  across(M.dim, HUT[0], HUT[1], W, STEP, HUTS, "w"); across(M.dim, D3, HUT[1], ARM, LOW, HUTS, "e"); along(M.dim, HUT[1], HUT[0], D3, LOW, HUTS, "n"); along(M.dim, W, HUT[0], D2, STEP, HUTS, "s"); along(M.dim, W, D2, D3, LOW, HUTS, "s");
  across(M.dim, D3, ARM, W, HUTS, SHAFT, "w"); along(M.dim, ARM, D3, D4, LOW, SHAFT, "n"); along(M.dim, W, D3, D4, LOW, SHAFT, "s");
  // the middle block with its arm along the south wall, L-shaped round the light court
  across(M.dim, D4, ARM, W, SHAFT, MID, "w"); along(M.brick, ARM, D4, D5, LOW, MID, "n"); across(M.brick, D5, 0, ARM, LOW, MID, "w"); along(M.brick, 0, D5, D6, LOW, MID, "n"); along(M.brick, W, D4, D6, LOW, MID, "s");
  // the tall substation block on Garland Court
  across(M.brick, D6, 0, W, MID, TALL, "w"); along(M.brick, 0, D6, LEN, LOW, TALL, "n"); along(M.brick, W, D6, LEN, LOW, TALL, "s"); across(M.brick, LEN, 0, W, 0, TALL, "e");
  // the stair tower in its northeast corner and the elevator house by the south wall
  across(M.brick, 44, 0, 2.5, TALL, STAIR, "w"); along(M.brick, 2.5, 44, LEN, TALL, STAIR, "s"); along(M.brick, 0, 44, LEN, TALL, STAIR, "n"); across(M.brick, LEN, 0, 2.5, TALL, STAIR, "e"); flat(M.pale, 44, LEN, 0, 2.5, STAIR);
  box(M.brick, 40.2, 45.2, TALL, HOUSE, 7.9, 12.3, "bt"); flat(M.pale, 40.2, 45.2, 7.9, 12.3, HOUSE);
  // doors on Garland Court (assumed)
  for (const [a, b, h] of [[1.2, 4.8, 4.0], [6.0, 7.1, 2.3], [8.2, 11.6, 4.0]]) { box(M.steel, LEN, LEN + 0.06, 0, h, a, b, "wb"); box(M.cap, LEN, LEN + 0.12, h, h + 0.25, a - 0.15, b + 0.15, "w"); }
  box(M.cap, LEN, LEN + 0.08, 5.4, 5.65, 0, W, "wns");

  // ======== roofs and their edges ========
  flat(M.tan, DEEP, D1, 0, W, LOW); flat(M.tan, D1, D2, 0, W, STEP); flat(M.tan, D2, D5, 0, ARM, LOW + 0.05);
  flat(M.slate, HUT[0], D3, HUT[1], W, HUTS); flat(M.slate, D3, D4, ARM, W, SHAFT); flat(M.pale, D4, D5, ARM, W, MID); flat(M.pale, D5, D6, 0, W, MID); flat(M.pale, D6, LEN, 0, W, TALL);
  /** A low parapet: brick with a pale cap, its outer face carried up from the wall below. */
  const rim = (d0, d1, s0, s1, y, h, m = M.brick) => { box(m, d0, d1, y, y + h, s0, s1, "bt"); box(M.cap, d0, d1, y + h, y + h + 0.09, s0, s1, "b"); };
  rim(D1, D1 + 0.28, 0, W, STEP, 0.18); rim(D1 + 0.28, HUT[0], W - 0.25, W, STEP, 0.3); rim(D4, D4 + 0.25, ARM, W, MID, 0.3, M.dim); rim(D4 + 0.25, D5 + 0.25, ARM, ARM + 0.25, MID, 0.55); rim(D5, D5 + 0.25, 0, ARM, MID, 0.4);
  rim(D4 + 0.25, D6, W - 0.25, W, MID, 0.5); rim(D5 + 0.25, D6, 0, 0.25, MID, 0.35);
  rim(D6, D6 + 0.35, 0, W, TALL, 0.7); rim(D6 + 0.35, LEN, W - 0.3, W, TALL, 0.7); rim(D6 + 0.35, 44, 0, 0.25, TALL, 0.12); rim(LEN - 0.25, LEN, 2.5, W - 0.3, TALL, 0.12);
  for (const [d0, d1, s0, s1] of [[44, 44.25, 0, 2.5], [LEN - 0.25, LEN, 0, 2.5], [44.25, LEN - 0.25, 0, 0.25], [44.25, LEN - 0.25, 2.25, 2.5]]) box(M.cap, d0, d1, STAIR, STAIR + 0.15, s0, s1, "b");
  for (const [d0, d1, s0, s1] of [[40.2, 40.4, 7.9, 12.3], [45, 45.2, 7.9, 12.3], [40.4, 45, 7.9, 8.1], [40.4, 45, 12.1, 12.3]]) box(M.cap, d0, d1, HOUSE, HOUSE + 0.15, s0, s1, "b");
  box(M.steel, 44 - 0.06, 44, TALL, TALL + 2.1, 0.8, 1.8, "eb"); box(M.steel, 41.6, 42.6, TALL, TALL + 2.1, 7.84, 7.9, "sb"); box(M.dark, 45.2, 45.26, 36.4, 37.4, 9.2, 11.0, "w");

  // the chimney by the Shops Building's wall
  box(M.dim, 18, 19.5, LOW + 0.05, 33.7, 0.06, 1.45, "bt"); box(M.cap, 17.92, 19.58, 33.7, 33.9, 0.02, 1.53, ""); box(M.dark, 18.4, 19.1, 33.9, 33.95, 0.45, 1.05, "b");
  // the light court: a long low skylight, a curb, and ducts along the arm
  box(M.cap, 21.5, 24.2, LOW + 0.05, 13.2, 2.4, 8.1, "bt"); box(M.glass, 21.6, 24.1, 13.2, 13.32, 2.5, 8.0, "b"); flat(M.cap, 21.5, 24.2, 2.4, 8.1, 13.2);
  for (let i = 0; i <= 7; i++) box(M.bar, 21.6, 24.1, 13.32, 13.38, 2.5 + i * 0.775, 2.56 + i * 0.775, "b");
  box(M.cap, 18.75, 18.95, LOW + 0.05, 13.3, 1.5, 7.9, "b"); box(M.unit, 16.4, 19.6, 13.1, 15.5, 8.1, 9.3); box(M.steel, 16.8, 19.2, LOW + 0.05, 13.1, 8.3, 9.1, "bt"); box(M.unit, 22.5, 24.0, 13.45, 15.6, 8.3, 9.2); box(M.steel, 22.7, 23.8, LOW + 0.05, 13.45, 8.4, 9.1, "bt");
  /** A cooling unit on two rails, with fans on top. */
  const unit = (d0, d1, s0, s1, base, top, fans = 1) => {
    for (const d of [d0 + 0.15, d1 - 0.3]) box(M.steel, d, d + 0.15, base, base + 0.2, s0 + 0.05, s1 - 0.05, "bt"); box(M.unit, d0, d1, base + 0.2, top, s0, s1);
    for (let i = 0; i < fans; i++) { const s = s0 + (i + 0.5) * (s1 - s0) / fans, r = Math.min(d1 - d0, (s1 - s0) / fans) * 0.38; post(M.steel, (d0 + d1) / 2, s, top, top + 0.1, r, 14, M.dark); }
  };
  // two units on the front roof, seen in the aerial, and a small box behind them
  unit(1.7, 3.6, 1.1, 3.7, LOW, 14.2, 2); unit(4.2, 5.6, 1.1, 3.7, LOW, 14.2, 2); box(M.unit, 4.7, 5.9, LOW, 14.95, 4.1, 4.7, "b");
  // round vents, at the discs and dots in the aerial
  for (const [d, s, r, y] of [[35.3, 5.3, 0.6, TALL], [38.6, 5.2, 0.55, TALL], [37.6, 5.8, 0.3, TALL], [41.2, 5.4, 0.35, TALL], [43.6, 5.4, 0.3, TALL], [27.6, 4.6, 0.16, MID], [28.8, 7.0, 0.16, MID], [22, 11.1, 0.16, MID], [17, 11, 0.2, SHAFT], [18.2, 11.6, 0.2, SHAFT], [8.4, 3.2, 0.14, STEP], [9.6, 3.2, 0.14, STEP], [11.2, 9.4, 0.14, STEP]]) {
    post(M.steel, d, s, y, y + 0.35, r * 0.7, 10); post(M.unit, d, s, y + 0.35, y + 0.5, r, 14);
  }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "11-n-wabash";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
