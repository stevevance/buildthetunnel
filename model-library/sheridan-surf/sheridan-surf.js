/*
 * Sheridan Surf, 421-425 W Surf St, Lakeview: a nine-story apartment hotel of 1922 by Grossman & Proskauer, in brown brick over a
 * two-story terra cotta base. Rented today as Reside on Surf. A contributing building in the Surf-Pine Grove landmark district.
 *
 *   import { buildSheridanSurf, SHERIDAN_SURF_CENTRE } from "./sheridan-surf.js";
 *   scene.add(buildSheridanSurf({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at Surf St's sidewalk.
 * Replaces OpenStreetMap way 210327108.
 *
 * Measured: the outline (OpenStreetMap, which the County's aerials match); the roof's parts in plan (County aerials, 2023-2025).
 * Scaled: the front and the first 12.6 m of the west wall, from the landmark report's photo, whose camera was solved on the outline;
 *   the roof line, 31 m, from that photo and the 2025 shadow (within about 2 m); the raised roofs, from their shadows.
 * Assumed: the rest of the west wall, the east and south walls, the fire escape's details, equipment heights, relief depths, aging.
 * Not drawn: signs, the parking behind, people.
 * About 17,800 triangles and 25 materials. Sources, licenses and notes: sheridan-surf.md.
 */
export const SHERIDAN_SURF_CENTRE = [-87.64036, 41.93389];
export const SHERIDAN_SURF_BBOX = [-87.64049, 41.933552, -87.640245, 41.934285];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// The basemap outline this model replaces, as OpenStreetMap has it
const OSM = [[[-87.6404507,41.9335534],[-87.6404709,41.93423],[-87.6402743,41.9342329],[-87.6402522,41.9335577],[-87.6404507,41.9335534]]];
/** Closed rings [x, z, x, z, ...] round origin, for hiding the basemap's building. */
export function sheridanSurfBuildingFootprints(origin = SHERIDAN_SURF_CENTRE) {
  return OSM.map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KZ]));
}
export const sheridanSurfSite = sheridanSurfBuildingFootprints;

/*
 * The building's own frame: x across (east positive) from its center line, z back from the Surf St front.
 * It sits on the outline's north edge and turns with it.
 */
const FRONT = [-1.04, -37.92], TURN = 0.0233, H = 8.18, LEN = 75.09;
// ---------- heights, meters above the sidewalk ----------
const GRANITE = 1.0, BELT = 5.2, BASE = 8.4, HEAD = 26.05, FRIEZE = 29.2, ROOF = 31.0, DECK = 30.2;
const PLAT = 31.1, STAIR = 33.4, SOUTH = 33.8, SDECK = 33.2, TANK = 37.1;
const PITCH = 3.13, sill = (n) => 8.8 + (n - 3) * PITCH;                    // window sills, floors 3 to 9
const WIN = 1.5;                                                          // window height, floors 3 to 9
const RET = 12.6, RET_E = 4.2;                                            // how far the terra cotta runs back, west and east
const ZA = 28.3, ZA2 = 40.4, ZD = 45.1, ZS = 61.9;                        // roof parts, back from the front

export function buildSheridanSurf({ THREE, origin = SHERIDAN_SURF_CENTRE } = {}) {
  let seed = 1922;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  /** Paints a repeating canvas texture. */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** Rows of bricks, each its own slight shade, with faint streaks of grime. */
  const bricks = (c, joint, spread, grime) => paint(512, 512, (g, w, h) => {
    g.fillStyle = joint; g.fillRect(0, 0, w, h);
    const cols = 10, rows = 32, bw = w / cols, bh = h / rows;
    // odd rows shift half a brick
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      g.fillStyle = rgb(c, 1 - spread / 2 + rnd() * spread);
      for (const x of [i * bw + (r % 2) * bw / 2, i * bw + (r % 2) * bw / 2 - w]) g.fillRect(x + 0.75, r * bh + 0.75, bw - 1.5, bh - 1.5);
    }
    for (let i = 0; i < grime; i++) { g.fillStyle = "rgba(50,42,34," + (0.02 + rnd() * 0.05) + ")"; g.fillRect(rnd() * w, rnd() * h, 6 + rnd() * 40, 40 + rnd() * 160); }
  });
  // Terra cotta base: one deep joint per course, as in the photo, and hardly any upright ones
  const stoneMap = paint(512, 512, (g, w, h) => {
    for (let r = 0; r < 4; r++) {
      for (let i = 0; i < 4; i++) { g.fillStyle = rgb([223, 212, 186], 0.97 + rnd() * 0.06); g.fillRect(i * 128, r * 128, 128, 128); }
      g.fillStyle = "#8d8470"; g.fillRect(0, r * 128, w, 9); g.fillStyle = "#eee5cd"; g.fillRect(0, r * 128 + 9, w, 4);
    }
    for (let i = 0; i < 18; i++) { g.fillStyle = "rgba(84,74,56," + (0.02 + rnd() * 0.04) + ")"; g.fillRect(rnd() * w, rnd() * h, 8 + rnd() * 30, 40 + rnd() * 140); }
  });
  // White roofing, with gray stains where water stands
  const roofMap = paint(1024, 1024, (g, w, h) => {
    g.fillStyle = "#dedcd3"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(150,146,134,0.35)"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 128, w, 2);
    for (let i = 0; i < 26; i++) {
      const x = 90 + rnd() * (w - 180), y = 90 + rnd() * (h - 180);
      for (let k = 0; k < 14; k++) { g.fillStyle = "rgba(122,108,88,0.07)"; g.beginPath(); g.ellipse(x + (rnd() - 0.5) * 80, y + (rnd() - 0.5) * 50, 8 + rnd() * 30, 6 + rnd() * 18, rnd() * 3, 0, 7); g.fill(); }
    }
  });
  const paverMap = paint(512, 512, (g) => {
    // 2 ft pavers, 8 by 8
    for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) { g.fillStyle = "#63605a"; g.fillRect(i * 64, k * 64, 64, 64); g.fillStyle = rgb([134, 130, 122], 0.94 + rnd() * 0.12); g.fillRect(i * 64 + 1, k * 64 + 1, 62, 62); }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    brick: mat("brown brick", 0xffffff, 0.95, bricks([150, 133, 111], "#7c6f5e", 0.2, 22)), side: mat("side and rear brick", 0xffffff, 0.95, bricks([168, 147, 118], "#8b7a63", 0.2, 34)),
    stone: mat("terra cotta base", 0xffffff, 0.8, stoneMap), trim: mat("cream terra cotta", 0xe6dcc3, 0.8), shade: mat("terra cotta in recesses", 0xb9ae93, 0.85),
    granite: mat("dark base course", 0x4b4a48, 0.75), frame: mat("window frames", 0x23272a, 0.7), glass: mat("window glass", 0x3c4a50, 0.5, null, 0.1),
    glass2: mat("window glass, blinds", 0x8b9290, 0.6), glass3: mat("window glass, darker", 0x2a3439, 0.5, null, 0.1), door: mat("doors and entry", 0x1f2422, 0.65),
    roof: mat("white roofing", 0xffffff, 0.95, roofMap), curb: mat("roof curbs", 0xc9c6bb, 0.9), paver: mat("roof pavers", 0xffffff, 0.95, paverMap), stripe: mat("white strips in the deck", 0xd8d6ce, 0.9),
    gray: mat("weathered gray roof", 0x85827a, 0.95), ring: mat("old tank ring", 0x6d6a62, 0.95), unit: mat("roof equipment", 0xc5c4bb, 0.75, null, 0.1), dark: mat("openings and fans", 0x26282a, 0.8),
    iron: mat("fire escape and rails", 0x34383a, 0.75, null, 0.1), canopy: mat("canopy", 0x5f6b62, 0.9), umbrella: mat("roof deck shade", 0x4a74b8, 0.9), wood: mat("deck furniture", 0x76614a, 0.9), leaf: mat("planters", 0x4f6c39, 1), walk: mat("sidewalk", 0xb7b2a7, 0.95),
  };
  const TILE = new Map([[M.brick, 2.4], [M.side, 2.4], [M.stone, 2.08], [M.roof, 17], [M.paver, 4.88]]);
  const bins = new Map();                                   // positions and texture coordinates for each material

  // ======== parts ========
  /** A four-sided face, corners counterclockwise from outside; uv is in meters along the face. */
  const quad = (m, p, uv) => {
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const b = bins.get(m), k = TILE.get(m) || 1;
    for (const i of [0, 1, 2, 0, 2, 3]) { b.p.push(...p[i]); b.t.push(uv[i][0] / k, uv[i][1] / k); }
  };
  /*
   * A wall's own frame: o is its left end seen from outside, u runs to the right, n points out.
   * Everything on a wall is placed by meters along it (a, b), height, and depth (d, out from the wall).
   */
  const wallFrame = (o, u, n) => ({ at: (a, y, d) => [o[0] + u[0] * a + n[0] * d, y, o[1] + u[1] * a + n[1] * d] });
  const N = wallFrame([H, 0], [-1, 0], [0, -1]), W = wallFrame([-H, 0], [0, 1], [-1, 0]), E = wallFrame([H, LEN], [0, -1], [1, 0]), S = wallFrame([-H, LEN], [1, 0], [0, 1]);
  const flat = (m, F, a, b, y0, y1, d = 0) => { if (b - a > 1e-3 && y1 - y0 > 1e-3) quad(m, [F.at(a, y0, d), F.at(b, y0, d), F.at(b, y1, d), F.at(a, y1, d)], [[a, y0], [b, y0], [b, y1], [a, y1]]); };
  /** A block on a wall, from depth d0 out to d1. Its back is left open. */
  const block = (m, F, a, b, y0, y1, d0, d1) => {
    flat(m, F, a, b, y0, y1, d1);
    quad(m, [F.at(a, y0, d0), F.at(a, y0, d1), F.at(a, y1, d1), F.at(a, y1, d0)], [[d0, y0], [d1, y0], [d1, y1], [d0, y1]]);
    quad(m, [F.at(b, y0, d1), F.at(b, y0, d0), F.at(b, y1, d0), F.at(b, y1, d1)], [[d1, y0], [d0, y0], [d0, y1], [d1, y1]]);
    quad(m, [F.at(a, y1, d1), F.at(b, y1, d1), F.at(b, y1, d0), F.at(a, y1, d0)], [[a, d1], [b, d1], [b, d0], [a, d0]]);
    quad(m, [F.at(a, y0, d0), F.at(b, y0, d0), F.at(b, y0, d1), F.at(a, y0, d1)], [[a, d0], [b, d0], [b, d1], [a, d1]]);
  };
  /** A level surface. */
  const plate = (m, x0, x1, z0, z1, y) => quad(m, [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], [[x0, -z1], [x1, -z1], [x1, -z0], [x0, -z0]]);
  /** An upright box standing on something, without its underside; top and sides may differ. */
  const box = (m, x0, x1, y0, y1, z0, z1, top = m) => {
    flat(m, wallFrame([x1, z0], [-1, 0], [0, -1]), 0, x1 - x0, y0, y1); flat(m, wallFrame([x0, z1], [1, 0], [0, 1]), 0, x1 - x0, y0, y1);
    flat(m, wallFrame([x0, z0], [0, 1], [-1, 0]), 0, z1 - z0, y0, y1); flat(m, wallFrame([x1, z1], [0, -1], [1, 0]), 0, z1 - z0, y0, y1);
    plate(top, x0, x1, z0, z1, y1);
  };
  /** A round post or drum. */
  const drum = (m, x, z, y0, y1, r, n = 12, top = m) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, p = (t, y) => [x + Math.cos(t) * r, y, z + Math.sin(t) * r];
      quad(m, [p(b, y0), p(a, y0), p(a, y1), p(b, y1)], [[b * r, y0], [a * r, y0], [a * r, y1], [b * r, y1]]);
      quad(top, [[x, y1, z], p(b, y1), p(a, y1), [x, y1, z]], [[0, 0], [1, 0], [1, 1], [0, 0]]);
    }
  };
  /** A flat ornament cut to an outline (seen from outside, counterclockwise, starting at its foot), standing off the wall. */
  const relief = (m, F, a, y, pts, d0, d1) => {
    const c = [a, y + 0.02], q = pts.map(([s, t]) => [a + s, y + t]);
    q.forEach((p, i) => {
      const r = q[(i + 1) % q.length];
      quad(m, [F.at(c[0], c[1], d1), F.at(p[0], p[1], d1), F.at(r[0], r[1], d1), F.at(c[0], c[1], d1)], [[0, 0], [1, 0], [1, 1], [0, 0]]);
      quad(m, [F.at(p[0], p[1], d1), F.at(p[0], p[1], d0), F.at(r[0], r[1], d0), F.at(r[0], r[1], d1)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    });
  };

  /** A window set back in its opening: dark frame, then two sashes of glass for each light. lights = widths' shares. */
  const REC = 0.24;
  const windowAt = (F, a, b, y0, y1, lights, wall) => {
    // the four sides of the opening
    quad(wall, [F.at(a, y0, 0), F.at(a, y0, -REC), F.at(a, y1, -REC), F.at(a, y1, 0)], [[0, y0], [REC, y0], [REC, y1], [0, y1]]);
    quad(wall, [F.at(b, y0, -REC), F.at(b, y0, 0), F.at(b, y1, 0), F.at(b, y1, -REC)], [[0, y0], [REC, y0], [REC, y1], [0, y1]]);
    quad(wall, [F.at(a, y1, -REC), F.at(b, y1, -REC), F.at(b, y1, 0), F.at(a, y1, 0)], [[a, 0], [b, 0], [b, REC], [a, REC]]);
    quad(wall, [F.at(a, y0, 0), F.at(b, y0, 0), F.at(b, y0, -REC), F.at(a, y0, -REC)], [[a, 0], [b, 0], [b, REC], [a, REC]]);
    flat(M.frame, F, a, b, y0, y1, -REC);
    const total = lights.reduce((s, v) => s + v, 0), mid = (y0 + y1) / 2; let s = a;
    for (const l of lights) {
      const e = s + (b - a) * l / total, r = rnd(), low = r < 0.68 ? M.glass : M.glass3, up = r < 0.36 ? M.glass2 : low;
      flat(low, F, s + 0.07, e - 0.07, y0 + 0.08, mid - 0.035, -REC + 0.05); flat(up, F, s + 0.07, e - 0.07, mid + 0.035, y1 - 0.07, -REC + 0.05);
      s = e;
    }
  };
  /** A wall with rows of windows. rows: [sill, head, [[a, b, lights], ...]], bottom to top. */
  const wall = (m, F, a0, a1, y0, y1, rows) => {
    let y = y0;
    for (const [s, h, list] of rows) {
      flat(m, F, a0, a1, y, s); let a = a0;
      for (const [p, q, lights] of list) { flat(m, F, a, p, s, h); if (lights) windowAt(F, p, q, s, h, lights, m); a = q; }
      flat(m, F, a, a1, s, h); y = h;
    }
    flat(m, F, a0, a1, y, y1);
  };
  const T3 = [0.27, 0.46, 0.27], T2 = [1, 1], T1 = [1];
  const floors = [3, 4, 5, 6, 7, 8, 9];

  // ======== the Surf St front, meters from its east corner ========
  const C = H, mirror = (a, b) => [2 * C - b, 2 * C - a];
  const BAY = [12.33, 14.53], BAY_E = mirror(...BAY), MID = [[6.3, 7.85], [8.51, 10.06]];
  const frontRow = [[...BAY_E, T3], [...MID[0], T2], [...MID[1], T2], [...BAY, T3]];
  wall(M.brick, N, 0, 2 * H, BASE, ROOF - 0.25, floors.map((n) => [sill(n), sill(n) + WIN, frontRow]));
  // the base: rusticated terra cotta, with the tall doorway cut from the ground up
  const DOOR = [6.75, 9.61], LOW = [12.5, 14.36], LOW_E = mirror(...LOW), HI = [12.4, 14.46], HI_E = mirror(...HI);
  wall(M.stone, N, 0, 2 * H, GRANITE, BASE, [[GRANITE, 3.98, [[...LOW_E], [...DOOR], [...LOW]]], [3.98, 4.05, [[...DOOR]]], [5.65, 7.25, [[...HI_E, T3], [6.45, 7.85, T2], [8.51, 9.91, T2], [...HI, T3]]]]);
  for (const [a, b] of [[0, DOOR[0]], [DOOR[1], 2 * H]]) block(M.granite, N, a ? a + 0.3 : -0.08, a ? b + 0.08 : b - 0.3, 0, GRANITE, 0, 0.08);
  // ground-floor windows: a tall window with a transom, a molded frame, and a bracket at each side of the panel above
  for (const [a, b] of [LOW_E, LOW]) {
    windowAt(N, a, b, GRANITE, 3.05, T3, M.shade); windowAt(N, a, b, 3.05, 3.98, T3, M.shade); block(M.trim, N, a, b, 2.99, 3.11, -REC, -0.06);
    block(M.trim, N, a - 0.2, a, GRANITE + 0.08, 4.18, 0, 0.09); block(M.trim, N, b, b + 0.2, GRANITE + 0.08, 4.18, 0, 0.09); block(M.trim, N, a, b, 3.98, 4.18, 0, 0.09);
    for (const s of [a - 0.2, b - 0.08]) { block(M.trim, N, s, s + 0.28, 4.45, 4.98, 0, 0.24); block(M.trim, N, s + 0.05, s + 0.23, 4.2, 4.45, 0, 0.13); }
    // the garland over the window, a string of short swags
    for (let i = 0; i < 7; i++) { const t = (i - 3) / 3, s = (a + b) / 2 + t * 0.62, y = 4.42 + 0.26 * t * t; relief(M.trim, N, s, y, [[-0.12, 0], [0, -0.09], [0.12, 0], [0.12, 0.12], [0, 0.2], [-0.12, 0.12]], 0, 0.1); }
  }
  // the doorway: dark recess, doors, side lights, frame and keystone
  {
    const [a, b] = DOOR, D = 1.1;
    quad(M.shade, [N.at(a, 0, 0), N.at(a, 0, -D), N.at(a, 4.05, -D), N.at(a, 4.05, 0)], [[0, 0], [1, 0], [1, 4], [0, 4]]);
    quad(M.shade, [N.at(b, 0, -D), N.at(b, 0, 0), N.at(b, 4.05, 0), N.at(b, 4.05, -D)], [[0, 0], [1, 0], [1, 4], [0, 4]]);
    quad(M.shade, [N.at(a, 4.05, -D), N.at(b, 4.05, -D), N.at(b, 4.05, 0), N.at(a, 4.05, 0)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad(M.walk, [N.at(a, 0.05, 0), N.at(b, 0.05, 0), N.at(b, 0.05, -D), N.at(a, 0.05, -D)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    flat(M.door, N, a, b, 0.05, 4.05, -D);
    for (const [s, e] of [[a + 0.1, a + 0.52], [a + 0.62, C - 0.05], [C + 0.05, b - 0.62], [b - 0.52, b - 0.1]]) { flat(M.glass, N, s, e, 0.3, 2.45, -D + 0.05); flat(M.glass2, N, s, e, 2.6, 3.9, -D + 0.05); }
    block(M.trim, N, a - 0.32, a, 0.0, 4.4, 0, 0.16); block(M.trim, N, b, b + 0.32, 0.0, 4.4, 0, 0.16); block(M.trim, N, a, b, 4.05, 4.4, 0, 0.16);
    relief(M.trim, N, C, 4.0, [[-0.18, 0], [0.18, 0], [0.3, 0.98], [-0.3, 0.98]], 0.1, 0.27);
    for (const s of [a - 0.32, b + 0.02]) block(M.trim, N, s, s + 0.3, 4.5, 4.98, 0, 0.26);
  }
  // Palmette crests standing on the belt course, over the doorway and both side windows
  const crest = (w, h) => [[-1, 0], [1, 0], [1, 0.14], [0.82, 0.3], [0.62, 0.22], [0.42, 0.42], [0.2, 0.56], [0.17, 0.86], [0, 1], [-0.17, 0.86], [-0.2, 0.56], [-0.42, 0.42], [-0.62, 0.22], [-0.82, 0.3], [-1, 0.14]].map(([x, y]) => [x * w, y * h]);
  for (const [s, w, h] of [[C, 1.35, 1.0], [(BAY[0] + BAY[1]) / 2, 0.98, 0.86], [(BAY_E[0] + BAY_E[1]) / 2, 0.98, 0.86]]) { relief(M.trim, N, s, BELT + 0.12, crest(w, h), 0.02, 0.2); relief(M.trim, N, s, BELT + 0.12, crest(w * 0.5, h * 0.62), 0.2, 0.27); }
  // cream strips up both sides of each bay, tied across the top of the eighth floor
  const strips = [[1.33, 1.78], [4.08, 4.53], [5.8, 6.25], [10.11, 10.56], [11.83, 12.28], [14.58, 15.03]];
  for (const [a, b] of strips) { block(M.trim, N, a, b, BASE + 0.05, HEAD + 0.4, 0, 0.1); block(M.trim, N, a + 0.14, b - 0.14, BASE + 0.5, HEAD + 0.1, 0.1, 0.16); }
  for (const i of [0, 2, 4]) block(M.trim, N, strips[i][1], strips[i + 1][0], HEAD, HEAD + 0.4, 0, 0.1);
  // stepped cream drops at the tops of the piers: three teeth, the middle one longest
  const drops = (F, a, b, list = [1.6, 2.4, 1.6]) => list.forEach((l, i) => { const w = (b - a) / list.length; block(M.trim, F, a + i * w + 0.035, a + (i + 1) * w - 0.035, HEAD + 0.4 - l, HEAD + 0.4, 0, 0.07); });
  drops(N, 4.53, 5.8); drops(N, 10.56, 11.83); drops(N, 0, 1.33, [2.4, 1.9, 1.4]); drops(N, 15.03, 2 * H, [1.4, 1.9, 2.4]);
  // sills, a low panel in each spandrel, and the brick courses that edge it
  for (const n of floors) for (const [a, b] of [BAY_E, [6.25, 10.11], BAY]) {
    if (n === 9) for (const [p, q] of a === 6.25 ? MID : [[a, b]]) block(M.trim, N, p - 0.05, q + 0.05, sill(n) - 0.12, sill(n), 0, 0.09);
    else block(M.trim, N, a - 0.04, b + 0.04, sill(n) - 0.13, sill(n), 0, 0.09);
    if (n > 3 && n < 9) block(M.brick, N, a + 0.25, b - 0.25, sill(n) - 1.25, sill(n) - 0.4, 0, 0.05);
  }

  // ======== the west wall, meters back from the front ========
  const westTop = [[1.1, 1.9, T1], [3.9, 4.85, T1], [6.2, 8.2, T2], [8.9, 10.9, T2]];
  wall(M.brick, W, 0, RET, BASE, ROOF - 0.25, floors.map((n) => [sill(n), sill(n) + WIN, westTop]));
  wall(M.stone, W, 0, RET, GRANITE, BASE, [[2.1, 3.9, [[6.5, 8.1, T2], [9.1, 10.7, T2]]], [5.65, 7.3, [[1.4, 2.2, T1], [4.1, 5.0, T1], [6.5, 8.1, T2], [9.2, 10.8, T2]]]]);
  for (const [a, b] of [[5.35, 5.8], [11.3, 11.75]]) block(M.trim, W, a, b, BASE + 0.05, HEAD + 0.4, 0, 0.1);
  block(M.trim, W, 5.8, 11.3, HEAD, HEAD + 0.4, 0, 0.1); drops(W, 0, 1.0, [2.4, 1.6]);
  for (const n of floors) for (const [a, b] of westTop) block(M.trim, W, a - 0.05, b + 0.05, sill(n) - 0.12, sill(n), 0, 0.08);
  // the terra cotta's short return on the east wall (assumed), and its moldings round both corners
  wall(M.brick, E, LEN - RET_E, LEN, BASE, ROOF - 0.25, []); wall(M.stone, E, LEN - RET_E, LEN, GRANITE, BASE, []); drops(E, LEN - 1.0, LEN, [1.6, 2.4]);
  block(M.granite, W, 0, RET, 0, GRANITE, 0, 0.08); block(M.granite, E, LEN - RET_E, LEN, 0, GRANITE, 0, 0.08);
  for (const [y0, y1, d] of [[BELT - 0.2, BELT - 0.06, 0.12], [BELT - 0.06, BELT + 0.12, 0.3], [BASE - 0.42, BASE - 0.18, 0.14], [BASE - 0.18, BASE + 0.05, 0.38], [FRIEZE, FRIEZE + 0.14, 0.07]]) {
    block(M.trim, N, -d, 2 * H + d, y0, y1, 0, d); block(M.trim, W, 0, RET, y0, y1, 0, d); block(M.trim, E, LEN - RET_E, LEN, y0, y1, 0, d);
  }

  // ======== the long side walls and the back (window layout assumed) ========
  const cols = []; for (let i = 0; i < 17; i++) { const s = 14.5 + i * 3.56, w = i % 2 ? 1.85 : 1.0; cols.push([s, s + w, i % 2 ? T2 : T1]); }
  const flip = (list) => list.map(([a, b, l]) => [LEN - b, LEN - a, l]).reverse();
  const eastCols = [[5.6, 6.6, T1], [9.4, 11.25, T2], ...cols], rearCols = [[1.6, 2.6, T1], [4.6, 6.45, T2], [9.9, 11.75, T2], [13.75, 14.75, T1]];
  const lower = [[2.1, 3.7], [5.65, 7.15]], sideRows = (list) => [...lower.map((r) => [...r, list]), ...floors.map((n) => [sill(n), sill(n) + WIN, list])];
  wall(M.side, W, RET, LEN, 0, ROOF - 0.25, sideRows(cols)); wall(M.side, E, 0, LEN - RET_E, 0, ROOF - 0.25, sideRows(flip(eastCols))); wall(M.side, S, 0, 2 * H, 0, ROOF - 0.25, sideRows(rearCols));
  for (const [F, list] of [[W, cols], [E, flip(eastCols)], [S, rearCols]]) for (const [y] of [...lower, ...floors.map((n) => [sill(n)])]) for (const [a, b] of list) block(M.curb, F, a - 0.05, b + 0.05, y - 0.11, y, 0, 0.06);
  // the taller south end, with a few windows in its top story
  const top = [[31.35, 32.55]];
  wall(M.side, W, ZS, LEN, ROOF - 0.25, SOUTH - 0.22, [[...top[0], cols.slice(14)]]); wall(M.side, E, 0, LEN - ZS, ROOF - 0.25, SOUTH - 0.22, [[...top[0], flip(cols.slice(14))]]);
  wall(M.side, S, 0, 2 * H, ROOF - 0.25, SOUTH - 0.22, [[...top[0], rearCols]]);
  flat(M.side, wallFrame([H, ZS], [-1, 0], [0, -1]), 0, 2 * H, DECK, SOUTH - 0.22);
  // back door
  block(M.door, S, 7.4, 8.7, 0, 2.2, 0, 0.06); block(M.trim, S, 7.2, 8.9, 2.3, 2.5, 0, 0.1);

  // ======== roofs ========
  const P = 0.35;                                          // parapet thickness
  /** A parapet's coping and inner face along one side; axis says which way it runs. */
  const cope = (F, a, b, y, deck, m = M.trim) => { block(m, F, a, b, y - 0.25, y, -P - 0.05, 0.09); quad(M.curb, [F.at(b, deck, -P), F.at(a, deck, -P), F.at(a, y - 0.2, -P), F.at(b, y - 0.2, -P)], [[b, deck], [a, deck], [a, y], [b, y]]); };
  cope(N, -0.09, 2 * H + 0.09, ROOF, DECK); cope(W, P + 0.05, ZS, ROOF, DECK); cope(E, LEN - ZA, LEN - P - 0.05, ROOF, DECK);
  const N2 = wallFrame([H, ZS], [-1, 0], [0, -1]);
  cope(S, -0.09, 2 * H + 0.09, SOUTH, SDECK, M.curb); cope(N2, -0.09, 2 * H + 0.09, SOUTH, SDECK, M.curb); cope(W, ZS + P + 0.05, LEN - P - 0.05, SOUTH, SDECK, M.curb); cope(E, P + 0.05, LEN - ZS - P - 0.05, SOUTH, SDECK, M.curb);
  plate(M.roof, -H + P, H - P, P, ZA, DECK); plate(M.roof, -H + P, -1.75, ZA, ZS, DECK); plate(M.roof, -H + P, H - P, ZS + P, LEN - P, SDECK);
  // gray walkway pavers along the south edge of the front roof
  box(M.paver, -1.2, 6.9, DECK, DECK + 0.08, ZA - 2.6, ZA - 0.05);
  // stair and elevator penthouse beside the deck
  box(M.side, -7.7, -1.95, DECK, STAIR - 0.2, ZA, ZA2, M.roof); box(M.curb, -7.78, -1.87, STAIR - 0.2, STAIR + 0.15, ZA - 0.08, ZA2 + 0.08, M.curb); box(M.roof, -7.45, -2.2, STAIR + 0.15, STAIR + 0.2, ZA + 0.25, ZA2 - 0.25);
  box(M.unit, -4.7, -3.3, STAIR + 0.2, STAIR + 0.5, ZA2 - 1.9, ZA2 - 0.55, M.dark); drum(M.unit, -4.1, ZA + 1.3, STAIR + 0.2, STAIR + 0.8, 0.22);
  for (const z of [ZA + 3.2, ZA + 8.4]) block(M.door, wallFrame([-1.95, z + 1], [0, -1], [1, 0]), 0, 1, PLAT, PLAT + 2.05, 0, 0.06);
  // the raised half: roof deck, the white strip east of it, and the white roof behind
  box(M.curb, -1.75, H - P + 0.02, DECK, PLAT, ZA + 0.03, ZS, M.roof);
  block(M.side, wallFrame([H, ZS], [0, -1], [1, 0]), 0, ZS - ZA, ROOF - 0.25, PLAT + 0.32, -P - 0.08, 0); block(M.curb, wallFrame([H, ZS], [0, -1], [1, 0]), 0, ZS - ZA + 0.05, PLAT + 0.32, PLAT + 0.45, -P - 0.12, 0.09);
  box(M.paver, -1.65, 5.3, PLAT, PLAT + 0.12, ZA + 0.45, ZD); for (const z of [30.8, 32.5, 35.0, 36.7, 39.2, 41.7]) box(M.stripe, -1.6, 5.25, PLAT + 0.12, PLAT + 0.17, z - 0.28, z + 0.28);
  box(M.paver, -1.7, -0.65, PLAT, PLAT + 0.1, ZD, ZS - 0.05);
  for (const z of [34.4, 39.9, 45.2]) box(M.curb, 5.35, H - P - 0.02, PLAT, PLAT + 0.22, z - 0.09, z + 0.09);
  box(M.curb, -0.62, -0.45, PLAT, PLAT + 0.22, ZD + 0.15, ZS - 0.05); for (const z of [51.2, 56.7]) box(M.curb, -0.45, H - P - 0.05, PLAT, PLAT + 0.18, z - 0.08, z + 0.08);
  /** A metal guard rail between two points: posts, three rails. */
  const rail = (x0, z0, x1, z1, y, h = 1.05) => {
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.5)), r = 0.025;
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box(M.iron, x - r, x + r, y, y + h - 0.03, z - r, z + r); }
    for (const t of [0.35, 0.7, 1]) box(M.iron, Math.min(x0, x1) - 0.03, Math.max(x0, x1) + 0.03, y + h * t - 0.05, y + h * t, Math.min(z0, z1) - 0.03, Math.max(z0, z1) + 0.03);
  };
  rail(-1.6, ZA + 0.2, 5.4, ZA + 0.2, PLAT); rail(5.4, ZA + 0.2, 5.4, ZD + 0.1, PLAT); rail(-0.55, ZD + 0.1, 5.4, ZD + 0.1, PLAT); rail(-1.72, ZA2 + 0.2, -1.72, ZS - 0.2, PLAT);
  // deck furniture, placed from the 2025 aerial: a blue shade, tables, benches, planters and grills
  { const y = PLAT + 0.17; for (const [x, z] of [[2.0, 30.0], [4.7, 30.0], [2.0, 32.2], [4.7, 32.2]]) box(M.iron, x - 0.04, x + 0.04, y - 0.05, y + 2.4, z - 0.04, z + 0.04); box(M.umbrella, 1.85, 4.85, y + 2.4, y + 2.5, 29.85, 32.35); }
  for (const [x, z, w, d, h] of [[-1.25, 32.1, 0.5, 3.5, 0.48], [2.7, 39.95, 3.9, 0.4, 0.6], [3.1, 34.0, 0.8, 1.4, 0.75], [3.1, 37.6, 0.8, 0.9, 0.75], [1.6, 34.2, 0.55, 0.55, 0.45], [1.7, 36.0, 0.55, 0.55, 0.45], [4.4, 35.9, 0.55, 0.55, 0.45], [4.3, 33.6, 0.55, 0.55, 0.45]]) box(M.wood, x - w / 2, x + w / 2, PLAT + 0.12, PLAT + 0.12 + h, z - d / 2, z + d / 2);
  box(M.leaf, 0.85, 4.55, PLAT + 0.72, PLAT + 1.0, 39.8, 40.1); box(M.dark, 0.2, 2.2, PLAT + 0.12, PLAT + 1.1, ZD - 0.75, ZD - 0.2);
  box(M.wood, 0.9, 4.1, PLAT + 0.12, PLAT + 0.55, ZA + 0.5, ZA + 0.85); box(M.leaf, 1.0, 4.0, PLAT + 0.55, PLAT + 0.85, ZA + 0.55, ZA + 0.8);
  // open-topped equipment pen at the back of the raised half
  for (const [x0, x1, z0, z1] of [[3.9, 7.7, 56.95, 57.1], [3.9, 7.7, 60.65, 60.8], [3.9, 4.05, 57.1, 60.65], [7.55, 7.7, 57.1, 60.65]]) box(M.curb, x0, x1, PLAT, PLAT + 1.35, z0, z1);
  box(M.unit, 4.9, 6.7, PLAT, PLAT + 1.0, 57.9, 59.9); drum(M.dark, 5.8, 58.9, PLAT + 1.0, PLAT + 1.12, 0.72, 16);
  // vents on the low roofs
  for (const [x, z, y] of [[-4.6, 43.5, DECK], [-5.0, 52.0, DECK], [-3.5, 59.0, DECK], [2.4, 48.3, PLAT], [-5.5, 6.5, DECK], [4.6, 3.8, DECK], [0.3, 14.5, DECK], [3.9, 19.0, DECK], [-4.2, 21.5, DECK]]) drum(M.unit, x, z, y, y + 0.55, 0.13, 8, M.dark);
  // the south end: the brick tank house with its gray roof, the mark of the old tank, and a fan
  box(M.side, -7.4, -0.6, SDECK, TANK - 0.25, 68.4, LEN - 0.4, M.gray); box(M.curb, -7.48, -0.52, TANK - 0.25, TANK, 68.32, LEN - 0.32, M.gray);
  for (let i = 0; i < 32; i++) {                            // a flat ring where the tank stood
    const a = i / 32 * Math.PI * 2, b = (i + 1) / 32 * Math.PI * 2, p = (t, r) => [-3.9 + Math.cos(t) * r, TANK + 0.06, 72.2 + Math.sin(t) * r];
    quad(M.ring, [p(a, 1.72), p(b, 1.72), p(b, 1.92), p(a, 1.92)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }
  box(M.unit, -4.7, -2.6, TANK, TANK + 1.1, 68.5, 70.3); drum(M.dark, -3.65, 69.4, TANK + 1.1, TANK + 1.25, 0.62, 18); box(M.unit, -1.75, -0.8, TANK, TANK + 0.7, 68.5, 69.7);
  box(M.unit, -0.3, 1.1, SDECK, SDECK + 0.95, 64.4, 65.8); box(M.dark, 0.0, 0.8, SDECK + 0.95, SDECK + 1.02, 64.7, 65.5); drum(M.unit, -1.7, 65.6, SDECK, SDECK + 0.8, 0.28, 10, M.dark); drum(M.unit, 2.7, 62.9, SDECK, SDECK + 0.6, 0.15, 8, M.dark);
  block(M.door, wallFrame([-0.6, 72.0], [0, -1], [1, 0]), 0, 1, SDECK, SDECK + 2.05, 0, 0.06);

  // ======== the fire escape on the west wall ========
  {
    const a = 13.1, b = 18.4, d = 1.75, at = (s, y, q) => W.at(s, y, q);
    for (let n = 2; n <= 9; n++) {
      const y = n === 2 ? 4.95 : sill(n) - 0.35, next = n === 2 ? sill(3) - 0.35 : y + PITCH;
      block(M.iron, W, a, b, y - 0.08, y, 0.0, d);
      for (const t of [0.5, 1.0]) { block(M.iron, W, a, b, y + t - 0.04, y + t, d - 0.05, d); block(M.iron, W, a, a + 0.05, y + t - 0.04, y + t, 0, d - 0.05); block(M.iron, W, b - 0.05, b, y + t - 0.04, y + t, 0, d - 0.05); }
      for (let i = 0; i <= 5; i++) { const s = a + (b - a - 0.05) * i / 5; block(M.iron, W, s, s + 0.05, y, y + 0.96, d - 0.05, d - 0.005); }
      if (n === 9) continue;
      // a flight up to the next landing, turning at each floor: two sloped strings and its treads
      const s0 = n % 2 ? a + 0.7 : b - 0.7, s1 = n % 2 ? b - 0.9 : a + 0.9;
      for (const q of [0.95, 1.55]) { const L = [at(s0, y, q), at(s1, next - 0.08, q), at(s1, next + 0.12, q), at(s0, y + 0.2, q)], uv = [[0, 0], [1, 0], [1, 1], [0, 1]]; quad(M.iron, L, uv); quad(M.iron, [...L].reverse(), uv); }
      for (let i = 1; i < 11; i++) { const t = i / 11, s = s0 + (s1 - s0) * t, h = y + (next - y) * t; block(M.iron, W, s - 0.12, s + 0.12, h, h + 0.03, 0.97, 1.53); }
    }
  }

  // ======== the canopy over the sidewalk, and the sidewalk ========
  {
    const w = 1.55, z0 = -4.85, z1 = -0.3, y0 = 2.65, n = 12, arc = (i) => { const t = Math.PI * i / n; return [-Math.cos(t) * w, y0 + 0.35 + Math.sin(t) * 0.75]; };
    // the arched top, its underside, and both ends
    for (let i = 0; i < n; i++) {
      const [xa, ya] = arc(i), [xb, yb] = arc(i + 1), uv = [[0, 0], [1, 0], [1, 1], [0, 1]], q = [[xa, ya, z0], [xa, ya, z1], [xb, yb, z1], [xb, yb, z0]];
      quad(M.canopy, q, uv); quad(M.canopy, q.map(([x, y, z]) => [x * 0.96, y - 0.06, z]).reverse(), uv);
      quad(M.canopy, [[0, y0, z0], [xa, ya, z0], [xb, yb, z0], [0, y0, z0]], uv); quad(M.canopy, [[0, y0, z1], [xb, yb, z1], [xa, ya, z1], [0, y0, z1]], uv);
    }
    for (const s of [-1, 1]) box(M.canopy, s * w - 0.03, s * w + 0.03, y0, y0 + 0.36, z0, z1);
    flat(M.canopy, wallFrame([w, z0], [-1, 0], [0, -1]), 0, 2 * w, y0, y0 + 0.36, 0);
    for (const s of [-1, 1]) for (const z of [z0 + 0.12, -1.0]) drum(M.iron, s * (w - 0.12), z, 0.04, y0 + 0.3, 0.045, 8);
  }
  box(M.walk, -H, H, -0.2, 0.04, -5.6, -0.09);

  // ======== one mesh for each material ========
  const group = new THREE.Group(), inner = new THREE.Group(); group.name = "Sheridan Surf, 425 W Surf St";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; inner.add(mesh);
  }
  inner.position.set(FRONT[0], 0, FRONT[1]); inner.rotation.y = TURN; group.add(inner);
  group.position.set((SHERIDAN_SURF_CENTRE[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - SHERIDAN_SURF_CENTRE[1]) * KZ);
  return group;
}
