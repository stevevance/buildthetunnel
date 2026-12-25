/*
 * 180 N Wabash Ave, Loop: an eight-story loft and office building of 1914 at the southwest corner of Wabash and Lake.
 * Cream terra cotta round a grid of three-part windows, under a green copper cornice.
 *
 *   import { buildNorthWabash180, NORTH_WABASH_180_CENTRE } from "./180-n-wabash.js";
 *   scene.add(buildNorthWabash180({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at the sidewalk.
 * Replaces OpenStreetMap way 147397536 only.
 *
 * Measured: the outline (OpenStreetMap); roof, parapet, penthouse, skylight and water tank heights (2022 LiDAR); the roof's plan
 * (2025 aerial). Counted: 8 floors, 8 bays on Wabash, 6 on Lake (open photos of 2011-2024).
 * Scaled: floor levels, windows, moldings and the ground floor, from the same photos.
 * Assumed: the south (Benton Place) and west walls, which are plain here; relief depths; tank legs; shop doors; light grime.
 * Not drawn: the 'L', signs, lettering, awnings, sidewalk planters.
 * 17,730 triangles, 29 materials. Sources, licenses and notes: 180-n-wabash.md.
 */
export const NORTH_WABASH_180_CENTRE = [-87.6266821, 41.8854187];
export const NORTH_WABASH_180_BBOX = [-87.626903, 41.885180, -87.626449, 41.885666];   // west, south, east, north; with the cornice

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(NORTH_WABASH_180_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - NORTH_WABASH_180_CENTRE[1]) * KZ];
// The basemap outline this model replaces (way 147397536), in meters from the center
const OSM = [[-18.19, -25.43], [-18.18, -26.15], [-10.64, -26.2], [-2.03, -26.26], [2.4, -26.25], [17.13, -26.33], [17.47, -9.76], [17.74, 2.79], [17.99, 15.27], [18.23, 26.23], [-13.23, 26.33], [-17.18, 26.34], [-18.19, -25.43]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function northWabash180BuildingFootprints(origin = NORTH_WABASH_180_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [OSM.flatMap(([x, z]) => [x + cx, z + cz])];
}
export const northWabash180Site = northWabash180BuildingFootprints;

/*
 * The model is laid out on a rectangle: a = distance east from the west wall (0 to LA), b = distance south from the Lake front
 * (0 to LB). plan() stretches it onto the outline's four corners.
 */
const LA = 35.36, LB = 52.6;
const NW = [-18.18, -26.2], NE = [17.13, -26.33], SE = [18.23, 26.23], SW = [-17.18, 26.34];
const plan = (a, b) => { const u = a / LA, v = b / LB; return [0, 1].map((i) => (1 - u) * ((1 - v) * NW[i] + v * SW[i]) + u * ((1 - v) * NE[i] + v * SE[i])); };

/*
 * The two fronts: n is Lake Street, measured from its west end; e is Wabash, measured from the corner.
 * pitch is a bay's width, win the clear width of its three-part window, edge the solid wall at each end.
 */
const SIDES = { n: { len: LA, n: 6, pitch: 5.72, win: 4.6, edge: 1.08 }, e: { len: LB, n: 8, pitch: 6.4, win: 5.15, edge: 1.325 } };
// ---------- heights, meters above the sidewalk ----------
const SHOP = 4.5, SECOND = [5.4, 7.75], BELT = 9.45, FLOOR = 4.03, HEAD = 12.15, TALL = 2.6, WALL = 33.1, FRIEZE = [33.35, 34.7], TOP = 35.95, ROOF = 33.9;

export function buildNorthWabash180({ THREE, origin = NORTH_WABASH_180_CENTRE } = {}) {
  let seed = 1914;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  /** Paints a repeating canvas texture. */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** Rows of blocks or bricks: color, joint color, columns, rows, spread of shades, joint width in pixels, grime streaks. */
  const courses = (c, joint, cols, rows, spread, j, grime) => paint(512, 512, (g, w, h) => {
    g.fillStyle = joint; g.fillRect(0, 0, w, h);
    const bw = w / cols, bh = h / rows;
    // each block gets its own slight shade; odd rows shift half a block
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      g.fillStyle = rgb(c, 1 - spread / 2 + rnd() * spread);
      for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + j / 2, r * bh + j / 2, bw - j, bh - j);
    }
    for (let i = 0; i < grime; i++) { g.fillStyle = "rgba(74,62,50," + (0.015 + rnd() * 0.04) + ")"; g.fillRect(rnd() * w, rnd() * h, 5 + rnd() * 30, 40 + rnd() * 150); }
  });
  const terraMap = courses([206, 195, 180], "#a3988a", 4, 8, 0.07, 3, 24);
  const paleMap = courses([224, 220, 211], "#b5aea2", 4, 8, 0.05, 3, 8);
  const brickMap = courses([170, 146, 118], "#968067", 10, 32, 0.16, 1.2, 40);
  // One square of the beaded border round every window bay: a raised bead between two fillets
  const beadMap = paint(64, 64, (g, w) => {
    g.fillStyle = "#8d8171"; g.fillRect(0, 0, w, w); g.fillStyle = "#d3c8b6"; g.fillRect(11, 11, 42, 42); g.fillStyle = "#b9ad9a"; g.fillRect(20, 20, 24, 24);
  });
  // One bay of the frieze under the cornice: upright flutes in groups, with a border
  const fluteMap = paint(1024, 256, (g, w, h) => {
    g.fillStyle = "#c3b7a5"; g.fillRect(0, 0, w, h); g.fillStyle = "#978b7a"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 14, w, 14);
    for (let i = 0; i < 24; i++) {
      const x = 44 + i * 39.2; g.fillStyle = "#857867"; g.beginPath(); g.roundRect(x, 46, 22, 158, 11); g.fill(); g.fillStyle = "#a89b88"; g.beginPath(); g.roundRect(x + 11, 54, 9, 144, 5); g.fill();
      if (i % 4 === 3) { g.fillStyle = "rgba(90,78,64,0.6)"; g.fillRect(x + 29, 12, 2, h - 26); }
    }
    for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(70,60,48,0.05)"; g.fillRect(rnd() * w, 0, 8 + rnd() * 50, h); }
  });
  // The square block with a flower over each pier
  const flowerMap = paint(128, 128, (g, w) => {
    g.fillStyle = "#c6baa8"; g.fillRect(0, 0, w, w); g.fillStyle = "#83776a"; g.fillRect(18, 18, 92, 92);
    for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; g.fillStyle = i % 2 ? "#b5a998" : "#cbbfac"; g.beginPath(); g.ellipse(64 + Math.cos(t) * 25, 64 + Math.sin(t) * 25, 19, 10, t, 0, 7); g.fill(); }
    g.fillStyle = "#e0d6c4"; g.beginPath(); g.arc(64, 64, 11, 0, 7); g.fill();
  });
  // One bay of the ornamental band under the belt: a wreath in the middle, flutes beside it, scrolls at the ends
  const wreathMap = paint(1024, 192, (g, w, h) => {
    g.fillStyle = "#b1a593"; g.fillRect(0, 0, w, h); g.fillStyle = "#83786a"; g.fillRect(150, 34, 724, 122);
    for (let i = 0; i < 30; i++) { if (i > 11 && i < 18) continue; g.fillStyle = "#c4b8a5"; g.fillRect(172 + i * 23, 46, 11, 98); }
    for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; g.fillStyle = i % 2 ? "#cabead" : "#9c907f"; g.beginPath(); g.ellipse(512 + Math.cos(t) * 56, 95 + Math.sin(t) * 56, 25, 13, t + 1.2, 0, 7); g.fill(); }
    g.fillStyle = "#d3c8b6"; g.beginPath(); g.arc(512, 95, 30, 0, 7); g.fill(); g.fillStyle = "#8a7e6f"; g.beginPath(); g.arc(512, 95, 17, 0, 7); g.fill();
    for (const [x, q] of [[118, 1], [906, -1]]) { g.strokeStyle = "#d3c8b6"; g.lineWidth = 13; g.beginPath(); g.arc(x, 66, 23, q > 0 ? 0.6 : 2.5, q > 0 ? 5.6 : 6.9 + 0.6); g.stroke(); g.beginPath(); g.arc(x - q * 10, 124, 21, 3.4, 8.6); g.stroke(); }
  });
  // The roof in one picture: a pale gray membrane with seams running east-west, patches and stains, placed as in the 2025 aerial
  const roofMap = paint(704, 1024, (g, w, h) => {
    const X = (a) => a / LA * w, Y = (b) => b / LB * h;
    g.fillStyle = "#cbc9c6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,0.10)" : "rgba(96,92,86,0.05)"; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 120, 6 + rnd() * 30); }
    for (let b = 1.0; b < LB; b += 1.0) { g.fillStyle = "rgba(104,100,96,0.28)"; g.fillRect(0, Y(b), w, 1); }
    for (let i = 0; i < 24; i++) { g.fillStyle = "rgba(238,238,234," + (0.4 + rnd() * 0.4) + ")"; g.fillRect(X(7 + rnd() * 17), Y(46.2 + rnd() * 4.6), 10 + rnd() * 34, 8 + rnd() * 16); }
    for (const [a, b, r] of [[8.2, 25, 2.2], [31, 6, 1.6], [7.6, 38, 1.5], [26, 35, 1.4]]) for (let i = 0; i < 30; i++) {
      const t = rnd() * 6.28, k = Math.sqrt(rnd()) * r; g.fillStyle = "rgba(110,104,92,0.07)"; g.beginPath(); g.arc(X(a + Math.cos(t) * k), Y(b + Math.sin(t) * k), 5 + rnd() * 12, 0, 7); g.fill();
    }
  });
  // Ribbed roofing and the tank's staves share one striped picture
  const ribMap = paint(128, 128, (g, w) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, w); for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(60,60,60,0.35)"; g.fillRect(i * 32, 0, 4, w); g.fillStyle = "rgba(60,60,60," + (0.03 + i * 0.03) + ")"; g.fillRect(i * 32 + 4, 0, 28, w); } });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    terra: mat("terra cotta blocks", 0xffffff, 0.85, terraMap), pale: mat("pale terra cotta at the corner", 0xffffff, 0.8, paleMap), trim: mat("terra cotta moldings", 0xc9bdab, 0.85),
    bead: mat("beaded borders", 0xffffff, 0.85, beadMap), flute: mat("fluted frieze", 0xffffff, 0.85, fluteMap), flower: mat("flower blocks", 0xffffff, 0.85, flowerMap), wreath: mat("wreath band", 0xffffff, 0.85, wreathMap),
    aged: mat("weathered ornament", 0x978b7b, 0.9), belt: mat("stained belt course", 0xa88a62, 0.9), patch: mat("newer pale blocks", 0xe2ded3, 0.8), granite: mat("gray pier bases", 0x77746f, 0.85),
    copper: mat("green copper cornice", 0x7dbaa0, 0.8, null, 0.1), copperDark: mat("copper in the shade", 0x679f88, 0.85, null, 0.1),
    frame: mat("bronze window frames", 0x3a332e, 0.7, null, 0.1), glass: mat("window glass", 0x4b555a, 0.5, null, 0.1), glass2: mat("darker window glass", 0x363e42, 0.5, null, 0.1), blind: mat("window blinds", 0x969487, 0.85),
    shop: mat("shop glass", 0x47504f, 0.5, null, 0.1), black: mat("dark shopfront metal", 0x292827, 0.7, null, 0.1), dim: mat("passage walls", 0x8b8478, 0.95),
    brick: mat("buff brick", 0xffffff, 0.95, brickMap), roof: mat("gray roof", 0xffffff, 0.95, roofMap), white: mat("white coping and roofing", 0xe2e1dc, 0.9), rib: mat("ribbed metal roofing", 0xc4c4c2, 0.75, ribMap, 0.1),
    north: mat("skylight glass", 0x65716b, 0.6, null, 0.1), unit: mat("roof equipment", 0x9b9a96, 0.75, null, 0.1), steel: mat("roof steel", 0x5d5c59, 0.8, null, 0.1), stave: mat("water tank staves", 0x6f6559, 0.95, ribMap), cone: mat("water tank roof", 0x5c5f5e, 0.85),
  };
  // meters for each repeat of a texture
  const TILE = new Map([[M.terra, [3.4, 3.4]], [M.pale, [3.0, 3.0]], [M.brick, [2.4, 2.4]], [M.roof, [LA, -LB]], [M.rib, [1.8, 1.8]], [M.stave, [0.9, 0.9]], [M.bead, [0.17, 0.17]]]);
  const bins = new Map();                                   // positions and texture coordinates for each material

  // ======== parts, in (a, y, b) ========
  const cross = (p) => { const a = [0, 1, 2].map((i) => p[1][i] - p[0][i]), b = [0, 1, 2].map((i) => p[2][i] - p[0][i]); return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  /** A flat face with 3 or 4 corners, turned to face "out". The texture is laid on in meters unless uv gives each corner's place. */
  const face = (m, p, out, uv = null) => {
    const n = cross(p), flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    const o = p.length === 3 ? (flip ? [0, 2, 1] : [0, 1, 2]) : (flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const bin = bins.get(m), [tu, tv] = TILE.get(m) || [4, 4], up = Math.abs(n[1]) > Math.max(Math.abs(n[0]), Math.abs(n[2])), ew = Math.abs(n[0]) > Math.abs(n[2]);
    for (const i of o) { const [a, y, b] = p[i], [x, z] = plan(a, b); bin.p.push(x, y, z); if (uv) bin.t.push(...uv[i]); else bin.t.push((up || !ew ? a : b) / tu, (up ? b : y) / tv); }
  };
  /** An upright box; "skip" names faces to leave out: w, e, n, s, b, t. */
  const box = (m, a0, a1, b0, b1, y0, y1, skip = "b") => {
    const has = (f) => !skip.includes(f);
    if (has("w")) face(m, [[a0, y0, b0], [a0, y0, b1], [a0, y1, b1], [a0, y1, b0]], [-1, 0, 0]);
    if (has("e")) face(m, [[a1, y0, b0], [a1, y0, b1], [a1, y1, b1], [a1, y1, b0]], [1, 0, 0]);
    if (has("n")) face(m, [[a0, y0, b0], [a1, y0, b0], [a1, y1, b0], [a0, y1, b0]], [0, 0, -1]);
    if (has("s")) face(m, [[a0, y0, b1], [a1, y0, b1], [a1, y1, b1], [a0, y1, b1]], [0, 0, 1]);
    if (has("t")) face(m, [[a0, y1, b0], [a1, y1, b0], [a1, y1, b1], [a0, y1, b1]], [0, 1, 0]);
    if (has("b")) face(m, [[a0, y0, b0], [a1, y0, b0], [a1, y0, b1], [a0, y0, b1]], [0, -1, 0]);
  };
  /** An upright round post, drum or cone. */
  const post = (m, a, b, y0, y1, r0, k = 12, r1 = r0, cap = true) => {
    for (let i = 0; i < k; i++) {
      const t0 = i / k * 2 * Math.PI, t1 = (i + 1) / k * 2 * Math.PI, at = (t, y, r) => [a + Math.cos(t) * r, y, b + Math.sin(t) * r], tm = (t0 + t1) / 2, w = 2 * Math.PI * r0 / 0.9 / k, out = [Math.cos(tm), r1 < r0 ? 0.5 : 0, Math.sin(tm)];
      if (r1 > 0.01) face(m, [at(t0, y0, r0), at(t1, y0, r0), at(t1, y1, r1), at(t0, y1, r1)], out, [[i * w, y0], [(i + 1) * w, y0], [(i + 1) * w, y1], [i * w, y1]]);
      else face(m, [at(t0, y0, r0), at(t1, y0, r0), [a, y1, b]], out);
      if (cap && r1 > 0.01) face(m, [at(t0, y1, r1), at(t1, y1, r1), [a, y1, b]], [0, 1, 0]);
    }
  };
  // ======== parts on a front, in (u along it, y, o outward) ========
  const OUT = { n: [0, 0, -1], e: [1, 0, 0] }, ALONG = { n: [1, 0, 0], e: [0, 0, 1] }, neg = (v) => v.map((x) => -x);
  const P = (s, u, y, o) => (s === "n" ? [u, y, -o] : [LA + o, y, u]);
  const front = (s, m, u0, u1, y0, y1, o, uv) => face(m, [P(s, u0, y0, o), P(s, u1, y0, o), P(s, u1, y1, o), P(s, u0, y1, o)], OUT[s], uv);
  /** A picture stretched once over a flat piece of a front; Wabash reads from south to north, so it is mirrored there. */
  const picture = (s, m, u0, u1, y0, y1, o) => front(s, m, u0, u1, y0, y1, o, s === "n" ? [[1, 0], [0, 0], [0, 1], [1, 1]] : [[1, 0], [0, 0], [0, 1], [1, 1]]);
  const level = (s, m, u0, u1, y, o0, o1, up) => face(m, [P(s, u0, y, o0), P(s, u1, y, o0), P(s, u1, y, o1), P(s, u0, y, o1)], [0, up ? 1 : -1, 0]);
  const cheek = (s, m, u, y0, y1, o0, o1, dir) => face(m, [P(s, u, y0, o0), P(s, u, y0, o1), P(s, u, y1, o1), P(s, u, y1, o0)], dir > 0 ? ALONG[s] : neg(ALONG[s]));
  /** A box on a front without a back; skip: f, l (low u), r (high u), t, b. */
  const fb = (s, m, u0, u1, y0, y1, o0, o1, skip = "") => {
    if (!skip.includes("f")) front(s, m, u0, u1, y0, y1, o1);
    if (!skip.includes("l")) cheek(s, m, u0, y0, y1, o0, o1, -1);
    if (!skip.includes("r")) cheek(s, m, u1, y0, y1, o0, o1, 1);
    if (!skip.includes("t")) level(s, m, u0, u1, y1, o0, o1, true);
    if (!skip.includes("b")) level(s, m, u0, u1, y0, o0, o1, false);
  };
  /** A molding along both fronts that turns the corner once, without overlapping itself. */
  const run = (m, y0, y1, o, skip = "") => { fb("n", m, 0, LA + o, y0, y1, 0, o, skip); fb("e", m, 0, LB, y0, y1, 0, o, skip + "l"); };
  /** The four sides of a window's recess. */
  const reveal = (s, m, u0, u1, y0, y1, o0, o1) => { cheek(s, m, u0, y0, y1, o0, o1, 1); cheek(s, m, u1, y0, y1, o0, o1, -1); level(s, m, u0, u1, y1, o0, o1, false); level(s, m, u0, u1, y0, o0, o1, true); };
  /** One double-hung window: two sheets of glass, the lower one set back, and the rail between them. Some have a blind drawn part way. */
  const sash = (s, u0, u1, y0, y1, o) => {
    const mid = (y0 + y1) / 2, r = rnd(), g = r < 0.45 ? M.glass : M.glass2, drop = rnd() < 0.22 ? 0.25 + rnd() * 0.6 : 0;
    const cut = y1 - (y1 - mid) * drop;
    front(s, g, u0, u1, mid + 0.04, drop ? cut : y1 + 0.1, o); if (drop) front(s, M.blind, u0, u1, cut, y1 + 0.1, o);   // the glass runs up behind the frame, so no gap shows
    front(s, r > 0.8 ? M.glass : g, u0, u1, y0, mid - 0.04, o - 0.05);
    fb(s, M.frame, u0, u1, mid - 0.04, mid + 0.04, o - 0.05, o + 0.05, "lr"); front(s, M.frame, u0, u1, y0, y0 + 0.1, o);
  };

  // ======== the two street fronts ========
  for (const s of ["n", "e"]) {
    const { len, n, pitch, win, edge } = SIDES[s], bays = [...Array(n).keys()];
    const mid = (k) => edge + win / 2 + k * pitch, L = (k) => mid(k) - win / 2, Rr = (k) => mid(k) + win / 2;
    const corner = s === "n" ? n : 0;                       // the pier number at Lake and Wabash
    const pier = (k) => [k ? Rr(k - 1) : 0, k < n ? L(k) : len];

    // ---- floors three to eight: flat piers, six rows of three-part windows and the plain panels between them ----
    for (let k = 0; k <= n; k++) front(s, k === corner ? M.pale : M.terra, ...pier(k), BELT, WALL, 0);
    for (const k of bays) {
      const [a, b] = [L(k), Rr(k)], odd = s === "n" && k === 3;   // this Lake Street bay has a narrow middle window and patched panels
      for (let f = 0; f < 6; f++) {
        const y1 = HEAD + f * FLOOR, y0 = y1 - TALL, next = f < 5 ? y1 + FLOOR - TALL : WALL;
        if (!f) front(s, M.terra, a, b, BELT, y0, 0);
        front(s, M.terra, a, b, y1, next, 0); reveal(s, M.trim, a, b, y0, y1, -0.34, 0);
        // the frame: an edge all round and two wide posts
        front(s, M.frame, a, b, y0, y0 + 0.12, -0.2); level(s, M.frame, a, b, y0 + 0.12, -0.34, -0.2, true); front(s, M.frame, a, b, y1 - 0.09, y1, -0.2);
        const w = 0.36, half = odd ? 0.36 : (win - 0.2 - 2 * w) / 6, m0 = mid(k) - half, m1 = mid(k) + half;
        for (const [p, q] of [[a, a + 0.1], [m0 - w, m0], [m1, m1 + w], [b - 0.1, b]]) fb(s, M.frame, p, q, y0 + 0.12, y1 - 0.09, -0.36, q - p > 0.2 ? -0.14 : -0.2, "tb" + (p === a ? "l" : "") + (q === b ? "r" : ""));
        for (const [p, q] of [[a + 0.1, m0 - w], [m0, m1], [m1 + w, b - 0.1]]) sash(s, p, q, y0 + 0.12, y1 - 0.09, -0.29);
        // the beaded border over and under each window
        for (const y of [y1 + 0.06, y0 - 0.23]) fb(s, M.bead, a - 0.02, b + 0.02, y, y + 0.17, 0, 0.05, "lr");
        fb(s, M.trim, a - 0.02, b + 0.02, y0 - 0.06, y0, 0, 0.1, "lr");
        if (odd && f) fb(s, M.patch, mid(k) - 0.5, mid(k) + 0.42, y0 - 1.02, y0 - 0.3, 0, 0.02, "tb");
      }
      // beaded strips up both sides of the bay
      for (const [p, q] of [[a - 0.21, a - 0.04], [b + 0.04, b + 0.21]]) fb(s, M.bead, p, q, BELT, HEAD + 5 * FLOOR + 0.25, 0, 0.06, "b");
    }
    // the second pier from each end stands out as a pilaster with a small cap; thin lines cross the piers between
    for (let k = 1; k < n; k++) {
      const [a, b] = pier(k);
      if (k === 1 || k === n - 1) { fb(s, M.terra, a + 0.26, b - 0.26, BELT, 32.85, 0, 0.16, "bt"); fb(s, M.trim, a + 0.18, b - 0.18, 32.85, WALL, 0, 0.26); continue; }
      for (let f = 0; f < 6; f++) for (const y of [HEAD + f * FLOOR + 0.1, HEAD + f * FLOOR - TALL - 0.16]) fb(s, M.aged, a + 0.22, b - 0.22, y, y + 0.07, 0, 0.03, "lr");
    }

    // ---- the frieze: fluted panels between flower blocks, one block over each pier ----
    front(s, M.trim, 0, len, WALL, 34.85, 0);
    const spot = (k) => (k === 0 ? (s === "e" ? 0.5 : 0.62) : k === n ? len - (s === "n" ? 0.5 : 0.62) : mid(k) - pitch / 2);
    for (let k = 0; k <= n; k++) { const u = spot(k), h = 0.47; fb(s, M.trim, u - h, u + h, ...FRIEZE, 0, 0.16, "f"); picture(s, M.flower, u - h, u + h, ...FRIEZE, 0.16); if (k < n) picture(s, M.flute, u + h, spot(k + 1) - h, ...FRIEZE, 0.05); }

    // ---- second floor: a wide window between two narrow ones in each bay, with carved strips between ----
    const PW = 0.44;                                        // half the width of a pilaster
    const post2 = (k) => (k === 0 ? [s === "n" ? 0.03 : 0, edge - 0.18] : k === n ? [len - edge + 0.18, s === "e" ? len - 0.03 : len] : [mid(k) - pitch / 2 - PW, mid(k) - pitch / 2 + PW]);
    for (const k of bays) {
      const a = post2(k)[1], b = post2(k + 1)[0], c = (a + b) / 2, odd = s === "n" && k === 3, [y0, y1] = SECOND;
      const holes = odd ? [[a + 0.12, a + 3.55], [b - 0.86, b - 0.14]] : [[a + 0.14, a + 0.86], [c - 1.24, c + 1.24], [b - 0.86, b - 0.14]];
      front(s, M.terra, a, b, SHOP, y0, 0); front(s, M.trim, a, b, y1, BELT, 0);
      let u = a; for (const [p, q] of [...holes, [b, b]]) { if (p > u) front(s, M.trim, u, p, y0, y1, 0); u = q; }
      for (const [p, q] of holes) {
        reveal(s, M.trim, p, q, y0, y1, -0.3, 0); front(s, M.frame, p, q, y1 - 0.07, y1, -0.2);
        const parts = q - p > 3 ? 3 : q - p > 1 ? 2 : 1, w = (q - p) / parts;
        for (let i = 0; i < parts; i++) sash(s, p + i * w + 0.06, p + (i + 1) * w - 0.06, y0, y1 - 0.07, -0.25);
        for (let i = 0; i <= parts; i++) { const x = p + i * w; fb(s, M.frame, Math.max(p, x - 0.06), Math.min(q, x + 0.06), y0, y1 - 0.07, -0.32, -0.18, "tb"); }
      }
      // carved strips beside the wide window, a molded head and a ledge under it all
      if (!odd) for (const o of [-1, 1]) fb(s, M.bead, c + o * 1.41 - 0.085, c + o * 1.41 + 0.085, y0 - 0.02, y1 + 0.12, 0, 0.12, "b");
      else fb(s, M.bead, b - 1.22, b - 1.05, y0 - 0.5, y1 + 0.12, 0, 0.12);
      fb(s, M.trim, a, b, y1 + 0.12, y1 + 0.24, 0, 0.14, "lr"); if (!odd) { fb(s, M.trim, a, b, y0 - 0.16, y0 - 0.04, 0, 0.18, "lr"); fb(s, M.aged, a + 0.2, b - 0.2, y0 - 0.3, y0 - 0.22, 0, 0.06); }
      else fb(s, M.patch, a + 0.7, a + 2.3, 4.78, 5.2, 0, 0.02, "");
      picture(s, M.wreath, a, b, 8.05, 8.85, 0.07); level(s, M.trim, a, b, 8.85, 0, 0.07, true); level(s, M.trim, a, b, 8.05, 0, 0.07, false);
    }
    // pilasters from the sidewalk to the belt, on gray bases, with leafy capitals
    for (let k = 0; k <= n; k++) {
      let [a, b] = post2(k); const t = 0.14, turn = k === corner, lift = (o) => (turn && s === "n" ? o : 0), skip = turn ? (s === "n" ? "" : "l") : "";
      front(s, M.terra, a, b, SHOP, BELT, 0);
      fb(s, turn ? M.pale : M.terra, a, b + lift(t), 0.55, 7.55, -0.3, t, "tb" + skip); fb(s, M.granite, a - (skip === "l" ? 0 : 0.04), b + (turn && s === "n" ? 0.2 : 0.04), 0, 0.55, -0.3, 0.2, "b" + skip);
      fb(s, M.trim, a, b + lift(0.2), 7.55, 7.65, 0, 0.2, skip); fb(s, M.aged, a + 0.03, b - 0.03 + lift(0.21), 7.65, 8.1, 0, 0.18, "tb" + skip); fb(s, M.trim, a - (skip === "l" ? 0 : 0.08), b + 0.08 + lift(0.2), 8.1, 8.28, 0, 0.3, skip);
      const w = (b - a) / 4; for (let i = 0; i < 4; i++) { const u = a + (i + 0.5) * w; face(M.trim, [P(s, u - w * 0.4, 7.68, 0.2), P(s, u + w * 0.4, 7.68, 0.2), P(s, u, 8.06, 0.31)], OUT[s]); }   // leaves
      fb(s, M.trim, a + 0.1, b - 0.1, 8.28, 8.9, 0, 0.15, "b" + skip);
    }

    // ---- the ground floor: shopfronts between the pilasters ----
    for (const k of bays) {
      const a = post2(k)[1], b = post2(k + 1)[0], c = (a + b) / 2, o = -0.28;
      level(s, M.black, a, b, SHOP, o - 0.1, 0, false);
      if (s === "e" && k === 3) {
        // the open passage in the fourth bay: floor, walls, ceiling and a glazed end with doors
        const D = -5.5; level(s, M.granite, a, b, 0.03, D, 0, true); level(s, M.dim, a, b, SHOP - 0.02, D, o - 0.1, false); cheek(s, M.dim, a, 0, SHOP, D, -0.3, 1); cheek(s, M.dim, b, 0, SHOP, D, -0.3, -1);
        front(s, M.shop, a, b, 0, SHOP, D); for (let i = 0; i <= 4; i++) { const u = a + 0.06 + i * (b - a - 0.12) / 4; fb(s, M.black, u - 0.06, u + 0.06, 0, SHOP, D, D + 0.12, "tb"); } fb(s, M.black, a, b, 2.4, 2.55, D, D + 0.1, "lr");
        continue;
      }
      // a dark sign-height band with louver blades, glass in three parts and a low base
      fb(s, M.black, a, b, 3.3, SHOP, o - 0.05, o + 0.08, "lrt");
      if (s === "n") for (let i = 0; i < 6; i++) fb(s, M.frame, a + 0.15, b - 1.3, 3.48 + i * 0.16, 3.55 + i * 0.16, o + 0.08, o + 0.14, "lr");
      const door = s === "e" ? [0, 2, 5].includes(k) : [0, 1, 4].includes(k), da = c - 1.15, db = c + 1.15;
      for (const [p, q] of door ? [[a, da], [db, b]] : [[a, b]]) { front(s, M.shop, p, q, 0.45, 3.3, o); fb(s, M.black, p, q, 0, 0.45, o - 0.02, o + 0.06, door ? "b" + (p === a ? "l" : "r") : "lrb"); }
      for (const u of [a + 0.05, a + 0.95, b - 0.95, b - 0.05]) fb(s, M.black, u - 0.05, u + 0.05, 0.45, 3.3, o, o + 0.09, "tb");
      if (!door) { fb(s, M.black, a, b, 2.55, 2.63, o, o + 0.07, "lr"); continue; }
      // a doorway set back between slanted panes
      const D = o - 1.3, ia = c - 0.95, ib = c + 0.95;
      face(M.shop, [P(s, da, 0.03, o), P(s, ia, 0.03, D), P(s, ia, 3.3, D), P(s, da, 3.3, o)], ALONG[s]); face(M.shop, [P(s, db, 0.03, o), P(s, ib, 0.03, D), P(s, ib, 3.3, D), P(s, db, 3.3, o)], neg(ALONG[s]));
      level(s, M.granite, da, db, 0.03, D, o, true); level(s, M.black, da, db, 3.3, D, o, false); front(s, M.shop, ia, ib, 0.03, 3.3, D);
      for (const u of [ia + 0.05, c, ib - 0.05]) fb(s, M.black, u - 0.05, u + 0.05, 0.03, 3.3, D, D + 0.08, "tb"); fb(s, M.black, ia, ib, 2.3, 2.42, D, D + 0.07, "lr");
    }
  }

  // ======== moldings that turn the corner ========
  run(M.trim, 8.9, 9.08, 0.28); run(M.trim, 9.08, 9.22, 0.44); run(M.belt, 9.22, BELT, 0.6);
  run(M.trim, WALL, 33.35, 0.2); run(M.trim, 34.7, 34.88, 0.3); run(M.copperDark, 34.88, 35.05, 0.72); run(M.copper, 35.05, 35.72, 0.86); run(M.copper, 35.72, 35.86, 0.97, "t");
  // upright ribs on the copper, two for each bracket seam in the photo
  for (const s of ["n", "e"]) { const { len } = SIDES[s], q = Math.round(len / 0.75); for (let i = 0; i < q; i++) { const u = (i + 0.5) * len / q; fb(s, M.copperDark, u - 0.06, u + 0.06, 35.12, 35.72, 0.86, 0.94, "tb"); } }

  // ======== the two plain walls ========
  face(M.brick, [[0, 0, LB], [LA, 0, LB], [LA, TOP - 0.1, LB], [0, TOP - 0.1, LB]], [0, 0, 1]);
  face(M.brick, [[0, 0, 0], [0, 0, LB], [0, 34.2, LB], [0, 34.2, 0]], [-1, 0, 0]);
  // the ends of the taller street and south parapets, seen from the west
  for (const [b0, b1] of [[0, 0.7], [LB - 0.7, LB]]) { face(M.brick, [[0, 34.2, b0], [0, 34.2, b1], [0, TOP - 0.1, b1], [0, TOP - 0.1, b0]], [-1, 0, 0]); }

  // ======== the roof, its parapets and wide white coping ========
  const T = 0.7, IN = LA - T;
  face(M.roof, [[0.3, ROOF, T], [IN, ROOF, T], [IN, ROOF, LB - T], [0.3, ROOF, LB - T]], [0, 1, 0]);
  face(M.white, [[0, ROOF, T], [IN, ROOF, T], [IN, TOP - 0.1, T], [0, TOP - 0.1, T]], [0, 0, 1]); face(M.white, [[0, ROOF, LB - T], [IN, ROOF, LB - T], [IN, TOP - 0.1, LB - T], [0, TOP - 0.1, LB - T]], [0, 0, -1]);
  face(M.white, [[IN, ROOF, T], [IN, ROOF, LB - T], [IN, TOP - 0.1, LB - T], [IN, TOP - 0.1, T]], [-1, 0, 0]);
  box(M.white, -0.04, LA + 1.0, -1.0, T + 0.04, TOP - 0.1, TOP, ""); box(M.white, IN - 0.04, LA + 1.0, T + 0.04, LB - T - 0.04, TOP - 0.1, TOP, "ns"); box(M.white, -0.04, LA + 1.0, LB - T - 0.04, LB + 0.06, TOP - 0.1, TOP, "");
  box(M.white, -0.04, 0.3, T + 0.04, LB - T - 0.04, 34.2, 34.3, "nsb"); face(M.white, [[0.3, ROOF, T], [0.3, ROOF, LB - T], [0.3, 34.3, LB - T], [0.3, 34.3, T]], [1, 0, 0]);
  // short braces behind the parapet at each bay line, and the slanted props across the two street corners
  const brace = (a, b, da, db) => { for (const o of [-0.05, 0.05]) face(M.unit, [[a + o * Math.abs(db), ROOF, b + o * Math.abs(da)], [a + o * Math.abs(db) + da * 0.75, ROOF, b + o * Math.abs(da) + db * 0.75], [a + o * Math.abs(db), 35.3, b + o * Math.abs(da)]], [o * Math.abs(db), 0, o * Math.abs(da)]);
    face(M.unit, [[a - 0.05 * Math.abs(db) + da * 0.75, ROOF, b - 0.05 * Math.abs(da) + db * 0.75], [a + 0.05 * Math.abs(db) + da * 0.75, ROOF, b + 0.05 * Math.abs(da) + db * 0.75], [a + 0.05 * Math.abs(db), 35.3, b + 0.05 * Math.abs(da)], [a - 0.05 * Math.abs(db), 35.3, b - 0.05 * Math.abs(da)]], [da, 0.6, db]); };
  for (let k = 1; k < 8; k++) brace(IN, SIDES.e.edge + SIDES.e.win / 2 + (k - 0.5) * 6.4, -1, 0);
  for (let k = 1; k < 6; k++) { const a = SIDES.n.edge + SIDES.n.win / 2 + (k - 0.5) * 5.72; brace(a, T, 0, 1); brace(a, LB - T, 0, -1); }
  for (const [b, q] of [[T, 1], [LB - T, -1]]) for (const w of [0, 0.12]) face(M.steel, [[IN - 1.9 + w, 35.1, b], [IN, 35.1, b + q * (1.9 - w)], [IN, 35.35, b + q * (1.9 - w)], [IN - 1.9 + w, 35.35, b]], w ? [1, 0, -q] : [-1, 0, q]);

  // ======== penthouses along the west side, from the LiDAR and the aerial ========
  /** A brick penthouse with a slim edge and a pale roof. */
  const house = (a0, a1, b0, b1, top, cover = M.white) => { box(M.brick, a0, a1, b0, b1, ROOF - 0.1, top, "bt"); box(M.trim, a0 - 0.06, a1 + 0.06, b0 - 0.06, b1 + 0.06, top, top + 0.14, ""); box(cover, a0 + 0.2, a1 - 0.2, b0 + 0.2, b1 - 0.2, top + 0.14, top + 0.2); };
  house(0.08, 6.46, 13.28, 26.59, 39.1); house(1.01, 6.45, 27.52, 37.18, 40.3, M.rib); house(0.65, 6.71, 38, 46.02, 39.1);
  { const [a0, a1, b0, b1] = [1.33, 3.22, 28.14, 35.54]; box(M.brick, a0, a1, b0, b1, 40.5, 43.1, "bt"); box(M.white, a0 - 0.08, a1 + 0.08, b0 - 0.08, b1 + 0.08, 43.1, 43.25, ""); }
  // doors to the roof and round vents on the penthouses
  for (const [a, b] of [[6.69, 15.19], [6.75, 44.48]]) box(M.steel, a - 0.1, a + 0.12, b - 0.5, b + 0.5, ROOF, ROOF + 2.1, "wb");
  for (const [a, b, r] of [[2.88, 22.64, 0.42], [2.83, 38.42, 0.42]]) { post(M.steel, a, b, 39.25, 40.4, r, 12); }

  // ======== four sawtooth skylights: steep glass to the north, a ribbed metal slope to the south ========
  for (const [a0, a1, b0, b1] of [[12.04, 24.02, 13.85, 19.09], [12.08, 24.06, 20.32, 25.57], [12.02, 24.1, 26.7, 31.84], [12.24, 24.16, 33.07, 36.87]]) {
    const foot = ROOF + 0.55, peak = 36.35, r = b0 + 1.35, A = [a0, a1];
    box(M.white, a0 - 0.1, a1 + 0.1, b0 - 0.1, b1 + 0.1, ROOF - 0.05, foot, "b");
    face(M.north, [[a0, foot, b0], [a1, foot, b0], [a1, peak, r], [a0, peak, r]], [0, 0.6, -1]);
    face(M.rib, [[a0, foot, b1], [a1, foot, b1], [a1, peak, r], [a0, peak, r]], [0, 1, 0.6]);
    A.forEach((a, i) => face(M.unit, [[a, foot, b0], [a, foot, b1], [a, peak, r]], [i ? 1 : -1, 0, 0]));
    // glazing bars up the glass, two rails across it and a cap along the ridge
    const at = (a, t, o) => [a, foot + (peak - foot) * t + 0.5 * o, b0 + 1.35 * t - 0.86 * o];
    for (let i = 0; i <= 20; i++) { const a = a0 + 0.04 + i * (a1 - a0 - 0.08) / 20; face(M.white, [at(a - 0.035, 0, 0.05), at(a + 0.035, 0, 0.05), at(a + 0.035, 1, 0.05), at(a - 0.035, 1, 0.05)], [0, 0.6, -1]); }
    for (const t of [0.34, 0.67]) face(M.white, [at(a0, t - 0.015, 0.07), at(a1, t - 0.015, 0.07), at(a1, t + 0.015, 0.07), at(a0, t + 0.015, 0.07)], [0, 0.6, -1]);
    box(M.white, a0 - 0.06, a1 + 0.06, r - 0.1, r + 0.12, peak - 0.04, peak + 0.07, "");
  }

  // ======== three long cooling and heating units on steel rails, along the east side ========
  for (const [a0, a1, b0, b1, top, fans, south] of [[26.33, 28.84, 12.62, 19.81, 36.45, 3, 1], [26.11, 28.62, 22.69, 34.41, 36.95, 5, 1], [26.36, 29.18, 38.47, 47.56, 37.0, 6, 0]]) {
    for (const a of [a0 + 0.15, a1 - 0.3]) box(M.steel, a, a + 0.15, b0 - 0.35, b1 + 0.35, 34.35, 34.6, ""); for (const b of [b0 + 0.4, (b0 + b1) / 2, b1 - 0.4]) box(M.steel, a0 + 0.1, a1 - 0.1, b - 0.1, b + 0.1, ROOF, 34.35, "bt");
    box(M.unit, a0, a1, b0, b1, 34.6, top, ""); box(M.white, a0 - 0.05, a1 + 0.05, b0 - 0.05, b1 + 0.05, top, top + 0.06, "");
    // panel seams on the long sides, a hooded intake and the fans on top
    for (let b = b0 + 1.2; b < b1 - 0.4; b += 1.2) { box(M.steel, a1, a1 + 0.025, b - 0.02, b + 0.02, 34.7, top - 0.1, "wbt"); box(M.steel, a0 - 0.025, a0, b - 0.02, b + 0.02, 34.7, top - 0.1, "ebt"); }
    const h = south ? b0 + 0.35 : b1 - 1.75; face(M.white, [[a1, top - 0.2, h], [a1 + 0.6, top - 0.85, h], [a1 + 0.6, top - 0.85, h + 1.4], [a1, top - 0.2, h + 1.4]], [1, 1, 0]); for (const [b, o] of [[h, -1], [h + 1.4, 1]]) face(M.unit, [[a1, top - 0.2, b], [a1 + 0.6, top - 0.85, b], [a1, top - 0.85, b]], [0, 0, o]); face(M.steel, [[a1, top - 0.85, h], [a1 + 0.6, top - 0.85, h], [a1 + 0.6, top - 0.85, h + 1.4], [a1, top - 0.85, h + 1.4]], [0, -1, 0]);
    for (let i = 0; i < fans; i++) { const a = (a0 + a1) / 2 + (i % 2 ? 0.52 : -0.52), b = south ? b1 - 0.6 - Math.floor(i / 2) * 0.95 : b0 + 0.6 + Math.floor(i / 2) * 0.95; post(M.steel, a, b, top + 0.06, top + 0.2, 0.36, 12); post(M.black, a, b, top + 0.2, top + 0.26, 0.27, 10); }
    // a short duct to the nearest skylight or the roof
    box(M.unit, a0 - 0.9, a0, (b0 + b1) / 2 - 0.4, (b0 + b1) / 2 + 0.4, ROOF, 35.3, "be");
  }
  // the tall flue between the first two units
  { const [a, b] = [29.31, 26.23]; box(M.steel, a - 0.4, a + 0.4, b - 0.4, b + 0.4, ROOF, 34.7); post(M.unit, a, b, 34.7, 39.6, 0.2, 12); post(M.steel, a, b, 39.6, 39.8, 0.28, 12); }

  // ======== the round water tank on its steel frame ========
  {
    const [a, b] = [15.44, 42.22], r = 3.0, y0 = 42.9, y1 = 48.5, q = 2.05;
    const posts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [a + i * q, b + j * q]);
    for (const [x, z] of posts) box(M.steel, x - 0.14, x + 0.14, z - 0.14, z + 0.14, ROOF, y0 - 0.55, "bt");
    /** A flat steel brace between two points, seen from both sides. */
    const strap = (p, t, w) => { for (const o of [1, -1]) { const side = Math.abs(t[0] - p[0]) > Math.abs(t[2] - p[2]) ? [0, 0, o] : [o, 0, 0]; const g = (v, dy) => [v[0] + side[0] * 0.03, v[1] + dy, v[2] + side[2] * 0.03]; face(M.steel, [g(p, -w), g(t, -w), g(t, w), g(p, w)], side); } };
    for (let i = 0; i < 4; i++) {
      const [p, t] = [posts[i], posts[(i + 1) % 4]];
      for (const y of [36.8, 39.7]) strap([p[0], y, p[1]], [t[0], y, t[1]], 0.13);
      for (const [lo, hi] of [[ROOF + 0.1, 36.8], [36.8, 39.7], [39.7, 42.3]]) { strap([p[0], lo, p[1]], [t[0], hi, t[1]], 0.06); strap([p[0], hi, p[1]], [t[0], lo, t[1]], 0.06); }
    }
    for (const o of [-1, 1]) box(M.steel, a - 2.7, a + 2.7, b + o * q - 0.15, b + o * q + 0.15, y0 - 0.55, y0 - 0.2, ""); for (let i = -3; i <= 3; i++) box(M.steel, a + i * 0.8 - 0.07, a + i * 0.8 + 0.07, b - 2.75, b + 2.75, y0 - 0.2, y0, "");
    post(M.stave, a, b, y0, y1, r, 32, r, false); for (let i = 0; i < 32; i++) { const t0 = i / 32 * 2 * Math.PI, t1 = (i + 1) / 32 * 2 * Math.PI; face(M.steel, [[a, y0, b], [a + Math.cos(t0) * r, y0, b + Math.sin(t0) * r], [a + Math.cos(t1) * r, y0, b + Math.sin(t1) * r]], [0, -1, 0]); }
    for (const y of [43.2, 43.75, 44.4, 45.2, 46.1, 47.1, 48.1]) post(M.steel, a, b, y, y + 0.07, r + 0.05, 32, r + 0.05, false);
    post(M.cone, a, b, y1, 50.3, r + 0.2, 24, 0); post(M.steel, a, b, 50.0, 50.5, 0.25, 10); post(M.unit, a, b, ROOF, y0 - 0.2, 0.22, 10, 0.22, false);
  }
  // the low platform and boxes beside the tank
  { const [a0, a1, b0, b1] = [19.06, 24.71, 38.62, 45.1]; for (const b of [b0, (b0 + b1) / 2, b1]) box(M.steel, a0, a1, b - 0.08, b + 0.08, 34.3, 34.5, ""); for (const a of [a0 + 0.1, a1 - 0.1]) box(M.steel, a - 0.08, a + 0.08, b0, b1, ROOF, 34.3, "bt"); }
  box(M.white, 21.84, 24.88, 42.22, 44.99, 34.55, 35.8, ""); box(M.unit, 21.41, 23.4, 39.03, 41.4, 34.55, 35.5, "");
  // small square roof vents, round valley vents between the skylights, and drains
  for (const [a, b] of [[6.13, 6.65], [11.99, 6.55], [17.85, 6.55], [23.71, 6.45], [29.57, 6.4], [12.08, 11.07], [18, 11.02], [1.31, 7.06], [29.83, 22.28]]) { box(M.unit, a - 0.16, a + 0.16, b - 0.16, b + 0.16, ROOF, 34.5, "bt"); box(M.white, a - 0.26, a + 0.26, b - 0.26, b + 0.26, 34.5, 34.68, ""); }
  for (const [a, b] of [[11.87, 13.03], [11.96, 19.5], [17.93, 19.5], [12, 25.98], [17.86, 25.88], [12.1, 32.3], [17.96, 32.3], [15.58, 47.15], [9.58, 46.54]]) { post(M.steel, a, b, ROOF, 34.75, 0.14, 8); post(M.steel, a, b, 34.75, 34.9, 0.26, 8); }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "180 N Wabash Ave";
  for (const [m, { p, t }] of bins) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
