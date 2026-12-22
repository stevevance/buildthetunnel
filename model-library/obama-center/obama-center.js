// The Obama Presidential Center, in Jackson Park between Stony Island Ave and the West Lagoon just south of the Midway
// Plaisance (opened 2026), for the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers/assets/cab-ride.js), as a
// shareable module like ballys-resort.js. The 59th St Metra station, where the film opens, is 300 m to the north-west.
//
// Where the numbers come from:
//   - Footprints and positions: OpenStreetMap, November 2026, through the Chicago Cityscape CLI (the Museum, way 1434240394;
//     the Forum 1434240395; the Library 1531754627 and its roof garden 1528631087; the Nancy Pelosi Garden Pavilion
//     1510607941; Home Court 1463249421 and its Main Court 1531768697; the Woman's Garden 1530944181; the Great Lawn
//     1510670285; the plaza is the gap OSM leaves between the Museum, the Forum, the Library and the street).
//   - Heights: Planned Development 1409 as revised February 10, 2021 (sheets PD-07.1 to 07.8): the Museum 219 ft to its roof, the
//     Forum 22 ft, the Library 36 ft, the Program, Athletic and Activity Center ("Home Court") 50 ft at most.
//   - The Museum's form (rebuilt 2026-12-22): scaled off the PD's four elevations (0.25 ft to a pixel) and checked by fitting the
//     camera of five photographs to its corners (refs/fit_photos.py: the two best agree to 3 and 5 pixels in 1500): 118 ft square
//     at the crease 84 ft up, leaning in 3.4 m to the roof and 1 m to the ground; the facet and wall across the south-west corner;
//     the small north-west facet; the cut and ledge at the south-east; the square notch at the north-east (its rim 44.6 m up, from
//     the photographs: the drawings have it at 46 m); every opening. Panels share corner points, so faces are flat and edges close.
//   - The letter screen ("Words of Hope", Pentagram with Tod Williams Billie Tsien): the words are the Foundation's, in the 19 lines
//     the photographs show; about 84 ft tall and 63-70 ft wide on each face, a foot deep. Each capital is drawn here from a few
//     strokes stretched to fill its line (not a font), standing in front of a dark recess.
//   - The stone: figured grey granite in courses of 2.845 m (9 ft 4 in, ASCE), painted here from a seed. The ribs up the
//     south-east side are real wedges, one row to a course.
//   - The plaza: features and rough places from the photographs (from the tower's top and from the ground), give or take a few metres.
//   Assumed: how deep the openings are set (0.7-1.9 m), the roof's plant boxes and hatch path, the interior behind the letters, the
//   exact places of planters, trees, tables, benches, lamp posts, low walls, the beds west and north of the tower, the stair and
//   bank beside the Library, the berm's outline and slope beyond the tower (its 7 m height at the east face is on the drawings). The sunken
//   courtyards are left out: the glass there stops at the plaza's level. The low buildings and Home Court keep their earlier, simpler
//   shapes (glass walls, roof slabs, the 2.5 m terrace, a 15 m gymnasium box and an 8 m wing).
//   Their planted roofs' paths, terraces and beds follow the look of the photographs, not a survey. About 59,000 triangles, 24 materials. Reference images: model-library/obama-center/obama-center.md
//
//   import * as THREE from "three";
//   import { buildObamaCenter } from "./obama-center.js";
//   scene.add(buildObamaCenter({ THREE }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass your own origin, or { origin: OBAMA_CENTRE } to have the Museum tower at about (0, 0, 0). It needs a
// browser (or another DOM with <canvas>): the granite, the art glass, the paving, the soil and the leaves are painted on canvas textures.

export const OBAMA_CENTRE = [-87.585879, 41.786262];                 // the Museum tower
const FILM_ORIGIN = [-87.620063, 41.863968];

// The campus, for clearing OpenStreetMap's buildings off it (the film's city files have the Museum 32 m tall from its "9
// levels", and the Forum, the Library and Home Court as 6 m boxes): Stony Island Ave to the lagoon, the Midway to Hayes Dr,
// stepping round the old comfort station at the south-east, which stays.
export const OBAMA_SITE = [[-87.58635, 41.78760], [-87.58450, 41.78760], [-87.58450, 41.78310], [-87.58530, 41.78310],
  [-87.58530, 41.78270], [-87.58635, 41.78270]];
export function obamaSite(origin = FILM_ORIGIN) {                   // the same as a closed ring of local metres [x, z, ...]
  const L = localiser(origin), q = OBAMA_SITE.flatMap(([lon, lat]) => L(lon, lat));
  return [...q, q[0], q[1]];
}
// The same site as a list of rings, the form Chicago Cityscape's development map takes (its "replaces" option)
export function obamaSiteRings(origin = FILM_ORIGIN) { return [obamaSite(origin)]; }
// The names the Development Map's checks look for: the campus as [west, south, east, north], and the rings again
export const OBAMA_BBOX = [-87.5868, 41.7823, -87.584, 41.788];
export function obamaBuildingFootprints(origin = FILM_ORIGIN) { return obamaSiteRings(origin); }
const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};

// The words on the tower, as the 19 lines run: each starts on the west face and carries on round the corner onto the south
// face (no spaces: the letters are joined by ligatures).
const WORDS = [["YOUAREAMERICA", "UNCONSTRAIN"], ["EDBYHABITAND", "CONVENTION"], ["UNENCUMBERED", "BYWHATISRE"],
  ["ADYTOSEIZEW", "HATOUGHTTO"], ["BEFOREVERYW", "HEREINTHIS"], ["COUNTRYTHERE", "AREFIRSTSTEPS"], ["TOBETAKENTHE", "REISNEWGROU"],
  ["NDTOCOVERTHE", "REAREMORE"], ["BRIDGESTOBECR", "OSSEDAMERICA"], ["ISNOTTHEPROJ", "ECTOFANYONE"], ["PERSONTHESING", "LEMOSTPOWER"],
  ["FULWORDINOU", "RDEMOCRACY"], ["ISTHEWORDWE", "WETHEPEOPLE"], ["WESHALLOVERCO", "MEYESWECAN"], ["THATWORDISOW", "NEDBYNOONE"],
  ["ITBELONGSTO", "EVERYONEOH"], ["WHATAGLORIOU", "STASKWEARE"], ["GIVENTOCONTI", "NUALLYTRYTO"], ["IMPROVETHISGREAT", "NATIONOFOURS"]];

// res: texture pixels per drawing unit (the film uses 2 at 4K)
export function buildObamaCenter({ THREE, origin = FILM_ORIGIN, res = 1 }) {
  const group = new THREE.Group();
  group.name = "obama-center";
  const L = localiser(origin);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const canvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w * res; cv.height = h * res; const c = cv.getContext("2d"); c.scale(res, res); return [cv, c]; };
  const texture = (cv, repeat = true) => {
    const t = new THREE.CanvasTexture(cv);
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };
  const lit = () => 1;                                             // (the low buildings take the scene's light now, like the tower)

  // the granite: figured grey stone in panels one course tall, painted over w x h metres starting at seed s
  const granite = (c, w, h, s, course = 2.85) => {
    c.fillStyle = "#a6aaad"; c.fillRect(0, 0, w, h);
    let k = s;
    for (let y = 0; y < h; y += course) {                           // a course of panels of uneven widths, each its own shade
      for (let x = 0, i = 0; x < w; i++) {
        const pw = 0.9 + 0.6 * hash(k + i * 0.37), g = 160 + Math.round(22 * hash(k + i * 0.71));
        c.fillStyle = `rgb(${g},${g + 3},${g + 6})`; c.fillRect(x, y, pw + 0.02, course + 0.02);
        x += pw;
      }
      k += 3.1;
    }
    for (let i = 0; i < w * h * 0.9; i++) {                          // the veining: short diagonal streaks, light and dark
      const x = w * hash(s + i * 0.13), y = h * hash(s + i * 0.29), a = -0.5 + 1.0 * hash(s + i * 0.47), len = 0.4 + 1.6 * hash(s + i * 0.59);
      c.strokeStyle = hash(s + i * 0.83) < 0.6 ? "rgba(224,227,229,0.55)" : "rgba(110,115,120,0.45)";
      c.lineWidth = 0.05 + 0.12 * hash(s + i * 0.91);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * len, y - Math.sin(a) * len * 1.6); c.stroke();
    }
    c.fillStyle = "rgba(70,74,78,0.35)";
    for (let y = course; y < h; y += course) c.fillRect(0, y - 0.02, w, 0.04);   // the joints between courses
  };
  // the tiled facades: one tile covers TILE.w x TILE.h metres
  const TILE = { stone: [4, 2.85], glass: [16, 4], concrete: [4, 4], metal: [4, 15], masonry: [4, 4], soffit: [4, 4], roof: [8, 8] };
  const PAINT = {
    stone: (c) => granite(c, 4, 2.85, 7.3),
    glass: (c) => {                                                 // calm blue-grey glass with a soft painted sky, like the tower's, behind bronze mullions
      const f = (x, k, p) => Math.sin(x / 16 * 2 * Math.PI * k + p);
      for (let x = 0; x < 16; x += 0.25) for (let y = 0; y < 4; y += 0.25) {
        const t = Math.min(1, Math.max(0, 0.42 + 0.2 * f(x, 1, y * 0.5) + 0.16 * f(x, 3, 1.7 - y * 0.8) + 0.12 * (1 - y / 4))), m = (a, b) => Math.round(a + (b - a) * t);
        c.fillStyle = `rgb(${m(62, 118)},${m(80, 146)},${m(91, 160)})`; c.fillRect(x, y, 0.26, 0.26);
      }
      c.fillStyle = "#5a4a38"; for (let i = 0; i < 12; i++) c.fillRect(i * 4 / 3, 0, 0.07, 4); c.fillRect(0, 3.9, 16, 0.1); c.fillRect(0, 0.9, 16, 0.06);
    },
    concrete: (c) => { c.fillStyle = "#cfcdc6"; c.fillRect(0, 0, 4, 4); c.fillStyle = "#c3c1ba"; c.fillRect(0, 1.98, 4, 0.04); c.fillRect(1.98, 0, 0.04, 4); },
    metal: (c) => {                                                 // the gymnasium's ribbed panels, the full 15 m, with a clerestory band near the top
      c.fillStyle = "#b9bcbe"; c.fillRect(0, 0, 4, 15); c.fillStyle = "#9da1a4"; for (let x = 0; x < 4; x += 0.5) c.fillRect(x, 0, 0.05, 15);
      c.fillStyle = "#4b5661"; c.fillRect(0, 2.2, 4, 1.6); c.fillStyle = "#8c9ba8"; for (let x = 0.4; x < 4; x += 1.2) c.fillRect(x, 2.2, 0.06, 1.6);
    },
    masonry: (c) => { c.fillStyle = "#6e5a4e"; c.fillRect(0, 0, 4, 4); c.fillStyle = "#5e4c42"; for (let y = 0; y < 4; y += 0.3) c.fillRect(0, y, 4, 0.03); },
    soffit: (c) => { c.fillStyle = "#f2f1ed"; c.fillRect(0, 0, 4, 4); },
    roof: (c) => { c.fillStyle = "#8f9397"; c.fillRect(0, 0, 8, 8); c.fillStyle = "#868a8e"; c.fillRect(0, 0, 8, 0.08); c.fillRect(0, 0, 0.08, 8); },
  };
  const groups = {};
  for (const k of Object.keys(PAINT)) groups[k] = { pos: [], col: [], uvs: [] };
  const push = (G, v, c, u, w) => { G.pos.push(v[0], v[1], v[2]); G.col.push(c[0], c[1], c[2]); G.uvs.push(u, w); };
  const quad = (G, A, B, C, D, cl, ch, u0, u1, v0, v1) => {         // A, B along the bottom (left to right seen from outside), C, D above them
    push(G, A, cl, u0, v0); push(G, B, cl, u1, v0); push(G, C, ch, u1, v1);
    push(G, A, cl, u0, v0); push(G, C, ch, u1, v1); push(G, D, ch, u0, v1);
  };
  // One closed ring ([x, z, ..., x0, z0]) from y0 to y1, its walls in facade `side` (a key, or a function of the wall's
  // direction (dx, dz) giving one), its flat top in `cap` (null for none), both tinted by `c` (0-1 RGB).
  const extrude = (p, y0, y1, side, cap, c, cc = c) => {
    const n = p.length / 2 - 1;
    for (let i = 0; i < n; i++) {
      const x0 = p[i * 2], z0 = p[i * 2 + 1], x1 = p[i * 2 + 2], z1 = p[i * 2 + 3], len = Math.hypot(x1 - x0, z1 - z0);
      if (len < 0.05) continue;
      const key = typeof side === "function" ? side(x1 - x0, z1 - z0) : side, [tw, th] = TILE[key];
      const nx = (z1 - z0) / len, nz = -(x1 - x0) / len, k = lit(nx, nz), lo = c.map((v) => v * k * 0.86), hi = c.map((v) => v * k);
      quad(groups[key], [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], lo, hi, 0, len / tw, y0 / th, y1 / th);
    }
    if (!cap) return;
    const [tw, th] = TILE[cap], contour = [];
    for (let i = 0; i < n; i++) contour.push(new THREE.Vector2(p[i * 2], p[i * 2 + 1]));
    for (const t of THREE.ShapeUtils.triangulateShape(contour, [])) for (const k of t) push(groups[cap], [contour[k].x, y1, contour[k].y], cc.map((v) => v * 1.08), contour[k].x / tw, contour[k].y / th);
  };
  const shrink = (p, k) => {                                      // a ring pulled toward (k < 1) or pushed from (k > 1) its centre
    const n = p.length / 2 - 1; let cx = 0, cz = 0;
    for (let i = 0; i < n; i++) { cx += p[i * 2] / n; cz += p[i * 2 + 1] / n; }
    return p.map((v, i) => (i % 2 ? cz : cx) + (v - (i % 2 ? cz : cx)) * k);
  };
  const ring = (pts) => { const q = pts.flatMap(([lon, lat]) => L(lon, lat)); return [...q, q[0], q[1]]; };
  const box = (lon0, lon1, lat0, lat1) => ring([[lon0, lat1], [lon1, lat1], [lon1, lat0], [lon0, lat0]]);   // its corners, clockwise seen from above
  const ends = (dx, dz) => (Math.abs(dx) > Math.abs(dz) ? "stone" : "glass");     // stone on walls running east-west, glass on the others
  const sides = (dx, dz) => (Math.abs(dx) > Math.abs(dz) ? "glass" : "stone");
  const WHITE = [1, 1, 1], STONE = [0.96, 0.96, 0.95];

  /* ---- the new work (2026-12-22): everything from here to the low buildings is in metres from the tower's centre ---- */
  const [cx, cz] = L(...OBAMA_CENTRE), core = new THREE.Group();
  core.name = "museum-and-plaza"; core.position.set(cx, 0, cz); group.add(core);
  // One mesh per material: triangles are collected here with their own colour (hex) and texture coordinates
  const buckets = {}, bucket = (k) => (buckets[k] ||= { pos: [], col: [], uvs: [], nor: null });
  const colours = new Map(), rgb = (hex) => { if (hex.isColor) return hex; if (!colours.has(hex)) colours.set(hex, new THREE.Color(hex)); return colours.get(hex); };
  const tri = (k, a, b, c, hex, ua = [0, 0], ub = [0, 0], uc = [0, 0]) => {
    const G = bucket(k), t = rgb(hex); G.pos.push(...a, ...b, ...c); G.uvs.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) G.col.push(t.r, t.g, t.b);
  };
  const four = (k, a, b, c, d, hex, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { tri(k, a, b, c, hex, u[0], u[1], u[2]); tri(k, a, c, d, hex, u[0], u[2], u[3]); };
  // an upright block: x0..x1, y0..y1, z0..z1 (no underside when it stands on something)
  const block = (k, x0, x1, y0, y1, z0, z1, hex, under = false) => {
    const p = (x, y, z) => [x, y, z], side = (a, b) => four(k, p(a[0], y0, a[1]), p(b[0], y0, b[1]), p(b[0], y1, b[1]), p(a[0], y1, a[1]), hex, [[(a[0] + a[1]) / 8, y0 / 8], [(b[0] + b[1]) / 8, y0 / 8], [(b[0] + b[1]) / 8, y1 / 8], [(a[0] + a[1]) / 8, y1 / 8]]);
    side([x0, z1], [x1, z1]); side([x1, z1], [x1, z0]); side([x1, z0], [x0, z0]); side([x0, z0], [x0, z1]);
    for (const y of under ? [y0, y1] : [y1]) four(k, p(x0, y, z1), p(x1, y, z1), p(x1, y, z0), p(x0, y, z0), hex, [[x0 / 8, z1 / 8], [x1 / 8, z1 / 8], [x1 / 8, z0 / 8], [x0 / 8, z0 / 8]]);
  };

  /* ---- the Museum tower ---- */
  /*
   * Its form, from the PD's four elevations (scaled off the sheets: 1 px = 0.25 ft): a square 118 ft (36 m) wide at the crease,
   * 84 ft up; from there each face leans in 3.4 m to the roof, 219 ft up, and about 1 m to the ground. Four corners are cut:
   * the south-west below the crease (a flat wall across the corner, with the big triangular facet hanging over it), the
   * north-west near the roof (a narrow triangle), the south-east at the roof (a wall across the corner, with a small
   * triangular ledge under it) and the north-east (the square notch).
   */
  const HALF = 18.02, C = 25.6, H = 66.75, FT = 0.3048;
  const off = (y) => (y < C ? HALF - 1.0 * (1 - y / C) : HALF - 3.4 * (y - C) / (H - C));   // from the middle to each face, at height y
  // A place on a face: s metres right of its middle (seen from outside), y up, d metres in from the stone
  const flat = {
    S: (s, y, d = 0) => [s, y, off(y) - d], W: (s, y, d = 0) => [-off(y) + d, y, s],
    E: (s, y, d = 0) => [off(y) - d, y, -s], N: (s, y, d = 0) => [-s, y, -off(y) + d],
  };
  // the wall across the south-west corner below the crease: s runs 0..CUT from its west end to its south end
  const CUTW = 12.22, CUTS = -6.72, CUT = Math.hypot(CUTS + HALF, HALF - CUTW), slope = (HALF - CUTW) / (CUTS + HALF);
  flat.SW = (s, y, d = 0) => {
    const o = off(y), x0 = -o, z0 = o - (CUTS + o) * slope, t = s / CUT, nx = -(HALF - CUTW) / CUT, nz = (CUTS + HALF) / CUT;
    return [x0 + (CUTS - x0) * t - nx * d, y, z0 + (o - z0) * t - nz * d];
  };
  const SHADE = { S: 0, W: 5.3, E: 9.1, N: 13.7, SW: 3.1 };          // where each face starts on the granite, so they don't repeat
  const TW = 17.07;                                                // the granite canvas covers six 2.845 m courses
  // a flat outline on a face, [s, y] corners in order, with holes
  const panel = (f, k, pts, holes, hex, d = 0) => {
    const v = (a) => a.map(([s, y]) => new THREE.Vector2(s, y)), all = [...pts, ...holes.flat()];
    const depth = typeof d === "function" ? d : () => d;
    for (const t of THREE.ShapeUtils.triangulateShape(v(pts), holes.map(v))) {
      const q = t.map((i) => all[i]);
      tri(k, ...q.map(([s, y]) => flat[f](s, y, depth(y))), hex, ...q.map(([s, y]) => [(s + SHADE[f]) / TW, (y - C) / TW]));
    }
  };
  const rect = ([a, b, lo, hi]) => [[a, lo], [b, lo], [b, hi], [a, hi]];
  const feet = (a, b, lo, hi) => [a * FT - HALF, b * FT - HALF, lo * FT, hi * FT];   // from the drawings: feet from the face's left edge at the crease
  // The sides of an opening, from its edge in the stone (outer) to a smaller or equal one behind (inner) at depth d
  const reveal = (f, outer, inner, d, hex, k = "paint", sill = true) => {
    const [a, b, lo, hi] = outer, [ia, ib, ilo, ihi] = inner, dd = typeof d === "function" ? d : () => d, P = flat[f];
    const tone = (m) => rgb(hex).clone().multiplyScalar(m);
    const cuts = lo < C && hi > C ? [[lo, C], [C, hi]] : [[lo, hi]];
    for (const [y0, y1] of cuts) {
      const i0 = y0 === lo ? ilo : y0, i1 = y1 === hi ? ihi : y1;
      four(k, P(a, y0), P(ia, i0, dd(i0)), P(ia, i1, dd(i1)), P(a, y1), tone(0.82));
      four(k, P(ib, i0, dd(i0)), P(b, y0), P(b, y1), P(ib, i1, dd(i1)), tone(0.9));
    }
    four(k, P(ia, ihi, dd(ihi)), P(ib, ihi, dd(ihi)), P(b, hi), P(a, hi), tone(0.6));
    if (sill) four(k, P(a, lo), P(b, lo), P(ib, ilo, dd(ilo)), P(ia, ilo, dd(ilo)), tone(1.08));
  };
  // Calm glass: every pane is one deep blue-grey with a soft painted sky on it, paler higher up, with slow clouds
  const ease = (t) => t * t * (3 - 2 * t);
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), a = ease(x - i), b = ease(y - j), h = (m, n) => hash((i + m) * 1.37 + (j + n) * 7.91 + z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  const GLASS = new THREE.Color(0x33444e), SKY_LOW = new THREE.Color(0x6d8a99), SKY_HIGH = new THREE.Color(0xa3bfcd);
  const calm = (s, y) => GLASS.clone().lerp(SKY_LOW.clone().lerp(SKY_HIGH, Math.min(1, y / H)), 0.22 + 0.4 * ease(Math.min(1, Math.max(0, soft(s / 5, y / 6, 3) * 1.5 - 0.35))));
  // Glazing in an opening: n panes across at the given heights, bronze bars between; tone(s, y) gives each pane's colour
  const BRONZE = 0x4a3a2c;
  const glaze = (f, [a, b, lo, hi], d, n, rows, { tone = calm, bar = 0.09, frame = BRONZE, k = "glass" } = {}) => {
    const dd = typeof d === "function" ? d : () => d, P = flat[f], ys = [lo, ...rows.filter((y) => y > lo + 0.2 && y < hi - 0.2), hi], w = (b - a) / n;
    for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i < n; i++) {
      const s0 = a + i * w, s1 = s0 + w, y0 = ys[j], y1 = ys[j + 1], G = bucket(k), at = [[s0, y0], [s1, y0], [s1, y1], [s0, y0], [s1, y1], [s0, y1]];
      for (const [s, y] of at) { const t = tone(s, y); G.pos.push(...P(s, y, dd(y))); G.col.push(t.r, t.g, t.b); G.uvs.push((s - a) / (b - a), (y - lo) / (hi - lo)); }
    }
    const strip = (s0, s1, y0, y1, o) => {                        // a bar standing 6 cm off the glass, with its two long sides
      const F = (s, y, e) => P(s, y, dd(y) - e), t = rgb(frame);
      four("paint", F(s0, y0, o), F(s1, y0, o), F(s1, y1, o), F(s0, y1, o), t);
      if (y1 - y0 > s1 - s0) { four("paint", F(s0, y0, 0), F(s0, y0, o), F(s0, y1, o), F(s0, y1, 0), t); four("paint", F(s1, y0, o), F(s1, y0, 0), F(s1, y1, 0), F(s1, y1, o), t); }
      else { four("paint", F(s0, y0, 0), F(s1, y0, 0), F(s1, y0, o), F(s0, y0, o), t); four("paint", F(s0, y1, o), F(s1, y1, o), F(s1, y1, 0), F(s0, y1, 0), t); }
    };
    if (bar) { for (let i = 0; i <= n; i++) { const s = Math.min(b - bar, Math.max(a, a + i * w - bar / 2)); strip(s, s + bar, lo, hi, 0.07); }
      ys.forEach((y) => { const q = Math.min(hi - bar, Math.max(lo, y - bar / 2)); strip(a, b, q, q + bar, 0.1); }); }
  };
  const UP = 0xffffff, LOW = 0xfafbfb, PALE = 0xbcc0c1;             // tints of the two stones, and the honed stone inside the openings
  const SCREEN = { y: 40.9, W: -4.6, S: 2.38, deep: 1.7 };          // the letter screen: its foot, and its inner end on each face (84 ft tall, 63-70 ft wide)
  const NOTCH = { y: 44.6, x: 4.99, z: -8.73, head: 55.8 };           // the north-east notch: its rim, its two walls, the top of its glass
  const NW = { y: 51.9, w: -10.62, n: 13.1 };                       // the north-west facet: its foot on the corner, its ends at the roof on W and N
  const SE = { corner: 55.8, y: 58, s: 11.16, e: -6.52 };           // the south-east cut
  const SEZ = off(H) - (off(H) - SE.s) * (off(SE.y) + SE.e) / (off(SE.y) - SE.s);   // where that cut meets the roof on the east face (its wall stays flat)
  const o = off;
  // openings, in feet off the drawings: [the edge in the stone, the glass at its back]
  const PUNCHED = {
    N: [[feet(60.25, 75.5, 168.75, 183.75), feet(66.5, 74.7, 175.5, 183)], [feet(76.5, 87.5, 149.5, 160.5), feet(77.2, 83.2, 154.2, 159.8)], [feet(95.2, 102.8, 153, 160.5), feet(98, 102.2, 156, 160)]],
    E: [[feet(31.7, 38.7, 153.5, 161), feet(32.3, 37.5, 155.5, 160.5)], [feet(50, 65, 146.2, 161.2), feet(51, 59.2, 151.7, 160.4)], [feet(25.2, 38, 93.2, 106), feet(31.2, 37.4, 99, 105.2)]],
    W: [[feet(18.2, 29.7, 148.5, 159.7), feet(19.2, 26.2, 152.6, 159.1)]], S: [],
  };
  const LOWWIN = [feet(14.2, 26.5, 43.5, 56.2), feet(15.4, 21.6, 49.4, 55.4)];       // the east face's low one
  const LIGHT = [-3.1, 2.38, 8.6, 31.9], ART = [2.25, 9.87, 11.4, 36.7];              // the tall glass on the south, the art glass on the north
  const ENTRY = [8.1 - HALF, 22.3 - HALF, 0, 14.0], DOOR = [8.4 - HALF, 10.6 - HALF, 0, 7.4];
  const NGLASS = feet(5.5, 37, 0, 27), SDOOR = [8.8, 11.0, 0, 3.4];
  const inner = (r) => rect(r);
  // the four faces above the crease
  panel("W", "stone", [[-HALF, C], [CUTW, C], [o(32.1), 32.1], [o(SCREEN.y), SCREEN.y], [SCREEN.W, SCREEN.y], [SCREEN.W, H], [NW.w, H], [-o(NW.y), NW.y]], PUNCHED.W.map((w) => inner(w[0])), UP);
  panel("S", "stone", [[CUTS, C], [LIGHT[0], C], [LIGHT[0], LIGHT[3]], [LIGHT[1], LIGHT[3]], [LIGHT[1], C], [HALF, C], [o(SE.corner), SE.corner], [SE.s, SE.y], [SE.s, H], [SCREEN.S, H], [SCREEN.S, SCREEN.y], [-o(SCREEN.y), SCREEN.y], [-o(32.1), 32.1]], [], UP);
  panel("E", "stone", [[-HALF, C], [HALF, C], [o(NOTCH.y), NOTCH.y], [-NOTCH.z, NOTCH.y], [-NOTCH.z, H], [-SEZ, H], [SE.e, SE.y], [-o(SE.corner), SE.corner]], PUNCHED.E.map((w) => inner(w[0])), UP);
  panel("N", "stone", [[-HALF, C], [ART[0], C], [ART[0], ART[3]], [ART[1], ART[3]], [ART[1], C], [HALF, C], [o(NW.y), NW.y], [NW.n, H], [-NOTCH.x, H], [-NOTCH.x, NOTCH.y], [-o(NOTCH.y), NOTCH.y]], PUNCHED.N.map((w) => inner(w[0])), UP);
  // and below it, where the stone is smoother
  const w0 = flat.SW(0, 0)[2];
  panel("W", "stone-low", [[-o(0), 0], [ENTRY[0], 0], [ENTRY[0], ENTRY[3]], [ENTRY[1], ENTRY[3]], [ENTRY[1], 0], [w0, 0], [CUTW, C], [-HALF, C]], [], LOW);
  panel("S", "stone-low", [[CUTS, 0], [LIGHT[0], 0], [LIGHT[0], C], [CUTS, C]], [], LOW);
  panel("S", "stone-low", [[LIGHT[1], 0], [SDOOR[0], 0], [SDOOR[0], SDOOR[3]], [SDOOR[1], SDOOR[3]], [SDOOR[1], 0], [o(0), 0], [HALF, C], [LIGHT[1], C]], [], LOW);
  panel("E", "stone-low", [[-o(0), 0], [o(0), 0], [HALF, C], [-HALF, C]], [inner(LOWWIN[0])], LOW);
  panel("N", "stone-low", [[-o(0), 0], [o(0), 0], [HALF, C], [ART[1], C], [ART[1], ART[2]], [ART[0], ART[2]], [ART[0], C], [-HALF, C]], [], LOW);
  const SWGLASS = [CUT * 0.27, CUT * 0.97, 0.25, 8.6];
  // (the wall across the corner narrows toward the ground with the faces, and flat.SW follows it: s stays 0..CUT)
  panel("SW", "stone-low", [[0, 0], [CUT, 0], [CUT, C], [0, C]], [inner(SWGLASS)], LOW);
  // the facets: plain triangles, and the south-east cut
  const facet = (k, pts, hex, turn = 0) => {                       // a flat piece in any plane, with the granite laid on it upright
    const [a, b] = pts, u = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), n = new THREE.Vector3(pts[2][0] - a[0], pts[2][1] - a[1], pts[2][2] - a[2]).cross(u).normalize(), v = u.clone().cross(n);
    const uv = pts.map((p) => { const q = new THREE.Vector3(p[0] - a[0], p[1] - a[1], p[2] - a[2]); return [(q.dot(u) + turn) / TW, q.dot(v) / TW]; });
    for (let i = 1; i + 1 < pts.length; i++) tri(k, pts[0], pts[i], pts[i + 1], hex, uv[0], uv[i], uv[i + 1]);
  };
  facet("stone", [flat.W(CUTW, C), flat.S(CUTS, C), flat.W(o(32.1), 32.1)], 0xdfe1e2, 2);
  facet("stone", [flat.N(NW.n, H), flat.W(NW.w, H), flat.W(-o(NW.y), NW.y)], UP, 6);
  facet("stone", [flat.S(SE.s, SE.y), flat.E(SE.e, SE.y), flat.E(-SEZ, H), flat.S(SE.s, H)], UP, 9);
  facet("stone", [flat.S(SE.s, SE.y), flat.E(-o(SE.corner), SE.corner), flat.E(SE.e, SE.y)], UP, 4);

  // the punched windows: slanted, honed stone from the edge in the face to a small pane set well back
  for (const [f, list] of [...Object.entries(PUNCHED), ["E", [LOWWIN]]]) for (const [out, back] of list) { reveal(f, out, back, 1.05, PALE); glaze(f, back, 1.05, 1, [], { bar: 0.12 }); }
  // the tall glass on the south: a milky, sea-green light box between bronze edges, over the plaza entrance
  const plane = (at) => (y) => o(y) - at;                          // a truly upright plane, `at` metres from the tower's middle
  const milky = (s, y) => new THREE.Color(0xa9c6c3).lerp(new THREE.Color(0xc6dbd9), ease(Math.min(1, Math.max(0, (y - 8) / 24))) * 0.8 + 0.2 * soft(s / 3, y / 5, 9));
  const S0 = [LIGHT[0], LIGHT[1], 0, LIGHT[3]], back = plane(16.15), INS = [LIGHT[0], LIGHT[1], 0, LIGHT[3]];
  reveal("S", S0, INS, back, 0x77736c, "paint", false);
  glaze("S", LIGHT, back, 1, [11.5, 14.4, 17.3, 20.2, 23.1, 26, 28.9], { tone: milky, frame: 0x8fa9a8, bar: 0.05, k: "milk" });
  glaze("S", [LIGHT[0], LIGHT[1], 5.4, 8.6], back, 3, []);
  four("paint", flat.S(LIGHT[0], 0, back(0)), flat.S(LIGHT[1], 0, back(0)), flat.S(LIGHT[1], 5.4, back(5.4)), flat.S(LIGHT[0], 5.4, back(5.4)), 0x6d5842);
  glaze("S", [-1.9, 1.2, 0, 3.3], plane(16.2), 3, [2.5], { bar: 0.1 });
  reveal("S", SDOOR, SDOOR, plane(16.4), 0x8d9092, "paint", false); glaze("S", SDOOR, plane(16.4), 2, [2.6]);
  // the art-glass window on the north: a calm abstract of soft colours, no artwork copied
  const nb = plane(16.3);
  reveal("N", ART, ART, nb, 0x8f9496); glaze("N", ART, nb, 5, [14.6, 17.7, 20.8, 23.9, 27, 30.1, 33.2], { tone: () => rgb(0xffffff), k: "art", bar: 0.05, frame: 0x39404a });
  // the ground-floor glass: on the wall across the south-west corner, and at the north entrance
  reveal("SW", SWGLASS, SWGLASS, 0.7, 0x8f9496); glaze("SW", SWGLASS, 0.7, 6, [3, 5.8], { bar: 0.1 });
  {                                                               // (the north entrance is a dark-framed glass box standing out from the wall)
    const [a, b] = NGLASS, h = 7.4, z = -20.6;
    flat.nf = (s, y, d = 0) => [-s, y, z + d]; flat.ne = (s, y, d = 0) => [-a - d, y, -s]; flat.nw = (s, y, d = 0) => [-b + d, y, s];
    glaze("nf", [a, b, 0, h], 0.12, 6, [2.7, 5.1], { bar: 0.1 }); glaze("ne", [16.9, -z, 0, h], 0.12, 2, [2.7, 5.1], { bar: 0.1 }); glaze("nw", [z, -16.9, 0, h], 0.12, 2, [2.7, 5.1], { bar: 0.1 });
    block("paint", -b - 0.15, -a + 0.15, h, h + 0.4, z - 0.15, -16.8, 0x2b2d2f, true); block("paint", -b + 0.2, -a - 0.2, h + 0.4, h + 0.44, z + 0.2, -16.8, 0xc9cccc);
  }
  // the west entrance: a tall upright panel set into the leaning face, bronze under its head, the doors at its north end
  const pb = plane(16.62), po = plane(16.1);
  reveal("W", ENTRY, ENTRY, pb, 0x9b8f84, "paint", false);
  panel("W", "stone-low", [[ENTRY[0], 0], [DOOR[0], 0], [DOOR[0], DOOR[3]], [DOOR[1], DOOR[3]], [DOOR[1], 0], [ENTRY[1], 0], [ENTRY[1], ENTRY[3]], [ENTRY[0], ENTRY[3]]], [], 0xf4f5f5, pb);
  for (const [a, b, c, d] of [[[DOOR[0], 0], [DOOR[0], DOOR[3]]], [[DOOR[1], 0], [DOOR[1], DOOR[3]]], [[DOOR[0], DOOR[3]], [DOOR[1], DOOR[3]]]].map(([p, q]) => [flat.W(...p, pb(p[1])), flat.W(...q, pb(q[1])), flat.W(...q, po(q[1])), flat.W(...p, po(p[1]))])) four("paint", a, b, c, d, BRONZE);
  glaze("W", [DOOR[0], DOOR[1], 5, DOOR[3]], po, 2, []);
  four("paint", flat.W(DOOR[0], 0, po(0)), flat.W(DOOR[1], 0, po(0)), flat.W(DOOR[1], 5, po(5)), flat.W(DOOR[0], 5, po(5)), 0x7a5a3c); glaze("W", [DOOR[0] + 0.25, DOOR[1] - 0.25, 0.1, 2.6], plane(16.17), 2, []);

  // the north-east notch: a terrace behind a stone rim, its two inner walls dark glass below and stone above
  {
    const { x, z, y, head } = NOTCH, T = 0.55, fl = y - 1.05, e = (h) => o(h), IN = 0.5;
    // the rim's top, its inner side, and the terrace of dark stone
    four("stone", [x, y, -e(y)], [e(y), y, -e(y)], [e(y) - T, y, -e(y) + T], [x, y, -e(y) + T], 0xd9dbdc, [[0, 0], [0.6, 0], [0.6, 0.03], [0, 0.03]]);
    four("stone", [e(y), y, -e(y)], [e(y), y, z], [e(y) - T, y, z], [e(y) - T, y, -e(y) + T], 0xd9dbdc, [[0, 0], [0.6, 0], [0.6, 0.03], [0, 0.03]]);
    four("paint", [x - IN, fl, -e(y) + T], [e(y) - T, fl, -e(y) + T], [e(y) - T, y, -e(y) + T], [x - IN, y, -e(y) + T], 0x8b9093);
    four("paint", [e(y) - T, fl, -e(y) + T], [e(y) - T, fl, z + IN], [e(y) - T, y, z + IN], [e(y) - T, y, -e(y) + T], 0x9a9fa1);
    four("paint", [x - IN, fl, z + IN], [e(y) - T, fl, z + IN], [e(y) - T, fl, -e(y) + T], [x - IN, fl, -e(y) + T], 0x3a3f45);
    // stone over the glass, each wall out to the leaning face; and the dark head the glass runs up under
    const st = (p) => p.map((q) => [(q[0] + q[2]) / TW, (q[1] - C) / TW]);
    const wx = [[x, head, -e(head)], [x, head, z], [x, H, z], [x, H, -e(H)]], wz = [[x, head, z], [e(head), head, z], [e(H), H, z], [x, H, z]];
    four("stone", ...wx, 0xe6e8e9, st(wx)); four("stone", ...wz, 0xe6e8e9, st(wz));
    const J = -14.7, K = 12.8, jx = [[x, fl, -e(fl)], [x, fl, J], [x, head, J], [x, head, -e(head)]], jz = [[K, fl, z], [e(fl), fl, z], [e(head), head, z], [K, head, z]];   // and a stone jamb at the outer end of each
    four("stone", ...jx, 0xe6e8e9, st(jx)); four("stone", ...jz, 0xe6e8e9, st(jz));
    four("paint", [x, head, J], [x, head, z], [x - IN, head, z + IN], [x - IN, head, J], 0x33363a);
    four("paint", [x, head, z], [K, head, z], [K, head, z + IN], [x - IN, head, z + IN], 0x33363a);
    // the stone's own cut ends beside the glass
    four("stone", [x, fl, J], [x - IN, fl, J], [x - IN, head, J], [x, head, J], 0xd0d3d4);
    four("stone", [K, fl, z], [K, fl, z + IN], [K, head, z + IN], [K, head, z], 0xd0d3d4);
    // the glass, six bays by three rows on each wall, with bronze bars
    flat.nx = (s, h, d = 0) => [x - IN - d, h, J + s]; flat.nz = (s, h, d = 0) => [x - IN + s, h, z + IN - 0.03 + d];
    glaze("nx", [0.02, z - J + IN - 0.03, fl, head], 0, 4, [49, 52.4], { bar: 0.11 }); glaze("nz", [0.08, K - x + IN - 0.03, fl, head], 0, 5, [49, 52.4], { bar: 0.11 });
  }

  // the ribbed stone up the south-east corner: every course is a row of upright wedges, each leaning out to a stepped top
  const COURSE = 2.845, RIB = 0.6, lay = (f, from, way, skip) => {   // ribs every 60 cm from the panel's inner edge out to the corner
    for (let j = -5; j < 7; j++) {
      const y0 = C + j * COURSE, y1 = y0 + COURSE, edge = Math.min(o(y0), o(y1)) - 0.03;
      for (let i = 0; Math.abs(from) + i * RIB < edge - 0.2; i++) {
        const s0 = from + way * i * RIB, s1 = way * Math.min(edge, Math.abs(from) + (i + 1) * RIB), l = Math.min(s0, s1), r = Math.max(s0, s1), w = r - l;
        const q = hash(i * 1.9 + j * 5.7 + from), m = l + w * (0.25 + 0.4 * hash(i * 0.77) + 0.12 * q), d0 = 0.17 + 0.08 * q, d1 = 0.24 + 0.16 * hash(i * 2.9 + j), P = flat[f];
        // a rib runs the whole course, or stops at a window's edge and starts again above it
        const cut = skip.find(([p0, p1, q0, q1]) => r > p0 && l < p1 && y1 > q0 && y0 < q1), gap = 0.02 + 0.12 * hash(i * 3.1 + j * 2.3);
        for (const [lo, hi] of cut ? [[y0, cut[2]], [cut[3], y1 - gap]] : [[y0, y1 - gap]]) {
          if (hi - lo < 0.15) continue;
          const u = (x) => (x + SHADE[f]) / TW, v = (y) => (y - C) / TW, uv = [[u(l), v(lo)], [u(m), v(lo)], [u(m), v(hi)], [u(l), v(hi)]], uv2 = [[u(m), v(lo)], [u(r), v(lo)], [u(r), v(hi)], [u(m), v(hi)]], k = j < 0 ? "stone-low" : "stone";
          four(k, P(l, lo), P(m, lo, -d0), P(m, hi, -d1), P(l, hi), 0xffffff, uv); four(k, P(m, lo, -d0), P(r, lo), P(r, hi), P(m, hi, -d1), 0xdde0e1, uv2);
          tri(k, P(l, hi), P(m, hi, -d1), P(r, hi), 0xf6f6f6); tri(k, P(l, lo), P(r, lo), P(m, lo, -d0), 0xb9bcbd);
        }
      }
    }
  };
  lay("S", 11.55, 1, []); lay("E", -6.5, -1, [PUNCHED.E[2][0], LOWWIN[0]]);

  /*
   * The letter screen: real letters, a foot deep, standing in front of a dark recess that wraps the corner. The capitals
   * are drawn as thin strokes that fill their line from edge to edge, so each touches its neighbours and the line above,
   * as cast; each stroke is a front and its two sides. The left end of each line is on the west face, the rest on the south.
   */
  const arc = (x, y, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
  const LETTERS = {                                                // [width against its height, strokes in a 0-1 box]
    A: [1.05, [[0, 0], [0.5, 1], [1, 0]], [[0.17, 0.3], [0.83, 0.3]]], B: [0.8, [[0, 0], [0, 1], [0.62, 1], ...arc(0.62, 0.76, 0.3, 0.24, 90, -90, 5), [0, 0.52]], [[0.62, 0.52], ...arc(0.66, 0.26, 0.34, 0.26, 90, -90, 5), [0, 0]]],
    C: [1.05, arc(0.5, 0.5, 0.5, 0.5, 42, 318, 12)], D: [0.98, [[0, 0], [0, 1], [0.45, 1], ...arc(0.45, 0.5, 0.55, 0.5, 90, -90, 8), [0, 0]]], E: [0.78, [[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.5], [0.9, 0.5]]],
    F: [0.75, [[1, 1], [0, 1], [0, 0]], [[0, 0.5], [0.9, 0.5]]], G: [1.08, [...arc(0.5, 0.5, 0.5, 0.5, 42, 345, 12), [0.98, 0.45], [0.56, 0.45]]], H: [0.95, [[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 0.5], [1, 0.5]]], I: [0.02, [[0.5, 0], [0.5, 1]]],
    J: [0.6, [[1, 1], [1, 0.35], ...arc(0.5, 0.33, 0.5, 0.33, 0, -150, 6)]], K: [0.9, [[0, 0], [0, 1]], [[1, 1], [0.05, 0.42]], [[0.32, 0.6], [1, 0]]], L: [0.72, [[0, 1], [0, 0], [1, 0]]], M: [1.2, [[0, 0], [0.06, 1], [0.5, 0.12], [0.94, 1], [1, 0]]],
    N: [1.0, [[0, 0], [0, 1], [1, 0], [1, 1]]], O: [1.18, arc(0.5, 0.5, 0.5, 0.5, 90, 450, 16)], P: [0.78, [[0, 0], [0, 1], [0.6, 1], ...arc(0.6, 0.72, 0.4, 0.28, 90, -90, 6), [0, 0.44]]], R: [0.85, [[0, 0], [0, 1], [0.6, 1], ...arc(0.6, 0.72, 0.38, 0.28, 90, -90, 6), [0, 0.44]], [[0.5, 0.44], [1, 0]]],
    S: [0.78, [...arc(0.5, 0.75, 0.46, 0.25, 25, 270, 8), ...arc(0.5, 0.25, 0.5, 0.25, 90, -155, 8).slice(1)]], T: [0.9, [[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]], U: [0.95, [[0, 1], [0, 0.42], ...arc(0.5, 0.42, 0.5, 0.42, 180, 360, 8), [1, 1]]], V: [1.0, [[0, 1], [0.5, 0], [1, 1]]],
    W: [1.5, [[0, 1], [0.26, 0], [0.5, 0.95], [0.74, 0], [1, 1]]], Y: [1.0, [[0, 1], [0.5, 0.45], [1, 1]], [[0.5, 0.45], [0.5, 0]]], Z: [0.85, [[0, 1], [1, 1], [0, 0], [1, 0]]],
  };
  const FACE_ = 0xe6e6e1, SIDE = 0xa3a4a0, THICK = 0.21, ROW = (H - SCREEN.y - 0.1) / WORDS.length;
  // one stroke along the points q (s, y) on face f, its joints mitred, its front `lift` metres behind the stone's face
  const stroke = (f, q, lift) => {
    const n = q.length, closed = Math.hypot(q[0][0] - q[n - 1][0], q[0][1] - q[n - 1][1]) < 1e-6, dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, L_ = [], R_ = [];
    for (let i = 0; i < n; i++) {
      const p = i ? dir(q[i - 1], q[i]) : closed ? dir(q[n - 2], q[0]) : dir(q[0], q[1]), r = i < n - 1 ? dir(q[i], q[i + 1]) : closed ? dir(q[0], q[1]) : p;
      let mx = -(p[1] + r[1]), my = p[0] + r[0]; const ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml;
      const k = Math.min(1.7, 1 / Math.max(0.3, mx * -p[1] + my * p[0])) * THICK / 2;
      L_.push([q[i][0] + mx * k, q[i][1] + my * k]); R_.push([q[i][0] - mx * k, q[i][1] - my * k]);
    }
    const P = (a, d) => flat[f](a[0], a[1], d), back = 0.34;
    for (let i = 0; i + 1 < n; i++) {
      four("paint", P(R_[i], lift), P(R_[i + 1], lift), P(L_[i + 1], lift), P(L_[i], lift), FACE_);
      four("paint", P(L_[i], lift), P(L_[i + 1], lift), P(L_[i + 1], back), P(L_[i], back), SIDE); four("paint", P(R_[i], back), P(R_[i + 1], back), P(R_[i + 1], lift), P(R_[i], lift), SIDE);
    }
    if (!closed) for (const i of [0, n - 1]) four("paint", P(R_[i], lift), P(L_[i], lift), P(L_[i], back), P(R_[i], back), SIDE);
  };
  WORDS.forEach((line, i) => ["W", "S"].forEach((f, side) => {
    const y1 = H - 0.06 - i * ROW, y0 = y1 - ROW * 0.985, mid = o((y0 + y1) / 2) - 0.1, a = side ? -mid : SCREEN.W + 0.05, b = side ? SCREEN.S - 0.05 : mid, word = [...line[side]];
    const GAP = 0.03, free = b - a - word.length * (THICK + GAP) + GAP, k = free / word.reduce((t, c) => t + LETTERS[c][0], 0);   // the bare strokes keep their width; the shapes stretch to fill the line
    let s = a;
    for (const c of word) {
      const [w, ...strokes] = LETTERS[c], x0 = s + THICK / 2, ww = w * k, lo = y0 + THICK / 2, hh = y1 - y0 - THICK;
      strokes.forEach((q, m) => stroke(f, q.map(([u, v]) => [x0 + u * ww, lo + v * hh]), 0.02 + 0.025 * m));
      s += ww + THICK + GAP;
    }
  }));
  {                                                               // the dark recess behind the letters, with a few dim panes in its back wall
    const { y, deep } = SCREEN, DARK = 0x1b1f24, d = (h) => o(h) - deep, w = flat.W, s = flat.S, top = H - 0.25;
    four("paint", w(SCREEN.W, y, deep), w(d(y), y, deep), w(d(top), top, deep), w(SCREEN.W, top, deep), DARK);
    four("paint", s(-d(y), y, deep), s(SCREEN.S, y, deep), s(SCREEN.S, top, deep), s(-d(top), top, deep), DARK);
    four("paint", w(SCREEN.W, y), w(SCREEN.W, y, deep), w(SCREEN.W, top, deep), w(SCREEN.W, top), 0x3a3f43); four("paint", s(SCREEN.S, y, deep), s(SCREEN.S, y), s(SCREEN.S, top), s(SCREEN.S, top, deep), 0x3a3f43);
    four("paint", w(SCREEN.W, y), w(o(y), y), w(d(y), y, deep), w(SCREEN.W, y, deep), 0x74797c); four("paint", w(o(y), y), s(SCREEN.S, y), s(SCREEN.S, y, deep), s(-d(y), y, deep), 0x74797c);
    for (const [f, a] of [["W", SCREEN.W], ["S", -d(48)]]) for (const [u, h] of [[2.2, 44], [8.4, 50.5], [13.2, 44], [4.6, 58]]) four("paint", ...rect([a + u, a + u + 2.6, h, h + 2.4]).map(([p, q]) => flat[f](p, q, deep - 0.05)), 0x2d3d4a);
  }

  // the roof: a stone coping round a sunken deck, the long skylight over the Sky Room, and two plant boxes
  {
    const e = o(H), out = [[-e, e], [SE.s, e], [e, SEZ], [e, NOTCH.z], [NOTCH.x, NOTCH.z], [NOTCH.x, -e], [-NW.n, -e], [-e, NW.w]], wide = [1.75, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 1.75], n = out.length, deck = H - 0.9;
    const line = (i) => { const [a, b] = [out[i], out[(i + 1) % n]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; return [a[0] + dz * wide[i], a[1] - dx * wide[i], dx, dz]; };
    const into = out.map((_, i) => { const [ax, az, adx, adz] = line((i + n - 1) % n), [bx, bz, bdx, bdz] = line(i), t = ((bx - ax) * bdz - (bz - az) * bdx) / (adx * bdz - adz * bdx); return [ax + adx * t, az + adz * t]; });
    const p = ([x, z], y) => [x, y, z], uv = ([x, z]) => [x / TW, z / TW];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      four("stone", p(out[i], H), p(out[j], H), p(into[j], H), p(into[i], H), 0xe4e6e6, [uv(out[i]), uv(out[j]), uv(into[j]), uv(into[i])]);
      four("paint", p(into[i], deck), p(into[j], deck), p(into[j], H), p(into[i], H), 0x9ba0a2);
    }
    for (const t of THREE.ShapeUtils.triangulateShape(into.map(([x, z]) => new THREE.Vector2(x, z)), [])) tri("paint", ...t.map((i) => p(into[i], deck)), 0xa9adae);
    block("paint", -8.6, 4.2, deck, H + 0.45, -5.6, 5.2, 0xc6cacb);   // the skylight, 42 ft long on the elevations
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -8.2 + i * 3.05, z = -5.2 + j * 3.4; four("glass", [x, H + 0.49, z + 3.2], [x + 2.85, H + 0.49, z + 3.2], [x + 2.85, H + 0.49, z], [x, H + 0.49, z], new THREE.Color(0x8fa9b6).lerp(new THREE.Color(0xb7ccd5), hash(i * 3.3 + j))); }
    for (const [x, z, w, l, h] of [[6.3, 0.4, 5, 3.4, 1.2], [6.6, 5.2, 3.2, 2.6, 0.9], [-7.4, -11.6, 4.4, 2.6, 1]]) { block("paint", x, x + w, deck, deck + h, z, z + l, 0xb4b8b9); for (let q = 0; q < 3; q++) block("paint", x + 0.4 + q * (w - 1) / 3, x + 0.4 + q * (w - 1) / 3 + 0.7, deck + h, deck + h + 0.18, z + 0.5, z + l - 0.5, 0x6d7274); }
    for (let i = 0; i < 9; i++) block("paint", -8.4 + i * 1.6, -7.7 + i * 1.6, deck, deck + 0.05, 7.6, 8.4, 0x8f9496);   // pavers to the hatch
  }

  /* ---- the ground round the tower ---- */
  /*
   * The planted berm: 23 ft up the east face, falling by itself to the park's level (y = 0) on every open side, on a wavering
   * outline, where its green pales to the Development Map's park colour and then fades out. Two walls hold it: the one east from
   * the north entrance, which ends where the lawn outside has climbed to its top, and the one along the plaza. Neither stands
   * higher than the ground behind it.
   */
  const WALLN = 33, zn = (x) => (x < 16.9 ? -16.95 : -17.4 - 0.42 * (x - 16.9)), ZS = 16.9;   // where the north wall ends; its line; the plaza wall's line
  // how far out a place is, from 0 on top of the berm to 1 at its outline
  const outward = (x, z) => { const dx = Math.max(0, x - 21), dz = Math.max(0, -13 - z), a = Math.atan2(-z, x - 12); return Math.hypot(dx, dz) / (33 * (1 + 0.1 * Math.sin(3 * a + 0.8) + 0.06 * Math.sin(7 * a + 2))); };
  const hill = (x, z) => 0.04 + 7 * (1 - ease(Math.min(1, outward(x, z) / 0.88)));
  const outside = (x, z) => 0.04 + (hill(x, z) - 0.04) * ease(Math.min(1, Math.max(0, (x - 18.5) / (WALLN - 18.5))));   // the lawn north of the wall
  {
    const LAWN = new THREE.Color(0x87a262), BED = new THREE.Color(0x76855a), PARK = new THREE.Color(0xd3e5c5), solid = { p: [], n: [], c: [], uv: [] }, fade = { p: [], n: [], c: [], uv: [] };
    const field = (NX, NZ, place, h, reach, planted) => {
      const V = [];
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) {
        const [x, z] = place(i / NX, j / NZ), t = reach(x, z), e = 0.4, n = new THREE.Vector3(h(x - e, z) - h(x + e, z), 2 * e, h(x, z - e) - h(x, z + e)).normalize();
        const c = LAWN.clone().lerp(BED, planted * ease(Math.min(1, Math.max(0, (27 - x) / 2)))).multiplyScalar(0.94 + 0.12 * soft(x / 6, z / 6, 21)).lerp(PARK, ease(Math.min(1, Math.max(0, (t - 0.42) / 0.44))));
        V.push({ q: [x, h(x, z), z], n, c, a: 1 - ease(Math.min(1, Math.max(0, (t - 0.8) / 0.2))) });
      }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
        const a = V[i * (NZ + 1) + j], b = V[i * (NZ + 1) + j + 1], c = V[(i + 1) * (NZ + 1) + j], d = V[(i + 1) * (NZ + 1) + j + 1];
        for (const f of [[a, b, c], [c, b, d]]) {
          if (f.every((v) => v.a < 0.002)) continue;              // nothing to see out there
          const G = f.some((v) => v.a < 0.999) ? fade : solid;
          for (const v of f) { G.p.push(...v.q); G.n.push(v.n.x, v.n.y, v.n.z); G.c.push(v.c.r, v.c.g, v.c.b, ...(G === fade ? [v.a] : [])); G.uv.push(v.q[0] / 12, v.q[2] / 12); }
        }
      }
    };
    field(18, 11, (u, v) => { const x = 16.9 + 42 * u; return [x, zn(x) + (ZS - zn(x)) * v]; }, hill, outward, 1);
    // west of the wall the lawn lies flat before the north entrance, and thins out toward the street
    field(20, 9, (u, v) => { const x = -6 + 64.9 * u ** 0.95; return [x, zn(x) + (-56 - zn(x)) * (1 - v) ** 1.15]; }, outside, (x, z) => Math.max(outward(x, z), (9 - x + 2.5 * Math.sin(z * 0.3)) / 13), 0);
    for (const [name, G, size] of [["grass", solid, 3], ["grass-edge", fade, 4]]) {
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(G.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(G.n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(G.c, size)); g.setAttribute("uv", new THREE.Float32BufferAttribute(G.uv, 2)); buckets[name] = { geometry: g };
    }
    // the walls: a face toward the lower side and a coping level with the ground they hold, thinning to nothing at the far end
    for (const [f, sgn, x1, low] of [[zn, -1, WALLN, (x, z) => outside(x, z) - 0.3], [() => ZS, 1, 49, () => 0]]) for (let i = 0; i < 14; i++) {
      const at = (k) => { const x = 16.9 + (x1 - 16.9) * k / 14, z = f(x), t = 0.4 * Math.min(1, (14 - k) / 2), top = hill(x, z); return [x, z, z + sgn * t, top, Math.min(top, low(x, z + sgn * t))]; }, a = at(i), b = at(i + 1);
      four("paint", [a[0], a[4], a[2]], [b[0], b[4], b[2]], [b[0], b[3], b[2]], [a[0], a[3], a[2]], i % 2 ? 0xc3c4c1 : 0xc8c9c6); four("paint", [a[0], a[3], a[2]], [b[0], b[3], b[2]], [b[0], b[3], b[1]], [a[0], a[3], a[1]], 0xd6d6d2);
    }
    for (let j = 0; j < 12; j++) {                                 // the low stone kerb between the planting by the tower and the lawn
      const p = (v, dx, h) => { const x = 26.5 + 1.8 * Math.sin(v * 2.6 + 0.4) + dx, z = -19 + 33.5 * v; return [x, hill(x, z) + h, z]; }, v0 = j / 12, v1 = (j + 1) / 12;
      four("paint", p(v0, 0.45, -0.3), p(v1, 0.45, -0.3), p(v1, 0.45, 0.28), p(v0, 0.45, 0.28), 0xb9bcbc); four("paint", p(v0, 0.45, 0.28), p(v1, 0.45, 0.28), p(v1, 0, 0.22), p(v0, 0, 0.22), 0xcfd1d0); four("paint", p(v0, 0, -0.3), p(v1, 0, -0.3), p(v1, 0, 0.22), p(v0, 0, 0.22), 0xb0b3b3);
    }
  }
  const trees = [], shrubs = [];                                   // [x, y, z, size]
  const scatter = (n, seed, at) => { for (let i = 0; i < n; i++) { const p = at(hash(seed + i * 0.31), hash(seed + i * 0.73), i); if (p) shrubs.push([...p, 0.5 + 0.7 * hash(seed + i * 0.53)]); } };
  scatter(46, 3, (u, v) => { const x = 18 + 6.4 * u, z = zn(x) + 1.4 + (ZS - zn(x) - 2.8) * v; return [x, hill(x, z) - 0.1, z]; });
  for (const [u, v, s] of [[20, -13, 0.7], [22, -2, 1.05], [21, 8, 0.6], [23.5, 13, 0.7], [23.5, -17, 0.75], [34, -13, 0.8], [38, 5, 0.85], [32, 11, 0.7]]) trees.push([u, hill(u, v) - 0.1, v, s]);
  // planting beds on the west and north sides, behind low stone walls
  const bed = (x0, x1, z0, z1, h = 0.55) => { block("paint", x0, x1, 0, h, z0, z1, 0xc3c5c4); four("mulch", [x0 + 0.35, h + 0.03, z1 - 0.35], [x1 - 0.35, h + 0.03, z1 - 0.35], [x1 - 0.35, h + 0.03, z0 + 0.35], [x0 + 0.35, h + 0.03, z0 + 0.35], UP, [[x0 / 4, z1 / 4], [x1 / 4, z1 / 4], [x1 / 4, z0 / 4], [x0 / 4, z0 / 4]]);
    scatter(Math.round((x1 - x0) * (z1 - z0) / 4.2), x0 + z0, (u, v) => [x0 + 0.9 + (x1 - x0 - 1.8) * u, h, z0 + 0.9 + (z1 - z0 - 1.8) * v]); };
  bed(-32, -27.6, -17, 13.5); bed(-23.2, -18.6, -4.4, 10.5); bed(-16, -1.5, -23.4, -18.6);
  trees.push([-29.8, 0.5, -13, 0.75], [-29.6, 0.5, -3, 0.65], [-30, 0.5, 7.5, 0.8], [-20.8, 0.5, 1.5, 0.6], [-21, 0.5, 8, 0.7], [-12.5, 0.5, -21, 0.7], [-5, 0.5, -21, 0.8]);

  // low stone-edged beds and shrubs on the low buildings' planted roofs (the roofs themselves are further down)
  for (const [y, list] of [[7.33, [[28, 41, 58.4, 60.6], [15, 17.4, 62, 76], [36, 39.5, 80, 90], [30, 38, 33, 35.4]]], [11.63, [[-6, 1, 115.4, 118.4], [15, 24, 115, 118]]], [2.53, [[20, 23, 126, 134], [-1.4, 1, 134.5, 142], [21, 38, 156.6, 159.6]]]]) for (const [x0, x1, z0, z1] of list) {
    block("paint", x0, x1, y - 0.05, y + 0.4, z0, z1, 0xd0cfc8); four("mulch", [x0 + 0.2, y + 0.43, z1 - 0.2], [x1 - 0.2, y + 0.43, z1 - 0.2], [x1 - 0.2, y + 0.43, z0 + 0.2], [x0 + 0.2, y + 0.43, z0 + 0.2], 0xe4e8d4, [[x0 / 4, z1 / 4], [x1 / 4, z1 / 4], [x1 / 4, z0 / 4], [x0 / 4, z0 / 4]]);
    scatter(4, x0 + z1, (u, v, i) => [x0 + 0.8 + (x1 - x0 - 1.6) * (x1 - x0 > z1 - z0 ? (i + u) / 4 : u), y + 0.35, z0 + 0.8 + (z1 - z0 - 1.6) * (x1 - x0 > z1 - z0 ? v : (i + v) / 4)]);
  }

  /* ---- the plaza ---- */
  // the whole floor, pale granite in long bands; in it a darker field of mixed greys for the tables, inside a black line
  const PLAZA = [-37.4, 47.3, 17.4, 100.28], FIELD = [-15, 4, 59, 88];
  const paved = (k, [x0, x1, z0, z1], y, t) => four(k, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], UP, [[x0 / t, -z1 / t], [x1 / t, -z1 / t], [x1 / t, -z0 / t], [x0 / t, -z0 / t]]);
  paved("paving", PLAZA, 0.04, 24); block("paint", PLAZA[0], PLAZA[1], -0.04, 0.015, PLAZA[2], PLAZA[3], 0xb6b8b8);
  paved("field", FIELD, 0.09, 19);
  for (const [a, b, c, d] of [[FIELD[0] - 0.22, FIELD[1] + 0.22, FIELD[2] - 0.22, FIELD[2]], [FIELD[0] - 0.22, FIELD[1] + 0.22, FIELD[3], FIELD[3] + 0.22], [FIELD[0] - 0.22, FIELD[0], FIELD[2], FIELD[3]], [FIELD[1], FIELD[1] + 0.22, FIELD[2], FIELD[3]]]) block("paint", a, b, 0.04, 0.11, c, d, 0x2c2f33);
  // the apron from the plaza round to the west entrance
  paved("paving", [-27.6, -5, 10.5, 17.4], 0.04, 24); paved("paving", [-27.6, -23.2, -17, 10.5], 0.04, 24); paved("paving", [-23.2, -16.2, -17, -4.4], 0.04, 24);
  // the round planters: a thick pale granite ring, dark soil heaped inside, shrubs and trees
  const planter = (x, z, r, n, seed) => {
    const N = 26, y = 0.52, w = 0.42, c = (R, i, h) => [x + R * Math.cos(i / N * 2 * Math.PI), h, z + R * Math.sin(i / N * 2 * Math.PI)];
    for (let i = 0; i < N; i++) {
      const q = i / N * 4;
      four("paint", c(r, i, 0.02), c(r, i + 1, 0.02), c(r - 0.07, i + 1, y), c(r - 0.07, i, y), i % 4 ? 0xc2c0bb : 0xb8b6b2); four("paint", c(r - 0.07, i, y), c(r - 0.07, i + 1, y), c(r - w, i + 1, y), c(r - w, i, y), 0xd3d1cc);
      four("paint", c(r - w, i, y), c(r - w, i + 1, y), c(r - w, i + 1, y - 0.12), c(r - w, i, y - 0.12), 0xa3a19c);
      four("mulch", c(r - w, i, y - 0.1), c(r - w, i + 1, y - 0.1), c(r * 0.5, i + 1, y + 0.12), c(r * 0.5, i, y + 0.12), UP, [[q, 0], [q + 0.12, 0], [q + 0.12, 0.6], [q, 0.6]]);
      tri("mulch", c(r * 0.5, i, y + 0.12), c(r * 0.5, i + 1, y + 0.12), [x, y + 0.2, z], UP, [q, 0.6], [q + 0.12, 0.6], [q, 1]);
    }
    scatter(Math.round(r * r * 0.95), seed, (u, v) => { const a = u * 2 * Math.PI, R = (r - 1) * Math.sqrt(v); return [x + R * Math.cos(a), y, z + R * Math.sin(a)]; });
    for (let i = 0; i < n; i++) { const a = seed + i / n * 2 * Math.PI, R = n > 1 ? r * 0.52 : 0; trees.push([x + R * Math.cos(a), 0.45, z + R * Math.sin(a), 0.85 + 0.35 * hash(seed + i)]); }
  };
  planter(-28, 72, 5.4, 3, 1.2); planter(-20.5, 57, 4, 2, 2.6); planter(-29.5, 51.5, 3.6, 2, 3.9); planter(-20.5, 87, 4.2, 2, 5.1); planter(-24.5, 36, 4.4, 3, 6.3); planter(-31, 90.5, 3.6, 2, 7.7); planter(-31, 27, 3.2, 1, 8.8);
  // trees standing straight in the paving, in square dark grates
  for (const [x, z] of [[-14.5, 30], [-13.5, 46], [7, 56], [7.2, 34], [-15.4, 95.5]]) { block("paint", x - 0.7, x + 0.7, 0.04, 0.075, z - 0.7, z + 0.7, 0x4a453f); trees.push([x, 0.03, z, 0.75 + 0.2 * hash(x)]); }
  // benches: long slatted seats of red-brown wood on stone feet
  const bench = (x0, x1, z0, z1) => {
    const along = x1 - x0 > z1 - z0, n = 4; for (let i = 0; i < n; i++) { const t = (along ? z1 - z0 : x1 - x0) / n; along ? block("paint", x0, x1, 0.4, 0.48, z0 + i * t + 0.02, z0 + (i + 1) * t - 0.02, i % 2 ? 0x8a5a41 : 0x7e513a, true) : block("paint", x0 + i * t + 0.02, x0 + (i + 1) * t - 0.02, 0.4, 0.48, z0, z1, i % 2 ? 0x8a5a41 : 0x7e513a, true); }
    const len = along ? x1 - x0 : z1 - z0; for (let q = 0.5; q < len; q += (len - 1) / Math.max(1, Math.round(len / 3))) along ? block("paint", x0 + q - 0.12, x0 + q + 0.12, 0.05, 0.4, z0 + 0.08, z1 - 0.08, 0x8f918f) : block("paint", x0 + 0.08, x1 - 0.08, 0.05, 0.4, z0 + q - 0.12, z0 + q + 0.12, 0x8f918f);
  };
  bench(-13.8, -12.9, 64, 82); bench(8.4, 9.3, 38, 49); bench(8.4, 9.3, 60, 74); bench(-15.4, -8.4, 21.6, 22.5); bench(-34.5, -33.7, 60, 68);
  // low granite walls: by the tower's south-west corner, along the street side, and before the Library's garden
  for (const [x0, x1, z0, z1, h] of [[-15.4, -8.2, 22.7, 23.1, 0.75], [-34.4, -33.9, 32, 46, 0.6], [-34.4, -33.9, 76, 86, 0.6], [-19.2, -10.9, 100.3, 100.8, 2.1]]) { block("paint", x0, x1, 0.03, h, z0, z1, 0xc9cac8); block("paint", x0 - 0.04, x1 + 0.04, h, h + 0.09, z0 - 0.04, z1 + 0.04, 0xdcdcd9); }
  // the steps up beside the Library, between cheek walls, to the planted bank at its west end
  for (let i = 0; i < 13; i++) block("paint", -22.8, -19.6, 0, 0.16 * (i + 1), 100.9 + i * 0.36, i < 12 ? 100.9 + (i + 1) * 0.36 : 108.5, i % 2 ? 0xcfd0cd : 0xc7c8c5);
  for (const x of [-23.2, -19.6]) block("paint", x, x + 0.4, 0, 2.75, 100.85, 108.55, 0xc4c5c3);
  block("paint", -19.18, -10.9, 0, 1.75, 100.85, 108.5, 0xb9bbb9); paved("mulch", [-19.1, -11, 100.95, 108.4], 1.79, 4); scatter(26, 9.4, (u, v) => [-18.4 + 6.8 * u, 1.75, 101.6 + 6 * v]); trees.push([-16.8, 1.72, 104.5, 0.6], [-13, 1.72, 105.5, 0.65]);
  // the slender stainless arch near the Library, tapering a little toward its crown, on two round pads
  {
    const A = [1.4, 92.4], B = [-11.4, 95.4], N = 32, M = 8, up = 9.6, rr = (t) => 0.3 - 0.1 * Math.sin(t * Math.PI), G = { p: [], ix: [] }, ux = (B[0] - A[0]) / Math.hypot(B[0] - A[0], B[1] - A[1]), uz = (B[1] - A[1]) / Math.hypot(B[0] - A[0], B[1] - A[1]), half = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = Math.PI * (1 - t), ca = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.8, sa = Math.sin(a) ** 0.9, e = 1e-3, a2 = a - e, dx = -half * (Math.sign(Math.cos(a2)) * Math.abs(Math.cos(a2)) ** 0.8 - ca), dy = up * (Math.max(0, Math.sin(a2)) ** 0.9 - sa), l = Math.hypot(dx, dy) || 1, end = i === 0 || i === N;
      const nx = i === 0 ? 1 : i === N ? -1 : dy / l, ny = end ? 0 : dx / l;            // across the tube, in its own plane
      for (let j = 0; j < M; j++) { const b = j / M * 2 * Math.PI, r = rr(t), c = r * Math.cos(b), s = r * Math.sin(b), h = half * ca + c * nx; G.p.push(mx + ux * h - uz * s, Math.max(0.05, up * sa + c * ny), mz + uz * h + ux * s); }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; G.ix.push(a, b, a + M, b, b + M, a + M); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(G.p, 3)); g.setIndex(G.ix); g.computeVertexNormals(); buckets.steel = { geometry: g };
    for (const [x, z] of [A, B]) for (let i = 0; i < 24; i++) { const c = (k, y) => [x + 1.1 * Math.cos(k / 24 * 2 * Math.PI), y, z + 1.1 * Math.sin(k / 24 * 2 * Math.PI)]; tri("paint", c(i, 0.075), c(i + 1, 0.075), [x, 0.075, z], 0xaebccb); }
  }
  // lamp posts and the steel bollards along the street
  for (const [x, z] of [[-34, 22], [-34.6, 55.5], [-16.6, 65.5], [-34.6, 97], [6.8, 95.5], [5.8, 50]]) { block("paint", x - 0.09, x + 0.09, 0.04, 9.2, z - 0.09, z + 0.09, 0x24272a); block("paint", x - 0.2, x + 0.2, 0.04, 0.5, z - 0.2, z + 0.2, 0x24272a); for (const y of [7.9, 8.5, 9.05]) block("paint", x - 0.62, x + 0.62, y, y + 0.12, z - 0.13, z + 0.13, 0x2d3033, true); }
  for (let i = 0; i < 12; i++) { const z = 58 + i * 1.55, x = -36.6, N = 6; for (let j = 0; j < N; j++) { const c = (k, y) => [x + 0.14 * Math.cos(k / N * 2 * Math.PI), y, z + 0.14 * Math.sin(k / N * 2 * Math.PI)]; four("paint", c(j, 0.04), c(j + 1, 0.04), c(j + 1, 0.95), c(j, 0.95), j % 2 ? 0xaeb2b4 : 0x9da1a4); tri("paint", c(j, 0.95), c(j + 1, 0.95), [x, 0.97, z], 0xc3c6c7); } }

  /* ---- the materials, all matte ---- */
  const canvasOf = (w, h, W, D, paint) => { const [cv, c] = canvas(w, h); c.scale(w / W, h / D); paint(c); return texture(cv); };
  /*
   * The granite: six courses of tall slabs, each with its own shade, its own lie of the grain, and its own swirl of pale
   * and dark bands. `bold` is how strong the figure is: full above the crease, softer on the smooth stone below.
   */
  const figured = (bold, base, seed) => (c) => {
    c.fillStyle = `rgb(${base},${base + 2},${base + 4})`; c.fillRect(0, 0, TW, TW);
    for (let r = 0, n = seed; r < 6; r++) {
      const y = r * COURSE, ws = Array.from({ length: 13 }, (_, i) => 0.75 + 0.9 * hash(seed + r * 13 + i)), sum = ws.reduce((a, b) => a + b, 0);
      for (let i = 0, x = 0; i < 13; i++, n++) {
        const w = ws[i] * TW / sum, g = Math.round(base - 9 + 20 * hash(n * 1.7)), turn = (hash(n * 2.9) < 0.5 ? 1 : -1) * (0.7 + 0.85 * hash(n * 0.7));
        c.save(); c.beginPath(); c.rect(x, y, w, COURSE); c.clip(); c.fillStyle = `rgb(${g},${g + 2},${g + 4})`; c.fillRect(x, y, w, COURSE);
        c.translate(x + w / 2, y + COURSE / 2); c.rotate(turn); const bend = (hash(n * 4.3) - 0.5) * 2.4;
        for (let q = 0, v = -2; v < 2; q++) {
          const light = hash(n * 3.3 + q * 2.1) < 0.55, t = 0.02 + (light ? 0.34 : 0.16) * hash(n * 9.1 + q * 1.3) ** 2.4, a = bold * (light ? 1.25 : 1) * (0.3 + 0.6 * hash(n * 5.9 + q * 0.9)), k = 0.35 * (hash(n + q * 0.41) - 0.5);
          c.strokeStyle = light ? `rgba(244,245,243,${a})` : `rgba(122,128,133,${a * 0.75})`; c.lineWidth = t;
          const e = v * 0.45, m = 0.35 * Math.sin(v * 2.1 + n);          // folds open and close from band to band, so slabs look marbled, not combed
          c.beginPath(); c.moveTo(-2.2, v + k); c.bezierCurveTo(-1.2, v + bend * 0.5 + k, -0.9 + e, v - bend * 0.5 + m, -0.3, v + 0.1 * bend + m); c.bezierCurveTo(0.1, v + bend * 0.4 + m, 0.5 - e, v - bend * 0.4 - m, 0.9, v + k); c.bezierCurveTo(1.3, v + bend * 0.3, 1.7, v - k, 2.2, v + bend * 0.2); c.stroke();
          v += t + 0.05 + 0.16 * hash(n * 6.7 + q);
        }
        c.restore(); c.fillStyle = "rgba(70,74,78,0.55)"; c.fillRect(x, y, 0.022, COURSE); x += w;
      }
      c.fillStyle = "rgba(66,70,74,0.6)"; c.fillRect(0, y, TW, 0.03);
    }
  };
  // stone paving in rows of long slabs; tones is a list of [grey, how often]
  const slabs = (W, rows, tones, seed) => (c) => {
    const d = W / rows; for (let r = 0; r < rows; r++) for (let x = -2 * hash(seed + r * 3.7), i = 0; x < W; i++) {
      const w = 1.1 + 2.1 * hash(seed + r * 1.9 + i * 0.67); let q = hash(seed + r * 5.3 + i * 0.93), t = 0; while (q > tones[t][1] && t < tones.length - 1) { q -= tones[t][1]; t++; }
      const g = tones[t][0] + Math.round(8 * (hash(seed + r + i * 2.3) - 0.5)); c.fillStyle = `rgb(${g},${g + 1},${g + 1})`; c.fillRect(x, r * d, Math.min(w, W - x), d);
      for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? "rgba(255,255,255,0.10)" : "rgba(60,64,68,0.09)"; c.fillRect(x + (w - 0.7) * hash(r * 7 + i * 3 + k), r * d + d * hash(r + i * 5 + k * 1.7), 0.7, 0.05); }
      c.fillStyle = "rgba(80,82,84,0.5)"; c.fillRect(x, r * d, 0.025, d); x += w;
    }
    c.fillStyle = "rgba(80,82,84,0.45)"; for (let r = 0; r < rows; r++) c.fillRect(0, r * d, W, 0.025);
  };
  const dots = (W, base, list, n, r0, r1, seed) => (c) => { c.fillStyle = base; c.fillRect(0, 0, W, W); for (let i = 0; i < n; i++) { const x = W * hash(seed + i * 0.31), y = W * hash(seed + i * 0.57), r = r0 + (r1 - r0) * hash(seed + i * 0.83); c.fillStyle = list[i % list.length]; for (const dx of [-W, 0, W]) for (const dy of [-W, 0, W]) { c.beginPath(); c.ellipse(x + dx, y + dy, r, r * 0.6, i, 0, 7); c.fill(); } } };
  const std = (more) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, ...more });
  let turfMap = null;
  const turf = () => (turfMap ||= canvasOf(512, 512, 12, 12, dots(12, "#f4f5f1", ["#ffffff", "#e9ece3", "#fbfcf8", "#eef0e8"], 900, 0.06, 0.4, 6)));   // a pale mottle; the ground's own colours make it green
  const MATERIAL = {
    stone: () => std({ map: canvasOf(1024, 1024, TW, TW, figured(0.66, 203, 4)) }), "stone-low": () => std({ map: canvasOf(1024, 1024, TW, TW, figured(0.58, 201, 31)) }),
    paint: () => std({}), glass: () => std({ roughness: 0.6 }), milk: () => std({ roughness: 0.7 }), steel: () => std({ vertexColors: false, color: 0xb9bdbf, roughness: 0.55, metalness: 0.15 }),
    art: () => std({ roughness: 0.7, map: canvasOf(256, 1024, 7.6, 25.3, (c) => {   // soft patches of blue, violet, rose and gold
      c.fillStyle = "#5d6c86"; c.fillRect(0, 0, 7.6, 25.3); const T = ["112,136,170", "142,128,168", "176,140,152", "196,176,140", "92,124,148", "150,172,186", "84,92,128"];
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${T[Math.floor(hash(i * 1.1) * T.length)]},0.34)`; c.save(); c.translate(7.6 * hash(i * 0.37), 25.3 * hash(i * 0.71)); c.rotate(3 * hash(i * 0.9)); c.beginPath(); c.ellipse(0, 0, 0.3 + 1.3 * hash(i * 0.53), 0.2 + 0.6 * hash(i * 0.67), 0, 0, 7); c.fill(); c.restore(); } }) }),
    paving: () => std({ map: canvasOf(1024, 1024, 24, 24, slabs(24, 24, [[197, 0.5], [186, 0.27], [206, 0.13], [166, 0.07], [148, 0.03]], 2)) }), field: () => std({ map: canvasOf(1024, 1024, 19, 19, slabs(19, 21, [[172, 0.3], [150, 0.25], [126, 0.2], [96, 0.15], [74, 0.1]], 8)) }),
    mulch: () => std({ map: canvasOf(256, 256, 4, 4, dots(4, "#4b3a2f", ["#5a4738", "#3d2f27", "#65513f", "#55663c"], 420, 0.03, 0.1, 5)) }), grass: () => std({ map: turf() }), "grass-edge": () => std({ map: turf(), transparent: true, depthWrite: false }),
  };
  for (const [k, G] of Object.entries(buckets)) {
    let g = G.geometry;
    if (!g) { g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(G.pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(G.col, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(G.uvs, 2)); g.computeVertexNormals(); }
    const m = new THREE.Mesh(g, MATERIAL[k]()); m.name = `museum-${k}`; m.castShadow = m.receiveShadow = true; if (k === "grass-edge") { m.castShadow = false; m.renderOrder = 1; } core.add(m);
  }

  /* ---- the low buildings: granite ends, glass sides, a deep roof slab with a planted roof on top ---- */
  // the Forum, east of the plaza (22 ft): its outline is OSM's; the slab overhangs on every side, most toward the plaza
  const FORUM = ring([[-87.585718, 41.785997], [-87.585745, 41.785996], [-87.585744, 41.785949], [-87.585743, 41.785895], [-87.585741, 41.785831], [-87.58574, 41.785787], [-87.585775, 41.785787], [-87.585774, 41.785722], [-87.585739, 41.785722], [-87.585738, 41.785704], [-87.585735, 41.785551], [-87.585731, 41.785409], [-87.585363, 41.785414], [-87.585368, 41.785605], [-87.585309, 41.785607], [-87.585318, 41.785893], [-87.585379, 41.785892], [-87.585382, 41.786001]]);
  extrude(FORUM, 0, 5.8, ends, null, WHITE);
  extrude(shrink(FORUM, 1.09), 5.8, 6.7, "concrete", "concrete", STONE);
  extrude(FORUM, 6.7, 7.3, "concrete", "concrete", STONE);
  // the Library, south of the plaza (36 ft), and its roof garden; the garden runs on south over the parking structure, with
  // the Nancy Pelosi Garden Pavilion on it
  const LIB = box(-87.586007, -87.585545, 41.785162, 41.785359);
  extrude(LIB, 0, 10.2, sides, null, WHITE);
  extrude(shrink(LIB, 1.06), 10.2, 11.0, "concrete", "concrete", STONE);
  extrude(shrink(LIB, 0.96), 11.0, 11.6, "concrete", "concrete", STONE);
  const TERRACE = box(-87.585913, -87.585386, 41.784813, 41.785162);
  extrude(TERRACE.map((v, i) => (i % 2 ? v + 0.05 : v)), 0, 2.5, "concrete", "concrete", STONE);
  const PAV = box(-87.585659, -87.585316, 41.785005, 41.785108);
  extrude(PAV, 2.5, 6.0, "glass", null, WHITE);
  extrude(shrink(PAV, 1.08), 6.0, 6.6, "soffit", "roof", WHITE);
  // Home Court, at the south end by Hayes Dr: the gymnasium box in metal panels (15 m), the wing in dark masonry (8 m)
  const HOME = ring([[-87.585357, 41.783237], [-87.585344, 41.782891], [-87.586086, 41.782877], [-87.5861, 41.783224]]);
  extrude(HOME, 0, 8, "masonry", "roof", WHITE);
  extrude(box(-87.585963, -87.585344, 41.782879, 41.783147), 0, 15, "metal", "roof", WHITE);
  for (const [k, G] of Object.entries(groups)) {
    if (!G.pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(G.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(G.col, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(G.uvs, 2));
    const wide = k === "glass" ? 1024 : 256, [cv, c] = canvas(wide, 256);
    c.scale(wide / TILE[k][0], 256 / TILE[k][1]);
    PAINT[k](c);
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, map: texture(cv), roughness: 0.95, side: THREE.DoubleSide }));
    mesh.name = k;
    group.add(mesh);
  }

  /*
   * The planted roofs, each painted as a plan: muted sedum and grasses in drifts, pale paths, small paved terraces, inside a pale
   * stone rim (the roof slab's own edge, left showing). The paths and terraces follow the look of the roofs in the photographs
   * from the tower's top, not a survey. A few low stone-edged beds stand on them.
   */
  const roofPlan = (name, edges, box, paths, terraces, seed) => {   // edges: [ring, height] pairs, box: [x0, x1, z0, z1] the canvas covers (from the tower's centre)
    const [x0, x1, z0, z1] = box, W = x1 - x0, D = z1 - z0, [cv, c] = canvas(768, 1024), G = { pos: [], uvs: [] };
    c.scale(768 / W, 1024 / D); c.translate(-x0, -z0); c.fillStyle = "#8f9b74"; c.fillRect(x0, z0, W, D);
    const T = ["124,138,96", "150,160,118", "166,166,128", "108,126,88", "158,148,120", "136,150,112", "176,178,146"];
    for (const [n, a, r0, r1] of [[260, 0.2, 1.2, 3.6], [1500, 0.3, 0.25, 0.9], [5200, 0.34, 0.07, 0.24]]) for (let i = 0; i < n; i++) {
      const x = x0 + W * hash(seed + n + i * 0.317), z = z0 + D * hash(seed + n + i * 0.713), q = r0 + (r1 - r0) * hash(seed + i * 0.53), drift = Math.floor(T.length * (0.75 * soft(x / 7, z / 7, seed) + 0.25 * hash(i * 1.9)));
      c.fillStyle = `rgba(${T[Math.min(T.length - 1, drift)]},${a})`; c.beginPath(); c.ellipse(x, z, q, q * 0.65, 3 * hash(i), 0, 7); c.fill();
    }
    c.lineJoin = c.lineCap = "round";
    for (const [w, col] of [[2.7, "#a5a797"], [2.35, "#d6d4cc"]]) for (const pts of paths) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...pts[0]); for (let i = 1; i + 1 < pts.length; i++) c.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); c.lineTo(...pts[pts.length - 1]); c.stroke(); }
    for (const [a, b, d, e] of terraces) { c.fillStyle = "#d2d0c8"; c.fillRect(a, d, b - a, e - d); c.fillStyle = "rgba(120,120,112,0.35)"; for (let x = a; x < b; x += 1.2) c.fillRect(x, d, 0.05, e - d); for (let z = d; z < e; z += 0.8) c.fillRect(a, z, b - a, 0.05); }
    for (const [p, y] of edges) {
      const q = p.map((v, i) => v - (i % 2 ? cz : cx)), v = []; for (let i = 0; i < q.length / 2 - 1; i++) v.push(new THREE.Vector2(q[i * 2], q[i * 2 + 1]));
      for (const t of THREE.ShapeUtils.triangulateShape(v, [])) for (const k of ((v[t[1]].x - v[t[0]].x) * (v[t[2]].y - v[t[0]].y) - (v[t[1]].y - v[t[0]].y) * (v[t[2]].x - v[t[0]].x) > 0 ? [t[0], t[2], t[1]] : t)) { G.pos.push(v[k].x, y, v[k].y); /* facing up */ G.uvs.push((v[k].x - x0) / W, 1 - (v[k].y - z0) / D); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(G.pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(G.uvs, 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute(G.pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: texture(cv, false), roughness: 0.95, side: THREE.DoubleSide })); m.name = name; m.receiveShadow = true; core.add(m);
  };
  const ROOFS = { forum: 7.33, library: 11.63, garden: 2.53 };
  roofPlan("forum-roof", [[shrink(FORUM, 0.965), ROOFS.forum]], [10, 48, 28, 96], [[[15, 30], [21, 38], [17, 50], [25, 60], [23, 72], [30, 82], [27, 95]], [[21, 55], [31, 54], [38, 48], [43, 44]]], [[29, 40, 62, 74]], 5);
  roofPlan("garden-roofs", [[shrink(LIB, 0.91), ROOFS.library], [shrink(TERRACE, 0.965), ROOFS.garden]], [-12, 42, 100, 162], [[[-9, 104], [2, 111], [12, 106], [27, 112]], [[2, 123], [4, 134], [-1, 146], [8, 161]], [[4, 150], [18, 146], [28, 152], [40, 149]]], [[6, 17, 126, 140]], 11);
  /* ---- trees and shrubs: a branching trunk under clumps of leaves, cut to a ragged edge; a full one and a light one ---- */
  const spots = trees.map(([x, y, z, k]) => [x + cx, y, z + cz, k, true]);
  const row = (a, b, every) => { const [ax, az] = L(...a), [bx, bz] = L(...b), n = Math.floor(Math.hypot(bx - ax, bz - az) / every); for (let i = 0; i <= n; i++) spots.push([ax + (bx - ax) * i / n, 0, az + (bz - az) * i / n, 0.85 + 0.35 * hash(i + a[1] * 1e4), false]); };
  row([-87.586302, 41.785400], [-87.586302, 41.786090], 9.5);     // along Stony Island beside the plaza
  row([-87.586300, 41.786250], [-87.586300, 41.787500], 10);      // on north along the street to the Midway
  const [wx, wz] = L(-87.585742, 41.787039);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; spots.push([wx + 46 * Math.cos(a), 0, wz + 44 * Math.sin(a), 0.85 + 0.35 * hash(i * 1.3), false]); }
  row([-87.584600, 41.783250], [-87.584600, 41.784330], 12); row([-87.585560, 41.783300], [-87.585560, 41.784300], 14);
  const clump = (list, mid = 5.4) => {                                       // [x, y, z, radius] balls of leaves as one shape, shaded as one soft crown
    const pos = [], nor = [], uv = [], col = [];
    list.forEach(([x, y, z, r], n) => {
      const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position, t = g.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, i), k = r * (0.85 + 0.35 * hash(Math.round(v.x * 40) * 0.17 + Math.round(v.y * 40) * 0.29 + Math.round(v.z * 40) * 0.41 + n)), q = [x + v.x * k, y + v.y * k * 0.8, z + v.z * k], m = v.multiplyScalar(0.5).add(new THREE.Vector3(x, y - mid, z).multiplyScalar(0.3)).add(new THREE.Vector3(0, 0.25, 0)).normalize(), s = 0.78 + 0.05 * Math.min(6, Math.max(0, q[1] - 2.6));
        pos.push(...q); nor.push(m.x, m.y, m.z); uv.push(t.getX(i) * 5 + n * 0.37, t.getY(i) * 3 + n * 0.21); col.push(s, s, s);
      }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return g;
  };
  const wood = (list) => {                                        // square limbs [x0, y0, z0, x1, y1, z1, thickness at the foot, at the tip]
    const pos = []; for (const [x0, y0, z0, x1, y1, z1, a, b] of list) for (let i = 0; i < 4; i++) { const c = (k) => Math.cos(k * Math.PI / 2 + 0.4), s = (k) => Math.sin(k * Math.PI / 2 + 0.4), p = (k, u) => (u ? [x1 + b * c(k), y1, z1 + b * s(k)] : [x0 + a * c(k), y0, z0 + a * s(k)]); pos.push(...p(i, 0), ...p(i + 1, 0), ...p(i + 1, 1), ...p(i, 0), ...p(i + 1, 1), ...p(i, 1)); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
  };
  const leafy = (() => { const [cv, c] = canvas(256, 256); for (let i = 0; i < 520; i++) { const g = 150 + Math.round(75 * hash(i * 0.9)); c.fillStyle = `rgb(${g - 18},${g},${g - 60})`; c.save(); c.translate(256 * hash(i * 0.31), 256 * hash(i * 0.57)); c.rotate(6 * hash(i * 0.7)); c.beginPath(); c.ellipse(0, 0, 8.5, 4.5, 0, 0, 7); c.fill(); c.restore(); } return texture(cv); })();
  const LEAF = new THREE.MeshStandardMaterial({ map: leafy, alphaTest: 0.5, vertexColors: true, roughness: 1, side: THREE.DoubleSide }), BARK = new THREE.MeshStandardMaterial({ color: 0x6b5c4c, roughness: 1, side: THREE.DoubleSide });
  const FULL = [[0, 8, 0.1, 0.85], [0.5, 6.7, 0.4, 1.15], [0.1, 6.1, -0.9, 1.1], [-0.9, 4.8, -0.7, 1.15], [1.2, 4.9, -0.3, 1.15], [0.3, 4.6, 1.2, 1.15]], LIGHT_ = [[0, 7.3, 0, 1.15], [0.8, 5.8, 0.4, 1.45], [-0.8, 5.5, 0.6, 1.45], [0, 5.3, -0.9, 1.45], [0.2, 4.3, 0.2, 1.4]];
  const LIMBS = [[0, -0.1, 0, 0, 3, 0, 0.15, 0.1], [0, 3, 0, 0.05, 7.9, 0, 0.1, 0.03], [0, 2.4, 0, 1.1, 5.4, 0.2, 0.07, 0.03], [0, 2.6, 0, -0.8, 5.6, 0.5, 0.07, 0.03], [0, 2.8, 0, 0.2, 5.6, -0.9, 0.07, 0.03]];
  const dummy = new THREE.Object3D(), tint = new THREE.Color();
  const plant = (name, geometry, material, list, put, colour) => {
    const m = new THREE.InstancedMesh(geometry, material, list.length); m.name = name;
    list.forEach((p, i) => { put(p, i); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (colour) m.setColorAt(i, colour(i)); }); m.castShadow = true; group.add(m);
  };
  const stand = ([x, y, z, k], i) => { dummy.position.set(x, y, z); dummy.rotation.set(0, hash(i * 1.7) * 6.28, 0); dummy.scale.set(k, k * (0.92 + 0.2 * hash(i * 0.6)), k); };
  const greens = (i) => tint.setHSL(0.24 + 0.05 * hash(i * 2.3), 0.34, 0.6 + 0.14 * hash(i * 3.1));
  for (const [near, name, crown] of [[true, "plaza", FULL], [false, "street", LIGHT_]]) { const list = spots.filter((p) => p[4] === near); plant(`${name}-tree-trunks`, wood(near ? LIMBS : LIMBS.slice(0, 2)), BARK, list, stand); plant(`${name}-tree-crowns`, clump(crown), LEAF, list, stand, greens); }
  plant("shrubs", clump([[0, 0.4, 0, 0.75], [0.45, 0.3, 0.3, 0.5]], 0), LEAF, shrubs.map(([x, y, z, k]) => [x + cx, y, z + cz, k]), stand, (i) => tint.setHSL(0.17 + 0.12 * hash(i * 1.9), 0.3, 0.66 + 0.2 * hash(i * 2.7)));

  /* ---- the plaza's tables and chairs: dark metal, on the darker field and a few beyond it ---- */
  const parts = (list) => { const pos = []; for (const [x0, x1, y0, y1, z0, z1, leg] of list) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (!leg || i < 12 || i > 23) pos.push(p.getX(i) + (x0 + x1) / 2, p.getY(i) + (y0 + y1) / 2, p.getZ(i) + (z0 + z1) / 2); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; };
  const tables = [], chairs = [];
  const setOut = (x, z, n, i) => { tables.push([x, 0, z, 0.2 * (hash(i) - 0.5)]); for (let q = 0; q < n; q++) { const a = q * Math.PI / (n > 2 ? 2 : 1) + 0.25 * (hash(i * 3 + q) - 0.5), R = 0.72 + 0.12 * hash(i * 5 + q); chairs.push([x + R * Math.sin(a), 0, z + R * Math.cos(a), a]); } };
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) if (hash(r * 4.1 + c * 1.7) > 0.08) setOut(-9.8 + c * 3.5 + 0.3 * (hash(r + c * 7) - 0.5), 61.6 + r * 3.35 + 0.3 * (hash(r * 5 + c) - 0.5), hash(r * 2.7 + c) < 0.6 ? 2 : 4, r * 4 + c);
  for (const [x, z, i] of [[6.6, 78, 40], [6.4, 82.5, 41]]) setOut(x, z, 2, i);
  const DARK = new THREE.MeshStandardMaterial({ color: 0x4a443e, roughness: 0.9 }), sit = ([x, , z, a]) => { dummy.position.set(x + cx, 0.08, z + cz); dummy.rotation.set(0, a, 0); dummy.scale.set(1, 1, 1); };
  plant("tables", parts([[-0.42, 0.42, 0.7, 0.75, -0.42, 0.42], [-0.04, 0.04, 0.02, 0.7, -0.04, 0.04, 1], [-0.28, 0.28, 0, 0.03, -0.28, 0.28]]), DARK, tables, sit);
  plant("chairs", parts([[-0.22, 0.22, 0.42, 0.46, -0.22, 0.22], [-0.22, 0.22, 0.6, 0.86, 0.2, 0.23], ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([u, v]) => [u * 0.2 - 0.018, u * 0.2 + 0.018, 0, v > 0 ? 0.6 : 0.42, v * 0.2 - 0.018, v * 0.2 + 0.018, 1])]), DARK, chairs, sit);
  return group;
}
