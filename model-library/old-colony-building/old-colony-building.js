/*
 * The Old Colony Building, 407 S. Dearborn St., Chicago: Holabird & Roche, architects, with Corydon T. Purdy, engineer; built 1893-94.
 * A 17-story Chicago School tower on the National Register (1976) and a Chicago Landmark (1978), turned from offices into apartments
 * in 2015. Shown as it stands today, with its original cornice. For Chicago Cityscape's Development Map.
 *
 *   import { buildOldColonyBuilding, OLD_COLONY_BUILDING_CENTRE } from "./old-colony-building.js";
 *   scene.add(buildOldColonyBuilding({ THREE, origin: OLD_COLONY_BUILDING_CENTRE }));
 *
 * Dearborn St is on the west, Van Buren St on the north and Plymouth Ct on the east; the south wall stands against the neighbor.
 *
 * Where the dimensions come from (sources and licenses are in old-colony-building.md):
 *   documented  the plan: 151 ft 4 in long and 74 ft wide over the corner bays, five 22 ft 3 in structural bays, the corner bays' 10 ft 4 1/2 in
 *               and 10 ft radii, the piers and mullions (Historic American Buildings Survey, sheet 2, 1964); every height on the Dearborn
 *               front, 211 ft 9 in to the cornice (HABS sheet 3, plotted from stereo photographs in 1967)
 *   measured    where it stands (OpenStreetMap way 73650872); the roof 65.15 m and the rooms on it, up to 70.1 m (2022 LiDAR)
 *   scaled      the Van Buren front's middle windows and four columns, from the HABS plan and a 1964 photo
 *   assumed     the shop fronts on Van Buren and Plymouth, the entrance's columns, the rooftop furniture, the aging
 *
 * 38,450 triangles, 16 materials. Replaces OpenStreetMap way 73650872 only. Not drawn: lettering, the carved ornament's detail,
 * the Plymouth Ct fire escapes (in photos of 2013; the north one is gone in one of 2019).
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const OLD_COLONY_BUILDING_CENTRE = [-87.628993, 41.876614];
export const OLD_COLONY_BUILDING_BBOX = [-87.629152, 41.876403, -87.628834, 41.876837];   // west, south, east, north: the cornice included

// OpenStreetMap way 73650872's corners, in meters from the center (x east, z south)
const OUTLINE = [[10.19, -23.03], [10.87, -21.89], [10.91, -20.01], [10.14, -18.13], [10.18, -14.43], [10.27, -6.85], [10.34, -0.28], [10.42, 7.2], [10.49, 12.98], [10.53, 16.78], [11.52, 18.51], [11.77, 20.23], [11.38, 21.92], [10.72, 22.94], [-9.85, 23.26], [-11.34, 21.8], [-11.73, 20.11], [-11.34, 18.41], [-10.22, 17.01], [-10.3, 13.13], [-10.41, 7.68], [-10.57, 0], [-10.71, -6.46], [-10.86, -13.75], [-10.96, -17.74], [-12.08, -19.29], [-12.11, -21.07], [-11.09, -22.69], [-9.65, -23.51], [-7.44, -23.58], [-6.13, -22.54], [-5.62, -22.54], [-0.39, -22.64], [4.84, -22.74], [5.54, -22.75], [6.92, -23.63], [8.58, -23.73]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(OLD_COLONY_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - OLD_COLONY_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function oldColonyBuildingFootprints(origin = OLD_COLONY_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}
export const oldColonyBuildingBuildingFootprints = oldColonyBuildingFootprints;   // the name the shared tools look for
export const oldColonyBuildingSite = oldColonyBuildingFootprints;

// ---------- the plan, square to the building (it stands 0.9 degrees off the axes) ----------
const TURN = 0.016, P = 10.35, NF = 22.25, SF = 23.065;              // half the width between the pier faces; the north and south faces
const NB = { x: 8.12, z: -19.9, r: 3.16 }, SB = { x: 8.23, z: 19.92, r: 3.05 };   // the corner bays on the east side; the west ones mirror them
const BAY = 6.782, G = [0, 1, 2, 3, 4, 5].map((i) => (i - 2.5) * BAY);   // the structural grid along Dearborn
const RAD = Math.PI / 180;
// ---------- the heights, from HABS sheet 3 ----------
const BELT = 8.95, STONE = 12.55, SHAFT = 13.3, F = 3.63, sill = (n) => 13.42 + (n - 4) * F, WH = 1.95;   // floors 4 to 14
const HEAD = 52.0, COL0 = 53.35, COL1 = 58.9, ATTIC = 60.1, BED = 62.55, ROOF = 65.15;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export function buildOldColonyBuilding({ THREE, origin = OLD_COLONY_BUILDING_CENTRE } = {}) {
  let seed = 407;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const grey = (v) => { const g = Math.round(255 * Math.min(1, v)); return "rgb(" + g + "," + g + "," + g + ")"; };
  const soot = (c, n, k, a) => { for (let i = 0; i < k; i++) { const x = rnd() * n, y = rnd() * n * 0.8, l = n * (0.1 + rnd() * 0.3), g = c.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, "rgba(60,46,28," + a + ")"); g.addColorStop(1, "rgba(60,46,28,0)"); c.fillStyle = g; c.fillRect(x, y, 6 + rnd() * n * 0.05, l); } };
  // long, thin buff bricks, 3.2 x 3.2 m, slightly uneven in color
  const brickTex = paint(512, 512, (c, n) => {
    c.fillStyle = grey(0.8); c.fillRect(0, 0, n, n);
    for (let r = 0; r < 64; r++) for (let i = -1; i < 11; i++) { c.fillStyle = rnd() < 0.08 ? "rgb(226,206,176)" : grey(0.88 + rnd() * 0.12); c.fillRect(i * 51.2 + (r % 2) * 25.6 + 1, r * 8 + 1, 50, 6.7); }
    soot(c, n, 14, 0.1);
  });
  const blocks = (rows, cols, joint, dirt) => paint(512, 512, (c, n) => {
    c.fillStyle = grey(joint); c.fillRect(0, 0, n, n); const h = n / rows, w = n / cols;
    for (let r = 0; r < rows; r++) for (let i = -1; i < cols; i++) { c.fillStyle = grey(0.93 + rnd() * 0.07); c.fillRect((i + (r % 2) / 2) * w + 1.5, r * h + 1.5, w - 3, h - 3); }
    soot(c, n, 12, dirt);
  });
  const stoneTex = blocks(4, 2, 0.72, 0.08), terraTex = blocks(8, 4, 0.82, 0.08);
  const ringTex = paint(128, 128, (c, w, h) => {                   // the guilloche over the 14th floor
    c.fillStyle = grey(0.68); c.fillRect(0, 0, w, h); c.strokeStyle = grey(1); c.lineWidth = 12;
    for (const x of [0, 64, 128]) { c.beginPath(); c.arc(x, 64, 40, 0, 7); c.stroke(); }
    c.fillStyle = grey(1); c.fillRect(0, 0, w, 16); c.fillRect(0, h - 16, w, 16);
  });
  const roseTex = paint(128, 128, (c, w, h) => {                   // the rosettes over the 2nd floor
    c.fillStyle = grey(0.7); c.fillRect(0, 0, w, h); c.strokeStyle = grey(1); c.lineWidth = 9; c.beginPath(); c.arc(64, 64, 45, 0, 7); c.stroke();
    c.fillStyle = grey(0.96); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(64 + Math.cos(i * 1.047) * 22, 64 + Math.sin(i * 1.047) * 22, 10, 0, 7); c.fill(); }
    c.fillStyle = grey(1); c.fillRect(0, 0, w, 10); c.fillRect(0, h - 10, w, 10);
  });
  const ropeTex = paint(128, 64, (c, w, h) => { c.fillStyle = grey(0.95); c.fillRect(0, 0, w, h); c.strokeStyle = grey(0.6); c.lineWidth = 7; for (let i = -1; i < 5; i++) { c.beginPath(); c.moveTo(i * 32, h); c.lineTo(i * 32 + 40, 0); c.stroke(); } });
  const fluteTex = paint(128, 128, (c, w, h) => { for (let i = 0; i < 4; i++) { const g = c.createLinearGradient(i * 32, 0, i * 32 + 32, 0); g.addColorStop(0, grey(0.55)); g.addColorStop(0.35, grey(1)); g.addColorStop(0.75, grey(0.97)); g.addColorStop(1, grey(0.6)); c.fillStyle = g; c.fillRect(i * 32, 0, 32, h); } });
  const dentilTex = paint(128, 64, (c, w, h) => { c.fillStyle = grey(0.45); c.fillRect(0, 0, w, h); c.fillStyle = grey(1); for (let i = 0; i < 4; i++) c.fillRect(i * 32 + 4, 0, 20, h - 10); c.fillRect(0, 0, w, 8); });
  const leafTex = paint(256, 128, (c, w, h) => {                   // the scrolled panels between the 15th and 16th floors
    c.fillStyle = grey(0.7); c.fillRect(0, 0, w, h); c.strokeStyle = grey(1); c.lineWidth = 9;
    for (const s of [-1, 1]) for (const [r, o] of [[26, 38], [16, 88]]) { c.beginPath(); c.arc(128 + s * o, 64, r, 0, 5.4); c.stroke(); }
    c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12);
  });
  // glass, in a 4 x 4 sheet: eight sash windows, four plate-glass windows and four shop fronts
  const SKY = ["#6f7c82", "#4a555a", "#5d6a70", "#3f494e", "#7b888e", "#525e63", "#65727a", "#454f54"], SHADE = [0.55, 0, 1, 0.2, 0.3, 1.6, 0, 0.8], GREEN = "#202a29";
  const glassTex = paint(1024, 1024, (c) => {
    const pane = (i, x, y, w, h, shade) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, SKY[i % 8]); g.addColorStop(1, "#262d30"); c.fillStyle = g; c.fillRect(x, y, w, h); if (shade > 0) { c.fillStyle = "rgba(190,188,180,0.8)"; c.fillRect(x, y, w, h * Math.min(1, shade)); } };
    for (let i = 0; i < 16; i++) {
      c.save(); c.translate((i % 4) * 256, (i >> 2) * 256); c.fillStyle = GREEN; c.fillRect(0, 0, 256, 256);
      if (i < 8) { pane(i, 17, 14, 222, 106, SHADE[i]); pane(i, 17, 136, 222, 106, SHADE[i] - 1); }
      else if (i < 12) pane(i, 10, 14, 236, 228, SHADE[i - 8] / 2);
      else { const g = c.createLinearGradient(0, 10, 0, 246); g.addColorStop(0, ["#a58d62", "#7d7763", "#b09a70", "#6c6a62"][i - 12]); g.addColorStop(0.4, "#565145"); g.addColorStop(1, "#262927"); c.fillStyle = g; c.fillRect(8, 10, 240, 236); c.fillStyle = GREEN; c.fillRect(124, 0, 8, 256); c.fillRect(0, 56, 256, 6); }
      c.restore();
    }
  });
  const roofTex = paint(512, 512, (c, n) => {
    c.fillStyle = grey(0.95); c.fillRect(0, 0, n, n);
    for (let i = 0; i < 600; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(70,68,60,0.05)" : "rgba(255,255,255,0.09)"; const r = 6 + rnd() * 30; c.fillRect(rnd() * n, rnd() * n, r, r * 1.6); }
  });
  const sedumTex = paint(256, 256, (c, n) => {                     // low sedum, rust and green
    c.fillStyle = "#8a7a50"; c.fillRect(0, 0, n, n);
    for (let i = 0; i < 2600; i++) { c.fillStyle = ["#7d8a4e", "#93703f", "#8a5f3a", "#6f7f48", "#a08a58"][Math.floor(rnd() * 5)]; const r = 3 + rnd() * 8; c.fillRect(rnd() * n, rnd() * n, r, r); }
  });
  const woodTex = paint(128, 128, (c, n) => { for (let i = 0; i < 8; i++) { c.fillStyle = grey(0.92 + rnd() * 0.08); c.fillRect(0, i * 16, n, 15); c.fillStyle = grey(0.8); c.fillRect(0, i * 16 + 15, n, 1); } });

  // ======== materials, one mesh each: [material, texture width and height in meters; 0 fits the face] ========
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, vertexColors: true, ...o });
  const MATS = {
    brick: [mat({ map: brickTex }), 3.2, 3.2], stone: [mat({ map: stoneTex }), 3, 3], terra: [mat({ map: terraTex }), 3.6, 3.6], plain: [mat({}), 1, 1],
    ring: [mat({ map: ringTex }), 0.6, 0], rose: [mat({ map: roseTex }), 0.42, 0], rope: [mat({ map: ropeTex }), 0.9, 0], flute: [mat({ map: fluteTex }), 0.72, 0], dentil: [mat({ map: dentilTex }), 0.8, 0], leaf: [mat({ map: leafTex }), 0, 0],
    glass: [mat({ map: glassTex, roughness: 0.6 }), 0, 0], frame: [mat({ roughness: 0.7 }), 1, 1], roof: [mat({ map: roofTex, roughness: 0.95 }), 12, 12], sedum: [mat({ map: sedumTex, roughness: 1 }), 4, 4], wood: [mat({ map: woodTex }), 2.4, 2.4], metal: [mat({ roughness: 0.75, metalness: 0.1 }), 1, 1],
  };
  const buf = {}; for (const k in MATS) buf[k] = { p: [], n: [], u: [], c: [] };
  const lin = {}; const colour = (hex) => lin[hex] || (lin[hex] = (() => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; })());
  const BUFF = 0xcdc0a2, SILL = 0xddd7c9, LIME = 0xb9b2a4, LIMED = 0xa79f90, CREAM = 0xd6ccb8, CORN = 0xd2c8b4, SHADOW = 0xa39880, SASH = 0x1e2726, SHELF = 0xdedfdb, WHITE = 0xe6e7e4, GRAY = 0xb4b8b8;

  // a quad: corners counterclockwise from outside, with uvs and (for round walls) normals
  const quad = (m, a, b, c, d, uv, hex, ns) => {
    const o = buf[m], k = colour(hex);
    if (!ns) { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l; ns = [n, n, n, n]; }
    const v = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) { o.p.push(...v[i]); o.n.push(...ns[i]); o.u.push(...uv[i]); o.c.push(...k); }
  };
  /*
   * A wall's own frame. at(u, y, d) is a point u meters to the right seen from outside, y up, and d meters out from the wall; nor(u) is
   * the outward direction there; seg is the longest straight piece (round walls are cut into short ones).
   */
  const flat = (ox, oz, nx, nz) => ({ seg: 1e9, at: (u, y, d) => [ox + u * nz + d * nx, y, oz - u * nx + d * nz], nor: () => [nx, 0, nz] });
  const round = (cx, cz, r, from) => { const t = (u) => from - u / r; return { seg: 0.62, at: (u, y, d) => [cx + (r + d) * Math.cos(t(u)), y, cz + (r + d) * Math.sin(t(u))], nor: (u) => [Math.cos(t(u)), 0, Math.sin(t(u))] }; };
  const cuts = (S, a, b) => { const n = Math.max(1, Math.ceil((b - a) / S.seg)); return range(n, (i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]); };
  const uvs = (m, a, b, y0, y1, p, q) => { const [, su, sv] = MATS[m], U = su ? [p / su, q / su] : [(p - a) / (b - a), (q - a) / (b - a)], V = sv ? [y0 / sv, y1 / sv] : [0, 1]; return [[U[0], V[0]], [U[1], V[0]], [U[1], V[1]], [U[0], V[1]]]; };
  const front = (S, m, a, b, y0, y1, d, hex) => { for (const [p, q] of cuts(S, a, b)) { const n = S.nor(p), k = S.nor(q); quad(m, S.at(p, y0, d), S.at(q, y0, d), S.at(q, y1, d), S.at(p, y1, d), uvs(m, a, b, y0, y1, p, q), hex, [n, k, k, n]); } };
  // a cheek across the wall at u, between two depths; right: it faces right
  const cheek = (S, m, u, y0, y1, d0, d1, hex, right) => { const [a, b] = right ? [d1, d0] : [d0, d1]; quad(m, S.at(u, y0, a), S.at(u, y0, b), S.at(u, y1, b), S.at(u, y1, a), uvs(m, 0, d1 - d0, y0, y1, 0, d1 - d0), hex); };
  const lid = (S, m, a, b, y, d0, d1, hex, up) => { for (const [p, q] of cuts(S, a, b)) { const [i, o] = up ? [d1, d0] : [d0, d1]; quad(m, S.at(p, y, i), S.at(q, y, i), S.at(q, y, o), S.at(p, y, o), uvs(m, a, b, 0, d1 - d0, p, q), hex); } };
  // a box on a wall. skip: the faces to leave out (f front, l, r, t top, u underside, b back)
  const box = (S, m, a, b, y0, y1, d0, d1, hex, skip = "") => {
    const on = (f) => !skip.includes(f);
    if (on("f")) front(S, m, a, b, y0, y1, d1, hex);
    if (on("l")) cheek(S, m, a, y0, y1, d0, d1, hex, false); if (on("r")) cheek(S, m, b, y0, y1, d0, d1, hex, true);
    if (on("t")) lid(S, m, a, b, y1, d0, d1, hex, true); if (on("u")) lid(S, m, a, b, y0, d0, d1, hex, false);
  };
  // a wall with openings [a, b, y0, y1] in a row, and their reveals, depth deep
  const wall = (S, m, a, b, y0, y1, holes, d, depth, hex, inner = hex) => {
    let u = a;
    for (const h of [...holes, null]) {
      const e = h ? h[0] : b; if (e > u + 1e-4) front(S, m, u, e, y0, y1, d, hex); if (!h) break;
      const [p, q, v, w] = h; if (v > y0 + 1e-4) front(S, m, p, q, y0, v, d, hex); if (w < y1 - 1e-4) front(S, m, p, q, w, y1, d, hex);
      cheek(S, m, p, v, w, d - depth, d, inner, true); cheek(S, m, q, v, w, d - depth, d, inner, false); lid(S, m, p, q, v, d - depth, d, inner, true); lid(S, m, p, q, w, d - depth, d, inner, false); u = q;
    }
  };
  // glass from the sheet's cell n; half: 0 the whole cell, 1 its upper half, 2 its lower half
  const glaze = (S, a, b, y0, y1, d, n, half = 0) => {
    const x = (n % 4) / 4, y = 1 - (Math.floor(n / 4) + 1) / 4, e = 0.002, v0 = y + (half === 1 ? 0.125 : e), v1 = y + (half === 2 ? 0.125 : 0.25 - e);
    for (const [p, q] of cuts(S, a, b)) { const s = x + e + (0.25 - 2 * e) * (p - a) / (b - a), t = x + e + (0.25 - 2 * e) * (q - a) / (b - a), n0 = S.nor(p), n1 = S.nor(q); quad("glass", S.at(p, y0, d), S.at(q, y0, d), S.at(q, y1, d), S.at(p, y1, d), [[s, v0], [t, v0], [t, v1], [s, v1]], 0xffffff, [n0, n1, n1, n0]); }
  };
  // a double-hung window: the upper sash stands 7 cm in front of the lower
  const sash = (S, a, b, y0, y1, d) => { const n = Math.floor(rnd() * 8), m = (y0 + y1) / 2; glaze(S, a, b, y0, m, d, n, 2); glaze(S, a, b, m, y1, d + 0.07, n, 1); lid(S, "frame", a, b, m, d, d + 0.07, SASH, false); };
  const column = (S, m, u, d, y0, y1, r, hex, n = 12) => { const [x, , z] = S.at(u, 0, d), k = MATS[m][1]; for (let i = 0; i < n; i++) { const s = -i * 2 * Math.PI / n, t = -(i + 1) * 2 * Math.PI / n, a = [Math.cos(s), Math.sin(s)], b = [Math.cos(t), Math.sin(t)], R = r * 0.86; quad(m, [x + a[0] * r, y0, z + a[1] * r], [x + b[0] * r, y0, z + b[1] * r], [x + b[0] * R, y1, z + b[1] * R], [x + a[0] * R, y1, z + a[1] * R], [[i / n / k, 0], [(i + 1) / n / k, 0], [(i + 1) / n / k, 1], [i / n / k, 1]], hex, [[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]]]); } };
  // a classical column: base, shaft, a leafy capital drawn as two flaring blocks
  const order = (S, u, d, y0, y1, r, hex) => {
    box(S, "plain", u - r * 1.35, u + r * 1.35, y0, y0 + 0.12, d - r * 1.35, d + r * 1.35, hex, "u"); box(S, "plain", u - r * 1.18, u + r * 1.18, y0 + 0.12, y0 + 0.24, d - r * 1.18, d + r * 1.18, hex, "u");
    column(S, "plain", u, d, y0 + 0.24, y1 - 0.42, r, hex);
    box(S, "plain", u - r * 1.05, u + r * 1.05, y1 - 0.42, y1 - 0.2, d - r * 1.05, d + r * 1.05, hex, "t"); box(S, "plain", u - r * 1.45, u + r * 1.45, y1 - 0.2, y1, d - r * 1.45, d + r * 1.45, hex, "t");
  };

  // ======== the outline over the 2nd floor, d meters out from the walls, in runs from the southeast corner round to the southwest ========
  const arc = (c, d, from, to, n) => range(n + 1, (i) => { const t = from + (to - from) * i / n, x = Math.cos(t), z = Math.sin(t); return [c.x + (c.r + d) * x, c.z + (c.r + d) * z, x, z]; });
  const runs = (d) => {
    const s = Math.acos((P + d - SB.x) / (SB.r + d)), a = Math.acos((P + d - NB.x) / (NB.r + d)), b = Math.acos((NF + d + NB.z) / (NB.r + d)), H = Math.PI / 2;
    const se = arc(SB, d, s, -s, 9), ne = arc(NB, d, a, -H - b, 18), nw = arc({ ...NB, x: -NB.x }, d, -H + b, -Math.PI - a, 18), sw = arc({ ...SB, x: -SB.x }, d, -Math.PI + s, -Math.PI - s, 9);
    const line = (p, q, nx, nz) => [[p[0], p[1], nx, nz], [q[0], q[1], nx, nz]], X = P + d;
    return [line([X, SF], se[0], 1, 0), se, line(se[9], ne[0], 1, 0), ne, line(ne[18], nw[0], 0, -1), nw, line(nw[18], sw[0], -1, 0), sw, line(sw[9], [-X, SF], -1, 0)];
  };
  // where each run's points are along the wall, for the textures
  const along = (() => { let s = 0; return runs(0).map((r) => { let q = r[0]; return r.map((v) => (s += Math.hypot(v[0] - q[0], v[1] - q[1]), q = v, s)); }); })();
  /*
   * A molding carried all the way round. steps: [d, y] points from the bottom up; the material and color of the piece above each one
   * come third and fourth. Its ends on the south wall are closed.
   */
  const molding = (steps, m0, hex0) => {
    for (let i = 0; i + 1 < steps.length; i++) {
      const [d0, y0, m = m0, hex = hex0] = steps[i], [d1, y1] = steps[i + 1], A = runs(d0), B = runs(d1), dy = y1 - y0, dd = d1 - d0, l = Math.hypot(dy, dd) || 1, [, su, sv] = MATS[m];
      A.forEach((r, k) => { for (let j = 0; j + 1 < r.length; j++) {
        const p = r[j], q = r[j + 1], s = B[k][j], t = B[k][j + 1], N = (v) => [v[2] * dy / l, -dd / l, v[3] * dy / l], u0 = along[k][j] / (su || 1), u1 = along[k][j + 1] / (su || 1), v1 = sv ? l / sv : 1;
        quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [t[0], y1, t[1]], [s[0], y1, s[1]], [[u0, 0], [u1, 0], [u1, v1], [u0, v1]], hex, [N(p), N(q), N(q), N(p)]);
      } });
      if (y1 > y0) for (const w of [1, -1]) { const X = (d) => w * (P + d), Z = SF + 0.04, c = [[X(-0.3), y0, Z], [X(d0), y0, Z], [X(d1), y1, Z], [X(-0.3), y1, Z]]; if (w < 0) c.reverse(); quad("plain", ...c, [[0, 0], [1, 0], [1, 1], [0, 1]], hex); }
    }
  };

  // ======== the walls: Dearborn, Plymouth, Van Buren, the south wall, and the four round bays ========
  const W = flat(-P, 0, -1, 0), E = flat(P, 0, 1, 0), N = flat(0, -NF, 0, -1), S = flat(0, SF, 0, 1);
  const js = Math.acos((P - SB.x) / SB.r), ja = Math.acos((P - NB.x) / NB.r), jb = Math.acos((NF + NB.z) / NB.r), H = Math.PI / 2;
  const nz0 = NB.z + NB.r * Math.sin(ja), nx0 = NB.x - NB.r * Math.sin(jb), sz0 = SB.z - SB.r * Math.sin(js), sz1 = SB.z + SB.r * Math.sin(js);   // where the round bays meet the flat walls
  // each round bay: its frame, its length along the wall, and its windows [from, to]
  const span = (from, list) => (r) => list.map(([a, b]) => [(from - a * RAD) * r, (from - b * RAD) * r]);
  const TOWERS = [
    [round(NB.x, NB.z, NB.r, ja), NB.r * (ja + H + jb), span(ja, [[38, 7.5], [-7.5, -36], [-54, -82.5], [-97.5, -128]])(NB.r)],
    [round(-NB.x, NB.z, NB.r, -H + jb), NB.r * (ja + H + jb), span(-H + jb, [[-52, -82.5], [-97.5, -126], [-144, -172.5], [-187.5, -218]])(NB.r)],
    [round(SB.x, SB.z, SB.r, js), SB.r * 2 * js, span(js, [[37, 6], [-6, -37]])(SB.r)],
    [round(-SB.x, SB.z, SB.r, -Math.PI + js), SB.r * 2 * js, span(-Math.PI + js, [[-143, -174], [-186, -217]])(SB.r)],
  ];
  const HALF = 2.39, MULL = 0.35, DS = -0.38, DP = -0.2, DG = 0.28;   // half a bay's opening, half its mullion; depths of the spandrels, the piers' step and the glass

  // floors 4 to 14 in one bay: spandrels, sills, lintels and windows between the piers. win: the windows from the bay's center
  const middle = (S, c, half, win) => {
    for (let n = 4; n <= 14; n++) {
      const s = sill(n), t = s + WH;
      wall(S, "brick", c - half, c + half, n === 4 ? SHAFT - 0.1 : s - 0.05, n === 14 ? HEAD : s + F - 0.05, win.map(([a, b]) => [c + a, c + b, s, t]), DS, DG, BUFF);
      for (const [a, b] of win) sash(S, c + a, c + b, s, t, DS - DG);
      if (n > 4) box(S, "terra", c - half, c + half, s - 0.24, s - 0.02, DS, DS + 0.13, SILL, "lr");
      box(S, "terra", c - half, c + half, t + 0.02, t + 0.27, DS, DS + 0.05, SILL, "lr");
    }
    lid(S, "brick", c - half, c + half, HEAD, DS, DP, SHADOW, false);
  };
  // the pier's step beside an opening: side is +1 when the opening is to its right
  const step = (S, a, b) => { front(S, "brick", a, b, SHAFT - 0.1, HEAD, DP, BUFF); lid(S, "brick", a, b, HEAD, DP, 0, SHADOW, false); };
  // the 15th and 16th floors in one bay: columns two stories tall in front of set-back windows
  const loggia = (S, a, b, c, half, cols, pitch) => {
    const y0 = COL0 + 0.15, y1 = COL1, back = -1.0, w = pitch * 0.375, lo = 55.45, hi = 56.7;
    wall(S, "brick", a, b, COL0 - 0.1, ATTIC - 0.3, [[c - half, c + half, y0, y1]], 0, 1.0, BUFF, CREAM);
    for (const [p, q, v, z] of [[-half - 0.16, half + 0.16, y1, y1 + 0.16], [-half - 0.16, -half, y0, y1], [half, half + 0.16, y0, y1]]) box(S, "plain", c + p, c + q, v, z, 0, 0.07, CREAM);
    const us = range(cols + 1, (i) => c + (i - cols / 2) * pitch);
    wall(S, "terra", c - half, c + half, y0, lo, us.map((u) => [u - w, u + w, y0 + 0.12, lo - 0.05]), back, 0.2, CREAM);
    wall(S, "terra", c - half, c + half, lo, y1, us.map((u) => [u - w, u + w, hi, y1 - 0.18]), back, 0.2, CREAM);
    for (const u of us) { sash(S, u - w, u + w, y0 + 0.12, lo - 0.05, back - 0.2); sash(S, u - w, u + w, hi, y1 - 0.18, back - 0.2); box(S, "leaf", u - w, u + w, lo + 0.18, hi - 0.2, back, back + 0.08, CREAM); }
    for (let i = 0; i < cols; i++) { const u = (us[i] + us[i + 1]) / 2; box(S, "plain", u - 0.17, u + 0.17, y0, y1, back, back + 0.14, CREAM, "tu"); order(S, u, -0.36, y0, y1, 0.22, SILL); }
  };
  // the 17th floor: small windows between ribbed panels
  const attic = (S, a, b, wins, panels) => {
    wall(S, "terra", a, b, ATTIC - 0.05, BED + 0.1, wins.map((u) => [u - 0.58, u + 0.58, 60.4, 62.25]), 0, 0.3, CREAM);
    for (const u of wins) { sash(S, u - 0.58, u + 0.58, 60.4, 62.25, -0.3); for (const s of [-1, 1]) box(S, "plain", u + s * 0.64 - 0.06, u + s * 0.64 + 0.06, 60.34, 62.31, 0, 0.06, SILL, "tu"); }
    for (const [p, q] of panels) for (let i = 0; i < 4; i++) box(S, "plain", p, q, 60.45 + i * 0.46, 60.85 + i * 0.46, 0, 0.06, CORN);
  };

  // ======== the two long fronts ========
  const mids = range(5, (i) => (G[i] + G[i + 1]) / 2), PAIR = [[-HALF, -MULL], [MULL, HALF]];
  for (const [T, sg] of [[W, 1], [E, -1]]) {
    const R = (a, b) => (sg > 0 ? [a, b] : [-b, -a]), ends = R(nz0, sz0), rest = R(sz1, SF);
    // floor 3: limestone, two windows to a bay
    wall(T, "stone", ...ends, BELT - 0.05, STONE + 0.05, mids.flatMap((c) => PAIR.map(([p, q]) => [c + p, c + q, 9.0, 11.5])).sort((a, b) => a[0] - b[0]), 0, 0.42, LIME, LIMED);
    for (const c of mids) for (const [p, q] of PAIR) { sash(T, c + p, c + q, 9.0, 11.5, -0.42); box(T, "plain", c + p - 0.14, c + q + 0.14, 11.52, 11.7, 0, 0.07, LIME); for (const u of [c + p - 0.16, c + q + 0.02]) box(T, "plain", u, u + 0.14, 9.0, 11.52, 0, 0.07, LIME, "tu"); }
    // the shaft
    for (let i = 0; i < 6; i++) {
      const g = sg * G[i], a = i === 0 || i === 5 ? (sg > 0) === (i === 0) ? ends[0] : g - 0.63 : g - 0.63, b = (i === 0 || i === 5) && a === g - 0.63 ? ends[1] : g + 0.63;
      front(T, "brick", a, b, SHAFT - 0.1, HEAD, 0, BUFF);
      if (a === g - 0.63) { cheek(T, "brick", a, SHAFT, HEAD, DP, 0, BUFF, false); step(T, g - 1.0, a); cheek(T, "brick", g - 1.0, SHAFT, HEAD, DS, DP, BUFF, false); }
      if (b === g + 0.63) { cheek(T, "brick", b, SHAFT, HEAD, DP, 0, BUFF, true); step(T, b, g + 1.0); cheek(T, "brick", g + 1.0, SHAFT, HEAD, DS, DP, BUFF, true); }
    }
    for (const c of mids) { middle(T, c, HALF, PAIR); lid(T, "brick", c - HALF, c + HALF, HEAD, DP, 0, SHADOW, false); }
    front(T, "brick", ...ends, HEAD, COL0 - 0.1, 0, BUFF);
    const west = [...mids].sort((a, b) => a - b);
    west.forEach((c, i) => loggia(T, i ? c - BAY / 2 : ends[0], i < 4 ? c + BAY / 2 : ends[1], c, 2.7, 2, 1.86));
    attic(T, ...ends, west.flatMap((c) => [c - BAY / 4, c + BAY / 4]), [...west.map((c) => [c - 0.85, c + 0.85]), ...range(4, (i) => { const g = (i - 1.5) * BAY; return [g - 0.85, g + 0.85]; })]);
    // the strip south of the corner bay
    front(T, "stone", ...rest, BELT - 0.05, STONE + 0.05, 0, LIME); front(T, "brick", ...rest, SHAFT - 0.1, ATTIC, 0, BUFF); front(T, "terra", ...rest, ATTIC - 0.05, BED + 0.1, 0, CREAM);
  }

  // ======== the Van Buren front ========
  {
    const win = [[-4.2, -2.69], [-2.03, -1.26], [-1.1, 1.1], [1.26, 2.03], [2.69, 4.2]];
    wall(N, "stone", -nx0, nx0, BELT - 0.05, STONE + 0.05, win.map(([a, b]) => [a, b, 9.0, 11.5]), 0, 0.42, LIME, LIMED); for (const [a, b] of win) sash(N, a, b, 9.0, 11.5, -0.42);
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-nx0, -4.6] : [4.6, nx0]; front(N, "brick", a, b, SHAFT - 0.1, HEAD, 0, BUFF);
      cheek(N, "brick", s * 4.6, SHAFT, HEAD, DP, 0, BUFF, s < 0); step(N, ...(s < 0 ? [-4.6, -4.2] : [4.2, 4.6])); cheek(N, "brick", s * 4.2, SHAFT, HEAD, DS, DP, BUFF, s < 0);
    }
    middle(N, 0, 4.2, win); lid(N, "brick", -4.2, 4.2, HEAD, DP, 0, SHADOW, false); front(N, "brick", -nx0, nx0, HEAD, COL0 - 0.1, 0, BUFF);
    loggia(N, -nx0, nx0, 0, 4.7, 4, 1.88); attic(N, -nx0, nx0, [-3, 0, 3], [[-5.4, -3.85], [-2.15, -0.85], [0.85, 2.15], [3.85, 5.4]]);
  }

  // ======== the round corner bays, from the 3rd floor to the cornice ========
  for (const [T, len, wins] of TOWERS) {
    const row = (m, y0, y1, a, b, hex, inset = 0, depth = 0.32) => { const h = wins.map(([p, q]) => [p + inset, q - inset, a, b]); wall(T, m, 0, len, y0, y1, h, 0, depth, hex); for (const [p, q] of h) sash(T, p, q, a, b, -depth); };
    const bands = (s, t) => { box(T, "terra", 0.2, len - 0.2, s - 0.24, s - 0.02, 0, 0.13, SILL); box(T, "terra", 0.2, len - 0.2, t + 0.02, t + 0.27, 0, 0.05, SILL); };
    row("stone", BELT - 0.05, STONE + 0.05, 9.0, 11.5, LIME); for (const [p, q] of wins) box(T, "plain", p - 0.1, q + 0.1, 11.53, 11.7, 0, 0.07, LIME);
    for (let n = 4; n <= 14; n++) { const s = sill(n); row("brick", n === 4 ? SHAFT - 0.1 : s - 0.05, n === 14 ? COL0 - 0.1 : s + F - 0.05, s, s + WH, BUFF); if (n > 4) bands(s, s + WH); else box(T, "terra", 0.2, len - 0.2, s + WH + 0.02, s + WH + 0.27, 0, 0.05, SILL); }
    row("brick", COL0 - 0.1, 56.2, 53.55, 55.5, BUFF); row("brick", 56.2, ATTIC - 0.3, 56.65, 58.65, BUFF); bands(56.65, 58.65); box(T, "terra", 0.2, len - 0.2, 55.52, 55.77, 0, 0.05, SILL);
    row("terra", ATTIC - 0.05, BED + 0.1, 60.4, 62.25, CREAM, 0.16);
    for (let i = 0; i + 1 < wins.length; i++) { const p = wins[i][1] + 0.02, q = wins[i + 1][0] - 0.02; if (q - p > 0.3) for (let k = 0; k < 4; k++) box(T, "plain", p, q, 60.45 + k * 0.46, 60.85 + k * 0.46, 0, 0.06, CORN); }
  }

  // ======== the moldings all the way round, and the cornice ========
  molding([[0, 8.3], [0.12, 8.42, "rope"], [0.3, 8.62, "rose"], [0.34, 8.95, "plain", LIMED], [-0.02, 9.0]], "plain", LIME);
  molding([[0, 12.5], [0.12, 12.6, "plain"], [0.16, 12.7, "flute"], [0.4, 13.1, "plain"], [0.42, 13.24, "plain", LIMED], [-0.42, 13.34]], "plain", LIMED);
  molding([[0, 52.8], [0.14, 52.86, "ring"], [0.14, 53.32, "plain"], [0.02, 53.42]], "plain", CORN);
  molding([[0, 59.68], [0.14, 59.74, "rope"], [0.16, 60.02, "plain"], [0, 60.12]], "plain", CORN);
  molding([[0, 62.5], [0.1, 62.55, "plain"], [0.1, 62.66, "dentil"], [0.22, 62.95, "flute"], [0.32, 63.2, "plain", SHADOW], [0.32, 63.84, "plain", SHADOW], [1.06, 63.88, "flute"], [1.12, 64.18, "plain"], [1.38, 64.5, "plain"], [1.4, 64.58, "roof", SHELF], [-0.6, ROOF]], "plain", CORN);
  const bracket = (T, u) => { box(T, "plain", u - 0.17, u + 0.17, 63.46, 63.86, 0.3, 0.98, CORN, "t"); box(T, "plain", u - 0.14, u + 0.14, 63.16, 63.46, 0.3, 0.62, CORN, "t"); };
  for (const T of [W, E]) for (const u of range(30, (i) => (i - 14.5) * BAY / 6)) bracket(T, u + (T === W ? 0.3 : -0.3)); for (const T of [W, E]) bracket(T, (T === W ? 1 : -1) * 22.72);
  for (const u of range(10, (i) => (i - 4.5) * 1.13)) bracket(N, u);
  TOWERS.forEach(([T, len], i) => { const n = i < 2 ? 9 : 4; for (let k = 0; k < n; k++) bracket(T, len * (k + 0.5) / n); });

  // ======== the two lower floors: limestone piers, shop fronts, wide windows above them ========
  const shop = (T, a, b) => {
    const y = -0.45, w = 0.85; box(T, "stone", a, b, 0, 0.6, y, -0.12, LIMED, "ulr"); glaze(T, a, b, 0.6, 3.12, y, 12 + Math.floor(rnd() * 4));
    box(T, "stone", a, b, 3.12, 4.02, y, -0.14, LIME, "lr"); box(T, "plain", a, b, 3.98, 4.1, -0.14, -0.04, LIME, "lr");
    for (const [p, q, n] of b - a > 3.2 ? [[a, a + w, 0], [a + w + 0.12, b - w - 0.12, 1], [b - w, b, 0]] : [[a, b, 1]]) { if (n) glaze(T, p, q, 4.1, 6.95, y, 8 + Math.floor(rnd() * 4)); else sash(T, p, q, 4.1, 6.95, y); }
    if (b - a > 3.2) for (const u of [a + w, b - w - 0.12]) box(T, "frame", u, u + 0.12, 4.1, 6.95, y - 0.02, y + 0.16, SASH, "tu");
  };
  const lower = (T, a, b, holes, door) => {
    wall(T, "stone", a, b, 0, 8.4, holes.map(([p, q]) => [p, q, 0, door && p === door[0] ? 6.5 : 6.95]), 0, 0.45, LIME, LIMED);
    let u = a; for (const h of [...holes, null]) { const e = h ? h[0] : b; if (e - u > 0.2) box(T, "plain", u, e, 0, 0.6, 0, 0.07, LIMED, "u"); if (!h) break; u = h[1]; if (!door || h[0] !== door[0]) shop(T, h[0], h[1]); }
  };
  const long = (door) => [[-NF + 1.0, G[0] - 0.5], ...mids.map((c, i) => (door && i === 2 ? door : [c - 2.88, c + 2.88])), [G[5] + 0.5, SF - 0.95]], DOOR = [-2.28, 2.28];
  lower(W, -NF, SF, long(DOOR), DOOR); lower(E, -SF, NF, long(null).map(([a, b]) => [-b, -a]).reverse(), null);
  lower(N, -P, P, [[-9.35, -5.65], [-4.6, -2.75], [-2.0, 2.0], [2.75, 4.6], [5.65, 9.35]], null);
  // the entrance on Dearborn: columns under a plain relief panel, glass doors behind
  {
    const y = -0.45, m = 0x6f5a3e;
    for (const s of [-1, 1]) { order(W, s * 1.02, -0.2, 0, 5.3, 0.19, SILL); box(W, "plain", s * 2.06 - 0.22, s * 2.06 + 0.22, 0, 5.3, y, -0.08, SILL, "tu"); }
    box(W, "plain", -2.28, 2.28, 5.3, 6.5, y, 0.06, LIME); box(W, "leaf", -2.0, 2.0, 5.5, 6.25, 0.06, 0.13, LIME); box(W, "plain", -2.5, 2.5, 6.5, 6.7, 0, 0.22, LIMED);
    for (const [a, b] of [[-1.84, -0.7], [-0.7, 0.7], [0.7, 1.84]]) { glaze(W, a, b, 2.5, 5.3, y, 9); box(W, "frame", a, b, 2.36, 2.5, y - 0.02, y + 0.1, m, "lr"); glaze(W, a, b, 0, 2.36, y, 11); }
    for (const u of [-0.7, 0, 0.7]) box(W, "frame", u - 0.05, u + 0.05, 0, u ? 5.3 : 2.36, y - 0.02, y + 0.1, m, "tu");
    // the wreaths on the piers beside it, as plain rings
    for (const c of [-3.39, 3.39]) for (let i = 0; i < 20; i++) { const at = (k, r, d) => { const t = k * Math.PI / 10; return W.at(c + r * Math.cos(t), 3.25 + r * Math.sin(t), d); }, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]; quad("plain", at(i, 0.42, 0.06), at(i, 0.6, 0.12), at(i + 1, 0.6, 0.12), at(i + 1, 0.42, 0.06), uv, LIMED); quad("plain", at(i, 0.6, 0.12), at(i, 0.78, 0), at(i + 1, 0.78, 0), at(i + 1, 0.6, 0.12), uv, LIMED); quad("plain", at(i, 0, 0.06), at(i, 0.42, 0.06), at(i + 1, 0.42, 0.06), at(i + 1, 0, 0.06), uv, LIME); }
  }
  // the carved bowls that carry the round bays, fluted
  const BOWL = [[-0.95, 6.9], [-0.68, 7.06], [-0.36, 7.34], [-0.08, 7.75], [0.1, 8.16], [0.12, 8.34]];
  for (const [T, len] of TOWERS) {
    for (let i = 0; i + 1 < BOWL.length; i++) { const [d0, y0] = BOWL[i], [d1, y1] = BOWL[i + 1], l = Math.hypot(d1 - d0, y1 - y0), ny = -(d1 - d0) / l, k = (y1 - y0) / l; for (const [p, q] of cuts(T, 0, len)) { const a = T.nor(p), b = T.nor(q), n = [a[0] * k, ny, a[2] * k], o = [b[0] * k, ny, b[2] * k]; quad("flute", T.at(p, y0, d0), T.at(q, y0, d0), T.at(q, y1, d1), T.at(p, y1, d1), [[p / 0.9, 0], [q / 0.9, 0], [q / 0.9, 1], [p / 0.9, 1]], LIME, [n, o, o, n]); } }
  }

  // ======== the south wall, over and against the neighbor: plain brick, windows only above its roof ========
  {
    const rows = [[49.72, 51.67], [53.6, 55.45], [56.8, 58.65], [60.3, 62.1]], us = [-8.0, -4.8, -1.6, 1.65, 4.95, 8.25], w = 0.92;
    front(S, "brick", -P, P, 0, 49, 0, BUFF);
    rows.forEach(([a, b], i) => { wall(S, "brick", -P, P, i ? rows[i - 1][1] + 0.6 : 49, i === 3 ? ROOF - 0.02 : b + 0.6, us.map((u) => [u - w, u + w, a, b]), 0, 0.3, BUFF); for (const u of us) { sash(S, u - w, u + w, a, b, -0.3); box(S, "plain", u - w - 0.08, u + w + 0.08, a - 0.18, a - 0.02, 0, 0.09, SILL); } });
    box(S, "plain", -P + 0.02, P - 0.02, ROOF - 0.02, ROOF + 0.12, -0.5, 0.06, SHELF, "");
  }

  // ======== the roof: a sedum field round a two-level penthouse, with a terrace at its south end ========
  const deck = (m, pts, y, hex) => { const v = pts.map(([x, z]) => new THREE.Vector2(x, z)); const [, su, sv] = MATS[m], o = buf[m], k = colour(hex); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) { const [a, b, c] = t.map((i) => pts[i]), up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; for (const q of up ? [a, b, c] : [a, c, b]) { o.p.push(q[0], y, q[1]); o.n.push(0, 1, 0); o.u.push(q[0] / su, q[1] / sv); o.c.push(...k); } } };
  deck("roof", runs(-0.6).flatMap((r, i) => (i % 2 ? r.map(([x, z]) => [x, z]) : i === 0 ? [[P - 0.6, SF]] : i === 8 ? [[-P + 0.6, SF]] : [])), ROOF, SHELF);
  const block = (m, x0, x1, z0, z1, y0, y1, hex, top = m, topHex = hex) => { const T = flat(0, z1, 0, 1); box(T, m, x0, x1, y0, y1, z0 - z1, 0, hex, "tu"); quad(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], uvs(m, x0, x1, y0, y1, x0, x1), hex); deck(top, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y1, topHex); };
  const pad = (m, x0, x1, z0, z1, h, hex) => block("plain", x0, x1, z0, z1, ROOF, ROOF + h, GRAY, m, hex);
  const T0 = 0xffffff, TAN = 0xd8cbb0;
  pad("sedum", -9.7, -4.9, -20.9, 21.8, 0.14, T0); pad("sedum", -4.7, 6.4, 19.2, 21.8, 0.14, T0); pad("sedum", 7.4, 9.7, 13.4, 21.6, 0.14, T0); pad("sedum", 7.3, 9.6, -20.6, -14, 0.14, T0); pad("sedum", -4.7, 5.2, -21.6, -20.4, 0.14, T0);
  pad("wood", -4.6, 6.2, -20.1, -17.9, 0.3, TAN); pad("wood", 7.0, 9.6, -13.4, 12.6, 0.3, TAN); pad("wood", -4.5, 5.2, 9.5, 18.8, 0.3, TAN);
  block("plain", -4.3, 3.6, -10.3, 9.3, ROOF, 70.1, WHITE, "roof", SHELF); block("plain", -3.7, 0.9, -9.6, 8.7, 70.1, 70.26, GRAY, "sedum", T0);
  block("metal", 3.6, 6.6, -12.4, 8.0, ROOF, 68.0, GRAY, "roof", SHELF);
  // the north room, under a low hipped metal roof
  block("plain", -4.1, 3.5, -17.7, -10.3, ROOF, 68.95, WHITE);
  { const x0 = -4.35, x1 = 3.75, z0 = -17.95, z1 = -10.32, y = 68.98, t = 69.95, m = -14.1, a = -0.7, b = 0.1, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const c of [[[x0, y, z1], [x1, y, z1], [b, t, m], [a, t, m]], [[x1, y, z0], [x0, y, z0], [a, t, m], [b, t, m]], [[x0, y, z0], [x0, y, z1], [a, t, m], [a, t, m - 0.01]], [[x1, y, z1], [x1, y, z0], [b, t, m - 0.01], [b, t, m]]]) quad("metal", ...c, uv, WHITE); }
  // cooling units with fans, a long low unit on the Dearborn side, ducts
  const fan = (x, z, y, r) => { const T = flat(x, z, 0, 1); column(T, "metal", 0, 0, y, y + 0.22, r, GRAY, 10); deck("frame", range(10, (i) => [x + r * 0.84 * Math.cos(i * Math.PI / 5), z + r * 0.84 * Math.sin(i * Math.PI / 5)]), y + 0.23, 0x4d5454); };
  block("metal", 4.2, 7.4, 3.2, 7.2, 68.0, 69.6, GRAY); block("metal", 4.6, 7.4, 8.4, 12.5, ROOF, 68.6, GRAY);
  for (const [x, z] of [[5.0, 4.2], [6.6, 4.2], [5.0, 6.2], [6.6, 6.2]]) fan(x, z, 69.6, 0.66); for (const x of [5.3, 6.7]) for (const z of [9.1, 10.5, 11.9]) fan(x, z, 68.6, 0.55);
  block("metal", -7.9, -5.3, -2.9, 6.8, ROOF + 0.1, 66.35, WHITE); block("metal", 4.0, 6.2, -9.6, -6.0, 68, 68.9, WHITE); block("metal", 4.2, 5.6, -4.4, 1.6, 68, 68.6, 0x9ea3a2); block("metal", -8.2, -6.6, -11.9, -10.2, ROOF + 0.1, 66.1, WHITE); block("metal", -8, -6.4, 9.2, 11, ROOF + 0.1, 66.1, WHITE);
  // the terrace: a turf rug, sofas, tables, a glass rail
  block("plain", -1.4, 2.0, 12.6, 17.2, ROOF + 0.3, ROOF + 0.37, 0x8f9a62); const RY = ROOF + 0.3, BLUE = 0x7f9db3;
  block("plain", -4.1, -3.2, 14.6, 18.4, RY, RY + 0.7, BLUE); block("plain", -3.2, -0.2, 17.6, 18.4, RY, RY + 0.7, BLUE);
  for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3, x = 0.3 + 1.5 * Math.cos(t), z = 14.4 + 1.5 * Math.sin(t); block("plain", x - 0.3, x + 0.3, z - 0.3, z + 0.3, RY + 0.07, RY + 0.55, 0xd9c48c); } { const T = flat(0.3, 14.4, 0, 1); column(T, "metal", 0, 0, RY + 0.07, RY + 0.6, 0.6, 0x5a5f5f, 12); deck("metal", range(12, (i) => [0.3 + 0.516 * Math.cos(i * Math.PI / 6), 14.4 + 0.516 * Math.sin(i * Math.PI / 6)]), RY + 0.6, 0x5a5f5f); }
  for (const [a, b, c, d] of [[-4.5, 5.2, 18.72, 18.78], [-4.5, -4.44, 9.5, 18.7], [5.14, 5.2, 12.7, 18.7]]) block("metal", a, b, c, d, RY, RY + 1.05, 0xa9b4b6);

  // ======== one mesh per material ========
  const g = new THREE.Group(), body = new THREE.Group(); g.name = "old-colony-building";
  for (const k in MATS) {
    const b = buf[k], geo = new THREE.BufferGeometry(); if (!b.p.length) continue;
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, MATS[k][0]); mesh.name = "old-colony-" + k; mesh.castShadow = mesh.receiveShadow = true; body.add(mesh);
  }
  const [cx, cz] = centreAt(origin);
  body.rotation.y = TURN; g.position.set(cx, 0, cz); g.add(body);
  return g;
}
