/*
 * Arlo Chicago, 168 N Michigan Ave, Loop: the Federal Life Building of 1911-12, by Marshall & Fox (Benjamin Marshall and
 * Charles Fox), twelve floors in cream terra cotta; later the Atlantic (National) Bank Building. Hirsch Associates (now Hirsch MPG)
 * restored it and added five glass-fronted floors and a penthouse: Hotel Julian, 2018; Arlo Chicago since April 2023.
 *
 *   import { buildArloChicago, ARLO_CHICAGO_CENTRE } from "./arlo-chicago.js";
 *   scene.add(buildArloChicago({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at Michigan Ave's sidewalk.
 * Replaces OpenStreetMap ways 210671685 (the building) and 1176854661 (its canopy on Michigan Ave).
 *
 * Published: 160 ft (48.8 m) to the old cornice and 240 ft (73.15 m) in all (Structure magazine, February 2020).
 * Measured: the outline (OpenStreetMap), squared up by up to 0.3 m.
 * Scaled: both fronts, from the architect's straight-on photos and elevation; the roof line, from a photo whose camera was solved
 *   on the outline (within about 1 m); the penthouse, green roofs and vents in plan, from the County's 2021-2025 aerials.
 * Assumed: the south wall like the north one, the penthouse's doors, relief depths, equipment heights, aging, the planters.
 * Not drawn: signs, lettering, artwork, the bus shelter, the cafe tables.
 * About 24,700 triangles and 27 materials. Sources, licenses and notes: arlo-chicago.md.
 */
export const ARLO_CHICAGO_CENTRE = [-87.624981, 41.885132];
export const ARLO_CHICAGO_BBOX = [-87.625248, 41.885039, -87.624656, 41.885194];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const XW = -18.8, XE = 19.5, ZN = -6.85, ZS = 7.15, W = 14;               // the building, in meters from the center
const CURB = 26.9, ALLEY = 10.2;                                          // sidewalk's east edge; the gap up to 150 N Michigan's model
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(ARLO_CHICAGO_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - ARLO_CHICAGO_CENTRE[1]) * KZ];

// The two basemap outlines this model replaces, as OpenStreetMap has them
const OSM = [
  [[-87.6251966, 41.8851951], [-87.6247455, 41.8851933], [-87.6247455, 41.8851819], [-87.6247452, 41.8851708], [-87.6247449, 41.8851597], [-87.624745, 41.885068], [-87.6252053, 41.8850657], [-87.625211, 41.8851956], [-87.6251966, 41.8851951]],
  [[-87.6247455, 41.8851819], [-87.6247178, 41.8851822], [-87.6247172, 41.88516], [-87.6247449, 41.8851597], [-87.6247452, 41.8851708], [-87.6247455, 41.8851819]],
];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's buildings. */
export function arloChicagoBuildingFootprints(origin = ARLO_CHICAGO_CENTRE) {
  return OSM.map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KZ]));
}
export const arloChicagoSite = arloChicagoBuildingFootprints;

// ---------- heights, meters above the sidewalk ----------
const BASE = 9.9, BELT = 40.25, CORNICE = 48.8, DECK = 68.0, ROOF = 68.9, SCREEN = 70.3, PH_DECK = 72.35, PH = 73.15;
const PITCH = 3.79, SILL = 10.0;                                          // floors 3-10
// ---------- the fronts, measured along the wall ----------
const BAYS = [[1.35, 4.0, 2], [4.93, 9.07, 3], [10.0, 12.65, 2]], MULL = 0.26;
const PIERS = [[4.0, 4.93], [9.07, 10.0]];
// Folds of the glass wall: even ones lie back, odd ones stand out (spacing from the architect's elevation)
const FOLDS = [0.05, 0.82, 1.9, 2.64, 3.38, 4.45, 5.53, 6.27, 7.0, 7.73, 8.47, 9.55, 10.62, 11.36, 12.1, 13.18, 13.95];
// ---------- the penthouse, in plan ----------
const PW = -13.3, PE = 10.45, PE2 = 9.4, JOG = -2.4;

export function buildArloChicago({ THREE, origin = ARLO_CHICAGO_CENTRE } = {}) {
  let seed = 1911;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  /** Paints a repeating canvas texture. */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** Rows of blocks or bricks: base color, joint color, columns, rows, spread of shades, joint width in pixels. */
  const courses = (c, joint, cols, rows, spread, j, grime = 0) => paint(512, 512, (g, w, h) => {
    g.fillStyle = joint; g.fillRect(0, 0, w, h);
    const bw = w / cols, bh = h / rows;
    // each block gets its own slight shade; odd rows shift half a block
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      g.fillStyle = rgb(c, 1 - spread / 2 + rnd() * spread);
      for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + j / 2, r * bh + j / 2, bw - j, bh - j);
    }
    for (let i = 0; i < grime; i++) { g.fillStyle = "rgba(60,48,38," + (0.02 + rnd() * 0.05) + ")"; g.fillRect(rnd() * w, rnd() * h, 6 + rnd() * 40, 40 + rnd() * 160); }
  });
  const terraMap = courses([241, 230, 206], "#bcb097", 4, 8, 0.06, 2, 14);
  const glazedMap = courses([224, 219, 203], "#c3bda9", 10, 32, 0.07, 1.5, 14);
  const brickMap = courses([150, 92, 64], "#84533b", 10, 32, 0.2, 1.5, 20);
  const darkMap = courses([90, 91, 100], "#4c4d55", 10, 32, 0.14, 1.5, 10);
  // Old side walls, coated brick: nearly even, with faint patches
  const coatMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#8b5540"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = ["rgba(112,64,46,0.10)", "rgba(172,116,92,0.09)"][i % 2]; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 90, 20 + rnd() * 160); }
  });
  // Sedum: mottled greens
  const sedumMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#64803d"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = ["rgba(74,98,42,0.4)", "rgba(132,158,74,0.35)", "rgba(142,124,70,0.22)"][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 3 + rnd() * 9, 0, 7); g.fill(); }
  });
  // Light roof pavers, 2 ft square
  const paverMap = paint(512, 512, (g, w, h) => {
    for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) { g.fillStyle = "#a5a39b"; g.fillRect(i * 64, k * 64, 64, 64); g.fillStyle = rgb([205, 203, 195], 0.95 + rnd() * 0.08); g.fillRect(i * 64 + 1, k * 64 + 1, 62, 62); }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    terra: mat("cream terra cotta", 0xffffff, 0.8, terraMap), trim: mat("terra cotta moldings", 0xece1c8, 0.8), shade: mat("terra cotta in recesses", 0xcfc3a8, 0.85),
    glazed: mat("glazed brick", 0xffffff, 0.8, glazedMap), brick: mat("new side brick", 0xffffff, 0.95, brickMap), coat: mat("old side walls", 0xffffff, 0.95, coatMap),
    dark: mat("dark gray brick", 0xffffff, 0.95, darkMap), frame: mat("window frames", 0x2b2725, 0.7), bronze: mat("bronze metal", 0x4a3b34, 0.7, null, 0.1),
    glass: mat("window glass", 0x32423f, 0.5, null, 0.1), glass2: mat("window glass, curtains", 0x59675f, 0.55, null, 0.05), sky: mat("rear window glass", 0x42626f, 0.5, null, 0.1),
    blue: mat("blue glass wall", 0x2b5f77, 0.5, null, 0.15), blue2: mat("blue glass, lighter", 0x437990, 0.5, null, 0.15), blue3: mat("blue glass, curtains", 0x7fa3ac, 0.55, null, 0.1), band: mat("glass over floor edges", 0x1d4459, 0.55, null, 0.15),
    screen: mat("glass screen", 0x5b9cbb, 0.5, null, 0.1), paver: mat("roof pavers", 0xffffff, 0.95, paverMap), sedum: mat("green roof", 0xffffff, 1, sedumMap), coping: mat("metal coping", 0x6d5a50, 0.7, null, 0.1),
    unit: mat("roof equipment", 0xc9cbc9, 0.7, null, 0.1), walk: mat("sidewalk", 0xb9b4a9, 0.95), granite: mat("dark granite base", 0x35322f, 0.65), rust: mat("Garland canopy top", 0x7b675b, 0.9),
    leaf: mat("shrubs", 0x3f6130, 1), iron: mat("lamp post", 0x2a2f2c, 0.7, null, 0.1), globe: mat("lamp globes", 0xf0ead9, 0.6),
  };
  M.screen.transparent = true; M.screen.opacity = 0.55; M.screen.side = THREE.DoubleSide;
  const TILE = new Map([[M.terra, [3.6, 3.6]], [M.glazed, [2.4, 2.4]], [M.brick, [2.4, 2.4]], [M.dark, [2.4, 2.4]], [M.coat, [12, 12]], [M.sedum, [6, 6]], [M.paver, [4.88, 4.88]]]);
  const bins = new Map();                                   // positions and texture coordinates for each material

  // ======== parts ========
  /** A flat face with 3 or 4 corners, turned to face "out"; the texture is laid on in meters. */
  const face = (m, p, out) => {
    const a = [0, 1, 2].map((i) => p[1][i] - p[0][i]), b = [0, 1, 2].map((i) => p[2][i] - p[0][i]);
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    const o = p.length === 3 ? (flip ? [0, 2, 1] : [0, 1, 2]) : (flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const bin = bins.get(m), [tu, tv] = TILE.get(m) || [4, 4], up = Math.abs(n[1]) > Math.max(Math.abs(n[0]), Math.abs(n[2])), ew = Math.abs(n[0]) > Math.abs(n[2]);
    for (const i of o) { const [x, y, z] = p[i]; bin.p.push(x, y, z); bin.t.push((up || !ew ? x : z) / tu, (up ? z : y) / tv); }
  };
  /** An upright box; "skip" names faces to leave out: w, e, n, s, b, t. */
  const box = (m, x0, x1, y0, y1, z0, z1, skip = "") => {
    const has = (f) => !skip.includes(f);
    if (has("w")) face(m, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0]);
    if (has("e")) face(m, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [1, 0, 0]);
    if (has("n")) face(m, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1]);
    if (has("s")) face(m, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1]);
    if (has("t")) face(m, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]);
    if (has("b")) face(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]);
  };
  /** An upright round post, tapering from r0 to r1. */
  const post = (m, x, z, y0, y1, r0, r1 = r0, n = 8) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, at = (t, r, y) => [x + Math.cos(t) * r, y, z + Math.sin(t) * r];
      face(m, [at(a, r0, y0), at(b, r0, y0), at(b, r1, y1), at(a, r1, y1)], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]);
      face(m, [[x, y1, z], at(a, r1, y1), at(b, r1, y1)], [0, 1, 0]);
    }
  };
  /*
   * The two street fronts are drawn in wall coordinates: s along the wall, left to right as seen from its street, y up,
   * o outward from the outline.
   */
  const MICHIGAN = { at: (s, y, o) => [XE + o, y, ZS - s], out: [1, 0, 0], along: [0, 0, -1] };
  const GARLAND = { at: (s, y, o) => [XW - o, y, ZN + s], out: [-1, 0, 0], along: [0, 0, 1] };
  const neg = (v) => v.map((c) => -c);
  /** A box on a wall, from o0 to o1 outward; its hidden back is left out. */
  const slab = (side, m, s0, s1, y0, y1, o0, o1) => {
    const f = (list, out) => face(m, list.map((q) => side.at(...q)), out);
    f([[s0, y0, o1], [s1, y0, o1], [s1, y1, o1], [s0, y1, o1]], side.out);
    f([[s0, y0, o0], [s0, y0, o1], [s0, y1, o1], [s0, y1, o0]], neg(side.along)); f([[s1, y0, o0], [s1, y0, o1], [s1, y1, o1], [s1, y1, o0]], side.along);
    f([[s0, y1, o0], [s1, y1, o0], [s1, y1, o1], [s0, y1, o1]], [0, 1, 0]); f([[s0, y0, o0], [s1, y0, o0], [s1, y0, o1], [s0, y0, o1]], [0, -1, 0]);
  };
  /** One flat pane on a wall, whose two sides can stand out by different amounts. */
  const pane = (side, m, s0, s1, y0, y1, o0, o1 = o0) => face(m, [side.at(s0, y0, o0), side.at(s1, y0, o1), side.at(s1, y1, o1), side.at(s0, y1, o0)], side.out);
  /** A raised boss: a low pyramid with n sides, for rosettes (8) and diamonds (4). */
  const boss = (side, m, s, y, o, r, h, n = 4, tall = 1) => {
    const tip = side.at(s, y, o + h), k = n === 8 ? 16 : n, q = (i) => (n === 8 && i % 2 ? r * 0.68 : r);   // rosettes get notched petals
    for (let i = 0; i < k; i++) {
      const a = 2 * Math.PI * i / k, b = 2 * Math.PI * (i + 1) / k, c = q(i), d = q(i + 1);
      face(m, [side.at(s + Math.cos(a) * c, y + Math.sin(a) * c * tall, o), side.at(s + Math.cos(b) * d, y + Math.sin(b) * d * tall, o), tip], side.out);
    }
  };
  /** A molding whose profile is a list of [y, o] from the bottom up, with closed ends. */
  const molding = (side, m, s0, s1, prof, back) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [ya, oa] = prof[i], [yb, ob] = prof[i + 1], dy = yb - ya, d = ob - oa;
      face(m, [side.at(s0, ya, oa), side.at(s1, ya, oa), side.at(s1, yb, ob), side.at(s0, yb, ob)], side.out.map((v) => v * dy).map((v, k) => k === 1 ? -d : v));
      if (dy > 1e-6) for (const [s, dir] of [[s0, neg(side.along)], [s1, side.along]]) face(m, [side.at(s, ya, back), side.at(s, ya, oa), side.at(s, yb, ob), side.at(s, yb, back)], dir);
    }
  };

  /** The windows of a bay, as [left, right], between its posts. */
  const panes = ([a, b, n]) => { const w = (b - a) / n; return Array.from({ length: n }, (_, i) => [a + i * w + (i ? MULL / 2 : 0), a + (i + 1) * w - (i < n - 1 ? MULL / 2 : 0)]); };

  /** One street front's old floors: terra cotta with folded glass on Michigan Ave, glazed brick with flat windows on Garland Ct. */
  const oldFront = (side, front) => {
    const skin = front ? M.terra : M.glazed, B = -0.6;
    const rows = [];                                         // [sill, head] of each floor's windows
    for (let k = front ? 0 : -1; k < 8; k++) rows.push([SILL + PITCH * k, SILL + PITCH * k + 2.55 - 0.045 * k]);
    rows.push([40.4, 42.45], [43.9, 45.85]);
    const y0 = front ? BASE : 5.75;
    // piers: the corner ones have a set-back outer edge, the inner ones a raised middle
    for (const [a, b, c] of [[0, 0.3, 1.35], [W, W - 0.3, W - 1.35]]) {
      slab(side, skin, Math.min(a, b), Math.max(a, b), y0, CORNICE - 0.7, B, -0.1); slab(side, skin, Math.min(b, c), Math.max(b, c), y0, 47.1, B, 0);
    }
    for (const [a, b] of PIERS) { slab(side, skin, a, b, y0, 47.1, B, -0.03); slab(side, skin, a + 0.2, b - 0.2, y0, 47.1, -0.03, 0.09); }
    for (const [i, bay] of BAYS.entries()) {
      const [a, b, n] = bay, w = (b - a) / n;
      for (const [k, [sill, head]] of rows.entries()) {
        const top = k === rows.length - 1, next = top ? null : rows[k + 1][0];
        // glass: two folded panes on Michigan Ave, a double-hung window on Garland Ct
        for (const [l, r] of panes(bay)) {
          const mid = (l + r) / 2, pick = () => (rnd() < 0.3 ? M.glass2 : front ? M.glass : M.sky);
          if (front) {
            pane(side, pick(), l, mid, sill, head, -0.3, -0.52); pane(side, pick(), mid, r, sill, head, -0.52, -0.3);
            slab(side, M.frame, l, l + 0.05, sill, head, -0.36, -0.26); slab(side, M.frame, r - 0.05, r, sill, head, -0.36, -0.26); slab(side, M.frame, mid - 0.025, mid + 0.025, sill, head, -0.52, -0.46);
          } else {
            pane(side, pick(), l, r, sill, head, -0.34);
            slab(side, M.frame, l, l + 0.07, sill, head, -0.34, -0.26); slab(side, M.frame, r - 0.07, r, sill, head, -0.34, -0.26); slab(side, M.frame, l + 0.07, r - 0.07, (sill + head) / 2 - 0.04, (sill + head) / 2 + 0.04, -0.34, -0.27);
          }
          slab(side, M.frame, l, r, head - 0.08, head + 0.02, -0.34, -0.23);
        }
        // the posts between windows; twisted columns on the top two floors
        for (let j = 1; j < n; j++) {
          const s = a + j * w; slab(side, skin, s - MULL / 2, s + MULL / 2, sill, head, B, -0.24);
          if (k >= rows.length - 2) continue;
          slab(side, M.trim, s - 0.17, s + 0.17, head - 0.22, head, -0.24, -0.16); slab(side, M.trim, s - 0.07, s + 0.07, sill, head - 0.22, -0.24, -0.17);
        }
        if (top) continue;
        if (Math.abs(sill - 40.4) < 0.01) {                  // carved panels between floors 11 and 12
          slab(side, M.trim, a, b, head, next, B, -0.22); slab(side, M.trim, a, b, head, head + 0.14, -0.22, -0.12); slab(side, M.trim, a, b, next - 0.2, next, -0.22, -0.08);
          for (const [l, r] of panes(bay)) { const s = (l + r) / 2, y = (head + next) / 2 - 0.03; boss(side, M.shade, s, y, -0.215, 0.47, 0.03, 4, 0.95); boss(side, M.trim, s, y, -0.2, 0.36, 0.08, 4, 0.95); boss(side, M.trim, s, y, -0.17, 0.16, 0.1, 8); }
          continue;
        }
        const end = next > 40 ? 39.55 : next;
        slab(side, front ? M.trim : skin, a, b, head, end, B, -0.16);
        slab(side, M.trim, a, b, head, head + 0.1, -0.16, -0.09);
        if (next > 40) continue;
        slab(side, M.trim, a, b, next - 0.2, next, -0.16, 0.02);
        if (!front) continue;
        // on Michigan Ave each band carries a row of rosettes under a row of small blocks
        slab(side, M.trim, a, b, next - 0.8, next - 0.72, -0.16, -0.08);
        for (let q = 0, c = Math.round((b - a) / 0.44), d = (b - a) / c; q < c; q++) boss(side, M.trim, a + d * (q + 0.5), next - 0.52, -0.155, 0.14, 0.08, 6);
        for (let q = 0, c = Math.round((b - a) / 0.22), d = (b - a) / c; q < c; q++) slab(side, M.shade, a + d * (q + 0.28), a + d * (q + 0.72), next - 0.3, next - 0.2, -0.16, -0.06);
      }
    }
    // diamonds down the edges of the piers
    if (front) for (const s of [1.24, 4.1, 4.83, 9.17, 9.9, 12.76]) for (let y = 10.6; y < 46.8; y += 0.76) if (y < 39.2 || y > 40.6) boss(side, M.trim, s, y, s < 1.3 || s > 12.7 ? 0.005 : -0.025, 0.085, 0.045, 4, 1.6);
    // the belt over floor 10, and the smaller moldings that turn round the piers
    molding(side, M.trim, -0.05, W + 0.05, [[39.5, -0.1], [39.55, 0.14], [39.75, 0.2], [39.95, 0.2], [40.05, 0.34], [BELT, 0.38], [BELT, -0.3]], -0.3);
    if (front) for (let s = 0.2; s < W; s += 0.34) boss(side, M.trim, s, 39.85, 0.2, 0.09, 0.06, 6);

    // ---- the arcade of seven gabled arches under the cornice ----
    slab(side, M.shade, 1.35, W - 1.35, 45.85, 48.2, B, -0.32);
    for (const bay of BAYS) {
      const [a, b, n] = bay, w = (b - a) / n;
      for (let j = 1; j < n; j++) {                          // columns, from the belt up to the arches
        const [x, , z] = side.at(a + j * w, 0, -0.12); post(M.trim, x, z, 40.55, 46.1, 0.11); slab(side, M.trim, a + j * w - 0.17, a + j * w + 0.17, 46.1, 46.36, -0.3, 0.06); slab(side, M.trim, a + j * w - 0.17, a + j * w + 0.17, 40.25, 40.55, -0.3, 0.04);
      }
      for (let i = 0; i < n; i++) {
        const c = a + (i + 0.5) * w, hw = w / 2, r = hw - 0.1, F = 0.26, K = 12;
        const inner = (t) => [c - Math.cos(t) * r, 46.36 + Math.pow(Math.sin(t), 0.85) * 0.9], outer = (t) => { const d = -Math.cos(t) * hw; return [c + d, 47.45 + 0.98 * (1 - Math.abs(d) / hw)]; };
        // the arch: its front, its underside and the gable's two slopes
        for (let q = 0; q < K; q++) {
          const t = Math.PI * q / K, u = Math.PI * (q + 1) / K, p0 = inner(t), p1 = inner(u), o0 = outer(t), o1 = outer(u);
          face(M.trim, [side.at(...p0, F), side.at(...p1, F), side.at(...o1, F), side.at(...o0, F)], side.out);
          const mid = [c, 46.4], v = (x) => { const g = side.at(...x, 0), h = side.at(...mid, 0); return [h[0] - g[0], h[1] - g[1], h[2] - g[2]]; };
          face(M.trim, [side.at(...p0, F), side.at(...p1, F), side.at(...p1, -0.32), side.at(...p0, -0.32)], v([(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2]));
          face(M.trim, [side.at(...o0, F), side.at(...o1, F), side.at(...o1, -0.32), side.at(...o0, -0.32)], [0, 1, 0]);
        }
        for (const e of [-1, 1]) {                           // the sides, down to the column heads
          face(M.trim, [side.at(c + e * r, 46.36, F), side.at(c + e * hw, 46.36, F), side.at(c + e * hw, 47.45, F), side.at(c + e * r, 46.36, F)].slice(0, 3), side.out);
          face(M.trim, [side.at(c + e * hw, 46.36, -0.32), side.at(c + e * hw, 46.36, F), side.at(c + e * hw, 47.45, F), side.at(c + e * hw, 47.45, -0.32)], e < 0 ? neg(side.along) : side.along);
          face(M.trim, [side.at(c + e * r, 46.36, -0.32), side.at(c + e * hw, 46.36, -0.32), side.at(c + e * hw, 46.36, F), side.at(c + e * r, 46.36, F)], [0, -1, 0]);
        }
        boss(side, M.trim, c, 46.72, -0.315, 0.36, 0.14, 8); boss(side, M.shade, c, 46.72, -0.25, 0.17, 0.12, 8);
      }
    }
    // blocks on the pier heads, the carved band and the crown
    for (const [a, b] of [[0.3, 1.35], ...PIERS, [W - 1.35, W - 0.3]]) { slab(side, M.trim, a, b, 47.1, 48.1, B, 0.02); slab(side, M.trim, a - 0.04, b + 0.04, 47.1, 47.2, 0.02, 0.12); boss(side, M.shade, (a + b) / 2, 47.65, 0.02, 0.24, 0.08, 4); }
    slab(side, M.trim, 0, W, 48.1, 48.55, B, -0.02);
    for (let s = 0.25; s < W; s += 0.3) boss(side, M.shade, s, 48.32, -0.015, 0.1, 0.06, 6);
    molding(side, M.trim, -0.05, W + 0.05, [[48.55, -0.02], [48.6, 0.16], [CORNICE, 0.22], [CORNICE, B]], B);
  };
  oldFront(MICHIGAN, true); oldFront(GARLAND, false);

  // ======== Michigan Avenue's two-story base: three tall openings ========
  {
    const S = MICHIGAN, G = -0.62;
    for (const [a, b] of [[0, 1.35], ...PIERS, [W - 1.35, W]]) { slab(S, M.terra, a, b, 0.55, 8.95, -0.6, 0); slab(S, M.granite, a - 0.02, b + 0.02, 0, 0.55, -0.6, 0.04); }
    for (const [a, b] of PIERS) slab(S, M.terra, a + 0.2, b - 0.2, 0.55, 8.95, 0, 0.12);
    for (const [i, [a, b, n]] of BAYS.entries()) {
      // the sloped reveal round each opening, the lintel, and diamonds down its sides
      slab(S, M.terra, a, b, 8.6, 8.95, -0.75, 0);
      face(M.trim, [S.at(a, 8.6, 0), S.at(b, 8.6, 0), S.at(b - 0.12, 8.3, -0.55), S.at(a + 0.12, 8.3, -0.55)], [0.5, -1, 0]);
      for (const [e, q] of [[a, 0.12], [b, -0.12]]) face(M.trim, [S.at(e, 0.55, 0), S.at(e, 8.6, 0), S.at(e + q, 8.3, -0.55), S.at(e + q, 0.55, -0.55)], [0.4, 0, q > 0 ? -1 : 1]);
      for (const s of [a - 0.12, b + 0.12]) for (let y = 1.1; y < 8.5; y += 0.76) boss(S, M.trim, s, y, 0.005, 0.08, 0.045, 4, 1.6);
      const l = a + 0.12, r = b - 0.12, w = (r - l) / n;
      for (let k = 0; k < n * 2; k++) pane(S, rnd() < 0.35 ? M.glass2 : M.glass, l + k * w / 2, l + (k + 1) * w / 2, 5.75, 8.32, G);
      pane(S, M.glass, l, r, 3.6, 4.85, G); pane(S, M.glass, l, r, 0, 3.35, G - 0.05);
      slab(S, M.bronze, l, r, 4.88, 5.72, G - 0.1, G + 0.12); slab(S, M.frame, l, r, 5.62, 5.75, G, G + 0.22); slab(S, M.frame, l, r, 4.85, 4.98, G, G + 0.22); slab(S, M.bronze, l, r, 3.35, 3.6, G - 0.1, G + 0.18);
      slab(S, M.frame, l, r, 6.36, 6.42, G, G + 0.08); slab(S, M.frame, l, r, 8.22, 8.34, G, G + 0.12);
      for (let k = 0; k <= n * 2; k++) { const s = l + k * w / 2, h = k % 2 ? 0.03 : 0.06; slab(S, M.frame, Math.max(l, s - h), Math.min(r, s + h), 5.75, 8.22, G, G + 0.11); if (k % 2 === 0) slab(S, M.frame, Math.max(l, s - h), Math.min(r, s + h), 3.6, 4.85, G, G + 0.1); }
      const c = i === 2 ? 4 : n * 2;                          // folding glass doors; the hotel's own doors are in the right-hand bay
      for (let k = 0; k <= c; k++) { const s = l + k * (r - l) / c; slab(S, M.frame, Math.max(l, s - 0.05), Math.min(r, s + 0.05), 0, 3.35, G - 0.05, G + 0.07); }
      slab(S, M.frame, l, r, 0, 0.22, G - 0.05, G + 0.07); slab(S, M.frame, l, r, 2.5, 2.58, G - 0.05, G + 0.06);
      if (i < 2) { slab(S, M.bronze, l + 0.1, l + 0.9, 0.0, 0.6, 0.15, 0.55); for (let q = 0; q < 3; q++) boss(S, M.leaf, l + 0.24 + q * 0.27, 0.78, 0.3, 0.24, 0.24, 6); }
    }
    // the band of rosettes over the base
    molding(S, M.trim, -0.05, W + 0.05, [[8.95, 0], [8.98, 0.16], [9.1, 0.2], [9.12, 0.12], [9.55, 0.12], [9.6, 0.26], [9.78, 0.36], [BASE, 0.38], [BASE, -0.6]], -0.6);
    for (let k = 0; k < 36; k++) boss(S, M.trim, 0.2 + k * (W - 0.4) / 35, 9.33, 0.12, 0.14, 0.09, 8);
    for (let s = 0.12; s < W; s += 0.24) slab(S, M.shade, s, s + 0.11, 9.62, 9.72, 0.24, 0.35);
    // the canopy over the hotel door: a metal wedge
    const a = 9.95, b = 13.0, o = 2.3, edge = [[a, 0], [a, o], [b, o], [b, 0]];
    face(M.bronze, edge.map(([s, q]) => S.at(s, 5.02, q + (q ? 0 : -0.5))), [0, 1, 0]); face(M.frame, edge.map(([s, q]) => S.at(s + (s < 11 ? 0.12 : -0.12) * (q ? 1 : 0), q ? 4.6 : 4.3, q ? o - 0.15 : -0.5)), [0, -1, 0]);
    for (let k = 0; k < 3; k++) { const [s, q] = edge[k], [t, v] = edge[k + 1], low = (x, y) => S.at(x + (x < 11 ? 0.12 : -0.12) * (y ? 1 : 0), y ? 4.6 : 4.3, y ? o - 0.15 : -0.5); face(M.bronze, [S.at(s, 5.02, q || -0.5), S.at(t, 5.02, v || -0.5), low(t, v), low(s, q)], [k === 1 ? 1 : 0, 0, k === 0 ? 1 : k === 2 ? -1 : 0]); }
  }

  // ======== Garland Court's ground floor: a dark recess under a wide canopy ========
  {
    const S = GARLAND;
    for (const [a, b] of [[0, 0.95], [W - 0.95, W]]) { slab(S, M.glazed, a, b, 0.4, 5.75, -0.6, 0); slab(S, M.granite, a, b, 0, 0.4, -0.6, 0.03); slab(S, M.glazed, Math.max(a, 0.03), Math.min(b, W - 0.03), 0, 5.75, -1.4, -0.6); }
    pane(S, M.sky, 0.95, 4.1, 0, 3.3, -1.3); slab(S, M.bronze, 0.95, 4.1, 3.3, 4.9, -1.4, -1.2);
    for (const s of [0.95, 1.95, 2.95, 4.0]) slab(S, M.frame, s, s + 0.1, 0, 3.3, -1.3, -1.18);
    slab(S, M.granite, 4.1, W - 0.95, 0, 4.9, -1.4, -1.05);
    for (let s = 4.3; s < W - 1; s += 0.3) slab(S, M.frame, s, s + 0.14, 0.1, 4.8, -1.05, -0.98);   // the ribbed metal wall and garage door
    slab(S, M.bronze, 0.95, W - 0.95, 4.9, 5.75, -1.4, -0.1);
    slab(S, M.bronze, 0.6, W, 4.95, 5.6, -0.1, 3.15); box(M.rust, XW - 3.05, XW - 0.12, 5.6, 5.66, ZN + 0.7, ZS - 0.1, "b");
  }

  // ======== side walls: old brick below, new brick above; the roof line steps up at the penthouse ========
  for (const [z, d] of [[ZN, -1], [ZS, 1]]) {
    const wall = (m, x0, x1, y0, y1) => face(m, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, d]);
    wall(M.coat, XW + 0.6, XE - 0.6, 0, 48.0); wall(M.brick, XW + 0.6, XE - 0.6, 48.0, CORNICE); wall(M.brick, XW + 0.1, XE - 0.3, CORNICE, ROOF);
    wall(M.brick, PW, d < 0 ? PE : PE2, ROOF, PH);
    box(M.frame, 14.0, 14.28, 16.5, 47.9, d < 0 ? z - 0.05 : z, d < 0 ? z : z + 0.05, d < 0 ? "s" : "n");   // the dark upright joint
  }

  // ======== the five new floors ========
  {
    const S = MICHIGAN, H = (ROOF - CORNICE) / 5, o = (i) => (i % 2 ? -0.12 : -0.45);
    for (let i = 0; i + 1 < FOLDS.length; i++) {
      const a = FOLDS[i], b = FOLDS[i + 1];
      for (let k = 0; k < 5; k++) {
        const y = CORNICE + H * k, q = rnd();
        // tall panes, some split by a low vent, and a strip over each floor's edge, darker on every other fold
        const m = q < 0.16 ? M.blue3 : q < 0.45 ? M.blue2 : M.blue;
        pane(S, m, a, b, y + (k ? 0.32 : 0), y + H - 0.32, o(i), o(i + 1)); pane(S, i % 2 ? M.band : M.blue, a, b, y + H - 0.32, y + H + (k < 4 ? 0.32 : 0), o(i), o(i + 1));
        if (i % 4 === 2) pane(S, M.band, a + 0.02, b - 0.02, y + 1.2, y + 1.27, o(i) + 0.03, o(i + 1) + 0.03);
      }
      pane(S, M.screen, a, b, ROOF, SCREEN, o(i), o(i + 1));
      face(M.coping, [S.at(a, SCREEN, o(i)), S.at(b, SCREEN, o(i + 1)), S.at(b, SCREEN, o(i + 1) - 0.06), S.at(a, SCREEN, o(i) - 0.06)], [0, 1, 0]);
    }
    for (const [i, s] of FOLDS.entries()) slab(S, M.frame, s - 0.025, s + 0.025, CORNICE, SCREEN + 0.03, o(i) - 0.03, o(i) + 0.03);
    // Garland Court: dark brick, four windows to a floor
    const R = GARLAND, wins = [[1.2, 3.25], [4.4, 6.45], [7.55, 9.6], [10.75, 12.8]], F = -0.1;
    for (let k = 0; k < 5; k++) {
      const y = CORNICE + H * k, sill = y + 0.75, head = sill + 2.15, cuts = [0, ...wins.flat(), W];
      pane(R, M.dark, 0, W, y, sill, F); pane(R, M.dark, 0, W, head, y + H, F);
      for (let i = 0; i < cuts.length; i += 2) pane(R, M.dark, cuts[i], cuts[i + 1], sill, head, F);
      for (const [a, b] of wins) {
        pane(R, rnd() < 0.25 ? M.glass2 : M.sky, a, b, sill, head, F - 0.22);
        slab(R, M.frame, a, a + 0.07, sill, head, F - 0.22, F); slab(R, M.frame, b - 0.07, b, sill, head, F - 0.22, F); slab(R, M.frame, a, b, head - 0.07, head, F - 0.22, F);
        slab(R, M.frame, b - 0.62, b - 0.55, sill, head, F - 0.22, F - 0.12); slab(R, M.frame, b - 0.55, b, sill + 1.45, sill + 1.52, F - 0.22, F - 0.12); slab(R, M.coping, a - 0.05, b + 0.05, sill - 0.12, sill, F - 0.22, F + 0.07);
      }
    }
  }

  // ======== roofs ========
  const wx = (p) => XW + (p - 125) * 0.03048, wz = (p) => ZN + (p - 62) * 0.0301;   // from the aerial crop's pixels to meters
  /** A flat shape, corners as [x, z], at height y; with h, its edge is drawn down by h as well. */
  const plate = (m, pts, y, h = 0) => {
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), [])) face(m, t.map((i) => [pts[i][0], y, pts[i][1]]), [0, 1, 0]);
    if (!h) return;
    const turn = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1;
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; face(m, [[p[0], y - h, p[1]], [q[0], y - h, q[1]], [q[0], y, q[1]], [p[0], y, p[1]]], [(q[1] - p[1]) * turn, 0, (p[0] - q[0]) * turn]); });
  };
  /** The inside and the metal cap of a parapet that follows the listed corners, clockwise from above; "open" skips an edge. */
  const parapet = (pts, y0, y1, t, open = [], inside = M.brick) => {
    const n = pts.length, inn = pts.map((p, i) => {          // each corner moved in by the wall's thickness
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], u = [Math.sign(p[0] - a[0]), Math.sign(p[1] - a[1])], v = [Math.sign(b[0] - p[0]), Math.sign(b[1] - p[1])];
      const ka = open.includes((i + n - 1) % n) ? 0 : t, kb = open.includes(i) ? 0 : t;
      return [p[0] - u[1] * ka - v[1] * kb, p[1] + u[0] * ka + v[0] * kb];
    });
    pts.forEach((p, i) => {
      if (open.includes(i)) return;
      const j = (i + 1) % n, q = pts[j], a = inn[i], b = inn[j];
      face(inside, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [q[1] < p[1] ? 1 : q[1] > p[1] ? -1 : 0, 0, q[0] > p[0] ? 1 : q[0] < p[0] ? -1 : 0]);
      face(M.coping, [[p[0], y1, p[1]], [q[0], y1, q[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [0, 1, 0]);
    });
    return inn;
  };
  const E0 = XE - 0.5, W0 = XW + 0.1;
  const east = [[PE, ZN], [E0, ZN], [E0, ZS], [PE2, ZS], [PE2, JOG], [PE, JOG]], west = [[W0, ZN], [PW, ZN], [PW, ZS], [W0, ZS]], pent = [[PW, ZN], [PE, ZN], [PE, JOG], [PE2, JOG], [PE2, ZS], [PW, ZS]];
  plate(M.paver, east, DECK); plate(M.paver, west, DECK); plate(M.paver, pent, PH_DECK);
  parapet(east, DECK, ROOF, 0.35, [3, 4, 5]); parapet(west, DECK, ROOF, 0.35, [1]); parapet(pent, PH_DECK, PH, 0.35);
  // the coping from the east parapet out to the ends of the glass
  for (const [z, q] of [[ZN, 0.35], [ZS, -0.35]]) face(M.coping, [[E0, ROOF, z], [XE - 0.3, ROOF, z], [XE - 0.3, ROOF, z + q], [E0, ROOF, z + q]], [0, 1, 0]);
  // the penthouse's east and west walls, with a door each
  const up = (x0, z0, x1, z1, out) => face(M.brick, [[x0, DECK, z0], [x1, DECK, z1], [x1, PH, z1], [x0, PH, z0]], out);
  up(PE, ZN, PE, JOG, [1, 0, 0]); up(PE, JOG, PE2, JOG, [0, 0, 1]); up(PE2, JOG, PE2, ZS, [1, 0, 0]); up(PW, ZN, PW, ZS, [-1, 0, 0]);
  box(M.bronze, PE2, PE2 + 0.07, DECK, DECK + 2.2, 0.2, 1.25, "wb"); box(M.bronze, PW - 0.07, PW, DECK, DECK + 2.2, 4.6, 5.65, "eb");
  // green roofs: beds with their corners cut, as [x, z] pixels in the 2021 aerial
  const bed = (list, y) => plate(M.sedum, list.map(([x, z]) => [wx(x), wz(z)]), y + 0.12, 0.12);
  bed([[216, 112], [270, 112], [270, 490], [222, 490], [180, 452], [178, 156]], DECK);
  bed([[1120, 104], [1270, 104], [1334, 160], [1334, 418], [1280, 480], [1092, 480], [1092, 242], [1120, 242]], DECK);
  bed([[418, 110], [972, 106], [1034, 128], [1034, 186], [1010, 222], [952, 226], [952, 304], [1002, 306], [1002, 426], [944, 488], [420, 488], [360, 434], [360, 352], [414, 350], [414, 300], [452, 296], [452, 236], [414, 214], [360, 188], [376, 136]], PH_DECK);
  // equipment
  const at = (x, z) => [wx(x), wz(z)];
  for (const [x, z, r, h, m] of [[377, 235, 0.62, 0.95, M.unit], [352, 475, 0.38, 0.75, M.unit], [478, 326, 0.42, 0.55, M.unit]]) { const [a, b] = at(x, z); post(m, a, b, PH_DECK, PH_DECK + h * 0.7, r * 0.7, r * 0.7, 14); post(m, a, b, PH_DECK + h * 0.7, PH_DECK + h, r, r * 0.55, 14); }
  { const [a, b] = at(985, 264); box(M.unit, a - 0.75, a + 0.75, PH_DECK + 0.15, PH_DECK + 1.35, b - 0.95, b + 0.95); box(M.frame, a - 0.55, a + 0.55, PH_DECK + 1.35, PH_DECK + 1.41, b - 0.7, b + 0.7, "b"); box(M.unit, a + 0.75, a + 1.3, PH_DECK + 0.3, PH_DECK + 0.75, b - 0.2, b + 0.2); }
  { const [a, b] = at(388, 318); box(M.unit, a - 0.45, a + 0.45, PH_DECK, PH_DECK + 0.6, b - 0.45, b + 0.45); }
  for (const x of [627, 748, 777, 809]) { const [a] = at(x, 0); post(M.unit, a, ZS - 1.0, PH_DECK, PH_DECK + 0.8, 0.1); post(M.unit, a, ZS - 1.45, PH_DECK, PH_DECK + 0.8, 0.1); }
  for (const [x, z, y] of [[706, 288, PH_DECK], [214, 330, DECK], [1200, 312, DECK]]) { const [a, b] = at(x, z); box(M.unit, a - 0.42, a + 0.42, y, y + 0.32, b - 0.4, b + 0.4, "b"); post(M.frame, a, b, y + 0.32, y + 0.42, 0.16); }

  // ======== the ground ========
  box(M.walk, XE - 0.95, CURB, -0.25, 0.0, ZN, ALLEY, "b"); box(M.walk, XW - 0.1, XE - 0.95, -0.25, -0.02, ZS, ALLEY, "bew"); box(M.walk, XW - 3.2, XW - 0.1, -0.25, 0.0, ZN, ALLEY, "b");
  // a twin-globe street lamp by the curb
  post(M.iron, 26.1, 8.7, 0, 0.7, 0.26, 0.18, 10); post(M.iron, 26.1, 8.7, 0.7, 5.1, 0.1, 0.07, 10); box(M.iron, 26.05, 26.15, 4.9, 5.0, 8.05, 9.35);
  for (const z of [8.1, 9.3]) { post(M.iron, 26.1, z, 5.0, 5.12, 0.1); post(M.globe, 26.1, z, 5.12, 5.36, 0.12, 0.23, 10); post(M.globe, 26.1, z, 5.36, 5.6, 0.23, 0.09, 10); }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "Arlo Chicago, 168 N Michigan Ave";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
