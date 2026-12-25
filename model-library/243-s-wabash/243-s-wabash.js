/*
 * 243 S Wabash Ave, Loop: the Lyon & Healy Building, a nine-story music store of 1916 at the northeast corner of Wabash and Jackson.
 * OpenStreetMap calls it the Computing and Digital Media Center; DePaul University uses it now.
 *
 *   import { buildSouthWabash243, SOUTH_WABASH_243_CENTRE } from "./243-s-wabash.js";
 *   scene.add(buildSouthWabash243({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at the sidewalk.
 * Replaces OpenStreetMap way 35601477 only.
 *
 * Measured: the outline (OpenStreetMap); roof and penthouse heights (2022 LiDAR); the roof's plan (LiDAR and 2025 aerial).
 * Scaled: floor levels, bays, windows, moldings and the ground floor, from open photos of 2006-2026; the Jackson front and the
 * alley wall from street panoramas of June 2026.
 * Assumed: the Wabash front's north end bay, the penthouses' hidden sides, relief depths, grime.
 * Not drawn: the 'L', signs, lettering, banners, floodlights, sidewalk planters, the repair scaffold of 2026.
 * 30,956 triangles, 23 materials. Sources, licenses and notes: 243-s-wabash.md.
 */
export const SOUTH_WABASH_243_CENTRE = [-87.625608, 41.878492];
export const SOUTH_WABASH_243_BBOX = [-87.625932, 41.878349, -87.625267, 41.878627];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(SOUTH_WABASH_243_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - SOUTH_WABASH_243_CENTRE[1]) * KZ];
// The basemap outline this model replaces (way 35601477), in meters from the center
const OSM = [[-26.12, -13.64], [26.13, -14.72], [26.2, -10.52], [26.61, 13.96], [22.73, 14.05], [16.08, 14.21], [10.52, 14.34], [-0.43, 14.59], [-11.55, 14.85], [-25.55, 15.18], [-25.84, 0.77], [-25.94, -4.72], [-26.05, -10.02], [-26.12, -13.64]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function southWabash243BuildingFootprints(origin = SOUTH_WABASH_243_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [OSM.flatMap(([x, z]) => [x + cx, z + cz])];
}
export const southWabash243Site = southWabash243BuildingFootprints;

/*
 * The model is laid out on a rectangle: d = distance east from the Wabash front (0 to LEN), s = distance south from the north wall
 * (0 to W, the Jackson front). plan() stretches it onto the outline's four corners.
 */
const LEN = 52.2, W = 28.8;
const NW = [-26.12, -13.64], SW = [-25.55, 15.18], SE = [26.61, 13.96], NE = [26.13, -14.72];
const plan = (d, s) => { const u = d / LEN, v = s / W; return [0, 1].map((i) => (1 - u) * ((1 - v) * NW[i] + v * SW[i]) + u * ((1 - v) * NE[i] + v * SE[i])); };

/*
 * ---------- the fronts: 5 bays on Wabash ("w"), 9 on Jackson ("j"), and one finished like them on the alley ("e") ----------
 * bay: bay width; margin: wall before the first bay; half: half a street opening; second: second-floor window width;
 * pair: how far the end bays' two windows sit from the bay's middle, and half their width; orn: spacing of the belt's ornaments.
 */
const SIDES = {
  w: { len: W, n: 5, bay: 5.5, margin: 0.65, half: 2.0, second: 1.1, pair: [1.12, 0.58], orn: 1.1 },
  j: { len: LEN, n: 9, bay: 5.62, margin: 0.7, half: 2.2, second: 1.23, pair: [1.26, 0.68], orn: 0.93 },
  e: { len: 7.46, n: 1, bay: 5.62, margin: 0.92, half: 2.08, second: 1.18, pair: [1.26, 0.66], orn: 0.93 },
};
const DOORS_J = [2, 4, 6, 7, 8];                                             // the Jackson bays with a pair of doors, counted from 0 at Wabash
// ---------- heights, meters above the sidewalk ----------
const OPEN = 5.8, SECOND = [7.85, 10.1], BELT = [10.4, 11.5], BELT2 = [25.95, 26.55], CAP = 37.3, TOP = 39.2, ROOF = 38.7;
const MIDDLE = [[11.8, 14.25], [15.6, 18.0], [19.35, 21.8], [23.2, 25.6]];   // [sill, head] of the four brick floors
const UPPER = [[27.0, 29.3], [30.8, 33.0], [34.6, 36.8]];                    // [sill, head] of the three floors behind the pilasters

export function buildSouthWabash243({ THREE, origin = SOUTH_WABASH_243_CENTRE } = {}) {
  let seed = 1916;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  /** Paints a repeating canvas texture. */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** Rows of blocks or bricks: color, joint color, columns, rows, spread of shades, joint width in pixels, grime streaks, share of replaced pale blocks. */
  const courses = (c, joint, cols, rows, spread, j, grime, pale = 0) => paint(512, 512, (g, w, h) => {
    g.fillStyle = joint; g.fillRect(0, 0, w, h);
    const bw = w / cols, bh = h / rows;
    // each block gets its own slight shade; odd rows shift half a block
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      g.fillStyle = pale && rnd() < pale ? "rgb(219,213,197)" : rgb(c, 1 - spread / 2 + rnd() * spread);
      for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + j / 2, r * bh + j / 2, bw - j, bh - j);
    }
    for (let i = 0; i < grime; i++) { g.fillStyle = "rgba(70,60,46," + (0.015 + rnd() * 0.035) + ")"; g.fillRect(rnd() * w, rnd() * h, 5 + rnd() * 30, 40 + rnd() * 150); }
  });
  const rustMap = courses([203, 194, 170], "#8f8670", 4, 8, 0.12, 7, 14, 0.08);
  const glazeMap = courses([231, 227, 214], "#d2ccba", 10, 32, 0.05, 1.2, 10);
  const terraMap = courses([226, 221, 206], "#bdb6a2", 4, 6, 0.05, 2.5, 12);
  const buffMap = courses([174, 147, 112], "#998163", 10, 32, 0.14, 1.2, 40);
  const grayMap = courses([205, 203, 193], "#b7b3a6", 10, 32, 0.12, 1.2, 40);
  // The north wall in one picture: buff brick with the pale, worn patches of old whitewash near the ground
  const northMap = paint(1024, 768, (g, w, h) => {
    g.fillStyle = "#ab8f6b"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { g.fillStyle = "rgba(" + (rnd() < 0.5 ? "90,62,36" : "222,196,150") + "," + (0.04 + rnd() * 0.1) + ")"; g.fillRect(0, y, w, 1.5); }
    for (let i = 0; i < 420; i++) { g.fillStyle = "rgba(" + (i % 2 ? "120,84,52" : "206,178,134") + ",0.09)"; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 90, 6 + rnd() * 40); }
    for (let i = 0; i < 900; i++) { const y = h - Math.pow(rnd(), 1.7) * h * 0.2; g.fillStyle = "rgba(226,214,190," + (0.05 + rnd() * 0.13) + ")"; g.fillRect(rnd() * w, y, 10 + rnd() * 46, 3 + rnd() * 9); }
  });
  // The main roof in one picture: a white membrane with faint seams and a few stains, placed as in the 2025 aerial
  const roofMap = paint(1024, 565, (g, w, h) => {
    const X = (d) => d / LEN * w, Y = (s) => s / W * h;
    g.fillStyle = "#e4e4df"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 150; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,0.16)" : "rgba(126,120,104,0.045)"; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 90, 10 + rnd() * 60); }
    for (let d = 1.8; d < LEN; d += 1.8) { g.fillStyle = "rgba(120,120,116,0.22)"; g.fillRect(X(d), 0, 1, h); }
    for (const [d, s, r] of [[12.4, 22.4, 1.9], [1.9, 4.2, 0.9], [28.4, 22.2, 0.9], [34.4, 23.2, 1.1], [14, 10.8, 1.4], [27, 14.6, 0.9]]) for (let i = 0; i < 26; i++) {
      const t = rnd() * 6.28, k = Math.sqrt(rnd()) * r; g.fillStyle = "rgba(150,140,112,0.10)"; g.beginPath(); g.arc(X(d + Math.cos(t) * k), Y(s + Math.sin(t) * k * 0.6), 4 + rnd() * 9, 0, 7); g.fill();
    }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    rust: mat("rusticated stone base", 0xffffff, 0.9, rustMap), glaze: mat("cream glazed brick", 0xffffff, 0.8, glazeMap), terra: mat("terra cotta blocks", 0xffffff, 0.8, terraMap),
    trim: mat("terra cotta moldings", 0xe0dac7, 0.8), aged: mat("weathered cornice", 0xa39b86, 0.9), leaf: mat("carved capitals", 0xcfc5a8, 0.85), reveal: mat("smooth stone in the recesses", 0xcfc6ae, 0.9),
    north: mat("north wall brick", 0xffffff, 0.95, northMap), buff: mat("buff brick", 0xffffff, 0.95, buffMap), gray: mat("pale gray alley brick", 0xffffff, 0.95, grayMap), roof: mat("white roof", 0xffffff, 0.95, roofMap), white: mat("white roofing", 0xe3e3de, 0.9),
    frame: mat("dark window frames", 0x3a3936, 0.7), glass: mat("window glass", 0x5b6562, 0.5, null, 0.1), shop: mat("ground floor glass", 0x4c5552, 0.5, null, 0.1), band: mat("dark metal bands", 0x57534d, 0.7, null, 0.1),
    blue: mat("blue column", 0x2f86c8, 0.7), door: mat("doors", 0x25262a, 0.6, null, 0.1), iron: mat("fire escapes", 0x33322f, 0.8, null, 0.1), coping: mat("rusty coping", 0x8a5a43, 0.9),
    unit: mat("roof equipment", 0xc9cbc6, 0.75, null, 0.1), steel: mat("roof steel", 0x8b8c88, 0.8, null, 0.1), dark: mat("fans and vents", 0x4a4032, 0.9),
  };
  // meters for each repeat of a texture
  const TILE = new Map([[M.rust, [3.66, 3.6]], [M.glaze, [2.4, 2.4]], [M.terra, [3.6, 3.6]], [M.buff, [2.4, 2.4]], [M.gray, [2.4, 2.4]], [M.north, [LEN, TOP]], [M.roof, [LEN, -W]]]);
  const bins = new Map();                                   // positions and texture coordinates for each material

  // ======== parts, in (d, y, s) ========
  /** A flat face with 3 or 4 corners, turned to face "out"; the texture is laid on in meters. */
  const face = (m, p, out) => {
    const a = [0, 1, 2].map((i) => p[1][i] - p[0][i]), b = [0, 1, 2].map((i) => p[2][i] - p[0][i]);
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    // plan() keeps the handedness of (d, y, s), so the winding can be settled here
    const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    const o = p.length === 3 ? (flip ? [0, 2, 1] : [0, 1, 2]) : (flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const bin = bins.get(m), [tu, tv] = TILE.get(m) || [4, 4], up = Math.abs(n[1]) > Math.max(Math.abs(n[0]), Math.abs(n[2])), ew = Math.abs(n[0]) > Math.abs(n[2]);
    for (const i of o) { const [d, y, s] = p[i], [x, z] = plan(d, s); bin.p.push(x, y, z); bin.t.push((up || !ew ? d : s) / tu, (up ? s : y) / tv); }
  };
  /** An upright box; "skip" names faces to leave out: w, e, n, s, b, t. */
  const box = (m, d0, d1, y0, y1, s0, s1, skip = "b") => {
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

  // ======== parts on a street front, in (u along it, y, o out from it) ========
  // u runs south on Wabash ("w"), east on Jackson ("j") and north on the alley ("e"), each from where the last one ends
  const P = (side, u, y, o) => (side === "w" ? [-o, y, u] : side === "j" ? [u, y, W + o] : [LEN + o, y, W - u]);
  const OUT = { w: [-1, 0, 0], j: [0, 0, 1], e: [1, 0, 0] }, ALONG = { w: [0, 0, 1], j: [1, 0, 0], e: [0, 0, -1] }, neg = (v) => v.map((x) => -x);
  /** An upright rectangle facing the street. */
  const front = (side, m, u0, u1, y0, y1, o) => face(m, [P(side, u0, y0, o), P(side, u1, y0, o), P(side, u1, y1, o), P(side, u0, y1, o)], OUT[side]);
  /** An upright cheek at u, from depth o0 to o1, facing along the front (dir 1) or back (-1). */
  const cheek = (side, m, u, y0, y1, o0, o1, dir) => face(m, [P(side, u, y0, o0), P(side, u, y0, o1), P(side, u, y1, o1), P(side, u, y1, o0)], dir > 0 ? ALONG[side] : neg(ALONG[side]));
  /** A level strip facing up or down. */
  const level = (side, m, u0, u1, y, o0, o1, up) => face(m, [P(side, u0, y, o0), P(side, u1, y, o0), P(side, u1, y, o1), P(side, u0, y, o1)], [0, up ? 1 : -1, 0]);
  /*
   * A box on a front, from depth o0 out to o1, without a back. One that reaches a street corner is mitered: the Wabash piece
   * turns the southwest corner and the Jackson piece starts behind it; the Jackson piece turns the southeast corner the same way.
   * Its end faces stop at the wall there and at the two far ends.
   */
  const fb = (side, m, u0, u1, y0, y1, o0, o1, skip = "") => {
    const L = SIDES[side].len, atStart = u0 <= 0, atEnd = u1 >= L, end = side !== "e" && atEnd ? L + o1 : u1;
    front(side, m, u0, end, y0, y1, o1);
    if (!skip.includes("l") && !(side !== "w" && atStart)) cheek(side, m, u0, y0, y1, atStart ? 0 : o0, o1, -1);
    if (!skip.includes("r")) cheek(side, m, end, y0, y1, atEnd ? 0 : o0, o1, 1);
    if (!skip.includes("t")) level(side, m, u0, end, y1, o0, o1, true);
    if (!skip.includes("b")) level(side, m, u0, end, y0, o0, o1, false);
  };
  /** An oval plaque on a front. */
  const oval = (side, m, u, y, o0, o1, ru, ry, n = 14) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, at = (t, o) => P(side, u + Math.cos(t) * ru, y + Math.sin(t) * ry, o), c = Math.cos((a + b) / 2), al = ALONG[side];
      face(m, [P(side, u, y, o1), at(a, o1), at(b, o1)], OUT[side]);
      face(m, [at(a, o1), at(b, o1), at(b, o0), at(a, o0)], [al[0] * c, Math.sin((a + b) / 2), al[2] * c]);
    }
  };
  /** A wall from y0 to y1 at depth o with a row of double-hung windows cut into it. */
  const windows = (side, m, u0, u1, y0, y1, list, sill, head, o, deep) => {
    front(side, m, u0, u1, y0, sill, o); front(side, m, u0, u1, head, y1, o);
    let last = u0; const g = o - deep, f = 0.07, mid = (sill + head) / 2;
    for (const [a, b] of list) {
      front(side, m, last, a, sill, head, o); last = b;
      cheek(side, M.trim, a, sill, head, g, o, 1); cheek(side, M.trim, b, sill, head, g, o, -1);
      level(side, M.trim, a, b, sill, g, o, true); level(side, M.trim, a, b, head, g, o, false);
      front(side, M.glass, a, b, sill, head, g);
      // the sash: two stiles, a top, a bottom and a meeting rail, all just in front of the glass
      front(side, M.frame, a, a + f, sill, head, g + 0.05); front(side, M.frame, b - f, b, sill, head, g + 0.05);
      for (const [p, q] of [[sill, sill + 0.1], [mid - 0.045, mid + 0.045], [head - f, head]]) front(side, M.frame, a + f, b - f, p, q, g + 0.05);
    }
    front(side, m, last, u1, sill, head, o);
  };

  for (const side of ["w", "j", "e"]) {
    const { len, n, bay, margin, half: HALF, second, pair, orn } = SIDES[side], line = (k) => margin + k * bay, centre = (k) => margin + (k + 0.5) * bay;
    /** Three windows side by side in a bay. */
    const three = (k, w, post3) => [-1, 0, 1].map((i) => { const c = centre(k) + i * (w + post3); return [c - w / 2, c + w / 2]; });
    const bays = [...Array(n).keys()];

    // ======== street level: deep openings between banded piers ========
    const DEEP = 1.1;
    // on Wabash the two northern bays are one opening, the entrance
    const openings = side === "w" ? [[centre(0) - HALF, centre(1) + HALF, "entrance"], [centre(2) - HALF, centre(2) + HALF, "doors"], ...[3, 4].map((k) => [centre(k) - HALF, centre(k) + HALF, "window"])]
      : side === "j" ? bays.map((k) => [centre(k) - HALF, centre(k) + HALF, DOORS_J.includes(k) ? "doors" : "window"]) : [[centre(0) - HALF, centre(0) + HALF, "louver"]];
    let last = 0;
    for (const [a, b] of [...openings, [len, len]]) {
      // the pier before this opening: a wall face, a plinth, and raised blocks between beaded edges
      front(side, M.reveal, last, a, 0, OPEN, 0);
      const p0 = last + (last ? 0.16 : 0), p1 = a - (a < len ? 0.16 : 0);
      fb(side, M.reveal, last, a, 0, 1.0, -0.02, 0.1);
      for (let i = 0; i < 10; i++) { const y = 1.05 + i * 0.475; fb(side, M.rust, p0, p1, y, y + 0.43, 0, 0.07); }
      for (const u of [last && last + 0.07, a < len && a - 0.07]) if (u) for (let y = 1.08; y < OPEN - 0.1; y += 0.235) fb(side, M.trim, u - 0.035, u + 0.035, y, y + 0.14, 0, 0.05, "b");
      last = b;
    }
    for (const [a, b, kind] of openings) {
      if (kind === "louver") {
        // on the alley the opening is closed with blocks up to 3.4 m, with dark louvers above
        const lo = 3.4, back = -0.3; front(side, M.reveal, a, b, 0, lo, 0); level(side, M.reveal, a, b, lo, back, 0, true); level(side, M.reveal, a, b, OPEN, back, 0, false);
        for (let i = 0; i < 5; i++) { const y = 1.05 + i * 0.475; fb(side, M.rust, a - 0.16, b + 0.16, y, y + 0.43, 0, 0.09, "lr"); }
        cheek(side, M.reveal, a, lo, OPEN, back, 0, 1); cheek(side, M.reveal, b, lo, OPEN, back, 0, -1); front(side, M.frame, a, b, lo, OPEN, back);
        for (let y = lo + 0.12; y < OPEN - 0.1; y += 0.2) fb(side, M.steel, a, b, y, y + 0.05, back, back + 0.12, "lr");
        for (const u of [a + (b - a) / 3, b - (b - a) / 3]) fb(side, M.frame, u - 0.04, u + 0.04, lo, OPEN, back, back + 0.18, "tb");
        continue;
      }
      const deep = kind === "entrance" ? 2.2 : DEEP;
      cheek(side, M.reveal, a, 0, OPEN, -deep, 0, 1); cheek(side, M.reveal, b, 0, OPEN, -deep, 0, -1); level(side, M.reveal, a, b, OPEN, -deep, 0, false);
      front(side, M.shop, a, b, 0, OPEN, -deep);
      const bar = (u, y0, y1, t = 0.04) => fb(side, M.frame, u - t, u + t, y0, y1, -deep, -deep + 0.08, "tb"), rail = (y) => fb(side, M.frame, a, b, y - 0.04, y + 0.04, -deep, -deep + 0.1, "lr");
      if (kind === "entrance") {
        // the two-bay entrance: a dark band across the front, one blue column, glass and doors at the back
        level(side, M.reveal, a, b, 0.03, -deep, 0, true);
        fb(side, M.band, a, b, 2.95, 3.55, -0.3, 0.12); fb(side, M.band, a, b, 5.68, 5.79, -deep, -deep + 0.1, "lrt");
        const [cd, , cs] = P(side, line(1), 0, -0.85); post(M.blue, cd, cs, 0.03, OPEN, 0.36, 24);
        for (let i = 0; i <= 8; i++) bar(a + 0.05 + i * (b - a - 0.1) / 8, 0, OPEN); for (const y of [2.45, 3.25, 4.55]) rail(y);
        for (let i = 3; i < 7; i++) { const u = a + 0.05 + i * (b - a - 0.1) / 8; fb(side, M.door, u + 0.08, u + 1.1, 0.05, 2.35, -deep, -deep + 0.05, "b"); front(side, M.shop, u + 0.24, u + 0.94, 0.4, 2.2, -deep + 0.07); }
        continue;
      }
      // a dark band between the shop window and the mezzanine window above it
      fb(side, M.band, a, b, 3.12, 3.72, -deep, -0.3, "lr");
      const sill = 1.05, slope = (u0, u1) => {
        face(M.reveal, [P(side, u0, 0.35, -0.06), P(side, u1, 0.35, -0.06), P(side, u1, sill, -deep + 0.12), P(side, u0, sill, -deep + 0.12)], [OUT[side][0], 1, OUT[side][2]]);
        front(side, M.reveal, u0, u1, 0, 0.35, -0.06); level(side, M.reveal, u0, u1, sill, -deep, -deep + 0.12, true);
      };
      if (kind === "window") slope(a, b);
      else {
        // a pair of doors in the middle with sloped sills at each side
        const c = (a + b) / 2;
        for (const [u0, u1, q] of [[a, c - 1.0, 1], [c + 1.0, b, -1]]) { slope(u0, u1); const u = q > 0 ? u1 : u0; face(M.reveal, [P(side, u, 0, -0.06), P(side, u, 0.35, -0.06), P(side, u, sill, -deep + 0.12), P(side, u, 0, -deep)], q > 0 ? ALONG[side] : neg(ALONG[side])); }
        for (const u of [c - 0.94, c + 0.04]) { fb(side, M.door, u, u + 0.9, 0.05, 2.3, -deep, -deep + 0.05, "b"); front(side, M.shop, u + 0.14, u + 0.76, 0.4, 2.15, -deep + 0.07); }
        level(side, M.reveal, c - 1.0, c + 1.0, 0.03, -deep, 0, true); rail(2.4);
      }
      // the window's divisions, with a rail in each half: on Wabash a narrow light at the north and two wide ones; on Jackson a wide one between two narrow ones
      const c = (a + b) / 2, lights = side === "w" ? [a + 0.05, a + 0.85, a + 2.45, b - 0.05] : [a + 0.05, c - 0.97, c + 0.97, b - 0.05];
      for (const u of lights) { bar(u, kind === "doors" ? 2.4 : sill, 3.12); bar(u, 3.72, OPEN); }
      // the side lights beside the Jackson doors come down to the sloped sills
      if (kind === "doors" && side === "j") for (const [p, q] of [[a, c - 1.0], [c + 1.0, b]]) { fb(side, M.frame, p, q, sill, sill + 0.09, -deep, -deep + 0.1, "lr"); for (const u of [p + 0.04, q - 0.04]) bar(u, sill, 2.4); }
      if (kind === "window") { rail(sill + 0.05); rail(2.2); } rail(3.8); rail(4.75); rail(OPEN - 0.05);
    }

    // ======== the block-faced wall over the openings, with the second floor's windows ========
    windows(side, M.rust, 0, len, OPEN, BELT[0], bays.flatMap((k) => three(k, second, 0.3)), ...SECOND, 0, 0.28);
    for (const k of bays) {
      const c = centre(k), h = 1.5 * second + 0.4, m = (second + 0.3) / 2;
      // the wide dark posts between the three windows and the pale molding round them
      for (const o of [-m, m]) front(side, M.frame, c + o - 0.15, c + o + 0.15, ...SECOND, 0.03);
      for (const o of [-1, 1]) fb(side, M.trim, c + o * h - 0.09, c + o * h + 0.09, SECOND[0], SECOND[1] + 0.12, 0, 0.06, "b");
      fb(side, M.trim, c - h - 0.09, c + h + 0.09, SECOND[1] + 0.12, SECOND[1] + 0.24, 0, 0.07); fb(side, M.trim, c - h - 0.12, c + h + 0.12, SECOND[0] - 0.16, SECOND[0], 0, 0.1);
    }
    if (side === "w") { const u = centre(3) + 0.5; oval(side, M.trim, u, 6.85, 0, 0.12, 0.42, 0.66); oval(side, M.reveal, u, 6.85, 0.12, 0.18, 0.3, 0.52); }
    // Jackson has one too, over the doors at number 64, tucked up against the window sill
    if (side === "j") { const u = centre(7); oval(side, M.trim, u, 7.15, 0, 0.2, 0.43, 0.65); oval(side, M.reveal, u, 7.15, 0.2, 0.26, 0.31, 0.51); }

    // the belt over the second floor: a dull frieze with small brackets, dentils and a ledge
    front(side, M.aged, 0, len, ...BELT, 0); fb(side, M.trim, 0, len, 10.36, 10.46, 0, 0.1); fb(side, M.trim, 0, len, 10.98, 11.06, 0, 0.14);
    for (let i = 0, q = Math.round(len / orn); i < q; i++) { const u = (i + 0.5) * len / q; fb(side, M.trim, u - 0.09, u + 0.09, 10.56, 10.98, 0, 0.13, "t"); }
    for (let i = 0, q = Math.round(len / 0.32); i < q; i++) { const u = (i + 0.5) * len / q; fb(side, M.trim, u - 0.08, u + 0.08, 11.06, 11.2, 0, 0.26, "t"); }
    fb(side, M.trim, 0, len, 11.2, 11.34, 0, 0.42); fb(side, M.aged, 0, len, 11.34, 11.5, 0, 0.52);

    // ======== four floors of glazed brick: two single windows in the end bays, three together in the rest ========
    const edge = [BELT[1], 14.9, 18.7, 22.5, BELT2[0]];
    for (const [f, [y0, y1]] of MIDDLE.entries()) {
      const list = bays.flatMap((k) => (k === 0 || k === n - 1 ? [-pair[0], pair[0]].map((o) => [centre(k) + o - pair[1], centre(k) + o + pair[1]]) : three(k, 1.12, 0.28)));
      windows(side, M.glaze, 0, len, edge[f], edge[f + 1], list, y0, y1, 0, 0.24);
      for (const k of bays) {
        // a pale sill, and the terra cotta posts between grouped windows
        if (k === 0 || k === n - 1) { for (const o of [-pair[0], pair[0]]) fb(side, M.trim, centre(k) + o - pair[1] - 0.1, centre(k) + o + pair[1] + 0.1, y0 - 0.14, y0, 0, 0.09); continue; }
        fb(side, M.trim, centre(k) - 2.08, centre(k) + 2.08, y0 - 0.14, y0, 0, 0.09);
        for (const o of [-0.7, 0.7]) front(side, M.trim, centre(k) + o - 0.14, centre(k) + o + 0.14, y0, y1, 0.03);
      }
    }
    // the belt under the pilasters
    front(side, M.trim, 0, len, ...BELT2, 0); fb(side, M.trim, 0, len, 25.95, 26.1, 0, 0.12); fb(side, M.trim, 0, len, 26.1, 26.3, 0, 0.26); fb(side, M.aged, 0, len, 26.3, 26.55, 0, 0.42);

    // ======== three floors of windows between Corinthian pilasters ========
    const IN = -0.32, HP = 0.65, FACE = 0.1, wallEdge = [BELT2[1], 30.0, 33.8, CAP];
    for (const [f, [y0, y1]] of UPPER.entries()) for (const k of bays) {
      const c = centre(k), a = line(k) + HP, b = line(k + 1) - HP;
      windows(side, M.terra, a, b, wallEdge[f], wallEdge[f + 1], three(k, 1.14, 0.24), y0, y1, IN, 0.2);
      for (const o of [-0.69, 0.69]) fb(side, M.trim, c + o - 0.07, c + o + 0.07, y0, y1, IN, IN + 0.13, "bt");   // slim colonnettes
      fb(side, M.trim, a, b, y0 - 0.13, y0, IN, IN + 0.1, "lr"); fb(side, M.trim, a, b, y1 + 0.02, y1 + 0.13, IN, IN + 0.07, "lr");
      if (f) for (const i of [-1, 0, 1]) fb(side, M.trim, c + i * 1.38 - 0.5, c + i * 1.38 + 0.5, UPPER[f - 1][1] + 0.42, y0 - 0.38, IN, IN + 0.05);   // a raised panel under each window
    }
    for (const k of bays) { level(side, M.trim, line(k) + HP, line(k + 1) - HP, CAP, IN, 0, false); level(side, M.trim, line(k) + HP, line(k + 1) - HP, BELT2[1], IN, 0, true); }
    for (let k = 0; k <= n; k++) {
      const a = k ? line(k) - HP : 0, b = k < n ? line(k) + HP : len, end = k === 0 || k === n;
      const pa = a + (k ? 0 : 0.0), g = 0.14;
      fb(side, M.trim, pa, b, BELT2[1], 26.95, IN, FACE + 0.1, "b"); fb(side, M.trim, pa, b, 26.95, 27.1, IN, FACE + 0.05, "b");
      fb(side, M.terra, pa, b, 27.1, 35.85, IN, FACE, "bt");
      front(side, M.glaze, pa + g, b - g, 27.35, 35.6, FACE + 0.03);                                                 // the brick panel up the shaft
      fb(side, M.trim, pa, b, 35.85, 35.98, IN, FACE + 0.08);
      // the capital: a plain bell, two rows of leaves that lean outward, scrolls at the corners and a slab on top
      fb(side, M.leaf, pa, b, 35.98, 37.1, IN, FACE + 0.02, "bt"); fb(side, M.trim, pa, b, 37.1, CAP, IN, FACE + 0.3, "");
      const wide = b - a, leaves = Math.max(4, Math.round(wide / 0.32));
      for (const [y, tall, q, shift] of [[35.98, 0.5, 0.17, 0], [36.35, 0.52, 0.24, 0.5]]) for (let i = 0; i < leaves - (shift ? 1 : 0); i++) {
        const u = a + (i + 0.5 + shift) * wide / leaves, h = wide / leaves * 0.42, o = FACE + 0.03;
        const lo = [P(side, u - h, y, o), P(side, u + h, y, o)], hi = [P(side, u + h * 0.8, y + tall, o + q), P(side, u - h * 0.8, y + tall, o + q)], tip = P(side, u, y + tall - 0.14, o + q + 0.05), up = OUT[side];
        face(M.leaf, [...lo, ...hi], up); face(M.leaf, [hi[0], hi[1], tip], up);
        face(M.leaf, [hi[1], hi[0], P(side, u + h * 0.8, y + tall, o), P(side, u - h * 0.8, y + tall, o)], [0, 1, 0]);
        face(M.leaf, [lo[0], hi[1], P(side, u - h * 0.8, y + tall, o)], neg(ALONG[side])); face(M.leaf, [lo[1], hi[0], P(side, u + h * 0.8, y + tall, o)], ALONG[side]);
      }
      for (const u of [a + 0.17, b - 0.17]) oval(side, M.leaf, u, 36.95, FACE + 0.02, FACE + 0.27, 0.17, 0.17, 10);
    }

    // ======== the plain band where the old cornice was ========
    front(side, M.terra, 0, len, CAP, TOP, 0); fb(side, M.trim, 0, len, CAP, 37.45, 0, 0.12, "b"); fb(side, M.trim, 0, len, 38.05, 38.13, 0, 0.05);
  }

  // ======== north wall and alley wall ========
  face(M.north, [[0, 0, 0], [LEN, 0, 0], [LEN, TOP, 0], [0, TOP, 0]], [0, 0, -1]);
  for (const [d, y, w, h] of [[9.5, 7.6, 1.0, 0.5], [16.5, 9.4, 0.9, 0.5], [27, 7.2, 1.2, 0.6], [38, 9.8, 0.9, 0.5]]) box(M.frame, d, d + w, y, y + h, -0.05, 0, "s");   // small louvers
  /*
   * The alley wall north of its one finished bay: pale gray brick, two windows by themselves, a blank stretch, then two groups of
   * three on every floor. u is measured north from Jackson.
   */
  const U0 = SIDES.e.len, singles = [[7.66, 8.86], [10.5, 11.6]], groups = [[18.7, 19.75, 20.2, 21.25, 21.7, 22.75], [23.8, 24.85, 25.25, 26.3, 26.7, 27.75]];
  const alley = [...singles, ...groups.flatMap((g) => [[g[0], g[1]], [g[2], g[3]], [g[4], g[5]]])], rows = [SECOND, ...MIDDLE, ...UPPER];
  front("e", M.gray, U0, W, 0, 7.0, 0);
  rows.forEach(([y0, y1], i) => {
    windows("e", M.gray, U0, W, i ? (rows[i - 1][1] + y0) / 2 : 7.0, i < rows.length - 1 ? (y1 + rows[i + 1][0]) / 2 : TOP, alley, y0, y1, 0, 0.22);
    for (const [a, b] of [...singles, ...groups.map((g) => [g[0], g[5]])]) box(M.trim, LEN, LEN + 0.08, y0 - 0.13, y0, W - b - 0.08, W - a + 0.08, "w");   // sills
  });
  // low down: a louvered opening, a small window, a loading door and the black guard panel along the foot of the wall
  const flat = (m, a, b, y0, y1, o) => box(m, LEN, LEN + o, y0, y1, W - b, W - a, "wb");
  flat(M.frame, 7.7, 8.8, 3.45, 5.5, 0.06); for (let y = 3.55; y < 5.4; y += 0.2) flat(M.steel, 7.76, 8.74, y, y + 0.05, 0.13);
  flat(M.frame, 10.6, 11.5, 4.6, 5.8, 0.06); flat(M.steel, 18.4, 24.4, 0, 2.9, 0.07);
  flat(M.door, 0.35, 17.6, 0, 1.65, 0.17);
  // one short fire escape under the north windows: a landing at the mezzanine, one at the second floor, and a stair between them
  const F0 = 17.4, F1 = 22.9, OUTER = LEN + 1.7, iron = (d0, d1, y0, y1, a, b) => box(M.iron, d0, d1, y0, y1, W - b, W - a, "");
  for (const [y, a, b] of [[3.9, F0, F1], [6.6, F0, F0 + 2.0]]) {
    iron(LEN, OUTER, y, y + 0.08, a, b);
    for (const r of [0.55, 1.05]) { iron(OUTER - 0.04, OUTER, y + r, y + r + 0.04, a, b); for (const u of y > 5 ? [a] : [a, b - 0.04]) iron(LEN, OUTER - 0.04, y + r, y + r + 0.04, u, u + 0.04); }
    for (let k = 0, q = Math.round((b - a) / 0.9); k <= q; k++) { const u = a + 0.02 + k * (b - a - 0.04) / q; iron(OUTER - 0.035, OUTER - 0.005, y + 0.08, y + 1.05, u - 0.015, u + 0.015); }
  }
  iron(LEN, LEN + 0.8, 6.6, 6.68, F0 + 2.0, F1); iron(LEN + 0.76, LEN + 0.8, 7.65, 7.69, F0 + 2.0, F1); iron(LEN + 0.76, LEN + 0.8, 7.15, 7.19, F0 + 2.0, F1); iron(LEN, LEN + 0.76, 7.65, 7.69, F1 - 0.04, F1);   // the way along the windows
  for (const d of [LEN + 0.92, OUTER - 0.06]) for (const o of [-1, 1]) face(M.iron, [[d + o * 0.02, 3.98, W - F1 + 0.5], [d + o * 0.02, 4.22, W - F1 + 0.5], [d + o * 0.02, 6.6, W - F0 - 2.0], [d + o * 0.02, 6.36, W - F0 - 2.0]], [o, 0, 0]);
  for (let k = 1; k < 13; k++) { const f = k / 13, u = F1 - 0.5 + (F0 + 2.0 - F1 + 0.5) * f, y = 3.98 + 2.6 * f; iron(LEN + 0.95, OUTER - 0.09, y - 0.02, y + 0.02, u - 0.12, u + 0.12); }

  // ======== the main roof and its low parapet ========
  const T = 0.35, CT = TOP + 0.1;
  face(M.roof, [[T, ROOF, T], [LEN - T, ROOF, T], [LEN - T, ROOF, W - T], [T, ROOF, W - T]], [0, 1, 0]);
  box(M.white, T - 0.02, T, ROOF, TOP, T, W - T, "wbtns"); box(M.white, T, LEN - T, ROOF, TOP, W - T, W - T + 0.02, "sbtwe");
  box(M.trim, -0.07, T, TOP, CT, -0.03, W + 0.07, ""); box(M.trim, T, LEN + 0.03, TOP, CT, W - T, W + 0.07, "w");
  box(M.trim, T, 11.8, TOP, CT, -0.03, T, "we"); box(M.white, T, 11.8, ROOF, TOP, T - 0.02, T, "nbtwe");
  box(M.trim, LEN - T, LEN + 0.03, TOP, CT, 22.8, W - T, "ns"); box(M.white, LEN - T, LEN - T + 0.02, ROOF, TOP, 22.8, W - T, "ebtns");

  // ======== penthouses, from the LiDAR and the aerial ========
  const E = LEN - 0.03, B = ROOF - 0.2;
  /** A brick penthouse with a white roof inside a slim edge; it starts at the parapet's level where it meets an outer wall. */
  const house = (m, d0, d1, s0, s1, top, edge) => { box(m, d0, d1, B, top, s0, s1, "bt"); box(edge, d0 - 0.06, d1 + 0.06, top, top + 0.14, s0 - 0.06, s1 + 0.06, "b"); box(M.white, d0 + 0.25, d1 - 0.25, top + 0.14, top + 0.19, s0 + 0.25, s1 - 0.25); };
  // the long bar and the wider block at the northeast, as one L-shaped penthouse
  box(M.buff, 11.8, 34.1, B, 43.2, 0.03, 6.9, "bte"); box(M.buff, 34.1, E, B, 43.2, 0.03, 11.2, "btwe"); box(M.gray, 34.1, E, B, 43.2, 0.03, 11.2, "wnsbt"); face(M.buff, [[34.1, B, 6.9], [34.1, B, 11.2], [34.1, 43.2, 11.2], [34.1, 43.2, 6.9]], [-1, 0, 0]);
  box(M.trim, 11.74, 34.04, 43.2, 43.34, -0.03, 6.96, "be"); box(M.trim, 34.04, E + 0.06, 43.2, 43.34, -0.03, 11.26, "b");
  box(M.white, 12.05, 33.9, 43.34, 43.4, 0.25, 6.7); box(M.white, 34.3, E - 0.25, 43.34, 43.4, 0.25, 11.0);
  // the tall elevator and tank tower, its lower half to the west, and the small block beside it
  house(M.gray, 43.5, E, 11.4, 17.7, 56.9, M.coping); house(M.gray, 39.8, 43.4, 11.4, 17.7, 46.9, M.coping); house(M.gray, 45.7, E, 18.0, 22.8, 43.3, M.trim);
  for (const y of [47.2, 51.4]) box(M.trim, 43.42, E + 0.05, y, y + 0.12, 11.33, 17.77);
  for (const [d, s] of [[41, 17.7], [47.4, 22.8]]) { box(M.steel, d, d + 0.95, ROOF, ROOF + 2.1, s, s + 0.05, "nb"); box(M.trim, d - 0.1, d + 1.05, ROOF + 2.1, ROOF + 2.22, s, s + 0.14, "n"); }
  for (const d of [15, 20.5, 26]) { box(M.frame, d, d + 1.6, 40.3, 41.7, 6.9, 6.95, "n"); box(M.glass, d + 0.1, d + 1.5, 40.4, 41.6, 6.95, 7.0, "n"); }
  // equipment on the bar
  box(M.unit, 20.2, 22.7, 43.38, 45.0, 0.5, 2.8); box(M.unit, 22.95, 24.7, 43.38, 44.5, 1.6, 3.4); box(M.dark, 20.17, 20.2, 43.7, 44.7, 0.8, 2.5, "eb"); box(M.steel, 22.7, 22.95, 43.7, 44.2, 1.9, 2.6, "bwe");

  // ======== cooling units with round fans, on steel feet ========
  for (const [d0, d1, s0, s1, top, nd, ns] of [[29.3, 32.5, 13.2, 16.9, 41.0, 3, 2], [29.5, 32.0, 18.2, 21.9, 42.0, 2, 2], [32.9, 37.9, 19.8, 22.5, 42.0, 4, 2], [35.6, 39.4, 13.4, 16.9, 40.7, 4, 3], [38.6, 40.5, 20.2, 23.1, 41.2, 2, 3]]) {
    const lo = ROOF + 0.45;
    for (const d of [d0 + 0.15, d1 - 0.15]) for (const s of [s0 + 0.15, s1 - 0.15]) box(M.steel, d - 0.08, d + 0.08, ROOF, lo, s - 0.08, s + 0.08, "bt");
    box(M.steel, d0 - 0.05, d1 + 0.05, lo, lo + 0.16, s0 - 0.05, s1 + 0.05, ""); box(M.unit, d0, d1, lo + 0.16, top, s0, s1);
    // coil panels on the long sides, then the fans
    for (const [s, k] of [[s0 - 0.03, "s"], [s1, "n"]]) box(M.steel, d0 + 0.2, d1 - 0.2, lo + 0.4, top - 0.3, s, s + 0.03, k + "b");
    const pd = (d1 - d0) / nd, ps = (s1 - s0) / ns, r = Math.min(pd, ps) * 0.38;
    for (let i = 0; i < nd; i++) for (let j = 0; j < ns; j++) post(M.unit, d0 + (i + 0.5) * pd, s0 + (j + 0.5) * ps, top, top + 0.16, r, 14, M.dark);
  }
  // the grid of steel beams left on the middle of the roof, on short posts
  for (const d of [17.7, 23.2]) { box(M.steel, d - 0.11, d + 0.11, ROOF + 0.42, ROOF + 0.64, 7.4, 22.2, ""); for (const s of [7.8, 11.4, 16.4, 21.6]) box(M.steel, d - 0.07, d + 0.07, ROOF, ROOF + 0.42, s - 0.07, s + 0.07, "bt"); }
  for (const s of [11.4, 16.4]) for (const [a, b] of [[12.9, 17.59], [17.81, 23.09]]) box(M.steel, a, b, ROOF + 0.44, ROOF + 0.61, s - 0.09, s + 0.09, "");
  for (const s of [11.4, 16.4]) box(M.steel, 12.95, 13.09, ROOF, ROOF + 0.44, s - 0.07, s + 0.07, "bt");
  // pipes between the units and the tower, vents and a hatch
  for (const s of [17.2, 17.5]) { box(M.steel, 32.6, 39.8, ROOF + 0.3, ROOF + 0.45, s, s + 0.15, ""); for (const d of [33.4, 36.2, 39]) box(M.dark, d - 0.1, d + 0.1, ROOF, ROOF + 0.3, s - 0.03, s + 0.18, "bt"); }
  for (const [d, s, h, r] of [[13.1, 9.2, 0.7, 0.3], [48.2, 24.8, 0.7, 0.3], [6.2, 21.5, 0.4, 0.12], [27.2, 9.6, 0.5, 0.16], [43.4, 25.2, 0.4, 0.12], [8.4, 7.2, 0.4, 0.12]]) { post(M.unit, d, s, ROOF, ROOF + h, r, 12); if (r > 0.2) post(M.dark, d, s, ROOF + h, ROOF + h + 0.18, r * 1.35, 12); }
  box(M.unit, 26.4, 27.9, ROOF, ROOF + 0.4, 23.4, 24.6); 

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "243 S Wabash"; const [cx, cz] = centreAt(origin);
  for (const [m, bin] of bins) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(bin.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(bin.t, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  group.position.set(cx, 0, cz);
  return group;
}
