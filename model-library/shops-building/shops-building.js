/*
 * Shops Building, 17 N Wabash Ave, Loop (OpenStreetMap: Wabash Jewelers Mall): a building of 1875 that Alfred Alschuler gave a new
 * terra cotta front, with four floors of recessed porches, in 1911-12. Part of the Jewelers Row landmark district.
 *
 *   import { buildShopsBuilding, SHOPS_BUILDING_CENTRE } from "./shops-building.js";
 *   scene.add(buildShopsBuilding({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at Wabash Ave's sidewalk.
 * Replaces OpenStreetMap way 147476145 only.
 *
 * Measured: the outline (OpenStreetMap); roof, cornice, penthouse, duct and cooling unit heights (2022 LiDAR); the roof's plan (2025 aerial).
 * Scaled: the front, from a 2012 photo straightened on the outline's width and the LiDAR's cornice height.
 * Assumed: the alley windows, the hidden halves of the porch walls, relief depths, the cooling unit's frame, the entrance's details, grime.
 * Not drawn: the 'L', signs, lettering.
 * 25,744 triangles, 22 materials. Sources, licenses and notes: shops-building.md.
 */
export const SHOPS_BUILDING_CENTRE = [-87.625732, 41.882694];
export const SHOPS_BUILDING_BBOX = [-87.626055, 41.882595, -87.625425, 41.882793];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(SHOPS_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - SHOPS_BUILDING_CENTRE[1]) * KZ];
// The basemap outline this model replaces (way 147476145), in meters from the center
const OSM = [[-25.08, -10.44], [-24.86, 1.01], [-24.66, 10.81], [25.24, 10.96], [24.99, -10.88], [-25.08, -10.44]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function shopsBuildingBuildingFootprints(origin = SHOPS_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [OSM.flatMap(([x, z]) => [x + cx, z + cz])];
}
export const shopsBuildingSite = shopsBuildingBuildingFootprints;

/*
 * The model is laid out on a rectangle: d = depth from the Wabash front (0) to the alley (LEN), s = along the front from north (0) to
 * south (W). plan() stretches it onto the outline's four corners, which are up to half a meter out of square.
 */
const W = 21.25, LEN = 50;
const NW = [-25.08, -10.44], SW = [-24.66, 10.81], SE = [25.24, 10.96], NE = [24.99, -10.88];
const plan = (d, s) => { const u = d / LEN, v = s / W; return [0, 1].map((i) => (1 - u) * ((1 - v) * NW[i] + v * SW[i]) + u * ((1 - v) * NE[i] + v * SE[i])); };

// ---------- heights, meters above the sidewalk ----------
const FLOORS = [10.7, 14.95, 19.2, 22.9];                                 // the four porch floors
const SHOP = 4.25, SECOND = 6.0, HEAD = 9.2, SOFFIT = 26.3, TOP = 29.7;
const ROOF = [[0.5, 28.6], [25, 27.65], [49.7, 28.55]];                   // [depth, height]: the roof dips in the middle
// ---------- the front, along s ----------
const PIERS = [[0, 0.72], [6.29, 7.84], [13.41, 14.96], [20.53, W]];
const BAYS = [[0.72, 6.29], [7.84, 13.41], [14.96, 20.53]];
const PORCH = 1.3;                                                        // depth of the porches

export function buildShopsBuilding({ THREE, origin = SHOPS_BUILDING_CENTRE } = {}) {
  let seed = 1912;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  /** Paints a repeating canvas texture. */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** Rows of blocks or bricks: base color, joint color, columns, rows, spread of shades, joint width in pixels, number of grime streaks. */
  const courses = (c, joint, cols, rows, spread, j, grime) => paint(512, 512, (g, w, h) => {
    g.fillStyle = joint; g.fillRect(0, 0, w, h);
    const bw = w / cols, bh = h / rows;
    // each block gets its own slight shade; odd rows shift half a block
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      g.fillStyle = rgb(c, 1 - spread / 2 + rnd() * spread);
      for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + j / 2, r * bh + j / 2, bw - j, bh - j);
    }
    for (let i = 0; i < grime; i++) { g.fillStyle = "rgba(70,60,46," + (0.015 + rnd() * 0.04) + ")"; g.fillRect(rnd() * w, rnd() * h, 5 + rnd() * 30, 40 + rnd() * 150); }
  });
  const terraMap = courses([246, 244, 236], "#c6c2b4", 4, 8, 0.04, 2, 0);
  const brickMap = courses([178, 150, 119], "#a48a6d", 10, 32, 0.1, 1.2, 40);
  const rearMap = courses([158, 114, 89], "#8d6850", 10, 32, 0.12, 1.2, 40);
  // The whole roof in one picture: depth runs left to right, north is at the top
  const roofMap = paint(1024, 436, (g, w, h) => {
    const X = (d) => d / LEN * w, Y = (s) => s / W * h;
    g.fillStyle = "#d3d3ce"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,0.10)" : "rgba(120,116,104,0.05)"; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 90, 10 + rnd() * 60); }
    // one soft, uneven water stain round the low point, with a tan rim that trails off toward the northeast
    const wobble = [0, 1, 2, 3].map(() => rnd() * 6.28), pool = [];
    for (let i = 0; i < 72; i++) { const t = i / 72 * 2 * Math.PI, k = 1 + 0.07 * Math.sin(2 * t + wobble[0]) + 0.05 * Math.sin(3 * t + wobble[1]) + 0.03 * Math.sin(7 * t + wobble[2]); pool.push([X(28.3 + Math.cos(t) * 4.4 * k), Y(10.4 + Math.sin(t) * 4.2 * k)]); }
    const tan = (pts, closed) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); if (closed) g.closePath(); g.lineJoin = g.lineCap = "round"; for (let lw = 26; lw > 3; lw -= 3) { g.lineWidth = lw; g.strokeStyle = "rgba(170,152,110,0.035)"; g.stroke(); } };
    tan(pool, true); g.fillStyle = "rgba(212,217,223,0.35)"; g.fill();
    tan([[29, 6], [30.4, 3.4], [32.6, 4.6], [33.6, 7.6], [37, 8.6], [41, 8.2], [44, 9]].map(([d, s]) => [X(d), Y(s)]), false);
    // seams between the membrane's strips, a little under a meter apart
    for (let d = 1; d < LEN; d += 0.92) { g.fillStyle = "rgba(120,120,118," + (0.2 + rnd() * 0.25) + ")"; g.fillRect(X(d), 0, 1, h); }
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(110,108,100,0.25)"; g.fillRect(X(rnd() * LEN), rnd() * h, 18, 1); }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    terra: mat("white terra cotta", 0xffffff, 0.75, terraMap), trim: mat("terra cotta moldings", 0xefebde, 0.75), shade: mat("terra cotta in recesses", 0xc4bda8, 0.85),
    green: mat("green leaf ornament", 0x8da48c, 0.8), porch: mat("cream porch walls", 0xd6cfb4, 0.9), ledge: mat("cornice top", 0xa8a48c, 0.95),
    brick: mat("tan side brick", 0xffffff, 0.95, brickMap), rear: mat("alley brick", 0xffffff, 0.95, rearMap), roof: mat("roof membrane", 0xffffff, 0.95, roofMap), white: mat("white roofing", 0xe6e6e1, 0.9),
    frame: mat("dark window frames", 0x2a2420, 0.7), glass: mat("window glass", 0x3b4444, 0.5, null, 0.1), iron: mat("black iron", 0x22262b, 0.7, null, 0.1), medal: mat("railing medallions", 0xa9ada4, 0.8),
    stone: mat("black polished stone", 0x24262a, 0.55), show: mat("shop windows", 0x6d6a50, 0.5, null, 0.05), awning: mat("navy awning", 0x2c3347, 0.95), bronze: mat("bronze entrance", 0x7a5a34, 0.6, null, 0.15),
    lamp: mat("lit lamps", 0xf1d9a8, 0.6), unit: mat("roof equipment", 0xcdcfcb, 0.7, null, 0.1), steel: mat("roof steel", 0x7d7f7c, 0.75, null, 0.1), dark: mat("vents and shadows", 0x34352f, 0.9),
  };
  const TILE = new Map([[M.terra, [3.6, 3.6]], [M.brick, [2.4, 2.4]], [M.rear, [2.4, 2.4]], [M.roof, [LEN, -W]]]);   // meters for each repeat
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
  /** An upright box; "skip" names faces to leave out: w (front), e, n, s, b, t. */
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
  /** An oval plaque facing Wabash, its front at d0 and its back at d1. */
  const oval = (m, s, y, d0, d1, rs, ry, n = 12) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, at = (t, d) => [d, y + Math.sin(t) * ry, s + Math.cos(t) * rs];
      face(m, [[d0, y, s], at(a, d0), at(b, d0)], [-1, 0, 0]);
      face(m, [at(a, d0), at(b, d0), at(b, d1), at(a, d1)], [0, Math.sin((a + b) / 2), Math.cos((a + b) / 2)]);
    }
  };
  /** One bundle of leaves in a garland: a six-sided spindle, fat in the middle; "up" stands it on end. */
  const bundle = (m, d, y, s, len, r, up) => {
    const at = (k, i) => { const t = 2 * Math.PI * i / 6, q = [0.55, 1, 0.5][k] * r, l = (k / 2 - 0.5) * len; return up ? [d + Math.cos(t) * q, y + l, s + Math.sin(t) * q] : [d + Math.cos(t) * q, y + Math.sin(t) * q, s + l]; };
    for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) {
      const t = 2 * Math.PI * (i + 0.5) / 6;
      face(m, [at(k, i), at(k, i + 1), at(k + 1, i + 1), at(k + 1, i)], up ? [Math.cos(t), 0, Math.sin(t)] : [Math.cos(t), Math.sin(t), 0]);
    }
  };
  /** A raised border on the front: outer size, width of the strip, how far it stands out from depth d. */
  const border = (m, d, out, y0, y1, s0, s1, t = 0.07) => {
    box(m, d - out, d, y0, y0 + t, s0, s1, "e"); box(m, d - out, d, y1 - t, y1, s0, s1, "e");
    box(m, d - out, d, y0 + t, y1 - t, s0, s0 + t, "ebt"); box(m, d - out, d, y0 + t, y1 - t, s1 - t, s1, "ebt");
  };

  // ======== street level and second floor ========
  const back = 0.6;                                          // how far the glass sits behind the front
  box(M.stone, back, back + 0.3, 0, SHOP, 0, W, "nsebt");
  for (const [a, b] of [[0, 1.15], [6.75, 7.4], [13.85, 14.5], [16.55, 17.15], [20.45, W]]) box(M.stone, -0.06, back, 0, SHOP, a, b, "eb");
  box(M.stone, 0.05, back, 2.95, SHOP, 1.15, 20.45, "ensb");   // the stone band over the shop windows, behind the awning
  face(M.stone, [[0.05, 2.95, 1.15], [back, 2.95, 1.15], [back, 2.95, 20.45], [0.05, 2.95, 20.45]], [0, -1, 0]);
  // shop windows: a stone sill, glass, thin bronze posts
  for (const [a, b] of [[1.15, 6.75], [7.4, 13.85], [14.5, 16.55]]) {
    box(M.stone, 0.1, back, 0, 0.55, a, b, "ensb"); box(M.show, 0.42, back, 0.55, 2.95, a, b, "ensbt");
    const n = Math.max(1, Math.round((b - a) / 1.6));
    for (let i = 0; i <= n; i++) { const s = a + 0.04 + (b - a - 0.08) * i / n; box(M.bronze, 0.32, 0.42, 0.55, 2.95, s - 0.04, s + 0.04, "ebt"); }
    box(M.bronze, 0.34, 0.42, 2.35, 2.42, a, b, "ens");
  }
  // the entrance: bronze doors and transom, set back, with a tall lamp on each side
  box(M.bronze, 0.5, back, 0, 2.95, 17.15, 20.45, "ensbt");
  for (let i = 0; i < 4; i++) box(M.glass, 0.44, 0.5, 0.25, 2.15, 17.3 + i * 0.77, 17.92 + i * 0.77, "e");
  box(M.glass, 0.44, 0.5, 2.32, 2.85, 17.3, 20.28, "e");
  for (const s of [16.85, 20.85]) { box(M.lamp, -0.2, -0.06, 1.9, 2.95, s - 0.09, s + 0.09, "e"); box(M.bronze, -0.22, -0.06, 2.95, 3.08, s - 0.12, s + 0.12, "e"); box(M.bronze, -0.22, -0.06, 1.78, 1.9, s - 0.12, s + 0.12, "e"); }
  // the awning, a plain slope with closed ends and a short valance
  { const a = 1.3, b = 16.4, y1 = 4.0, y0 = 3.05, d1 = -0.08, d0 = -1.35, v = 0.22;
    face(M.awning, [[d1, y1, a], [d1, y1, b], [d0, y0, b], [d0, y0, a]], [-1, 1, 0]); box(M.awning, d0, d0 + 0.03, y0 - v, y0, a, b, "t");
    for (const [s, o] of [[a, -1], [b, 1]]) { face(M.awning, [[d1, y1, s], [d0, y0, s], [d1, y0, s]], [0, 0, o]); face(M.awning, [[d1, y1, s - o * 0.02], [d0, y0, s - o * 0.02], [d1, y0, s - o * 0.02]], [0, 0, -o]); }
    face(M.awning, [[d1, y1 - 0.03, a], [d1, y1 - 0.03, b], [d0, y0 - 0.03, b], [d0, y0 - 0.03, a]], [1, -1, 0]); }

  // the lower belt: paneled, with an oval on each middle pier and small vents beside the northern one
  box(M.terra, -0.12, back + 0.3, SHOP, SECOND, 0, W, "nse");
  box(M.trim, -0.24, -0.12, SHOP, SHOP + 0.16, 0, W, "e"); box(M.trim, -0.2, -0.12, SHOP + 0.28, SHOP + 0.36, 0, W, "e");
  box(M.trim, -0.2, -0.12, 5.42, 5.5, 0, W, "e"); box(M.trim, -0.3, -0.12, 5.78, 5.94, 0, W, "e");
  for (const [a, b] of [[0.95, 6.6], [7.55, 13.7], [14.65, 20.3]]) border(M.trim, -0.12, 0.06, 4.7, 5.34, a, b);
  for (const s of [7.07, 14.18]) { oval(M.trim, s, 5.02, -0.24, -0.12, 0.24, 0.33); oval(M.shade, s, 5.02, -0.3, -0.24, 0.13, 0.21); }
  for (const s of [6.05, 8.1]) box(M.dark, -0.17, -0.12, 4.82, 5.06, s - 0.3, s + 0.3, "e");

  // the second floor's dark window band, terra cotta only at the ends
  box(M.glass, back, back + 0.3, SECOND, HEAD, 0.72, 20.53, "nsebt");
  for (const [a, b] of [PIERS[0], PIERS[3]]) box(M.terra, 0, back + 0.3, SECOND, HEAD, a, b, "ebt");
  for (const s of [7.07, 14.18]) { box(M.frame, 0.12, back, SECOND, HEAD, s - 0.35, s + 0.35, "ebt"); oval(M.iron, s, 8.75, 0.05, 0.12, 0.17, 0.17); }
  for (const [a, b] of [[0.72, 6.72], [7.42, 13.83], [14.53, 20.53]]) {
    // posts every 1.5 m or so, then a rail at the transoms, the sill and the head
    for (let i = 0; i <= 4; i++) { const s = a + 0.05 + (b - a - 0.1) * i / 4; box(M.frame, 0.45, back, SECOND, HEAD, s - 0.05, s + 0.05, "ebt"); }
    for (const [y0, y1] of [[SECOND, 6.14], [8.28, 8.4], [9.08, HEAD]]) box(M.frame, 0.49, back, y0, y1, a, b, "ens");
  }

  // the upper belt: moldings, a plain frieze, dentils and a deep ledge; carved corbels with ovals at both ends
  box(M.terra, -0.08, PORCH, HEAD, 10.36, 0, W, "nse");
  box(M.trim, -0.16, -0.08, HEAD, 9.34, 0, W, "e"); box(M.trim, -0.22, -0.08, 9.42, 9.54, 0, W, "e"); box(M.trim, -0.2, -0.08, 9.98, 10.04, 0, W, "e");
  for (let s = 0.11; s < W - 0.05; s += 0.2205) box(M.trim, -0.28, -0.08, 10.1, 10.28, s - 0.06, s + 0.06, "et");
  box(M.trim, -0.36, -0.08, 10.28, 10.38, 0, W, "e");
  box(M.terra, -0.55, PORCH, 10.38, FLOORS[0], 0, W, "e");
  for (const s of [0.4, W - 0.4]) {
    box(M.trim, -0.3, -0.05, 9.06, 9.96, s - 0.36, s + 0.36, "e"); box(M.trim, -0.2, 0, 8.86, 9.06, s - 0.3, s + 0.3, "et"); box(M.trim, -0.1, 0, 8.6, 8.86, s - 0.22, s + 0.22, "et");
    oval(M.trim, s, 9.52, -0.36, -0.3, 0.25, 0.34); oval(M.shade, s, 9.52, -0.42, -0.36, 0.16, 0.24);
  }

  // ======== the porches ========
  for (const [i, [a, b]] of PIERS.entries()) {
    box(M.terra, 0, PORCH, FLOORS[0], SOFFIT, a, b, "ebt");
    // a wider foot, the scrolled top and the tongue that hangs below it
    const lo = i ? a - 0.1 : a + 0.02, hi = i < 3 ? b + 0.1 : b - 0.02, c = (a + b) / 2, h = Math.min(0.34, (b - a) / 2 - 0.04);
    box(M.trim, -0.1, 0.5, FLOORS[0], 11.12, lo, hi, "eb"); box(M.trim, -0.05, 0.4, 11.12, 11.24, i ? a - 0.05 : a + 0.03, i < 3 ? b + 0.05 : b - 0.03, "eb");
    box(M.terra, -0.16, 0, 25.35, 26.55, c - h, c + h, "e"); box(M.trim, -0.24, 0, 25.2, 25.35, c - h * 0.95, c + h * 0.95, "e"); box(M.trim, -0.2, 0, 25.08, 25.2, c - h * 0.55, c + h * 0.55, "et");
    for (const o of [-1, 1]) oval(M.green, c + o * h * 0.72, 26.42, -0.36, -0.16, 0.14, 0.17, 10);
    oval(M.trim, c, 26.52, -0.32, -0.16, 0.1, 0.13, 10);
  }
  box(M.porch, PORCH, PORCH + 0.2, FLOORS[0], SOFFIT, 0, W, "nsebt");
  for (const [bay, [a, b]] of BAYS.entries()) {
    const mid = (a + b) / 2;
    // slim rolls down the inside edges of the piers
    for (const [s0, s1] of [[a, a + 0.09], [b - 0.09, b]]) box(M.trim, 0.14, 0.3, FLOORS[0], SOFFIT, s0, s1, "bt");
    for (const [f, y] of FLOORS.entries()) {
      if (f) {
        // the floor's edge: a band between two moldings with small pendants
        box(M.terra, 0.24, PORCH, y - 0.78, y - 0.12, a, b, "nset"); box(M.trim, 0.1, PORCH, y - 0.12, y, a, b, "nse");
        box(M.trim, 0.17, 0.24, y - 0.2, y - 0.12, a, b, "nset"); box(M.trim, 0.15, 0.24, y - 0.8, y - 0.68, a, b, "nse");
        for (const s of [a + 0.16, a + 0.95, b - 0.95, b - 0.16]) { box(M.trim, 0.12, 0.24, y - 0.34, y - 0.2, s - 0.09, s + 0.09, "et"); box(M.trim, 0.16, 0.24, y - 0.46, y - 0.34, s - 0.05, s + 0.05, "et"); }
      }
      // the porch wall: a three-part window in the middle, a narrow one at each end, two lanterns
      const d = PORCH, h = y + 2.42;
      box(M.glass, d - 0.06, d, y, h, mid - 1.22, mid + 1.22, "eb");
      for (const s of [mid - 1.26, mid - 0.42, mid + 0.42, mid + 1.26]) box(M.frame, d - 0.13, d, y, h + 0.05, s - 0.055, s + 0.055, "eb");
      box(M.frame, d - 0.12, d, h - 0.05, h + 0.06, mid - 1.2, mid + 1.2, "ens"); box(M.frame, d - 0.12, d - 0.05, y, y + 0.16, mid - 1.2, mid + 1.2, "ensb");
      if (bay !== 1) box(M.frame, d - 0.1, d - 0.05, y + 0.16, h - 0.05, mid + 0.47, mid + 1.21, "ebtns");   // a closed leaf, as in the photo
      for (const o of [-1, 1]) {
        const s = mid + o * 2.55; box(M.frame, d - 0.08, d, y, h, s - 0.2, s + 0.2, "eb"); box(M.glass, d - 0.13, d - 0.08, y + 0.2, h - 0.14, s - 0.12, s + 0.12, "e");
        const l = mid + o * 1.95; box(M.iron, d - 0.3, d, y + 1.62, y + 2.02, l - 0.1, l + 0.1, "e"); box(M.iron, d - 0.25, d, y + 1.52, y + 1.62, l - 0.06, l + 0.06, "et"); box(M.medal, d - 0.33, d - 0.3, y + 1.68, y + 1.94, l - 0.06, l + 0.06, "e");
      }
      // the railing: two rails, bars, a loop over each pair of bars, two medallions
      const r = 0.42, top = y + 0.92, n = 34, step = (b - a - 0.2) / n;
      box(M.iron, r - 0.03, r + 0.03, top - 0.05, top, a + 0.09, b - 0.09, "ns"); box(M.iron, r - 0.02, r + 0.02, y + 0.08, y + 0.12, a + 0.09, b - 0.09, "ns"); box(M.iron, r - 0.02, r + 0.02, top - 0.27, top - 0.24, a + 0.09, b - 0.09, "ns");
      for (let i = 0; i <= n; i++) box(M.iron, r - 0.012, r + 0.012, y + 0.12, top - 0.27, a + 0.1 + i * step - 0.013, a + 0.1 + i * step + 0.013, "bt");
      for (let i = 0; i < n; i++) {
        const c = a + 0.1 + (i + 0.5) * step, at = (t, k) => [r, top - 0.145 + Math.sin(t) * 0.095 * k, c + Math.cos(t) * step * 0.5 * k];
        for (let q = 0; q < 6; q++) { const t0 = Math.PI * q / 3, t1 = Math.PI * (q + 1) / 3; for (const o of [-1, 1]) face(M.iron, [[r + o * 0.008, ...at(t0, 1).slice(1)], [r + o * 0.008, ...at(t1, 1).slice(1)], [r + o * 0.008, ...at(t1, 0.7).slice(1)], [r + o * 0.008, ...at(t0, 0.7).slice(1)]], [o, 0, 0]); }
      }
      for (const s of [a + 0.75, b - 0.75]) oval(M.medal, s, y + 0.5, r - 0.06, r, 0.11, 0.16, 10);
    }
    // the garland under the entablature, broken by a fluted keystone, and its drops down the porch sides
    const n = 9;
    for (const o of [-1, 1]) for (let i = 0; i < n; i++) bundle(i % 2 ? M.trim : M.green, 0.05, SOFFIT - 0.03, mid + o * (0.42 + i * (2.785 - 0.5) / (n - 1)), 0.3, 0.17, false);
    for (const s of [a + 0.08, b - 0.08]) for (let i = 0; i < 5; i++) { bundle(M.green, 0.52, SOFFIT - 0.3 - i * 0.37, s, 0.36, 0.16, true); box(M.trim, 0.42, 0.62, SOFFIT - 0.5 - i * 0.37, SOFFIT - 0.46 - i * 0.37, s - 0.1, s + 0.1); }
    box(M.trim, -0.3, 0.3, SOFFIT - 0.28, 26.95, mid - 0.25, mid + 0.25, "e");
    for (const s of [-0.15, 0, 0.15]) box(M.shade, -0.33, -0.3, SOFFIT - 0.2, 26.8, mid + s - 0.025, mid + s + 0.025, "e");
  }

  // ======== the entablature and cornice ========
  box(M.terra, 0, PORCH, SOFFIT, 29.0, 0, W, "nse");
  for (const [y0, y1, o] of [[26.72, 26.8, 0.06], [27.06, 27.14, 0.09], [27.32, 27.42, 0.15], [27.42, 27.5, 0.22], [28.3, 28.38, 0.1]]) box(M.trim, -o, 0, y0, y1, 0, W, "e");
  // long panels in the frieze between square plaques on the pier lines
  for (const [a, b] of [[0.95, 6.45], [7.7, 13.55], [14.8, 20.3]]) border(M.trim, 0, 0.05, 27.62, 28.22, a, b, 0.06);
  for (const s of [0.42, 7.07, 14.18, W - 0.42]) { const h = s > 1 && s < 20 ? 0.4 : 0.28; box(M.trim, -0.1, 0, 27.55, 28.3, s - h, s + h, "e"); oval(M.green, s, 27.92, -0.18, -0.1, h * 0.72, 0.27); oval(M.trim, s, 27.92, -0.23, -0.18, h * 0.42, 0.16); }
  for (let s = 0.09; s < W - 0.04; s += 0.1756) box(M.trim, -0.3, 0, 28.42, 28.62, s - 0.05, s + 0.05, "et");
  box(M.trim, -0.38, 0, 28.62, 28.76, 0, W, "e");
  // the cornice's blocks, with a smaller carved one between each pair
  for (let i = 0; i < 14; i++) { const s = 0.55 + i * (W - 1.1) / 13; box(M.terra, -0.72, -0.05, 28.76, 29.02, s - 0.27, s + 0.27, "et"); if (i < 13) { const c = s + (W - 1.1) / 26; box(M.shade, -0.52, -0.05, 28.76, 28.94, c - 0.3, c + 0.3, "et"); } }
  box(M.terra, -0.8, 0.45, 29.02, 29.3, 0, W, "e"); box(M.trim, -0.88, 0.45, 29.3, 29.42, 0, W, "et");
  face(M.ledge, [[-0.88, 29.42, 0], [-0.5, 29.42, 0], [-0.5, 29.42, W], [-0.88, 29.42, W]], [0, 1, 0]);
  box(M.terra, -0.5, 0.45, 29.42, TOP, 0, W, "t"); face(M.ledge, [[-0.5, TOP, 0], [0.45, TOP, 0], [0.45, TOP, W], [-0.5, TOP, W]], [0, 1, 0]);
  face(M.white, [[0.47, 27.5, 0.3], [0.47, 27.5, W - 0.3], [0.47, 29.42, W - 0.3], [0.47, 29.42, 0.3]], [1, 0, 0]);

  // ======== side walls, alley and roof ========
  // terra cotta turns the corner for the depth of the porches; plain brick from there back
  for (const [s, o] of [[0, -1], [W, 1]]) for (const [y0, y1, d] of [[SHOP, SECOND, -0.12], [SECOND, HEAD, back + 0.3], [HEAD, 10.38, -0.08], [SOFFIT, 29.02, 0]]) face(M.terra, [[d, y0, s], [PORCH, y0, s], [PORCH, y1, s], [d, y1, s]], [0, 0, o]);
  for (const [s, o] of [[0, -1], [W, 1]]) face(M.stone, [[back, 0, s], [PORCH, 0, s], [PORCH, SHOP, s], [back, SHOP, s]], [0, 0, o]);
  const NORTH = 29.0, SOUTH = 29.3, EAST = 29.1;
  box(M.brick, PORCH, LEN, 0, NORTH, 0, 0.35, "wbt"); box(M.brick, PORCH, LEN, 0, SOUTH, W - 0.35, W, "wbt");
  box(M.rear, LEN - 0.35, LEN, 0, EAST, 0.35, W - 0.35, "nsbt");
  // pale copings
  box(M.white, 0.45, LEN + 0.03, NORTH, NORTH + 0.1, 0, 0.42); box(M.white, 0.45, LEN + 0.03, SOUTH, SOUTH + 0.1, W - 0.42, W); box(M.white, LEN - 0.42, LEN + 0.04, EAST, EAST + 0.08, 0.42, W - 0.42);
  for (let i = 0; i < 2; i++) { const [d0, y0] = ROOF[i], [d1, y1] = ROOF[i + 1]; face(M.roof, [[d0, y0, 0.3], [d1, y1, 0.3], [d1, y1, W - 0.3], [d0, y0, W - 0.3]], [0, 1, 0]); }
  /** The roof's height at a depth. */
  const roofAt = (d) => { const i = d < 25 ? 0 : 1, [d0, y0] = ROOF[i], [d1, y1] = ROOF[i + 1]; return y0 + (d - d0) / (d1 - d0) * (y1 - y0); };

  // the alley wall: rows of plain windows with stone sills, and service doors
  for (const y of [5.6, 10.9, 15.2, 19.4, 23.4]) for (let i = 0; i < 6; i++) {
    const s = 1.9 + i * 3.49; box(M.frame, LEN, LEN + 0.05, y, y + 2.2, s - 0.62, s + 0.62, "wb"); box(M.glass, LEN + 0.05, LEN + 0.09, y + 0.08, y + 1.05, s - 0.54, s + 0.54, "w"); box(M.glass, LEN + 0.05, LEN + 0.12, y + 1.13, y + 2.12, s - 0.54, s + 0.54, "w"); box(M.trim, LEN, LEN + 0.14, y - 0.14, y, s - 0.72, s + 0.72, "w");
  }
  for (const [a, b, h] of [[2, 5, 3], [8.5, 9.6, 2.2], [13, 17, 3.2]]) { box(M.steel, LEN, LEN + 0.06, 0, h, a, b, "wb"); box(M.trim, LEN, LEN + 0.12, h, h + 0.2, a - 0.15, b + 0.15, "w"); }

  // the rear penthouse, the stair house and the duct between them
  box(M.rear, 44.5, 49.92, 28, 33.75, 10.2, W - 0.04, "bt"); box(M.white, 44.42, 49.98, 33.75, 33.92, 10.12, W - 0.01);
  for (const s of [12.2, 15.4]) box(M.frame, 44.42, 44.5, 29.3, 31.2, s - 0.5, s + 0.5, "e");
  box(M.white, 24.6, 32.2, 27, 31.5, 16.0, W - 0.04, "bt"); box(M.unit, 24.52, 32.28, 31.5, 31.62, 15.92, W - 0.01);
  box(M.steel, 24.53, 24.6, 27.7, 29.85, 17.3, 18.3, "eb"); box(M.steel, 27, 28.6, 31.62, 31.95, 18, 19.2, "b");
  box(M.unit, 32.2, 33.9, 27, 30.9, 14.1, 18.6, "b");
  { const A = [33.9, 14.75, 31.0], B = [44.5, 13.55, 31.85], half = 0.85, tall = 1.45;   // [depth, across, top] at each end
    const c = (e, o, k) => [e[0], e[2] - k * tall, e[1] + o * half];
    face(M.white, [c(A, -1, 0), c(B, -1, 0), c(B, 1, 0), c(A, 1, 0)], [0, 1, 0]); face(M.dark, [c(A, -1, 1), c(B, -1, 1), c(B, 1, 1), c(A, 1, 1)], [0, -1, 0]);
    face(M.unit, [c(A, 1, 0), c(A, -1, 0), c(A, -1, 1), c(A, 1, 1)], [-1, 0, 0]);
    for (const o of [-1, 1]) face(M.unit, [c(A, o, 0), c(B, o, 0), c(B, o, 1), c(A, o, 1)], [0, 0, o]);
    // seams round the duct and the legs under it
    for (let i = 1; i < 7; i++) { const u = i / 7, d = A[0] + u * (B[0] - A[0]), s = A[1] + u * (B[1] - A[1]), y = A[2] + u * (B[2] - A[2]); box(M.unit, d - 0.04, d + 0.04, y - tall - 0.05, y + 0.06, s - half - 0.06, s + half + 0.06); if (i % 2) for (const o of [-1, 1]) box(M.steel, d - 0.05, d + 0.05, 27.5, y - tall, s + o * 0.7 - 0.05, s + o * 0.7 + 0.05, "bt"); } }

  // the cooling unit on its steel frame at the northeast corner, two fans on top, pipes to the penthouse
  { const d0 = 44.3, d1 = 49.7, s0 = 0.9, s1 = 3.9, deck = 34.5;
    for (const d of [d0 + 0.15, (d0 + d1) / 2, d1 - 0.35]) for (const s of [s0 + 0.15, s1 - 0.1, 6.1]) box(M.steel, d - 0.12, d + 0.12, 27.8, deck, s - 0.12, s + 0.12, "bt");
    for (const s of [s0 + 0.15, 6.1]) box(M.steel, d0 + 0.27, d1 - 0.47, 31.1, 31.3, s - 0.07, s + 0.07);
    box(M.steel, d0 - 0.1, d1 + 0.05, deck, deck + 0.25, s0 - 0.1, 6.35);
    box(M.unit, d0, d1, deck + 0.25, 38.6, s0, s1, "b");
    for (let i = 0; i < 7; i++) { const y = 35.2 + i * 0.32; box(M.dark, d0 + 0.3, d1 - 0.3, y, y + 0.16, s1, s1 + 0.05, "n"); box(M.dark, d0 + 0.3, d1 - 0.3, y, y + 0.16, s0 - 0.05, s0, "s"); }
    for (const d of [d0 + 1.4, d1 - 1.4]) {
      post(M.unit, d, (s0 + s1) / 2, 38.6, 38.92, 1.08, 20, M.dark);
      for (let i = 0; i < 6; i++) { const t = Math.PI * i / 3 + 0.2, v = t + 0.42, at = (q, r) => [d + Math.cos(q) * r, 38.98, (s0 + s1) / 2 + Math.sin(q) * r]; face(M.unit, [at(t, 0.2), at(t, 0.98), at(v, 0.98), at(v, 0.2)], [0, 1, 0]); }
      post(M.steel, d, (s0 + s1) / 2, 38.92, 39.05, 0.2, 8);
    }
    for (let i = 0; i < 4; i++) box(M.steel, d0 + 0.8 + i * 0.5, d0 + 1.05 + i * 0.5, deck + 0.25, 36.4, 3.95, 4.3, "b");
    for (const d of [47.1, 48.0]) { box(M.unit, d, d + 0.32, 34.85, 35.15, 4.3, 11.2); box(M.unit, d, d + 0.32, 33.92, 34.85, 10.9, 11.2, "bt"); }
    // a rail round the open part of the deck
    for (const y of [35.3, 35.75]) { box(M.steel, d0 - 0.08, d0 - 0.03, y, y + 0.05, 4, 6.33); box(M.steel, d0 - 0.03, d1, y, y + 0.05, 6.28, 6.33); }
    for (const d of [d0 - 0.05, d0 + 1.8, d0 + 3.6, d1 - 0.03]) box(M.steel, d - 0.03, d + 0.03, deck + 0.25, 35.8, 6.27, 6.34, "b"); }

  // hatches, pipes and two round vents
  for (const [d, s, a, b] of [[34.3, 11.8, 1.3, 0.75], [42.6, 4.2, 0.85, 1.25]]) { const y = roofAt(d); box(M.unit, d - a / 2, d + a / 2, y - 0.1, y + 0.32, s - b / 2, s + b / 2, "b"); box(M.bronze, d - a / 2 + 0.08, d + a / 2 - 0.08, y + 0.32, y + 0.38, s - b / 2 + 0.08, s + b / 2 - 0.08, "b"); }
  for (const s of [16.2, 17.7]) { const y = roofAt(37.9); post(M.unit, 37.9, s, y - 0.1, y + 0.75, 0.4, 12); post(M.unit, 37.9, s, y + 0.75, y + 1.0, 0.62, 14); }
  for (const [d, s, h] of [[16.6, 12.2, 0.6], [28.2, 1.2, 0.8], [18, 1.0, 0.6], [6.6, 5.4, 0.35], [6.7, 11, 0.35], [40.2, 8.8, 0.5]]) { const y = roofAt(d); post(M.dark, d, s, y - 0.1, y + h, 0.13, 8); }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "shops-building";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
