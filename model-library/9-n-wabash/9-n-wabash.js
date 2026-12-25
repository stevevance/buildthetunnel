/*
 * Von Lengerke & Antoine Building, 7-9 N Wabash Ave, Loop: Mundie, Jensen, Bourke & Havens, 1941, for the sporting goods store. Six
 * stories, now jewelers' shops and offices. The last building put up in the Jewelers Row landmark district.
 *
 *   import { buildNineNorthWabash, NINE_NORTH_WABASH_CENTRE } from "./9-n-wabash.js";
 *   scene.add(buildNineNorthWabash({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at Wabash Ave's sidewalk.
 * Replaces OpenStreetMap way 147476136 only. The Kesner Building (5-n-wabash) shares its south wall line.
 *
 * Measured: the outline (OpenStreetMap); the roof, penthouse, stair house and equipment heights (2022 LiDAR); their places (LiDAR, 2025 aerial).
 * Scaled: the Wabash front, from the City's 2002 photo squared up on the outline's width and on two LiDAR heights; within about 0.4 m.
 * Assumed: the southern half of the ground floor, the alley wall, relief depths, blinds, stains' exact places, small vents.
 * Not drawn: signs, awnings, the flagpole bracket, the old billboard over the second floor, the 'L'.
 * 1,666 triangles, 17 materials. Sources, licenses and notes: 9-n-wabash.md.
 */
export const NINE_NORTH_WABASH_CENTRE = [-87.625726, 41.882419];
export const NINE_NORTH_WABASH_BBOX = [-87.626031, 41.882354, -87.625420, 41.882483];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(NINE_NORTH_WABASH_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - NINE_NORTH_WABASH_CENTRE[1]) * KZ];
// The basemap outline this model replaces (way 147476136), in meters from the center
const OSM = [[-25.0, -6.86], [-25.01, 0.1], [-25.01, 7.07], [25.16, 6.68], [25.04, -6.98], [-25.0, -6.86]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function nineNorthWabashBuildingFootprints(origin = NINE_NORTH_WABASH_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [OSM.flatMap(([x, z]) => [x + cx, z + cz])];
}
export const nineNorthWabashSite = nineNorthWabashBuildingFootprints;

/*
 * The model is laid out on a rectangle: d = distance east from the Wabash front (0) to Garland Court (LEN), s = distance south from the
 * north party wall (0) to the Kesner Building (W). plan() stretches it onto the outline, pulled in 3 cm from the neighbors' walls.
 */
const W = 13.9, LEN = 50.1;
const NW = [-25.0, -6.83], SW = [-25.01, 7.05], SE = [25.16, 6.66], NE = [25.04, -6.95];
const plan = (d, s) => { const u = d / LEN, v = s / W; return [0, 1].map((i) => (1 - u) * ((1 - v) * NW[i] + v * SW[i]) + u * ((1 - v) * NE[i] + v * SE[i])); };

// ---------- heights, meters above the sidewalk ----------
const ROOF = 24.55, SIDE = 25.2, TOP = 27.3;                              // roof, north parapet, raised front parapet
const LEDGE = 9.75, HEAD = 23.7;                                          // the recessed window field on floors 3 to 6
const ROWS = [[9.86, 12.3], [14.1, 16.2], [17.85, 19.95], [21.55, HEAD]]; // sills and heads, floors 3 to 6
const SECOND = [5.62, 8.1], PANEL = [3.5, 4.4];                           // second-floor windows; gray band over the shops
// ---------- the five window columns ----------
const WIN = 1.13, COLS = Array.from({ length: 5 }, (_, i) => 6.95 + (i - 2) * 1.93);
const FIELD = [2.2, W - 2.2], RAISED = [1.02, W - 1.02];                  // the recessed field and the raised parapet, along the front

export function buildNineNorthWabash({ THREE, origin = NINE_NORTH_WABASH_CENTRE } = {}) {
  let seed = 1941;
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
  /*
   * The whole Wabash front as one picture, 14 m wide and 28 m high: big slabs of pinkish limestone with thin joints, brown stains
   * near the top and pale streaks below the windows.
   */
  const stoneMap = paint(512, 1024, (g, w, h) => {
    const X = (s) => s / 14 * w, Y = (y) => h - y / 28 * h;
    g.fillStyle = "#d0bfb3"; g.fillRect(0, 0, w, h);
    const xs = [0, 1.02, ...Array.from({ length: 6 }, (_, i) => 6.95 + (i - 2.5) * 1.93), 12.88, 14];
    for (let y = 28.7 - 1.25 * 23, r = 0; y < 28; y += 1.25, r++) for (let i = 0; i < xs.length - 1; i++) { g.fillStyle = rgb([226, 201, 191], 0.975 + rnd() * 0.05); g.fillRect(X(xs[i]), Y(y + 1.25), X(xs[i + 1]) - X(xs[i]), Y(y) - Y(y + 1.25)); }
    g.fillStyle = "rgba(120,92,80,0.26)"; for (let y = 28.7 - 1.25 * 23; y < 28; y += 1.25) g.fillRect(0, Y(y), w, 1);
    g.fillStyle = "rgba(120,92,80,0.13)"; for (const s of xs) g.fillRect(X(s), 0, 1, h);
    for (const [s, y, a, b] of [[2.6, 26.8, 1.0, 0.4], [6.6, 26.9, 1.3, 0.35], [10.2, 26.7, 0.9, 0.5], [12.3, 25.6, 0.5, 1.1], [11.4, 24.8, 0.5, 0.7], [0.6, 24.6, 0.5, 1.0], [13.4, 24.6, 0.4, 0.9], [7.4, 24.6, 0.6, 0.5]]) blot(g, X(s), Y(y), X(a), h - Y(b), "156,112,80", 0.24);
    for (let i = 0; i < 46; i++) blot(g, rnd() * w, rnd() * h, 6 + rnd() * 26, 30 + rnd() * 90, i % 2 ? "240,228,222" : "120,96,84", 0.1);
    blot(g, X(7), Y(0), w * 0.7, X(4), "70,60,54", 0.22);
  });
  /** Rows of brick with slight shades, and soft grime. */
  const brickMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#a7937a"; g.fillRect(0, 0, w, h); const bw = w / 10, bh = h / 32;
    for (let r = 0; r < 32; r++) for (let i = 0; i < 10; i++) { g.fillStyle = rgb([176, 153, 124], 0.965 + rnd() * 0.07); for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + 0.6, r * bh + 0.6, bw - 1.2, bh - 1.2); }
  });
  /** The roof as one picture, 50 m by 14 m: old gray membrane with patches, worn spots and seams. */
  const roofMap = paint(1024, 512, (g, w, h) => {
    const X = (d) => d / LEN * w, Y = (s) => h - s / W * h;
    g.fillStyle = "#8b8e8c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) blot(g, rnd() * w, rnd() * h, 6 + rnd() * 40, 6 + rnd() * 40, ["206,210,208", "66,70,70", "120,108,92"][i % 3], 0.16);
    for (let i = 0; i < 26; i++) blot(g, X(5 + rnd() * 17), Y(6.6 + rnd() * 1.4), 14, 8, "118,96,70", 0.3);   // a brownish line of wear
    g.fillStyle = "rgba(60,64,64,0.22)"; for (let s = 1; s < W; s += 1) g.fillRect(0, Y(s), w, 1);
    g.fillStyle = "rgba(48,52,52,0.4)"; for (const d of [34.7, 39.3]) g.fillRect(X(d), Y(7), 2, h - Y(7)); g.fillRect(X(33), Y(8.2), X(12), 7);
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    stone: mat("pinkish limestone front", 0xffffff, 0.92, stoneMap), trim: mat("limestone ledges and window reveals", 0xcab3a8, 0.92), cope: mat("stained coping", 0xb09c84, 0.95),
    brick: mat("tan side brick", 0xffffff, 0.95, brickMap), cap: mat("wall caps", 0xc2bcaf, 0.95), sash: mat("dark window frames", 0x33363a, 0.7), glass: mat("window glass", 0x505b63, 0.5, null, 0.1), blind: mat("glass with blinds", 0xa3a297, 0.6),
    panel: mat("gray shopfront panels", 0x9a9c9b, 0.75, null, 0.1), alu: mat("aluminum shopfront bars", 0xd2d3cf, 0.6, null, 0.15), show: mat("shop windows", 0x69767a, 0.5, null, 0.1), entry: mat("dark entrances", 0x24262a, 0.7),
    roof: mat("old gray roof membrane", 0xffffff, 0.97, roofMap), upper: mat("small gray roofs", 0x8f928f, 0.97), unit: mat("roof equipment", 0xb9bdbb, 0.75, null, 0.1), dark: mat("vents, louvers and fans", 0x3d4040, 0.9), steel: mat("steel doors and pipes", 0x6b6c69, 0.8, null, 0.1),
  };
  const TILE = new Map([[M.stone, [14, 28]], [M.brick, [2.4, 2.4]], [M.roof, [LEN, W]]]);   // meters for each repeat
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

  /** One double-hung window set back in the wall: its stone head, a thin sill, the frame and two panes. */
  const BACK = -0.26;
  const window = (c, y0, y1, o, sillO) => {
    const a = c - WIN / 2, b = c + WIN / 2, t = 0.07, mid = (y0 + y1) / 2, k = rnd();
    face(M.trim, [[-o, y1, a], [-BACK, y1, a], [-BACK, y1, b], [-o, y1, b]], [0, -1, 0]);
    front(M.trim, a, b, y0 - 0.09, y0, BACK, sillO, "nsb");
    pane(M.sash, a, b, y0, y1, BACK);
    pane(k < 0.75 ? M.blind : M.glass, a + t, b - t, mid + 0.04, y1 - t, BACK + 0.05); pane(k < 0.4 ? M.blind : M.glass, a + t, b - t, y0 + t, mid - 0.04, BACK + 0.05);
  };

  // ======== the Wabash front ========
  const edges = COLS.map((c) => [c - WIN / 2, c + WIN / 2]);
  /** The two stone sides of a window column, from the wall's face back to the frames. */
  const sides = (a, b, y0, y1, oa = 0, ob = 0) => { box(M.trim, -oa, -BACK, y0, y1, a - 0.001, a, "wentb"); box(M.trim, -ob, -BACK, y0, y1, b, b + 0.001, "westb"); };
  /*
   * Floors 3 to 6: plain side piers, then a field where the piers between the windows stay flush with the wall while the outer strips
   * step back 5 cm and the spandrels 10 cm.
   */
  pane(M.stone, 0, FIELD[0], PANEL[1], HEAD, 0); pane(M.stone, FIELD[1], W, PANEL[1], HEAD, 0);
  const STRIP = -0.05, SPAN = -0.1;
  pane(M.stone, FIELD[0], edges[0][0], LEDGE, HEAD, STRIP); pane(M.stone, edges[4][1], FIELD[1], LEDGE, HEAD, STRIP);
  box(M.trim, 0, -STRIP, LEDGE, HEAD, FIELD[0] - 0.001, FIELD[0], "wentb"); box(M.trim, 0, -STRIP, LEDGE, HEAD, FIELD[1], FIELD[1] + 0.001, "wetbs");
  face(M.trim, [[0, HEAD, FIELD[0]], [0.26, HEAD, FIELD[0]], [0.26, HEAD, FIELD[1]], [0, HEAD, FIELD[1]]], [0, -1, 0]);
  for (let i = 0; i < 4; i++) pane(M.stone, edges[i][1], edges[i + 1][0], LEDGE, HEAD, 0);
  for (const [i, [a, b]] of edges.entries()) {
    sides(a, b, LEDGE, HEAD, i ? 0 : STRIP, i < 4 ? 0 : STRIP); sides(a, b, ...SECOND);
    let y = LEDGE;
    for (const [y0, y1] of ROWS) { pane(M.stone, a, b, y, y0, SPAN); y = y1; }
  }
  for (const c of COLS) for (const [y0, y1] of ROWS) window(c, y0, y1, SPAN, SPAN + 0.07);
  // the ledge under floor 3: a thin slab over a small molding
  front(M.trim, FIELD[0] - 0.12, FIELD[1] + 0.12, LEDGE - 0.17, LEDGE, -0.2, 0.2); front(M.trim, FIELD[0] - 0.05, FIELD[1] + 0.05, LEDGE - 0.3, LEDGE - 0.17, 0, 0.1, "t");
  // floor 2: five windows in plain stone over a second ledge
  pane(M.stone, FIELD[0], FIELD[1], SECOND[1], LEDGE, 0); pane(M.stone, FIELD[0], FIELD[1], PANEL[1], SECOND[0], 0);
  { let a = FIELD[0]; for (const [l, r] of [...edges, [FIELD[1], 0]]) { pane(M.stone, a, l, SECOND[0], SECOND[1], 0); a = r; } }
  for (const c of COLS) window(c, SECOND[0], SECOND[1], 0, 0.02);
  front(M.trim, FIELD[0] - 0.12, FIELD[1] + 0.12, SECOND[0] - 0.3, SECOND[0] - 0.1, -0.05, 0.2);

  // the blank top: the raised parapet, and at each end a shoulder that climbs toward the back in three steps
  pane(M.stone, 0, W, HEAD, 25.35, 0); pane(M.stone, RAISED[0], RAISED[1], 25.35, TOP - 0.16, 0);
  const DEEP = 0.45;
  for (const [s0, s1, out] of [[0, RAISED[0], "n"], [RAISED[1], W, "s"]]) {
    box(M.stone, 0, 0.12, 24.5, 25.35, s0, s1, "web" + (out === "n" ? "s" : "n")); box(M.stone, 0.12, 0.26, 24.5, 25.8, s0, s1, "eb" + (out === "n" ? "s" : "n")); box(M.stone, 0.26, DEEP, 24.5, 26.3, s0, s1, "b" + (out === "n" ? "s" : "n"));
  }
  // the raised part's ends show above the shoulders, its back shows from the roof
  box(M.stone, 0, DEEP, 25.35, TOP - 0.16, RAISED[0], RAISED[1], "wetb"); box(M.brick, DEEP - 0.1, DEEP, ROOF, TOP - 0.16, RAISED[0], RAISED[1], "wnstb");
  front(M.cope, RAISED[0] - 0.03, RAISED[1] + 0.03, TOP - 0.16, TOP, -DEEP - 0.03, 0.04); box(M.cope, DEEP, DEEP + 0.03, TOP - 0.16, TOP, RAISED[0] - 0.03, RAISED[1] + 0.03, "wnst");

  // ======== the ground floor ========
  // gray panels over a glass transom, a pale bar, and an aluminum shopfront; the northern half follows a 2020 photo, the rest is assumed
  front(M.panel, 0, W, PANEL[0], PANEL[1], -0.5, 0.06, "ns"); front(M.panel, 0, W, PANEL[0], PANEL[1], 0, 0.06, "bt"); for (const s of [3.4, 6.95, 10.5]) pane(M.dark, s - 0.015, s + 0.015, PANEL[0] + 0.02, PANEL[1] - 0.02, 0.09);
  front(M.panel, 0, 0.5, 0, PANEL[0], -0.6, 0.02, "btn"); front(M.panel, 8.55, 9.05, 0, PANEL[0], -1.1, 0.02, "bt"); front(M.panel, W - 0.5, W, 0, PANEL[0], -0.6, 0.02, "bts");
  /** One stretch of shopfront: base, glass, uprights and transom. */
  const shop = (a, b, n) => {
    front(M.trim, a, b, 0, 0.55, -0.3, -0.02, "nsb"); pane(M.show, a, b, 0.55, 2.68, -0.2); for (let i = 0; i <= n; i++) { const p = a + 0.04 + i * (b - a - 0.08) / n; front(M.alu, p - 0.04, p + 0.04, 0.55, 2.68, -0.2, -0.08, "bt"); }
  };
  shop(0.5, 3.3, 2); shop(4.7, 8.55, 3); shop(10.75, W - 0.5, 2);
  for (const [a, b] of [[0.5, 8.55], [9.05, W - 0.5]]) { front(M.alu, a, b, 2.68, 2.82, -0.25, 0, "ns"); pane(M.show, a, b, 2.82, PANEL[0], -0.2); for (let i = 1, n = Math.round((b - a) / 2); i < n; i++) front(M.alu, a + i * (b - a) / n - 0.025, a + i * (b - a) / n + 0.025, 2.82, PANEL[0], -0.2, -0.12, "bt"); }
  // the two recessed doorways
  for (const [a, b] of [[3.3, 4.7], [9.05, 10.75]]) {
    pane(M.entry, a, b, 0, 2.68, -1.1); if (a < 9) box(M.alu, 0.2, 1.1, 0, 2.68, a - 0.001, a, "wenbt"); box(M.alu, 0.2, 1.1, 0, 2.68, b, b + 0.001, "wesbt"); face(M.panel, [[0.2, 2.68, a], [1.1, 2.68, a], [1.1, 2.68, b], [0.2, 2.68, b]], [0, -1, 0]); face(M.trim, [[0, 0.02, a], [1.1, 0.02, a], [1.1, 0.02, b], [0, 0.02, b]], [0, 1, 0]);
    const n = b - a > 1.5 ? 2 : 1, w = (b - a - 0.2) / n; for (let i = 0; i < n; i++) pane(M.show, a + 0.1 + i * w + 0.07, a + 0.1 + (i + 1) * w - 0.07, 0.2, 2.45, -1.04);
  }

  // ======== side, back and party walls ========
  box(M.stone, 0, DEEP, 0, 24.5, 0, 0.001, "wesbt"); box(M.stone, 0, DEEP, 0, 24.5, W - 0.001, W, "wenbt");
  box(M.brick, DEEP, LEN, 0, SIDE, 0, 0.001, "wesbt"); box(M.brick, DEEP, LEN, 0, ROOF, W - 0.001, W, "wenbt"); box(M.brick, LEN - 0.001, LEN, 0, ROOF + 0.3, 0, W, "wnsbt");
  box(M.brick, DEEP, LEN - 0.3, ROOF, SIDE, 0.3, 0.301, "wenbt"); box(M.cap, DEEP, LEN, SIDE, SIDE + 0.1, -0.02, 0.34, "w");
  box(M.cap, LEN - 0.3, LEN + 0.04, ROOF + 0.3, ROOF + 0.4, 0.34, 9.3, "ns"); box(M.brick, LEN - 0.301, LEN - 0.3, ROOF, ROOF + 0.3, 0.3, 9.3, "ensbt");
  // service doors on Garland Court (assumed)
  for (const [a, b, h] of [[1.6, 4.8, 3.2], [7.2, 8.3, 2.3], [10.0, 12.6, 3.2]]) { box(M.steel, LEN, LEN + 0.06, 0, h, a, b, "wb"); box(M.cap, LEN, LEN + 0.12, h, h + 0.22, a - 0.15, b + 0.15, "w"); }

  // ======== roof ========
  const flat = (m, d0, d1, s0, s1, y) => face(m, [[d0, y, s0], [d1, y, s0], [d1, y, s1], [d0, y, s1]], [0, 1, 0]);
  flat(M.roof, DEEP, LEN - 0.3, 0.3, W, ROOF); box(M.cap, DEEP, 45.8, ROOF, ROOF + 0.18, W - 0.22, W, "bes");
  // the elevator penthouse against the north wall, its south rim a little higher
  box(M.brick, 24.2, 30.7, ROOF, 29.35, 0.06, 7.9, "bt"); flat(M.upper, 24.2, 30.7, 0.06, 7.45, 29.35); box(M.brick, 24.2, 30.7, 29.35, 30.15, 7.45, 7.9, "bt"); box(M.cap, 24.14, 30.76, 30.15, 30.25, 7.39, 7.96);
  for (const [d0, d1, s0, s1] of [[24.14, 24.46, 0.02, 7.39], [30.44, 30.76, 0.02, 7.39], [24.46, 30.44, 0.02, 0.3]]) box(M.cap, d0, d1, 29.35, 29.5, s0, s1);
  box(M.steel, 26.9, 27.9, ROOF, ROOF + 2.1, 7.9, 7.96, "nb"); box(M.unit, 26.6, 28.6, ROOF + 2.25, ROOF + 2.4, 7.9, 8.7, "n"); box(M.dark, 24.14, 24.2, 27.2, 28.3, 2.6, 4.2, "e");
  box(M.unit, 30.7, 31.8, ROOF, 26.6, 3.9, 6.0, "wb");
  // the stair house at the southeast corner, flush with the alley wall
  box(M.brick, 45.9, LEN - 0.001, ROOF, 28.0, 9.3, W, "ebt"); box(M.brick, LEN - 0.001, LEN, ROOF + 0.3, 28.0, 9.3, W, "wnsbt"); box(M.upper, 45.84, LEN + 0.04, 28.0, 28.12, 9.24, W); box(M.steel, 45.84, 45.9, ROOF, ROOF + 2.1, 10.4, 11.4, "eb");
  // equipment: heights from LiDAR, places from LiDAR and the aerial, looks assumed
  const unit = (d0, d1, s0, s1, top, legs = 0.25) => { for (const d of [d0 + 0.15, d1 - 0.3]) box(M.steel, d, d + 0.15, ROOF, ROOF + legs, s0 + 0.05, s1 - 0.05, "bt"); box(M.unit, d0, d1, ROOF + legs, top, s0, s1); };
  unit(43.4, 47.9, 0.5, 2.2, 26.95); for (const d of [44.0, 45.5, 47.0]) box(M.dark, d - 0.45, d + 0.45, 25.3, 26.5, 2.2, 2.25, "nb");
  unit(41.4, 43.1, 1.4, 2.8, 26.2); unit(39.0, 40.9, 10.1, 11.5, 26.0); unit(42.7, 45.2, 3.3, 4.6, 25.8);
  for (const d of [43.35, 44.55]) { post(M.steel, d, 3.95, 25.8, 25.9, 0.48, 16, M.dark); post(M.unit, d, 3.95, 25.9, 25.96, 0.12, 6); }
  box(M.unit, 39.6, 40.3, 26.0, 26.12, 10.4, 11.2, "b");
  box(M.upper, 43.5, 45.2, ROOF, ROOF + 0.3, 4.9, 7.0, "b");                                                         // a low platform
  for (const d of [34.2, 36.0, 37.8]) box(M.steel, d, d + 0.12, ROOF, 24.85, 5.55, 6.05, "bt"); box(M.unit, 33.6, 38.4, 24.85, 25.25, 5.5, 6.1);   // a duct
  for (const [d0, d1, s0, s1, h] of [[31.9, 33.5, 8.3, 9.9, 0.22], [34.0, 35.3, 8.1, 9.9, 0.22], [1.3, 2.7, 1.8, 2.9, 0.5]]) { box(M.steel, d0, d1, ROOF, ROOF + h, s0, s1, "b"); box(M.upper, d0 + 0.12, d1 - 0.12, ROOF + h, ROOF + h + 0.06, s0 + 0.12, s1 - 0.12, "b"); }
  // round vents, at the dark dots in the aerial
  for (const [d, s] of [[23.6, 5.2], [23.6, 6.5], [15.9, 1.0], [3.7, 6.5], [9.4, 11.2], [20.6, 10.4], [37.2, 2.4]]) { post(M.steel, d, s, ROOF, ROOF + 0.6, 0.12, 8); post(M.unit, d, s, ROOF + 0.6, ROOF + 0.78, 0.22, 10); }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "9-n-wabash";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
