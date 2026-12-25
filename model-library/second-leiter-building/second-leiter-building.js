/*
 * The Second Leiter Building (Leiter II; later Sears, then Robert Morris), 401-441 S. State St., Chicago: William Le Baron Jenney,
 * built 1889-91; a National Historic Landmark and a Chicago Landmark. The exterior as it stands today, for Chicago Cityscape's
 * Development Map.
 *
 *   import { buildSecondLeiterBuilding, SECOND_LEITER_BUILDING_CENTRE } from "./second-leiter-building.js";
 *   scene.add(buildSecondLeiterBuilding({ THREE, origin: SECOND_LEITER_BUILDING_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in second-leiter-building.md):
 *   measured    the outline (OpenStreetMap way 124873929); the roof, the penthouses and the alley setback (2022 LiDAR and the aerial)
 *   counted     eight floors, the windows in each bay, nine bays on State Street and three on Ida B. Wells Drive (photos)
 *   scaled      every floor's sills and heads, the courses and the cornice, from one 2009 photo tied to the LiDAR roof, +-0.4 m
 *   assumed     the Van Buren Street front (drawn like State Street's), the alley side, the arcade's depth, the aging
 *
 * About 34,700 triangles, 8 materials. Replaces OpenStreetMap way 124873929 only. Not drawn: lettering, clocks, signs, carved detail on the capitals.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const SECOND_LEITER_BUILDING_CENTRE = [-87.627203, 41.876316];
export const SECOND_LEITER_BUILDING_BBOX = [-87.627481, 41.875759, -87.626919, 41.876874];   // west, south, east, north

// OpenStreetMap way 124873929's corners, in meters from the center (x east, z south)
const OUTLINE = [[-22.98, -61.1], [-0.83, -61.53], [17.86, -61.89], [20.78, -61.97], [23.36, 56.54], [23.5, 60.97], [-20.75, 61.8], [-20.87, 56.93], [-20.92, 54.22], [-21.9, -0.4], [-22.63, -41.17]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(SECOND_LEITER_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - SECOND_LEITER_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function secondLeiterBuildingFootprints(origin = SECOND_LEITER_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}
export const secondLeiterBuildingBuildingFootprints = secondLeiterBuildingFootprints;   // the name the shared tools look for

// ---------- the plan, square to the building (it stands about 1 degree off the axes) ----------
const TURN = 0.0185, HX = 21.25, HZ = 60.8, EX = 21.8;               // the granite's face on State, on the side streets, and the alley wall
const CORNER = 3.5, PIER = 1.9, DEEP = -0.9;                         // corner piers, pilasters, and how far back the bays are closed
const SETX = 16.6, SET0 = -19.9, SET1 = 18.1, LOWROOF = 20.6;        // the alley setback: its wall, its ends and its roof
// ---------- heights: [sill, head] of floors 2 to 8 ----------
const FL = [[6.75, 10.5], [11.75, 15.0], [15.95, 19.55], [20.5, 23.95], [25.0, 28.0], [29.2, 32.3], [33.6, 35.75]];
const TOP = 40.8, deckY = (x) => 40.3 - (x + 21.85) * 0.0275;        // the roof falls about a meter toward the alley
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export function buildSecondLeiterBuilding({ THREE, origin = SECOND_LEITER_BUILDING_CENTRE } = {}) {
  let seed = 1891;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const grey = (v) => { const g = Math.round(255 * Math.min(1, v)); return "rgb(" + g + "," + g + "," + g + ")"; };
  const speck = (c, n, k) => { for (let i = 0; i < k; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(70,55,45,0.07)" : "rgba(255,255,255,0.09)"; c.fillRect(rnd() * n, rnd() * n, 3, 3); } };
  // granite ashlar, 3.6 x 3.6 m: four courses, two blocks to a course, with faint weather streaks
  const ashlarTex = paint(512, 512, (c, n) => {
    for (let r = 0; r < 4; r++) for (let b = -1; b < 3; b++) { c.fillStyle = grey(0.9 + rnd() * 0.08); c.fillRect(b * 256 + (r % 2) * 128, r * 128, 256, 128); }
    speck(c, n, 5000);
    for (let i = 0; i < 9; i++) { const x = rnd() * n; c.fillStyle = "rgba(80,66,52,0.05)"; c.fillRect(x, 0, 8 + rnd() * 26, n); }
    c.fillStyle = "rgba(84,70,58,0.55)"; for (let r = 0; r < 4; r++) { c.fillRect(0, r * 128, n, 3); for (let b = 0; b < 2; b++) c.fillRect(b * 256 + (r % 2) * 128, r * 128, 2, 128); }
  });
  const stoneTex = paint(256, 256, (c, n) => { c.fillStyle = grey(0.94); c.fillRect(0, 0, n, n); speck(c, n, 2600); });
  const brickTex = paint(512, 512, (c, n) => {                       // common brick, 2 x 2 m
    c.fillStyle = grey(0.72); c.fillRect(0, 0, n, n);
    for (let r = 0; r < 26; r++) for (let b = -1; b < 10; b++) { c.fillStyle = grey(0.82 + rnd() * 0.18); c.fillRect(b * 54 + (r % 2) * 27, r * 19.7, 51, 16.5); }
  });
  // eight panes: sky fading to a dark room, some with a shade pulled down
  const SKY = ["#66747b", "#4a555a", "#59666c", "#3f494e", "#6d7b81", "#525e63", "#5e6b70", "#454f54"], SHADE = [0.45, 0, 0.3, 0, 0, 0.6, 0, 0.2];
  const glassTex = paint(1024, 512, (c) => { for (let i = 0; i < 8; i++) {
    const x = (i % 4) * 256, y = i < 4 ? 0 : 256, g = c.createLinearGradient(0, y, 0, y + 256); g.addColorStop(0, SKY[i]); g.addColorStop(1, "#23292c"); c.fillStyle = g; c.fillRect(x, y, 256, 256);
    c.fillStyle = "rgba(126,122,112,0.6)"; c.fillRect(x, y, 256, 256 * SHADE[i]);
  } });
  const roofTex = paint(512, 512, (c, n) => {                        // white membrane, 12 x 12 m: laps and ponding stains
    c.fillStyle = grey(0.96); c.fillRect(0, 0, n, n);
    for (let i = 0; i < 600; i++) { c.fillStyle = rnd() < 0.55 ? "rgba(80,76,64,0.045)" : "rgba(255,255,255,0.09)"; const r = 6 + rnd() * 30; c.fillRect(rnd() * n, rnd() * n, r, r * 1.6); }
    c.fillStyle = "rgba(80,82,82,0.22)"; for (let i = 0; i < 6; i++) c.fillRect(i * n / 6, 0, 3, n); c.fillRect(0, n / 2, n, 3);
  });

  // ======== materials, one mesh each: [material, texture width and height in meters] ========
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, vertexColors: true, ...o });
  const MATS = {
    ashlar: [mat({ map: ashlarTex }), 3.6, 3.6], stone: [mat({ map: stoneTex }), 2, 2], wood: [mat({ roughness: 0.75 }), 1, 1], glass: [mat({ map: glassTex, roughness: 0.55 }), 0, 0],
    paint: [mat({ roughness: 0.8 }), 1, 1], brick: [mat({ map: brickTex }), 2, 2], roof: [mat({ map: roofTex, roughness: 0.95 }), 12, 12], metal: [mat({ roughness: 0.72, metalness: 0.1 }), 1, 1],
  };
  const buf = {}; for (const k in MATS) buf[k] = { p: [], n: [], u: [], c: [] };
  const lin = {}; const colour = (hex) => lin[hex] || (lin[hex] = (() => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; })());
  const GRANITE = 0xcbbba5, CARVED = 0xb9a993, SILL = 0xbcad98, OAK = 0xc9a987, DARK = 0x585c57, TAUPE = 0x8b8279, GREEN = 0x26352f, STEEL = 0x8f9492, BRICK = 0xa48d78, DECK = 0xe9eae6, UNIT = 0xb9bcb9;

  // one triangle: corners counterclockwise from outside, uv pairs, a color
  const tri = (m, a, b, c, ua, ub, uc, hex) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1, o = buf[m], k = colour(hex);
    o.p.push(...a, ...b, ...c); o.u.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) { o.n.push(n[0] / l, n[1] / l, n[2] / l); o.c.push(...k); }
  };
  const quad = (m, a, b, c, d, uv, hex) => { tri(m, a, b, c, uv[0], uv[1], uv[2], hex); tri(m, a, c, d, uv[0], uv[2], uv[3], hex); };
  /*
   * A wall's own frame: (ox, oz) a point on it, (nx, nz) its outward direction in plan. at(u, y, d) is a point u meters to the
   * right seen from outside, y up, and d meters out from the wall.
   */
  const frame = (ox, oz, nx, nz) => ({ at: (u, y, d) => [ox + u * nz + d * nx, y, oz - u * nx + d * nz] });
  // a box in a wall's frame. skip: the faces to leave out (f front, b back, l, r, t top, u underside)
  const box = (m, F, u0, u1, y0, y1, d0, d1, hex, skip = "b") => {
    const P = F.at, [, su, sv] = MATS[m], fit = (w, h, a, b) => [[a / su, b / sv], [(a + w) / su, b / sv], [(a + w) / su, (b + h) / sv], [a / su, (b + h) / sv]];
    const on = (f) => !skip.includes(f), w = u1 - u0, h = y1 - y0, t = d1 - d0;
    if (on("f")) quad(m, P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), fit(w, h, u0, y0), hex);
    if (on("b")) quad(m, P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0), fit(w, h, u0, y0), hex);
    if (on("r")) quad(m, P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), fit(t, h, u1, y0), hex);
    if (on("l")) quad(m, P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), fit(t, h, u0, y0), hex);
    if (on("t")) quad(m, P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), fit(w, t, u0, 0), hex);
    if (on("u")) quad(m, P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), fit(w, t, u0, 0), hex);
  };
  const PLAN = frame(0, 0, 0, 1);                                    // u is x, d is z: for anything placed in plan
  const block = (m, x0, x1, z0, z1, y0, y1, hex, skip = "u") => box(m, PLAN, x0, x1, y0, y1, z0, z1, hex, skip);
  const pane = (F, u0, u1, y0, y1, d) => {                           // one of the eight panes painted on the sheet
    const i = Math.floor(rnd() * 8), a = (i % 4) / 4 + 0.004, b = a + 0.242, t = i < 4 ? 0.996 : 0.496, s = t - 0.492, g = Math.round(255 * (0.82 + rnd() * 0.18));
    quad("glass", F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d), [[a, s], [b, s], [b, t], [a, t]], (g << 16) | (g << 8) | g);
  };
  /*
   * A course that runs round all three street fronts with mitered corners. prof lists [d, y] points from the bottom up, d being the
   * distance out from the granite's face; the ends at the alley are closed when cap is true.
   */
  const course = (m, prof, hex, cap = true) => {
    const END = EX + 0.03, at = (d) => [[END, -HZ - d], [-HX - d, -HZ - d], [-HX - d, HZ + d], [END, HZ + d]], [, su, sv] = MATS[m]; let run = 0;
    for (let k = 0; k + 1 < prof.length; k++) {
      const [d0, y0] = prof[k], [d1, y1] = prof[k + 1], A = at(d0), B = at(d1), h = Math.hypot(d1 - d0, y1 - y0);
      for (let i = 0; i < 3; i++) {
        const L = Math.hypot(A[i + 1][0] - A[i][0], A[i + 1][1] - A[i][1]);
        quad(m, [A[i][0], y0, A[i][1]], [A[i + 1][0], y0, A[i + 1][1]], [B[i + 1][0], y1, B[i + 1][1]], [B[i][0], y1, B[i][1]], [[0, run / sv], [L / su, run / sv], [L / su, (run + h) / sv], [0, (run + h) / sv]], hex);
      }
      run += h;
    }
    if (cap) for (const [s, flip] of [[1, false], [-1, true]]) for (const t of THREE.ShapeUtils.triangulateShape(prof.map((p) => new THREE.Vector2(p[0], p[1])), [])) {
      const [a, b, c] = t.map((i) => prof[i]), ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0, V = (p) => [END, p[1], s * (HZ + p[0])], q = [0, 0];
      ccw === flip ? tri(m, V(a), V(b), V(c), q, q, q, hex) : tri(m, V(a), V(c), V(b), q, q, q, hex);
    }
  };

  // ======== the parts of a bay ========
  // the front half of an eight-sided shaft of radius r, from y0 to y1, tapering to r1
  const shaft = (F, u, d, r, y0, y1, r1, hex) => { for (let i = 0; i < 4; i++) {
    const P = (k, q, y) => F.at(u - q * Math.cos(k * Math.PI / 4), y, d + q * Math.sin(k * Math.PI / 4)), v = [[i / 8, y0 / 2], [(i + 1) / 8, y0 / 2], [(i + 1) / 8, y1 / 2], [i / 8, y1 / 2]];
    quad("stone", P(i, r, y0), P(i + 1, r, y0), P(i + 1, r1, y1), P(i, r1, y1), v, hex);
  } };
  // engaged columns side by side: n shafts, with a base, a flared capital capY high, and the wall behind them
  const column = (F, u, w, n, y0, y1, capY) => {
    box("stone", F, u - w / 2, u + w / 2, y0, y1, DEEP, -0.34, GRANITE, "btu");
    const r = w / n / 2; for (let i = 0; i < n; i++) { const c = u + (i - (n - 1) / 2) * 2 * r; shaft(F, c, -0.34, r * 0.92, y0 + 0.45, capY, r * 0.86, GRANITE); }
    box("stone", F, u - w / 2 - 0.05, u + w / 2 + 0.05, y0, y0 + 0.45, -0.34, -0.06, SILL, "bu");
    for (let i = 0; i < n; i++) { const c = u + (i - (n - 1) / 2) * 2 * r; shaft(F, c, -0.34, r * 0.95, capY, capY + 0.55, r * 1.3, CARVED); }
    box("stone", F, u - w / 2 - 0.07, u + w / 2 + 0.07, capY + 0.55, capY + 0.72, -0.34, -0.04, CARVED, "b");
  };
  // a group of n double-hung sashes in a tan wood frame
  const sashes = (F, u0, u1, y0, y1, n) => {
    const J = 0.1, M = 0.26, w = (u1 - u0 - 2 * J - (n - 1) * M) / n, G = -0.68, ym = y0 + (y1 - y0) * 0.5;
    box("wood", F, u0, u0 + J, y0, y1, G, -0.5, OAK, "bltu"); box("wood", F, u1 - J, u1, y0, y1, G, -0.5, OAK, "brtu");
    box("wood", F, u0 + J, u1 - J, y0, y0 + 0.14, G, -0.52, OAK, "blru"); box("wood", F, u0 + J, u1 - J, y1 - 0.12, y1, G, -0.52, OAK, "blrt");
    for (let i = 0; i < n; i++) {
      const a = u0 + J + i * (w + M), b = a + w; pane(F, a, b, y0 + 0.14, ym, G + 0.05); pane(F, a, b, ym, y1 - 0.12, G + 0.05);
      box("wood", F, a, b, ym - 0.05, ym + 0.05, G, G + 0.13, OAK, "blr");
      if (i < n - 1) box("wood", F, b, b + M, y0, y1, G, -0.44, OAK, "btu");
    }
  };
  const dentils = (F, u0, u1, y0, y1, d0, d1, pitch, hex) => { const n = Math.max(1, Math.round((u1 - u0) / pitch)), p = (u1 - u0) / n; for (let i = 0; i < n; i++) box("stone", F, u0 + (i + 0.22) * p, u0 + (i + 0.78) * p, y0, y1, d0, d1, hex, "bt"); };
  // one bay above the storefront, from u0 to u1 between two piers: floors 2 to 8
  const bay = (F, u0, u1) => {
    const m = (u0 + u1) / 2, q = (u1 - u0) / 4, MID = 0.84, SIDE = 0.46;
    // solid bands: lintels, spandrels and sills
    const band = (y0, y1, d, hex = GRANITE, s = "blr") => box("stone", F, u0, u1, y0, y1, DEEP, d, hex, s);
    band(6.4, 6.75, -0.02, SILL); band(10.5, 11.75, -0.05);
    for (const [y0, y1] of [[15.0, 15.95], [19.55, 20.5], [28.0, 29.2]]) { band(y0, y1 - 0.16, -0.36); band(y1 - 0.16, y1, -0.28, SILL); }
    band(23.95, 24.62, -0.05); band(24.62, 25.0, 0.1, SILL); band(32.3, 32.95, -0.36); band(33.42, 33.6, -0.14, SILL); band(32.95, 33.42, -0.36, SILL, "blrtu");
    // floor 2: two groups of four sashes round a cluster of three columns
    column(F, m, 1.05, 3, 6.75, 10.5, 9.78); sashes(F, u0, m - 0.525, ...FL[0], 4); sashes(F, m + 0.525, u1, ...FL[0], 4);
    // floors 3 to 5, tied by columns three stories tall; floors 6 and 7 by two-story columns; the middle one runs on past floor 8
    const mid = MID / 2, side = SIDE / 2;
    column(F, m, MID, 2, 11.75, 23.95, 23.23); column(F, m, MID, 2, 25, 35.75, 35.03);
    for (const u of [m - q, m + q]) { column(F, u, SIDE, 1, 11.75, 23.95, 23.23); column(F, u, SIDE, 1, 25, 32.95, 31.6); }
    const cells = [[u0, m - q - side], [m - q + side, m - mid], [m + mid, m + q - side], [m + q + side, u1]];
    for (const [a, b] of cells) { for (const i of [1, 2]) sashes(F, a, b, ...FL[i], 2); for (const i of [3, 4, 5]) sashes(F, a, b, ...FL[i], 1); dentils(F, a + 0.05, b - 0.05, 32.97, 33.4, -0.36, -0.18, 0.36, GRANITE); }
    sashes(F, u0, m - mid, ...FL[6], 3); sashes(F, m + mid, u1, ...FL[6], 3);
  };
  // a storefront under a State or Van Buren Street bay: panels, a ledge, a plain dark band, glass and, where asked, doors
  const shopfront = (F, u0, u1, door, darkEnd) => {
    const m = (u0 + u1) / 2, G = -0.5, n = 3;
    box("paint", F, u0, u1, 3.5, 6.4, DEEP, -0.16, TAUPE, "blr"); box("paint", F, u0, u1, 5.72, 6.4, -0.16, -0.08, 0x857c74, "blrt"); box("paint", F, u0, u1, 5.6, 5.74, -0.16, 0.04, 0x756e67, "blr");
    box("paint", F, m - 0.2, m + 0.2, 3.62, 5.6, -0.16, -0.04, 0x7f776f, "btu");
    if (darkEnd) box("paint", F, m + 0.2, u1, 3.62, 6.4, -0.08, 0.05, DARK, "bur");
    box("paint", F, u0, u1, 3.44, 3.62, -0.5, 0.12, 0xa49c91, "blr"); box("paint", F, u0, u1, 3.02, 3.44, -0.5, 0.04, GREEN, "blrt");
    box("paint", F, m - 0.22, m + 0.22, 0, 3.02, G, -0.08, 0x4d524e, "btu"); box("paint", F, u0, u1, 0, 0.42, G - 0.1, G + 0.12, 0x3f4441, "blru");
    for (const [a, b, d] of [[u0, m - 0.22, false], [m + 0.22, u1, door]]) for (let i = 0; i < n; i++) {
      const w = (b - a) / n, x = a + i * w; pane(F, x, x + w, 0.42, 3.02, G); if (i) box("metal", F, x - 0.05, x + 0.05, 0.42, 3.02, G, G + 0.12, 0xa9adab, "btu");
      if (d && i === 1) { box("metal", F, x + 0.05, x + w - 0.05, 2.3, 2.42, G, G + 0.16, 0xa9adab, "b"); box("metal", F, x + w / 2 - 0.05, x + w / 2 + 0.05, 0.42, 2.3, G, G + 0.16, 0xa9adab, "btu"); }
    }
  };
  // a granite pier from u0 to u1 with its capital; end: the side at a street corner ("l" or "r"), or "" for a pilaster
  const pier = (F, u0, u1, end, base) => {
    box("ashlar", F, u0, u1, base, 36.0, DEEP, 0, GRANITE, "btu" + end);
    const o = (e, d) => e === end ? 0 : d, k = (y0, y1, d) => box("stone", F, u0 - o("l", d), u1 + o("r", d), y0, y1, -0.05, d, SILL, "b" + end);
    k(35.95, 36.25, 0.1); k(36.25, 36.55, 0.2); k(36.55, 36.85, 0.32);
  };
  const footing = (F, u0, u1, end) => {                              // the dark painted foot of a pier, with its molded band
    box("paint", F, u0, u1, 0, 5.25, DEEP, 0.02, DARK, "btu" + end); box("paint", F, u0 - (end === "l" ? 0 : 0.06), u1 + (end === "r" ? 0 : 0.06), 5.25, 5.68, -0.1, 0.12, 0x4a4e4a, "b" + end); box("paint", F, u0, u1, 0, 0.3, 0.02, 0.09, 0x474b47, "bu" + end);
  };

  // ======== the three fronts ========
  const FW = frame(-HX, 0, -1, 0), FS = frame(0, HZ, 0, 1), FN = frame(0, -HZ, 0, -1), FE = frame(EX, 0, 1, 0);
  // lay a front out: corner pier, n bays between pilasters, corner pier; returns the bays' edges
  const front = (F, a, b, n, base, ends = ["l", "r"]) => {
    const w = (b - a - 2 * CORNER - (n - 1) * PIER) / n, edges = range(n, (i) => [a + CORNER + i * (w + PIER), a + CORNER + i * (w + PIER) + w]);
    pier(F, a, edges[0][0], ends[0], base[0]); pier(F, edges[n - 1][1], b, ends[1], base[1]);
    for (let i = 0; i < n - 1; i++) pier(F, edges[i][1], edges[i + 1][0], "", base[2]);
    for (const [u0, u1] of edges) bay(F, u0, u1);
    return edges;
  };
  // State Street: u runs south, nine bays
  const we = front(FW, -HZ, HZ, 9, [5.6, 6.4, 5.6]);
  we.forEach(([a, b], i) => { shopfront(FW, a, b, i % 3 === 1, i === 8); if (i) footing(FW, we[i - 1][1], a, ""); });
  footing(FW, -HZ, we[0][0], "l"); box("paint", FW, we[8][1], HZ, 0, 6.4, DEEP, 0.05, DARK, "bur");
  // Van Buren Street, assumed to match: u runs west, three bays
  const ne = front(FN, -EX, HX, 3, [5.6, 5.6, 5.6]);
  ne.forEach(([a, b], i) => { shopfront(FN, a, b, i === 1, false); if (i) footing(FN, ne[i - 1][1], a, ""); });
  footing(FN, -EX, ne[0][0], "l"); footing(FN, ne[2][1], HX, "r");
  // Ida B. Wells Drive: u runs east, three bays over an open arcade at the sidewalk
  const se = front(FS, -HX, EX, 3, [6.4, 6.4, 6.4]);
  {
    const BACK = -3.6, H = 3.3;
    box("paint", FS, -HX - 0.05, EX, H, 6.4, BACK, 0.05, DARK, "bur"); box("paint", FS, -HX, EX, H - 0.06, H, BACK, 0, 0x7b7d79, "btlr");
    box("paint", FS, -HX - 0.1, EX, H, H + 0.14, 0.05, 0.12, 0x474b47);
    for (const [a, b] of se) { const m = (a + b) / 2; for (const [p, q] of [[a, m - 0.3], [m + 0.3, b]]) box("paint", FS, p, q, 3.75, 6.15, 0.05, 0.1, 0x62665f); }
    // square piers under the pilasters and the middle of each bay
    const legs = [[-HX, -HX + CORNER - 1.2, "l"], ...se.map(([a, b]) => [(a + b) / 2 - 0.5, (a + b) / 2 + 0.5, ""]), ...range(2, (i) => [se[i][1] + 0.35, se[i + 1][0] - 0.35, ""]), [EX - CORNER + 1.2, EX, "r"]];
    for (const [a, b, e] of legs) box("paint", FS, a, b, 0, H - 0.06, -1.05, 0, 0x6b6f69, "tu" + e);
    const n = 20, w = (EX + HX - 0.6) / n; for (let i = 0; i < n; i++) { const x = -HX + 0.3 + i * w; pane(FS, x, x + w, 0.35, H - 0.06, BACK); box("metal", FS, x - 0.04, x + 0.04, 0.35, H - 0.06, BACK, BACK + 0.1, 0x3a3f3d, "btu"); }
    box("paint", FS, -HX, EX, 0, 0.35, BACK - 0.1, BACK + 0.1, 0x3f4441, "blru"); box("stone", FS, -HX, EX, 0, 0.06, BACK, -0.02, 0xa9a59c, "blru");
    // the arcade's two end walls
    box("paint", frame(-HX, 0, 1, 0), -HZ, -HZ - BACK, 0, H, 0, 0.3, 0x6b6f69, "btulr"); box("paint", frame(EX, 0, -1, 0), HZ + BACK, HZ, 0, H, 0, 0.3, 0x6b6f69, "btulr");
  }

  // ======== the courses round the fronts ========
  course("stone", [[0, 10.98], [0.12, 11.06], [0.26, 11.34], [0.26, 11.52], [0, 11.62]], SILL);
  /*
   * The entablature: a flat architrave, a thin fillet, a row of dentils, a cove, the rim, and the parapet's back down to the roof.
   * It starts at the back of the top windows' heads, so the lintel has an underside.
   */
  course("stone", [[DEEP, 35.75], [-0.02, 35.75], [-0.02, 37.95], [0.08, 38.0], [0.08, 38.12], [-0.02, 38.17], [-0.02, 39.36], [0.2, 39.4], [0.24, 39.6], [0.32, 39.95], [0.42, 40.28], [0.54, 40.32], [0.54, 40.62], [0.46, TOP], [-0.5, TOP], [-0.5, 39.0], [DEEP, 39.0]], GRANITE);
  dentils(FW, -HZ, HZ, 38.98, 39.36, -0.02, 0.17, 0.4, GRANITE); dentils(FS, -HX, EX, 38.98, 39.36, -0.02, 0.17, 0.4, GRANITE); dentils(FN, -EX, HX, 38.98, 39.36, -0.02, 0.17, 0.4, GRANITE);

  // ======== the alley side: plain brick with plain windows, all assumed; its setback is measured ========
  const plain = (F, u0, u1, y0, y1, pitch) => {
    box("brick", F, u0, u1, y0, y1, -0.4, 0, BRICK, "blru"); const n = Math.floor((u1 - u0 - 2) / pitch); if (n < 1) return;
    for (const [s, h] of FL.slice(0, 7)) if (s > y0 + 0.4 && h < y1) for (let i = 0; i < n; i++) { const c = (u0 + u1) / 2 + (i - (n - 1) / 2) * pitch; box("paint", F, c - 0.95, c + 0.95, s + 0.35, h - 0.1, 0, 0.06, 0x6d6a63); pane(F, c - 0.85, c + 0.85, s + 0.45, h - 0.2, 0.11); box("stone", F, c - 1.05, c + 1.05, s + 0.15, s + 0.35, 0, 0.14, SILL); }
  };
  const EAST = 39.75;                                                // the alley wall's top
  plain(FE, -HZ, -SET1, 0, EAST, 4.6); plain(FE, -SET0, HZ, 0, EAST, 4.6);
  box("brick", FE, -SET1, -SET0, 0, LOWROOF + 0.5, -0.4, 0, BRICK, "ulr"); 
  plain(frame(SETX, 0, 1, 0), -SET1, -SET0, LOWROOF, EAST, 4.6);
  box("brick", frame(0, SET0, 0, 1), SETX, EX, LOWROOF, EAST, -0.4, 0, BRICK, "blru"); box("brick", frame(0, SET1, 0, -1), -EX, -SETX, LOWROOF, EAST, -0.4, 0, BRICK, "blru");
  block("roof", SETX, EX - 0.4, SET0, SET1, LOWROOF - 0.2, LOWROOF, 0xc9c7be, "ulrfb");
  for (const z of [-13, -6, 1, 8]) block("metal", SETX + 1, SETX + 1.5, z, z + 5.4, LOWROOF, LOWROOF + 0.6, 0x8d8a80);
  for (const z of [-19.2, -4, 13.5]) block("metal", SETX + 0.2, EX - 0.5, z, z + 0.3, LOWROOF, LOWROOF + 1.1, 0x9a968b);

  // ======== the roof ========
  const slope = (x0, x1, z0, z1) => { const uv = (x, z) => [x / 12, -z / 12], a = deckY(x0), b = deckY(x1); quad("roof", [x0, a, z1], [x1, b, z1], [x1, b, z0], [x0, a, z0], [uv(x0, z1), uv(x1, z1), uv(x1, z0), uv(x0, z0)], DECK); };
  const IX = -HX + 0.5, IZ = HZ - 0.5; slope(IX, SETX, -IZ, IZ); slope(SETX, EX, -IZ, SET0); slope(SETX, EX, SET1, IZ);
  // a low curb along the alley
  for (const [x, z0, z1] of [[EX, -IZ, SET0 + 0.04], [EX, SET1 - 0.04, IZ], [SETX, SET0 + 0.05, SET1 - 0.05]]) block("stone", x - 0.45, x + 0.04, z0, z1, 38.9, EAST + 0.08, 0xb9ae9e, "");
  /*
   * Everything on the roof is placed by s, meters from the State Street edge, and t, meters from the Van Buren Street edge, read off
   * the aerial; the heights are the LiDAR's.
   */
  const X = (s) => s - 21.85, Z = (t) => t - 61.4, B = 39;
  const room = (s0, s1, t0, t1, h, hex = 0xe2e1da, m = "roof") => { block(m === "roof" ? "stone" : m, X(s0), X(s1), Z(t0), Z(t1), B, h - 0.15, m === "roof" ? 0xb8ac9b : hex, "ut"); block(m, X(s0) - 0.1, Math.min(EX + 0.02, X(s1) + 0.1), Z(t0) - 0.1, Z(t1) + 0.1, h - 0.15, h, hex, ""); };
  room(38.8, 43.5, 15.2, 21.5, 43.75); room(38.6, 43.55, 21.8, 34.5, 45.3); block("roof", X(39.8), X(43.3), Z(31.3), Z(34.2), 45.3, 46.2, 0xe2e1da); room(39.5, 43.5, 34.8, 41.3, 45.1);
  room(28.3, 31.5, 36.5, 41.7, 43); room(32.7, 37.6, 41.7, 44.2, 45.2); room(32.6, 36.9, 55.7, 64.5, 42.5); room(32.8, 37, 76.4, 82.4, 42.3);
  room(38.9, 43.55, 79.7, 86, 43.8); room(37, 43.5, 89, 107, 42.7);
  // the old skylights, roofed over: low pads
  for (const [a, b, c, d] of [[7, 13, 38.5, 42.4], [19, 27.4, 38.5, 42.4], [7, 13, 64, 67.4], [19, 31, 63.6, 67.4], [6.6, 10.8, 80, 84], [11, 13.4, 76.6, 84], [19, 31, 80, 84], [7, 13, 102.6, 106.6], [19, 31, 102.4, 106.6]]) block("roof", X(a), X(b), Z(c), Z(d), B, deckY(X(a)) + 0.45, 0xf0f0ec);
  // machines, with fans on top
  const fan = (x, z, r, y) => {                                      // a dark round grille with four pale blades
    const P = (i) => [x + r * Math.cos(i * Math.PI / 6), y, z - r * Math.sin(i * Math.PI / 6)], q = [0, 0]; for (let i = 0; i < 12; i++) tri("metal", [x, y, z], P(i), P(i + 1), q, q, q, 0x34393a);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.3, c = [x, y + 0.07, z], e = (g) => [x + r * 0.9 * Math.cos(g), y + 0.07, z - r * 0.9 * Math.sin(g)]; tri("metal", c, e(a), e(a + 0.4), q, q, q, 0xc9ccca); }
  };
  const machine = (s0, s1, t0, t1, h, nf, hex = UNIT, r = 1) => {
    const y0 = 40.6; for (const s of [s0 + 0.2, s1 - 0.4]) for (const t of [t0 + 0.2, t1 - 0.4]) block("metal", X(s), X(s) + 0.2, Z(t), Z(t) + 0.2, B, y0, STEEL);
    block("metal", X(s0), X(s1), Z(t0), Z(t1), y0, h, hex, ""); for (let i = 0; i < nf; i++) fan(X(s0 + (s1 - s0) * (i + 0.5) / nf), Z((t0 + t1) / 2), r, h + 0.06);
  };
  machine(24, 31, 48.4, 52.8, 43.7, 3, 0xa9a294, 1.05); machine(25.3, 31, 56.3, 60.8, 44.8, 1, 0xa39a8a, 1.6); machine(6.8, 13.2, 88, 92.6, 45.2, 1, 0xb7ae9e, 1.9); machine(6.9, 9.4, 93.2, 97.5, 43, 1, 0xb7ae9e, 0.95);
  machine(5.6, 13.7, 49.4, 53.8, 42.7, 0, 0xc3cbd0); machine(19.2, 21.4, 9.2, 21.8, 42.6, 0, 0xc7cac8); machine(34, 38.2, 108.8, 110.4, 41, 3, UNIT, 0.6); machine(34, 38.2, 111.4, 113, 41, 3, UNIT, 0.6);
  machine(26, 30.4, 17.5, 21.2, 41.9, 2, UNIT, 0.8); machine(32, 34.4, 6, 13.6, 42.2, 0, 0xc7cac8);
  // steel frames that carry pipes and older equipment
  const rack = (s0, s1, t0, t1, h, k) => { for (let i = 0; i <= k; i++) { const s = s0 + (s1 - s0) * i / k; block("metal", X(s) - 0.1, X(s) + 0.1, Z(t0), Z(t1), h - 0.22, h, 0x74695d, ""); for (const t of [t0, t1 - 0.2]) block("metal", X(s) - 0.08, X(s) + 0.08, Z(t), Z(t) + 0.2, B, h - 0.22, 0x74695d); } for (const t of [t0 + 0.4, t1 - 0.6]) block("metal", X(s0), X(s1), Z(t), Z(t) + 0.2, h - 0.5, h - 0.28, 0x74695d, ""); };
  rack(18.6, 23.6, 48, 54.5, 42.2, 4); rack(6.4, 13, 8.6, 15.6, 41.4, 2); rack(22, 37, 8.6, 14.9, 41.5, 5); rack(25, 31.2, 15.4, 22, 41.2, 2);
  // ducts, and small brick-red hoods
  const duct = (s0, s1, t, y) => { block("metal", X(s0), X(s1), Z(t), Z(t) + 0.55, y - 0.5, y, 0xb4b9b9, ""); for (let s = s0 + 0.6; s < s1; s += 4.2) block("metal", X(s), X(s) + 0.12, Z(t) + 0.1, Z(t) + 0.4, B, y - 0.5, STEEL); };
  duct(7, 28, 68.6, 41.2); duct(13, 28, 71.7, 41.3);
  for (const [s, t, w, h] of [[24.2, 68.9, 1.7, 42], [24.5, 72, 1.7, 42], [20.8, 44, 2.8, 41], [17, 51, 1.5, 41.3], [23.8, 7, 2, 42.4], [34.8, 103.5, 1.4, 41]]) block("metal", X(s), X(s + w), Z(t), Z(t) + 1.5, B, h, 0xa4603f);
  for (const [s, t, w] of [[13.2, 40.5, 2], [3.4, 44.6, 3], [15.2, 44, 2], [3.8, 68, 2.6], [11.4, 71.2, 2.4], [22.5, 77.4, 1.3], [29.8, 77.4, 1.2], [13, 98.6, 1], [22.2, 106.8, 1.4], [29.6, 26.8, 1.3], [37, 3.2, 1.6], [34.4, 85.6, 1], [35.4, 88, 1.2]]) { block("metal", X(s), X(s + w), Z(t), Z(t) + w * 0.8, B, 41.35, 0xaab2b6); block("metal", X(s) - 0.08, X(s + w) + 0.08, Z(t) - 0.08, Z(t) + w * 0.8 + 0.08, 41.35, 41.5, 0xc9ccca, ""); }

  // ======== one mesh per material ========
  const g = new THREE.Group(), body = new THREE.Group(); g.name = "second-leiter-building";
  for (const k in MATS) {
    const b = buf[k], geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, MATS[k][0]); mesh.name = "second-leiter-" + k; mesh.castShadow = mesh.receiveShadow = true; body.add(mesh);
  }
  const [cx, cz] = centreAt(origin);
  body.rotation.y = TURN; g.position.set(cx, 0, cz); g.add(body);
  return g;
}
