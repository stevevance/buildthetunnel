/*
 * Kesner Building, 5 N Wabash Ave (1-5 N Wabash), Loop: Jenney, Mundie & Jensen, 1910. Offices for jewelers, furriers and doctors, now
 * condominiums over shops. Part of the Jewelers Row landmark district. A separate building from 7-9 N Wabash (1941) next door.
 *
 *   import { buildFiveNorthWabash, FIVE_NORTH_WABASH_CENTRE } from "./5-n-wabash.js";
 *   scene.add(buildFiveNorthWabash({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at Wabash Ave's sidewalk.
 * Replaces OpenStreetMap way 147476135 only.
 *
 * Measured: the outline (OpenStreetMap); every roof level and the cooling tower's height (2022 LiDAR); the roof's plan (2025 aerial).
 * Scaled: floor heights, from the 1911 photo on the LiDAR's roof height; window widths, from the 2012 and 2014 photos on the outline.
 * Assumed: the alley wall, the eastern half of the north wall, the 17th floor's walls, most of the ground floor, relief depths, grime.
 * Not drawn: the original cornice and attic (gone today), the 'L', its stairs, signs, lettering.
 * 23,268 triangles, 21 materials. Sources, licenses and notes: 5-n-wabash.md.
 */
export const FIVE_NORTH_WABASH_CENTRE = [-87.625730, 41.882285];
export const FIVE_NORTH_WABASH_BBOX = [-87.626040, 41.882196, -87.625402, 41.882362];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(FIVE_NORTH_WABASH_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - FIVE_NORTH_WABASH_CENTRE[1]) * KZ];
// The basemap outline this model replaces (way 147476135), in meters from the center
const OSM = [[-24.68, -7.81], [-24.63, -5.04], [-24.51, 2.34], [-24.39, 8.96], [-5.6, 8.48], [2.58, 8.28], [20.14, 7.84], [25.49, 7.71], [25.49, -8.2], [-24.68, -7.81]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function fiveNorthWabashBuildingFootprints(origin = FIVE_NORTH_WABASH_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [OSM.flatMap(([x, z]) => [x + cx, z + cz])];
}
export const fiveNorthWabashSite = fiveNorthWabashBuildingFootprints;

/*
 * The model is laid out on a rectangle: d = distance east from the Wabash front (0) to Garland Court (LEN), s = distance south from the
 * party wall (0) to the Madison front (W). plan() stretches it onto the outline's four corners, because Madison isn't quite square to Wabash.
 */
const W = 16.77, LEN = 49.9;
const NW = [-24.68, -7.81], SW = [-24.39, 8.96], SE = [25.49, 7.71], NE = [25.49, -8.2];
const plan = (d, s) => { const u = d / LEN, v = s / W; return [0, 1].map((i) => (1 - u) * ((1 - v) * NW[i] + v * SW[i]) + u * ((1 - v) * NE[i] + v * SE[i])); };

// ---------- heights, meters above the sidewalk ----------
const FLOOR = 3.74, FRAME_H = 2.75;                                       // one brick story; a window frame's height
const headOf = (n) => 18.0 + (n - 4) * FLOOR;                             // top of the window frames on floor n (4 to 15)
const SHOP = 4.2, BELT = 5.7, BASE = 15.9, BAND = 59.4, PARAPET = 64.9, ROOF = 64.0;
const UPPER = 67.3;                                                       // roof of the set-back 17th floor
// ---------- the set-back 17th floor ----------
const UD = 5.2, US = 10.7;                                                // its west and south walls
// ---------- window bays: centers along each front, then widths ----------
const WEST = [3.5, W / 2, W - 3.5], SOUTH = Array.from({ length: 10 }, (_, i) => 3.25 + i * (LEN - 6.5) / 9);

export function buildFiveNorthWabash({ THREE, origin = FIVE_NORTH_WABASH_CENTRE } = {}) {
  let seed = 1910;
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
    for (let i = 0; i < grime; i++) { g.fillStyle = "rgba(60,40,34," + (0.015 + rnd() * 0.035) + ")"; g.fillRect(rnd() * w, rnd() * h, 5 + rnd() * 30, 40 + rnd() * 150); }
  });
  const brickMap = courses([156, 93, 78], "#8e5b4d", 10, 32, 0.14, 1.2, 24);
  const rearMap = courses([150, 88, 70], "#855243", 10, 32, 0.2, 1.2, 50);
  const terraMap = courses([238, 230, 209], "#c5baa0", 4, 8, 0.04, 2, 6);
  const stuccoMap = paint(256, 256, (g, w, h) => {
    g.fillStyle = "#c98f80"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? "rgba(255,240,230,0.05)" : "rgba(90,40,30,0.035)"; g.fillRect(rnd() * w, rnd() * h, 10 + rnd() * 50, 20 + rnd() * 90); }
  });
  const roofMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#e4e4de"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,0.2)" : "rgba(120,114,100,0.05)"; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 120, 10 + rnd() * 60); }
    for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(120,120,116,0.3)"; g.fillRect(i * 64, 0, 1.5, h); }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    brick: mat("red brick", 0xffffff, 0.95, brickMap), rear: mat("rough side brick", 0xffffff, 0.95, rearMap), terra: mat("cream terra cotta", 0xffffff, 0.8, terraMap),
    trim: mat("terra cotta window frames and moldings", 0xeee6d2, 0.8), stucco: mat("pink stucco of the top floor", 0xffffff, 0.95, stuccoMap), sill: mat("limestone sills", 0xb7ab93, 0.95),
    sash: mat("dark window sash", 0x34302f, 0.7), glass: mat("window glass", 0x46525a, 0.5, null, 0.1), blind: mat("glass with blinds", 0x9c9c90, 0.6), black: mat("blacked-out windows", 0x2b2e31, 0.6),
    block: mat("windows filled with block", 0xaaa69b, 0.95), panel: mat("gray shopfront panels", 0x9fa19f, 0.7, null, 0.1), show: mat("shop windows", 0x65706f, 0.5, null, 0.1), alu: mat("aluminum shopfront bars", 0xc9cbc8, 0.6, null, 0.15), entry: mat("dark entrance", 0x1f1e1f, 0.7),
    roof: mat("white roof membrane", 0xffffff, 0.95, roofMap), cap: mat("parapet caps", 0xd9d5cb, 0.9), unit: mat("roof equipment", 0xc4c7c4, 0.7, null, 0.1), dark: mat("vents and louvers", 0x3b3d3c, 0.9), wood: mat("wood deck", 0x9a7850, 0.9), steel: mat("steel and fire escape", 0x4b4a48, 0.8, null, 0.1),
  };
  const TILE = new Map([[M.brick, [2.4, 2.4]], [M.rear, [2.4, 2.4]], [M.terra, [3.6, 3.6]], [M.stucco, [6, 6]], [M.roof, [8, 8]]]);   // meters for each repeat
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

  /*
   * Boxes laid out on a wall: "a" runs along the wall and "o" stands out from it. Letters to skip: k (back), l and r (ends), b, t.
   * West and south are the street fronts; north is the party wall; east is the alley.
   */
  const MAP = {
    west: { k: "e", f: "w", l: "n", r: "s", at: (a0, a1, o0, o1) => [-o1, -o0, a0, a1] }, south: { k: "n", f: "s", l: "w", r: "e", at: (a0, a1, o0, o1) => [a0, a1, W + o0, W + o1] },
    north: { k: "s", f: "n", l: "w", r: "e", at: (a0, a1, o0, o1) => [a0, a1, -o1, -o0] }, east: { k: "w", f: "e", l: "n", r: "s", at: (a0, a1, o0, o1) => [LEN + o0, LEN + o1, a0, a1] },
  };
  const wbox = (wall, m, a0, a1, y0, y1, o0, o1, skip = "k") => {
    const w = MAP[wall], [d0, d1, s0, s1] = w.at(a0, a1, o0, o1);
    box(m, d0, d1, y0, y1, s0, s1, [...skip].map((c) => w[c] || c).join(""));
  };
  /** A wall's flat face with openings cut from it: rows of { y0, y1, holes: [[a0, a1], ...] }, bottom to top. */
  const pierced = (wall, m, a0, a1, y0, y1, rows, o = 0) => {
    const flat = (l, r, b, t) => { if (r - l > 0.001 && t - b > 0.001) wbox(wall, m, l, r, b, t, o - 0.3, o, "klrbt"); };
    let y = y0;
    for (const r of rows) {
      flat(a0, a1, y, r.y0);
      let a = a0; for (const [h0, h1] of r.holes) { flat(a, h0, r.y0, r.y1); a = h1; } flat(a, a1, r.y0, r.y1);
      y = r.y1;
    }
    flat(a0, a1, y, y1);
  };
  /** One double-hung window: a dark sash behind two panes, each clear or with its blind down. */
  const sash = (wall, a0, a1, y0, y1, o, m = null) => {
    wbox(wall, M.sash, a0, a1, y0, y1, o - 0.06, o, "klrbt");
    const mid = (y0 + y1) / 2, t = 0.075, k = rnd(), top = m || (k < 0.45 ? M.blind : M.glass), low = m || (k < 0.18 ? M.blind : M.glass);
    wbox(wall, top, a0 + t, a1 - t, mid + 0.04, y1 - t, o, o + 0.05, "klrbt"); wbox(wall, low, a0 + t, a1 - t, y0 + t, mid - 0.04, o, o + 0.05, "klrbt");
  };

  // ======== the two street fronts ========
  for (const [wall, bays, len, half] of [["west", WEST, W, 1.9], ["south", SOUTH, LEN, 1.75]]) {
    const baseHalf = half + 0.15;
    // red brick, floors 4 to 15
    pierced(wall, M.brick, 0, len, BASE, BAND, Array.from({ length: 12 }, (_, i) => ({ y0: headOf(i + 4) - FRAME_H, y1: headOf(i + 4), holes: bays.map((c) => [c - half, c + half]) })));
    for (let n = 4; n <= 15; n++) for (const c of bays) {
      const y1 = headOf(n), y0 = y1 - FRAME_H, a0 = c - half, a1 = c + half, t = 0.24, back = -0.3;
      // a cream frame all the way round, just proud of the brick
      wbox(wall, M.trim, a0, a1, y1 - t, y1, back, 0.05, "k"); wbox(wall, M.trim, a0, a1, y0, y0 + t, back, 0.07, "k");
      wbox(wall, M.trim, a0, a0 + t, y0 + t, y1 - t, back, 0.05, "kbt"); wbox(wall, M.trim, a1 - t, a1, y0 + t, y1 - t, back, 0.05, "kbt");
      const i0 = a0 + t, i1 = a1 - t, b = y0 + t, h = y1 - t;
      if (n >= 8) {
        // floors 8 to 15: two windows with a cream post between them
        wbox(wall, M.trim, c - 0.15, c + 0.15, b, h, back, 0, "kbt"); sash(wall, i0, c - 0.15, b, h, -0.24); sash(wall, c + 0.15, i1, b, h, -0.24);
      } else {
        // floors 4 to 7: three windows, the middle one wider, with dark posts
        const w = (i1 - i0) * 0.29;
        for (const p of [i0 + w, i1 - w]) wbox(wall, M.sash, p - 0.07, p + 0.07, b, h, back, -0.1, "kbt");
        sash(wall, i0, i0 + w - 0.07, b, h, -0.24); sash(wall, i0 + w + 0.07, i1 - w - 0.07, b, h, -0.24); sash(wall, i1 - w + 0.07, i1, b, h, -0.24);
      }
    }
    // the 16th floor: pink stucco since the original cornice came off, two narrow windows in each bay
    const pairs = bays.flatMap((c) => [[c - 1.28, c - 0.42], [c + 0.42, c + 1.28]]);
    pierced(wall, M.stucco, 0, len, BAND, PARAPET, [{ y0: 60.75, y1: 62.95, holes: pairs }], 0.05);
    wbox(wall, M.stucco, 0, len, BAND, BAND + 0.12, 0, 0.1, "kt");
    for (const [a0, a1] of pairs) {
      for (const [l, r] of [[a0, a0 + 0.001], [a1 - 0.001, a1]]) wbox(wall, M.stucco, l, r, 60.75, 62.95, -0.25, 0.05, "kfbt");
      wbox(wall, M.stucco, a0, a1, 62.95, 62.951, -0.25, 0.05, "kflrt"); wbox(wall, M.sill, a0 - 0.05, a1 + 0.05, 60.65, 60.75, -0.25, 0.12, "k");
      sash(wall, a0, a1, 60.75, 62.95, -0.2);
    }

    // the cream terra cotta base, floors 2 and 3
    const holes = bays.map((c) => [c - baseHalf, c + baseHalf]);
    pierced(wall, M.terra, 0, len, BELT, BASE, [{ y0: 6.95, y1: 9.75, holes }, { y0: 10.95, y1: 13.95, holes }], 0.12);
    for (const [a0, a1] of holes) for (const [y0, y1] of [[6.95, 9.75], [10.95, 13.95]]) {
      for (const [l, r] of [[a0, a0 + 0.001], [a1 - 0.001, a1]]) wbox(wall, M.trim, l, r, y0, y1, -0.3, 0.12, "kfbt");
      wbox(wall, M.trim, a0, a1, y1, y1 + 0.001, -0.3, 0.12, "kflrt");
      // a molded sill under each window and a thin roll along its head and sides
      wbox(wall, M.trim, a0 - 0.12, a1 + 0.12, y0 - 0.16, y0, -0.3, 0.3, "k"); wbox(wall, M.trim, a0 - 0.06, a1 + 0.06, y0 - 0.3, y0 - 0.16, 0, 0.21, "kt");
      wbox(wall, M.trim, a0 - 0.13, a1 + 0.13, y1, y1 + 0.13, 0.05, 0.18, "k"); for (const [l, r] of [[a0 - 0.13, a0], [a1, a1 + 0.13]]) wbox(wall, M.trim, l, r, y0, y1, 0.05, 0.18, "kbt");
      const w = (a1 - a0) * 0.24;
      for (const p of [a0 + w, a1 - w]) wbox(wall, M.sash, p - 0.1, p + 0.1, y0, y1, -0.3, -0.1, "kbt");
      sash(wall, a0, a0 + w - 0.1, y0, y1, -0.24); sash(wall, a1 - w + 0.1, a1, y0, y1, -0.24);
      wbox(wall, M.sash, a0 + w + 0.1, a1 - w - 0.1, y0, y1, -0.3, -0.24, "klrbt"); wbox(wall, rnd() < 0.3 ? M.blind : M.glass, a0 + w + 0.2, a1 - w - 0.2, y0 + 0.1, y1 - 0.1, -0.24, -0.19, "klrbt");
    }
    // moldings: a belt over the shops, and the small cornice that tops the base, with dentils
    const end = (o) => (wall === "south" ? 0 : o);       // the Wabash moldings cover the corner, so the two sets don't overlap
    for (const [y0, y1, o] of [[BELT, BELT + 0.22, 0.32], [BELT + 0.22, BELT + 0.4, 0.22], [14.75, 14.9, 0.2], [15.25, 15.45, 0.36], [15.45, 15.75, 0.58], [15.75, BASE, 0.46]]) wbox(wall, M.trim, 0, len + end(o), y0, y1, wall === "south" ? 0.12 : 0, o, "k");
    for (let a = 0.3; a < len - 0.2; a += 0.42) wbox(wall, M.trim, a - 0.1, a + 0.1, 15.08, 15.25, 0.12, 0.3, "kt");

    // the ground floor: gray panels over plain aluminum shopfronts, and cream piers on the column lines
    wbox(wall, M.panel, 0, len, SHOP, BELT, -0.3, 0.08, "klrt");
    face(M.panel, (() => { const [d0, d1, s0, s1] = MAP[wall].at(0, len, -0.6, 0.08); return [[d0, SHOP, s0], [d1, SHOP, s0], [d1, SHOP, s1], [d0, SHOP, s1]]; })(), [0, -1, 0]);
    for (const y of [SHOP + 0.02, BELT - 0.2]) wbox(wall, M.alu, 0, len, y, y + 0.1, 0.08, 0.14, "k");
    const edges = [0, ...bays.slice(1).map((c, i) => (c + bays[i]) / 2), len];
    for (const e of edges) wbox(wall, M.panel, Math.max(0, e - 0.42), Math.min(len, e + 0.42), 0, SHOP, -0.6, 0.06, e === len ? "krbt" : e ? "kbt" : "klbt");
    for (let i = 0; i < bays.length; i++) {
      const a = edges[i] + 0.42, b = edges[i + 1] - 0.42, door = wall === "west" ? i === 0 : i === 6;
      if (door) {
        // a dark, recessed entrance with a flat canopy
        wbox(wall, M.entry, a, b, 0, SHOP, -0.65, -0.6, "klrbt");
        for (let k = 0; k < 3; k++) { const p = a + 0.25 + k * (b - a - 0.5) / 3, q = p + (b - a - 0.5) / 3; wbox(wall, M.show, p + 0.06, q - 0.06, 0.15, 2.45, -0.6, -0.54, "klrbt"); wbox(wall, M.show, p + 0.06, q - 0.06, 2.65, 3.7, -0.6, -0.54, "klrbt"); }
        wbox(wall, M.entry, a - 0.1, b + 0.1, 3.05, 3.3, 0.06, 1.2, "k");
        continue;
      }
      wbox(wall, M.panel, a, b, 0, 0.45, -0.3, -0.05, "klrb"); wbox(wall, M.show, a, b, 0.45, SHOP, -0.35, -0.3, "klrbt");
      for (let k = 0; k <= 3; k++) { const p = a + 0.05 + k * (b - a - 0.1) / 3; wbox(wall, M.alu, p - 0.05, p + 0.05, 0.45, SHOP, -0.3, -0.18, "kbt"); }
      wbox(wall, M.alu, a, b, 3.0, 3.14, -0.3, -0.15, "klr");
    }
  }
  // the piece of the base's corner between the two fronts' raised faces
  for (const [m, y0, y1, o] of [[M.terra, BELT, BASE, 0.12], [M.panel, SHOP, BELT, 0.08], [M.stucco, BAND, PARAPET, 0.05]]) { box(m, -o, 0, y0, y1, W, W + o, "enbt"); box(m, LEN, LEN + 0.001, y0, y1, W, W + o, "wnsbt"); box(m, -o, 0, y0, y1, -0.001, 0, "wesbt"); }

  // ======== the north wall, seen over the six-story neighbor ========
  /*
   * From the west: a narrow window, a small high one, four big blacked-out ones in pairs, a fifth, then three narrow ones. A 2012 photo shows
   * these. The eastern part repeats them and is assumed. Some of the big ones are filled with pale block, mostly low down.
   */
  const NORTH = [[3.0, 1.15, 0], [5.6, 1.5, 1], [8.6, 1.95, 2], [11.1, 1.95, 2], [14.4, 1.95, 2], [16.9, 1.95, 2], [20.2, 1.95, 2], [23.3, 1.15, 0], [26.2, 1.15, 0], [28.6, 1.15, 0], [32.0, 1.95, 2], [34.5, 1.95, 2], [38.0, 1.15, 0], [40.6, 1.5, 1], [43.6, 1.15, 0], [46.6, 1.15, 0]];
  const side = [];
  for (let n = 7; n <= 15; n++) { const y = headOf(n) - 0.2; if (y - 2.3 > 25.6) side.push({ n, y }); }
  // small windows are shorter than the rest, so their lower part is filled in with brick
  pierced("north", M.rear, 0, LEN, 0, PARAPET, side.map(({ y }) => ({ y0: y - 2.25, y1: y, holes: NORTH.map(([c, w]) => [c - w / 2, c + w / 2]) })));
  for (const { n, y } of side) for (const [i, [c, w, kind]] of NORTH.entries()) {
    const a0 = c - w / 2, a1 = c + w / 2, y0 = kind === 1 ? y - 0.95 : y - 2.25;
    if (kind === 1) wbox("north", M.rear, a0, a1, y - 2.25, y0, -0.3, 0, "klrbt");
    for (const [l, r] of [[a0, a0 + 0.001], [a1 - 0.001, a1]]) wbox("north", M.rear, l, r, y0, y, -0.2, 0, "kfbt");
    wbox("north", M.sill, a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, -0.2, 0.08, "k");
    const filled = kind === 2 && ((i === 2 && n < 13) || (i === 3 && (n < 11 || n === 12)));
    if (filled) wbox("north", M.block, a0, a1, y0, y, -0.2, -0.08, "klrbt"); else sash("north", a0, a1, y0, y, -0.16, kind ? M.black : null);
  }

  // ======== the alley wall ========
  // Six plain columns of windows on each floor: assumed, since no source shows them
  const ALLEY = [2.1, 4.6, 7.1, 9.7, 12.3, 14.8];
  pierced("east", M.rear, 0, W, 0, PARAPET, Array.from({ length: 14 }, (_, i) => ({ y0: headOf(i + 2) - 2.35, y1: headOf(i + 2) - 0.2, holes: ALLEY.map((c) => [c - 0.6, c + 0.6]) })));
  for (let n = 2; n <= 15; n++) for (const c of ALLEY) { const y1 = headOf(n) - 0.2, y0 = y1 - 2.15; for (const [l, r] of [[c - 0.6, c - 0.599], [c + 0.599, c + 0.6]]) wbox("east", M.rear, l, r, y0, y1, -0.2, 0, "kfbt"); wbox("east", M.sill, c - 0.68, c + 0.68, y0 - 0.12, y0, -0.2, 0.08, "k"); sash("east", c - 0.6, c + 0.6, y0, y1, -0.16); }
  for (const [a, b, h] of [[1.5, 4.6, 3.1], [8, 9.2, 2.3], [11.5, 14.8, 3.1]]) { wbox("east", M.panel, a, b, 0, h, 0, 0.06, "kb"); wbox("east", M.sill, a - 0.12, b + 0.12, h, h + 0.2, 0, 0.12); }
  // the fire escape near the north end (its place is from the aerial, its details are assumed)
  for (let n = 2; n <= 16; n++) {
    const y = 14.26 + (n - 4) * FLOOR + 0.75, a = 1.2, b = 5.6, o = 1.15;
    wbox("east", M.steel, a, b, y - 0.08, y, 0.05, o, ""); wbox("east", M.steel, a, b, y + 0.95, y + 1.0, o - 0.05, o, "");
    for (const p of [a, (a + b) / 2, b - 0.05]) wbox("east", M.steel, p, p + 0.05, y, y + 0.95, o - 0.05, o, "bt");
    for (const p of [a, b - 0.05]) wbox("east", M.steel, p, p + 0.05, y + 0.95, y + 1.0, 0.05, o - 0.05, "");
    // a sloping flight up to the next landing, the direction alternating
    if (n < 16) { const f = n % 2, p0 = f ? a + 0.5 : b - 0.5, p1 = f ? b - 0.9 : a + 0.9, d0 = LEN + 0.55, d1 = LEN + 1.0; for (const o2 of [1, -1]) face(M.steel, [[d0, y, p0], [d1, y, p0], [d1, y + FLOOR - 0.08, p1], [d0, y + FLOOR - 0.08, p1]], [0, o2, 0]); }
  }

  // ======== roofs ========
  const flat = (m, d0, d1, s0, s1, y) => face(m, [[d0, y, s0], [d1, y, s0], [d1, y, s1], [d0, y, s1]], [0, 1, 0]);
  flat(M.roof, 0.35, UD, 0.35, US, ROOF); flat(M.roof, 0.35, LEN - 0.35, US, W - 0.35, ROOF);
  // parapets round the lower roof: white membrane inside, a pale cap
  box(M.roof, 0.3, 0.35, ROOF, PARAPET, 0.35, W - 0.35, "wnsbt"); box(M.roof, 0.35, LEN - 0.35, ROOF, PARAPET, W - 0.35, W - 0.3, "wesbt"); box(M.roof, 0.35, UD, ROOF, PARAPET, 0.3, 0.35, "wenbt"); box(M.roof, LEN - 0.35, LEN - 0.3, ROOF, PARAPET, US, W - 0.35, "ensbt");
  box(M.cap, -0.1, 0.4, PARAPET, PARAPET + 0.1, -0.05, W + 0.1); box(M.cap, 0.4, LEN + 0.05, PARAPET, PARAPET + 0.1, W - 0.4, W + 0.1, "w"); box(M.cap, 0.4, UD, PARAPET, PARAPET + 0.1, -0.05, 0.4, "we"); box(M.cap, LEN - 0.4, LEN + 0.05, PARAPET, PARAPET + 0.1, US, W - 0.4, "ns");
  // the 17th floor, set back about 6 m from Madison and 5 m from Wabash; its north and alley walls carry straight up
  box(M.stucco, UD, LEN, ROOF, UPPER + 0.3, 0, US, "nebt"); box(M.rear, UD, LEN, PARAPET, UPPER + 0.3, 0, US, "wsbt");
  flat(M.roof, UD + 0.3, LEN - 0.3, 0.3, US - 0.3, UPPER);
  for (const [d0, d1, s0, s1, k] of [[UD - 0.06, LEN + 0.04, US - 0.3, US + 0.06, ""], [UD - 0.06, UD + 0.3, -0.04, US - 0.3, "s"], [LEN - 0.3, LEN + 0.04, -0.04, US - 0.3, "s"], [UD + 0.3, LEN - 0.3, -0.04, 0.3, "we"]]) box(M.cap, d0, d1, UPPER + 0.3, UPPER + 0.42, s0, s1, k);
  // glass doors onto the terrace, one group for each bay behind (assumed)
  for (let i = 0; i < 9; i++) { const c = 7.9 + i * 4.9; box(M.sash, c - 1.3, c + 1.3, ROOF + 0.1, ROOF + 2.45, US, US + 0.06, "nb"); for (const o of [-0.63, 0.63]) box(i % 3 === 1 ? M.blind : M.glass, c + o - 0.55, c + o + 0.55, ROOF + 0.2, ROOF + 2.35, US + 0.06, US + 0.12, "nb"); }
  // low walls that divide the terrace, at the brown marks in the aerial (their height is assumed)
  for (const d of [15.4, 25.2, 34.8]) box(M.cap, d - 0.06, d + 0.06, ROOF, ROOF + 1.1, US + 0.15, W - 0.45, "b");

  // the raised parts of the upper roof
  const R1 = 69.0, R2 = 68.2;
  box(M.stucco, 9.3, 25.7, UPPER, R1, 0.02, 4.8, "nbt"); box(M.rear, 9.3, 25.7, UPPER + 0.42, R1, 0.02, 4.8, "wesbt"); flat(M.roof, 9.3, 25.7, 0.02, 4.8, R1); box(M.cap, 9.24, 25.76, R1 + 0.05, R1 + 0.17, -0.03, 0.27); box(M.cap, 9.24, 9.5, R1 + 0.05, R1 + 0.17, 0.27, 4.86, "n"); box(M.cap, 25.5, 25.76, R1 + 0.05, R1 + 0.17, 0.27, 4.86, "n");
  box(M.stucco, 39.3, LEN - 0.02, UPPER, R2, 0.02, 5.7, "nbet"); box(M.rear, 39.3, LEN - 0.02, UPPER + 0.42, R2, 0.02, 5.7, "wsbt"); flat(M.roof, 39.3, LEN - 0.02, 0.02, 5.7, R2);
  // the cooling tower at the Wabash end: louvered sides and one big fan
  { const d0 = 0.75, d1 = 4.75, s0 = 5.1, s1 = 10.6, top = 68.6;
    for (const d of [d0 + 0.2, d1 - 0.35]) for (const s of [s0 + 0.2, (s0 + s1) / 2, s1 - 0.35]) box(M.steel, d, d + 0.15, ROOF, 64.7, s, s + 0.15, "bt");
    box(M.unit, d0, d1, 64.7, top, s0, s1);
    for (let i = 0; i < 6; i++) { const y = 65.0 + i * 0.36; box(M.dark, d0 - 0.06, d0, y, y + 0.2, s0 + 0.3, s1 - 0.3, "e"); box(M.dark, d0 + 0.3, d1 - 0.3, y, y + 0.2, s1, s1 + 0.06, "n"); box(M.dark, d0 + 0.3, d1 - 0.3, y, y + 0.2, s0 - 0.06, s0, "s"); }
    const c = (d0 + d1) / 2, e = (s0 + s1) / 2; post(M.unit, c, e, top, 69.1, 1.75, 28, M.dark);
    for (let i = 0; i < 4; i++) { const t = Math.PI * i / 2 + 0.6, at = (q, r) => [c + Math.cos(q) * r, 69.17, e + Math.sin(q) * r]; face(M.unit, [at(t, 0.2), at(t, 1.6), at(t + 0.42, 1.6), at(t + 0.42, 0.2)], [0, 1, 0]); }
    post(M.steel, c, e, 69.1, 69.28, 0.3, 10); }
  /** A condensing unit with fans on top: its corner, size, base height and the fans' centers. */
  const cooler = (d0, d1, s0, s1, y, h, fans) => {
    for (const d of [d0 + 0.1, d1 - 0.25]) box(M.steel, d, d + 0.15, y, y + 0.25, s0, s1, "b");
    box(M.unit, d0, d1, y + 0.25, y + h, s0, s1); for (const [d, s] of fans) { post(M.steel, d, s, y + h, y + h + 0.1, 0.46, 14, M.dark); post(M.unit, d, s, y + h + 0.1, y + h + 0.16, 0.1, 6); }
  };
  cooler(34.7, 37.0, 1.9, 4.4, UPPER, 1.9, [[35.3, 2.55], [36.4, 2.55], [35.3, 3.75], [36.4, 3.75]]); cooler(36.8, 38.6, 5.9, 8.7, UPPER, 1.8, [[37.7, 6.6], [37.7, 7.95]]); cooler(26.9, 28.1, 0.8, 3.4, UPPER, 1.3, []); cooler(9.6, 11.9, 5.0, 6.4, UPPER, 1.1, [[10.7, 5.7]]);
  // a wood deck with a curved white screen on its northwest side
  { const c = [32.2, 9.5], r = 2.9, n = 10, at = (i, y, k) => { const t = Math.PI + (Math.PI / 2) * i / n; return [c[0] + Math.cos(t) * (r + k), y, c[1] + Math.sin(t) * (r + k)]; };
    for (let i = 0; i < n; i++) { const t = Math.PI + (Math.PI / 2) * (i + 0.5) / n, o = [Math.cos(t), 0, Math.sin(t)]; face(M.cap, [at(i, UPPER, 0.12), at(i + 1, UPPER, 0.12), at(i + 1, UPPER + 1.5, 0.12), at(i, UPPER + 1.5, 0.12)], o); face(M.cap, [at(i, UPPER, 0), at(i + 1, UPPER, 0), at(i + 1, UPPER + 1.5, 0), at(i, UPPER + 1.5, 0)], o.map((v) => -v)); face(M.cap, [at(i, UPPER + 1.5, 0), at(i + 1, UPPER + 1.5, 0), at(i + 1, UPPER + 1.5, 0.12), at(i, UPPER + 1.5, 0.12)], [0, 1, 0]); }
    box(M.wood, 31.0, 33.0, UPPER, UPPER + 0.35, 7.1, 8.6, "b"); box(M.wood, 29.9, 31.0, UPPER, UPPER + 0.2, 8.6, 9.9, "b"); }
  // square hatches by the alley and round vents, set out from the aerial
  for (const [d, s, y] of [[44.5, 1.6, R2], [44.5, 3.2, R2], [44.5, 6.9, UPPER], [44.5, 8.5, UPPER]]) { box(M.cap, d - 0.5, d + 0.5, y, y + 0.35, s - 0.42, s + 0.42, "b"); box(M.dark, d - 0.35, d + 0.35, y + 0.35, y + 0.41, s - 0.28, s + 0.28, "b"); }
  box(M.wood, 39.6, 41.2, UPPER, UPPER + 0.4, 6.4, 7.6, "b");
  for (const [d, s, y] of [[14.7, 7.2, UPPER], [17.3, 6.9, UPPER], [17.3, 9.2, UPPER], [14.8, 9.4, UPPER], [20.9, 9.1, UPPER], [24.3, 9.3, UPPER], [31.6, 4.6, UPPER], [32.6, 1.4, UPPER], [33.9, 1.3, UPPER], [13.4, 2.7, R1], [18.0, 1.6, R1], [7.2, 1.5, UPPER], [7.1, 7.9, UPPER], [46.4, 6.1, UPPER], [43.1, 8.9, UPPER], [17.3, 14.6, ROOF], [28.4, 14.4, ROOF]]) { post(M.steel, d, s, y, y + 0.75, 0.13, 8); post(M.unit, d, s, y + 0.75, y + 0.95, 0.25, 10); }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "5-n-wabash";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
