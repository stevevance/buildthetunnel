/*
 * American Book Company Building, 320-330 E Cermak Rd, Near South Side, Chicago, for Chicago Cityscape's Development Map.
 *
 * A five-story red brick publishing house, warehouse and office of 1912 by N. Max Dunning, a Chicago Landmark since July 29, 2009.
 * The rear additions of 1947-58 came down and the 1912 block was renovated with the Marriott Marquis next door (2015-17), which a
 * metal-clad link joins to its west wall. The round object at the top of the tower is a terra cotta medallion, not a clock; the
 * tower was built to hide the water tanks.
 *
 * It replaces one basemap building: OpenStreetMap way 210537873 (the 1912 block and the link). The Marriott, way 313782023 and its
 * parts, belongs to model-library/mccormick-square/ and starts at the link's west edge.
 *
 * Measured: the outline (OpenStreetMap); the roof, its penthouses and units, and the tower's plan (Cook County's 2025 aerial);
 *   shadows in the same aerial for the units' heights.
 * Scaled: every height and the whole Cermak Rd front, from Paul R. Burley's square-on photo of 2021, taking the outline's 55.4 m
 *   width as the ruler: parapet 22.4 m, tower coping 32.7 m, eaves 34.6 m. Good to about 0.5 m. The 2022 LiDAR server timed out,
 *   so no height is a LiDAR height.
 * Assumed: the north wall (no open photo found), the roof's peak (36.9 m), most of the Calumet Ave front's bay widths, shrubs.
 * Left out: the carved company name, street number, plaque, lettering and the terra cotta pictures over the door.
 * Sources and licenses: american-book-company.md. About 35,400 triangles, 28 materials.
 *
 *   import { buildAmericanBookCompany } from "./american-book-company.js";
 *   scene.add(buildAmericanBookCompany({ THREE, origin: [lon, lat] }));
 *
 * Local meters: x east, z south, y up, street level 0.
 */
export const AMERICAN_BOOK_COMPANY_CENTRE = [-87.619513, 41.853230];
export const AMERICAN_BOOK_COMPANY_BBOX = [-87.619888, 41.853060, -87.619155, 41.853379];   // west, south, east, north

// way 210537873's corners, in meters from the center (x east, z south)
const OUTLINE = [[-26.81, -15.24], [28.5, -16.23], [29.06, 15.41], [-26.34, 16.39], [-26.47, 9.13], [-30.72, 9.21], [-30.79, 5.3], [-30.94, -2.92], [-26.59, -3], [-26.67, -7.18]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(AMERICAN_BOOK_COMPANY_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - AMERICAN_BOOK_COMPANY_CENTRE[1]) * KZ];
}
/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function americanBookCompanyBuildingFootprints(origin = AMERICAN_BOOK_COMPANY_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}
export const americanBookCompanyFootprints = americanBookCompanyBuildingFootprints;   // the shorter name
export const americanBookCompanySite = americanBookCompanyBuildingFootprints;

// ---------- the block: X runs east along Cermak Rd from the south-west corner, Z south, so the block is Z 0 to -D ----------
const W = 55.41, D = 31.64, T = 0.48;                       // T: how thick the walls are drawn
const SW = [-26.34, 16.39], AX = [0.99984, -0.01769];       // the corner, and the front's direction (1 degree off due east)
// ---------- heights, scaled from the 2021 photo ----------
const GRAN = 1.1, B1 = 6.13, B1T = 6.7, B2 = 17.0, B2T = 17.67, B3 = 20.35, B3T = 20.6, PAR = 22.2, COP = 22.4, ROOF = 21.5;
const FL = [[6.75, 8.8], [10.4, 12.48], [14.12, 16.0]], F5 = [17.72, 20.1];   // window openings of floors 2 to 4, and 5
const TCOP = 32.2, TTOP = 32.7;                             // the tower's coping
// ---------- the Cermak Rd front's bays: from, to, kind, how far it stands out ----------
const SOUTH = [[0, 6.6, "corner", 0.12], [6.6, 12.6, "tri", 0], [12.6, 18.6, "tri", 0], [18.6, 24.55, "tri", 0], [24.55, 30.25, "tri", 0],
  [30.25, 37.15, "tower", 0.3], [37.15, 42.75, "tri", 0], [42.75, 48.85, "tri", 0], [48.85, W, "corner", 0.12]];
const EAST = [[0, 6.5, "corner", 0.12], [6.5, 12.71, "tri", 0], [12.71, 18.93, "tri", 0], [18.93, 25.14, "tri", 0], [25.14, D, "corner", 0.12]];

export function buildAmericanBookCompany({ THREE, origin = AMERICAN_BOOK_COMPANY_CENTRE } = {}) {
  let seed = 1912;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (r, g, b, a = 1) => "rgba(" + [r, g, b].map(Math.round).join(",") + "," + a + ")";
  // brick courses, each brick a little lighter or darker; rows is the number of courses in the tile
  const bricks = (g, w, h, rows, bw) => {
    g.fillStyle = rgb(126, 90, 76); g.fillRect(0, 0, w, h);
    const rh = h / rows;
    for (let r = 0; r < rows; r++) for (let k = 0; k < w / bw; k++) {
      const v = 0.86 + rnd() * 0.26, warm = rnd() * 10;
      g.fillStyle = rgb((141 + warm) * v, 91 * v, 74 * v);
      const x = k * bw + (r % 2) * bw / 2; for (const q of [x, x - w]) g.fillRect(q + 0.5, r * rh + 0.5, bw - 1, rh - 1);
    }
  };
  // faint vertical grime, so a wall isn't one flat color
  const grime = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, r = 10 + rnd() * 40; g.fillStyle = rnd() < 0.6 ? rgb(40, 25, 20, a * rnd()) : rgb(225, 180, 160, a * rnd()); for (const q of [x, x - w]) g.fillRect(q, y, r * 0.6, r * 2); } };
  const brickMap = paint(512, 512, (g, w, h) => { bricks(g, w, h, 40, 32); grime(g, w, h, 26, 0.07); });
  /*
   * The first floor's brick, one tile from the granite to the belt (5.03 m) and 3 m wide: projecting courses below, and rows of
   * dark raised headers above, as in the photos.
   */
  const baseMap = paint(512, 1024, (g, w, h) => {
    bricks(g, w, h, 64, 32); grime(g, w, h, 30, 0.07);
    for (let r = 0; r < 7; r++) { g.fillStyle = rgb(60, 32, 26, 0.45); g.fillRect(0, h - 60 - r * 74, w, 5); }
    for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const x = k * 128 + (r % 2) * 64 + 20, y = 40 + r * 68; g.fillStyle = rgb(74, 46, 42); g.fillRect(x, y, 44, 20); g.fillStyle = rgb(170, 108, 90, 0.8); g.fillRect(x, y, 44, 4); }
  });
  const stoneMap = paint(256, 256, (g, w, h) => {
    g.fillStyle = rgb(194, 180, 163); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.fillStyle = rnd() < 0.5 ? rgb(110, 96, 84, 0.1) : rgb(240, 232, 220, 0.12); g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 9, 1 + rnd() * 5); }
    g.fillStyle = rgb(100, 88, 78, 0.35); g.fillRect(0, 0, 2, h); g.fillRect(w / 2, 0, 2, h);
  });
  const roofMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = rgb(226, 226, 221); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = rgb(120, 112, 98, 0.05 * rnd()); g.beginPath(); g.arc(rnd() * w, rnd() * h, 10 + rnd() * 50, 0, 7); g.fill(); }
    g.fillStyle = rgb(150, 150, 146, 0.45); for (let k = 0; k < 4; k++) g.fillRect(0, k * 128, w, 2);
  });
  const panelMap = paint(256, 512, (g, w, h) => {
    g.fillStyle = rgb(182, 184, 187); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { g.fillStyle = rnd() < 0.5 ? rgb(255, 255, 255, 0.07 * rnd()) : rgb(0, 0, 0, 0.06 * rnd()); g.fillRect(k * 128, r * 128, 128, 128); }
    g.fillStyle = rgb(80, 82, 86); for (let k = 0; k < 2; k++) g.fillRect(k * 128, 0, 3, h); for (let r = 0; r < 4; r++) g.fillRect(0, r * 128, w, 3);
  });

  // ======== materials: [color, roughness, metalness, texture, tile width, tile height, texture's foot] ========
  const LOOK = {
    brick: [0xffffff, 0.92, 0, brickMap, 3, 3, 0], base: [0xffffff, 0.92, 0, baseMap, 3, B1 - GRAN, GRAN], ring: [0x96604e, 0.92], brickIn: [0xdcd0ca, 0.94, 0, brickMap, 3, 3, 0], waffle: [0x7a4a3b, 0.94],
    granite: [0xb0aeab, 0.85], stone: [0xffffff, 0.88, 0, stoneMap, 1.6, 1.6, 0], cotta: [0xd9d0be, 0.8], carved: [0x9d9080, 0.9],
    frame: [0x64796a, 0.7, 0.05], glass: [0x33464d, 0.5, 0.1], blind: [0x7d979d, 0.55, 0.05], dark: [0x24272a, 0.9],
    copper: [0x77ab97, 0.78, 0.1], copperD: [0x5f8575, 0.8, 0.1], roof: [0xffffff, 0.95, 0, roofMap, 12, 12, 0],
    unit: [0x9d9e98, 0.7, 0.15], unitD: [0x62645f, 0.8, 0.1], pale: [0xd4d5d1, 0.75, 0.1], paver: [0x9c8f7a, 0.95],
    panel: [0xffffff, 0.6, 0.15, panelMap, 2.8, 5.6, 0], wood: [0x5e3a24, 0.75], green: [0x4d7a66, 0.85], globe: [0xf0ead8, 0.6],
    soil: [0x5b4636, 1], curb: [0xc9c4ba, 0.95], leaf: [0x5d7a3e, 1], leafB: [0x76904a, 1],
  };
  const bin = {};
  const V = THREE.Vector3;
  /*
   * Adds triangles to a material's one mesh. pts is a flat list of block coordinates, three points a triangle, wound to face out.
   * Texture coordinates come from the position, in meters, so courses line up from piece to piece.
   */
  const add = (mat, pts) => {
    const b = bin[mat] || (bin[mat] = { p: [], n: [], t: [] }), [, , , , tw = 1, th = 1, foot = 0] = LOOK[mat];
    const a = new V(), c = new V(), n = new V();
    for (let i = 0; i < pts.length; i += 9) {
      a.set(pts[i + 3] - pts[i], pts[i + 4] - pts[i + 1], pts[i + 5] - pts[i + 2]); c.set(pts[i + 6] - pts[i], pts[i + 7] - pts[i + 1], pts[i + 8] - pts[i + 2]);
      n.crossVectors(a, c); if (n.lengthSq() < 1e-12) continue; n.normalize();
      for (let k = i; k < i + 9; k += 3) {
        const x = pts[k], y = pts[k + 1], z = pts[k + 2];
        b.p.push(x, y, z); b.n.push(n.x, n.y, n.z);
        if (Math.abs(n.y) > 0.7) b.t.push(x / tw, z / th); else b.t.push((Math.abs(n.x) > Math.abs(n.z) ? z : x) / tw, (y - foot) / th);
      }
    }
  };
  const quad = (mat, a, b, c, d) => add(mat, [...a, ...b, ...c, ...a, ...c, ...d]);

  /*
   * A wall's own axes: u along it (left to right as you face it), y up, d outward. o is u = 0 on the wall line, len its length.
   * ends says how the wall meets its neighbors: 1 wraps round the corner, 0 stops at the corner, -1 stops short behind the
   * neighbor's wrapped end, so no two faces share a plane.
   */
  const wallOf = (o, u, n, len, ends) => ({ o, u, n, len, ends, at: (a, y, d) => [o[0] + u[0] * a + n[0] * d, y, o[1] + u[1] * a + n[1] * d] });
  const edge = (F, u, d) => (u <= 1e-6 ? [T, 0, -d][F.ends[0] + 1] : u >= F.len - 1e-6 ? F.len + [-T, 0, d][F.ends[1] + 1] : u);
  // a box on a wall; its back is left out unless back is true
  const box = (mat, F, u0, u1, y0, y1, d0, d1, back = false) => {
    const p = F.at;
    quad(mat, p(u0, y0, d1), p(u1, y0, d1), p(u1, y1, d1), p(u0, y1, d1));
    quad(mat, p(u1, y0, d1), p(u1, y0, d0), p(u1, y1, d0), p(u1, y1, d1));
    quad(mat, p(u0, y0, d0), p(u0, y0, d1), p(u0, y1, d1), p(u0, y1, d0));
    quad(mat, p(u0, y1, d1), p(u1, y1, d1), p(u1, y1, d0), p(u0, y1, d0));
    if (y0 > 0.01) quad(mat, p(u0, y0, d0), p(u1, y0, d0), p(u1, y0, d1), p(u0, y0, d1));
    if (back) quad(mat, p(u1, y0, d0), p(u0, y0, d0), p(u0, y1, d0), p(u1, y1, d0));
  };
  // a box that runs to the wall's own ends, wrapping or stopping there
  const run = (mat, F, u0, u1, y0, y1, d0, d1, back) => box(mat, F, edge(F, u0, d1), edge(F, u1, d1), y0, y1, d0, d1, back);
  // an opening's outline: square, or with a curved head that rises above y1
  const hole = (u0, u1, y0, y1, rise = 0, seg = 12) => {
    const out = [[u0, y0], [u1, y0], [u1, y1]], c = (u0 + u1) / 2, h = (u1 - u0) / 2;
    if (rise) {
      const R = (h * h + rise * rise) / (2 * rise), cy = y1 + rise - R, a = Math.atan2(y1 - cy, h);
      for (let k = 1; k < seg; k++) { const q = a + (Math.PI - 2 * a) * k / seg; out.push([c + R * Math.cos(q), cy + R * Math.sin(q)]); }
    }
    out.push([u0, y1]); return out;
  };
  // a flat plate of any outline with holes: its face at d, its edges t deep
  const plate = (mat, F, outline, holes, d, t) => {
    const vec = (r) => r.map(([x, y]) => new THREE.Vector2(x, y));
    const all = [outline, ...holes], flat = all.flat(), pts = [];
    for (const f of THREE.ShapeUtils.triangulateShape(vec(outline), holes.map(vec))) {
      const [a, b, c] = f.map((i) => flat[i]), ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0;
      for (const q of ccw ? [a, b, c] : [a, c, b]) pts.push(...F.at(q[0], q[1], d));
    }
    add(mat, pts);
    if (t) for (const r of all) {
      let A = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; A += p[0] * q[1] - q[0] * p[1]; });
      const s = (A > 0) === (r === outline);
      r.forEach((p, i) => { const q = r[(i + 1) % r.length], [a, b] = s ? [p, q] : [q, p]; quad(mat, F.at(a[0], a[1], d - t), F.at(b[0], b[1], d - t), F.at(b[0], b[1], d), F.at(a[0], a[1], d)); });
    }
  };
  const rect = (u0, u1, y0, y1) => [[u0, y0], [u1, y0], [u1, y1], [u0, y1]];
  const wall = (mat, F, u0, u1, y0, y1, d, holes, t = T) => plate(mat, F, rect(edge(F, u0, d), edge(F, u1, d), y0, y1), holes, d, t);
  // a disc and a ring on a wall
  const disc = (mat, F, u, y, r, d0, d1, n = 16) => plate(mat, F, Array.from({ length: n }, (_, k) => [u + r * Math.cos(k * 2 * Math.PI / n), y + r * Math.sin(k * 2 * Math.PI / n)]), [], d1, d1 - d0);
  const arch = (mat, F, u, y, r0, r1, d0, d1, n = 14) => {
    const o = []; for (let k = 0; k <= n; k++) o.push([u + r1 * Math.cos(Math.PI * k / n), y + r1 * Math.sin(Math.PI * k / n)]);
    for (let k = n; k >= 0; k--) o.push([u + r0 * Math.cos(Math.PI * k / n), y + r0 * Math.sin(Math.PI * k / n)]);
    plate(mat, F, o, [], d1, d1 - d0);
  };
  /*
   * One window in an opening: glass behind, a green frame round n sashes and a rail across the middle. d is the glass. Some of
   * the panes show a pale blind over their top half, as in the photos.
   */
  const window_ = (F, u0, u1, y0, y1, d, n = 1, rise = 0, rail = true) => {
    const f = 0.09, g = 0.13, s = (u1 - u0) / n, ym = y0 + (y1 + rise - y0) * 0.5;
    plate("glass", F, hole(u0, u1, y0, y1, rise), [], d, 0);
    if (!rise || rise < 1) for (let k = 0; k < n; k++) if (rnd() < 0.72) plate("blind", F, rect(u0 + k * s + 0.03, u0 + (k + 1) * s - 0.03, ym - (rnd() < 0.3 ? 0.5 : 0), y1 - 0.02), [], d + 0.055, 0);
    box("frame", F, u0, u0 + f, y0, y1, d, d + g); box("frame", F, u1 - f, u1, y0, y1, d, d + g);
    box("frame", F, u0 + f, u1 - f, y0, y0 + f, d, d + g - 0.01);
    if (!rise) box("frame", F, u0 + f, u1 - f, y1 - f, y1, d, d + g - 0.01);
    else plate("frame", F, [...hole(u0, u1, y1, y1, rise).slice(2), ...hole(u0 + f, u1 - f, y1, y1, rise - f).slice(2).reverse()], [], d + g - 0.015, 0);
    for (let k = 1; k < n; k++) { const q = (k * s / ((u1 - u0) / 2)) - 1, top = y1 + (rise ? rise * (rise > 1 ? Math.sqrt(1 - q * q) : 1 - q * q) - 0.05 : -f); box("frame", F, u0 + k * s - 0.08, u0 + k * s + 0.08, y0 + f, top, d, d + g + 0.03); }
    if (rail) box("frame", F, u0 + f, u1 - f, ym - 0.035, ym + 0.035, d, d + g - 0.03);
  };

  // ======== the fronts ========
  const frontS = wallOf([0, 0], [1, 0], [0, 1], W, [1, 1]), frontE = wallOf([W, 0], [0, -1], [1, 0], D, [-1, 0]);
  const backN = wallOf([W, -D], [-1, 0], [0, -1], W, [-1, 1]), sideW = wallOf([0, -D], [0, 1], [-1, 0], D, [-1, -1]);
  // three medallions or blocks across, 1.48 m apart, as the triple windows are
  const three = (c, s = 1.48) => [c - s, c, c + s];

  const keystone = (F, c, y, d) => { plate("cotta", F, [[c - 0.16, y], [c + 0.16, y], [c + 0.25, y + 0.72], [c - 0.25, y + 0.72]], [], d + 0.3, 0.3); box("cotta", F, c - 0.29, c + 0.29, y + 0.6, y + 0.78, d, d + 0.36); };

  function bay(F, [u0, u1, kind, d]) {
    const c = F === frontS && kind === "corner" ? (u0 ? 52.0 : 3.4) : (u0 + u1) / 2, corner = kind === "corner", tower = kind === "tower";
    const G = d - 0.36;                                    // the glass line
    // ---- granite foot with basement windows, and the first floor's arch ----
    const hw = corner ? 0.6 : 1.45;
    wall("granite", F, u0, u1, 0, GRAN, d + 0.07, tower ? [hole(c - 1.72, c + 1.72, 0.02, GRAN - 0.001)].slice(1) : [hole(c - hw, c + hw, 0.22, 0.88)], T + 0.07);
    if (!tower) { window_(F, c - hw, c + hw, 0.22, 0.88, G, corner ? 1 : 3, 0, false); }
    if (tower) door(F, c, d);
    else {
      const r = corner ? 0.64 : 1.5, sp = corner ? 4.06 : 3.5, sill = 2.4;
      wall("base", F, u0, u1, GRAN - 0.03, B1 + 0.03, d, [hole(c - r, c + r, sill, sp, r, 16)]);
      arch("ring", F, c, sp, r - 0.02, r + (corner ? 0.3 : 0.45), d - 0.1, d + 0.05, 16);
      window_(F, c - r, c + r, sill, sp, G, corner ? 1 : 3, r);
      box("stone", F, c - r - 0.12, c + r + 0.12, sill - 0.3, sill + 0.02, G, d + 0.14);
      if (corner) for (const s of [-1, 1]) { box("cotta", F, c + s * 1.25 - 0.17, c + s * 1.25 + 0.17, 3.45, 4.3, d - 0.1, d + 0.1); box("carved", F, c + s * 1.25 - 0.1, c + s * 1.25 + 0.1, 3.6, 4.1, d, d + 0.16); }
      else { keystone(F, c, 4.92, d); for (const q of [-1.2, -0.4, 0.4, 1.2]) box("cotta", F, c + q - 0.09, c + q + 0.09, 1.88, 2.1, d - 0.1, d + 0.06); }
    }
    // ---- the belt over the first floor ----
    run("stone", F, u0, u1, B1, B1 + 0.27, -T, d + 0.12); run("stone", F, u0, u1, B1 + 0.27, B1T, -T, d + 0.3);
    // ---- floors 2 to 4 ----
    if (tower) {
      wall("brick", F, u0, u1, B1T - 0.03, B2 + 0.03, d, [hole(c - 2.05, c + 2.05, B1T + 0.02, 16.3, 0.45)]);
      const w = 0.48, P = d - 0.08, holes = [];
      for (const [y0, y1] of FL) for (const q of three(c, 1.24)) holes.push(rect(q - w, q + w, y0 + 0.1, y1));
      plate("stone", F, hole(c - 2.1, c + 2.1, B1T - 0.04, 16.32, 0.46), holes, P, 0.3);
      for (const [y0, y1] of FL) for (const q of three(c, 1.24)) window_(F, q - w, q + w, y0 + 0.1, y1, G, 1);
      for (const s of [-1, 1]) { box("cotta", F, c + s * 1.92 - 0.1, c + s * 1.92 + 0.1, B1T - 0.04, 16.2, P, d + 0.07); for (let k = 0; k < 24; k++) box("carved", F, c + s * 1.92 - 0.055, c + s * 1.92 + 0.055, 6.95 + k * 0.38, 7.17 + k * 0.38, d, d + 0.12); }
      for (const [y0, y1] of [[8.98, 9.22], [9.95, 10.2], [12.7, 12.95], [13.62, 13.86]]) box("brick", F, c - 1.7, c + 1.7, y0, y1, P, P + 0.05);
      box("cotta", F, c - 1.6, c + 1.6, 9.32, 9.85, P, P + 0.09);
      box("cotta", F, c - 0.42, c + 0.42, 12.78, 13.8, P, P + 0.12); disc("carved", F, c, 13.29, 0.34, P, P + 0.18);
      box("cotta", F, c - 0.14, c + 0.14, 16.5, 17.0, d, d + 0.3);
      for (const s of [-1, 1]) box("cotta", F, c + s * 1.98 - 0.13, c + s * 1.98 + 0.13, 16.6, 17.0, d, d + 0.25);
    } else if (corner) {
      wall("brick", F, u0, u1, B1T - 0.03, B2 + 0.03, d, [hole(c - 0.74, c + 0.74, B1T + 0.02, 16.1)]);
      plate("brickIn", F, rect(c - 0.8, c + 0.8, B1T - 0.04, 16.2), FL.map(([y0, y1]) => rect(c - 0.64, c + 0.64, y0, y1)), d - 0.18, 0.28);
      for (const [y0, y1] of FL) window_(F, c - 0.64, c + 0.64, y0, y1, d - 0.42, 1);
      for (const k of [1, 2]) box("stone", F, c - 0.72, c + 0.72, FL[k][0] - 0.28, FL[k][0] + 0.02, d - 0.4, d - 0.08);
      // the shallow curved hood on two blocks
      plate("stone", F, [...hole(c - 1.05, c + 1.05, 16.22, 16.22, 0.36).slice(2), ...hole(c - 1.05, c + 1.05, 16.02, 16.02, 0.3).slice(2).reverse()], [], d + 0.24, 0.24);
      for (const s of [-1, 1]) box("stone", F, c + s * 1.15 - 0.2, c + s * 1.15 + 0.2, 15.9, 16.3, d, d + 0.28);
    } else {
      wall("brick", F, u0, u1, B1T - 0.03, B2 + 0.03, d, [hole(c - 1.92, c + 1.92, B1T + 0.02, 15.98, 0.55)]);
      plate("brickIn", F, hole(c - 1.97, c + 1.97, B1T - 0.04, 15.99, 0.58), FL.map(([y0, y1], k) => hole(c - 1.7, c + 1.7, y0, y1 - (k === 2 ? 0.1 : 0), k === 2 ? 0.42 : 0)), d - 0.27, 0.2);
      FL.forEach(([y0, y1], k) => window_(F, c - 1.7, c + 1.7, y0, y1 - (k === 2 ? 0.1 : 0), d - 0.46, 3, k === 2 ? 0.42 : 0));
      for (const k of [1, 2]) { box("stone", F, c - 1.8, c + 1.8, FL[k][0] - 0.28, FL[k][0] + 0.02, d - 0.44, d - 0.14); box("ring", F, c - 1.7, c + 1.7, FL[k - 1][1] - 0.02, FL[k - 1][1] + 0.24, d - 0.44, d - 0.21); box("ring", F, c - 1.9, c + 1.9, FL[k][0] - 0.75, FL[k][0] - 0.68, d - 0.35, d - 0.21); }
      for (const q of three(c, 1.35)) box("stone", F, q - 0.13, q + 0.13, 16.78, B2, d, d + 0.22);
    }
    // ---- the cornice under the fifth floor ----
    run("stone", F, u0, u1, B2, B2 + 0.24, -T, d + 0.14); run("stone", F, u0, u1, B2 + 0.24, B2T, -T, d + 0.42);
    // ---- the fifth floor ----
    const w5 = corner ? 0.62 : 0.48, at = corner ? [c] : three(c, tower ? 1.24 : 1.48);
    wall("brick", F, u0, u1, B2T - 0.03, B3 + 0.03, d, tower ? [rect(c - 2.05, c + 2.05, B2T + 0.02, 20.3)] : at.map((q) => rect(q - w5, q + w5, F5[0], F5[1])));
    if (tower) plate("stone", F, rect(c - 2.1, c + 2.1, B2T - 0.04, 20.32), at.map((q) => rect(q - w5, q + w5, F5[0] + 0.06, F5[1])), d - 0.08, 0.3);
    for (const q of at) window_(F, q - w5, q + w5, F5[0] + (tower ? 0.06 : 0), F5[1], G, 1);
    if (!tower) for (const q of corner ? [c - 0.8, c + 0.8] : [c - 2.12, c - 0.74, c + 0.74, c + 2.12]) box("stone", F, q - 0.19, q + 0.19, 19.95, B3, d - 0.1, d + 0.1);
    if (corner) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const x = c + s * 1.75 + (i - 1) * 0.42, y = 17.95 + j * 0.37; box("waffle", F, x - 0.15, x + 0.15, y, y + 0.27, d - 0.05, d + 0.07); }
    // ---- the belt, the brick parapet with two raised courses, and its stone coping ----
    run("stone", F, u0, u1, B3, B3T, -T, d + 0.14);
    run("brick", F, u0, u1, B3T, PAR, -T, d, true);
    for (const y of [20.95, 21.6]) run("ring", F, u0, u1, y, y + 0.09, d - 0.1, d + 0.06);
    for (const [a, b] of corner ? [[u0, c - 1.4], [c + 1.4, u1]] : [[u0, u1]]) run("stone", F, a, b, PAR, COP, -T, d + 0.08, true);
    // the corner bays' parapet steps up over the window, with a low curved top
    if (corner) {
      const up = hole(c - 1.4, c + 1.4, PAR - 0.02, 22.72, 0.2, 8);
      plate("brick", F, up, [], d - 0.01, T + d - 0.02); plate("brick", { ...F, at: (a, y, q) => F.at(2 * c - a, y, -2 * T - q + 0.01) }, up, [], -T, 0);
      plate("stone", F, [...hole(c - 1.5, c + 1.5, 22.86, 22.86, 0.2, 8).slice(2), ...hole(c - 1.5, c + 1.5, 22.7, 22.7, 0.2, 8).slice(2).reverse()], [], d + 0.1, T + d + 0.05);
      for (const s of [-1, 1]) box("stone", F, c + s * 1.6 - 0.2, c + s * 1.6 + 0.2, COP - 0.02, 22.62, -T + 0.03, d + 0.05, true);
    }
  }

  // the entrance: a limestone arch on columns, wood doors, plain colored terra cotta in the arch (no lettering, no pictures)
  function door(F, c, d) {
    wall("base", F, 30.25, c - 1.7, GRAN - 0.03, B1 + 0.03, d, []); wall("base", F, c + 1.7, 37.15, GRAN - 0.03, B1 + 0.03, d, []);
    plate("base", F, [[c - 1.7, 3.36], ...Array.from({ length: 15 }, (_, k) => [c - 1.7 * Math.cos(Math.PI * k / 14), 3.36 + 1.7 * Math.sin(Math.PI * k / 14)]).slice(1, 14), [c + 1.7, 3.36], [c + 1.7, B1 + 0.03], [c - 1.7, B1 + 0.03]].reverse(), [], d, T);
    arch("ring", F, c, 3.39, 1.76, 2.2, d - 0.1, d + 0.055, 16);
    arch("cotta", F, c, 3.36, 1.12, 1.8, d - 0.4, d + 0.14, 18); arch("stone", F, c, 3.39, 1.52, 1.66, d, d + 0.21, 18);
    for (let k = 1; k < 10; k++) { const a = Math.PI * k / 10; disc("carved", F, c + 1.32 * Math.cos(a), 3.36 + 1.32 * Math.sin(a), 0.085, d, d + 0.2, 8); }
    arch("carved", F, c, 3.33, 0.94, 1.14, d - 0.4, d - 0.05, 16);
    plate("cotta", F, hole(c - 1.0, c + 1.0, 3.3, 3.36, 1.0), [], d - 0.24, 0);
    for (const s of [-1, 1]) box("green", F, c + s * 0.5 - 0.13, c + s * 0.5 + 0.13, 3.5, 4.05, d - 0.3, d - 0.17);
    disc("carved", F, c, 3.82, 0.44, d - 0.3, d - 0.12); disc("globe", F, c, 3.82, 0.33, d - 0.3, d - 0.06);
    box("cotta", F, c - 1.75, c + 1.75, 3.04, 3.36, d - 0.4, d + 0.17); for (const s of [-1, 1]) box("cotta", F, c + s * 2.0 - 0.3, c + s * 2.0 + 0.3, 3.06, 3.3, d, d + 0.12);
    for (const s of [-1, 1]) { box("cotta", F, c + s * 1.4 - 0.35, c + s * 1.4 + 0.35, 0, 3.04, d - 0.4, d + 0.1); box("carved", F, c + s * 1.4 - 0.13, c + s * 1.4 + 0.13, 0.35, 2.75, d, d + 0.17); post("cotta", F.at(c + s * 1.4, 0, d + 0.22), 0.13, 0.3, 2.8, 10); for (const [y0, y1] of [[0, 0.3], [2.78, 3.04]]) box("cotta", F, c + s * 1.4 - 0.21, c + s * 1.4 + 0.21, y0, y1, d, d + 0.42); }
    // doors and transom
    plate("glass", F, rect(c - 1.06, c + 1.06, 0.04, 3.05), [], d - 0.36, 0);
    for (const q of [-1.0, 0, 1.0]) box("wood", F, c + q - 0.11, c + q + 0.11, 0.04, 2.35, d - 0.38, d - 0.24);
    for (const [y0, y1] of [[0.04, 0.4], [2.18, 2.42], [2.94, 3.05]]) box("wood", F, c - 1.06, c + 1.06, y0, y1, d - 0.38, d - 0.26);
    keystone(F, c, 5.12, d);
    for (const s of [-1, 1]) { box("dark", F, c + s * 2.75 - 0.05, c + s * 2.75 + 0.05, 2.7, 3.2, d - 0.1, d + 0.38); ball("globe", F.at(c + s * 2.75, 3.42, d + 0.33), 0.24, 0.26, 8); }
  }

  // ---- round things: a post, a ball ----
  function post(mat, [x, , z], r, y0, y1, n = 8, r2 = r) {
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n, p = (q, R, y) => [x + R * Math.cos(q), y, z - R * Math.sin(q)];
      quad(mat, p(a, r, y0), p(b, r, y0), p(b, r2, y1), p(a, r2, y1)); if (r2) add(mat, [...p(a, r2, y1), ...p(b, r2, y1), x, y1, z]);
    }
  }
  function ball(mat, [x, y, z], r, ry, n = 7) {
    const m = 5, p = (i, k) => { const t = Math.PI * i / m, a = 2 * Math.PI * k / n; return [x + r * Math.sin(t) * Math.cos(a), y - ry * Math.cos(t), z - r * Math.sin(t) * Math.sin(a)]; };
    for (let i = 0; i < m; i++) for (let k = 0; k < n; k++) quad(mat, p(i, k), p(i, k + 1), p(i + 1, k + 1), p(i + 1, k));
  }
  // a box from its corners in the block's own axes
  const FLOOR = wallOf([0, 0], [1, 0], [0, 1], W, [0, 0]);
  const block = (mat, x0, x1, z0, z1, y0, y1) => box(mat, FLOOR, x0, x1, y0, y1, z0, z1, true);

  for (const b of SOUTH) bay(frontS, b);
  for (const b of EAST) bay(frontE, b);

  // ---- the west wall: its south bay shows; the rest stands behind the link and the Marriott ----
  bay(sideW, [D - 6.6, D, "corner", 0.12]);
  wall("brick", sideW, 0, D - 6.6, 0, PAR, -0.06, [], T - 0.06); run("stone", sideW, 0, D - 6.6, PAR, COP, -T, -0.05, true);
  box("brick", sideW, T, D - 6.6, ROOF, PAR, -T - 0.01, -T + 0.02, true);
  // ---- the north wall, rebuilt after the additions came down: plain brick and the same rhythm of windows (assumed) ----
  {
    const N = backN, cs = [3.4, 9.7, 15.6, 21.7, 27.7, 33.8, 39.8, 45.7, 52.0], rows = [[2.4, 4.7], ...FL, F5];
    const holes = cs.flatMap((c, i) => rows.map(([y0, y1]) => rect(c - (i % 8 ? 1.7 : 0.64), c + (i % 8 ? 1.7 : 0.64), y0, y1)));
    wall("brick", N, 0, W, GRAN, PAR, -0.06, holes, T - 0.06); wall("granite", N, 0, W, 0, GRAN, 0, [], T);
    cs.forEach((c, i) => rows.forEach(([y0, y1]) => { const h = i % 8 ? 1.7 : 0.64; window_(N, c - h, c + h, y0, y1, -0.42, i % 8 ? 3 : 1); box("stone", N, c - h - 0.08, c + h + 0.08, y0 - 0.24, y0 + 0.02, -0.4, 0.05); }));
    run("stone", N, 0, W, PAR, COP, -T, 0, true); box("brick", N, T, W - 0.1, ROOF, PAR, -T - 0.01, -T + 0.02, true);
  }

  // ======== the metal-clad link to the hotel, with a dark joint against the old wall ========
  block("panel", -4.34, -1.35, -19.2, -7.3, 0, 22.85); block("dark", -1.35, -0.05, -18.9, -7.75, 0, 22.45);
  block("roof", -4.2, -1.5, -19.05, -7.45, 22.8, 22.9);
  for (let k = 0; k < 40; k++) block("unitD", -1.3, -0.1, -7.8, -7.7, 0.5 + k * 0.54, 0.62 + k * 0.54);
  block("pale", -3.9, -2.1, -7.35, -7.24, 0.05, 2.3); block("unitD", -3.03, -2.97, -7.35, -7.2, 0.07, 2.27);

  // ======== the tower ========
  const TX = 30.25, TW = 6.9, tz = 0.3;                    // its front is the entrance bay's own plane
  const sides = [wallOf([TX, tz], [1, 0], [0, 1], TW, [1, 1]), wallOf([TX + TW, tz], [0, -1], [1, 0], TW, [-1, -1]),
    wallOf([TX + TW, tz - TW], [-1, 0], [0, -1], TW, [1, 1]), wallOf([TX, tz - TW], [0, 1], [-1, 0], TW, [-1, -1])];
  sides.forEach((F, i) => {
    const c = TW / 2, y0 = i ? ROOF : COP, p = 0.1;        // p: how far the corner piers stand out
    wall("brick", F, 0, TW, y0, TCOP, 0, [rect(c - 2.0, c + 2.0, 24.13, 29.75)]);
    for (const [a, b] of [[0, 1.42], [TW - 1.42, TW]]) {
      run("brick", F, a, b, y0, TCOP, -T, p);
      run("stone", F, a, b, 24.1, 24.5, -T, p + 0.09); run("stone", F, a, b, 28.1, 28.45, -T, p + 0.09);
    }
    // the limestone panel: three tall openings (glass in the middle, brick beside it) under three medallions
    const slots = three(c, 1.24).map((q) => rect(q - 0.46, q + 0.46, 25.5, 27.95));
    plate("stone", F, rect(c - 2.05, c + 2.05, 24.1, 29.8), slots, 0.07, 0.3);
    three(c, 1.24).forEach((q, k) => {
      if (k === 1) { plate("blind", F, slots[1], [], -0.2, 0); for (const s of [-1, 1]) box("frame", F, q + s * 0.41 - 0.05, q + s * 0.41 + 0.05, 25.5, 27.95, -0.2, -0.05); box("frame", F, q - 0.36, q + 0.36, 25.5, 25.62, -0.2, -0.06); }
      else plate("ring", F, slots[k], [], -0.14, 0);
      box("carved", F, q - 0.4, q + 0.4, 28.55, 29.35, 0, 0.12); disc("cotta", F, q, 28.95, 0.36, 0.05, 0.2, 12); disc("carved", F, q, 28.95, 0.22, 0.05, 0.25, 10);
      box("carved", F, q - 0.46, q + 0.46, 24.62, 24.72, 0, 0.115); box("carved", F, q - 0.46, q + 0.46, 25.1, 25.18, 0, 0.115);
    });
    for (const q of [-1.86, -0.62, 0.62, 1.86]) { box("stone", F, c + q - 0.15, c + q + 0.15, 24.5, 27.95, 0, 0.13); box("cotta", F, c + q - 0.12, c + q + 0.12, 23.8, 24.1, 0, 0.16); }
    if (!i) for (const q of three(c, 1.24)) for (let j = 0; j < 6; j++) for (let k = 0; k < 2; k++) box("waffle", F, q - 0.3 + k * 0.32 + (j % 2) * 0.1, q - 0.1 + k * 0.32 + (j % 2) * 0.1, 22.65 + j * 0.18, 22.77 + j * 0.18, 0, 0.055);
    // coping, and the big medallion under its gabled cap
    run("stone", F, 0, TW, TCOP, TTOP, -T, p + 0.1, true);
    for (const s of [-1, 1]) box("cotta", F, c + s * 0.65 - 0.15, c + s * 0.65 + 0.15, 30.27, 30.57, 0, 0.09);
    plate("stone", F, [[c - 1.32, TCOP - 0.04], [c + 1.32, TCOP - 0.04], [c + 1.32, 33.2], [c + 0.52, 33.66], [c - 0.52, 33.66], [c - 1.32, 33.2]], [], 0.27, 0.5);
    plate("cotta", F, [[c - 0.8, 31.1], [c + 0.8, 31.1], [c + 0.8, 32.85], [c + 0.4, 33.25], [c - 0.4, 33.25], [c - 0.8, 32.85]], [], 0.35, 0.36);
    box("stone", F, c - 0.84, c + 0.84, 30.95, 31.25, 0, 0.42);
    disc("carved", F, c, 32.12, 0.6, 0.3, 0.41, 18); for (let k = 0; k < 12; k++) disc("stone", F, c + 0.48 * Math.cos(k * Math.PI / 6), 32.12 + 0.48 * Math.sin(k * Math.PI / 6), 0.115, 0.3, 0.48, 7);
    box("stone", F, c - 0.07, c + 0.07, 31.82, 32.4, 0.3, 0.5); for (const s of [-1, 1]) box("stone", F, c + s * 0.18 - 0.09, c + s * 0.18 + 0.09, 31.9, 32.2, 0.3, 0.46);
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) box("carved", F, c + s * 0.72 - 0.07, c + s * 0.72 + 0.07, 31.4 + k * 0.24, 31.56 + k * 0.24, 0.3, 0.44);
  });
  /*
   * The eight-sided top: a square with its corners cut, brick, a limestone band, a copper gutter that leans out, and a hipped
   * copper roof with standing seams. ring() gives the plan at half-width h with corners cut by k.
   */
  const ox = TX + TW / 2, oz = tz - TW / 2;
  const ring = (h, k, y) => [[h, k - h], [h, h - k], [h - k, h], [k - h, h], [-h, h - k], [-h, k - h], [k - h, -h], [h - k, -h]].map(([a, b]) => [ox + a, y, oz + b]);
  const skirt = (mat, a, b) => a.forEach((p, i) => { const j = (i + 1) % 8; quad(mat, a[j], p, b[i], b[j]); });
  const flat = (mat, r) => { for (let i = 1; i < 7; i++) add(mat, [...r[0], ...r[i + 1], ...r[i]]); };
  skirt("brick", ring(3.06, 1.1, 32.1), ring(3.06, 1.1, 33.7)); skirt("stone", ring(3.14, 1.13, 33.62), ring(3.14, 1.13, 34.02));
  flat("stone", ring(3.14, 1.13, 34.02).slice().reverse()); flat("stone", ring(3.14, 1.13, 33.62));
  skirt("copperD", ring(3.2, 1.15, 33.98), ring(3.4, 1.22, 34.58)); flat("copperD", ring(3.2, 1.15, 33.98));
  skirt("copper", ring(3.4, 1.22, 34.58), ring(3.24, 1.17, 34.64));
  const eave = ring(3.24, 1.17, 34.64), peak = ring(0.42, 0.15, 36.72); skirt("copper", eave, peak);
  block("roof", TX + 0.3, TX + TW - 0.3, tz - TW + 0.3, tz - 0.3, 32.1, 32.24);
  {
    // a standing seam: a small three-sided rib from p to q, raised off the roof
    const rib = (p, q, w = 0.035, h = 0.07) => { const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.hypot(dx, dz) || 1, sx = -dz / l * w, sz = dx / l * w; const a = [p[0] - sx, p[1], p[2] - sz], b = [p[0] + sx, p[1], p[2] + sz], t = [p[0], p[1] + h, p[2]], a2 = [q[0] - sx, q[1], q[2] - sz], b2 = [q[0] + sx, q[1], q[2] + sz], t2 = [q[0], q[1] + h, q[2]]; quad("copperD", a, t, t2, a2); quad("copperD", a, a2, t2, t); quad("copperD", b, b2, t2, t); quad("copperD", b, t, t2, b2); };
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    eave.forEach((p, i) => { const j = (i + 1) % 8, n = Math.hypot(eave[j][0] - p[0], eave[j][2] - p[2]) > 2.5 ? 7 : 3; rib(p, peak[i], 0.05, 0.09); for (let k = 1; k < n; k++) rib(mix(p, eave[j], k / n), mix(mix(p, eave[j], k / n), mix(peak[i], peak[j], k / n), 0.97)); });
  }
  skirt("copperD", ring(0.5, 0.18, 36.66), ring(0.5, 0.18, 36.86)); skirt("copper", ring(0.62, 0.22, 36.86), ring(0.1, 0.03, 37.1)); flat("copperD", ring(0.62, 0.22, 36.86));
  post("copperD", [ox, 0, oz], 0.03, 37.05, 37.9, 5);

  // ======== the roof ========
  block("roof", 0.3, W - 0.3, -D + 0.3, -0.3, ROOF - 0.3, ROOF);
  // brick penthouses: behind the tower, and the stair and chimney in the north-west corner
  const house = (x0, x1, z0, z1, top) => { block("brick", x0, x1, z0, z1, ROOF, top); block("stone", x0 - 0.06, x1 + 0.06, z0 - 0.06, z0 + 0.32, top - 0.02, top + 0.16); block("stone", x0 - 0.06, x1 + 0.06, z1 - 0.32, z1 + 0.06, top - 0.02, top + 0.16); block("stone", x0 - 0.06, x0 + 0.32, z0 + 0.32, z1 - 0.32, top - 0.02, top + 0.16); block("stone", x1 - 0.32, x1 + 0.06, z0 + 0.32, z1 - 0.32, top - 0.02, top + 0.16); block("roof", x0 + 0.32, x1 - 0.32, z0 + 0.32, z1 - 0.32, top - 0.02, top + 0.05); };
  house(30.4, 36.95, -13.8, -6.75, 24.5); house(5.7, 12.2, -30.7, -23.6, 25.9);
  block("brick", 5.95, 7.6, -28.6, -26.6, 25.9, 27.6); block("stone", 5.85, 7.7, -28.7, -26.5, 27.6, 27.8); block("dark", 6.2, 7.35, -28.35, -26.85, 27.8, 27.86);
  block("dark", 12.2, 12.26, -25.6, -24.5, ROOF, 23.7); block("dark", 36.95, 37.0, -11.4, -10.3, ROOF, 23.7);
  // rooftop units, their joints, fans and curbs: x, z, height off the aerial
  const unit = (x0, x1, z0, z1, h, mat, along) => {
    block("unitD", x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, ROOF, ROOF + 0.45); block(mat, x0, x1, z0, z1, ROOF + 0.45, ROOF + h);
    const n = Math.round((along ? x1 - x0 : z1 - z0) / 2.1);
    for (let k = 1; k < n; k++) along ? block("unitD", x0 + (x1 - x0) * k / n - 0.03, x0 + (x1 - x0) * k / n + 0.03, z0 - 0.03, z1 + 0.03, ROOF + 0.5, ROOF + h + 0.05) : block("unitD", x0 - 0.03, x1 + 0.03, z0 + (z1 - z0) * k / n - 0.03, z0 + (z1 - z0) * k / n + 0.03, ROOF + 0.5, ROOF + h + 0.05);
    for (let k = 0; k < n; k += 2) { const t = (k + 0.5) / n; post("unitD", along ? [x0 + (x1 - x0) * t, 0, (z0 + z1) / 2] : [(x0 + x1) / 2, 0, z0 + (z1 - z0) * t], 0.55, ROOF + h - 0.02, ROOF + h + 0.16, 12); }
    // louvers on the long sides
    for (let j = 0; j < 4; j++) along ? (block("unitD", x0 + 0.4, x0 + (x1 - x0) * 0.4, z1 - 0.02, z1 + 0.05, ROOF + 0.9 + j * 0.3, ROOF + 1.02 + j * 0.3)) : block("unitD", x1 - 0.02, x1 + 0.05, z0 + 0.4, z0 + (z1 - z0) * 0.4, ROOF + 0.9 + j * 0.3, ROOF + 1.02 + j * 0.3);
  };
  unit(14.8, 23.2, -29.3, -26.1, 2.9, "unit", true); unit(32.4, 41, -28.9, -25.6, 2.9, "unit", true); unit(20.9, 24, -22.9, -13.7, 2.3, "unit", false);
  unit(38.6, 44.2, -17.5, -14.3, 2.3, "pale", true); block("unitD", 44.35, 47.1, -17.3, -14.5, ROOF, ROOF + 1.5); for (let k = 0; k < 5; k++) block("pale", 44.45 + k * 0.54, 44.75 + k * 0.54, -17.2, -14.6, ROOF + 1.45, ROOF + 1.62);
  block("unit", 45.3, 48.1, -30.5, -28.6, ROOF, ROOF + 1.3); block("pale", 45.2, 48.2, -30.55, -28.5, ROOF + 1.3, ROOF + 1.4);
  // walkway pads
  for (const [x0, x1, z0, z1] of [[26.6, 42.2, -24.8, -23.9], [13.2, 19.8, -24.5, -23.8], [12.9, 13.5, -29.5, -25], [6.2, 18, -22.7, -22.1], [24.9, 25.8, -23, -13.8], [37, 37.8, -23.6, -19], [37.6, 42.7, -13.6, -12.8], [42.5, 43.3, -30.2, -24.2]]) block("paver", x0, x1, z0, z1, ROOF, ROOF + 0.06);
  // round exhausts, pipe vents in pairs, small pipes and hatches
  for (const [x, z] of [[31.6, -23.1], [24.8, -20.3], [26.2, -12.3]]) { post("pale", [x, 0, z], 0.32, ROOF, ROOF + 1.0, 10); post("unitD", [x, 0, z], 0.5, ROOF + 1.0, ROOF + 1.22, 10, 0.3); }
  for (const [x, z] of [[14.4, -22], [15.7, -22], [40.8, -23.1], [42.7, -23.1], [15, -7.2], [16.2, -7.2], [45.4, -8], [46.6, -8], [3.5, -18.6], [2.9, -14.6]]) post("unitD", [x, 0, z], 0.11, ROOF, ROOF + 0.6, 6);
  for (const [x, z] of [[10, -21.2], [9.2, -18.6], [9.2, -16.2], [15.1, -15.6]]) block("pale", x, x + 1, z - 0.9, z, ROOF, ROOF + 0.35);
  block("pale", 4, 5.2, -5.9, -4.7, ROOF, ROOF + 0.5); block("dark", 4.1, 5.1, -5.8, -4.8, ROOF + 0.5, ROOF + 0.56);

  // ======== the planting beds along Cermak Rd ========
  for (const [x0, x1, tree] of [[0.3, 6.1, 1], [25.0, 30.6, 1], [37.8, 43.4, 1], [50.2, 55.2, 1]]) {
    block("curb", x0, x1, 0.45, 2.25, 0, 0.16); block("soil", x0 + 0.15, x1 - 0.15, 0.6, 2.1, 0.1, 0.22);
    for (let k = 0; k < 7; k++) ball(k % 2 ? "leaf" : "leafB", [x0 + 0.6 + k * (x1 - x0 - 1.2) / 6, 0.4 + rnd() * 0.1, 1.35 + (rnd() - 0.5) * 0.6], 0.36 + rnd() * 0.12, 0.38);
    if (tree) { const x = x0 + 3.6; post("wood", [x, 0, 1.4], 0.06, 0.2, 1.6, 5); for (const [a, b, y, r] of [[0, 0, 2.5, 0.8], [0.4, 0.1, 2.0, 0.6], [-0.4, -0.1, 2.1, 0.6], [0.1, 0, 3.1, 0.5]]) ball("leaf", [x + a, y, 1.4 + b], r, r * 1.05); }
  }

  // ======== one mesh a material, turned to the street and moved to the site ========
  const group = new THREE.Group(); group.name = "american-book-company";
  const [cx, cz] = centreAt(origin), put = (p, move) => { for (let i = 0; i < p.length; i += 3) { const x = p[i], z = p[i + 2]; p[i] = AX[0] * x - AX[1] * z + (move ? SW[0] + cx : 0); p[i + 2] = AX[1] * x + AX[0] * z + (move ? SW[1] + cz : 0); } };
  for (const [name, b] of Object.entries(bin)) {
    const [color, roughness, metalness = 0, map = null] = LOOK[name]; put(b.p, true); put(b.n, false);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ name, color, roughness, metalness, map })); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
