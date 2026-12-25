/*
 * The Marquette Building, 140 S. Dearborn St. (56 W. Adams St.), Chicago: Holabird & Roche, built 1893-95, with a bay added on
 * Adams Street in 1905; a National Historic Landmark and a Chicago Landmark. Shown as it stands today, with the cornice that was
 * put back in 2003. For Chicago Cityscape's Development Map.
 *
 *   import { buildMarquetteBuilding, MARQUETTE_BUILDING_CENTRE } from "./marquette-building.js";
 *   scene.add(buildMarquetteBuilding({ THREE, origin: MARQUETTE_BUILDING_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in marquette-building.md):
 *   documented  the E-shaped plan, 188 ft on Dearborn in eight 23 ft 3 in bays, the wings' 57 ft and 50 ft 8 in, the 70 ft 4 in light
 *               court, the elevator hall and the alley setback (Historic American Buildings Survey, 1965); the 1905 bay, 26 ft wide
 *               (the City's landmark report); the cornice, 8 ft tall and 6.5 ft deep (MacArthur Foundation)
 *   measured    the lot (OpenStreetMap way 124865455); the roof 63.5 m, the elevator penthouse 70 m, the other rooftop rooms, the court's
 *               floor 12.2 m and the alley wing's roof 9.2 m (2022 LiDAR)
 *   scaled      every floor's windows and belts, from photos: evenly spaced floors fitted to a 2006 photo, tied to the LiDAR roof and the
 *               documented bay width, +-0.4 m
 *   assumed     the walls on the alley and the light court, the short west return of the front block, the court's roof, the aging
 *
 * 43,430 triangles, 16 materials. Replaces OpenStreetMap way 124865455 only. Not drawn: the reliefs' figures, all lettering, the lobby.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const MARQUETTE_BUILDING_CENTRE = [-87.629761, 41.879796];
export const MARQUETTE_BUILDING_BBOX = [-87.630021, 41.879515, -87.629470, 41.880075];   // west, south, east, north: the cornice included

// OpenStreetMap way 124865455's corners, in meters from the center (x east, z south)
const OUTLINE = [[-20.57, 29.13], [-20.93, -2.98], [-21.2, -28.25], [21.19, -28.6], [21.44, 1.98], [21.66, 28.54], [0.3, 28.84], [-12.54, 29.02]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(MARQUETTE_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - MARQUETTE_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function marquetteBuildingFootprints(origin = MARQUETTE_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}
export const marquetteBuildingBuildingFootprints = marquetteBuildingFootprints;   // the name the shared tools look for
export const marquetteBuildingSite = marquetteBuildingFootprints;

// ---------- the plan, square to the building (it stands 0.6 degrees off the axes) ----------
const E = 21.155, W = -21.155, S = 28.63, N = -28.63, TURN = 0.0105, MID = [0.27, 0.205];
const NW = -25.62, JUT = 10.15;                                     // the alley wall, and where the front block steps out to the lot line
const CS = 11.26, CN = -10.18;                                      // the light court's south and north walls
const TONGUE = [[7.04, 11.26], [7.04, 8.6], [0.58, 5.1], [0.58, -5.2], [4.85, -8], [4.85, -10.18]];   // round the elevator hall
const JOIN = E - 34.44;                                             // where the 1905 bay begins
const BAY = 7.087, ABAY = 6.76, BACK = -0.3;                        // the bays on Dearborn and Adams; the middle bays stand back this far
// ---------- heights ----------
const ROOF = 63.5, TOP = 64.4, F = 3.82, SHAFT = 12.85, CAP = 54.5;
const sill = (n) => 12.95 + (n - 4) * F, OPEN = 2.5;                // floors 4 to 14
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export function buildMarquetteBuilding({ THREE, origin = MARQUETTE_BUILDING_CENTRE } = {}) {
  let seed = 140;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const grey = (v) => { const g = Math.round(255 * Math.min(1, v)); return "rgb(" + g + "," + g + "," + g + ")"; };
  const soot = (c, n, k, a) => { for (let i = 0; i < k; i++) { const x = rnd() * n, y = rnd() * n * 0.8, l = n * (0.1 + rnd() * 0.3), g = c.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, "rgba(30,20,18," + a + ")"); g.addColorStop(1, "rgba(30,20,18,0)"); c.fillStyle = g; c.fillRect(x, y, 6 + rnd() * n * 0.05, l); } };
  // brick, 4 x 4 m: thin mortar lines, so that it reads as an even brown from a distance
  const bricks = (lo, dirt) => paint(512, 512, (c, n) => {
    c.fillStyle = grey(lo - 0.14); c.fillRect(0, 0, n, n);
    for (let r = 0; r < 52; r++) for (let i = -1; i < 18; i++) { c.fillStyle = grey(lo + rnd() * (1 - lo)); c.fillRect(i * 28.44 + (r % 2) * 14.2 + 1, r * 9.846 + 1, 26.8, 8.3); }
    soot(c, n, 16, dirt);
  });
  const brickTex = bricks(0.86, 0.12), whiteTex = bricks(0.93, 0.05);
  const terraTex = paint(512, 512, (c, n) => {                     // terra-cotta blocks, 0.9 x 0.45 m
    c.fillStyle = grey(0.8); c.fillRect(0, 0, n, n);
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { c.fillStyle = grey(0.9 + rnd() * 0.1); c.fillRect((i + (r % 2) / 2) * 128 + 1, r * 64 + 1, 126, 62); }
    soot(c, n, 12, 0.12);
  });
  const roughTex = paint(256, 128, (c, w, h) => {                  // the lower floors' molded blocks: rows of beads
    c.fillStyle = grey(0.86); c.fillRect(0, 0, w, h);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { const x = i * 32 + 16, y = 34 + r * 60; c.fillStyle = grey(0.62); c.beginPath(); c.arc(x + 2, y + 4, 13, 0, 7); c.fill(); c.fillStyle = grey(1); c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill(); }
    c.fillStyle = grey(0.7); c.fillRect(0, 60, w, 5);
  });
  const friezeTex = paint(256, 256, (c, w, h) => {                 // palmettes, one a meter
    c.fillStyle = grey(0.74); c.fillRect(0, 0, w, h); c.lineWidth = 11;
    for (let k = -4; k <= 4; k++) { const t = k * 0.33; c.strokeStyle = grey(0.98); c.beginPath(); c.moveTo(128, 214); c.quadraticCurveTo(128 + Math.sin(t) * 40, 130, 128 + Math.sin(t) * 98, 214 - Math.cos(t) * 168); c.stroke(); }
    c.strokeStyle = grey(0.95); c.lineWidth = 9; for (const x of [0, 256]) { c.beginPath(); c.arc(x, 176, 32, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, 140); c.lineTo(x, 50); c.stroke(); }
    c.fillStyle = grey(1); c.fillRect(0, 0, w, 16); c.fillRect(0, h - 18, w, 18);
  });
  const keyTex = paint(128, 128, (c, w, h) => {                    // the Greek key
    c.fillStyle = grey(0.68); c.fillRect(0, 0, w, h); c.strokeStyle = grey(1); c.lineWidth = 12; c.beginPath();
    [[0, 100], [18, 100], [18, 28], [104, 28], [104, 84], [56, 84], [56, 58], [78, 58]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
    c.beginPath(); c.moveTo(18, 104); c.lineTo(128, 104); c.stroke(); c.fillStyle = grey(1); c.fillRect(0, 0, w, 10); c.fillRect(0, h - 8, w, 8);
  });
  const ringTex = paint(128, 128, (c, w, h) => {                   // the guilloche: linked rings
    c.fillStyle = grey(0.7); c.fillRect(0, 0, w, h); c.strokeStyle = grey(1); c.lineWidth = 11;
    for (const x of [0, 64, 128]) { c.beginPath(); c.arc(x, 64, 40, 0, 7); c.stroke(); }
    for (const x of [0, 64, 128]) { c.fillStyle = grey(0.96); c.beginPath(); c.arc(x, 64, 12, 0, 7); c.fill(); }
    c.fillStyle = grey(1); c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
  });
  const leafTex = paint(128, 256, (c, w, h) => {                   // the scrolled leaves of the 16th floor's panels
    c.fillStyle = grey(0.62); c.fillRect(0, 0, w, h); c.strokeStyle = grey(1); c.lineWidth = 9;
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const y = 36 + i * 61; c.beginPath(); c.arc(64 + s * 26, y, 17, 0, 5.2); c.stroke(); c.beginPath(); c.moveTo(64, y + 34); c.quadraticCurveTo(64 + s * 6, y + 6, 64 + s * 26, y + 18); c.stroke(); }
    c.fillStyle = grey(0.98); c.fillRect(59, 10, 10, h - 20); c.lineWidth = 12; c.strokeRect(5, 5, w - 10, h - 10);
  });
  const SKY = ["#6d7a80", "#4a555a", "#59666c", "#3f494e", "#77858b", "#525e63", "#616e73", "#454f54"], SHADE = [0.5, 0, 1, 0, 0.3, 1, 0, 0.7], GREEN = "#36443f";
  const sheet = (inner) => paint(1024, 512, (c) => { for (let i = 0; i < 8; i++) { c.save(); c.translate((i % 4) * 256, i < 4 ? 0 : 256); c.fillStyle = GREEN; c.fillRect(0, 0, 256, 256); inner(c, i); c.restore(); } });
  const pane = (c, i, x, y, w, h, shade) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, SKY[i]); g.addColorStop(1, "#262d30"); c.fillStyle = g; c.fillRect(x, y, w, h); if (shade) { c.fillStyle = "rgba(112,110,103,0.75)"; c.fillRect(x, y, w, h * shade); } };
  // the Chicago window: two wide panes between two narrow double-hung sashes
  const chiTex = sheet((c, i) => { for (const x of [8, 214]) { pane(c, i, x, 10, 34, 112, SHADE[(i + 3) % 8]); pane(c, i, x, 132, 34, 112, 0); } pane(c, i, 56, 10, 68, 234, SHADE[i]); pane(c, (i + 1) % 8, 132, 10, 68, 234, SHADE[i]); });
  const sashTex = sheet((c, i) => { pane(c, i, 18, 14, 220, 108, SHADE[i]); pane(c, i, 18, 134, 220, 108, 0); });
  // storefronts: a plain sign band over lit glass
  const shopTex = sheet((c, i) => {
    const g = c.createLinearGradient(0, 66, 0, 230); g.addColorStop(0, ["#b89a68", "#8d8570", "#c2a878", "#75726a"][i % 4]); g.addColorStop(0.35, "#5f5a4c"); g.addColorStop(1, "#2b2d2b"); c.fillStyle = g; c.fillRect(8, 66, 240, 160);
    c.fillStyle = "#26302d"; c.fillRect(8, 14, 240, 42); c.fillStyle = "rgba(255,232,180,0.5)"; for (let k = 0; k < 5; k++) c.fillRect(28 + k * 46, 72, 9, 5);
    c.fillStyle = GREEN; for (const x of [60, 124, 188]) c.fillRect(x, 60, 7, 170);
  });
  const graniteTex = paint(256, 256, (c, n) => { c.fillStyle = grey(0.9); c.fillRect(0, 0, n, n); for (let i = 0; i < 2600; i++) { c.fillStyle = grey(0.62 + rnd() * 0.38); c.fillRect(rnd() * n, rnd() * n, 3, 3); } });
  const roofTex = paint(512, 512, (c, n) => {                      // membrane, 12 x 12 m: laps and ponding stains
    c.fillStyle = grey(0.95); c.fillRect(0, 0, n, n);
    for (let i = 0; i < 700; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(70,68,60,0.05)" : "rgba(255,255,255,0.09)"; const r = 6 + rnd() * 30; c.fillRect(rnd() * n, rnd() * n, r, r * 1.6); }
    c.fillStyle = "rgba(70,72,72,0.28)"; for (let i = 0; i < 6; i++) c.fillRect(i * n / 6, 0, 3, n); c.fillRect(0, n / 2, n, 3);
  });

  // ======== materials, one mesh each: [material, texture width and height in meters; 0 fits the face] ========
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, vertexColors: true, ...o });
  const MATS = {
    brick: [mat({ map: brickTex }), 4, 4], terra: [mat({ map: terraTex }), 3.6, 3.6], rough: [mat({ map: roughTex }), 0.8, 0.36], frieze: [mat({ map: friezeTex }), 1, 0], key: [mat({ map: keyTex }), 0.5, 0], ring: [mat({ map: ringTex }), 0.55, 0], leaf: [mat({ map: leafTex }), 0, 0],
    chicago: [mat({ map: chiTex, roughness: 0.6 }), 0, 0], sash: [mat({ map: sashTex, roughness: 0.6 }), 0, 0], shop: [mat({ map: shopTex, roughness: 0.6 }), 0, 0], frame: [mat({ roughness: 0.7 }), 1, 1],
    granite: [mat({ map: graniteTex, roughness: 0.6 }), 1.2, 1.2], bronze: [mat({ roughness: 0.55, metalness: 0.2 }), 1, 1], white: [mat({ map: whiteTex }), 4, 4], roof: [mat({ map: roofTex, roughness: 0.95 }), 12, 12], metal: [mat({ roughness: 0.75, metalness: 0.1 }), 1, 1],
  };
  const buf = {}; for (const k in MATS) buf[k] = { p: [], n: [], u: [], c: [] };
  const lin = {}; const colour = (hex) => lin[hex] || (lin[hex] = (() => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; })());
  const BROWN = 0x7d645c, BANDS = 0x7a6159, GROOVE = 0x4b3a36, TERRA = 0x866c64, TOPS = 0x8c8078, NEWER = 0x86655a, GREENS = 0x36443f, TAN = 0x9a8672, BRONZE = 0x8d7553, WHITE = 0xdedcd2, COMMON = 0x9a8470, DECK = 0xc6c8c4, UNIT = 0xb9bcb9;

  // one triangle or quad: corners counterclockwise from outside, uv pairs, a color
  const tri = (m, a, b, c, ua, ub, uc, hex) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1, o = buf[m], k = colour(hex);
    o.p.push(...a, ...b, ...c); o.u.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) { o.n.push(n[0] / l, n[1] / l, n[2] / l); o.c.push(...k); }
  };
  const quad = (m, a, b, c, d, uv, hex) => { tri(m, a, b, c, uv[0], uv[1], uv[2], hex); tri(m, a, c, d, uv[0], uv[2], uv[3], hex); };
  /*
   * A wall's own frame: o a point on it, n its outward direction (in plan). at(u, y, d) is a point u meters to the right seen
   * from outside, y up, and d meters out from the wall.
   */
  const frame = (ox, oz, nx, nz) => ({ at: (u, y, d) => [ox + u * nz + d * nx, y, oz - u * nx + d * nz] });
  // a box in a wall's frame. skip: the faces to leave out (f front, b back, l, r, t top, u underside)
  const box = (m, F, u0, u1, y0, y1, d0, d1, hex, skip = "b") => {
    const P = F.at, [, su, sv] = MATS[m], fit = (w, h, a, b) => { const U = su ? [a / su, (a + w) / su] : [0, 1], V = sv ? [b / sv, (b + h) / sv] : [0, 1]; return [[U[0], V[0]], [U[1], V[0]], [U[1], V[1]], [U[0], V[1]]]; };
    const on = (f) => !skip.includes(f), w = u1 - u0, h = y1 - y0, t = d1 - d0;
    if (on("f")) quad(m, P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), fit(w, h, u0, y0), hex);
    if (on("b")) quad(m, P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0), fit(w, h, u0, y0), hex);
    if (on("r")) quad(m, P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), fit(t, h, u1, y0), hex);
    if (on("l")) quad(m, P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), fit(t, h, u0, y0), hex);
    if (on("t")) quad(m, P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), fit(w, t, u0, 0), hex);
    if (on("u")) quad(m, P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), fit(w, t, u0, 0), hex);
  };
  const PLAN = frame(0, 0, 0, 1);                                   // u is x, d is z: for anything placed in plan
  const block = (m, x0, x1, z0, z1, y0, y1, hex, skip = "u") => box(m, PLAN, x0, x1, y0, y1, z0, z1, hex, skip);
  // a flat shape in a wall's frame, pushed out from d0 to d1; pts counterclockwise [u, y], with an optional hole
  const plate = (m, F, pts, d0, d1, hex, hole, back = true) => {
    const V = (p) => new THREE.Vector2(p[0], p[1]), all = hole ? [...pts, ...hole] : pts, [, su, sv] = MATS[m], uv = (p) => [p[0] / (su || 1.2), p[1] / (sv || 1.2)];
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map(V), hole ? [hole.map(V)] : [])) {
      const A = all[a], B = all[b], C = all[c], ccw = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) > 0, [Q, R] = ccw ? [B, C] : [C, B];
      tri(m, F.at(...A, d1), F.at(...Q, d1), F.at(...R, d1), uv(A), uv(Q), uv(R), hex);
      if (back) tri(m, F.at(...A, d0), F.at(...R, d0), F.at(...Q, d0), uv(A), uv(R), uv(Q), hex);
    }
    const rim = (r, flip) => r.forEach((p, i) => { const q = r[(i + 1) % r.length], [a, b] = flip ? [q, p] : [p, q]; quad(m, F.at(...a, d1), F.at(...a, d0), F.at(...b, d0), F.at(...b, d1), [uv(a), uv(a), uv(b), uv(b)], hex); });
    rim(pts, false); if (hole) rim(hole, true);
  };
  const pick = (m, F, u0, u1, y0, y1, d) => {                         // one of the eight windows painted on a sheet
    const i = Math.floor(rnd() * 8), a = (i % 4) / 4 + 0.003, b = a + 0.244, t = i < 4 ? 0.997 : 0.497, s = t - 0.494, g = Math.round(255 * (0.84 + rnd() * 0.16));
    quad(m, F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d), [[a, s], [b, s], [b, t], [a, t]], (g << 16) | (g << 8) | g);
  };
  // a flat roof: a polygon in plan [x, z], facing up
  const deck = (m, pts, y, hex) => {
    const [, su, sv] = MATS[m], uv = (p) => [p[0] / su, -p[1] / sv];
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p[0], p[1])), [])) {
      const [A, B, C] = t.map((i) => pts[i]), up = (B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) > 0, [Q, R] = up ? [B, C] : [C, B];
      tri(m, [A[0], y, A[1]], [Q[0], y, Q[1]], [R[0], y, R[1]], uv(A), uv(Q), uv(R), hex);
    }
  };

  // ======== the street walls ========
  /*
   * A row of masonry from a to b and y0 to y1 with openings [u0, u1, v0, v1] cut in it, front face at depth d. ends: which outer ends show.
   */
  const T = 0.62;
  const masonry = (m, F, a, b, y0, y1, ops, d, hex, ends = "") => {
    let u = a; const cut = [...ops, [b, b, 0, 0]];
    cut.forEach(([p, q, v0, v1], i) => {
      if (p > u + 0.001) box(m, F, u, p, y0, y1, d - T, d, hex, "bu" + (i === 0 && !ends.includes("l") ? "l" : "") + (i === ops.length && !ends.includes("r") ? "r" : ""));
      if (i < ops.length) { if (v0 > y0 + 0.001) box(m, F, p, q, y0, v0, d - T, d, hex, "bulr"); if (v1 < y1 - 0.001) box(m, F, p, q, v1, y1, d - T, d, hex, "blr"); }
      u = q;
    });
  };
  // projecting courses across the same row, cut round the openings
  const courses = (m, F, a, b, y0, y1, ops, d, hex, pitch, gap, deep, ends = "") => {
    const n = Math.max(1, Math.round((y1 - y0) / pitch)), h = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      const p0 = y0 + k * h + gap, p1 = y0 + (k + 1) * h; let u = a;
      const cut = [...ops.filter((o) => o[2] < p1 && o[3] > p0), [b, b]];
      cut.forEach(([p, q], i) => { if (p > u + 0.05) box(m, F, u, p, p0, p1, d, d + deep, hex, "b" + (i === 0 && !ends.includes("l") ? "l" : "") + (i === cut.length - 1 && !ends.includes("r") ? "r" : "")); u = q; });
    }
  };
  // a molded frame round an opening
  const surround = (F, [a, b, y0, y1], w, d0, d1, hex, m = "terra") => { box(m, F, a - w, b + w, y1, y1 + w, d0, d1, hex, "b"); box(m, F, a - w, b + w, y0 - w, y0 + 0.03, d0, d1, hex, "b"); box(m, F, a - w, a, y0, y1, d0, d1, hex, "btu"); box(m, F, b, b + w, y0, y1, d0, d1, hex, "btu"); };
  const chicago = (F, a, b, y0, y1, d) => {
    pick("chicago", F, a, b, y0, y1, d); const w = b - a;
    for (const [t, k] of [[0.19, 0.07], [0.5, 0.05], [0.81, 0.07]]) box("frame", F, a + t * w - k, a + t * w + k, y0, y1, d, d + 0.12, GREENS, "btu");
  };
  /*
   * One bay of the street front: a to b, its opening w wide at c, front plane at depth p. rustic: a banded end bay.
   * n: how many small windows it has on the 15th and 16th floors. leafR: a leaf panel on its right-hand pier. ends: the sides that turn a corner in the open.
   */
  const LOW2 = [4.85, 7.55], THIRD = [9.75, 11.9];
  const bay = (F, a, b, c, w, p, { rustic = false, n = 2, ends = "", tint = BROWN, entrance = false, leafR = false } = {}) => {
    const l = c - w / 2, r = c + w / 2;
    // the lower two floors: molded blocks, a storefront and a wide window
    if (!entrance) {
      const o = [[l, r, 0, 7.55]];
      masonry("rough", F, a, b, 0, 7.78, o, p - 0.07, GROOVE, ends); courses("rough", F, a, b, 0.66, 7.75, o, p - 0.07, BANDS, 0.37, 0.07, 0.07, ends);
      for (const [x0, x1, k] of [[a, l, "r"], [r, b, "l"]]) box("terra", F, x0, x1, 0, 0.66, p - 0.07, p + 0.05, 0x69534c, "bu" + (k === "r" ? (ends.includes("l") ? "" : "l") : (ends.includes("r") ? "" : "r")));
      pick("shop", F, l, r, 0.08, 3.5, p - 0.6); box("frame", F, l, r, 0, 0.5, p - 0.6, p - 0.48, GREENS, "blru"); box("frame", F, l, r, 3.4, 3.55, p - 0.6, p - 0.4, GREENS, "blrt");
      box("rough", F, l, r, 3.55, LOW2[0], p - T, p - 0.27, GROOVE, "blr"); courses("rough", F, l, r, 3.6, LOW2[0] - 0.12, [], p - 0.27, BANDS, 0.37, 0.07, 0.07); box("terra", F, l, r, LOW2[0] - 0.12, LOW2[0] + 0.04, p - 0.27, p - 0.12, TERRA, "blr");
      chicago(F, l, r, LOW2[0] + 0.04, LOW2[1], p - 0.55);
    }
    box("terra", F, a, b, 7.75, 9.45, p - T, p, TERRA, "bu" + (ends.includes("l") ? "" : "l") + (ends.includes("r") ? "" : "r"));
    // the third floor, between the two belts
    const o3 = [[l, r, ...THIRD]];
    if (rustic) { masonry("brick", F, a, b, 9.45, 12.33, o3, p - 0.07, GROOVE, ends); courses("brick", F, a, b, 9.45, 12.3, [[l - 0.2, r + 0.2, THIRD[0] - 0.2, THIRD[1] + 0.2]], p - 0.07, BANDS, 0.41, 0.07, 0.07, ends); } else masonry("brick", F, a, b, 9.45, 12.3, o3, p, tint, ends);
    surround(F, o3[0], 0.2, p - 0.07, p + 0.06, TERRA, "rough"); chicago(F, l, r, ...THIRD, p - 0.5);
    box("terra", F, a, b, 12.3, SHAFT, p - T, p, TERRA, "bu" + (ends.includes("l") ? "" : "l") + (ends.includes("r") ? "" : "r"));
    // the shaft, floors 4 to 14
    if (rustic) {
      for (let k = 4; k <= 14; k++) {
        const y0 = k === 4 ? SHAFT : sill(k) - 0.6, y1 = k === 14 ? CAP : sill(k + 1) - 0.6, o = [l, r, sill(k) + (k === 4 ? 0.12 : 0), sill(k) + OPEN], wide = [o[0] - 0.2, o[1] + 0.2, o[2] - 0.2, o[3] + 0.2];
        masonry("brick", F, a, b, y0, k === 14 ? CAP + 0.03 : y1, [o], p - 0.07, GROOVE, ends); courses("brick", F, a, b, y0, y1, [wide], p - 0.07, BANDS, 0.424, 0.07, 0.07, ends);
        surround(F, o, 0.2, p - 0.07, p + 0.05, TERRA); chicago(F, o[0], o[1], o[2], o[3], p - 0.5);
      }
    } else {
      masonry("brick", F, a, b, SHAFT, CAP, [[l, r, SHAFT, sill(14) + OPEN]], p, tint, ends);
      for (const s of [-1, 1]) {                                      // the piers' vertical moldings
        const e = s < 0 ? l : r, f = s < 0 ? a : b;
        for (const [d0, d1, q] of [[0.1, 0.2, 0.06], [0.32, 0.4, 0.06]]) { const [x0, x1] = [e + s * d0, e + s * d1].sort((x, y) => x - y); box("terra", F, x0, x1, SHAFT, CAP - 0.62, p, p + q, TERRA, "bu"); }
        const [x0, x1] = [f, e + s * 0.55].sort((x, y) => x - y); if (x1 - x0 > 0.2) box("brick", F, x0, x1, SHAFT, CAP - 0.3, p, p + 0.1, tint, "bu" + (s < 0 ? "l" : "r"));
      }
      for (let k = 4; k <= 14; k++) {
        const y0 = sill(k) - 0.0, y1 = sill(k) + OPEN;
        if (k > 4) { box("brick", F, l, r, sill(k - 1) + OPEN, y0 - 0.2, p - T, p - 0.22, tint, "blrt"); box("ring", F, l, r, y0 - 0.2, y0, p - T, p - 0.08, TERRA, "blr"); }
        chicago(F, l, r, y0, y1, p - 0.5);
      }
    }
    // the 15th and 16th floors: small windows, and leaf panels on the 16th's piers
    const gap = n === 3 ? 0.72 : 0.95, ww = n === 3 ? 1.12 : Math.min(1.8, (w - gap) / 2), us = range(n, (i) => c + (i - (n - 1) / 2) * (ww + gap));
    const o15 = us.map((u) => [u - ww / 2, u + ww / 2, 55.3, 57.1]), o16 = us.map((u) => [u - ww / 2, u + ww / 2, 59.05, 61.05]);
    masonry("terra", F, a, b, CAP, 58.13, o15, p - 0.05, TERRA, ends); courses("terra", F, a, b, 55.0, 57.9, o15.map((o) => [o[0] - 0.16, o[1] + 0.16, o[2] - 0.1, o[3] + 0.1]), p - 0.05, TERRA, 0.58, 0.07, 0.05, ends);
    masonry("terra", F, a, b, 58.1, 62, o16, p, TERRA, ends);
    for (const o of o15) pick("sash", F, ...o, p - 0.4); for (const o of o16) pick("sash", F, ...o, p - 0.4);
    surround(F, [us[0] - ww / 2 - 0.12, us[n - 1] + ww / 2 + 0.12, 58.98, 61.12], 0.16, p, p + 0.07, TERRA, "rough");
    for (let i = 1; i < n; i++) box(n === 3 ? "terra" : "leaf", F, us[i] - ww / 2 - gap + 0.12, us[i] - ww / 2 - 0.12, 59.1, 61, p, p + 0.08, TERRA, "b");
    if (leafR) box("leaf", F, b - 0.42, b + 0.42, 58.95, 61.3, p, p + 0.09, TERRA, "b");   // one panel on the pier shared with the next bay
    if (rustic) for (const [x0, x1] of [[a, us[0] - ww / 2 - 0.28], [us[1] + ww / 2 + 0.28, b]]) { const m = (x0 + x1) / 2, h = Math.min(0.42, (x1 - x0) / 2 - 0.1); box("leaf", F, m - h, m + h, 58.95, 61.3, p, p + 0.09, TERRA, "b"); }
  };
  /*
   * Belts and the main cornice, run along a wall as stretches [a, b, p, skip]: p is that stretch's plane. The last one turns the
   * corner: turn adds the belt's own projection to its right end.
   */
  const belt = (m, F, runs, y0, y1, q, hex, turn = true, skip = "") => runs.forEach(([a, b, p, end], i) => { const last = i === runs.length - 1; box(m, F, a, b + (last && turn ? q : 0), y0, y1, p, p + q, hex, "b" + skip + (end.includes("l") ? "" : "l") + (end.includes("r") || (last && turn) ? "" : "r")); });
  const belts = (F, runs, turn, cornice = true) => {
    belt("frieze", F, runs, 7.75, 8.8, 0.08, TERRA, turn); belt("rough", F, runs, 8.8, 9.0, 0.2, TERRA, turn); belt("key", F, runs, 9.0, 9.35, 0.42, TERRA, turn); belt("terra", F, runs, 9.35, 9.45, 0.5, TOPS, turn);
    belt("ring", F, runs, 12.3, 12.72, 0.16, TERRA, turn); belt("terra", F, runs, 12.72, SHAFT, 0.27, TERRA, turn);
    belt("terra", F, runs, CAP, CAP + 0.16, 0.14, TERRA, turn); belt("terra", F, runs, CAP + 0.16, CAP + 0.36, 0.28, TERRA, turn);
    belt("rough", F, runs, 58.1, 58.35, 0.18, TERRA, turn); belt("terra", F, runs, 58.35, 58.55, 0.34, TERRA, turn);
    if (!cornice) return;
    belt("terra", F, runs, 61.45, 61.95, 0.12, TERRA, turn); belt("rough", F, runs, 61.95, 62.3, 0.3, TERRA, turn);
    belt("terra", F, runs, 62.3, 63.3, 0.4, 0x6b554e, turn, "t"); belt("terra", F, runs, 63.3, 63.8, 1.85, TERRA, turn, "t"); belt("terra", F, runs, 63.8, TOP, 1.98, TOPS, turn);
    runs.forEach(([a, b, p], i) => {                                 // the brackets under it
      const e = b + (i === runs.length - 1 && turn ? 1.5 : 0), n = Math.round((e - a) / 1.18), s = (e - a) / n;
      for (let k = 0; k < n; k++) { const u = a + (k + 0.5) * s; box("terra", F, u - 0.24, u + 0.24, 62.75, 63.3, p + 0.4, p + 1.62, TERRA, "bt"); box("terra", F, u - 0.2, u + 0.2, 62.35, 62.75, p + 0.4, p + 0.98, TERRA, "bt"); }
    });
  };

  const FE = frame(E, 0, 1, 0), FS = frame(0, S, 0, 1), FN = frame(0, N, 0, -1), FR = frame(JUT, 0, -1, 0);
  // Dearborn Street: eight bays, u running north; the entrance takes the middle two
  const D0 = -S + (2 * S - 8 * BAY) / 2, edge = (i) => i === 0 ? -S : i === 8 ? S : D0 + i * BAY;
  for (let i = 0; i < 8; i++) { const end = i === 0 || i === 7; bay(FE, edge(i), edge(i + 1), D0 + (i + 0.5) * BAY, end ? 4.04 : 4.95, end ? 0 : BACK, { rustic: end, ends: i === 0 ? "r" : i === 7 ? "l" : "", entrance: i === 3 || i === 4, leafR: i > 0 && i < 6 }); }
  belts(FE, [[-S, edge(1), 0, "r"], [edge(1), edge(7), BACK, ""], [edge(7), S, 0, "l"]], true);
  // Adams Street: five bays of 1895, u running east, then the bay of 1905 at the west end
  const A0 = JOIN + (34.44 - 5 * ABAY) / 2, ae = (i) => i === 0 ? JOIN : i === 5 ? E : A0 + i * ABAY;
  for (let i = 0; i < 5; i++) { const end = i === 0 || i === 4; bay(FS, ae(i), ae(i + 1), A0 + (i + 0.5) * ABAY, end ? 4.04 : 4.75, end ? 0 : BACK, { rustic: end, ends: i === 0 ? "lr" : i === 4 ? "l" : "", leafR: i > 0 && i < 3 }); }
  belts(FS, [[JOIN, ae(1), 0, "lr"], [ae(1), ae(4), BACK, ""], [ae(4), E, 0, "l"]], true);
  bay(FS, W, JOIN, (W + JOIN) / 2, 5.1, BACK, { n: 3, tint: NEWER });
  belts(FS, [[W, JOIN, BACK, "l"]], false, false);
  box("terra", FS, JOIN, JOIN + 0.3, 62, TOP - 0.02, BACK, 0, TERRA, "fbrtu");   // the end of the 1895 front, over the lower bay
  // its attic: four small windows under a plain cornice
  const attic = range(4, (i) => (W + JOIN) / 2 + (i - 1.5) * 1.55).map((u) => [u - 0.4, u + 0.4, 62.45, 63.25]);
  masonry("brick", FS, W, JOIN, 62, 63.6, attic, BACK, NEWER); for (const o of attic) pick("sash", FS, ...o, BACK - 0.35);
  belt("terra", FS, [[W, JOIN, BACK, "l"]], 61.75, 62.0, 0.2, TERRA, false); belt("rough", FS, [[W, JOIN, BACK, "l"]], 63.45, 63.75, 0.28, TERRA, false); belt("terra", FS, [[W, JOIN, BACK, "l"]], 63.75, 64.0, 0.55, TOPS, false);
  // the front block's side on the alley, two bays, and its short return
  const nm = -(E + JUT) / 2;
  bay(FN, -E, nm, (-E + nm) / 2 - 0.1, 3.2, 0, { rustic: true, ends: "" }); bay(FN, nm, -JUT, (nm - JUT) / 2 + 0.1, 3.2, 0, { rustic: true, ends: "" });
  belts(FN, [[-E, -JUT, 0, ""]], true);
  masonry("brick", FR, N, NW, 0, 62, [], -0.07, GROOVE); courses("brick", FR, N, NW, 0, 62, [], -0.07, BANDS, 0.424, 0.07, 0.07);
  belts(FR, [[N, NW, 0, ""]], false);

  // ======== the entrance on Dearborn: granite piers two stories tall, bronze doors and relief panels ========
  {
    const P = BACK, L = edge(3) + (BAY - 4.95) / 2, R = -L, B = P - 1.0;
    for (const [x0, x1] of [[edge(3), L], [R, edge(5)]]) {
      box("rough", FE, x0, x1, 0, 7.75, B, P - 0.07, GROOVE, "btu"); courses("rough", FE, x0, x1, 0.66, 7.75, [], P - 0.07, BANDS, 0.37, 0.07, 0.07, "lr"); box("terra", FE, x0, x1, 0, 0.66, P - 0.07, P + 0.05, 0x69534c, "bu");
    }
    box("terra", FE, L, R, 7.5, 7.75, B, P - 0.02, TERRA, "blrt"); box("terra", FE, -3.0, 3.0, 7.95, 8.62, P + 0.08, P + 0.16, TERRA, "b");   // the plain panel where the name is
    const pier = (u, w, d1) => { box("granite", FE, u - w, u + w, 0.55, 6.95, B, d1, TAN, "btu"); box("granite", FE, u - w - 0.14, u + w + 0.14, 0, 0.28, B, d1 + 0.14, 0x8c7565, "bu"); box("granite", FE, u - w - 0.07, u + w + 0.07, 0.28, 0.55, B, d1 + 0.07, 0x84685c, "bu"); box("granite", FE, u - w - 0.05, u + w + 0.05, 6.95, 7.2, B, d1 + 0.05, 0x7c7468, "bt"); box("granite", FE, u - w - 0.13, u + w + 0.13, 7.2, 7.5, B, d1 + 0.13, 0x7c7468, "bt"); };
    for (const u of [-3.04, 0, 3.04]) pier(u, 0.46, P - 0.06); for (const u of [L + 0.2, R - 0.2]) pier(u, 0.2, P - 0.3);
    const at = [L + 0.4, -3.5, -2.58, -0.46, 0.46, 2.58, 3.5, R - 0.4];
    for (let i = 0; i < 4; i++) {
      const a = at[2 * i], b = at[2 * i + 1], m = (a + b) / 2, d = B + 0.1;
      box("bronze", FE, a, b, 0, 2.8, B, d, BRONZE, "blru");
      for (const [x0, x1] of [[a + 0.12, m - 0.06], [m + 0.06, b - 0.12]]) {   // two door leaves, each with its light, under a dark transom
        box("bronze", FE, x0, x1, 0.02, 2.14, d, d + 0.07, 0xa08458, "bu"); box("frame", FE, x0 + 0.24, x1 - 0.24, 0.75, 1.95, d + 0.07, d + 0.13, 0x23292a, "b"); box("frame", FE, x0, x1, 2.24, 2.68, d, d + 0.07, 0x1b1d1d, "b");
      }
      box("granite", FE, a, b, 2.8, 3.32, B, d + 0.06, TAN, "blr"); box("frame", FE, a + 0.12, b - 0.12, 2.9, 3.16, d + 0.06, d + 0.12, 0x1f1f1e, "b");
      box("bronze", FE, a, b, 3.32, 4.45, B, d, BRONZE, "blrtu"); box("bronze", FE, a + 0.12, b - 0.12, 3.42, 4.35, d, d + 0.1, 0x76664c, "b");   // the relief, as a plain panel
      box("granite", FE, a, b, 4.7, 7.2, B - 0.3, B + 0.02, 0x5d5248, "blrtu");
      box("granite", FE, a, b, 4.45, 4.72, B, d + 0.14, TAN, "blr"); pick("sash", FE, a + 0.12, b - 0.12, 4.8, 7.0, d); surround(FE, [a + 0.12, b - 0.12, 4.8, 7.0], 0.08, B, d + 0.1, GREENS, "frame"); box("granite", FE, a, b, 7.08, 7.5, B, d + 0.05, TAN, "blrt");
    }
    box("granite", FE, L, R, 0, 0.06, B, P + 0.02, 0x9b948a, "blru");
  }

  // ======== the alley and light court walls: plain brick, sash windows two to a structural bay ========
  const FLOOR = [0.6, 4.6, 8.9, ...range(11, (i) => 12.1 + i * F), 54.4, 58.2];
  const plainWall = (m, F, u0, u1, y0, y1, us, hex, w = 1.65) => {
    const fl = FLOOR.filter((f) => f + 0.85 > y0 + 0.2 && f + 3 < y1); let u = u0;
    for (const c of [...us, null]) { const e = c === null ? u1 : c - w / 2; box(m, F, u, e, y0, y1, -0.4, 0, hex, "btu" + (u === u0 ? "l" : "") + (c === null ? "r" : "")); if (c === null) break; u = c + w / 2; }
    for (const c of us) { let y = y0; for (const f of fl) { const v = f + 0.85, t = v + 2.05; box(m, F, c - w / 2, c + w / 2, y, v, -0.4, 0, hex, "blru"); box("terra", F, c - w / 2 - 0.08, c + w / 2 + 0.08, v - 0.14, v, 0, 0.08, 0xb7ae9f, "b"); pick("sash", F, c - w / 2, c + w / 2, v, t, -0.22); y = t; } box(m, F, c - w / 2, c + w / 2, y, y1, -0.4, 0, hex, "blrt"); }
  };
  const pairs = (a, b, k) => range(2 * k, (i) => a + (b - a) * (i + 0.5) / (2 * k));
  plainWall("brick", frame(0, NW, 0, -1), -JUT, -W, 9.2, ROOF - 0.1, pairs(-JUT + 0.4, -W - 0.4, 5), COMMON);   // the alley, above the low wing
  plainWall("brick", frame(0, N, 0, -1), -JUT, -W, 0, 9.4, pairs(-JUT + 0.4, -W - 0.4, 5), COMMON); box("brick", frame(W, 0, -1, 0), N, NW, 0, 9.4, -0.4, 0, COMMON, "btulr");
  deck("roof", [[W, N], [JUT, N], [JUT, NW], [W, NW]], 9.1, 0xa9aaa5);
  plainWall("white", frame(0, CN, 0, 1), W, TONGUE[5][0], 12, ROOF - 0.1, pairs(W + 0.3, TONGUE[5][0] - 0.3, 4), WHITE);   // the court's north side
  plainWall("white", frame(0, CS, 0, -1), -TONGUE[0][0], -W, 12, ROOF - 0.1, pairs(-TONGUE[0][0] + 0.3, -W - 0.3, 4), WHITE);   // and its south
  for (let i = 0; i < 5; i++) {                                     // round the elevator hall
    const [p, q] = [TONGUE[i], TONGUE[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), FT = frame((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, -(p[1] - q[1]) / l, (p[0] - q[0]) / l), long = i === 2;
    const h = i === 0 || i === 4 ? ROOF - 0.1 : ROOF; plainWall("white", FT, -l / 2, l / 2, 12, long ? 69.6 : h, i === 0 ? [0] : long ? [-3.4, 0, 3.4] : [], WHITE, 1.2);
  }
  // the party walls on the west, blind
  const FW = frame(W, 0, -1, 0); for (const [a, b] of [[NW, CN], [CS, S + BACK]]) box("brick", FW, a, b, 0, ROOF - 0.1, -0.4, 0, COMMON, "blru"); box("brick", FW, CN, CS, 0, 12.9, -0.4, 0, COMMON, "lru");

  // ======== the roofs ========
  const I = 0.35;                                                   // the parapets' thickness
  deck("roof", [[W + I, S - 0.7], [E - 0.5, S - 0.7], [E - 0.5, N + 0.5], [JUT + 0.5, N + 0.5], [JUT + 0.5, NW + I], [W + I, NW + I], [W + I, CN - I], [4.85, CN - I], [4.85, -8], [0.7, -5.2], [0.7, 5.1], [7.04, 8.6], [7.04, CS + I], [W + I, CS + I]], ROOF, DECK);
  const curb = (x0, x1, z0, z1, y, hex, skip = "u") => block("terra", x0, x1, z0, z1, ROOF - 0.1, y, hex, skip);
  curb(JOIN, E, S - 0.7, S + BACK, TOP, TOPS); curb(E - 0.6, E + BACK, N, S - 0.7, TOP, TOPS, "ufb"); curb(JUT + 0.6, E - 0.6, N, N + 0.6, TOP, TOPS, "ulr"); curb(JUT, JUT + 0.6, N, NW, TOP, TOPS, "u");
  curb(ae(4), E, S + BACK, S, TOP, TOPS, "ublr"); curb(JOIN, ae(1), S + BACK, S, TOP, TOPS, "ubl"); curb(E + BACK, E, -edge(1), S + BACK, TOP, TOPS, "ulf"); curb(E + BACK, E, N, -edge(7), TOP, TOPS, "ul");
  curb(W, JOIN, S - 0.7, S + BACK, 64.0, TOPS, "ur"); 
  block("roof", W, JUT, NW, NW + I, ROOF - 0.1, 63.96, 0xb5b0a6); block("roof", W, 4.85, CN - I, CN, ROOF - 0.1, 64.06, 0xd2d0c8); block("roof", W, 7.04, CS, CS + I, ROOF - 0.1, 64.06, 0xd2d0c8);
  block("roof", W, W + I, NW + I, CN - I, ROOF - 0.1, 64.02, 0xb5b0a6, "ufb"); block("roof", W, W + I, CS + I, S - 0.7, ROOF - 0.1, 64.02, 0xb5b0a6, "ufb");
  // the raised decks behind the street fronts
  block("roof", -17, 13.4, -22.3, CN - 0.6, ROOF, 65.0, 0xc2c5c2); block("roof", 9.7, 13.4, CN - 0.6, 9.4, ROOF, 65.05, 0xc2c5c2, "ub");
  // the elevator penthouse, seven meters above the roof
  { const p = [[0.58, 5.1], [9.7, 5.1], [9.7, -5.2], [0.58, -5.2]]; box("white", frame(0, 5.1, 0, 1), 0.58, 9.7, ROOF, 70, -0.3, 0, 0xc9c6bb, "btul"); box("white", frame(0, -5.2, 0, -1), -9.7, -0.58, ROOF, 70, -0.3, 0, 0xc9c6bb, "btur"); box("white", frame(9.7, 0, 1, 0), -5.1, 5.2, ROOF, 70, -0.3, 0, 0xc9c6bb, "btulr"); block("white", 0.58, 0.88, -5.2, 5.1, 69.6, 70, 0xc9c6bb, "utr"); deck("roof", p, 70, DECK); }
  // rooms and equipment, placed from the 2025 orthophoto, their heights from the LiDAR
  const unit = (x0, x1, z0, z1, y0, y1, hex = UNIT, m = "metal") => { block(m, x0, x1, z0, z1, y0, y1 - 0.12, hex); block("metal", x0 - 0.08, x1 + 0.08, z0 - 0.08, z1 + 0.08, y1 - 0.12, y1, 0xcfd1ce, ""); };
  unit(-20.7, -14.2, -19.4, -13.4, ROOF, 71.2, 0xb7a68f, "brick"); unit(-7.3, -2.3, -19.7, -11.2, 65, 68, 0xc9c6bb, "white"); unit(2.6, 7.7, -14.2, -11.2, 65, 66.4); unit(8.3, 11.9, -16, -12, 65, 66.7); unit(-0.8, 1.8, -14.8, -11.4, 65, 65.9);
  for (let i = 0; i < 4; i++) block("metal", -6.9, -2.7, -19 + i * 1.9, -17.6 + i * 1.9, 68, 68.45, 0x9fa3a2);
  unit(-5.6, 3, 18.6, 21.9, ROOF, 66.6); unit(-11.7, -8.7, 20, 22.4, ROOF, 66); unit(5, 7.2, 19.7, 22.4, ROOF, 65.8); unit(9.1, 11.3, 18.6, 22.4, ROOF, 65.8);
  block("metal", -11.7, 14.6, 22.6, 23.9, ROOF + 0.3, 65.7, 0xaeb2b1, ""); unit(-15.6, -4.9, 24.4, 26.9, ROOF, 65.1, 0xc9c6bb, "white"); block("metal", -13.4, -13.1, 14.6, 23.6, ROOF + 0.2, ROOF + 0.55, 0x9b9f9e, "");
  for (const [x, z] of [[11, -8.5], [12, -9], [11.6, 7.8]]) for (let k = 0; k < 1; k++) block("metal", x - 0.4, x + 0.4, z - 0.4, z + 0.4, 65.05, 66.1, 0xa6aaa8);
  // the skylights on the Dearborn side: one long one over the attic offices, three square ones
  const light = (x0, x1, z0, z1, nx, nz) => {
    block("metal", x0, x1, z0, z1, ROOF, ROOF + 0.55, 0xdfe1de); const y = ROOF + 0.55, m = (x0 + x1) / 2;
    for (let i = 0; i < nz; i++) for (let j = 0; j < nx; j++) { const w = (x1 - x0 - 0.3) / nx, d = (z1 - z0 - 0.3) / nz; block("frame", x0 + 0.15 + j * w + 0.09, x0 + 0.15 + (j + 1) * w - 0.09, z0 + 0.15 + i * d + 0.09, z0 + 0.15 + (i + 1) * d - 0.09, y, y + 0.08, 0x4c5c62); }
  };
  light(16.3, 19.6, -7, 7.2, 3, 12); for (const z of [-22.8, -16.5, -11]) light(17, 19, z - 1.05, z + 1.05, 2, 2);

  // the light court's floor: the roof of the lower stories, with the neighbor's ducts rising at its west end
  deck("roof", [[W, CS], [7.04, CS], [7.04, 8.6], [0.58, 5.1], [0.58, -5.2], [4.85, -8], [4.85, CN], [W, CN]], 12.2, 0x9a9c98);
  unit(-20.7, -11.8, -9.6, -1.6, 12.2, 28.5, 0xa39786, "brick"); light0(-16, -9, 1.5, 3.4); light0(-7, -1.6, -3, -1.2); block("metal", -11, -3, 6.4, 7.1, 12.3, 12.9, 0x5e7f92, ""); block("metal", -11, -10.3, -1.5, 6.4, 12.3, 12.9, 0x5e7f92, "f");
  function light0(x0, x1, z0, z1) { block("metal", x0, x1, z0, z1, 12.2, 12.8, 0xc8cac6); block("frame", x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, 12.8, 12.88, 0x55656b); }

  // ======== one mesh per material ========
  const g = new THREE.Group(), body = new THREE.Group(); g.name = "marquette-building";
  for (const k in MATS) {
    const b = buf[k], geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, MATS[k][0]); mesh.name = "marquette-" + k; mesh.castShadow = mesh.receiveShadow = true; body.add(mesh);
  }
  const [cx, cz] = centreAt(origin);
  body.rotation.y = TURN; body.position.set(MID[0], 0, MID[1]);
  g.position.set(cx, 0, cz); g.add(body);
  return g;
}
