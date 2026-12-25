/*
 * 626 On The Park, 626 S Wabash Ave, South Loop, Chicago: 19 floors, 164 apartments, two floors of parking and a shop, finished in
 * 2026. Developers DAC Developments and Melrose Ascension Capital; architect Antunovich Associates; builder Clark Construction.
 * A dark metal and glass tower the full depth of the lot on a three-floor base, with an open terrace under a wood soffit on floor 18,
 * and a pool deck, lounge and two-floor basketball court on top. For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 1004190543.
 *
 * Where the numbers come from (full list in 626-s-wabash.md):
 *   - OpenStreetMap: the lot-filling base outline.
 *   - The architect's floor plans of January 2022 (+-0.3 m): the tower's 19.8 m width, the setbacks north and south, the 4 m deep
 *     terrace on floor 18, the private terraces on the base's roof, the alley doors.
 *   - Two aerial photos of the finished building, scaled to the tower's known width (+-0.3 m on the roof, +-0.5 m on the walls): the
 *     penthouse's outline, pool, furniture, planters, roof units, cooling tower yard, the west wall's windows, the gray alley wall.
 *   - Published height: "just under 218 feet" (66.4 m), used for the top of the court.
 *   - Scaled from the architect's 2025 renderings (+-0.5 m), using 600 S Wabash's LiDAR heights next door: floor heights, window
 *     groups on the east, north and south walls, penthouse steps, fascia and soffit.
 *   - Assumed: the north wall below floor 12 (hidden in every picture), heights of the smaller roof units, the lounge's windows onto
 *     the deck, the alley's ground-floor door sizes.
 *
 * 22,620 triangles, 27 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs or lettering.
 */
export const SOUTH_WABASH_626_CENTRE = [-87.626482, 41.873638];
export const SOUTH_WABASH_626_BBOX = [-87.626791, 41.873506, -87.626157, 41.873771];   // west, south, east, north
const M_LAT = 111070, M_LON = 111320 * Math.cos(41.873638 * Math.PI / 180);
const TURN = 0.0249;                     // the Wabash front's turn from due south, radians (the same as 600 S Wabash's)
const NE = [24.77, -14.67];              // the front's north corner, metres from the center

/* The outline replaced (OpenStreetMap way 1004190543), metres from the center. */
const OUTLINE = [[-25.55, -13.75], [-16.41, -14.02], [6.36, -14.31], [24.72, -14.75], [25.69, 13.32], [-23.16, 14.61], [-24.93, 14.61], [-25.55, -13.75]];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function southWabash626BuildingFootprints(origin = SOUTH_WABASH_626_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = SOUTH_WABASH_626_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

/* e runs east from the Wabash front, so the building has e below 0; v runs south from the front's north corner. */
export function buildSouthWabash626({ THREE, origin = SOUTH_WABASH_626_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A texture painted by paint(context, width, height); it repeats every w x h metres. */
  const tile = (px, py, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = px; c.height = py; paint(c.getContext("2d"), px, py);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Soft blotches, wrapped at the edges, for grime and uneven color. */
  const blotch = (g, w, h, tones, n, size, alpha) => {
    for (let i = 0; i < n; i++) {
      const x = hash(i) * w, y = hash(i + 900) * h, r = size * (0.5 + hash(i + 40)), tone = tones[i % tones.length];
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        f.addColorStop(0, "rgba(" + tone + "," + alpha + ")"); f.addColorStop(1, "rgba(" + tone + ",0)");
        g.fillStyle = f; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  /* A flat color with soft variation. */
  const plain = (color, tones, alpha) => (g, w, h) => { g.fillStyle = color; g.fillRect(0, 0, w, h); blotch(g, w, h, tones, 18, w / 4, alpha); };
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const M = {
    /* Dark metal panels, with a faint joint every 2.97 m up and 3 m along. */
    panel: std({ roughness: 0.6, metalness: 0.15, map: tile(512, 512, 3, 2.97, (g, w, h) => {
      plain("#33373f", ["56,60,69", "42,45,52"], 0.25)(g, w, h);
      g.fillStyle = "#23262c"; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h);
    }) }),
    /* Smooth light gray wall on the base's alley and side walls. */
    gray: std({ map: tile(256, 256, 9, 9, plain("#8a9698", ["118,130,133", "154,165,166"], 0.2)) }),
    /* Long dark brick on the base's Wabash front. */
    brick: std({ map: tile(1024, 512, 3.2, 1.6, (g, w, h) => {
      g.fillStyle = "#4a443f"; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 20; r++) for (let i = -1; i < 8; i++) {
        const k = 1 + (hash(r * 31 + ((i + 8) % 8) * 7) - 0.5) * 0.28;
        g.fillStyle = "rgb(" + [98, 90, 83].map((c) => Math.round(c * k)).join(",") + ")";
        g.fillRect((i + (r % 2) / 2) * w / 8 + 2, r * h / 20 + 2, w / 8 - 3, h / 20 - 3);
      }
    }) }),
    /* Wood boards on the soffit, running north to south. */
    wood: std({ emissive: 0x3a1e0c, map: tile(512, 512, 2.4, 2.4, (g, w, h) => {
      for (let i = 0; i < 16; i++) { const k = 0.85 + hash(i + 5) * 0.3; g.fillStyle = "rgb(" + [158, 98, 52].map((c) => Math.round(c * k)).join(",") + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "rgba(60,32,14,.7)"; g.fillRect(i * 32, 0, 2, h); }
    }) }),
    paver: std({ map: tile(512, 512, 3, 3, (g, w, h) => {
      g.fillStyle = "#8a7a69"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const k = Math.round(184 + (hash(i * 7 + j * 13) - 0.5) * 24); g.fillStyle = "rgb(" + (k + 4) + "," + (k - 14) + "," + (k - 36) + ")"; g.fillRect(i * w / 5 + 2, j * h / 5 + 2, w / 5 - 4, h / 5 - 4); }
    }) }),
    roof: std({ map: tile(512, 512, 12, 12, (g, w, h) => {
      plain("#e2ded4", ["176,166,146", "244,242,236"], 0.16)(g, w, h);
      g.fillStyle = "rgba(150,154,152,.4)"; for (let x = 0; x < w; x += 85.33) g.fillRect(x, 0, 2, h);
    }) }),
    green: std({ map: tile(256, 256, 3, 3, plain("#667f42", ["70,96,42", "138,160,84"], 0.45)) }),
    hedge: std({ map: tile(256, 256, 1.5, 1.5, plain("#5a5a34", ["44,60,30", "134,92,48"], 0.45)) }),
    glassA: std({ color: 0x52666f, roughness: 0.5, metalness: 0.15 }),
    glassB: std({ color: 0x5e737b, roughness: 0.5, metalness: 0.15 }),
    glassC: std({ color: 0x465961, roughness: 0.5, metalness: 0.15 }),
    shade: std({ color: 0x86b3a7, roughness: 0.6 }),                       // panes with a pale blind, which looks green through the glass
    lobby: std({ color: 0x42505c, roughness: 0.5, metalness: 0.15 }),      // the street windows
    frame: std({ color: 0x20242a, roughness: 0.65 }),
    louver: std({ map: tile(64, 128, 1, 0.4, (g, w, h) => { g.fillStyle = "#30343a"; g.fillRect(0, 0, w, h); g.fillStyle = "#14171a"; for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 14); }) }),
    stone: std({ color: 0x1b1d20, roughness: 0.6 }),
    light: std({ color: 0xf3efe4, emissive: 0x8a867c, roughness: 0.6 }),
    water: std({ color: 0x62b3bd, roughness: 0.5 }),
    coping: std({ color: 0xe2ddd3, roughness: 0.8 }),
    cushion: std({ color: 0xe8e4da, roughness: 0.95 }),
    teak: std({ color: 0xa87b4c, roughness: 0.85 }),
    table: std({ color: 0xd8d3c8, roughness: 0.85 }),
    unit: std({ color: 0xaeb2b0, roughness: 0.7 }),
    dark: std({ color: 0x2a2d30, roughness: 0.75 }),
    vent: std({ color: 0xcfc9bc, roughness: 0.75 }),
    duct: std({ color: 0xe9ebea, roughness: 0.65 }),
    door: std({ color: 0x5b6064, roughness: 0.75 }),
  };

  /* ---------- geometry: everything is gathered into one mesh per material ---------- */
  const bags = new Map();
  /* One four-cornered face, corners counterclockwise from outside, with texture coordinates in metres. */
  const quad = (m, p, n, uv) => {
    if (!bags.has(m)) bags.set(m, { pos: [], nor: [], uv: [] });
    const b = bags.get(m);
    for (const i of [0, 1, 2, 0, 2, 3]) { b.pos.push(...p[i]); b.nor.push(...n); b.uv.push(...uv[i]); }
  };
  /*
   * A box from (e0, y0, v0) to (e1, y1, v1). m is one material, or {n, s, e, w, t, b, all}; a side set to null isn't drawn.
   */
  const box = (m, e0, y0, v0, e1, y1, v1) => {
    const pick = (k) => (m.isMaterial ? m : m[k] === undefined ? m.all : m[k]);
    const f = (k, p, n, uv) => { const q = pick(k); if (q) quad(q, p, n, uv); };
    f("n", [[e1, y0, v0], [e0, y0, v0], [e0, y1, v0], [e1, y1, v0]], [0, 0, -1], [[-e1, y0], [-e0, y0], [-e0, y1], [-e1, y1]]);
    f("s", [[e0, y0, v1], [e1, y0, v1], [e1, y1, v1], [e0, y1, v1]], [0, 0, 1], [[e0, y0], [e1, y0], [e1, y1], [e0, y1]]);
    f("w", [[e0, y0, v0], [e0, y0, v1], [e0, y1, v1], [e0, y1, v0]], [-1, 0, 0], [[v0, y0], [v1, y0], [v1, y1], [v0, y1]]);
    f("e", [[e1, y0, v1], [e1, y0, v0], [e1, y1, v0], [e1, y1, v1]], [1, 0, 0], [[-v1, y0], [-v0, y0], [-v0, y1], [-v1, y1]]);
    f("t", [[e0, y1, v1], [e1, y1, v1], [e1, y1, v0], [e0, y1, v0]], [0, 1, 0], [[e0, -v1], [e1, -v1], [e1, -v0], [e0, -v0]]);
    f("b", [[e0, y0, v0], [e1, y0, v0], [e1, y0, v1], [e0, y0, v1]], [0, -1, 0], [[e0, v0], [e1, v0], [e1, v1], [e0, v1]]);
  };
  /* An upright round vent, fan or table, with a lid of its own material. */
  const pipe = (m, e, v, y0, y1, r, lid = M.dark) => {
    const n = 12, p = (i) => [e + r * Math.cos(i * 2 * Math.PI / n), v + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) {
      const [a, b] = p(i), [c, d] = p(i + 1), t = (i + 0.5) * 2 * Math.PI / n;
      quad(m, [[c, y0, d], [a, y0, b], [a, y1, b], [c, y1, d]], [Math.cos(t), 0, Math.sin(t)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      quad(lid, [[e, y1, v], [c, y1, d], [a, y1, b], [e, y1, v]], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 0]]);
    }
  };

  /* ---------- sizes ---------- */
  const D = 50.3, V = 27.95;                       // the lot-filling base: east to west, north to south
  const TN = 4, TS = 23.8, W = TS - TN;            // the tower's north and south walls
  const STEP = 2.97, F = (k) => 12 + (k - 4) * STEP;   // the level of floor k, from floor 4 up
  const G = 0.3;                                   // how far the glass sits behind the metal panels
  const SOFFIT = 57.3, FASCIA = 59.3, DECK = 58.7; // over floor 18: the wood soffit, the top of the metal edge, the pool deck
  const MID = 64, TOP = 66.3;                      // the two steps of the penthouse

  /*
   * A box on one wall of the tower. a runs along the wall (from the north on the east and west walls, from Wabash on the north and
   * south walls), d is the depth behind the wall's face. faces picks the sides drawn: o outer, i inner, l low a, h high a, t top, b bottom.
   */
  const KEYS = { E: { o: "e", i: "w", l: "n", h: "s" }, W: { o: "w", i: "e", l: "n", h: "s" }, N: { o: "n", i: "s", l: "e", h: "w" }, S: { o: "s", i: "n", l: "e", h: "w" } };
  const put = (side, m, a0, a1, y0, y1, d0, d1, faces = "olhtb") => {
    const sides = { all: null }; for (const c of faces) sides[KEYS[side][c] || c] = m;
    if (side === "E") box(sides, -d1, y0, TN + a0, -d0, y1, TN + a1);
    else if (side === "W") box(sides, -D + d0, y0, TN + a0, -D + d1, y1, TN + a1);
    else if (side === "N") box(sides, -a1, y0, TN + d0, -a0, y1, TN + d1);
    else box(sides, -a1, y0, TS - d1, -a0, y1, TS - d0);
  };

  /* One window: panes of slightly different glass, uprights between them, and a rail 0.75 m above the sill. */
  const windowAt = (side, a, b, y0, y1, seed, { street = false, rail = 0.75, pane = 0.95 } = {}) => {
    const s = a === 0 ? G : a, t = side === "E" && b === W ? W - G : b;     // glass meets glass at the open corners
    const n = Math.max(1, Math.round((t - s) / pane)), w = (t - s) / n;
    for (let i = 0; i < n; i++) {
      const r = hash(seed * 13.7 + i * 3.1), m = street ? M.lobby : r > (rail ? 0.72 : 0.9) ? M.shade : r > 0.48 ? M.glassB : r > 0.25 ? M.glassA : M.glassC;
      put(side, m, s + i * w, s + (i + 1) * w, y0, y1, G, G + 0.01, "o");
      if (i) put(side, M.frame, s + i * w - 0.03, s + i * w + 0.03, y0, y1, G - 0.1, G, "olh");
    }
    if (rail) put(side, M.frame, s, t, y0 + rail, y0 + rail + 0.06, G - 0.07, G, "otb");
  };
  /*
   * Part of a wall: floors k0 to k1 between a0 and a1, with one set of openings on every floor. Metal piers fill the gaps between
   * openings, and a thin metal band runs across each opening at every floor.
   */
  const part = (side, a0, a1, k0, k1, wins, top = F(k1 + 1) - 0.4) => {
    const base = F(k0) + 0.45; let from = a0;
    for (const [a, b] of [...wins, [a1, a1]]) {
      if (a > from) put(side, M.panel, from, a, base, top, 0, G, "o" + (from > a0 ? "l" : "") + (a < a1 ? "h" : ""));
      from = b;
    }
    wins.forEach(([a, b], i) => {
      for (let k = k0; k <= k1; k++) {
        const y0 = k === k0 ? base : F(k) + 0.27, y1 = k === k1 ? top : F(k + 1) - 0.03;
        windowAt(side, a, b, y0, y1, k * 17 + i * 5 + side.charCodeAt(0));
        if (k > k0) put(side, M.panel, a === 0 ? 0.08 : a, side === "E" && b === W ? W - 0.08 : b, F(k) - 0.03, F(k) + 0.27, 0.08, G, "otb");
      }
      /* A corner post where two glass walls meet. */
      if (a === 0 && side !== "S") put(side, M.frame, G - 0.1, G + 0.02, base, top, G - 0.1, G + 0.02, "olh");
      if (side === "E" && b === W) put(side, M.frame, W - G - 0.02, W - G + 0.1, base, top, G - 0.1, G + 0.02, "olh");
    });
  };
  /* A wide metal band between two groups of floors. */
  const band = (side, a0, a1, y0, y1, faces = "otb") => put(side, M.panel, a0, a1, y0, y1, 0, G, faces);
  const wide = (side, a0, a1, k) => band(side, a0, a1, F(k) - 0.4, F(k) + 0.45);

  /* ---------- the tower's walls: window groups shift every few floors ---------- */
  /* Wabash (east). */
  part("E", 0, W, 12, 17, [[0, 4.25], [5.1, 13.65], [14.6, 18.8]]);
  part("E", 0, W, 8, 11, [[0, 5], [6.1, 8.65], [9.6, 16.65], [17.7, 18.75]]);
  part("E", 0, W, 4, 7, [[0.95, 2.85], [3.2, 3.9], [5.1, 8.6], [9.6, 13.45], [14.5, W]]);
  /* North, facing 600 S Wabash and Harrison. Floors 4 to 11 are mostly hidden in the renderings, so their west part is assumed. */
  const NORTH = [[12.8, 18.7], [19.7, 27], [28, 35.3], [36.3, 40.4], [41.5, 46.5], [47.3, 49]];
  part("N", 0, 4, 12, 17, [[0, 3.95]]);
  part("N", 4, 12.35, 12, 18, [[5, 8.4], [9.5, 11.9]], SOFFIT);
  part("N", 12.35, D, 16, 18, NORTH, SOFFIT);
  wide("N", 12.35, D, 16);
  part("N", 12.35, D, 12, 15, [[12.9, 14.6], [15.6, 22], [23.1, 28.8], [29.8, 32.9], [33.9, 38.1], [39, 40.5], [41.6, 46.5], [47.3, 49]]);
  part("N", 0, D, 8, 11, [[0, 4], [6, 9], [9.8, 11.9], [12.9, 17.5], [18.5, 22], [23.1, 28.8], [29.8, 35.3], [36.3, 40.5], [41.6, 46.5], [47.3, 49]]);
  part("N", 0, D, 4, 7, [[1, 3], [3.6, 8.4], [9.5, 14.6], [15.6, 22], [23.1, 27], [28, 32.9], [33.9, 40.5], [41.6, 49]]);
  /* South, over the green roof. */
  part("S", 0, 4, 12, 17, [[0.5, 3.5]]);
  part("S", 4, 18.05, 12, 18, [[5.05, 8.7], [9.75, 12.25], [13.2, 17.95]], SOFFIT);
  const SOUTH = [[19.5, 23.5], [25.35, 28.6], [30.75, 35.4], [37, 40.35], [42.3, 46.5], [47.65, 49.4]];
  part("S", 18.05, D, 16, 18, SOUTH, SOFFIT);
  wide("S", 18.05, D, 16);
  part("S", 18.05, D, 12, 15, [[19.25, 20.65], [21.35, 26.3], [27.7, 31.8], [32.6, 35.4], [36.7, 42.7], [43.45, 46.25], [47.5, 49.4]]);
  part("S", 0, D, 8, 11, [[0.8, 3.5], [5, 8.8], [10, 14.4], [16, 20.5], [22.25, 26], [27.3, 31.8], [33.2, 38], [39.05, 40.35], [41.3, 42.7], [43.45, 46.25], [47.5, 49.4]]);
  part("S", 0, D, 4, 7, [[0, 3.3], [5, 11.9], [13.7, 20.5], [22.25, 28.5], [29.5, 31.5], [32.9, 38], [38.95, 42.7], [43.45, 46.25], [47.5, 49.4]]);
  /* West, over the alley and the elevated tracks: three openings that shift at floors 8 and 12, from the aerial photo. */
  const WEST = [[1, 7.55], [8.7, 15.5], [16.75, 19]];
  part("W", 0, W, 16, 18, WEST, SOFFIT); part("W", 0, W, 12, 15, WEST);
  part("W", 0, W, 8, 11, [[1, 7.45], [8.65, 11.9], [13.1, 19]]); part("W", 0, W, 4, 7, [[1, 3.55], [4.55, 11.9], [13.1, 19]]);
  /* The wide bands at floors 4, 8 and 12, all round. */
  for (const [side, len] of [["E", W], ["N", D], ["S", D], ["W", W]]) {
    for (const k of [8, 12]) wide(side, 0, len, k);
    if (side === "W") wide(side, 0, len, 16);
    band(side, 0, len, side === "E" ? 11.3 : side === "W" ? 11.7 : 12, F(4) + 0.45);
  }

  /* ---------- floor 18: the open terrace on Wabash, under the wood soffit ---------- */
  band("E", 0, W, F(18) - 0.4, 54.85, "oitb");
  for (const s of ["N", "S"]) band(s, 0, 4, F(18) - 0.4, 54.85, "oitb");
  box({ all: null, t: M.paver }, -4, F(18), TN + G, -G, F(18) + 0.2, TS - G);
  /* The glass wall behind the terrace, and the ends of the side walls beside it. */
  const glassWall = (e, v0, v1, y0, y1, n, seed) => {
    for (let i = 0; i < n; i++) {
      const w = (v1 - v0) / n, a = v0 + i * w;
      box({ all: null, e: hash(seed + i) > 0.5 ? M.glassA : M.glassC }, e - 0.02, y0, a, e, y1, a + w);
      box({ all: M.frame, w: null, t: null, b: null }, e, y0, a - 0.035, e + 0.1, y1, a + 0.035);
    }
    box({ all: M.frame, w: null, n: null, s: null }, e, y0 + 2.1, v0, e + 0.07, y0 + 2.17, v1);
  };
  glassWall(-4.05, TN + G, TS - G, F(18) + 0.2, SOFFIT, 16, 400);
  for (const s of ["N", "S"]) put(s, M.panel, 4, 4.05, 54.85, SOFFIT, 0, G, "l");
  box({ all: null, b: M.wood }, -4.05, SOFFIT, TN + G, -G, SOFFIT + 0.05, TS - G);
  /* The deep metal edge over the terrace and round the pool deck. */
  for (const [s, len] of [["E", W], ["N", D], ["S", D], ["W", W]]) band(s, 0, len, SOFFIT, FASCIA, "oitb");
  /* Small round lights in the soffit. */
  for (let i = 0; i < 6; i++) box({ all: null, b: M.light }, -2.35, SOFFIT - 0.02, TN + 2 + i * 3.15, -2.1, SOFFIT, TN + 2.25 + i * 3.15);

  /* A railing along one line: posts every 1.5 m or so, a top rail and a low rail. */
  const railing = (e0, v0, e1, v1, y, h) => {
    const len = Math.hypot(e1 - e0, v1 - v0), n = Math.max(1, Math.round(len / 1.6)), r = 0.03;
    for (let i = 0; i <= n; i++) { const e = e0 + (e1 - e0) * i / n, v = v0 + (v1 - v0) * i / n; box({ all: M.frame, b: null }, e - r, y, v - r, e + r, y + h, v + r); }
    for (const q of [h - 0.07, h * 0.45]) box(M.frame, Math.min(e0, e1) - r * 0.7, y + q, Math.min(v0, v1) - r * 0.7, Math.max(e0, e1) + r * 0.7, y + q + 0.05, Math.max(v0, v1) + r * 0.7);
  };
  railing(-0.15, TN + 0.15, -0.15, TS - 0.15, 54.85, 0.6);
  railing(-0.15, TN + 0.15, -0.15, TS - 0.15, FASCIA, 0.85);
  railing(-35.2, TN + 0.15, -0.3, TN + 0.15, FASCIA, 0.85);
  railing(-12, TS - 0.15, -0.3, TS - 0.15, FASCIA, 0.85);

  /* ---------- the pool deck: places from the photo straight down ---------- */
  /* The penthouse: the yard's east wall, the lounge's north wall, the northwest block, the court's east wall, the lounge's east end and south wall, the yard's west wall. */
  const PE = -13.2, PN = 11.55, NW = -35.3, CE = -40.3, LE = -11.7, LS = 16.7, YW = -22.5;
  box({ all: null, t: M.paver }, PE + 0.02, DECK - 0.1, TN + G, -G, DECK, TS - G);
  box({ all: null, t: M.paver }, NW - 0.02, DECK - 0.1, TN + G, PE + 0.02, DECK, PN + 0.02);
  /* The pool: a pale rim round water just over the deck (the model has no hollow under it), with steps along the west side. */
  const P0 = -8.46, P1 = -3.64, P2 = 7.6, P3 = 20.24, RIM = DECK + 0.16;
  box({ all: M.coping, b: null }, P0, DECK, P2, P1, RIM, P2 + 0.3); box({ all: M.coping, b: null }, P0, DECK, P3 - 0.3, P1, RIM, P3);
  box({ all: M.coping, n: null, s: null, b: null }, P0, DECK, P2 + 0.3, P0 + 0.32, RIM, P3 - 0.3); box({ all: M.coping, n: null, s: null, b: null }, P1 - 0.32, DECK, P2 + 0.3, P1, RIM, P3 - 0.3);
  box({ all: null, t: M.water }, P0 + 0.32, DECK, P2 + 0.3, P1 - 0.32, DECK + 0.08, P3 - 0.3);
  for (const e of [-7.95, -7.68, -7.41]) box({ all: null, t: M.glassA }, e, DECK, P2 + 0.3, e + 0.07, DECK + 0.13, P3 - 0.3);
  /* A lounge chair from its north-west corner. head is the end with the raised back: e, w or n. */
  const chair = (e, v, head) => {
    const b = (m, a0, y0, a1, y1, c0, c1) => {       // a runs from the head to the foot, 1.9 m
      if (head === "n") box({ all: m, b: null }, e + c0, y0, v + a0, e + c1, y1, v + a1);
      else box({ all: m, b: null }, head === "w" ? e + a0 : e + 1.9 - a1, y0, v + c0, head === "w" ? e + a1 : e + 1.9 - a0, y1, v + c1);
    };
    b(M.teak, 0, DECK, 1.9, DECK + 0.25, 0, 0.75); b(M.cushion, 0.62, DECK + 0.25, 1.88, DECK + 0.36, 0.03, 0.72); b(M.cushion, 0.02, DECK + 0.25, 0.6, DECK + 0.6, 0.03, 0.72);
  };
  for (const v of [7.45, 8.75, 9.95, 11.25, 12.6, 14.15, 15.6, 16.75, 18, 19.55]) chair(-2.9, v, "e");
  for (const e of [-8.6, -7.3, -5.2, -4.1]) chair(e, 4.85, "n");
  for (const [e, v] of [[-12.2, 7.2], [-12.2, 8.45], [-11.55, 12], [-11.55, 13.2]]) chair(e, v, "w");
  /* Planters with grasses and shrubs: two across the lounge deck, two beside the bench south of the penthouse. */
  for (const [a, b, c, d] of [[-23.6, 4.95, -23, 9.9], [-13.25, 4.95, -12.65, 9.9], [-12.85, 16.75, -11.1, 17.25], [-12.85, 22.1, -11.1, 22.9]]) {
    box({ all: M.dark, b: null }, a, DECK, b, c, DECK + 0.55, d); box({ all: M.hedge, b: null }, a + 0.08, DECK + 0.55, b + 0.08, c - 0.08, DECK + 1.1, d - 0.08);
  }
  /* Two corner sofas and the bench: a seat with a back along its outer sides. */
  const seat = (e0, v0, e1, v1) => { box({ all: M.teak, b: null }, e0, DECK, v0, e1, DECK + 0.2, v1); box({ all: M.cushion, b: null }, e0 + 0.03, DECK + 0.2, v0 + 0.03, e1 - 0.03, DECK + 0.45, v1 - 0.03); };
  const back = (e0, v0, e1, v1) => box({ all: M.cushion, b: null }, e0, DECK + 0.45, v0, e1, DECK + 0.8, v1);
  seat(-22.35, 5.1, -19.55, 6.15); seat(-22.35, 6.15, -21.4, 7.9); back(-22.3, 5.15, -19.6, 5.4); back(-22.3, 5.4, -22.05, 7.85);
  seat(-16.7, 5.1, -13.9, 6.15); seat(-14.85, 6.15, -13.9, 7.9); back(-16.65, 5.15, -13.95, 5.4); back(-14.2, 5.4, -13.95, 7.85);
  seat(-12.85, 18.1, -11.95, 21.5); back(-12.8, 18.15, -12.55, 21.45);
  /* Armchairs, turned to face the tables. */
  for (const [e, v, w] of [[-26.05, 5.85, 0], [-25.85, 8, 0], [-19.35, 7.3, 0], [-20.4, 8.3, 1], [-17.05, 8.45, 1], [-15.3, 8.75, 1], [-28.35, 6.1, 1], [-27.9, 8.3, 1]]) {
    box({ all: M.teak, b: null }, e - 0.4, DECK, v - 0.4, e + 0.4, DECK + 0.2, v + 0.4); box({ all: M.cushion, b: null }, e - 0.37, DECK + 0.2, v - 0.37, e + 0.37, DECK + 0.42, v + 0.37); box({ all: M.cushion, b: null }, w ? e - 0.35 : e + 0.14, DECK + 0.42, v - 0.35, w ? e - 0.14 : e + 0.35, DECK + 0.75, v + 0.35);
  }
  /* Round tables: [e, v, radius, height]. The two dark ones are fire bowls. */
  for (const [e, v, r, h] of [[-20.65, 6.85, 0.5, 0.4], [-17, 6.45, 0.28, 0.45], [-21.85, 8.25, 0.28, 0.45], [-15.75, 7.95, 0.28, 0.45], [-14.1, 8.8, 0.28, 0.45], [-24.35, 6.3, 0.45, 0.74], [-24.15, 8.8, 0.45, 0.74], [-32.6, 6.75, 0.6, 0.74], [-31.2, 8.8, 0.6, 0.74],
    [-11.15, 5.35, 0.42, 0.74], [-1.95, 5.6, 0.42, 0.74], [-1.95, 22.15, 0.42, 0.74], [-11.2, 19.05, 0.5, 0.6], [-11.25, 19.88, 0.28, 0.45], [-11.2, 20.75, 0.5, 0.6], [-11.75, 21.8, 0.25, 0.6]]) pipe(M.table, e, v, DECK, DECK + h, r, M.table);
  for (const [e, v] of [[-15.85, 6.95], [-26.95, 7.05]]) pipe(M.table, e, v, DECK, DECK + 0.42, 0.42);
  /* Dining chairs. */
  for (const [e, v] of [[-32.6, 5.85], [-32.6, 7.65], [-31.7, 6.75], [-33.5, 6.75], [-31.2, 7.9], [-31.2, 9.7], [-30.3, 8.8], [-32.1, 8.8], [-24.35, 5.6], [-24.35, 7], [-24.15, 8.1], [-24.15, 9.5]]) box({ all: M.cushion, b: null }, e - 0.22, DECK, v - 0.22, e + 0.22, DECK + 0.46, v + 0.22);
  /* The grill counter along the northwest block, with three pale grill lids. */
  box({ all: M.dark, b: null }, NW + 0.02, DECK, 5.1, NW + 0.8, DECK + 0.92, 11.1);
  for (const [a, b] of [[5.45, 6.3], [8.55, 9.4], [9.9, 10.8]]) box({ all: M.unit, b: null }, NW + 0.15, DECK + 0.92, a, NW + 0.74, DECK + 1.2, b);

  /* ---------- the penthouse: the south part, the northwest block, the lounge and the basketball court ---------- */
  /* Openings between a0 and a1 on one wall, from FASCIA up to top, with the wall round them. The band below them is the deep edge. */
  const attic = (side, a0, a1, wins, y1, top, opt) => {
    let from = a0;
    for (const [a, b] of [...wins, [a1, a1]]) { put(side, M.panel, from, a, FASCIA, y1, 0, G, "o" + (from > a0 ? "l" : "") + (a < a1 ? "h" : "")); from = b; }
    wins.forEach(([a, b], i) => windowAt(side, a, b, FASCIA, y1, 900 + i * 7 + side.charCodeAt(0), opt));
    band(side, a0, a1, y1, top, "oitb");
  };
  const SKY = { rail: 2.6, pane: 1.1 };
  attic("S", 12.2, -CE, [[13.2, 17.95], [19.5, 23.5], [25.35, 28.6], [30.75, 35.4], [37, 40.3]], 63, MID);
  attic("N", 35.3, -CE, [[36.4, 40.4]], 62.2, MID);
  attic("S", -CE, D, [[41.9, 49.4]], 65, TOP, SKY);
  attic("N", -CE, D, [[41.8, 49]], 65, TOP, SKY);
  attic("W", 0, W, [[0.9, 18.9]], 65, TOP, SKY);
  /* The south wall's end, which runs 1 m past the yard's east wall. */
  box({ all: M.panel, w: null, s: null, b: null }, PE + 0.35, FASCIA - 0.6, TS - 0.55, -12.2, MID - 0.05, TS - 0.001);
  /* The lounge's east end, with a tall window onto the pool deck (assumed), and its long wall facing the lounge deck. */
  box({ all: null, e: M.panel }, LE - 0.1, DECK, PN, LE, MID, LS);
  glassWall(LE + 0.06, PN + 0.9, LS - 0.5, DECK + 0.35, 62, 4, 610);
  box({ all: null, n: M.panel }, NW, DECK, PN, LE, MID, PN + 0.1);
  for (let i = 0; i < 5; i++) {
    const e = -15.8 - i * 3.6;
    box({ all: null, n: i % 2 ? M.glassA : M.glassC }, e, DECK + 0.3, PN - 0.06, e + 2.4, 61.8, PN);
    for (const o of [0, 1.17, 2.34]) box({ all: M.frame, s: null }, e + o, DECK + 0.3, PN - 0.12, e + o + 0.06, 61.8, PN);
  }
  /* The open yard for the cooling towers, south of the lounge: walls on all sides, a pale strip on top of them, and a roof floor. */
  box({ all: null, s: M.panel }, YW, DECK - 0.1, LS - 0.1, LE, MID, LS);
  box({ all: null, e: M.panel }, YW - 0.1, DECK - 0.1, LS, YW, MID, TS - G);
  box({ all: null, n: M.panel }, YW, DECK - 0.1, TS - G - 0.05, PE, MID - 0.03, TS - G);
  box({ all: M.panel, b: null, n: null }, PE, DECK - 0.1, LS, PE + 0.35, MID, TS - G);
  box({ all: null, t: M.roof }, YW, DECK - 0.1, LS, PE, DECK - 0.03, TS - G);
  box({ all: M.coping, b: null }, YW + 0.02, MID, TS - 0.27, -12.25, MID + 0.07, TS - 0.05); box({ all: M.coping, b: null, s: null }, PE + 0.05, MID, LS + 0.05, PE + 0.27, MID + 0.07, TS - 0.27);
  /* The northwest block's east wall, behind the grill counter. */
  box({ all: null, e: M.panel }, NW - 0.1, DECK, TN + G, NW, MID, PN);
  band("N", 35.25, 35.3, FASCIA, MID, "l");
  /* The court's wall over the lower roofs. */
  box({ all: null, e: M.panel }, CE - 0.1, MID - 0.4, TN + G, CE, TOP, TS - G);
  for (const [s, y] of [["N", TOP], ["S", TOP]]) put(s, M.panel, -CE - 0.05, -CE, MID, y, 0, G, "l");
  /* Roofs, with low metal parapets on the edges that face the deck, the yard and the lower roof. */
  box({ all: null, t: M.roof }, CE - 0.02, MID - 0.5, LS, YW, MID - 0.35, TS - G);
  box({ all: null, t: M.roof }, CE - 0.02, MID - 0.5, PN, LE, MID - 0.35, LS);
  box({ all: null, t: M.roof }, CE - 0.02, MID - 0.5, TN + G, NW, MID - 0.35, PN);
  box({ all: null, t: M.roof }, -D + G, TOP - 0.5, TN + G, CE, TOP - 0.35, TS - G);
  box({ all: M.panel, b: null, e: null }, LE - 0.3, MID - 0.4, PN + 0.3, LE - 0.02, MID - 0.02, LS - 0.3);
  box({ all: M.panel, b: null, n: null }, NW + 0.02, MID - 0.4, PN + 0.02, LE - 0.02, MID - 0.02, PN + 0.3);
  box({ all: M.panel, b: null, s: null }, YW + 0.02, MID - 0.4, LS - 0.3, LE - 0.02, MID - 0.02, LS - 0.02);
  box({ all: M.panel, b: null, e: null }, YW - 0.3, MID - 0.4, LS, YW - 0.02, MID - 0.02, TS - G);
  box({ all: M.panel, b: null, e: null }, NW - 0.3, MID - 0.4, TN + G, NW - 0.02, MID - 0.02, PN + 0.25);
  box({ all: M.panel, b: null, e: null }, CE - 0.3, TOP - 0.4, TN + G, CE - 0.02, TOP - 0.02, TS - G);

  /* Roof units, placed from the photo straight down. The heights of the small ones are assumed. */
  const R = MID - 0.35, C2 = TOP - 0.35;
  /* The elevator cap: metal walls with a white roof inside a low parapet. */
  box({ all: M.panel, t: null, b: null }, -28.6, R, 13.8, -19.55, 65, 16.95);
  box({ all: null, t: M.roof }, -28.3, R, 14.1, -19.85, 64.75, 16.65);
  for (const q of [[-28.6, 13.8, -19.55, 14.1], [-28.6, 16.65, -19.55, 16.95], [-28.6, 14.1, -28.3, 16.65], [-19.85, 14.1, -19.55, 16.65]]) box({ all: M.panel, b: null }, q[0] + 0.001, 64.7, q[1] + 0.001, q[2] - 0.001, 65.02, q[3] - 0.001);
  /* The long air handler, its joints, and the duct from it. */
  box({ all: M.vent, b: null }, -38.35, R + 0.25, 18.95, -27.45, 65.7, 21.25); box({ all: M.dark, t: null, b: null }, -38.2, R, 19.1, -27.6, R + 0.25, 21.1);
  for (let i = 1; i < 15; i++) box({ all: M.unit, b: null }, -38.35 + i * 0.727 - 0.03, 65.7, 18.95, -38.35 + i * 0.727 + 0.03, 65.76, 21.25);
  box({ all: M.vent, b: null }, -29.1, R, 21.25, -27.8, R + 1.3, 21.75);
  box({ all: M.duct, b: null }, -35.7, R + 0.3, 16.85, -34.9, 64.85, 18.95); box({ all: M.duct, b: null, w: null }, -34.9, R + 0.3, 16.95, -33.85, 64.8, 17.75); box({ all: M.duct, b: null }, -33.85, R + 0.3, 16.6, -31.75, 64.85, 17.9);
  /* An exhaust fan on its curb, a small cabinet, round vents and the pipes along the south edge. */
  box({ all: M.duct, b: null }, -37.9, R, 15.5, -36.05, R + 0.55, 16.3); pipe(M.vent, -37, 15.9, R + 0.55, R + 0.9, 0.36, M.vent);
  box({ all: M.duct, b: null }, -36.35, R, 21.45, -35.9, R + 0.9, 22.35);
  for (const [e, v, r] of [[-36.8, 6.15, 0.36], [-37.75, 6.45, 0.22], [-39.3, 22.1, 0.28]]) pipe(M.unit, e, v, R, R + 0.45, r, M.vent);
  for (const e of [-38.5, -37.3, -35.7, -34.45, -27.1, -26]) pipe(M.vent, e, 22.85, R, R + 0.7, 0.13);
  /* The rooftop unit on the court, with three fans at its south end, and two vents. */
  box({ all: M.unit, b: null }, -48.35, C2 + 0.2, 15.95, -45.8, 67.1, 19.1); box({ all: M.dark, t: null, b: null }, -48.2, C2, 16.1, -45.95, C2 + 0.2, 18.95); box({ all: M.unit, b: null, s: null }, -47.95, C2, 15.4, -46.3, 66.9, 15.95);
  for (const [e, v] of [[-47.88, 18.7], [-47.25, 18.35], [-46.62, 18.7]]) pipe(M.unit, e, v, 67.1, 67.2, 0.29);
  pipe(M.unit, -42.4, 10.1, C2, C2 + 0.4, 0.28, M.vent); pipe(M.unit, -45.2, 18.5, C2, C2 + 0.5, 0.25);
  /* Ladders over the two roof edges. */
  for (const v of [12.8, 13.35]) { box({ all: M.unit, b: null }, CE + 0.02, R, v, CE + 0.1, TOP + 0.6, v + 0.06); box({ all: M.unit, b: null }, CE - 0.7, C2, v, CE - 0.62, TOP + 0.6, v + 0.06); box(M.unit, CE - 0.62, TOP + 0.52, v, CE + 0.02, TOP + 0.58, v + 0.06); }
  for (let y = R + 0.3; y < TOP; y += 0.3) box({ all: M.unit, w: null }, CE + 0.03, y, 12.86, CE + 0.08, y + 0.04, 13.35);
  /* Two cooling towers in the yard: steel legs, a cabinet with louvers low down, a round fan on top, and white water pipes. */
  for (const e0 of [-20.25, -17.65]) {
    const e1 = e0 + 2.55, c = (e0 + e1) / 2;
    for (const e of [e0 + 0.05, e1 - 0.17]) for (const v of [18.95, 20.53]) box({ all: M.unit, t: null, b: null }, e, DECK - 0.03, v, e + 0.12, 60.2, v + 0.12);
    box({ all: M.unit, b: M.dark }, e0, 60.2, 18.9, e1, 64, 20.7);
    for (const v of [18.84, 20.7]) box({ all: M.louver, b: null }, e0 + 0.15, 60.5, v, e1 - 0.15, 62, v + 0.06);
    pipe(M.unit, c, 19.8, 64, 64.3, 0.88); for (const t of [0, 1]) box({ all: null, t: M.unit }, t ? c - 0.08 : c - 0.75, 64.3, t ? 19.05 : 19.72, t ? c + 0.08 : c + 0.75, 64.35 + t * 0.05, t ? 20.55 : 19.88);
    box({ all: M.vent, b: null }, c - 0.13, 59.9, 20.85, c + 0.13, 60.9, 22.4);
  }
  box({ all: M.vent, b: null }, YW + 0.2, 59.6, 22.4, -15.9, 59.86, 22.66);

  /* ---------- the base: three floors, filling the lot ---------- */
  const PAR = 13, GRASS = 12.2;
  /* The outer walls and their parapets, with a thin dark cap. The alley wall stops below the tower's metal. The Wabash front is drawn further down. */
  box({ all: null, n: M.gray, s: M.gray }, -D, 0, 0, 0, PAR, 0.3); box({ all: null, t: M.dark }, -D + 0.3, 12, 0, -G, PAR, 0.3);
  box({ all: null, s: M.gray, n: M.gray }, -D, 0, V - 0.3, 0, PAR, V); box({ all: null, t: M.dark }, -D + 0.3, 12, V - 0.3, -G, PAR, V);
  box({ all: null, w: M.gray }, -D, 0, 0, -D + 0.3, 11.7, V);
  for (const [a, b] of [[0, TN], [TS, V]]) {
    const v0 = a ? a : 0.3, v1 = a ? V - 0.3 : b;
    box({ all: null, w: M.gray, e: M.gray, t: M.dark, n: a ? M.gray : null, s: a ? null : M.gray }, -D, 11.7, v0, -D + 0.3, PAR, v1);
    box({ all: null, w: M.gray, t: M.dark }, -D, 11.7, a ? V - 0.3 : 0, -D + 0.3, PAR, a ? V : 0.3);
    box({ all: null, t: M.green }, -D + 0.3, 12, v0, -0.3, GRASS, v1);
  }
  /*
   * The private terraces of the fourth-floor apartments: flush pavers across the green roof. The two at the southwest are from the
   * aerial photo; the others are from the floor plan.
   */
  const pads = (list, v0, v1) => { for (const [a, b] of list) box({ all: M.coping, t: M.paver, b: null }, -b, GRASS, v0, -a, GRASS + 0.12, v1); };
  pads([[4.9, 8.4], [15.1, 18.5], [18.95, 23.65], [24.05, 28.5], [28.9, 32.4], [41.3, 45]], TN - 2.9, TN - 0.02);
  pads([[4.75, 8.4], [14.55, 17.8]], TS + 0.02, TS + 2.95);
  pads([[31.55, 36], [42.8, 49.95]], TS + 0.02, V - 0.32);

  /* The Wabash front of the base. a is measured from the tower's north wall, as on the floors above, so the wings start below 0. */
  const STREET = [[0.95, 3.15], [3.5, 8.8], [9.6, 13.45], [14.5, 18.8]], WINGS = [[-3.2, -0.25], [20.1, 23.1]];
  /* Metal piers under the tower on black stone feet, and brick round the two wings. */
  let at = 0;
  for (const [a, b] of [...STREET, [W, W]]) { put("E", M.panel, at, a, 0.6, 11.3, 0, G, "olh"); put("E", M.stone, at, a, 0, 0.6, -0.06, G, "olht"); at = b; }
  for (const [i, [a, b]] of WINGS.entries()) {
    const lo = i ? W : -TN, hi = i ? V - TN : 0;
    put("E", M.brick, lo, hi, 11, PAR, 0, G, "oitb");
    put("E", i ? M.panel : M.brick, lo, a, 0, 11, 0, G, "oh"); put("E", i ? M.brick : M.panel, b, hi, 0, 11, 0, G, "ol");
  }
  /* One tall street opening: glass for each floor, with dark louvers at the two parking floors' levels. */
  const street = (a, b, top, plainGlass, seed) => {
    const rows = plainGlass ? [[0, 2.75], [2.85, 5], [5.05, 6.55], [6.6, 8.15], [8.2, 9.75], [9.8, top]] : [[0, 2.75], [2.85, 4.6], [5.15, 7.9], [8.5, top - 0.45]];
    rows.forEach(([y0, y1], i) => windowAt("E", a, b, y0, y1, seed + i, { street: i < 2, rail: 0, pane: 0.85 }));
    for (const y of plainGlass ? [2.75, 5, 6.55, 8.15, 9.75] : [2.75]) put("E", M.frame, a, b, y, y + 0.1, G - 0.12, G + 0.01, "otb");
    if (!plainGlass) for (const [y0, y1] of [[4.6, 5.15], [7.9, 8.5], [top - 0.45, top]]) put("E", M.louver, a, b, y0, y1, G - 0.06, G, "otb");
  };
  STREET.forEach(([a, b], i) => street(a, b, 11.3, i === 1, 700 + i * 20));
  WINGS.forEach(([a, b], i) => street(a, b, 11, false, 800 + i * 20));
  /* The thin line of light round the entrance bay, the canopy and two sets of doors. */
  const [ea, eb] = STREET[1];
  put("E", M.light, ea - 0.13, ea - 0.03, 0.6, 11.43, -0.05, 0.02, "olht"); put("E", M.light, eb + 0.03, eb + 0.13, 0.6, 11.43, -0.05, 0.02, "olht"); put("E", M.light, ea - 0.03, eb + 0.03, 11.33, 11.43, -0.05, 0.02, "otb");
  box(M.dark, -0.2, 4.15, TN + 3.9, 1.5, 4.5, TN + 7.5); box({ all: null, b: M.light }, 0.1, 4.12, TN + 4.2, 1.3, 4.14, TN + 4.35);
  for (const [a, n] of [[4.4, 3], [15.1, 3]]) {
    for (let i = 0; i <= n; i++) put("E", M.frame, a + i * 0.95 - 0.05, a + i * 0.95 + 0.05, 0, 2.6, 0.08, G, "olh");
    put("E", M.frame, a - 0.05, a + n * 0.95 + 0.05, 2.6, 2.8, 0.08, G, "olhtb");
    for (let i = 0; i < n; i++) put("E", M.light, a + i * 0.95 + 0.78, a + i * 0.95 + 0.82, 0.8, 1.5, 0.1, 0.14, "olhtb");
  }
  /* Upright wall lights on the piers. */
  for (const a of [-3.65, 0.45, 9.2, 13.95, 19.3, 23.5]) put("E", M.light, a - 0.05, a + 0.05, 2.1, 3.8, -0.12, -0.02);

  /* The alley (Holden Court): loading dock, parking ramp, dog run gate and doors where the ground floor plan has them. */
  for (const [v0, v1, h, m] of [[13.6, 18.8, 4.2, M.louver], [21.2, 27.1, 3.6, M.louver], [1, 8.6, 2.6, M.frame], [11.4, 12.6, 2.3, M.door], [19.4, 20.5, 2.3, M.door]]) {
    box({ all: m, e: null, b: null }, -D - 0.08, 0, v0, -D, h, v1);
  }
  /* The two parking floors' louvers, near the north end. The rest of the wall is blank. */
  for (const [y0, y1] of [[5.7, 8], [8.4, 11]]) box({ all: M.louver, e: null }, -D - 0.06, y0, 0.85, -D, y1, 3.1);

  /* ---------- one mesh per material, turned and moved into place ---------- */
  const group = new THREE.Group(); group.name = "626 On The Park";
  for (const [m, b] of bags) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.rotateY(TURN); g.translate(NE[0], 0, NE[1]);
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const C = SOUTH_WABASH_626_CENTRE; group.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
